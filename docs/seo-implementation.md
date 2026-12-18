# SEO implementation report

## Page structure

| Page group | Indexing and content |
| --- | --- |
| Homepage | Requested title, description and H1. Public company name, Siri Aqua brand and “Siri Aquatics” query variant, links to the three category pages, featured equipment, existing video reviews, quote, phone and catalogue download. |
| Equipment, spares and probiotics | Separate category canonicals, requested titles and H1s, catalogue cards, buying considerations, FAQs, links to guides and quote options. |
| Product catalogue | 20 unique URLs, one for each product. The submersible pump has one detail page linked from equipment and spares. Every page has a product photo, catalogue specifications with verification guidance, an original application summary, FAQs, related products, quote and WhatsApp links. |
| Knowledge centre | A guide index and 12 separate articles. Each article links to a category or named products. The existing expandable quick guides remain available. |
| Company and contact | About, contact and real supplied customer videos. Phone, WhatsApp, distributor and international enquiry options are available. |
| Utility pages | Quote form, information and legal pages remain accessible and use noindex. Genuine missing paths return HTTP 404 and noindex. Five legacy public paths lead to a canonical page. |

## Technical implementation

- The Vite build pre-renders the existing React application, including the catalogue and guide text and links, then hydrates it in the browser. The deployment emits 47 content and utility pages, 40 sitemap entries, five lightweight legacy redirect documents and a 404 document.
- Every public content page receives a unique title, description, canonical and 1200 × 630 Open Graph and social preview image. The images use repository photography or the existing company logo. English uses en-IN. Telugu remains a preference on the same URL.
- Product links, category links and breadcrumbs use the canonical directory paths. JSON-LD includes Organization and WebSite on the homepage, organization references on About and Contact, Product on 20 product pages and BreadcrumbList across indexable internal pages. The build checks graph structure, breadcrumb destinations, product identity and linked images. The 40 indexable JSON-LD graphs were also checked against the official Schema.org classes and property domains. Prices, availability, reviews and ratings remain outside the graph. Google product rich results require an eligible offer or review/rating signal. [Google product snippet requirements](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)
- The GitHub project robots file allows public crawling and lists the sitemap. Search crawlers consult the host-root robots URL, which returned 404 at baseline. Search Console can accept the project sitemap directly. [Robots file location](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec) · [Sitemap submission](https://support.google.com/webmasters/answer/7451001)
- The deployment remains on HTTPS GitHub Pages. A later approved custom domain can set the repository variable SITE_URL after domain verification and DNS setup. The build derives the deployment base and canonical, social, sitemap and robots URLs from that setting. Google’s site-name feature applies to a domain or subdomain root. It has limited applicability to this project subdirectory. [Site names in Google Search](https://developers.google.com/search/docs/appearance/site-names)
- The prior catalogue preview displayed figures on years, covered ponds, served states and testing rates without supporting company evidence. The home trust section now focuses on current product and enquiry capabilities. Existing numeric equipment references require manufacturer confirmation. The supplied DB Bio-Organics brochure identifies 12 billion CFU/g for REGO GUT PRO and 14 billion CFU/g for REGO PROBIOTIC W&S. The relevant product pages cite their brochure pages and ask buyers to confirm the current batch.

## Performance and QA

| Mobile Lighthouse 13.9.0 | Baseline live homepage | Pre-release build, loopback |
| --- | ---: | ---: |
| Performance | 46 | 95 |
| SEO audit | 100 | 100 |
| Largest Contentful Paint | 13.4 s | 2.5 s |
| Cumulative Layout Shift | 0.049 | 0.001 |
| Total Blocking Time | 470 ms | 40 ms |
| Network transfer | 10,090 KiB | 1,929 KiB |

The measured pre-release run used responsive product photography and removed oversized fallback downloads spotted in the first test. The build also defers the shortened desktop hero video, keeps an optimized mobile poster, lazy-loads below-fold product media, avoids automatic testimonial video downloads, and self-hosts fonts. Local and public timing differ because of delivery conditions. Lighthouse reports Total Blocking Time in lab tests. INP requires field interaction data.

Build verification checks unique titles, descriptions, canonicals, social images, sitemap membership, expected schema nodes, breadcrumb URLs, internal assets, redirect destinations, robots and 404 indexing status. Chrome tests covered JS-disabled headings across all 40 sitemap pages, 320/390/768/1440px layouts, mobile navigation, persistent Telugu selection, site search, quote prefill, a simulated WhatsApp handoff, call links, distributor selection and 404 status.

## Deployment and measurement links

- [Website](https://suryavignesh06.github.io/Siri-aquatic/)
- [Equipment](https://suryavignesh06.github.io/Siri-aquatic/equipment/), [spare parts](https://suryavignesh06.github.io/Siri-aquatic/spares/), [probiotics](https://suryavignesh06.github.io/Siri-aquatic/probiotics/)
- [XML sitemap](https://suryavignesh06.github.io/Siri-aquatic/sitemap.xml) and [project robots.txt](https://suryavignesh06.github.io/Siri-aquatic/robots.txt)
- [GitHub Pages workflow](https://github.com/SuryaVignesh06/Siri-aquatic/actions/workflows/pages.yml)

**Search Console**

Pending a verified company-owned URL-prefix property for the exact HTTPS project URL. If using HTML-tag verification, the Pages workflow reads the public GOOGLE_SITE_VERIFICATION repository variable. After verification, submit the sitemap, inspect the homepage and three category URLs, and monitor coverage and branded query impressions. [URL inspection](https://support.google.com/webmasters/answer/9012289)

**GA4**

Pending the actual measurement ID through the GA_MEASUREMENT_ID repository variable and access to the corresponding web stream. The code records page_view and view_item, whatsapp_click, phone_click, catalogue_download and quote_whatsapp_handoff when configured. Form data and WhatsApp message text stay out of analytics. The last event measures handing a prepared enquiry to WhatsApp. Delivery requires a separate company-controlled confirmation source. Check GA4 enhanced-measurement settings for duplicate page views and downloads before reporting conversion counts.

**Local and international visibility**

Andhra Pradesh areas including Bhimavaram, West and East Godavari, Konaseema, Krishna, Guntur, Nellore, Ongole and Visakhapatnam need a confirmed service record, terms and original local evidence before area pages or listings are published. The contact page accepts destination and product enquiries, with a phone number in international format. Export terms, country coverage, and localized URLs need approval. One URL per page is maintained while English and Telugu share URLs.

## Next 30 days

| When | Owner action | Evidence to collect |
| --- | --- | --- |
| Days 1–3 | Verify the company Search Console URL-prefix property, submit the sitemap and inspect the home and three main categories. Add the approved GA4 ID and check events with test sessions. | Sitemap fetch, inspected URL status, branded query report, GA4 DebugView. |
| Days 4–10 | Confirm the business name, legitimate address/service model, phone and profile ownership. Approve equipment datasheets, product labels, commercial terms and verified service areas. | Company source of truth, dated labels, manuals, approved service and shipping details. |
| Days 11–20 | Claim eligible existing business listings. Publish permitted product installation photos and documented short demonstrations. Begin tailored publisher, supplier and association outreach. | Listing confirmation, photo permissions, published URLs and editorial responses. |
| Days 21–30 | Review branded query variants and category landing-page impressions, index coverage and real enquiry handling. Prioritize useful regional and product pages based on verified coverage and actual leads. | India/mobile performance, landing page CTR, enquiries by category and country, measured field Core Web Vitals where available. |

See the [audit](seo-audit.md), [keyword map and competitor review](seo-keyword-mapping.md) and [off-page action report](seo-off-page.md).
