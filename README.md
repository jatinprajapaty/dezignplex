# Dezignplex website recreation

A React + TypeScript + Vite rebuild of dezignplex.com: the homepage (recreated from the live site)
plus Services, Work, four project pages, Contact, Terms, Privacy and a 404 page.

## Run it

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # type-checks, then builds dist/
npm run security-check # static security regression test (17 assertions)
npm run fetch-assets   # optional: downloads full-resolution originals from Framer's CDN
```

Deploying: any static host works. `public/_redirects` (Netlify) and `vercel.json` (Vercel) send every path to
`index.html` so routes like `/project/paratalk` load directly. For EC2 / self-hosted nginx (with hardened security
headers + TLS), follow **[`deploy/DEPLOY.md`](deploy/DEPLOY.md)**. For a brand-new **DigitalOcean + Cloudflare**
setup, click-by-click from firewall to live, follow **[`deploy/SERVER-SETUP-DIGITALOCEAN.md`](deploy/SERVER-SETUP-DIGITALOCEAN.md)**.

## Security

This site was security-reviewed and hardened — see **[`SECURITY.md`](SECURITY.md)** for findings and fixes,
**[`TESTS.md`](TESTS.md)** for the normal/edge/security test matrix, and run `npm run security-check` (also in CI)
to keep the properties from regressing. Security headers (CSP, HSTS, anti-clickjacking, nosniff, Referrer-Policy,
Permissions-Policy) ship in `deploy/nginx.conf`, `vercel.json` and `public/_headers`.

## Before going live

1. **Contact email** — set `CONTACT_EMAIL` in `src/data/content.ts` (currently `you@yourdomain.com`).
2. **Legal pages** — Terms and Privacy are layouts with marked blanks; add your own text in `src/pages/LegalPage.tsx`.
3. **Newsletter** — the footer form shows a confirmation but isn't connected to a provider (`src/components/Footer.tsx`).
4. **Domain** — dezignplex.com had expired at the time of this build (Dec 2026).

## Pages

| Route | Contents |
|---|---|
| `/` | Homepage, recreated section by section from the live site |
| `/services` | Services grid, more-services chips, process wheel, reviews, FAQ, call to action |
| `/work` | All four projects, more explorations from the gallery, client logos |
| `/project/:slug` | get-out, paratalk, competishun, the-social-brains: image, services delivered, related review, next project |
| `/contact-us` | Booking card (cal.com), email, socials, validated form that opens the visitor's email app |
| `/terms-conditions`, `/privacy-policy` | Legal layout with table of contents and placeholders |
| anything else | 404 |

The live inner pages were offline (domain expired) and not in the Internet Archive, so these were designed in the
homepage's style using only copy and images that appear on the homepage.

## Structure

```
src/
  pages/       Home, ServicesPage, WorkPage, ProjectPage, ContactPage, LegalPage, NotFound
  components/  Layout (router shell + scroll manager), Header, Hero, Gallery, TrustedClients, About, Services,
               ServiceMarquee, Portfolio, Testimonials, Process, FAQ, Footer, PageHero, CtaBand, SmartLink, ui
  hooks/       smooth.ts — Lenis + GSAP ScrollTrigger; motion.ts — useInView, useCountUp; useTitle.ts
  data/        content.ts — every piece of copy, link and image path (taken from the live site)
  styles/      base.css (tokens, buttons, reveal, marquee), sections.css, responsive.css
public/assets/ images/, avatars/, logos/, icons/
asset-manifest.json  which file is used where, and its original Framer CDN URL
```

## Animations (measured on the live site, then rebuilt)

| Effect | Live site | Here |
|---|---|---|
| Headline | characters type in with a blur | per-character CSS animation, staggered 45 ms |
| Header | full-width pill → 898 px pill on scroll | width transition at 60 px scroll |
| Gallery | two rows, opposite directions, ~60 px/s, 12.5% edge fade | `Marquee` (seamless two-group loop), same speed and mask |
| Clients, service chips, review cards, footer ribbons | infinite tickers | `Marquee` |
| About paragraph | words darken as you scroll | ScrollTrigger scrub, per-word colour |
| Counters | count up on entry | `useCountUp` (ease-out cubic) |
| Process | pinned section, arc wheel rotates 45° per step | sticky pin + ScrollTrigger progress → rotation; badges and dots clickable |
| FAQ | single-open accordion, +/− | grid-rows height transition |
| Cards / sections | fade + blur + rise on entry | `Reveal` (IntersectionObserver) |

`prefers-reduced-motion` turns marquees, reveals and transitions off.

## Notes

- **Motion stack:** Lenis smooth scrolling driven by GSAP's ticker; GSAP ScrollTrigger for the scroll-scrubbed
  About text and the pinned process wheel; CSS for marquees, reveals and hovers (cheapest for constant loops).
  Framer Motion and Tailwind weren't needed.
- **Images** were captured from the rendered live site at 2× (the CDN was unreachable from the sandbox).
  `npm run fetch-assets` pulls the originals at full resolution.
- **Fonts:** Inter Tight, Inter, Instrument Sans, Plus Jakarta Sans, DM Sans and Cal Sans are self-hosted via
  @fontsource; Satoshi (nav links) loads from Fontshare.
- **Mobile layout** follows Framer's default breakpoints (810 / 1200 px). The original's phone layout could not be
  inspected, so it is a best-effort reconstruction.
- The newsletter form validates and shows a confirmation, but isn't connected to a provider — see `Footer.tsx`.
