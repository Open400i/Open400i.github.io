# Open400i website

A static, responsive project website and documentation set for Open400i, in
the retro neon style. It works on phones (collapsible menu and sidebars, no
sideways scrolling), tablets and desktops, and without JavaScript.

## Preview locally

From this directory:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser. To check the phone layout, use
the browser's device toolbar (for example 390 x 844).

## Publish with GitHub Pages

1. Copy the contents of this folder into the publishing directory of your website repository.
2. Ensure `index.html` is at the publishing root.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main`, and choose `/ (root)` (or the folder where you placed these files).
5. Save and wait for the Pages deployment to finish.

## Files

- `index.html` — home page; `docs/*.html` — the handbook (the docs pages are plain HTML, edit them directly).
- `assets/site.css` — all styles; the phone layout is in the `max-width:900px` and `max-width:760px` blocks at the end.
- `assets/site.js` — phone menu button and folding sidebars.
- `assets/open400i-logo-1200.jpg`, `assets/open400i-logo-640.jpg` — compressed logo used by the pages (the original `open400i-logo.png` is kept as the master).
- `assets/screens/` — 5250 screenshots copied from the Open400i repository (`docs/images/`).

## Keeping it current

- Content reflects Open400i 0.6.0 and the repository README as of 2026-12-07 (5250 screens, occ, GnuCOBOL, rpgc).
- When the README or `docs/plan.md` changes, update the status panel in `index.html`, `docs/roadmap.html` and `docs/languages.html`.
- The source repository is https://github.com/MikeWylde/Open400i; the GitHub buttons and clone commands use it.

## License

Open400i is released under the MIT License. Third-party components it builds or bundles (GnuCOBOL, GMP) keep their own licenses; see the About page.

## Donate link

Set `DONATE_URL` at the top of `assets/site.js`.

## Important

Open400i is an independent learning system. It is not affiliated with IBM, contains no IBM code and is not compatible with IBM i.
