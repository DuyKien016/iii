# Anti‑Scam Chat

A simple static homepage for an anti‑scam chat assistant. The page uses a white background and a blue primary button.

## Files
- `index.html`: Main page markup
- `styles.css`: Styles (white background, blue buttons)
- `script.js`: Minimal interactivity for demo chat

## Run locally
Use any static server. Example with Python:

```bash
python3 -m http.server 5173 --directory /workspace
```

Then open `http://localhost:5173/` and click `Start chat`.

You can also just open `index.html` directly in a browser (double‑click), though some browsers restrict certain features when loading from `file://`.

## Deploy
Serve these three files via any static hosting (Netlify, GitHub Pages, Vercel static, S3, etc.).