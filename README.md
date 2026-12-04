# Gabriel Mauro — resume site

Static, bilingual resume site built with HTML/CSS and small vanilla-JS scroll cues for the timeline and section waves.

## GitHub Pages

The published site lives in `docs/`. In the repository settings, open **Pages** and select:

1. **Deploy from a branch**
2. The deployment branch (usually `main`)
3. The `/docs` folder

The Portuguese page is `docs/index.html`; the English page is `docs/en.html`. Shared styles are in `docs/layout.css`.
The main sections pair text on the left with an illustration on the right; the career timeline spans the full content width and enlarges only the focused date as you scroll. A thin wave with continuous natural motion separates each section break.

The original resume, LinkedIn screenshots, Red Hat source logo, and unprocessed photo are local source material. `.gitignore` excludes them and the local design history from Git; the optimized, metadata-free photo and logos used by the site are inside `docs/assets/`.

If you deliberately add any ignored source file to a public repository, it will be visible in the GitHub repository even though it is outside the Pages output.
