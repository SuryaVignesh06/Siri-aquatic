import { ArrowUpRight, Download, Phone } from 'lucide-react';
import { assetUrl } from './assets';
import { guides } from './guides';
import { useSiteLang } from './i18n';
import { ProductImage } from './ProductImage';
import { brand, brochureCounts, cataloguePath, categories, legalName, phone, whatsapp, type CategoryPath } from './seoContent';
import { SiteLink as Link } from './SiteLink';
import { breadcrumbItems, products } from './siteRoutes';

export function Breadcrumbs({ path }: { path: string }) {
  return (
    <div className="breadcrumb" aria-label="Breadcrumb">
      {breadcrumbItems(path).map((item, i, items) =>
        i === items.length - 1
          ? <span key={item.path} aria-current="page">{item.label}</span>
          : <span className="breadcrumb-step" key={item.path}><Link to={item.path}>{item.label}</Link><span aria-hidden="true">/</span></span>
      )}
    </div>
  );
}

export function CatalogueLink() {
  return (
    <a className="text-link" href={assetUrl(cataloguePath)} download data-analytics-event="catalogue_download">
      <Download size={18} /> Download the probiotic catalogue (PDF)
    </a>
  );
}

export function HomeIntroduction() {
  const { lang } = useSiteLang();
  return (
    <section className="section search-home-intro" aria-labelledby="siri-introduction">
      <div>
        <h2 id="siri-introduction">{lang === 'te' ? 'సిరి ఆక్వాటిక్ సొల్యూషన్స్' : 'Siri Aquatics for fish and shrimp farms'}</h2>
        <p lang="en-IN">{legalName}, also known as {brand}, brings together aeration equipment, feeding and pumping equipment, replacement equipment, and aquaculture probiotics and pond care. Tell us how your pond is set up so we can discuss the products and documentation relevant to your enquiry.</p>
        <Link className="text-link" to="/about">About Siri Aquatic Solutions <ArrowUpRight size={17} /></Link>
      </div>
      <div className="search-home-links" lang="en-IN">
        {(Object.entries(categories) as [CategoryPath, (typeof categories)[CategoryPath]][]).map(([path, category]) => (
          <Link key={path} to={path}>{category.name} <ArrowUpRight size={17} /></Link>
        ))}
      </div>
    </section>
  );
}

export function HomeEnquiries() {
  return (
    <section className="section search-home-intro" lang="en-IN">
      <div>
        <h2>Why choose Siri Aqua?</h2>
        <p>Compare aerators, pumps, feeders and pond-care formulations in one catalogue. When you enquire, include the model, pond layout or product label so the team can discuss the correct options and what documentation to request.</p>
        <Link className="text-link" to="/reviews">Watch customer video reviews <ArrowUpRight size={17} /></Link>
      </div>
      <div className="search-home-links">
        <Link to="/request-a-quote">Request a Quote <ArrowUpRight size={17} /></Link>
        <a href={`tel:${phone}`}>Call +91 98664 89866 <Phone size={17} /></a>
        <CatalogueLink />
      </div>
    </section>
  );
}

export function CategoryGuidance({ path }: { path: CategoryPath }) {
  const category = categories[path];
  const relatedGuides = guides.filter((guide) => guide.category === path);
  return (
    <div className="search-guidance" lang="en-IN">
      <h2>Choosing {category.name.toLowerCase()}</h2>
      <div className="search-guidance-grid">
        {category.sections.map(([title, text]) => (
          <article key={title}><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
      <h2>Frequently asked questions</h2>
      <div className="search-faq">
        {category.faqs.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </div>
      <h2>Related aquaculture guides</h2>
      <ul className="search-link-list">
        {relatedGuides.map((guide) => <li key={guide.slug}><Link to={`/knowledge/${guide.slug}`}>{guide.title}</Link></li>)}
      </ul>
      <div className="search-actions">
        <Link className="button" to="/request-a-quote">Request a Quote <ArrowUpRight size={17} /></Link>
        {path === '/probiotics' && <CatalogueLink />}
        {path === '/equipment' && <Link className="text-link" to="/spares">Find pump and aerator spare parts <ArrowUpRight size={17} /></Link>}
      </div>
    </div>
  );
}

export function ProductSupport({ id }: { id: string }) {
  const product = products.find((item) => item.id === id);
  if (!product) return null;
  const category = categories[product.category];
  const relevantGuides = guides.filter((guide) => guide.products.includes(id)).slice(0, 3);
  const related = products.filter((item) => item.category === product.category && item.id !== id);
  const guideMatches = new Set(relevantGuides.flatMap((guide) => guide.products));
  const recommendations = [...related.filter(({ id }) => guideMatches.has(id)), ...related.filter(({ id }) => !guideMatches.has(id))].slice(0, 3);
  const isPondCare = product.category === '/probiotics';
  const evidence = brochureCounts[id];

  return (
    <div className="search-guidance" lang="en-IN">
      <h2>Applications and buying questions</h2>
      {evidence && (
        <p>
          The manufacturer’s brochure lists a total bacterial count of <strong>{evidence.count}</strong> for {product.name}.
          Confirm the viable count for the supplied batch.{' '}
          <a className="text-link" href={assetUrl(cataloguePath) + '#page=' + evidence.page} target="_blank" rel="noopener noreferrer">
            View the manufacturer’s brochure, page {evidence.page}
          </a>
        </p>
      )}
      <div className="search-faq">
        <details>
          <summary>What should I include in an enquiry for {product.name}?</summary>
          <p>{isPondCare
            ? 'Share the species, crop stage and intended application. Request the current manufacturer label, and include the pack size or batch if you have it.'
            : 'Share the pond location, intended duty and equipment or power supply details. For a replacement, include a nameplate photograph and any part numbers.'}</p>
        </details>
        <details>
          <summary>{isPondCare ? 'Where can I confirm the composition and dosage?' : 'How can I confirm compatibility and installation requirements?'}</summary>
          <p>{isPondCare
            ? 'Ask for the manufacturer’s current label and batch information. Verify the dosage unit, application basis, and any viable count before use.'
            : 'Ask for the current model datasheet and installation manual. Confirm the quoted model, operating requirements and supply before ordering.'}</p>
        </details>
      </div>
      <h2>Related products</h2>
      <div className="search-related">
        {recommendations.map((item) => (
          <Link key={item.id} to={item.path}>
            <ProductImage src={item.image} alt="" loading="lazy" width={160} height={120} />
            <span>{item.name}</span><ArrowUpRight size={16} />
          </Link>
        ))}
      </div>
      <div className="search-actions">
        <Link className="text-link" to={product.category}>Browse all {category.name.toLowerCase()} <ArrowUpRight size={17} /></Link>
        {id === 'submersible-pump' && <Link className="text-link" to="/spares">Browse pond pump and spare equipment enquiries <ArrowUpRight size={17} /></Link>}
      </div>
      {relevantGuides.length > 0 && (
        <ul className="search-link-list">{relevantGuides.map((guide) => (
          <li key={guide.slug}><Link to={`/knowledge/${guide.slug}`}>{guide.title}</Link></li>
        ))}</ul>
      )}
    </div>
  );
}

export function ProductWhatsApp({ name }: { name: string }) {
  const message = encodeURIComponent(`Hello Siri Aqua, I would like a quote and current documentation for ${name}.`);
  return <a className="text-link" href={`${whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp <ArrowUpRight size={17} /></a>;
}

export function GuideIndex() {
  return (
    <div className="search-guidance" lang="en-IN">
      <div className="search-guidance-grid">
        {(Object.entries(categories) as [CategoryPath, (typeof categories)[CategoryPath]][]).map(([path, category]) => (
          <article key={path}>
            <h2><Link to={path}>{category.name}</Link></h2>
            <ul className="search-link-list">
              {guides.filter((guide) => guide.category === path).map((guide) => (
                <li key={guide.slug}><Link to={`/knowledge/${guide.slug}`}>{guide.title}</Link></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

export function GuideArticle({ guide }: { guide: (typeof guides)[number] }) {
  const category = categories[guide.category];
  return (
    <article className="section inner search-article" lang="en-IN">
      <Breadcrumbs path={`/knowledge/${guide.slug}`} />
      <Link className="eyebrow" to={guide.category}>{category.name}</Link>
      <h1>{guide.title}</h1>
      <p className="lead">{guide.description}</p>
      {guide.sections.map(([title, text]) => (
        <section key={title}><h2>{title}</h2><p>{text}</p></section>
      ))}
      {guide.reference && <p><a href={guide.reference[1]}>{guide.reference[0]}</a></p>}
      <section>
        <h2>Explore the catalogue</h2>
        <ul className="search-link-list">
          <li><Link to={guide.category}>{category.name}</Link></li>
          {products.filter(({ id }) => guide.products.includes(id)).map((product) => (
            <li key={product.id}><Link to={product.path}>{product.name}</Link></li>
          ))}
        </ul>
        <Link className="button" to="/request-a-quote">Discuss your pond requirements <ArrowUpRight size={17} /></Link>
      </section>
    </article>
  );
}
