# Security Checklist

A simple, practical checklist for keeping this site safe. This is a **static front-end**
(React + Vite on Vercel) with **no backend and no database**, so there is no server logic
or user data to break into. The real risks are outdated code and the accounts around the
site — this list focuses on those.

Last audited: 2026-12-30 — code was in good shape; only fix applied was the crafted-URL
crash in `src/pages/CaseStudy.tsx`.

---

## Every month (5 minutes)

- [ ] **Check dependencies** — run `npm audit`. It should say `found 0 vulnerabilities`.
      If not, run `npm audit fix`, then `npm run build` to confirm nothing broke.
- [ ] **Update packages** — `npm outdated` to see what's behind; update when convenient.
- [ ] **Run the built-in checks** — `npm run security-check` should report all passed.
- [ ] **Confirm HTTPS** — open the live site; the padlock should show and `http://` should
      auto-redirect to `https://`.

> Outdated dependencies are the #1 way static sites actually get hacked. Keeping
> `npm audit` clean matters more than any clever defense.

## Accounts (the most important part — set up once, review every few months)

- [ ] **2-Factor Authentication (2FA) is ON** for:
  - [ ] Vercel (hosting)
  - [ ] Domain registrar (where the domain is bought)
  - [ ] The email account those logins use
  - [ ] GitHub / wherever the code lives
- [ ] **Strong, unique passwords** on each of the above (use a password manager).
- [ ] **Domain auto-renew is ON** so the domain can't expire and be taken by someone else.
- [ ] **No secrets in the code** — never commit API keys, passwords, or tokens.
      (`npm run security-check` checks for this too.)

> For a static site, attackers rarely break the code — they try to steal the
> **hosting, domain, or email account**. Locking those down is the biggest win.

## When changing the code

- [ ] **Never** use `dangerouslySetInnerHTML`, `innerHTML`, or `eval` with any value
      that could come from a URL, user input, or a CMS. If you must, sanitize first.
- [ ] **External links** (`target="_blank"`) must always include
      `rel="noopener noreferrer"`.
- [ ] **Looking up data by a URL parameter?** Use `Object.hasOwn(obj, key)` before
      reading `obj[key]` — a raw `obj[key]` can match `__proto__`/`constructor` and
      crash the page (this is exactly the bug that was fixed in `CaseStudy.tsx`).
- [ ] **Security headers stay in sync** — if you edit the Content-Security-Policy or
      other headers, update **all** of these so they match:
  - `vercel.json`
  - `public/_headers` (Netlify)
  - `deploy/nginx.conf` and `deploy/nginx-cloudflare.conf`
- [ ] Run `npm run build` and `npm run security-check` before deploying.

## Good to have (optional)

- [ ] Register obvious look-alike domains if they're cheap, to prevent phishing clones.
- [ ] Review Vercel access — remove any team members or tokens you no longer need.
- [ ] Keep an eye on the domain's DNS records; unexpected changes can mean a takeover.

---

**Summary:** the code is solid. Keep `npm audit` clean and keep 2FA on every account,
and this site stays safe.
