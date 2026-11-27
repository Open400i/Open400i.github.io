# Open400i website

A static, responsive project website and starter documentation set for Open400i.

## Preview locally

From this directory:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Publish with GitHub Pages

1. Copy the contents of this folder into the publishing directory of your website repository.
2. Ensure `index.html` is at the publishing root.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main`, and choose `/ (root)` (or the folder where you placed these files).
5. Save and wait for the Pages deployment to finish.

## Customize before publishing

- Update the GitHub link in `index.html` to the actual Open400i source repository.
- Replace the clone URL placeholder in `docs/getting-started.html`.
- Keep documentation aligned with the real Makefile, source tree and implemented features.
- Replace the concept console with a real screenshot when the emulator has a working display.
- The official Open400i logo is in `assets/open400i-logo.png` and is used in the homepage and documentation headers.

## Important

This is a static website starter. It does not implement or emulate IBM i. Open400i is an independent project and is not affiliated with IBM. The roadmap and console are illustrative, and the documentation distinguishes design goals from verified implementation.
