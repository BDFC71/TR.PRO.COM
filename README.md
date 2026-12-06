# TR.PRO.COM — Real Football Tournaments

A static website for real-football (soccer) tournaments: leagues, knockout cups,
fixtures, results and standings. Inspired by the dark navy + green design of
FC Arena VS, but built for real football with its own TR.PRO.COM branding.

## Pages

- **index.html** — single-page site: hero, tournament cards, standings,
  fixtures/results with filters, teams grid, how-it-works, footer.
- **styles.css** — all styling (dark navy `#0F165A`, green accent, mobile-first).
- **app.js** — all data (teams, tournaments, fixtures) and rendering.
  Standings are computed from results in JS: win 3 points, draw 1, loss 0,
  tie-break by goal difference, then goals scored.

## Sample data

8 fictional clubs (Dhaka Thunder, Chittagong Kings, Sylhet Stars, Khulna
Warriors, Rajshahi Rovers, Barisal Bulls, Cumilla Comets, Mymensingh
Mavericks) in two groups of 4. Group-stage results are real-football
scores (2-1, 0-0, 3-2 …); the semi-final pairings follow from the tables.

## How GitHub Pages deploy works

1. Push to the `main` branch (or run the workflow manually from the
   Actions tab — `workflow_dispatch`).
2. `.github/workflows/pages.yml` runs two jobs:
   - **build**: checks out the repo, configures Pages, uploads the whole
     repo root (`.`) as the Pages artifact.
   - **deploy**: publishes the artifact to GitHub Pages (`deploy-pages@v4`).
3. In the repo go to **Settings → Pages → Build and deployment** and set
   **Source: GitHub Actions** (only needed once).
4. The site is live at `https://BDFC71.github.io/TR.PRO.COM/` a minute
   or two after the workflow finishes.

No build step is needed — the site is plain HTML/CSS/JS and can also be
opened locally by serving the folder (e.g. `python3 -m http.server`).
