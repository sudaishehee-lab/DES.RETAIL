# DES.RETAIL — Site Structure

## Pages
- / — Homepage (wordmark, editorial header, nav, hero, new arrivals, shop women/men,
  featured collection, editorial grid, campaign storytelling, newsletter, footer)
- /women — Women's store (clothing, outerwear, tailoring, knitwear, shirts, trousers,
  denim, dresses, skirts, shoes, bags, accessories)
- /men — Men's store (clothing, outerwear, tailoring, knitwear, shirts, trousers,
  denim, shoes, bags, accessories)
- /category/:slug — Category listing page
- /product/:id — Product detail page (gallery, title, price, description, size,
  colour, availability, add to bag, related products, breadcrumb)
- /search — Search results (search, filters, sorting, empty/no-results states)
- /bag — Shopping bag page
- /checkout — Checkout demonstration (contact, shipping, order summary, validation,
  order confirmation — no real payment)
- /campaigns — Editorial campaign page
- /brand-story — Brand story (introduction, philosophy, editorial photography)
- /404 — NotFound

## Components
Header, Footer, Navigation, MobileMenu, ProductCard, ProductGrid, ProductGallery,
SearchOverlay, FilterPanel, ShoppingBag, CartDrawer, Newsletter, CampaignSection,
EditorialSection

## Data
src/data/products.json, src/data/collections.json, src/data/campaigns.json

## Context
src/context/CartContext.jsx, src/hooks/useCart.js
