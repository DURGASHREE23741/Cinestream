# CineNova Pro — Deployment Guide (Render + Vercel)

## Backend on Render

1. **Create Web Service**
   - Connect your Git repository.
   - Root directory: `server`.
   - Runtime: Node.

2. **Build & start**
   - Build command: `npm install` (or leave empty).
   - Start command: `npm start` or `node server.js`.

3. **Environment variables** (Render Dashboard → Environment)
   - `PORT` — Render sets this automatically; you can leave it.
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` — from Aiven MySQL.
   - `JWT_SECRET` — long random string (e.g. 32+ chars).
   - `TMDB_API_KEY` — from TMDB.
   - `STRIPE_SECRET_KEY` — Stripe secret key.
   - `STRIPE_WEBHOOK_SECRET` — from Stripe webhook (see below).
   - `STRIPE_PRICE_ID` — Stripe Price ID for ₹199/month.
   - `CLIENT_URL` — your frontend URL, e.g. `https://your-app.vercel.app`.

4. **Stripe webhook (production)**
   - Stripe Dashboard → Developers → Webhooks → Add endpoint.
   - URL: `https://YOUR-RENDER-SERVICE.onrender.com/api/payment/webhook`
   - Event: `checkout.session.completed`.
   - Copy the **Signing secret** (`whsec_...`) into Render as `STRIPE_WEBHOOK_SECRET`.

5. Deploy. Note the backend URL (e.g. `https://cinenova-api.onrender.com`).

---

## Frontend on Vercel (CineStream – client-only)

Use **one** of these two setups. Wrong **Root Directory** or **Output Directory** causes 404.

### Option A – Deploy from repo root (recommended)

1. **Import** the repo. Do **not** set a Root Directory (leave it empty / use repo root).
2. **Build & Output** (Settings → General → Build & Development Settings):
   - **Build Command:** leave default or `npm run build`
   - **Output Directory:** `client/dist`
   - **Install Command:** `cd client && npm install`
3. **Environment variable:** `VITE_OMDB_API_KEY` = your OMDB API key (https://www.omdbapi.com/apikey.aspx).
4. Root `vercel.json` and root `package.json` handle the build and SPA rewrites. Deploy.

### Option B – Deploy from `client` folder

1. **Import** the repo. Set **Root Directory** to **`client`** (edit and type `client`, save).
2. **Build & Output:**
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist` (must be exactly `dist`)
3. **Environment variable:** `VITE_OMDB_API_KEY` = your OMDB API key.
4. `client/vercel.json` provides SPA rewrites. Deploy.

### If you still get 404

- In Vercel → Project → **Settings** → **General** → **Build & Development Settings**, confirm **Output Directory** is either `client/dist` (Option A) or `dist` (Option B).
- Trigger a **new deployment** (Deployments → ⋮ on latest → Redeploy).

---

## Post-deploy

- Set Render `CLIENT_URL` to your Vercel URL (with `https://`).
- In Stripe Dashboard, ensure the webhook endpoint uses the live Render URL and the correct signing secret is in `STRIPE_WEBHOOK_SECRET`.
- Run database migrations (`server/scripts/init-db.sql`) on your Aiven MySQL if not done already.
