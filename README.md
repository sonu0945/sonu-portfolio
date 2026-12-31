# Sonu Kushwaha: Portfolio
React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run (Node 18 or newer)
    npm install
    npm run dev       # local development
    npm run build     # production build in dist/
    npm run preview   # check the build

## Edit
- Text, skills, jobs, projects: `src/data.js`
- Social links: `github` and `linkedin` in `src/data.js` (full https URLs)
- Project buttons: `repo` and `demo` in `src/data.js`
- Resume: put your PDF at `public/Sonu_Kushwaha_Resume.pdf` (exact name, case-sensitive), then restart `npm run dev` or push again. Until then the site shows a placeholder.
- Hide the availability badge: `openToWork: false`

## Deploy to GitHub Pages
1. Create a GitHub repository.
2. In this folder: `git init -b main && git add . && git commit -m "Portfolio" && git remote add origin <repo-url> && git push -u origin main`
3. In the repository: Settings, Pages, Source: **GitHub Actions**.
4. Open the Actions tab and re-run the workflow if the first run failed. Later pushes deploy automatically.
