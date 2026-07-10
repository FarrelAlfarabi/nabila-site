# Nabila Nur Fitri Amalina Siregar — Portfolio (Flowy-inspired)

A React + Vite + Tailwind single-page portfolio, styled after a warm, rounded
agency-style reference (arched photo frame, cream background, teal/coral/gold
accent blocks).

## Run locally
```
npm install
npm run dev
```

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo. Vercel auto-detects Vite
   (framework preset already set in `vercel.json`). Click Deploy.

Or from the CLI:
```
npm install -g vercel
vercel
```

## Before you deploy
- Add a photo at `public/profile.jpg` and update `src/components/ArchFrame.jsx`
  to render it (currently a placeholder).
- Add your CV PDF at `public/Nabila-Siregar-CV.pdf` — the Download CV button
  already links here.
- All content — experience, education, skills, highlights — lives in
  `src/data.js`, sourced from your resume. Edit that one file to update it.
