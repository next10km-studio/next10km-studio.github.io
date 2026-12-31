# NEXT10KM website

Static site. No build step is needed to serve it, no external requests, no cookies, no trackers, system fonts only.

- `index.html` redirects to `en/` or `ko/` by browser language.
- `en/`, `ko/` each have `index.html`, `press/`, `privacy/`.
- `assets/` CSS, JS, images, logos, press files. `favicon.svg`, `apple-touch-icon.png`, `404.html`.
- `_tools/build.mjs` regenerates all HTML from one template (copy lives in the strings at the top). `_tools/capture.mjs` makes `_captures/` and the OG image. Folders starting with `_` are skipped by Jekyll on GitHub Pages.

## Edit

1. Change text or links in `_tools/build.mjs`, then run `node site/_tools/build.mjs`.
2. Set the contact address and public URL when known:
   `CONTACT_EMAIL=you@example.com SITE_URL=https://ORG.github.io/REPO/ node site/_tools/build.mjs`
   (SITE_URL adds canonical, hreflang and an absolute og:image. Without it the contact shows a placeholder.)
3. Optional preview: open `site/index.html`, or `npx serve site`.

## Deploy to GitHub Pages

1. Create a new public GitHub repository (for example `next10km.github.io` for a root site, or any name for a project site).
2. Push the contents of `site/` as the repository root (so `index.html` is at the top level). Exclude `_captures/` if you want a lighter repo.
3. Repository Settings > Pages > Build and deployment > Source: "Deploy from a branch", Branch `main`, folder `/ (root)`. Save.
4. After a minute the site is live at `https://ORG.github.io/REPO/`. Rebuild with SITE_URL set to that address and push again.
5. Custom domain (optional): Settings > Pages > Custom domain, add DNS records as GitHub shows, enable "Enforce HTTPS", and add a `CNAME` file containing the domain at the site root.

## Before public release

- Privacy text is a plain-language draft; the CEO should review it.
- Contact email is a placeholder until decided.
- Rift Guardian and CINDERWHEEL art: CINDERWHEEL key art is concept art with a working title; replace when final.
- Image sources are our own game assets (Fuse Slide store art, CINDERWHEEL concept key art), copied and resized to WebP.
