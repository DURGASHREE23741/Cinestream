# CineStream – Final Vercel deployment (fix 404)

Use **one** of these two methods. Wrong settings = 404.

---

## Method 1: Deploy from repo root (recommended)

Your repo has a `client` folder. Use the **repo root** as the project root on Vercel.

### 1. Push code
Push all project code (including root `package.json` and root `vercel.json`) to your GitHub repo.

### 2. Vercel project settings
- Open [Vercel Dashboard](https://vercel.com/dashboard) → your **CineStream** project → **Settings** → **General** → **Build & Development Settings**.
- Set:

| Setting | Value |
|--------|--------|
| **Root Directory** | *(leave empty – do not set `client`)* |
| **Framework Preset** | Other |
| **Build Command** | `npm run build` |
| **Output Directory** | `client/dist` |
| **Install Command** | `cd client && npm install` |

- Save.

### 3. Environment variable
- **Settings** → **Environment Variables**
- Add: **Name** `VITE_OMDB_API_KEY`, **Value** = your OMDB API key.
- Save.

### 4. Redeploy
- **Deployments** → **⋯** on latest → **Redeploy**.
- Wait for build to finish, then open your site.

---

## Method 2: Deploy from `client` folder

If you prefer to use the `client` folder as the project root:

| Setting | Value |
|--------|--------|
| **Root Directory** | `client` |
| **Framework Preset** | Vite |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | *(leave empty)* |

Add `VITE_OMDB_API_KEY` and redeploy as above.

---

## If you still get 404

1. **Check build**
   - **Deployments** → open latest deployment → **Building**.
   - Build must **succeed**. If it fails, fix the error (e.g. missing env, dependency issue).

2. **Check output**
   - In the same deployment, under **Output** (or build logs), confirm that `index.html` and an `assets` (or similar) folder are produced in `client/dist` (Method 1) or `dist` (Method 2).

3. **Clear and redeploy**
   - **Deployments** → **⋯** → **Redeploy** and enable **Clear cache and redeploy**.

4. **Re-import project**
   - Create a **new** Vercel project, import the **same** GitHub repo.
   - Use **Method 1** (Root Directory empty, Output Directory `client/dist`, Install Command `cd client && npm install`).
   - Add `VITE_OMDB_API_KEY` and deploy.

---

## Repo structure (for Method 1)

Your repo should look like this at the root:

- `package.json` (root – has `"build": "cd client && npm install && npm run build"`)
- `vercel.json` (root – installCommand, buildCommand, outputDirectory `client/dist`, rewrites)
- `client/`
  - `package.json`
  - `vercel.json` (rewrites only)
  - `index.html`
  - `src/`
  - `vite.config.js`
  - etc.

If your repo does **not** have a `client` folder (app is at root), use **Method 2** with Root Directory empty and rename/copy `client/vercel-standalone.json` to `vercel.json` at repo root, then set Output Directory to `dist` and Build Command to `npm run build`.
