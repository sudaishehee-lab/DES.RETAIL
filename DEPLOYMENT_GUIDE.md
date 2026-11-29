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

## Cloudflare Pages Configuration

The following configuration applies to a **free Cloudflare Pages preview deployment** connected to the existing GitHub repository `sudaishehee-lab/DES.RETAIL`:

| Setting | Value |
|---|---|
| **Project name** | `des-retail` (or as chosen by the user) |
| **Production branch** | `master` |
| **Framework** | Vite (select "Other" if auto-detection fails) |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | `/` |
| **Node.js** | 24 LTS (auto-selected) |

**Important restrictions for this preview deployment:**

- ✅ Do not purchase a domain
- ✅ Do not purchase a paid Cloudflare plan
- ✅ Do not create paid resources
- ✅ Do not expose credentials or API tokens
- ✅ Do not put credentials in source files, Git commits, logs or screenshots
- ✅ Do not bypass account security or MFA
- ✅ This is a **temporary preview only** — does not publish to production URL
- ✅ `master` branch remains the production branch
- ✅ No experimental changes merged into `master` merely to trigger deployment

**Preview URL:** Once the GitHub repository is connected to Cloudflare Pages, a preview deployment will be available at a URL such as `https://des-retail.<account-id>.pages.dev`. This URL is ephemeral and intended for testing only.

**SPA routing fallback:** Cloudflare Pages may automatically handle SPA routing, but if 404s occur on direct navigation (e.g., `/women`, `/product/W-001`), add a Rewrite rule:

```
Rule: /*  /index.html  200  (Type: Rewrite)
```

This must be added in the Cloudflare Pages dashboard → Settings → Branches → `<branch>` → Add a rewrite rule. Do not modify `_redirects` or `dist/` — the rewrite is a Pages configuration, not a file change.

## Other Hosting Platforms

| Platform | Configuration |
|---|---|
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
- [ ] For Cloudflare: Connect GitHub repo, select branch, start preview deployment
- [ ] For Cloudflare: Add SPA rewrite rule if 404s on direct navigation