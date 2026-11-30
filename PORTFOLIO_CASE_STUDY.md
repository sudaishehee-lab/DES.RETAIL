# DES.RETAIL — Phase 5: Portfolio Case Study

## Project Objective

**DES.RETAIL** is a demonstration project serving as the first showcase for an international custom website development studio. It demonstrates professional frontend web development capabilities, design aesthetics, and engineering best practices — not a commercial fashion store.

## Design Direction

| Aspect | Description |
|---|---|
| **Visual aesthetic** | Minimalist luxury — ivory/white/black/charcoal/stone palette. Elegant serif typography with clean sans-serif body. Editorial photography style. Asymmetric grid layouts. |
| **Mood** | Quiet luxury, restraint, considered design. "The architecture of restraint" — designed to be worn for years, not seasons. |
| **Target impression** | Professional, trustworthy, technically capable, design‑savvy. Demonstrates that the studio can deliver polished, accessible, performant websites without budget or proprietary imagery. |
| **What is and is not implemented** | ✅ Frontend demonstration only. ✅ No backend, database, or payment processing. ✅ No real commerce. ✅ Demo checkout clearly labeled. ✅ No customer data collection. |

## Technologies

| Category | Details |
|---|---|
| **Framework** | React 19 + Vite 8.4.0 |
| **Styling** | Tailwind CSS 4 (utility‑first, mobile‑first) |
| **Components** | Custom UI components (Button, ProductGrid, ProductGallery, CartDrawer, Header, Footer, etc.) + shadcn‑ui‑style `cn()` class‑merger |
| **Icons** | lucide‑react (light, monochrome, scalable) |
| **Animations** | framer‑motion (hero entrances, product image hover scale) |
| **Testing** | @playwright/test (35 E2E tests, 7 suites, auto‑start dev server) |
| **Deployment** | Cloudflare Workers (Pages‑compatible) — `https://des-retail.des-retail.workers.dev` |
| **CI/CD** | GitHub Actions on `master` push (lint, tsc -b, build, test:e2e) |
| **Build output** | `dist/` — 514 KB gzipped JS, 37 KB gzipped CSS (1.5 s build) |
| **Hosting** | Cloudflare Workers (preview at `des-retail.des-retail.workers.dev`) |
| **No external APIs** | No AI calls, no payment integrations, no third‑party data feeds. All Unsplash CDN imagery. |

## Features

| Category | Feature | Status |
|---|---|---|
| **Routing** | 11 pages with client‑side routing (Home, Women, Men, ProductDetail, Search, ShoppingBag, Checkout, Campaigns, BrandStory, Category, NotFound) | ✅ All passing |
| **Product catalogue** | 18 products (12W + 6M) with full data (sizes, colours, prices, descriptions, availability) | ✅ |
| **Product variants** | Size + colour selection, disabled for sold‑out, visual toggle state | ✅ |
| **Shopping bag** | Add/remove items, quantity controls, localStorage persistence across refreshes | ✅ |
| **Search & filters** | Search by name/description, category filtering, collection filtering, price sort (low/high) | ✅ |
| **Checkout** | Form validation (email, name, address), mock order reference (`DES‑XXXX`), clearly labeled "Demonstration only — no payment collected", cart clears after | ✅ |
| **Responsive design** | Tested at 390 px, 768 px, 1024 px, 1440 px; no horizontal overflow; hamburger menu functional | ✅ |
| **Accessibility** | Colour‑contrast sufficient, semantic HTML, aria‑labels, focus‑visible styles, no skipped heading levels | ✅ |
| **SEO** | Meta description, Open Graph tags, favicon, robots.txt, sitemap.xml | ✅ |
| **Performance** | 514 KB gzipped JS, 37 KB gzipped CSS, 1.5 s build, 0 console errors, all Unsplash CDN images load | ✅ |
| **CI/CD** | GitHub Actions on `master` push: lint, tsc -b, build, test:e2e (35/35 pass) | ✅ |

## Responsive Implementation

| Breakpoint | Tested Layout | Notes |
|---|---|---|
| **390 px (mobile)** | ✅ No horizontal overflow | Hamburger drawer, single‑column grids, images scale, touch‑friendly tap targets |
| **768 px (tablet)** | ✅ No horizontal overflow | 2‑column grids, menu adjustments, appropriate padding |
| **1024 px (laptop)** | ✅ No horizontal overflow | 3‑column product grid, proper spacing, breadcrumb navigation |
| **1440 px (desktop)** | ✅ No horizontal overflow | 4‑column product grid, max‑width contained, header nav fully visible |

The responsive grid uses Tailwind `grid-cols-1 lg:grid-cols-2/3/4` and aspect‑ratio containers (`aspect-[4/5]`, `aspect‑[3/4]`, `aspect‑square`). Images have `object‑cover` fill with `loading="lazy"`.

## Engineering and Testing

| Aspect | Detail |
|---|---|
| **Test coverage** | 35 E2E tests across 7 suites (Routing, Product Functionality, Cart, Search & Filtering, Checkout, Responsiveness, Image & Error Checks) |
| **Test reliability** | `webServer` option in `playwright.config.ts` auto‑starts `vite dev --port 5173 --host`; `reuseExistingServer: !process.env.CI`; all tests pass in both local and CI |
| **Test selectors** | Fixed from fragile `text:` CSS prefixes to `getByRole`, `getByText`, `getByRole('button', { name })` etc. No arbitrary sleeps. |
| **Lint & TypeScript** | `npm run lint` passes (pre‑existing warnings only). `npx tsc -b` clean. |
| **Build** | `npm run build` produces `dist/index.html` in ~1.5 s. 514 KB gzipped JS, 37 KB gzipped CSS. |
| **CI workflow** | GitHub Actions yaml updated to remove manual dev‑server start/stop; Playwright handles lifecycle. |
| **Quality meter** | 35/35 tests pass. Zero console errors. Zero runtime bugs. |

## What Is and Is Not Implemented

| Implemented | Not Implemented |
|---|---|
| ✅ Frontend-only React + Vite + TypeScript application | ❌ Backend API or database |
| ✅ 11 fully‑functional routes with client‑side routing | ❌ Customer accounts / authentication |
| ✅ Product catalogue with 18 products (sizes, colours, prices) | ❌ Inventory management / sync |
| ✅ Add‑to‑bag, cart persistence (localStorage), quantity controls | ❌ Real payment processing / Stripe / PayPal |
| ✅ Search and category/filter filtering | ❌ Order management / fulfillment |
| ✅ Checkout form with validation, clearly labeled "Demonstration only" | ❌ Shipping integration / carrier APIs |
| ✅ Responsive layout at 4 breakpoints | ❌ Content management system |
| ✅ 35/35 E2E tests passing reliably | ❌ CMS, blog, or dynamic content updates |
| ✅ Cloudflare Workers deployment (preview URL) | ❌ Custom domain purchase / configuration |
| ✅ SEO metadata (meta tags, Open Graph, robots.txt, sitemap.xml) | ❌ Analytics / visitor tracking |
| ✅ Accessibility (contrast, semantic HTML, aria labels) | ❌ A/B testing or conversion tracking |

## Key Wins (for a prospective client)

- **35/35 E2E tests passing** without manual dev‑server setup — demonstrates engineering maturity and CI/CD competence.
- **Zero‑budget execution**: All Unsplash CDN imagery, no paid APIs, no domain purchase. Shows ability to deliver high‑quality work under constraints.
- **Professional minimalist‑luxury aesthetic** that can be adapted to many industries (not a niche‑specific design that limits reuse).
- **Clear demo/checkout boundaries** — demonstrates integrity and honesty in labeling demonstration vs. production functionality.
- **Full responsive design** tested at 4 breakpoints with no horizontal overflow — shows attention to detail and cross‑device QA.
- **Accessible implementation** (contrast, semantic HTML, focus styles) — demonstrates commitment to inclusive web practices.
- **Cloudflare Workers deployment** in <2 minutes with `wrangler` — shows modern deployment‑pipeline competence.

## What the Project Does Not Claim

- ❌ It does **not** claim to be a real online store. The checkout is explicitly a demonstration; no payment is collected, no order is fulfilled, no customer data is retained.
- ❌ It **does not** claim an owned domain (`des-retail.com` is placeholder text, not a verified domain).
- ❌ It **does not** claim backend or database competence (it is a frontend demonstration).
- ❌ It **does not** claim AI‑generated content or automated content pipelines.

## Case Study Structure (for prospective clients)

1. **Project objective** — Demonstrate professional frontend development capabilities.
2. **Design direction** — Minimalist luxury, quiet luxury, editorial‑photography‑driven.
3. **Technologies** — React, Vite, Tailwind CSS, Playwright, Cloudflare Workers.
4. **Features** — 11 routes, product catalogue, cart, search/filter, demo checkout, responsive design, accessibility.
5. **Responsive implementation** — 4 breakpoints, aspect‑ratio containers, lazy‑loading images.
6. **Engineering and testing** — 35 E2E tests, CI/CD, lint, TypeScript, build <2 s.
7. **What is and is not implemented** — Clear demarcation of demo vs. production functionality.

## Conclusion

DES.RETAIL is a **credible, professional demonstration** of what a focused, skilled frontend team can deliver in a short timeframe with zero budget. It showcases:

- Visual design competence (minimalist luxury aesthetic).
- Engineering competence (TypeScript, E2E testing, CI/CD, performance).
- Product sense (responsive grids, interactive components, accessible forms).
- Integrity (clearly demarcated demo functionality, no false claims).

For a prospective client, the key takeaways are:

- The studio can deliver polished, professional websites from scratch.
- The studio observes best practices (testing, accessibility, responsive design).
- The studio can work within constraints (zero budget, no backend) while still producing a high‑quality result.
- The studio is honest about capabilities (demo vs. production, frontend‑only).

**Recommended next phase**: A follow‑up engagement to build a custom‑domain, full‑stack demonstration with a backend API and payment integration — building on the frontend foundation and test infrastructure already established.

---
*This case study is based on the live deployment at `https://des-retail.des-retail.workers.dev` and the source repository at `https://github.com/sudaishehee-lab/DES.RETAIL` (commit `f4de198`).*