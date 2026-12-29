# MTF — More Than Films

Static portfolio site (HTML/CSS/JS, no build step).

- `index.html`: home page
- `portfolio.html`: every video, with filters

## Edit content
- **"Get in touch" email / Instagram link** → `CONFIG` at the top of `script.js`. While `email` is empty, the contact buttons open Instagram.
- **Visible email and phone number** → the `.call` line in `index.html` and `portfolio.html` (change both the link and the visible text)
- **Videos** → `VIDEOS` array in `script.js`. Each video is listed once:
  - `featured: true` shows it on the home page as well as the portfolio page
  - `kind` is `"music"`, `"brand"` or both, and drives the portfolio filters
- **Text** → `index.html`
- **OUR COLLABORATORS** → listed in both `index.html` (scrolling rows) and `portfolio.html`
- **On-set photos** → the `.shot` buttons in `index.html` (files in `assets/`, the five posters in `assets/photos/`). The ones drifting behind the Philosophy text are in `FLOAT` in `script.js`.
- **Cover photo** → `assets/cover.png`
- **Logo** → `assets/logo.svg` (vector redraw of `logo.jpeg`)

## Preview locally
```
python -m http.server 5500
```
Then open http://localhost:5500

## Publish
Live at https://morethanfilms.com (custom domain set in the repo under Settings → Pages; keep the `CNAME` file GitHub adds).

If you changed `style.css` or `script.js`, raise the `?v=` number on both files in `index.html` and `portfolio.html`. Otherwise returning visitors can get the new page with their old styles.

Hosted on GitHub Pages from `main`. Commit and push; the site updates in a minute or two.
If the site address changes, update the `og:image` URL in `index.html` and `portfolio.html`.
