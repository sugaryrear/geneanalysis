




<img width="1903" height="899" alt="healthimg" src="https://github.com/user-attachments/assets/31ae2d86-96b6-418f-a6f2-f41552ae7bd2" />

# Genes on a Fork — static demo

This folder is a portable GitHub Pages package for the browser-based demo currently served by `demo.php`. It turns the existing PHP wrapper into ordinary HTML while preserving the client-side app, existing demo content, styles, illustrations, and local WebAssembly-backed database. GitHub Pages does not run PHP.

The package is intended to be copied into the root of a **new, separate GitHub repository**. It does not create that repository or publish anything from this workspace.

## What is included

- The current Genes on a Fork React interface and the client-side demo enhancement scripts.
- Local CSS, illustrations, favicon, and the PGlite JavaScript, WebAssembly, and database files required by the app.
- A static entry page and a 404-page copy so app routes can load directly and survive refreshes on GitHub Pages.
- A small Node.js build script that adapts asset paths and the app router for the eventual Pages URL.
- A GitHub Actions workflow that builds and deploys the site when `main` is updated.

The source `demo.php`, PHP libraries/endpoints, private legacy demo data, and other website files are intentionally not included. PHP-only redirects, response headers, and request-dependent rendering cannot run on GitHub Pages. The client-side app remains interactive; features that require a PHP endpoint are not provided by this package.

## Features and behavior

The site uses the existing browser-side application and its demo content. The UI can navigate its client-side sections, render the local demo data, and use current interactive widgets. The compiled PGlite module loads its bundled database and WebAssembly from the same static `assets` directory.

The following limitations apply:

- The app can make optional variant lookups to MyVariant.info and gnomAD from the visitor's browser. Those services and network access are outside this repository's control.
- Some existing illustrations are served from `cdn.genesonafork.sytes.net`; those images require that public host to remain available.
- The previous PHP-generated Vitamins & Minerals fallback is not part of static hosting. The normal client-rendered route is retained.
- GitHub Pages does not allow this project to set PHP response headers or the prior cache policy. The static page uses a CSP meta policy matching the existing script, style, image, and API sources; headers that cannot be expressed as page metadata may differ. The HTML also keeps the existing `noindex, nofollow` and `no-referrer` metadata.

## Run and build locally

Requires Node.js 22 or later. No npm dependencies or install step are needed.

From the root of this folder:

```powershell
node scripts/build-static-site.mjs
python -m http.server 8000 --directory dist
```

Open `http://localhost:8000/`. Serve the generated files over HTTP rather than opening `index.html` with a `file://` URL: browsers restrict WebAssembly and database fetches from local files.

To check a simulated GitHub Pages project path locally:

```powershell
node scripts/build-static-site.mjs --base-path /demo-repository
```

The generated site uses `/demo-repository/` for its app and assets. For a root-hosted Pages site, such as `owner.github.io`, use `/` (the default).

## Deploy to the separate GitHub repository

1. Create an empty repository on the GitHub account you intend to use. It does not need to be connected to this coding session.
2. Copy the **contents** of this folder (including `.github`, `assets`, `scripts`, and `index.template.html`) into that repository's root. Do not copy the generated `dist` directory.
3. Push the `main` branch.
4. In the new repository, open **Settings → Pages** and choose **GitHub Actions** as the deployment source.
5. After the `Deploy static demo to GitHub Pages` workflow succeeds, open its Pages deployment URL.

The workflow detects whether the repository is a project site or an `owner.github.io` site, then builds paths for the matching URL. `404.html` is generated with the same base path so deep-linking and refreshes continue to load the client-side app.

## Privacy and responsible use

All files in a public GitHub repository and deployed Pages site can be viewed and downloaded by anyone. This package contains the current demo content and local demo database. Before making the destination repository public or enabling Pages, review those files and ensure they contain only material you are authorized to publish. Do not add real genetic files, private user data, credentials, or server-side configuration.

Genetic traits and variant annotations in a demonstration interface are informational examples, not a medical diagnosis or treatment recommendation. External API requests are made directly from each visitor's browser and are subject to those providers' privacy practices.

## Updating the demo files

When preparing a newer demo, replace the matching assets in this package with reviewed files from the website and rerun the build. The build script intentionally verifies the expected current bundle fragments; if the upstream app build changes its router or preload code, update and test those adjustments rather than weakening the checks.
