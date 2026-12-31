import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useCMS } from '../context/cmsContextObject';
import { SEOHead } from '../components/SEOHead';
import { DemoImageFrame } from '../components/ui/DemoImageFrame';
import { CurvedDivider } from '../components/ui/CurvedDivider';
import { ICON_MAP } from '../components/ui/serviceIcons';
import { NotFoundPage } from './NotFoundPage';

/**
 * Dedicated service detail page at /services/:slug. Content is CMS-managed
 * per service (overview, included deliverables, process, FAQs, pricing note).
 */
export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { cms } = useCMS();
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const service = cms.services.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const IconComp = ICON_MAP[service.iconName] || Compass;
  const related = cms.services.filter((s) => s.id !== service.id).slice(0, 3);
  const overviewParagraphs = (service.overview || '').split(/\n\n+/).filter(Boolean);

  const seo = {
    focusKeyphrase: service.title.toLowerCase(),
    metaTitle: `${service.title} | Rank Voyage`,
    metaDescription: service.shortDesc,
    metaKeywords: `${service.title.toLowerCase()}, seo services, digital marketing, rank voyage`,
    robotsIndex: true,
    robotsFollow: true,
    ogTitle: `${service.title} — Rank Voyage`,
    ogDescription: service.shortDesc,
    ogImage: service.heroImage,
    twitterCard: 'summary_large_image' as const,
    schemaType: 'Service' as const,
  };

  return (
    <div className="rv-ambient-bg">
      <SEOHead seo={seo} pageBreadcrumbName={service.title} />

      {/* Hero */}
      <section className="pt-8 pb-16 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 text-xs font-semibold text-slate-400" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#1D63ED]">Home</Link>
            <span className="mx-1.5">/</span>
            <Link to="/services" className="hover:text-[#1D63ED]">Services</Link>
            <span className="mx-1.5">/</span>
            <span className="text-[#0B2240]">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs font-bold text-[#1D63ED]">
                <Sparkles className="w-3.5 h-3.5" />
                {service.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2240] leading-[1.12] tracking-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {service.shortDesc}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={`/hire-us?service=${encodeURIComponent(service.title)}`}
                  className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-7 py-4 text-sm sm:text-base font-bold shadow-[0_16px_35px_-8px_rgba(29,99,237,0.5)]"
                >
                  <span>Scope This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="rv-pill-btn inline-flex items-center gap-2 bg-white border border-blue-200 text-[#0B2240] px-6 py-4 text-sm sm:text-base font-semibold hover:bg-blue-50/70"
                >
                  <span>Talk With a Strategist</span>
                </Link>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-[#1D63ED]" />
                  From {service.priceFrom}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  {service.outcomeMetric}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <DemoImageFrame
                src={service.heroImage}
                alt={service.title}
                aspectClass="aspect-[3/2]"
                priority
              />
              <div className="rv-card p-5 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D63ED] to-[#38BDF8] text-white shadow-md">
                  <IconComp className="w-6 h-6" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Every engagement is delivered in-house by senior specialists — no outsourced
                  mystery work, no junior hand-offs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CurvedDivider fill="#FFFFFF" />

      {/* How we work */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <span className="inline-block rounded-full bg-blue-50 border border-blue-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
                How We Work
              </span>
              <h2 className="text-3xl font-extrabold text-[#0B2240]">
                A calm, evidence-led method
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4">
              {overviewParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-slate-600 text-base sm:text-[17px] leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CurvedDivider fill="#F6FAFF" />

      {/* What's included */}
      {service.included.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="inline-block rounded-full bg-sky-50 border border-sky-200 px-4 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
                What’s Included
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2240]">
                Everything inside this engagement
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {service.included.map((item) => (
                <div key={item.id} className="rv-card rv-card-hover p-7 space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#1D63ED]">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B2240]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Engagement process */}
      {service.process.length > 0 && (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="inline-block rounded-full bg-blue-50 border border-blue-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
                Engagement Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2240]">
                Four calm stages, zero chaos
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.process.map((step, idx) => (
                <div key={step.id} className="rv-card p-7 space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D63ED] to-[#0EA5E9] text-white text-sm font-extrabold shadow-md">
                    {idx + 1}
                  </div>
                  {step.label && (
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1D63ED]">
                      {step.label}
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-[#0B2240] leading-snug">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Typical pricing (global tiers) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
              Typical Investment
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2240]">
              Partnership options that fit this service
            </h2>
            <p className="text-slate-600">
              Starting from {service.priceFrom}. Blended retainers combining this service with
              others are quoted in your custom proposal.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {cms.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-[32px] p-8 flex flex-col justify-between border transition-all ${
                  tier.highlighted
                    ? 'bg-gradient-to-b from-[#0E2B56] to-[#133A73] text-white border-sky-300/30 shadow-2xl'
                    : 'bg-white border-blue-100 shadow-[0_18px_45px_-20px_rgba(11,34,64,0.10)]'
                }`}
              >
                <div className="space-y-4">
                  {tier.highlighted && (
                    <span className="inline-block rounded-full bg-sky-400/20 border border-sky-300/30 px-3.5 py-1 text-[11px] font-bold text-sky-200">
                      Most Popular Partnership
                    </span>
                  )}
                  <h3 className={`text-xl font-extrabold ${tier.highlighted ? 'text-white' : 'text-[#0B2240]'}`}>
                    {tier.name}
                  </h3>
                  <div className={`text-3xl font-extrabold ${tier.highlighted ? 'text-sky-300' : 'text-[#1D63ED]'}`}>
                    {tier.monthlyPrice}
                    <span className={`text-xs font-semibold ${tier.highlighted ? 'text-blue-200/80' : 'text-slate-400'}`}>
                      {' '}{tier.cadenceNote}
                    </span>
                  </div>
                  <p className={`text-sm leading-relaxed ${tier.highlighted ? 'text-blue-100/85' : 'text-slate-600'}`}>
                    {tier.subtitle}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {tier.features.map((f, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-2 text-xs ${tier.highlighted ? 'text-blue-100/85' : 'text-slate-600'}`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${tier.highlighted ? 'text-sky-300' : 'text-emerald-500'}`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={`/hire-us?tier=${encodeURIComponent(tier.name)}`}
                  className={`rv-pill-btn mt-7 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold ${
                    tier.highlighted
                      ? 'bg-white text-[#0B2240]'
                      : 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      {service.faqs.length > 0 && (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2240] text-center mb-8">
              Questions about this service
            </h2>
            <div className="space-y-3.5">
              {service.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-3xl border border-blue-100 bg-[#F9FBFF] overflow-hidden transition"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-bold text-[#0B2240] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#1D63ED] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related services */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2240] mb-8">
            Pair it with another capability
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((rel) => {
              const RelIcon = ICON_MAP[rel.iconName] || Compass;
              return (
                <Link
                  key={rel.id}
                  to={`/services/${rel.slug}`}
                  className="rv-card rv-card-hover p-7 space-y-3 group"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#1D63ED]">
                    <RelIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B2240] group-hover:text-[#1D63ED] transition">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">{rel.shortDesc}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1D63ED]">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
};