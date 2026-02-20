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

## Frontend on Vercel

1. **Create project**
   - Import repo, set root to `client`.

2. **Build**
   - Framework: Vite.
   - Build command: `npm run build`.
   - Output directory: `dist`.

3. **Environment variable**
   - `VITE_API_URL` = `https://YOUR-RENDER-SERVICE.onrender.com/api`  
     (your Render backend URL + `/api`).

4. Deploy. Note the frontend URL.

---

## Post-deploy

- Set Render `CLIENT_URL` to your Vercel URL (with `https://`).
- In Stripe Dashboard, ensure the webhook endpoint uses the live Render URL and the correct signing secret is in `STRIPE_WEBHOOK_SECRET`.
- Run database migrations (`server/scripts/init-db.sql`) on your Aiven MySQL if not done already.
