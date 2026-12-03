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

Neither Claude session so far could download from gainthevictory.com, so no image files are saved here yet. The capture is one command on any machine with Node 22 and internet access:

```sh
node scripts/capture-site-images.mjs --dry-run   # list what it would save
node scripts/capture-site-images.mjs             # save files and images.json, then commit them
```

It reads the 14 addresses above and writes:

- `images/<page>/<file>`: the team's own photos at their original upload size (largest `srcset` entry if the original is not served);
- `images/site/<file>`: graphics shown on every page;
- `brand/logo.<ext>`: the header logo;
- `images.json`: one row per image with `file, source_url, page, pages, alt, kind`.

Template stock images (alt "black and white bed linen" and Unsplash photos), the four placeholder product images (one Alpinestars star logo per product; see products.md) and YouTube thumbnails are listed with their `kind` but not downloaded. The Instagram feed is loaded in the browser rather than in the page HTML, so it is not captured; link to those posts unless the team supplies the originals.

A dry run of the same extraction inside the live site on 2026-12-02 found 1 logo, 1 site-wide graphic, 19 team photos (10 home, 5 Go Racing, 4 About, 1 Courses; 27.5 MB, all downloadable), 10 template images, 4 product placeholders and 3 video thumbnails.
