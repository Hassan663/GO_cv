# GoCV — AI CV & Resume Builder

A React + Vite single-page app to build job-winning CVs with AI assistance,
15 professional templates, a live preview, real PDF export, postal-code →
address lookup, drafts, shareable links, and worldwide job matching.

## Tech stack

- **React 18** + **Vite 5**
- **three.js** (animated 3D hero logo, with an automatic 2D fallback)
- **lucide-react** icons
- **Vercel Serverless Function** (`/api/anthropic`) that proxies the Anthropic
  API so your key stays secret

## Project structure

```
gocv/
├── api/
│   └── anthropic.js      # Vercel serverless proxy (hides your API key)
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx           # the whole app (UI, builder, templates, PDF, 3D logo)
│   ├── main.jsx          # React entry
│   └── index.css         # global resets
├── index.html            # Vite entry
├── package.json
├── vite.config.js
├── vercel.json
├── .env.example
└── README.md
```

## 1. Run locally in VS Code

```bash
npm install
```

### Full app incl. AI (recommended)

1. Copy `.env.example` to `.env` and add your key (get one at
   https://console.anthropic.com):
   ```
   ANTHROPIC_API_KEY=sk-ant-xxxxxxxx
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000. AI features work too — the Vite dev server
   serves the `/api/anthropic` proxy locally using the key from your `.env`
   (no Vercel CLI needed for local dev). The key stays on the server and is
   never exposed to the browser.

> If AI calls fail, the real error now shows up inline / in the browser console
> and in the terminal running `npm run dev` (look for `[dev /api/anthropic]`).
> After editing `.env`, **restart `npm run dev`** so the new key is picked up.

### UI only

If you don't add a key, the app still runs at http://localhost:3000 — only the
AI features (Suggest with AI, Build with AI, Job Match, postal-code lookup) are
unavailable, and they'll show a clear "ANTHROPIC_API_KEY is not set" message.

## 2. Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## 3. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, **Add New → Project** and import the repo.
   Vercel auto-detects Vite (build `vite build`, output `dist`).
3. In **Settings → Environment Variables**, add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your key from https://console.anthropic.com
4. Deploy. The app is live and AI features work.

(You can also deploy straight from the folder with `vercel` / `vercel --prod`.)

## Notes

- **Security:** the API key lives only on the server — in `api/anthropic.js` on
  Vercel, and in the dev-only proxy inside `vite.config.js` locally. The browser
  never sees it.
- **AI model:** defaults to `claude-sonnet-4-6`. It is set in one place — the
  `AI_MODEL` constant near the top of the AI helpers in `src/App.jsx`. Change it
  there if your key needs a different model.
- **3D logo:** rendered with three.js; if WebGL is unavailable it falls back to a
  clean animated 2D logo automatically.
- **Developer credit** ("Designed & Developed by …") appears only in the site
  footer.

Made with care. Happy building!
