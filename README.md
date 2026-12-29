# MTF — More Than Films

Static portfolio site (HTML/CSS/JS, no build step).

## Edit content
- **Email / Instagram link** → `CONFIG` at the top of `script.js`
- **Videos** → `VIDEOS` array in `script.js` (YouTube id or Instagram reel id)
- **Text / stats** → `index.html`
- **On-set photos** → `PHOTOS` array in `script.js` (files in `assets/`)
- **Cover photo** → `assets/cover.jpeg`
- **Logo** → `assets/logo.svg` (vector redraw of `logo.jpeg`)

## Preview locally
```
python -m http.server 5500
```
Then open http://localhost:5500

## Publish
Hosted on GitHub Pages from `main`. Commit and push; the site updates in a minute or two.
If the site address changes, update the `og:image` URL in `index.html`.
