# NoNetGpt – GitHub Pages Deploy (Vite)

Deploy URL format: https://arunausa.github.io/NoNetGpt/

## Steps
1) Put these files at your REPO ROOT.
2) Move your source into `src/`:
   - App.jsx, main.jsx, App.css, index.css
   - components/, assets/, hooks/, lib/
3) Commit & Push (main):
   git add .
   git commit -m "setup: vite + gh-pages"
   git push origin main
4) Enable GitHub Pages → Source: GitHub Actions.
5) Wait for the workflow, then open:
   https://arunausa.github.io/NoNetGpt/
