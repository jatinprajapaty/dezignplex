# Test cases — Dezignplex

Two layers:

1. **Automated source/config tests** — `node scripts/security-check.mjs` (17 assertions, zero deps, CI-friendly). These are the security regressions and run without a browser.
2. **Manual matrix below** — functional ("normal"), edge, and security cases to run against `npm run dev` (http://localhost:5173) or the built `dist/` served behind the hardened nginx/Vercel/Netlify config. Each row has steps + expected result.

A ✅ in **Result** means verified by static analysis of the current code; a 🔲 means it needs a running browser/server (do it once during your deploy smoke-test).

---

## A. Automated (`scripts/security-check.mjs`)

| # | Assertion | Result |
|---|---|---|
| A1 | No `dangerouslySetInnerHTML` / `innerHTML=` / `eval` / `new Function` / `document.write` in `src/` | ✅ |
| A2 | Every `target="_blank"` anchor carries `rel="noopener noreferrer"` | ✅ |
| A3 | `SmartLink` allowlist is http/https/mailto only; other schemes render inert; obfuscated schemes are normalised | ✅ |
| A4 | CSP + 5 more security headers present in `vercel.json`, `public/_headers`, `deploy/nginx.conf`; `script-src` has no `unsafe-inline`/`unsafe-eval` | ✅ |
| A5 | Clickjacking lock: `frame-ancestors 'none'` + `X-Frame-Options: DENY` | ✅ |
| A6 | `mailto:` subject and body built with `encodeURIComponent` | ✅ |
| A7 | No committed secrets; all external links `https://`; no internal `claude:search` meta | ✅ |
| A8 | Build emits no source maps | ✅ |

---

## B. Normal / functional cases

| # | Case | Steps | Expected | Result |
|---|---|---|---|---|
| B1 | Home renders | Load `/` | Hero, gallery, clients, services, portfolio, testimonials, process wheel, FAQ, footer all appear | 🔲 |
| B2 | Nav routes | Click each header link (Services, Work, Contact) | SPA navigates, title updates, no full reload | 🔲 |
| B3 | Deep-link a route | Open `/project/paratalk` directly in a fresh tab | Page loads (SPA rewrite serves `index.html`), correct project shown | 🔲 |
| B4 | Project pages | Visit `/project/{get-out,paratalk,competishun,the-social-brains}` | Each shows image, services, review, "next project" link | 🔲 |
| B5 | Legal pages | Open `/terms-conditions`, `/privacy-policy` | Layout + table of contents render; anchor links jump to sections | 🔲 |
| B6 | Contact form happy path | Fill name, valid email, ≥10-char message, submit | Email client opens with prefilled subject/body; confirmation note shows | 🔲 |
| B7 | Copy email | Click "Copy address" on Contact | Address copied to clipboard; button reads "Copied" for 2s | 🔲 |
| B8 | Newsletter | Enter valid email in footer, Send | "Thanks — you're on the list." shows (note: not wired to a provider yet) | 🔲 |
| B9 | External links | Click "Book a call", socials | Opens in new tab to the correct https URL | 🔲 |
| B10 | Animations | Scroll home | Marquees loop, About text darkens, process wheel pins/rotates, counters count up | 🔲 |
| B11 | Responsive | Resize to 375 / 810 / 1200 / 1440 px | Layout reflows, mobile menu toggles | 🔲 |

## C. Edge cases

| # | Case | Steps | Expected | Result |
|---|---|---|---|---|
| C1 | Unknown route | Open `/does-not-exist` | 404 page with "Back to home" | 🔲 |
| C2 | Unknown project slug | Open `/project/zzz` | Renders the 404 page (handled in `ProjectPage`) | ✅ (code) |
| C3 | Slug with special chars | Open `/project/<script>alert(1)</script>` | No match → 404; nothing executes (React escapes, slug only used for array lookup) | ✅ (code) |
| C4 | Empty / whitespace form | Submit Contact with blank name, bad email, short message | Inline errors on each field; no mailto opens | ✅ (code) |
| C5 | Invalid newsletter email | Enter `abc`, Send | Rejected (regex + `type=email`), no confirmation | ✅ (code) |
| C6 | Very long input | Paste 10k chars into message, submit | Handled; mailto body is URL-encoded, no crash | ✅ (code) |
| C7 | Unicode / emoji input | Name = `José 🚀`, submit | Preserved and encoded correctly in mailto | ✅ (code) |
| C8 | Reduced motion | OS "Reduce motion" on, reload | Marquees/reveals/transitions disabled, content still readable | 🔲 |
| C9 | Clipboard blocked | Deny clipboard permission, click Copy | Fails silently (caught), no error thrown | ✅ (code) |
| C10 | Hash link from sub-page | On `/services`, click a `#section` link | Routes to `/#section` and scrolls on home | ✅ (code) |
| C11 | Fonts CDN offline | Block `api.fontshare.com`, reload | Satoshi falls back to system/other fonts; page still renders (self-hosted fonts unaffected) | 🔲 |

## D. Security cases

| # | Case | Steps | Expected | Result |
|---|---|---|---|---|
| D1 | Reflected XSS via route | `/project/"><img src=x onerror=alert(1)>` | No script runs; 404 (React escapes all text) | ✅ (code) |
| D2 | Stored/DOM XSS sink | Search source for HTML injection sinks | None exist (A1) | ✅ |
| D3 | `javascript:` link | Feed `javascript:alert(1)` to `SmartLink` | Rendered inert (`<a aria-disabled>` with no href); does not execute | ✅ (code) |
| D4 | Obfuscated scheme | ` java\tscript:alert(1)` / `JAVASCRIPT:` | Normalised, still refused | ✅ (code) |
| D5 | Reverse tabnabbing | Open any external link, inspect | `rel="noopener noreferrer"`, `window.opener` is null in the new tab | ✅ (code) |
| D6 | Referrer leak | Click external link, check its Referer | No full-URL referrer sent (noreferrer + Referrer-Policy) | 🔲 |
| D7 | Clickjacking | `<iframe src="https://yourdomain">` on another origin | Frame blocked (`frame-ancestors 'none'`, `X-Frame-Options: DENY`) | 🔲 |
| D8 | CSP enforced | Load site, open devtools console | No inline-script execution; only self + fontshare allowed; no CSP violations in normal use | 🔲 |
| D9 | MIME sniffing | Request an asset, check headers | `X-Content-Type-Options: nosniff` present | 🔲 |
| D10 | HSTS | Request over https, check headers | `Strict-Transport-Security` present; http→https redirect works | 🔲 |
| D11 | mailto header injection | Name = `x\nBcc: evil@e.com`, submit | Newline is URL-encoded; cannot inject a mail header | ✅ (code) |
| D12 | Secret leak | Grep repo + built `dist/` for keys | None (A7) | ✅ |
| D13 | Directory listing / dotfiles | Request `/assets/` and `/.git/config` on nginx | 403/404; no listing; dotfiles denied | 🔲 (config present) |
| D14 | Source maps | Check `dist/assets` for `*.map` | None emitted (A8) | ✅ |

---

### How to run the header checks (D6–D10, D13) after deploy

```bash
curl -sI https://yourdomain.com | grep -iE 'content-security-policy|strict-transport|x-frame|x-content-type|referrer-policy|permissions-policy'
```

Or paste the URL into https://securityheaders.com and https://observatory.mozilla.org for a graded report.
