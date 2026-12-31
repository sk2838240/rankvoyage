import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useCMS } from '../context/cmsContextObject';
import { SEOHead } from '../components/SEOHead';
import { DemoImageFrame } from '../components/ui/DemoImageFrame';
import { SectionsRenderer } from '../components/ui/SectionRenderer';
import { NotFoundPage } from './NotFoundPage';

/**
 * Renders any custom CMS page created in the admin page builder. The page is
 * fully section-composed (text, feature cards, image + checklist, process
 * steps, FAQ, grids, forms, CTAs). Unknown URLs fall through to the 404.
 */
export const CustomPageView: React.FC = () => {
  const location = useLocation();
  const { cms } = useCMS();

  const normalizedPath =
    location.pathname === '/' ? '/' : `/${location.pathname.replace(/^\/+|\/+$/g, '')}`;

  const customPage = cms.pages.find(
    (p) => `/${p.slug.replace(/^\/+|\/+$/g, '')}`.toLowerCase() === normalizedPath.toLowerCase()
  );

  if (!customPage) {
    return <NotFoundPage />;
  }

  const hasFaqSection = customPage.sections.some((s) => s.type === 'faq');

  return (
    <div className="rv-ambient-bg pb-10">
      <SEOHead seo={customPage.seo} pageBreadcrumbName={customPage.internalName} />

      {/* Hero */}
      <section className="pt-10 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              {customPage.heroBadge && (
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs font-bold text-[#1D63ED]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {customPage.heroBadge}
                </span>
              )}
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2240] leading-tight">
                {customPage.heroTitle}{' '}
                <span className="bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] bg-clip-text text-transparent">
                  {customPage.heroHighlight}
                </span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {customPage.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {customPage.primaryCtaText && (
                  <Link
                    to={customPage.primaryCtaLink || '/hire-us'}
                    className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-6 py-3.5 text-sm font-bold shadow-md"
                  >
                    <span>{customPage.primaryCtaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
                {customPage.secondaryCtaText && customPage.secondaryCtaLink && (
                  <Link
                    to={customPage.secondaryCtaLink}
                    className="rv-pill-btn inline-flex items-center gap-2 bg-white border border-blue-200 text-[#0B2240] px-6 py-3.5 text-sm font-bold hover:bg-blue-50/70"
                  >
                    <span>{customPage.secondaryCtaText}</span>
                  </Link>
                )}
              </div>
            </div>

            {customPage.heroImage && (
              <div className="lg:col-span-6">
                <DemoImageFrame
                  src={customPage.heroImage}
                  alt={customPage.heroImageAlt}
                  specLabel={customPage.heroImageSpec}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CMS-composed sections */}
      <SectionsRenderer sections={customPage.sections} />

      {/* Fallback FAQ from page-level FAQs when no FAQ section was added */}
      {!hasFaqSection && customPage.faqs.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-[#0B2240] text-center mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {customPage.faqs.map((f) => (
                <details
                  key={f.id}
                  className="rounded-3xl bg-white border border-blue-100 overflow-hidden group"
                >
                  <summary className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-bold text-[#0B2240] cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span>{f.question}</span>
                    <span className="text-[#1D63ED] transition-transform group-open:rotate-180">
                      ▾
                    </span>
                  </summary>
                  <div className="px-6 pb-4 text-sm text-slate-600 leading-relaxed">{f.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};