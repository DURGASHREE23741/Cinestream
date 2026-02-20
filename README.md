# CineNova Pro

Production-ready premium OTT streaming platform — dark glassmorphism UI, TMDB movies, Stripe payments, JWT auth, and admin dashboard.

## Tech stack

- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, React Router, Axios, React Hot Toast, Context API
- **Backend:** Node.js, Express, MySQL (Aiven), bcrypt, JWT, CORS, Stripe
- **Movie data:** TMDB API

## Prerequisites

- Node.js 18+
- MySQL 8 (e.g. Aiven)
- TMDB API key
- Stripe account (test/live keys, webhook, price for ₹199/month)

## Quick start

### 1. Database

Create a MySQL database and run the schema:

```bash
mysql -h YOUR_HOST -u YOUR_USER -p YOUR_DB < server/scripts/init-db.sql
```

Or paste the contents of `server/scripts/init-db.sql` into your MySQL client.

### 2. Backend

```bash
cd server
cp .env.example .env
# Edit .env with your DB, JWT_SECRET, TMDB_API_KEY, Stripe keys, CLIENT_URL
npm install
npm run dev
```

Server runs at `http://localhost:5000`.

### 3. Frontend

```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:5173`. Vite proxies `/api` to the backend.

### 4. Environment variables

**Server (`.env` in `server/`):**

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default 5000) |
| `DB_HOST` | MySQL host (e.g. Aiven) |
| `DB_USER` | MySQL user |
| `DB_PASSWORD` | MySQL password |
| `DB_NAME` | Database name |
| `JWT_SECRET` | Secret for JWT (min 32 chars) |
| `TMDB_API_KEY` | From https://www.themoviedb.org/settings/api |
| `STRIPE_SECRET_KEY` | Stripe secret key (sk_test_... or sk_live_...) |
| `STRIPE_WEBHOOK_SECRET` | From Stripe webhook (whsec_...) |
| `STRIPE_PRICE_ID` | Stripe Price ID for ₹199/month (price_...) |
| `CLIENT_URL` | Frontend origin (e.g. http://localhost:5173) |

**Stripe setup:**

1. Create a Product and a recurring Price (₹199/month) in Stripe Dashboard.
2. Copy the Price ID into `STRIPE_PRICE_ID`.
3. For local webhook testing use Stripe CLI:  
   `stripe listen --forward-to localhost:5000/api/payment/webhook`  
   and set `STRIPE_WEBHOOK_SECRET` to the printed `whsec_...`.
4. In production, add a webhook endpoint in Stripe pointing to  
   `https://your-api.com/api/payment/webhook`  
   and set `STRIPE_WEBHOOK_SECRET` to that endpoint’s signing secret.

**First admin user:**  
Insert manually in MySQL (use a bcrypt hash for password):

```sql
INSERT INTO users (name, email, phone, password, role)
VALUES ('Admin', 'admin@example.com', '0000000000', '<bcrypt-hash>', 'admin');
```

Generate bcrypt hash (Node):  
`require('bcrypt').hashSync('yourPassword', 10)`

---

## Deployment

### Backend (Render)

1. New **Web Service**, connect repo, root directory: `server`.
2. Build: leave empty or `npm install`.
3. Start: `npm start` (or `node server.js`).
4. Add env vars in Render dashboard (all from table above). Set `CLIENT_URL` to your frontend URL (e.g. `https://your-app.vercel.app`).
5. After deploy, copy the service URL (e.g. `https://your-api.onrender.com`) for frontend and Stripe.

### Frontend (Vercel)

1. New project, connect repo, root directory: `client`.
2. Build: `npm run build`, output: `dist`.
3. Add env: `VITE_API_URL=https://your-api.onrender.com/api` (your Render backend URL + `/api`).
4. Deploy.

### Stripe in production

1. In Stripe Dashboard → Developers → Webhooks, add endpoint:  
   `https://your-api.onrender.com/api/payment/webhook`  
   Events: `checkout.session.completed`.
2. Copy signing secret into Render env as `STRIPE_WEBHOOK_SECRET`.
3. Ensure success/cancel URLs in backend use your real `CLIENT_URL` (already use `process.env.CLIENT_URL`).

### Database (Aiven)

1. Create MySQL service in Aiven.
2. Use “Connection information” (host, port, user, password) and default database (or create one).
3. Run `server/scripts/init-db.sql` via MySQL client or Aiven console.
4. Set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` in Render.

---

## Project structure

```
server/
  config/db.js           # MySQL pool
  middleware/            # verifyToken, adminOnly
  routes/                # auth, movies, payment, admin
  scripts/init-db.sql
  server.js
  .env.example

client/
  src/
    components/          # Navbar, MovieCard, MovieRow, Sidebar, LoadingSkeleton
    context/AuthContext.jsx
    pages/               # Landing, Signup, Login, Dashboard, Pricing, Admin, PaymentSuccess
    services/api.js
    App.jsx, main.jsx, index.css
  .env.example
```

## Features

- **Landing:** Hero (TMDB featured), Trending, Top Rated, Popular; Login/Signup/Pricing in navbar.
- **Auth:** Signup (name, email, phone, password with validation), Login (JWT), logout, protected routes.
- **Dashboard:** Catalog from TMDB; free = limited rows, premium = full; upgrade CTA.
- **Pricing:** Free plan, Premium ₹199/month; Stripe Checkout; success → update subscription via webhook.
- **Admin:** Overview (total users, premium count, revenue, payment count), Users (table, promote to admin, delete), Payments table; sidebar; role-protected.
- **UI:** Dark glassmorphism, indigo accent, Framer Motion, toasts, loading skeletons, responsive layout.

## License

MIT.
