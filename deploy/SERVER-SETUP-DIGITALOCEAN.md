# Go live: DigitalOcean + Cloudflare — click-by-click

Brand-new server → production. Follow top to bottom. Nothing is skipped.
Replace `yourdomain.com` with your real domain and `DROPLET_IP` with your server's IP
everywhere you see them.

**The setup you're building:** a DigitalOcean Droplet (Ubuntu) running nginx that serves
the static build, sitting behind Cloudflare (DNS + CDN + DDoS + HTTPS). TLS between
Cloudflare and your server uses a free 15-year **Cloudflare Origin Certificate** — so no
certbot, no renewals to worry about.

```
Visitor ──HTTPS──▶ Cloudflare (edge, caches + shields) ──HTTPS──▶ your Droplet (nginx) ──▶ dist/
```

---

## What you need before starting (5 min)

- A **DigitalOcean** account — https://www.digitalocean.com (add a payment method).
- A **Cloudflare** account (free) — https://dash.cloudflare.com
- Your **domain**, bought from any registrar (GoDaddy, Namecheap, Google Domains, etc.).
- This project's code (a Git repo URL, or the folder on your Mac).
- The **Terminal** app on your Mac.

---

## PART 1 — Make an SSH key on your Mac (2 min)

This is how you log into the server securely (no passwords).

1. Open **Terminal**.
2. Run:
   ```bash
   ssh-keygen -t ed25519 -C "your-email@example.com"
   ```
3. It asks "Enter file in which to save the key" → just press **Enter** (accepts default `~/.ssh/id_ed25519`).
4. "Enter passphrase" → type a passphrase (recommended) or press **Enter** twice for none.
5. Show the **public** key and copy it:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   Select the whole line (starts with `ssh-ed25519 …`) and copy it. Keep it handy for Part 2.

> If you already have a key, skip 1–4 and just run the `cat` command.

---

## PART 2 — Create the Droplet on DigitalOcean (5 min)

1. Log in at **https://cloud.digitalocean.com**.
2. Top-right, click the green **Create** button → **Droplets**.
3. **Choose Region:** pick the one closest to your users (for India, **Bangalore (BLR1)**).
4. **Choose an image:** **Ubuntu** → version **24.04 (LTS) x64**.
5. **Choose Size:** click **Basic** → **Regular (Disk type: SSD)** → the **$6/mo** option
   (1 GB RAM / 1 CPU). That's plenty for a static site.
6. **Choose Authentication Method:** select **SSH Key** → click **New SSH Key**.
   - Paste the public key you copied in Part 1 into the big box.
   - Name it (e.g. `my-mac`) → click **Add SSH Key**. Make sure its checkbox is ticked.
7. **Finalize Details:**
   - **Hostname:** `dezignplex` (or anything).
   - Leave backups/monitoring as you like (monitoring is free, tick it if you want).
8. Click **Create Droplet**. Wait ~60 seconds.
9. When it's ready, the Droplet's page shows its **public IPv4 address** (e.g. `143.x.x.x`).
   **Copy it** — this is your `DROPLET_IP`. Hover over it and click the copy icon.

---

## PART 3 — Add your domain to Cloudflare (5 min)

1. Log in at **https://dash.cloudflare.com**.
2. Click **Add a domain** (or **Add a site**). Type `yourdomain.com` → **Continue**.
3. Choose the **Free** plan → **Continue**.
4. Cloudflare scans your existing DNS records → **Continue** (you'll fix records in Part 4).
5. Cloudflare shows you **two nameservers** (like `xyz.ns.cloudflare.com`). **Copy both.**
6. Open a new tab, go to **your domain registrar** (where you bought the domain), find
   **Nameservers** / **DNS settings**, and **replace the existing nameservers with
   Cloudflare's two**. Save.
   - Namecheap: Domain List → Manage → Nameservers → **Custom DNS** → paste both → ✓.
   - GoDaddy: Domain Settings → Nameservers → **Change** → **I'll use my own** → paste both.
7. Back on Cloudflare, click **Done, check nameservers**. Activation can take a few minutes
   to a few hours. You'll get an email when it's **Active**. (You can continue to Part 4 now.)

---

## PART 4 — DNS records + SSL mode in Cloudflare (5 min)

### 4a. Point the domain at your Droplet
1. In Cloudflare, open your domain → left menu **DNS** → **Records**.
2. Delete any old `A`/`AAAA`/`CNAME` records for `@` and `www` that point elsewhere.
3. Click **Add record**:
   - **Type:** `A` · **Name:** `@` · **IPv4 address:** your `DROPLET_IP` ·
     **Proxy status:** **Proxied (orange cloud ☁️ ON)** · **Save**.
4. Click **Add record** again:
   - **Type:** `CNAME` · **Name:** `www` · **Target:** `yourdomain.com` ·
     **Proxy status:** **Proxied (orange)** · **Save**.

### 4b. Set SSL mode to Full (Strict)
1. Left menu **SSL/TLS** → **Overview**.
2. Set encryption mode to **Full (Strict)**. (Not Flexible — Flexible is insecure.)

### 4c. Edge HTTPS settings
1. **SSL/TLS** → **Edge Certificates**:
   - **Always Use HTTPS:** **On**.
   - **Minimum TLS Version:** **TLS 1.2**.
   - **Automatic HTTPS Rewrites:** **On**.
   - (HSTS: leave off for now; turn on later once everything works — Part 11.)

### 4d. Create the Origin Certificate (the server's cert)
1. **SSL/TLS** → **Origin Server** → **Create Certificate**.
2. Keep defaults: **RSA (2048)**, hostnames `yourdomain.com, *.yourdomain.com`,
   validity **15 years** → **Create**.
3. You now see two boxes. **Copy and save both** into a text file on your Mac for a moment:
   - **Origin Certificate** → this becomes `cert.pem`.
   - **Private Key** → this becomes `key.pem`. ⚠️ **Shown only once** — don't close before copying.
4. Click **OK**.

---

## PART 5 — First login + a safe (non-root) user (5 min)

1. In Terminal, log in as root (type `yes` if asked to trust the host):
   ```bash
   ssh root@DROPLET_IP
   ```
2. Update the system:
   ```bash
   apt update && apt upgrade -y
   ```
3. Create a normal user with sudo (don't run everything as root):
   ```bash
   adduser deploy          # set a password; press Enter through the name prompts
   usermod -aG sudo deploy
   rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy   # copy your SSH key access
   ```
4. Log out and back in as `deploy`:
   ```bash
   exit
   ssh deploy@DROPLET_IP
   ```
   From here, commands use `sudo`.

---

## PART 6 — Firewall (3 min)

Only SSH + web traffic should be open.

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH          # port 22
sudo ufw allow 80               # http
sudo ufw allow 443              # https
sudo ufw enable                 # type y
sudo ufw status                 # should list 22, 80, 443
```

> DigitalOcean also offers a **Cloud Firewall** in the dashboard (Networking → Firewalls).
> `ufw` above is enough. If you want defence-in-depth, create a Cloud Firewall allowing
> inbound 22/80/443 and attach it to the Droplet.

---

## PART 7 — Install nginx, Node, auto-updates (3 min)

```bash
sudo apt install -y nginx git
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo apt install -y unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades    # choose <Yes>
```

Check: open `http://DROPLET_IP` in a browser → you should see the nginx welcome page.

---

## PART 8 — Install the Cloudflare Origin Certificate on the server (3 min)

```bash
sudo mkdir -p /etc/ssl/cloudflare

sudo nano /etc/ssl/cloudflare/cert.pem
# Paste the ENTIRE "Origin Certificate" (including the BEGIN/END lines).
# Save: Ctrl+O, Enter, then exit: Ctrl+X

sudo nano /etc/ssl/cloudflare/key.pem
# Paste the ENTIRE "Private Key". Save (Ctrl+O, Enter), exit (Ctrl+X).

sudo chmod 600 /etc/ssl/cloudflare/key.pem   # lock the private key down
```

---

## PART 9 — Put your site on the server (5 min)

**Build on the server (simplest):**

```bash
sudo mkdir -p /var/www/dezignplex
cd ~
git clone YOUR_REPO_URL dezignplex     # or: scp the project up from your Mac
cd dezignplex
npm ci
npm run security-check                 # must say "17 passed, 0 failed"
npm run build                          # creates dist/
sudo rsync -a --delete dist/ /var/www/dezignplex/
sudo chown -R www-data:www-data /var/www/dezignplex
```

> **Edit before building:** `CONTACT_EMAIL` in `src/data/content.ts`, the legal text in
> `src/pages/LegalPage.tsx`, and (optional) wire the newsletter in `src/components/Footer.tsx`.
> See the repo README's "Before going live".

> No Git repo? From your Mac: `npm run build`, then
> `rsync -avz -e ssh dist/ deploy@DROPLET_IP:/tmp/dz/` and on the server
> `sudo rsync -a --delete /tmp/dz/ /var/www/dezignplex/ && sudo chown -R www-data:www-data /var/www/dezignplex`.

---

## PART 10 — Turn on the hardened nginx config (3 min)

The repo ships a Cloudflare-tuned config: **`deploy/nginx-cloudflare.conf`**.

1. Edit the two `server_name` lines to your domain:
   ```bash
   nano ~/dezignplex/deploy/nginx-cloudflare.conf
   # change: server_name yourdomain.com www.yourdomain.com;   (both places)
   ```
2. Install it:
   ```bash
   sudo cp ~/dezignplex/deploy/nginx-cloudflare.conf /etc/nginx/sites-available/dezignplex
   sudo ln -sf /etc/nginx/sites-available/dezignplex /etc/nginx/sites-enabled/dezignplex
   sudo rm -f /etc/nginx/sites-enabled/default
   sudo nginx -t                        # must print "syntax is ok" + "test is successful"
   sudo systemctl reload nginx
   ```

This config already does: HTTPS with your Origin Cert, the SPA fallback, **all security
headers** (CSP, HSTS, anti-clickjacking, nosniff, Referrer-Policy, Permissions-Policy,
COOP/CORP), gzip, long-cache for hashed assets, real-visitor-IP restore, and dotfile blocking.

---

## PART 11 — Go live + verify (5 min)

1. Make sure Cloudflare shows your domain as **Active** (Part 3) and DNS has propagated.
2. Open **https://yourdomain.com** in a browser → your site loads with a padlock. 🎉
   Also test **https://www.yourdomain.com** and a deep link like
   **https://yourdomain.com/project/paratalk**.
3. Check the security headers from Terminal:
   ```bash
   curl -sI https://yourdomain.com | grep -iE 'content-security-policy|strict-transport|x-frame|x-content-type|referrer-policy|permissions-policy'
   ```
   All six should appear.
4. Grade it: paste the URL into **https://securityheaders.com** and
   **https://observatory.mozilla.org** → aim for **A / A+**.
5. Run the browser rows (B/C/D) in `../TESTS.md` once.
6. **Now** (optional) turn on edge HSTS in Cloudflare: SSL/TLS → Edge Certificates → **HSTS**
   → Enable (max-age 6 months, include subdomains). Only do this once HTTPS works everywhere.

Your site is production-ready. ✅

---

## PART 12 — Deploying updates later

```bash
ssh deploy@DROPLET_IP
cd ~/dezignplex && git pull && npm ci && npm run build
sudo rsync -a --delete dist/ /var/www/dezignplex/
sudo chown -R www-data:www-data /var/www/dezignplex
```

No nginx reload needed (unless you changed the nginx config).
If Cloudflare serves a stale page: Cloudflare dashboard → **Caching → Configuration →
Purge Everything**. (Hashed asset names usually make this unnecessary.)

---

## Troubleshooting (Cloudflare error pages)

| You see | Meaning | Fix |
|---|---|---|
| **Error 521** (Web server is down) | nginx not running / firewall blocking | `sudo systemctl status nginx`; `sudo ufw status` (80+443 open?) |
| **Error 522** (Connection timed out) | Cloudflare can't reach the Droplet | Check `DROPLET_IP` in the DNS A record; ufw allows 443 |
| **Error 525 / 526** (SSL handshake / invalid cert) | SSL mode vs origin cert mismatch | Mode must be **Full (Strict)**; Origin Cert installed correctly in `/etc/ssl/cloudflare/` and paths match the nginx config |
| **Too many redirects** | SSL mode is **Flexible** | Set it to **Full (Strict)** |
| Site loads on `http://DROPLET_IP` but not the domain | DNS not propagated / grey cloud | Wait for "Active"; ensure the A record is **Proxied (orange)** |
| Deep links 404 | `try_files … /index.html` changed | Don't edit the `location /` block in the nginx config |
| Fonts missing / CSP console errors | CSP blocked a resource | Keep the Fontshare origins in the CSP, or self-host Satoshi (see `../SECURITY.md` L-3) |
