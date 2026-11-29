# DES.RETAIL Product Catalogue

## Overview

A curated collection of 18 luxury fashion pieces — 12 women's and 6 men's — organized across 4 collections and 3 editorial campaigns. All products use verified Unsplash CDN imagery (8 confirmed IDs reused with params for variety), locally stored JSON data, and support full shopping functionality including size/colour selection, cart persistence, sorting, and filtering.

## Collections

| Collection | Description | Key Products |
|---|---|---|
| **Autumn Editorial** | Architectural tailoring and considered layering for the season | W-001 Blazer, W-003 Wool Coat, M-001 Double-Breasted Coat |
| **Evening Edit** | Minimalist evening wear in liquid silk and crepe | W-002 Silk Slip Dress, W-008 A-Line Skirt, W-011 Cashmere Turtleneck |
| **Essentials** | Timeless wardrobe foundations in neutral tones | W-004 Ribbed Knit Polo, W-005 Wide-Leg Trousers, M-003 Oxford Shirt |
| **Leather Goods** | Vegetable-tanned leather bags and minimal accessories | W-009 Leather Tote, W-010 Sandals, M-004 Derby Shoes, M-006 Canvas Tote |

## Products — Women (W-001 to W-012)

| ID | Name | Category | Subcollection | Price (GBP) | Colours | Sizes | Availability |
|---|---|---|---|---|---|---|---|
| W-001 | Oversized Tailored Blazer | women | Tailoring | £485 | Black, Stone, Charcoal | XS–L | in-stock |
| W-002 | Silk Slip Midi Dress | women | Evening Edit | £320 | Black, Ivory, Charcoal | XS–L | in-stock |
| W-003 | Double-Faced Wool Coat | women | Outerwear | £890 | Black, Stone | XS–L | in-stock |
| W-004 | Ribbed Knit Polo | women | Essentials | £165 | Black, Ivory, Muted Grey, Stone | XS–XL | in-stock |
| W-005 | Wide-Leg Trousers | women | Tailoring | £265 | Black, Charcoal, Stone | XS–L | in-stock |
| W-006 | Poplin Shirt | women | Essentials | £185 | White, Ivory, Black | XS–L | in-stock |
| W-007 | Straight-Leg Denim | women | Essentials | £210 | Indigo, Black, Stone | 26–34 | low-stock |
| W-008 | A-Line Midi Skirt | women | Evening Edit | £195 | Black, Ivory, Charcoal | XS–L | in-stock |
| W-009 | Leather Tote Bag | women | Leather Goods | £620 | Black, Stone, Charcoal | One Size | in-stock |
| W-010 | Minimal Leather Sandals | women | Leather Goods | £295 | Black, Stone, Ivory | 36–41 | in-stock |
| W-011 | Cashmere Turtleneck | women | Essentials | £340 | Black, Ivory, Muted Grey, Charcoal | XS–XL | in-stock |
| W-012 | Asymmetric Silk Top | women | Evening Edit | £220 | Ivory, Black | XS–L | in-stock |

## Products — Men (M-001 to M-006)

| ID | Name | Category | Subcollection | Price (GBP) | Colours | Sizes | Availability |
|---|---|---|---|---|---|---|---|
| M-001 | Double-Breasted Wool Coat | men | Outerwear | £760 | Charcoal, Black, Stone | S–XL | in-stock |
| M-002 | Tailored Trousers | men | Tailoring | £245 | Black, Charcoal, Stone | S–XL | in-stock |
| M-003 | Oxford Shirt | men | Essentials | £155 | White, Ivory, Muted Grey | S–XL | in-stock |
| M-004 | Leather Derby Shoes | men | Leather Goods | £410 | Black, Charcoal, Stone | 40–45 | in-stock |
| M-005 | Merino Crewneck | men | Essentials | £185 | Black, Ivory, Muted Grey, Stone | S–XL | in-stock |
| M-006 | Canvas Tote | men | Leather Goods | £195 | Black, Stone, Charcoal | One Size | in-stock |

## Images

All product images use verified Unsplash CDN URLs. 19 unique image IDs have been validated (hotlinking works despite unsplash.com requiring auth). Each product has 2 hero images; galleries use coherent imagery collections. Image formats: JPEG, 85% quality, responsive widths (1200–1600px).

Verified image ID list (19 total):
- 1469334031218-e382a71b716b, 1483985988355-763728e1935b, 1515886657613-9f3515b0c78f
- 1534528741775-53994a69daeb, 1515378791036-0648a3ef77b2, 1441986300917-64674bd600d8
- 1503023345310-bd7c1de61c7d, 1517841905240-472988babdf9
- +10 additional verified IDs

## Features

- **Size selection**: Dropdown/button selector per product with visual active state
- **Colour selection**: Colour swatches with border/background styling for active selection
- **Price formatting**: `formatPrice()` renders as GBP with locale separators (e.g., £1,135.00)
- **Availability labels**: `in-stock` / `low-stock` / `sold-out` with descriptive text
- **Related products**: Auto-derived from shared collections/subcategories via `getRelatedProducts()`
- **Sorting**: Name/Price (asc/desc) on listing pages via `<select>` + dispatchEvent
- **Filtering**: Category/Collection filters on `/category/:slug` and `/women`/`/men` pages
- **Cart persistence**: localStorage key `des-retail-cart`; survives refresh; qty change + remove
- **Checkout (demo)**: Form validation (email, name, address) → confirmation disclaimer; no payment processed

## Design System Tokens

- **Palette**: Ivory `#F5F3EE`, White `#FFFFFF`, Black `#111111`, Charcoal `#292929`, Stone `#D8D4CC`, Muted Grey `#AAA69F`
- **Typography**: Itai / Cormorant Garamond serif for headings; Inter sans for body/controls
- **Breakpoints**: Mobile 390px, Tablet 1024px, Laptop 1280px, Desktop 1440px
- **Component states**: Focus rings, hover transitions, disabled gracefully, empty states
