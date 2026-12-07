# Pratham Singh: Portfolio

Next.js 15 (App Router) + plain CSS + Framer Motion. Black and blue gradient theme.

## Run it on your computer
1. Install Node.js 18.18 or newer from nodejs.org
2. In this folder run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:3000

## Put it online for free (Vercel)
1. Create a free GitHub account and upload this folder as a new repository (do not upload `node_modules` or `.next`).
2. Go to vercel.com, sign in with GitHub, click **Add New → Project**, pick the repository and click **Deploy**.
3. You get a link like `pratham-singh.vercel.app`, which you can share with HR and hiring managers. You can add your own domain later in Vercel's settings.

### Or host it on GitHub Pages
This repo includes `.github/workflows/deploy.yml`. In the repository go to **Settings → Pages**, set **Source** to **GitHub Actions**, and every push to `main` publishes the site at `https://<your-username>.github.io/<repo-name>/`.

Netlify works too: build command `npm run build`, publish directory `out`.

## Edit the content
All text, numbers, jobs and skills are in `app/data.js`. Change them there and the site updates.
Your photo is `app/pratham.png` (a 400×400 square works best).

## Files
- `app/page.js`: page layout and sections
- `app/components/Interactive.js`: animations (counters, scroll reveal, tilt cards, cursor glow, dashboard bars)
- `app/globals.css`: all styling and the colour theme (variables at the top)
