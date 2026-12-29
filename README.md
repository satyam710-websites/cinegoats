# MTF — More Than Films

Static portfolio site (HTML/CSS/JS, no build step).

- `index.html`: home page
- `portfolio.html`: every video, with filters

## Edit content
- **Email / Instagram link** → `CONFIG` at the top of `script.js`. While `email` is empty, the contact buttons open Instagram.
- **Videos** → `VIDEOS` array in `script.js`. Each video is listed once:
  - `featured: true` shows it on the home page as well as the portfolio page
  - `kind` is `"music"`, `"brand"` or both, and drives the portfolio filters
- **Text** → `index.html`
- **Artists & labels** → listed in both `index.html` (scrolling rows) and `portfolio.html`
- **On-set photos** → the `.shot` buttons in `index.html` (files in `assets/`). The ones drifting behind the Philosophy text are in `FLOAT` in `script.js`.
- **Cover photo** → `assets/cover.png`
- **Logo** → `assets/logo.svg` (vector redraw of `logo.jpeg`)

## Preview locally
```
python -m http.server 5500
```
Then open http://localhost:5500

## Publish
Hosted on GitHub Pages from `main`. Commit and push; the site updates in a minute or two.
If the site address changes, update the `og:image` URL in `index.html` and `portfolio.html`.
