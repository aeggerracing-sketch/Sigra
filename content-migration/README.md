# Content saved from the current site

Captured 2026-12-02 by browsing gainthevictory.com and the Hostinger store manager. Everything here is the team's own published content, kept as it appears today so phase 1 can migrate it.

| File | What it holds |
|---|---|
| pages/home.md | Home page copy, headings and placeholder notes |
| pages/go-racing.md | Go Racing copy, including the eight services |
| pages/about.md | About copy (becomes /team) |
| pages/shop-courses-academy-classifieds.md | Shop, category pages, Courses, Wired to Win, Classifieds, footer |
| products.md | Every product on sale, its SKU, price and photo, and what is wrong with each |
| brand/brand.md | Colours and type measured from the live site |

## Old addresses found on the site

`/`, `/shop`, `/courses`, `/wired-to-win`, `/go-racing`, `/about`, `/sodi-kart`, `/sodi-classifieds`, `/sigra-apparel`, `/alpinestar-safety-gear`, `/sodi-kart-masterpiece`, `/sodi-kart-model-x`, `/sodi-kart-model-x-1`, `/sodi-kart-model-x-4`.

No contact page, legal pages or blog exist on the current site.

## Not captured yet: image files

Image addresses on the current site could not be exported in this pass, so no image files are saved here yet. The next session (with network access) downloads them:

1. For each address above, collect every `img` source (largest `srcset` entry) and CSS background image.
2. Save files under `content-migration/images/<page>/` with a manifest `images.json` (`file, source_url, page, alt`).
3. Save the logo to `brand/logo.*`.
4. Skip the two template images (alt "black and white bed linen") and the four product images (all one shared Alpinestars logo; see products.md).
5. The Instagram feed images belong to Instagram posts; link to the posts rather than copying them, unless the team supplies the originals.
