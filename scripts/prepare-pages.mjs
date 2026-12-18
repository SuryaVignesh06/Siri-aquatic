import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { build, loadEnv } from 'vite';
import { pathToFileURL } from 'node:url';

const defaultUrl = 'https://suryavignesh06.github.io/Siri-aquatic/';
const env = loadEnv('production', process.cwd(), 'VITE_');
const siteUrl = new URL(env.VITE_SITE_URL || defaultUrl);
if (siteUrl.protocol !== 'https:' || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password) {
  throw new Error('VITE_SITE_URL must be a public HTTPS site URL without credentials, a query or a fragment.');
}
const base = process.argv.includes('--local') ? '/' : siteUrl.pathname.replace(/\/+$/, '') + '/';
await build({ base });

const prerenderFile = resolve('dist/.prerender.mjs');
const bundle = await build({
  base, build: { ssr: 'src/entry-server.tsx', write: false, copyPublicDir: false }
});
const entry = bundle.output.find((item) => item.type === 'chunk' && item.isEntry);
if (!entry) throw new Error('Missing static rendering entry.');
await writeFile(prerenderFile, entry.code);
try {
  const { aliases, canonicalUrl, directoryPath, pageHead, pages, renderPage, socialImagePath } =
    await import(pathToFileURL(prerenderFile).href);
  const template = await readFile('dist/index.html', 'utf8');
  const sitemap = canonicalUrl('/') + 'sitemap.xml';
  const indexable = Object.entries(pages).filter(([, page]) => !page.noindex);

  const escapeText = (value) => String(value).replace(/[&<>"']/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
  ));
  const tags = (head) => head.map(({ tag, attrs = {}, body }) => {
    const attributes = Object.entries(attrs).map(([key, value]) => ' ' + key + '="' + escapeText(value) + '"').join('');
    const openTag = '<' + tag + ' data-page-seo' + attributes + '>';
    return body ? openTag + (tag === 'script' ? body : escapeText(body)) + '</' + tag + '>' : openTag;
  }).join('\n    ');

  const pageFile = (path) => join('dist', directoryPath(path).slice(1), 'index.html');
  const write = async (path, contents) => {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, contents);
  };

  const seenTitle = new Set();
  const seenDescription = new Set();
  for (const [path, page] of Object.entries(pages)) {
    const body = renderPage(path);
    const head = pageHead(path);
    if ((body.match(/<h1(?:\s|>)/g) || []).length !== 1 || !body.includes('<main')) {
      throw new Error('Pre-rendered page needs one heading and a main landmark: ' + path);
    }
    if (seenTitle.has(page.title) || seenDescription.has(page.description)) {
      throw new Error('Duplicate page metadata: ' + path);
    }
    seenTitle.add(page.title);
    seenDescription.add(page.description);
    const graph = head.find(({ tag }) => tag === 'script');
    if (!page.noindex && JSON.parse(graph?.body || 'null')?.['@context'] !== 'https://schema.org') {
      throw new Error('Missing schema.org graph: ' + path);
    }

    const verify = path === '/' && env.VITE_GOOGLE_SITE_VERIFICATION
      ? '<meta name="google-site-verification" content="' + escapeText(env.VITE_GOOGLE_SITE_VERIFICATION) + '">'
      : '';
    const markup = template
      .replace('<html lang="en-IN">', '<html lang="en-IN" data-seo-path="' + path + '">')
      .replace('<!--page-head-->', () => tags(head) + verify)
      .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
    await write(pageFile(path), markup);
  }

  for (const [from, to] of Object.entries(aliases)) {
    if (!pages[to] || pages[to].noindex) throw new Error('Invalid alias destination: ' + to);
    const url = escapeText(canonicalUrl(to));
    await write(pageFile(from), `<!doctype html>
<html lang="en-IN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page moved | Siri Aqua</title><link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0;url=${url}">
</head><body><main><h1>Page moved</h1><p><a href="${url}">Continue to ${escapeText(pages[to].label)}</a></p></main></body></html>`);
  }

  const unavailable = '/page-not-found';
  const notFound = template
    .replace('<!--page-head-->', () => tags(pageHead(unavailable)))
    .replace('<div id="root"></div>', () => '<div id="root">' + renderPage(unavailable) + '</div>');
  await write('dist/404.html', notFound);
  await write('dist/.nojekyll', '');
  await write('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + sitemap + '\n');
  await write('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + indexable.map(([path]) => '  <url><loc>' + escapeText(canonicalUrl(path)) + '</loc></url>').join('\n')
    + '\n</urlset>\n');

  if (process.argv.includes('--write-image-manifest')) await write('dist/seo-image-manifest.json', JSON.stringify(Object.entries(pages).map(([path, page]) => ({
    path: socialImagePath(path), title: path === '/' ? 'Aquaculture equipment, probiotics & spare parts' : page.label,
    image: page.image
  })), null, 2));
  console.log(`Pre-rendered ${Object.keys(pages).length} pages (${indexable.length} in the sitemap), ${Object.keys(aliases).length} legacy redirects and a 404 page.`);
} finally {
  await rm(prerenderFile);
}
