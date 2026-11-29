# DES.RETAIL Implementation Log

## Project Initialization
- **Date**: 2026-11-29
- **Command**: `npm create vite@latest . -- --template react-ts`
- **Stack**: React 19, TypeScript, Vite 5, Tailwind CSS v4.3.5
- **Path alias**: `@` → `./src/` configured in both `tsconfig.app.json` and `vite.config.ts`

## Dependencies Installed
- `react-router-dom` — routing (all 12 routes)
- `framer-motion` — animation/presence
- `lucide-react` — icon set
- `clsx` + `tailwind-merge` — class composition
- `@tailwindcss/postcss` — Tailwind v4 PostCSS bridge
- `postcss` + `autoprefixer` — PostCSS pipeline

## Data Architecture
- `src/data/products.json` — 18 products (12W + 6M) with sizes, colours, descriptions, prices
- `src/data/collections.json` — 4 collections with Unsplash hero images + descriptions
- `src/data/campaigns.json` — 3 campaigns with copy, links, hero images
- `src/data/products.ts` — `getProductById()`, `getRelatedProducts()`, `formatPrice()`

## Key Components Created
| Component | Purpose | Notes |
|---|---|---|
| `CartContext.tsx` | Cart reducer + localStorage persistence | Key: `des-retail-cart`; reducer handles add/remove/qty |
| `Header.tsx` | Sticky header with nav, search overlay, cart drawer | `sticky top-0` (not fixed); removed `backdrop-blur` for drawer height |
| `SearchOverlay.tsx` | Full-screen search with suggestions | Redesigned from sparse to elegant; sug. terms + focus |
| `ProductGallery.tsx` | Main image + thumbnail grid | Thumbnails: `w-16 lg:w-20`; main: `aspect-[4/5]` |
| `ProductCard.tsx` | Card in listing grids | Icon-only add button with fade-in/out state |
| `StoreListing.tsx` | Women/Men page with subcategory tabs + filter panel | Subcategory scrollbar-hide utility added |
| `FilterPanel.tsx` | Category/Collection/Sort selectors | Collection dropdown conditionally rendered |
| `CartDrawer.tsx` | Slide-out bag panel from right | Fixed position; now full-height after removing `backdrop-blur` |
| `Button.tsx` | Simplified button (no cva) | Uses `cn()` + variant/size class maps |
| `Footer.tsx` | Site footer with newsletter + links | Newsletter form is functional (sets submitted state); mailto links for Contact/Careers/Press |
| `Newsletter.tsx` | Standalone newsletter section | Subscribe → thanks state toggle |
| `CampaignSection.tsx` | Campaign carousel (3 items) | `aspect-[4/5] lg:aspect-[3/4]` layout |
| `ui/Button.tsx` | Button variant/size map | Replaced `cva` usage with plain class construction |

## Pages Created (11 + 404)
- `Home.tsx` — Hero, collections grid, featured products, campaigns, newsletter
- `Women.tsx` / `Men.tsx` — Store listings with subcategory tabs, filters, sorting
- `Category.tsx` — Category/collection page (matches by subcategory OR collection slug)
- `ProductDetail.tsx` — Full PDP with size/colour/qty validation + add-to-bag
- `Search.tsx` — Search + filters + sorting + no-results empty state
- `ShoppingBagPage.tsx` — Bag items, subtotal, proceed to checkout, empty state
- `Checkout.tsx` — Demo form validation + confirmation disclaimer
- `Campaigns.tsx` — 3 campaign cards with subtitles + CTA links
- `BrandStory.tsx` — Editorial hero + intro + philosophy grid + closing CTA
- `NotFound.tsx` — 404 page with "Return home" CTA

## Styling & Design System
- `src/styles/globals.css` — Tailwind v4 `@theme` tokens (colour + typography breakpoints)
- Palette: Ivory `#F5F3EE`, White `#FFFFFF`, Black `#111111`, Charcoal `#292929`, Stone `#D8D4CC`, Muted Grey `#AAA69F`
- Fonts: Itai / Cormorant Garamond serif for display; Inter sans for controls
- No gradients, no neon, no excessive shadows/animations per spec
- `@layer base` + `@layer utilities` organization in globals.css

## Responsive Breakpoints Tested
- 390px (mobile) — no overflow; mobile menu drawer; product grid 1 col
- 1024px (tablet) — grid 2 cols; subcategory tabs horizontal; filters visible
- 1280px (laptop) — product grid 3 cols; full layout stable
- 1440px (desktop) — product grid 4 cols; spacious but compact

## Cart & Checkout Flow
1. Add from PDP: requires size + colour selection → disabled if missing
2. Add from ProductCard: immediate add, "Added" toast, auto-remove after 1.2s
3. Cart drawer: slide-in from right; full height; item removal; qty ±; subtotal
4. localStorage persistence: survives page refresh; clears on "Empty bag"
5. Checkout: validates email (regex), name (min), address, city, postcode
6. Confirmation: "Place demonstration order" — disclaimer: no payment processed; cart clears

## Bugs Fixed During Development
1. **500 errors from `class-variance-authority`**: Removed; replaced with `cn()` + class maps
2. **Header `backdrop-blur` constraining cart drawer**: Removed; drawer now full-viewport height
3. **404 "Return home" button invisible**: Fixed `a { color: inherit }` → moved into `@layer base`
4. **Collection cards linking to `/women` instead of `/category/:slug`**: Fixed routing in `Home.tsx`
5. **ProductGallery thumbnail overflow**: Rewrote with `aspect-square` buttons + `opacity-50/100` states
6. **Scrollbar-hide utility missing from Tailwind v4**: Added `@layer utilities` with `-ms-overflow-style` + `::-webkit-scrollbar`
7. **FilterPanel collection dropdown always rendered**: Made conditional on `categories.length > 0`
8. **Brand Story editorial images**: Reassigned to coherent "quiet luxury" imagery (no teal/red)
9. **NotFound link colour**: Fixed via `@layer base` organization

## Dev Server Notes
- Initial server killed by 30s timeout (SIGTERM); relaunched with timeout 7200000
- Server runs background (PID 25224); must remain alive for Playwright testing
- `npm run build` produces: `dist/index.html`, `dist/assets/index-*.css`, `dist/assets/index-*.js`
- TypeScript: `noUnusedLocals/Parameters: true` but dev uses esbuild so runtime unaffected
