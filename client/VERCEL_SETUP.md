# Fix 404 on Vercel – Do This Exactly

## 1. Push latest code
Make sure all changes are pushed to your GitHub repo (e.g. Cinestream).

## 2. In Vercel dashboard
Go to your project → **Settings** → **General** → **Build & Development Settings**.

Set these **exactly**:

| Setting | Value |
|--------|--------|
| **Root Directory** | `client` |
| **Framework Preset** | Vite |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | *(leave empty)* |

Click **Save**.

## 3. Environment variable
**Settings** → **Environment Variables** → Add:
- **Name:** `VITE_OMDB_API_KEY`
- **Value:** your OMDB API key (from https://www.omdbapi.com/apikey.aspx)

Save and apply to Production.

## 4. Redeploy
Go to **Deployments** → click **⋯** on the latest deployment → **Redeploy**.

Wait for the build to finish. Then open your site URL again.

---

If you still get 404, check **Deployments** → click the latest deployment → **Building**: make sure the build **succeeds** and that the output shows `dist` with `index.html` and `404.html`.
