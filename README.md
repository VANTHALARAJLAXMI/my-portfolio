# Vanthala Rajlaxmi – Portfolio Website

Static website (HTML + CSS + JavaScript). No build step, no dependencies.

## Preview locally
Double-click `index.html`, or run `python3 -m http.server 8000` and open http://localhost:8000

## Things you should customize (all optional, 2 minutes)
1. **GitHub / LinkedIn / repo links** – open `js/main.js`, fill the `CONFIG` block at the top.
   Empty values keep those buttons hidden, so no broken links.
2. **Project screenshots** – save screenshots of your live sites as:
   - `assets/projects/northline.jpg`
   - `assets/projects/itda-paderu.jpg`
   - `assets/projects/ai-quest.jpg`
   - `assets/projects/mt-events.svg`
   - `assets/projects/nayavarnam.jpg`
   (about 1200×750). Until then, a styled preview card is shown automatically.
3. **Contact form** – by default it opens the visitor's email app addressed to you.
   For real submissions, create a free form at formspree.io and paste its URL into `CONFIG.formEndpoint`.
4. **Resume** – the download button uses `assets/docs/Vanthala_Rajlaxmi_Resume (3).pdf`.
5. After deploying, add your site URL to `<link rel="canonical">` and the Open Graph tags for best SEO and sharing previews.

## Deploy
**Netlify (easiest):** go to https://app.netlify.com/drop and drag this whole folder in. Done.
**GitHub Pages:** create a repo, upload all files, Settings → Pages → Deploy from branch `main` / root.
**Vercel:** `npm i -g vercel`, then run `vercel` inside this folder.
