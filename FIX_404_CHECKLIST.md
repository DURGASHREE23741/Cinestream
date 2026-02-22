# Why local works but Vercel shows 404 – fix checklist

**Local works** because Vite’s dev server serves your app and handles all routes.  
**Vercel returns 404** because it must be told where the built files are and to send all routes to `index.html`. That only happens if the repo and Vercel settings match.

---

## Step 1: Make sure GitHub has these files at repo root

Your **Cinestream** (or whatever repo Vercel uses) must have at the **root** of the repo:

- `package.json` (with `"build": "cd client && npm install && npm run build"`)
- `vercel.json` (with `outputDirectory: "client/dist"` and `rewrites`)
- `client/` folder (with the React app inside)

If you only pushed the `client` folder to GitHub, the root has no `package.json` or `vercel.json` → Vercel can’t use our config → 404.

**Fix:** From your local project (Netflix folder) run:
```bash
git add .
git commit -m "Add root vercel.json and package.json for Vercel"
git push origin main
```
(Use the same remote that Vercel deploys from.)

---

## Step 2: Vercel project settings (must match exactly)

In **Vercel** → your project → **Settings** → **General** → **Build & Development Settings**:

| Setting | Must be |
|--------|--------|
| **Root Directory** | **Empty** (click Edit and clear it if it says `client`) |
| **Build Command** | `npm run build` |
| **Output Directory** | `client/dist` |
| **Install Command** | `cd client && npm install` |

If **Root Directory** is `client`, Vercel ignores the root `vercel.json` and uses a different build. If **Output Directory** is wrong, Vercel doesn’t serve your built app. Both cause 404.

---

## Step 3: Redeploy with cache clear

- **Deployments** → **⋯** on latest deployment → **Redeploy**
- Turn **on** “Clear cache and redeploy”
- After deploy, open the **production URL** (e.g. `https://cinestream-xxx.vercel.app`)

---

## Step 4: If still 404 – check the build

- Open the latest **Deployment** → **Building** (or **Logs**).
- Build must **succeed**.
- In the log you should see something like “Output directory: client/dist” and that files were written there.

If the build **fails**, fix the error (e.g. missing `VITE_OMDB_API_KEY`, dependency error). No successful build → no `index.html` → 404.

---

## Summary

| Where | What |
|-------|------|
| **GitHub repo root** | `package.json` + `vercel.json` + `client/` folder |
| **Vercel Root Directory** | Empty |
| **Vercel Output Directory** | `client/dist` |
| **Vercel Install Command** | `cd client && npm install` |

Once the repo and these Vercel settings are correct, the deployed site should stop showing 404 and behave like local.
