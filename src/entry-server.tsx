import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { SiteApp } from './App';
import { pageHead } from './seoHead';
import { aliases, canonicalUrl, directoryPath, pages, socialImagePath } from './siteRoutes';

export { aliases, canonicalUrl, directoryPath, pageHead, pages, socialImagePath };

export function renderPage(path: string) {
  const base = import.meta.env.BASE_URL;
  return renderToString(
    <StaticRouter basename={base} location={base + directoryPath(path).slice(1)}>
      <SiteApp />
    </StaticRouter>
  );
}
