# CINEGOATS

Static portfolio site (HTML/CSS/JS, no build step).

## Edit content
- **Email / Instagram link** → `CONFIG` at the top of `script.js`
- **Videos** → `VIDEOS` array in `script.js` (YouTube id or Instagram reel id)
- **Text / stats** → `index.html`
- **Photos** → `assets/`

## Host on GitHub Pages
1. Create a new repo on GitHub (e.g. `cinegoats`).
2. Push this folder:
   ```
   git init
   git add .
   git commit -m "CINEGOATS site"
   git branch -M main
   git remote add origin https://github.com/<you>/cinegoats.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main` / `(root)` → Save.
4. Site goes live at `https://<you>.github.io/cinegoats/` in a minute or two.
