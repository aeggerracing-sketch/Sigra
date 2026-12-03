#!/usr/bin/env node
// Saves the current site's images into content-migration/ (docs/BRIEF.md section 7A,
// content-migration/README.md). Needs Node 22+ and network access to the site; no packages.
//
//   node scripts/capture-site-images.mjs             download and write images.json
//   node scripts/capture-site-images.mjs --dry-run   list what it would save, download nothing
//
// What it writes:
//   content-migration/images/<page>/<file>   the team's own photos, at original size
//   content-migration/images/site/<file>     graphics shown on every page (header, footer)
//   content-migration/brand/logo.<ext>        the logo used in the site header
//   content-migration/images.json             one row per image: file, source_url, page(s), alt, kind
//
// Template stock images, the shared placeholder product image and video thumbnails are
// listed in images.json (kind says which) but not downloaded. The Instagram feed is loaded
// in the browser, not in the page HTML, so it does not appear here; link to those posts.

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://gainthevictory.com';

// Every address found on the current site (content-migration/README.md).
export const PAGES = [
  '/', '/shop', '/courses', '/wired-to-win', '/go-racing', '/about', '/sodi-kart',
  '/sodi-classifieds', '/sigra-apparel', '/alpinestar-safety-gear', '/sodi-kart-masterpiece',
  '/sodi-kart-model-x', '/sodi-kart-model-x-1', '/sodi-kart-model-x-4',
];
// Product pages: each shows one placeholder product whose photo is shared (products.md).
const PRODUCT_PAGES = new Set(['/sodi-kart-masterpiece', '/sodi-kart-model-x', '/sodi-kart-model-x-1', '/sodi-kart-model-x-4']);
const TEMPLATE_ALT = 'black and white bed linen';

function decode(s) {
  return s
    .replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function attributes(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
    out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return out;
}

/** The candidate with the largest width (or density) in a srcset, or null. */
export function largestInSrcset(srcset) {
  if (!srcset) return null;
  let best = null;
  let bestSize = -1;
  for (const part of srcset.split(/,\s+(?=\S)/)) {
    const [url, descriptor] = part.trim().split(/\s+/);
    if (!url) continue;
    const size = descriptor ? parseFloat(descriptor) : 1;
    if (size > bestSize) {
      bestSize = size;
      best = url;
    }
  }
  return best;
}

/** Zyro's CDN serves resized copies under /cdn-cgi/image/<options>/; drop that to get the upload. */
export function originalUrl(url) {
  const u = new URL(url);
  u.search = u.host === 'assets.zyrosite.com' ? '' : u.search;
  if (u.host === 'assets.zyrosite.com') u.pathname = u.pathname.replace(/^\/cdn-cgi\/image\/[^/]+\//, '/');
  return u.href;
}

/** Inside a <header> or <nav> element? Checked by counting open and closed tags before the image. */
function insideHeader(html, index) {
  const before = html.slice(0, index).toLowerCase();
  const opens = (before.match(/<(header|nav)\b/g) || []).length;
  const closes = (before.match(/<\/(header|nav)>/g) || []).length;
  return opens > closes;
}

/** Every <img> in a page: its largest source, the original upload, alt text and position. */
export function extractImages(html, pageUrl) {
  const found = [];
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const a = attributes(m[0]);
    const shown = largestInSrcset(a.srcset) || a.src || a['data-src'];
    if (!shown || shown.startsWith('data:')) continue;
    const shownUrl = new URL(shown, pageUrl).href;
    found.push({
      shown_url: shownUrl,
      source_url: originalUrl(shownUrl),
      alt: (a.alt || '').trim(),
      in_header: insideHeader(html, m.index),
    });
  }
  return found;
}

/** Merge images across pages and decide what each one is. */
export function classify(pages) {
  const byUrl = new Map();
  for (const { page, images } of pages) {
    for (const img of images) {
      let e = byUrl.get(img.source_url);
      if (!e) {
        e = { source_url: img.source_url, shown_url: img.shown_url, pages: [], alt: img.alt, in_header: false };
        byUrl.set(img.source_url, e);
      }
      if (!e.pages.includes(page)) e.pages.push(page);
      if (!e.alt && img.alt) e.alt = img.alt;
      e.in_header ||= img.in_header;
    }
  }
  let logoFound = false;
  for (const e of byUrl.values()) {
    const host = new URL(e.source_url).host;
    if (/(^|\.)ytimg\.com$/.test(host)) {
      e.kind = 'video-thumbnail';
      const id = new URL(e.source_url).pathname.split('/')[2];
      if (id) e.video_url = `https://www.youtube.com/watch?v=${id}`;
    } else if (/(^|\.)unsplash\.com$/.test(host) || e.alt.toLowerCase() === TEMPLATE_ALT) {
      e.kind = 'template-placeholder';
    } else if (!logoFound && e.in_header && /logo/i.test(e.alt)) {
      e.kind = 'logo'; // the first header logo only; any other logo-like image is kept as a graphic
      logoFound = true;
    } else if (pages.length > 1 && e.pages.length === pages.length) {
      e.kind = 'site-graphic'; // on every page: part of the header or footer
    } else if (e.pages.some((p) => PRODUCT_PAGES.has(p))) {
      // A product page's image is the shared placeholder (products.md), even where the
      // home page or a category grid shows it too. Never carry it forward as a photo.
      e.kind = 'product-placeholder';
    } else {
      e.kind = 'photo';
    }
  }
  return [...byUrl.values()];
}

const pageFolder = (page) => (page === '/' ? 'home' : page.replace(/^\//, '').replace(/[^a-z0-9-]/gi, '-'));
function fileName(url) {
  const last = new URL(url).pathname.split('/').pop() || 'image';
  let name;
  try {
    name = decodeURIComponent(last);
  } catch {
    name = last; // a malformed % escape: keep the raw name
  }
  return name.replace(/[^\w.-]/g, '_');
}

/** A path not used yet in this run: photo.jpg, then photo-2.jpg, photo-3.jpg. */
export function uniquePath(rel, used) {
  let candidate = rel;
  const ext = path.posix.extname(rel);
  const stem = rel.slice(0, rel.length - ext.length);
  for (let n = 2; used.has(candidate); n++) candidate = `${stem}-${n}${ext}`;
  used.add(candidate);
  return candidate;
}

async function fetchOk(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return res;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const pages = [];
  for (const page of PAGES) {
    const res = await fetchOk(new URL(page, SITE).href);
    pages.push({ page, images: extractImages(await res.text(), res.url) });
  }
  const images = classify(pages);
  const rows = [];
  const used = new Set();
  let saved = 0;
  for (const e of images) {
    const row = { file: null, source_url: e.source_url, page: e.pages[0], pages: e.pages, alt: e.alt, kind: e.kind };
    if (e.video_url) row.video_url = e.video_url;
    if (e.kind === 'photo' || e.kind === 'logo' || e.kind === 'site-graphic') {
      const rel = uniquePath(
        e.kind === 'logo'
          ? `brand/logo${path.extname(fileName(e.source_url)) || '.png'}`
          : `images/${e.kind === 'site-graphic' ? 'site' : pageFolder(e.pages[0])}/${fileName(e.source_url)}`,
        used,
      );
      row.file = rel;
      if (!dryRun) {
        let res;
        try {
          res = await fetchOk(e.source_url);
        } catch {
          res = await fetchOk(e.shown_url); // the original was not served; keep the largest copy shown
          row.source_url = e.shown_url;
          row.note = 'original upload not available; largest size shown on the page';
        }
        const target = path.join(root, 'content-migration', rel);
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, Buffer.from(await res.arrayBuffer()));
        saved++;
      }
    }
    rows.push(row);
  }
  rows.sort((a, b) => PAGES.indexOf(a.page) - PAGES.indexOf(b.page) || (a.file || '~').localeCompare(b.file || '~'));
  const counts = rows.reduce((c, r) => ((c[r.kind] = (c[r.kind] || 0) + 1), c), {});
  if (dryRun) {
    for (const r of rows) console.log(`${r.kind.padEnd(20)} ${r.file || '-'}  (${r.pages.join(', ')})  ${r.alt}`);
  } else {
    const manifest = { captured_at: new Date().toISOString(), site: SITE, counts, images: rows };
    await writeFile(path.join(root, 'content-migration', 'images.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  }
  console.log(`capture-site-images: ${rows.length} images (${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ')}), ${saved} files saved${dryRun ? ' (dry run)' : ''}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(`capture-site-images: ${e.message}`);
    process.exit(1);
  });
}
