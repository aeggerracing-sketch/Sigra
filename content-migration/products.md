# Products on sale today, and what's wrong with them

Captured 2026-12-02 from the Hostinger Ecommerce store manager for gainthevictory.com and from the live storefront. Nothing was changed in the store.

## The store holds four products, and none can be matched to a real item yet

| Product (as titled in the store) | Price | SKU | Variants | Photos | Description |
|---|---|---|---|---|---|
| SIGRA Alpinestars Team Polo | $99999.00 | none | none | 1, the Alpinestars star logo | Sticker placeholder text |
| Sigra Alpinestars Suit | $99999.00 | none | none | 1, the same star logo | Not checked; same template |
| SIGRA Alpinestars Jacket | $99999.00 | none | none | 1, the same star logo | Sticker placeholder text, subtitle "Premium quality automotive and motorcycle gear decal" |
| Sigra Alpinestars 2026 Hoodie | $99999.00 | none | none | 1, the same star logo | Not checked; same template |

All four are Active, "In stock", with no quantity tracking. All four use one shared image, so no product has a photo of itself. No SKU or product number exists anywhere in the store.

## Product pages whose address does not match what they show

| Old address | Page title | What the page actually shows |
|---|---|---|
| /sodi-kart-masterpiece | Sodi Kart Masterpiece | Sigra Alpinestars 2026 Hoodie |
| /sodi-kart-model-x | Sodi Kart Model X | SIGRA Alpinestars Jacket |
| /sodi-kart-model-x-1 | not opened | linked from the site |
| /sodi-kart-model-x-4 | not opened | linked from the site |

The kart addresses were set up for SODI karts and later reused for apparel. They redirect to /sodi in the new site (see docs/BRIEF.md section 4).

## Other Hostinger sites checked

- gainthevictory-com-772756.hostingersite.com (WordPress, Dec 2025): a one-screen page listing Team Sigra, Arrive and Drive, Driver Coaching, Career Development, Team Racing, "SODI Kart Dealer USA Pacific Northwest Region" and "GATEDROP PRODUCTIONS SERIES". No shop; WooCommerce is not installed.
- grey-lobster-411639.hostingersite.com (AI Builder, Sep 2026): a sign-in screen for "Gain the Victory – Athletic Performance Management" with athlete sign-up. No products.

## What the new store needs so every product matches its photos

The team supplies one row per thing on sale (see docs/CONTENT_NEEDED.md):

`sku, product name, variant (size/colour), price, stock, shipping weight, photo file names`

Photos are named after the SKU (`SRD-POLO-26-M-1.jpg`, `SRD-POLO-26-M-2.jpg`), so the import can pair them without anyone matching by eye. Phase 3 entries in features.json enforce it:

- every active product and variant has a unique SKU;
- every active product has at least one photo of its own, and no photo is shared between two SKUs unless an admin marks it as shared on purpose;
- the import reports any SKU without a photo and any photo without a SKU, and publishes nothing until the report is clean;
- admin refuses to publish a product that breaks any of the above.
