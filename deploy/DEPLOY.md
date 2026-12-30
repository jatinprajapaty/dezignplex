# Deploy guide — Dezignplex

The site builds to **static files** (`dist/`). You can host it three ways. The EC2 /
nginx path is the one you asked for and is covered in full; Vercel and Netlify are
one-liners at the end. The hardened security headers from the review ship for all three.

Before anything, do the **"Before going live"** edits in `README.md` (contact email,
legal text, newsletter provider, domain).

---

## 0. Build once, verify

On any machine with **Node 20+** and npm:

```bash
npm ci
npm audit            # review/patch any advisories (needs internet)
node scripts/security-check.mjs   # must print "17 passed, 0 failed"
npm run build        # type-checks, then writes dist/
```

`dist/` now contains `index.html` + hashed `assets/`. That folder is the whole site.
You can build locally and upload `dist/`, or build on the server (step 3) — either works.

---

## 1. Launch the EC2 instance

- **AMI:** Ubuntu Server 24.04 LTS. **Type:** t3.micro is plenty for a static site.
- **Key pair:** create/download one for SSH.
- **Security group (firewall) — minimal:**
  - 22/tcp (SSH) — **only from your IP**, not `0.0.0.0/0`
  - 80/tcp (HTTP) — anywhere (needed for the Let's Encrypt challenge + redirect)
  - 443/tcp (HTTPS) — anywhere
  - nothing else
- Allocate an **Elastic IP** and associate it, so the address survives reboots.
- Point your domain's **A record** (and `www` CNAME/A) at that IP. Wait for DNS to propagate.

```bash
ssh -i your-key.pem ubuntu@YOUR_ELASTIC_IP
```

---

## 2. Install nginx + Node + certbot on the box

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx git

# Node 20 LTS (only needed if you build on the server)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# certbot for TLS
sudo apt install -y certbot python3-certbot-nginx

# automatic security patches
sudo apt install -y unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades
```

---

## 3. Put the site on the box

**Option A — build on the server** (simplest; needs the repo + Node):

```bash
sudo mkdir -p /var/www/dezignplex
git clone YOUR_REPO_URL ~/dezignplex   # or scp the project up
cd ~/dezignplex
npm ci
npm run build
sudo rsync -a --delete dist/ /var/www/dezignplex/
```

**Option B — build locally, upload only `dist/`** (nothing but static files on the box):

```bash
# from your laptop, after `npm run build`
rsync -avz --delete -e "ssh -i your-key.pem" dist/ ubuntu@YOUR_ELASTIC_IP:/tmp/dz/
# then on the box:
sudo rsync -a --delete /tmp/dz/ /var/www/dezignplex/
```

Set ownership so nginx can read it:

```bash
sudo chown -R www-data:www-data /var/www/dezignplex
```

---

## 4. Install the hardened nginx config

```bash
# edit the two server_name lines to your real domain first:
sudo nano /path/to/repo/deploy/nginx.conf      # or edit before uploading

sudo cp deploy/nginx.conf /etc/nginx/sites-available/dezignplex
sudo ln -sf /etc/nginx/sites-available/dezignplex /etc/nginx/sites-enabled/dezignplex
sudo rm -f /etc/nginx/sites-enabled/default      # remove the welcome page

sudo nginx -t                                    # config test — must say OK
sudo systemctl reload nginx
```

`deploy/nginx.conf` already sets: the SPA fallback (`try_files … /index.html`), all the
security headers (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy,
COOP/CORP), gzip, long-cache for hashed assets, no-cache for `index.html`, `server_tokens
off`, `autoindex off`, and a dotfile block.

---

## 5. Turn on HTTPS (Let's Encrypt)

With DNS pointing at the box and nginx serving on :80:

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Certbot obtains the certificate, rewrites the `:443` server block with the cert paths, and
installs a renewal timer. Verify auto-renewal:

```bash
sudo certbot renew --dry-run
```

> The config keeps `Strict-Transport-Security … preload`. Only submit your domain to the
> HSTS preload list once you're sure every subdomain will always be HTTPS.

---

## 6. Smoke-test the live site

```bash
# headers present?
curl -sI https://yourdomain.com | grep -iE \
  'content-security-policy|strict-transport|x-frame|x-content-type|referrer-policy|permissions-policy'

# http redirects to https?
curl -sI http://yourdomain.com | grep -i location

# deep link works (SPA fallback)?
curl -s -o /dev/null -w "%{http_code}\n" https://yourdomain.com/project/paratalk   # 200
```

Then run the browser rows in `TESTS.md` (sections B, C, D) once, and paste the URL into
<https://securityheaders.com> and <https://observatory.mozilla.org> for a graded report
(target: A / A+).

---

## 7. Redeploys later

```bash
cd ~/dezignplex && git pull && npm ci && npm run build
sudo rsync -a --delete dist/ /var/www/dezignplex/
sudo chown -R www-data:www-data /var/www/dezignplex
# no nginx reload needed unless you changed deploy/nginx.conf
```

Hashed asset filenames + `Cache-Control: no-cache` on `index.html` mean clients pick up the
new build immediately without stale caching.

---

## Alternative hosts (no server to manage)

The repo already carries the same security headers for these, so they're one step each:

- **Vercel:** `vercel` (or connect the Git repo). `vercel.json` provides the SPA rewrite +
  headers.
- **Netlify:** drag `dist/` into the dashboard, or connect the repo with build command
  `npm run build` and publish dir `dist`. `public/_redirects` (→ `dist/_redirects`) and
  `public/_headers` (→ `dist/_headers`) provide the SPA fallback + headers.

---

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `nginx -t` fails | Check `server_name` and that `/var/www/dezignplex/index.html` exists |
| Fonts don't load / CSP console errors | Confirm the CSP `font-src`/`style-src` still lists the Fontshare origins, or self-host Satoshi (see `SECURITY.md` L-3) |
| Deep links 404 | `try_files … /index.html` missing — you edited the `location /` block |
| certbot "challenge failed" | DNS not pointing at the box yet, or port 80 blocked in the security group |
| Styling looks unhashed/stale | You served `src/` instead of the built `dist/`, or didn't rsync the new build |
