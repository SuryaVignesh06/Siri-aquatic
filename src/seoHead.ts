import { assetUrl } from './assets';
import { brand, legalName, phone } from './seoContent';
import {
  absoluteAsset, breadcrumbItems, canonicalUrl, errorPage, pageAt, products, siteUrl, socialImagePath
} from './siteRoutes';

const organization = {
  '@type': 'Organization', '@id': siteUrl + '#organization',
  name: legalName, alternateName: [brand, 'Siri Aquatics'], url: siteUrl,
  logo: absoluteAsset(assetUrl('/siri-logo-web.webp')),
  contactPoint: { '@type': 'ContactPoint', telephone: phone, contactType: 'sales' }
};

function structuredData(path: string) {
  const page = pageAt(path);
  if (page.noindex) return undefined;

  if (path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [organization, {
        '@type': 'WebSite', '@id': siteUrl + '#website', url: siteUrl,
        name: brand, alternateName: ['Siri Aquatics', legalName], inLanguage: 'en-IN',
        publisher: { '@id': organization['@id'] }
      }]
    };
  }

  const graph: object[] = [{
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems(path).map((entry, index) => ({
      '@type': 'ListItem', position: index + 1, name: entry.label, item: canonicalUrl(entry.path)
    }))
  }];
  const product = products.find((item) => item.path === path);
  if (product) {
    graph.push({
      '@type': 'Product', '@id': canonicalUrl(path) + '#product', url: canonicalUrl(path),
      name: product.name, image: [absoluteAsset(product.image)], description: product.description
    });
  }
  if (path === '/about' || path === '/contact') graph.push(organization);
  return { '@context': 'https://schema.org', '@graph': graph };
}

type HeadTag = { tag: 'title' | 'meta' | 'link' | 'script'; attrs?: Record<string, string>; body?: string };

export function pageHead(path: string): HeadTag[] {
  const page = pageAt(path);
  const canonical = canonicalUrl(path);
  const shareImage = absoluteAsset(assetUrl(page === errorPage ? page.image : socialImagePath(path)));
  const tags: HeadTag[] = [
    { tag: 'title', body: page.title },
    { tag: 'meta', attrs: { name: 'description', content: page.description } },
    { tag: 'meta', attrs: { name: 'robots', content: page.noindex ? 'noindex, follow' : 'max-image-preview:large' } }
  ];
  if (page === errorPage) return tags;

  tags.push({ tag: 'link', attrs: { rel: 'canonical', href: canonical } });
  Object.entries({
    'og:site_name': brand, 'og:type': path.startsWith('/knowledge/') ? 'article' : 'website',
    'og:title': page.title, 'og:description': page.description, 'og:url': canonical,
    'og:image': shareImage, 'og:image:alt': page.label + ' | ' + brand, 'og:locale': 'en_IN',
    'og:image:width': '1200', 'og:image:height': '630'
  }).forEach(([property, content]) => tags.push({ tag: 'meta', attrs: { property, content } }));
  Object.entries({
    'twitter:card': 'summary_large_image', 'twitter:title': page.title,
    'twitter:description': page.description, 'twitter:image': shareImage,
    'twitter:image:alt': page.label + ' | ' + brand
  }).forEach(([name, content]) => tags.push({ tag: 'meta', attrs: { name, content } }));

  const schema = structuredData(path);
  if (schema) tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, body: JSON.stringify(schema).replaceAll('<', '\\u003c') });
  return tags;
}

export function updatePageHead(path: string) {
  document.head.querySelectorAll('[data-page-seo]').forEach((node) => node.remove());
  for (const { tag, attrs, body } of pageHead(path)) {
    const element = document.createElement(tag);
    element.setAttribute('data-page-seo', '');
    for (const [key, value] of Object.entries(attrs ?? {})) element.setAttribute(key, value);
    if (body) element.textContent = body;
    document.head.append(element);
  }
}
