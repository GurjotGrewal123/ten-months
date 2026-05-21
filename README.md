# ten-months

A minimal black-and-white anniversary site — ten months, letters, and Polaroid-style links to your Google Docs.

## Local preview

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Customize

1. **10th month letter** — edit `tenthMonthLetter` in `src/data/months.ts`.
2. **Months 1–9 Google Docs** — replace the placeholder URLs in `monthDocLinks` in the same file. Use share links with “Anyone with the link can view”.
3. **Footer initials** — change `s+g` in `src/App.tsx` if you like.
4. **GitHub Pages base path** — if your repo is not named `ten-months`, update `BASE_PATH` in the `predeploy` script in `package.json` to `/<your-repo-name>/`.

## Deploy to GitHub Pages

1. Create a new GitHub repository (e.g. `ten-months`).
2. Push this project:

   ```bash
   git add .
   git commit -m "Initial anniversary site"
   git remote add origin git@github.com:YOUR_USER/ten-months.git
   git push -u origin main
   ```

3. In the repo on GitHub: **Settings → Pages → Build and deployment → Source**: choose **GitHub Actions** or deploy from branch using the script below.

### Option A — deploy from your machine

```bash
npm run deploy
```

Then in **Settings → Pages**, set the site source to the `gh-pages` branch.

### Option B — GitHub Actions (recommended)

Add `.github/workflows/deploy.yml` (see below) so every push to `main` publishes the site.

Your site will be live at:

`https://YOUR_USER.github.io/ten-months/`
