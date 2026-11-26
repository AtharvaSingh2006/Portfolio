# Atharva Singh — Portfolio

A responsive, dark-themed personal portfolio built with plain HTML, CSS and JavaScript. It is designed for static hosting on GitHub Pages or Cloudflare Pages.

## Run locally

Open `index.html` in a browser, or start a local static server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy on GitHub Pages

1. Create a public GitHub repository, for example `atharva-portfolio`.
2. Upload the contents of this folder (the `index.html` file must be at the repository root).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. GitHub will publish the site at `https://<username>.github.io/atharva-portfolio/`.

## Deploy on Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select this repository.
4. As this is a static HTML site, leave the build command empty and set the output directory to `/` (the repository root).
5. Deploy. Cloudflare will provide a `*.pages.dev` URL and can automatically redeploy on future pushes.

## Before publishing

- Update the placeholder email `atharva@example.com` in `index.html`.
- Check every project description and repository link; edit them to match the current state of each project.
- The ten uploaded certificates are included in `assets/certificates/` and open in a new browser tab when clicked. The HTML5 certificate file contains a different recipient name in the uploaded document; verify or replace it before presenting it as your credential.
- The AWS certificate displays the recipient as “ATHARVA SINGH SINGH”; the portfolio card uses the course title and does not alter the certificate PDF.
- Add a résumé PDF and a real profile photo only if you want them shown; neither has been fabricated for this version.

## Notes

- No framework, build step, database or server runtime is required.
- External fonts are loaded from Google Fonts. A system-font fallback is included in CSS.
- Animations respect the visitor's reduced-motion preference.
