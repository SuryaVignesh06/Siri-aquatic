import { ProductImage } from './ProductImage';
import { probioticDescriptionsTe } from './probioticDescriptionsTe';
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SiteLink as Link } from './SiteLink';
import {
  ArrowUpRight,
  FlaskConical,
  Leaf,
  ShieldCheck,
  Droplets,
  Microscope, Fish, Activity, Sprout, Waves,
  HeartPulse
} from 'lucide-react';
import { probioticProducts, ProbioticIconKey } from './catalogData';
import { probioticTeluguMap, siteText, useSiteLang } from './i18n';
import { CategoryGuidance } from './SearchContent';
import { categories, productApplications } from './seoContent';
import './probiotics-page.css';

function HighlightIcon({ icon }: { icon: ProbioticIconKey }) {
  const props = { size: 22, strokeWidth: 1.65, 'aria-hidden': true as const };
  switch (icon) {
    case 'microbes': return <Microscope {...props} />;
    case 'fish': return <Fish {...props} />;
    case 'activity': return <Activity {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'sparkles':
      return <Microscope {...props} />;
    case 'trending':
      return <Sprout {...props} />;
    case 'layers':
      return <Waves {...props} />;
    case 'zap':
      return <Activity {...props} />;
    case 'droplets':
      return <Droplets {...props} />;
    case 'heart':
      return <HeartPulse {...props} />;
  }
}

export function ProbioticsPage() {
  const { hash } = useLocation();
  const { lang } = useSiteLang();
  const t = siteText[lang].probioticsPage;
  const homeLabel = siteText[lang].common.home;

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <section className="section inner probiotics-world" aria-label="Probiotics and pond-care catalogue">
      <div className="probiotics-shell">
        <div className="probiotics-hero-header" data-scroll="fade-up">
          <div className="breadcrumb">
            <Link to="/">{homeLabel}</Link>
            <span>/</span>
            <span>{t.breadcrumb}</span>
          </div>
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{lang === 'te' ? t.h1a + ' ' + t.h1b : categories['/probiotics'].heading}</h1>
          <p className="lead">{lang === 'te' ? t.lead : categories['/probiotics'].lead}</p>
        </div>

        {/* Product catalogue Side-by-Side Glassmorphism Cards */}
        <div className="probiotics-grid">
          {probioticProducts.map((item, index) => {
            const te = lang === 'te' ? probioticTeluguMap[item.id] : undefined;
            const series = te ? te.series : item.series;
            const subtitle = te ? te.subtitle : item.subtitle;
            const dosage = te ? te.shortDosage : item.shortDosage;
            const ingredients = te ? te.shortIngredients : item.shortIngredients;

            return (
              <article key={item.id} id={item.id} className="probiotic-glass-card">
                <div className="probiotic-card-top">
                  <div className="probiotic-thumb">
                    <ProductImage src={item.image} alt={`${item.name} — ${subtitle}`} loading={index < 2 ? "eager" : "lazy"} sizes="86px" />
                  </div>
                  <div className="probiotic-head-text">
                    <span className="probiotic-series-tag">
                      {item.code} · {series}
                    </span>
                    <h2><Link to={'/products/' + item.id}>{item.name}</Link></h2>
                    <p>{subtitle}</p>
                  </div>
                  <Link
                    to={`/products/${item.id}`}
                    className="probiotic-circle-arrow"
                    aria-label={`View full details for ${item.name}`}
                  >
                    <ArrowUpRight size={18} strokeWidth={1.8} />
                  </Link>
                </div>

                <p className="probiotic-card-description" lang={lang}>{lang === 'te' ? probioticDescriptionsTe[item.id] : productApplications[item.id]}</p>
                <div className="probiotic-highlights-row">
                  {item.highlights.map((hl, hIdx) => {
                    const l1 = te ? te.highlights[hIdx * 2] : hl.line1;
                    const l2 = te ? te.highlights[hIdx * 2 + 1] : hl.line2;
                    return (
                      <div key={`${item.id}-${hl.line1}-${hl.line2}`} className="probiotic-hl-item">
                        <HighlightIcon icon={hl.icon} />
                        <span>
                          {l1}
                          <br />
                          {l2}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="probiotic-bottom-split">
                  <div>
                    <span>
                      <FlaskConical size={13} /> {t.dosage}
                    </span>
                    <p>{dosage}</p>
                  </div>
                  <div>
                    <span>
                      <Leaf size={13} /> {t.ingredients}
                    </span>
                    <p>{ingredients}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <CategoryGuidance path="/probiotics" />
      </div>
    </section>
  );
}

export default ProbioticsPage;

