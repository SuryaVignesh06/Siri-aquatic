import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

const root = resolve('dist');
const read = (file) => readFile(resolve(root, file), 'utf8');
const sitemap = await read('sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert(urls.length > 0 && new Set(urls).size === urls.length, 'The sitemap needs unique URLs.');

const site = new URL(urls[0]);
const titleSet = new Set();
const descriptionSet = new Set();
const imageSet = new Set();
const files = new Set();
const checkedAssets = new Map();

function routeFile(path) {
  const file = resolve(root, path.replace(/^\/+/, ''));
  assert(file.startsWith(root + sep) || file === root, 'Path escapes the site: ' + path);
  return file;
}

async function assertFile(path) {
  if (!checkedAssets.has(path)) {
    checkedAssets.set(path, stat(routeFile(path)).then((info) => assert(info.isFile(), path)));
  }
  await checkedAssets.get(path);
}

function sitePath(href) {
  const url = new URL(href.replaceAll('&amp;', '&'), site);
  if (url.origin !== site.origin || !url.pathname.startsWith(site.pathname)) return;
  return decodeURIComponent(url.pathname.slice(site.pathname.length));
}

function addUnique(values, value, label) {
  assert(value && !values.has(value), 'Missing or duplicated ' + label + ': ' + value);
  values.add(value);
}

const readPage = (path) => read(path + 'index.html');
for (const url of urls) {
  assert(url.endsWith('/') && !url.includes('index.html'), 'Use directory URLs in the sitemap: ' + url);
  const path = sitePath(url);
  assert.notEqual(path, undefined);
  const html = await readPage(path);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, url);
  assert(html.includes('rel="canonical" href="' + url + '"'), 'Wrong canonical: ' + url);
  assert(!html.includes('content="noindex'), 'Sitemap page uses noindex: ' + url);
  addUnique(titleSet, html.match(/<title[^>]*>([^<]+)<\/title>/)?.[1], 'title');
  addUnique(descriptionSet, html.match(/name="description" content="([^"]+)"/)?.[1], 'description');
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  addUnique(imageSet, image, 'social image');
  files.add(sitePath(image));

  const graph = JSON.parse(html.match(/<script[^>]+type="application\/ld\+json">([^<]+)<\/script>/)?.[1]);
  assert.equal(graph['@context'], 'https://schema.org');
  if (path) {
    const breadcrumb = graph['@graph'].find((node) => node['@type'] === 'BreadcrumbList');
    assert.equal(breadcrumb.itemListElement.at(-1).item, url);
    breadcrumb.itemListElement.forEach((item, index) => {
      assert.equal(item.position, index + 1);
      assert(urls.includes(item.item), 'Breadcrumb is outside the sitemap: ' + item.item);
    });
  } else {
    assert(graph['@graph'].some((node) => node['@type'] === 'Organization' && node.name.includes('Siri Aquatic')));
    assert(graph['@graph'].some((node) => node['@type'] === 'WebSite' && node.url === url));
  }
  if (path.startsWith('products/')) {
    const product = graph['@graph'].find((node) => node['@type'] === 'Product');
    assert(product.name && product.description && product.image.length && product.url === url);
    assert(!product.offers && !product.aggregateRating && !product.review);
    product.image.forEach((item) => files.add(sitePath(item)));
  }

  const markup = html.split('<div id="root">')[1];
  assert.equal((markup.match(/<h1(?:\s|>)/g) || []).length, 1, url);
  for (const match of markup.matchAll(/\b(?:src|href|poster)="([^"]+)"/g)) {
    const href = match[1];
    if (href.startsWith('#') || /^(mailto:|tel:|data:)/.test(href)) continue;
    const target = sitePath(href);
    if (target !== undefined) files.add(href.split(/[?#]/)[0].endsWith('/') ? target + 'index.html' : target);
  }
  for (const match of markup.matchAll(/\bsrcset="([^"]+)"/gi)) {
    for (const candidate of match[1].split(',')) {
      const target = sitePath(candidate.trim().split(/\s+/)[0]);
      if (target !== undefined) files.add(target);
    }
  }
}

for (const file of files) {
  assert(file !== undefined, 'Expected a site-local asset.');
  await assertFile(file);
}

const robots = await read('robots.txt');
assert.equal(robots, `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`);
assert((await read('404.html')).includes('name="robots" content="noindex, follow"'));
for (const path of ['contact/', 'request-a-quote/']) {
  const html = await readPage(path);
  assert.match(html, /<form[^>]+class="quote-form"[^>]+method="post"/, path);
  assert.match(html, /<button[^>]+class="button quote-wa-submit"[^>]+disabled/, path);
}
for (const path of ['aerators/', 'products/', 'testimonials/', 'products/pond-equipment/', 'products/pond-care/']) {
  const html = await readPage(path);
  const redirect = html.match(/http-equiv="refresh" content="0;url=([^"]+)"/)?.[1];
  assert(urls.includes(redirect), 'Redirect target is outside the sitemap: ' + path);
  assert(!urls.includes(new URL(path, site).href), 'Alias is in the sitemap: ' + path);
}

console.log(`SEO checks passed for ${urls.length} canonical pages, ${files.size} internal targets, schema graphs, legacy redirects and robots.txt.`);
