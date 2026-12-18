# Pre-implementation SEO audit

Baseline checked on 18 December 2026 against source commit c60153e and the public GitHub Pages deployment from the same commit. The repository is a React 19 and TypeScript client-side catalogue built with Vite 6 and React Router 7. Source and catalogue data are in src, media and fonts in public, and the route-copy step in scripts. GitHub Actions deploys dist to the HTTPS project subdirectory. The Pages API reports an Actions deployment, HTTPS enforcement, and no custom domain.

| Severity | Finding and baseline evidence | Recommended fix |
| --- | --- | --- |
| Critical | Homepage, aerators, spares, probiotics and equipment returned HTTP 200 with identical 1,280-byte HTML shells. The response had an empty React mount and generic metadata. H1s, category copy, products and links required JavaScript. | Serve each public page as pre-rendered HTML, then hydrate the existing React experience. |
| Critical | The sitemap returned 404. The project robots file returned Disallow: /. The actual host-root robots file returned 404. Crawlers consult the host root, so the project file does not establish a host-wide block. | Publish the canonical sitemap and a permissive project robots file. Submit the sitemap directly to the project Search Console property. |
| High | Shared initial title and description, late client-side titles, and no canonical, OG, social card or schema. The home title lacked the requested product intent and branded search coverage. | Generate page-level metadata and JSON-LD from a single route catalogue. |
| High | Equipment and spares served the same content. Aerators and products shared another page. Reviews and testimonials were aliases. Several generated product routes had no product match and rendered the error UI with HTTP 200. Submersible Pump was present in two arrays with one URL. | Give equipment its own canonical category, retain legacy aliases, emit genuine product routes, and serve a true 404. |
| High | Category and product discovery was mostly through the hydrated app. Some probiotic homepage and search links led to catalogue anchors rather than detail pages. | Keep canonical HTML product and category links, add category breadcrumbs and contextual links. |
| High | WhatsApp quote handoff existed. The README described an older local-download behavior. No GA4, Search Console verification, sitemap submission or form delivery confirmation was evidenced. | Keep the working enquiry flow, clarify the WhatsApp handoff, add call and catalogue options, and gate analytics on real IDs. |
| High | The 12.53 MiB hero MP4 was selected as a media source on first render and played from the first intersection. The homepage preloaded a 210 KB hero asset, loaded three fonts via Google Fonts, and made all home product rail photos eager. The baseline build produced 460 KB JS and 200 KB CSS before gzip. Mobile PageSpeed Insights returned HTTP 429. A separate Lighthouse 13.9 mobile run recorded 46 performance, 13.4 s LCP, 0.049 CLS and 470 ms Total Blocking Time. | Use a stable poster, defer the video, optimize product assets, load below-fold media lazily and measure with Lighthouse. |
| Medium | Existing media queries, a collapsing mobile nav, reduced-motion CSS and responsive catalogue cards offered a foundation. Initial content animations hide DOM elements until client code reveals them. | Keep the existing layout, ensure important HTML is visible before JS, and verify mobile overflow, menu and form in a browser. |
| Medium | Existing video testimonials can be reused. Manufacturer and installation evidence, numerical company claims, official profile ownership, and service/shipping coverage require company review. | Use supplied evidence, distinguish catalogue values from approved specs, and keep private or unverified claims outside search markup. |

## Existing routes and status

- Homepage, /aerators/, /spares/, /probiotics/ and /equipment/ returned 200 over HTTPS. /sitemap.xml returned 404. An arbitrary missing project route returned HTTP 404 with the same client shell.
- /products/ was an alias for /aerators/. /equipment/ was an alias for /spares/. /testimonials/ was an alias for /reviews/.
- Product detail routing used /products/{catalogue-id}/. The build also emitted /products/pond-equipment/ and /products/pond-care/ even though neither matched a product. The submersible pump appeared in both equipment arrays and used one product URL.
- Additional routes included /about/, /quality/, /solutions/, /knowledge/, /contact/, /request-a-quote/, /image-credits/, /legal/privacy/, /legal/terms/ and /accessibility/.
- An external result for the legal company name surfaced a third-party business registry. The observed branded and site-restricted search samples did not surface the official homepage. These samples are discovery evidence and provide no verified Google position or index coverage.

## Reference

[Baseline GitHub Actions deployment](https://github.com/SuryaVignesh06/Siri-aquatic/actions/runs/49853393078), [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Google site-name requirements](https://developers.google.com/search/docs/appearance/site-names).
