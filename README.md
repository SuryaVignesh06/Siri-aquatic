# Siri Aqua

Aquaculture equipment, replacement equipment and pond-care catalogue for Siri Aquatic Solutions Pvt. Ltd.

[Live site](https://suryavignesh06.github.io/Siri-aquatic/)

## Develop and verify

```sh
npm ci
npm run dev
npm run build
npm run preview
npm run build:pages
npm run verify:pages
```

React 19, TypeScript, Vite and React Router power the bilingual catalogue. The production build writes static HTML for direct page requests and hydrates the React interface. Site routes, aliases and metadata live in `src/siteRoutes.ts`; product specifications and photos are maintained in the catalogue source and public media directory.

`npm run build` writes a root-mounted preview to `dist`. `npm run build:pages` uses the public Pages base URL and produces the deployment artifact. The Pages workflow builds and verifies pull requests, and deploys reviewed changes on `main`.

## Catalogue and enquiries

The product pages show available catalogue photographs and specifications. Ask for the current manufacturer documents, product label, commercial terms and batch information when quoting. Quote preparation opens WhatsApp with a formatted message that the visitor sends. The landing and contact pages also provide phone, distributor, international and download options.

## Public deployment settings

| GitHub repository variable | Purpose |
| --- | --- |
| `SITE_URL` | Approved HTTPS canonical website root. Defaults to the GitHub Pages project URL. Coordinate any domain change with hosting and DNS ownership. |
| `GOOGLE_SITE_VERIFICATION` | Optional public HTML verification token from the company-owned Search Console property. |
| `GA_MEASUREMENT_ID` | Optional live GA4 measurement ID. The website loads no GA tag until an ID is configured. |

To refresh social cards after changing the catalogue or guides, run `npm run build:pages -- --write-image-manifest`, then `python scripts/create-social-cards.py <path-to-bold-font>` with Pillow installed. Review the images, rebuild and run `npm run verify:pages`.

The [SEO implementation report](docs/seo-implementation.md) links to the baseline audit, keyword map and off-page action report.
