import { aeratorProducts, probioticProducts, spareEquipmentProducts } from './catalogData';
import { guides } from './guides';
import { brand, categories, productApplications, type CategoryPath } from './seoContent';

export const siteUrl = (import.meta.env.VITE_SITE_URL?.replace(/\/+$/, '') || 'https://suryavignesh06.github.io/Siri-aquatic') + '/';

export function normalizePath(path: string) {
  return path.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
}

export function directoryPath(path: string) {
  return path === '/' ? path : normalizePath(path) + '/';
}

export function canonicalUrl(path: string) {
  return new URL(directoryPath(path).slice(1), siteUrl).href;
}

export function absoluteAsset(path: string) {
  return new URL(path.slice(import.meta.env.BASE_URL.length), siteUrl).href;
}

export const aliases: Record<string, string> = {
  '/aerators': '/equipment',
  '/products': '/equipment',
  '/testimonials': '/reviews',
  '/products/pond-equipment': '/equipment',
  '/products/pond-care': '/probiotics'
};

export const products = [
  ...aeratorProducts.map((item) => ({ ...item, category: '/equipment' as const })),
  ...spareEquipmentProducts.filter(({ id }) => id !== 'submersible-pump')
    .map((item) => ({ ...item, category: '/spares' as const })),
  ...probioticProducts.map((item) => ({ ...item, category: '/probiotics' as const }))
].map((item) => ({
  id: item.id,
  name: item.name,
  category: item.category as CategoryPath,
  image: item.image,
  description: productApplications[item.id],
  path: '/products/' + item.id
}));

interface Page {
  label: string;
  title: string;
  description: string;
  image: string;
  parent?: string;
  noindex?: boolean;
}

const brandImage = '/siri-logo-transparent.webp';
const defaultPage = (label: string, description: string, image = brandImage, noindex = false): Page => ({
  label, title: label + ' | ' + brand, description, image, noindex
});

export const pages: Record<string, Page> = {
  '/': {
    label: 'Home',
    title: 'Siri Aqua | Aquaculture Equipment, Probiotics & Spare Parts',
    description: 'Discover aquaculture equipment, shrimp and fish farming aerators, probiotics, spare parts and pond-care products from Siri Aqua. Contact us for product enquiries.',
    image: '/hero.webp'
  },
  '/about': defaultPage('About Siri Aquatic Solutions', 'Meet Siri Aquatic Solutions Pvt. Ltd., also known as Siri Aqua. Explore our equipment, pond care and replacement equipment catalogue for fish and shrimp farming.'),
  '/contact': defaultPage('Contact Siri Aquatics', 'Contact Siri Aquatic Solutions by phone or WhatsApp with product, distributor or international aquaculture equipment and pond-care enquiries.'),
  '/reviews': defaultPage('Siri Aqua Customer Video Reviews', 'Watch customer video reviews from the Siri Aquatic catalogue and contact the team about aeration, feeding, pumping and pond-care equipment.', '/videos/testimonial-1.jpg'),
  '/knowledge': defaultPage('Aquaculture Equipment and Pond Care Guides', 'Read Siri Aqua guides on aquaculture probiotics, aerator selection, pond pump maintenance, automatic feeding and replacement equipment.', '/images/ponds.webp'),
  '/request-a-quote': defaultPage('Request an Aquaculture Product Quote', 'Prepare a product quote enquiry for Siri Aqua and send your pond, equipment or catalogue requirements through WhatsApp.', brandImage, true),
  '/quality': defaultPage('Our Approach to Quality', 'Learn how Siri Aqua approaches catalogue information, manufacturer documentation and model selection.', brandImage, true),
  '/solutions': defaultPage('Pond Equipment Enquiries', 'Discuss your pond requirements and equipment options with the Siri Aqua team.', brandImage, true),
  '/image-credits': defaultPage('Product Image Credits', 'Read the credits for equipment photographs and DB Bio-Organics product images in the Siri Aqua catalogue.', brandImage, true),
  '/legal/privacy': defaultPage('Privacy', 'Read how the Siri Aqua website handles site preferences, quote form details and optional website measurement.', brandImage, true),
  '/legal/terms': defaultPage('Catalogue Terms', 'Read the terms for the Siri Aqua online equipment and pond-care catalogue.', brandImage, true),
  '/accessibility': defaultPage('Accessibility', 'Find information about keyboard access, focus states and reduced motion on the Siri Aqua website.', brandImage, true),
  ...Object.fromEntries(Object.entries(categories).map(([path, category]) => [path, { ...category, label: category.name }])),
  ...Object.fromEntries(products.map((product) => [
    product.path,
    {
      label: product.name,
      title: product.name + ' | ' + brand,
      description: product.description,
      image: '/' + product.image.slice(import.meta.env.BASE_URL.length),
      parent: product.category
    }
  ])),
  ...Object.fromEntries(guides.map((guide) => [
    '/knowledge/' + guide.slug,
    { ...defaultPage(guide.title, guide.description, categories[guide.category].image), parent: '/knowledge' }
  ]))
};

export const errorPage = defaultPage('Page Not Found', 'This catalogue page could not be found. Browse Siri Aqua equipment, spare parts or pond-care products.', brandImage, true);

export function pageAt(path: string): Page {
  return Object.hasOwn(pages, path) ? pages[path] : errorPage;
}

export function socialImagePath(path: string) {
  return '/social/' + (path === '/' ? 'home' : path.slice(1).replaceAll('/', '--')) + '.jpg';
}

export function breadcrumbItems(path: string) {
  const page = pageAt(path);
  return [
    { path: '/', label: 'Home' },
    ...(page.parent ? [{ path: page.parent, label: pageAt(page.parent).label }] : []),
    { path, label: page.label }
  ];
}
