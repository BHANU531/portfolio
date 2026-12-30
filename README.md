# Bhanu Kumar Kotha · Portfolio

[View the portfolio on GitHub Pages](https://bhanu531.github.io/portfolio/)

A static, One Piece–inspired engineering portfolio. Open [index.html](index.html) in a browser to preview the site. The site uses relative URLs, local WOFF2 fonts, and responsive WebP illustrations. It runs without a build step or an application server.

## Publish on GitHub Pages

1. Keep `index.html`, `.nojekyll`, `style.css`, `story.css`, `site.js`, `assets/`, `projects/`, and `blog/` at the root of your repository. If you are using the ZIP, extract it first.
2. Check the contact links on the homepage and in the downloadable résumé. Both use GitHub and LinkedIn.
3. Push the site to the `main` branch of the repository you want to use.
4. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save.
5. Open the published URL shown in Pages and test a project, a blog post, and the résumé download.

The same files work at the account root and under a project path. See [GitHub’s instructions for choosing a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Update the content

- Edit `index.html` to change the introduction, employment history, education, skills, and blog index.
- Replace `assets/bhanu-kumar-kotha-resume.pdf` to update both résumé links.
- The four project pages live in `projects/`. The CUDA page uses `projects/cuda.js` to illustrate scheduling three independent neural networks. Its time units are hypothetical. The Go lab links to the [system design repository](https://github.com/BHANU531/System_design).
- Each AI article in `blog/` has its own HTML file. When adding one, update the blog index and the previous article’s next link. Keep existing exercise IDs so the links in Technical Skills still work.
- The System Design filter links directly to the engineering journal on GitHub.
- `style.css` defines the site theme. `story.css` handles long-form pages. Navigation, skill selection, blog filters, and the portrait viewer live in `site.js`.

## Artwork and fonts

The poster opens the standalone [cartoon portrait](assets/bhanu-kumar.webp). Only the illustrated version of the supplied photo is bundled. Font licenses are included in `assets/fonts/`.
