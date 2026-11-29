# DES.RETAIL — Deployment Guide

This project is a frontend-only React e-commerce demonstration. It does not include a backend, database, or payment processing. It can be deployed to static hosting platforms.

## Build Configuration

| Item | Value |
|---|---|
| **Build command** | `npm run build` |
| **Output directory** | `dist/` |
| **SPA routing fallback** | `dist/index.html` serves as fallback for all routes |
| **Preserved files** | `dist/index.html`, `dist/assets/` |

## Production Build

Run the following to create a production build:

```bash
npm run build
```

This command:
1. Runs `tsc -b` for TypeScript type-checking
2. Runs `vite build` to produce the production bundle in `dist/`

The `dist/index.html` can be served by any static web server (GitHub Pages, Cloudflare Pages, Netlify, etc.).

## SPA Routing Fallback

The app uses React Router with client-side routing. The following fallback configuration is needed for hosts that support custom rewrite/redirect rules:

```
# Redirect all unmatched routes to index.html
/*  /index.html   200
```

This ensures that navigating to `/women`, `/product/W-001`, `/category/essentials`, etc. works correctly even on fresh host deployments.

## Hosting Platforms

The following platforms are known to work with this build output:

| Platform | Configuration |
|---|---|
| **Cloudflare Pages** | - Framework: Vite<br>- Build command: `npm run build`<br>- Output directory: `dist`<br>- Add the SPA fallback rewrite above |
| **Netlify** | - Build command: `npm run build`<br>- Publish directory: `dist`<br>- Add a `_redirects` file with `/* /index.html 200` |
| **GitHub Pages** | - Build: `npm run build`<br>- Serve the `dist/` folder<br>- Note: GitHub Pages' default App routing may need the fallback above |

## Development Workflow

```bash
# Install dependencies
npm ci

# Run lint
npm run lint

# TypeScript check
npx tsc -b

# Build for production
npm run build

# Run Playwright E2E tests (requires running dev server)
# Start dev server in background: vite --port 5173 --host &
npm run test:e2e
```

## Notes

- This is a **frontend demonstration only**. No backend, database, or payment processing is included.
- All data is sourced from local JSON files and Unsplash CDN imagery.
- The demo checkout creates a mock order confirmation — no payment is collected or processed.
- LocalStorage-based cart persistence is used; cart data is not retained after browser clear.
- To add real commerce functionality, a backend, database, and payment provider integration are required.

## Checklist Before Deploy

- [ ] Run `npm run build` — confirm `dist/index.html` is produced
- [ ] Run `npm run lint` — no new errors
- [ ] Run `npx tsc -b` — no type errors
- [ ] Configure SPA routing fallback for your hosting platform
- [ ] Verify favicon (`/favicon.svg`) and icons are included
- [ ] Confirm `robots.txt` and `sitemap.xml` are in `public/`