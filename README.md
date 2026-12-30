# Bhanu Kumar Kotha · Portfolio

[View the portfolio on GitHub Pages](https://bhanu531.github.io/portfolio/)

A static, One Piece–inspired engineering portfolio. Open [index.html](index.html) in a browser to preview the site. The site uses relative URLs, local WOFF2 fonts, and responsive WebP illustrations. It runs without a build step or an application server.

## GitHub Pages

Each push to `main` runs [Publish portfolio](.github/workflows/pages.yml). The workflow publishes `index.html`, `style.css`, `story.css`, `site.js`, and the `assets/`, `projects/`, and `blog/` directories. Check the [deployment history](https://github.com/BHANU531/portfolio/actions/workflows/pages.yml) to see which revision is live.

For a new repository, select **GitHub Actions** under **Settings → Pages → Build and deployment** and run **Publish portfolio** on `main`. The static files also work under a project path. Both the site and downloadable résumé use GitHub and LinkedIn for contact.

## Update the content

- Edit `index.html` to change the introduction, employment history, education, skills, and blog index.
- Replace `assets/bhanu-kumar-kotha-resume.pdf` to update both résumé links.
- The four project pages live in `projects/`. The CUDA page uses `projects/cuda.js` to illustrate scheduling three independent neural networks. Its time units are hypothetical. The Go lab links to the [system design repository](https://github.com/BHANU531/System_design).
- Each AI article in `blog/` has its own HTML file. When adding one, update the blog index and the previous article’s next link. Keep existing exercise IDs so the links in Technical Skills still work.
- The System Design filter links directly to the engineering journal on GitHub.
- `style.css` defines the site theme. `story.css` handles long-form pages. Navigation, skill selection, blog filters, and the portrait viewer live in `site.js`.

## Artwork and fonts

The poster opens the standalone [cartoon portrait](assets/bhanu-kumar.webp). Only the illustrated version of the supplied photo is bundled. Font licenses are included in `assets/fonts/`.
