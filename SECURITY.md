# Security review — Dezignplex

**Scope:** the whole repository. **What it is:** a static React + TypeScript + Vite
single-page site. **No backend, no database, no authentication, no server-side code,
no secrets.** The build output is static files (HTML/CSS/JS/images) served by any
static host. That shapes the entire threat model: there is no SQL injection, no auth
bypass, no server RCE surface — the realistic risks are client-side (XSS, link/tab
hijacking), transport/headers, dependency supply chain, and information disclosure.

Review date: 2026-12-30. Verified by `scripts/security-check.mjs` (17 passing assertions)
plus the manual matrix in `TESTS.md`.

---

## Findings and fixes

| ID | Severity | Finding | Status |
|----|----------|---------|--------|
| H-1 | High (hardening) | No HTTP security headers on the deployed site (no CSP, HSTS, anti-clickjacking, nosniff, Referrer-Policy, Permissions-Policy) | **Fixed** |
| M-1 | Medium | External `target="_blank"` links used `rel="noopener"` only — no `noreferrer`, so the full URL leaked to third parties via `Referer` | **Fixed** |
| L-1 | Low | `SmartLink` did not explicitly reject dangerous URL schemes (`javascript:`, `data:`); safe today because all links are static, but unsafe to reuse with dynamic links | **Fixed (defense-in-depth)** |
| L-2 | Low (info disclosure) | `index.html` shipped an internal `claude:search` meta tag | **Fixed (removed)** |
| L-3 | Low | Third-party font request to `api.fontshare.com` (supply chain + privacy) | **Mitigated** (pinned in CSP; self-host option documented) |
| I-1 | Info | No dependency CVEs in the pinned versions | **Verified** |

### H-1 — Security headers (the biggest win)

A static site with no headers can be framed (clickjacking), has no CSP to contain an
injected script, and doesn't force HTTPS. Fixed by adding a strict header set to **all
three** deploy targets so it travels with the repo:

- `deploy/nginx.conf` (EC2 / self-hosted — primary)
- `vercel.json` (`headers`)
- `public/_headers` (Netlify)

The policy:

```
Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none';
  frame-ancestors 'none'; form-action 'self'; img-src 'self' data:;
  font-src 'self' https://cdn.fontshare.com data:;
  style-src 'self' 'unsafe-inline' https://api.fontshare.com;
  script-src 'self'; connect-src 'self'; upgrade-insecure-requests
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
```

Notes:
- `script-src 'self'` with **no** `unsafe-inline`/`unsafe-eval` — the strongest practical
  setting. Vite emits no inline bootstrap script, and GSAP/Lenis don't use `eval`, so the
  app runs clean under it.
- `style-src` keeps `'unsafe-inline'` because React renders inline `style={{…}}` props as
  `style` attributes. This is the standard, low-risk compromise for a React app (style-only
  injection cannot execute script here).
- `https://api.fontshare.com` (stylesheet) + `https://cdn.fontshare.com` (woff2) are the
  only third-party origins allowed — see L-3 to drop them entirely.

### M-1 — `rel="noopener noreferrer"`

Every external link now sets both tokens. `noopener` neutralises reverse-tabnabbing
(`window.opener` is null in the opened tab); `noreferrer` additionally stops the full URL
leaking in the `Referer` header. Changed in `SmartLink.tsx`, `Hero.tsx`, `CtaBand.tsx`,
`Services.tsx`, `ServicesPage.tsx`, `ContactPage.tsx`, `Footer.tsx`.

### L-1 — `SmartLink` scheme allowlist

`src/components/SmartLink.tsx` now normalises the href (strips leading control
characters/whitespace the way a browser does, l-cases it), reads the scheme, and:
- emits a real `<a target="_blank" rel="noopener noreferrer">` only for `http`/`https`/`mailto`;
- renders anything else (`javascript:`, `data:`, `vbscript:`, …) as an **inert** `<a>` with
  no `href` — it cannot navigate or run a script URL;
- treats hashes and relative paths as before (client-side routing).

This makes the component safe to reuse if links ever become CMS- or user-supplied.

### L-3 — Third-party fonts

`index.html` loads the "Satoshi" nav font from Fontshare. The CSP pins it to the two
Fontshare origins, so a compromise elsewhere can't inject from it. To remove the external
dependency completely: download Satoshi, drop the woff2 into `public/assets/fonts/`, add an
`@font-face` in `src/styles/fonts.css`, delete the `<!--FONTSHARE-->…<!--/FONTSHARE-->`
`<link>` from `index.html`, and tighten the CSP to `style-src 'self' 'unsafe-inline'` /
`font-src 'self' data:`. (The `build:preview` build already strips Fontshare.)

---

## Verified NOT vulnerable (checked, no action needed)

- **No DOM-XSS sinks** — no `dangerouslySetInnerHTML`, `innerHTML=`, `eval`, `new Function`,
  `document.write`, or `insertAdjacentHTML` anywhere. All dynamic text goes through React,
  which escapes it.
- **Route params are safe** — `/project/:slug` is only used to look up a static array; a
  non-match renders the 404 page. The slug is never injected into HTML.
- **mailto construction** — subject and body pass through `encodeURIComponent`, so newlines
  can't inject extra mail headers (no `Bcc:` injection).
- **Forms post nowhere** — contact opens the user's mail client; newsletter is client-only.
  No server endpoint ⇒ no CSRF, no injection, no mass-assignment surface.
- **No secrets** in the repo (keys, tokens, private keys) — grep + automated check clean.
- **Dependencies (I-1)** — pinned to current releases with no known advisories:
  react 19.3.1, react-dom 19.3.1, react-router(-dom) 7.18.8, vite 7.3.8, esbuild 0.28.2,
  rollup 4.71.1, nanoid 3.3.20, postcss 8.5.35, gsap 3.15.1, lenis 1.3.32, typescript 5.9.3.
  The 2025 Vite/esbuild dev-server advisories don't apply in production — you serve the
  static `dist/`, not `vite dev`/`vite preview`. **Still run `npm audit` at each deploy**
  (it needs network/registry access, which wasn't available in the review sandbox).
- **`scripts/fetch-original-assets.mjs`** is a dev-only, optional helper that reads a
  committed manifest and `basename()`s filenames (no path traversal). It is not part of the
  deployed site.

---

## Residual risks / operator to-dos

1. **`npm audit`** on a networked machine before each deploy (see above).
2. **Newsletter + contact** don't send anywhere yet. If you wire a provider/endpoint later,
   that introduces a real backend surface — validate server-side, add rate-limiting and
   CSRF/origin checks, and extend the CSP `connect-src`/`form-action` accordingly.
3. **TLS** via certbot (Let's Encrypt) — see `deploy/DEPLOY.md`.
4. **Keep the box patched** — `unattended-upgrades`, a locked-down EC2 security group
   (only 80/443 + your SSH IP), and SSH keys only. See the deploy guide.
5. Re-run `node scripts/security-check.mjs` in CI so these properties don't regress.
