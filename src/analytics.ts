import { useEffect } from 'react';
import { canonicalUrl, pageAt, products } from './siteRoutes';

type Value = string | number | Array<{ item_id: string; item_name: string; item_category: string }>;

declare global {
  interface Window {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
  }
}

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
const enabled = /^G-[A-Z0-9]+$/.test(measurementId ?? '');
let previousPage = '';

function initialize() {
  if (!enabled || window.gtag) return;
  const queue = (window.dataLayer ??= []);
  window.gtag = function () {
    queue.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { send_page_view: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(script);
}

export function track(event: string, params: Record<string, Value> = {}) {
  if (enabled) window.gtag?.('event', event, params);
}

export function useAnalytics(path: string) {
  useEffect(() => {
    if (!enabled || previousPage === path) return;
    initialize();
    const referrer = previousPage ? canonicalUrl(previousPage) : document.referrer;
    previousPage = path;
    const page = pageAt(path);
    track('page_view', { page_title: page.title, page_location: canonicalUrl(path), page_referrer: referrer });

    const product = products.find((item) => item.path === path);
    if (product) {
      track('view_item', {
        items: [{ item_id: product.id, item_name: product.name, item_category: pageAt(product.category).label }]
      });
    }
  }, [path]);

  useEffect(() => {
    if (!enabled) return;
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!link) return;
      const action = link.dataset.analyticsEvent ||
        (link.hostname === 'wa.me' ? 'whatsapp_click' : link.protocol === 'tel:' ? 'phone_click' : '');
      if (action) {
        const product = products.find((item) => item.path === path);
        track(action, { page_location: canonicalUrl(path), ...(product ? { item_id: product.id } : {}) });
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [path]);
}
