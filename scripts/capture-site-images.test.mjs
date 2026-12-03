// node --test scripts/   (check.sh runs this; no network)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classify, extractImages, largestInSrcset, originalUrl, uniquePath } from './capture-site-images.mjs';

const Z = 'https://assets.zyrosite.com';
const page = (body) => `<html><body>${body}</body></html>`;

test('largestInSrcset picks the widest candidate, including URLs with commas', () => {
  const srcset = `${Z}/cdn-cgi/image/format=auto,w=328,fit=crop/site/a.jpg 328w, ${Z}/cdn-cgi/image/format=auto,w=1312,fit=crop/site/a.jpg 1312w, ${Z}/cdn-cgi/image/format=auto,w=656,fit=crop/site/a.jpg 656w`;
  assert.equal(largestInSrcset(srcset), `${Z}/cdn-cgi/image/format=auto,w=1312,fit=crop/site/a.jpg`);
  assert.equal(largestInSrcset(''), null);
});

test('originalUrl drops the Zyro resize segment and leaves other hosts alone', () => {
  assert.equal(originalUrl(`${Z}/cdn-cgi/image/format=auto,w=1312,fit=crop/site/a-x1.jpg`), `${Z}/site/a-x1.jpg`);
  assert.equal(originalUrl(`${Z}/site/a-x1.jpg`), `${Z}/site/a-x1.jpg`);
  assert.equal(originalUrl('https://images.unsplash.com/photo-1?w=800'), 'https://images.unsplash.com/photo-1?w=800');
});

test('extractImages reads src, srcset, alt and whether the image sits in the header', () => {
  const html = page(`
    <header><a href="/"><img src="${Z}/cdn-cgi/image/w=100/site/logo.png" alt="Sigra Race Development logo"></a></header>
    <main>
      <img srcset="${Z}/cdn-cgi/image/w=328/site/track.jpg 328w, ${Z}/cdn-cgi/image/w=1312/site/track.jpg 1312w" src="${Z}/cdn-cgi/image/w=328/site/track.jpg" alt="Drivers on the grid &amp; pit lane">
      <img src="data:image/gif;base64,R0lGOD" alt="spacer">
    </main>`);
  const found = extractImages(html, 'https://gainthevictory.com/');
  assert.equal(found.length, 2);
  assert.deepEqual(found[0], {
    shown_url: `${Z}/cdn-cgi/image/w=100/site/logo.png`,
    source_url: `${Z}/site/logo.png`,
    alt: 'Sigra Race Development logo',
    in_header: true,
  });
  assert.equal(found[1].source_url, `${Z}/site/track.jpg`);
  assert.equal(found[1].alt, 'Drivers on the grid & pit lane');
  assert.equal(found[1].in_header, false);
});

test('classify merges pages and marks logo, photos and every kind of placeholder', () => {
  const logo = { shown_url: `${Z}/x/logo.png`, source_url: `${Z}/logo.png`, alt: 'Sigra Race Development logo', in_header: true };
  const photo = { shown_url: `${Z}/x/track.jpg`, source_url: `${Z}/track.jpg`, alt: 'Grid', in_header: false };
  const template = { shown_url: `${Z}/x/bed.jpg`, source_url: `${Z}/bed.jpg`, alt: 'black and white bed linen', in_header: false };
  const stock = { shown_url: 'https://images.unsplash.com/p?w=1', source_url: 'https://images.unsplash.com/p?w=1', alt: '', in_header: false };
  const product = { shown_url: `${Z}/x/star.png`, source_url: `${Z}/star.png`, alt: 'Polo', in_header: false };
  const video = { shown_url: 'https://i.ytimg.com/vi/abc123/hqdefault.jpg', source_url: 'https://i.ytimg.com/vi/abc123/hqdefault.jpg', alt: '', in_header: false };

  const footer = { shown_url: `${Z}/x/badge.png`, source_url: `${Z}/badge.png`, alt: '', in_header: false };

  const result = classify([
    { page: '/', images: [logo, photo, template, video, footer, product] },
    { page: '/shop', images: [logo, stock, footer] },
    { page: '/sodi-kart-model-x', images: [logo, product, footer] },
  ]);
  const kind = (url) => result.find((e) => e.source_url === url);
  assert.equal(result.length, 7);
  assert.equal(kind(footer.source_url).kind, 'site-graphic');
  assert.equal(kind(logo.source_url).kind, 'logo');
  assert.deepEqual(kind(logo.source_url).pages, ['/', '/shop', '/sodi-kart-model-x']);
  assert.equal(kind(photo.source_url).kind, 'photo');
  assert.equal(kind(template.source_url).kind, 'template-placeholder');
  assert.equal(kind(stock.source_url).kind, 'template-placeholder');
  assert.equal(kind(product.source_url).kind, 'product-placeholder');
  assert.equal(kind(video.source_url).kind, 'video-thumbnail');
  assert.equal(kind(video.source_url).video_url, 'https://www.youtube.com/watch?v=abc123');
});

test('a second header image with "logo" in its alt is not taken as the logo', () => {
  const first = { shown_url: `${Z}/a.png`, source_url: `${Z}/a.png`, alt: 'Sigra Race Development logo', in_header: true };
  const second = { shown_url: `${Z}/b.png`, source_url: `${Z}/b.png`, alt: 'SODI logo', in_header: true };
  const result = classify([{ page: '/', images: [first, second] }, { page: '/go-racing', images: [first] }]);
  assert.deepEqual(result.map((e) => e.kind), ['logo', 'photo']);
});

test('uniquePath never hands out the same file twice', () => {
  const used = new Set();
  assert.equal(uniquePath('images/home/image.jpg', used), 'images/home/image.jpg');
  assert.equal(uniquePath('images/home/image.jpg', used), 'images/home/image-2.jpg');
  assert.equal(uniquePath('images/home/image.jpg', used), 'images/home/image-3.jpg');
  assert.equal(uniquePath('brand/logo.png', used), 'brand/logo.png');
});
