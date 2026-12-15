# GNX Biochem — GoDaddy cPanel + MySQL One-Click Installation Guide

This package is **pre-built** for GoDaddy cPanel Linux Hosting with **Setup Node.js App** and **MySQL / MariaDB** (no `next build` required on the server).

---

## Step 1: Create a MySQL Database in GoDaddy cPanel (1 minute)
1. Log in to **GoDaddy cPanel** → **Databases** → **MySQL® Databases** (or **MySQL® Database Wizard**).
2. Create a new database (e.g. `cpaneluser_gnxdb`).
3. Create a MySQL user + strong password (e.g. `cpaneluser_gnxuser`).
4. Under **Add User to Database**, assign that user to your new database with **ALL PRIVILEGES**.
5. Keep these 4 values ready:
   - **Host:** `localhost`
   - **Port:** `3306`
   - **Database Name:** `cpaneluser_gnxdb`
   - **Username & Password**

---

## Step 2: Upload & Extract the Package in cPanel File Manager (1 minute)
1. Open **cPanel → File Manager**.
2. Create an app folder outside `public_html` (recommended: `/home/<your-cpanel-user>/gnxbiochem`).
3. Upload **`gnx-biochem-cpanel.zip`** into `/home/<your-cpanel-user>/gnxbiochem`.
4. Right-click **`gnx-biochem-cpanel.zip`** → **Extract** (make sure `server.js`, `package.json`, `.next/`, `public/`, and `db/` are directly inside that folder).

---

## Step 3: Create the Node.js App in GoDaddy cPanel (1 minute)
1. Open **cPanel → Software → Setup Node.js App** → click **Create Application**.
2. Fill in:
   - **Node.js version:** `20.x` or `22.x`
   - **Application mode:** `Production`
   - **Application root:** `gnxbiochem` (the folder where you extracted the ZIP)
   - **Application URL:** select your domain (e.g. `gnxbiochem.com`)
   - **Application startup file:** `server.js`
3. Click **Create**.
4. On the app page, click **Run NPM Install** (wait ~30 seconds for it to install `mysql2`, `next`, `react`, `razorpay`).
5. Click **Restart** (or **Start App**).

*(Optional SSH/Terminal shortcut: copy the `source .../nodevenv/.../bin/activate` command at the top of Setup Node.js App, run it in cPanel Terminal, then run `bash cpanel-install.sh`.)*

---

## Step 4: One-Click MySQL Database Setup in Your Browser (30 seconds)
1. Open **`https://gnxbiochem.com/install`** in your browser.
2. Enter your **MySQL Database Name**, **Username**, and **Password** from Step 1 (Host defaults to `localhost`, Port `3306`).
3. Click **Test MySQL Connection** to verify connectivity.
4. Set your **Admin Password**, review/customize your **Secret Admin Panel URL Key** (`/gnx-oms/<key>`), and optionally paste your **Razorpay Key ID & Secret**.
5. Click **"One-Click Install & Initialize MySQL Database"**.

The installer automatically:
- Creates all **16 MySQL tables** (`db/schema-mysql.sql`)
- Seeds all **48 GNX Biochem products**, **75 pack sizes**, **21 multilingual Agronomy Insights**, **coupons**, **reviews**, **notification templates**, and your **Admin account**
- Saves `.env` securely (`0600`) and **locks `/install` (`GNX_INSTALL_LOCKED=true`)** so nobody else can access it
- Connects the live site to MySQL immediately

---

## Included & Pre-Configured Features
- **Google Analytics (GA4):** `G-4EXVY2LP7P`
- **Meta Pixel:** `2231026561142629` + Meta Domain Verification (`eqprq5yw7er6zgdummps3k613w1j2i`)
- **WATI WhatsApp Links:** `+91 90764 17777` with `[WEB]` and product-name tags + click/form conversion tracking
- **Dynamic SEO:** `/sitemap.xml` (styled CSS XML), `/sitemap` (visual HTML), `/robots.txt`
- **Payments:** Razorpay Standard Web Checkout (Test or Live via `.env`) + COD + GST Invoice A4 Print
- **Security:** Complex Admin URL (`/gnx-oms/<GNX_ADMIN_PATH_KEY>`), `/admin` returns `404`

---

## Troubleshooting
- **503 Service Unavailable after clicking Start:** Wait 5–10 seconds for Passenger to warm up, then refresh. Check `stderr.log` in the app root if it persists.
- **Re-running `/install` later:** Edit `.env` in cPanel File Manager, change `GNX_INSTALL_LOCKED=true` to `false`, restart the Node.js App, run `/install`, and it will automatically re-lock upon completion.
- **Manual SQL Import (optional):** You can also import `db/schema-mysql.sql` directly in cPanel → **phpMyAdmin** if preferred; the app will auto-seed data on first boot.
