import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Layers,
  Globe,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { useCMS } from '../context/cmsContextObject';
import { SEOHead } from '../components/SEOHead';
import { DemoImageFrame } from '../components/ui/DemoImageFrame';
import { CurvedDivider } from '../components/ui/CurvedDivider';
import { SectionsRenderer } from '../components/ui/SectionRenderer';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Compass,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Layers,
  Globe,
};

export const ServicesPage: React.FC = () => {
  const { cms } = useCMS();
  const page = cms.pages.find((p) => p.slug === '/services') || cms.pages[2];
  const [openFaqId, setOpenFaqId] = useState<string | null>(page.faqs[0]?.id || null);

  return (
    <div className="rv-ambient-bg">
      <SEOHead seo={page.seo} pageBreadcrumbName="Services" />

      {/* Hero Section */}
      <section className="pt-8 pb-16 sm:pt-12 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs font-bold text-[#1D63ED]">
                <Sparkles className="w-3.5 h-3.5" />
                {page.heroBadge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2240] leading-[1.13] tracking-tight">
                {page.heroTitle}{' '}
                <span className="bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] bg-clip-text text-transparent">
                  {page.heroHighlight}
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {page.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={page.primaryCtaLink || '/hire-us'}
                  className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-7 py-3.5 text-sm font-bold shadow-lg"
                >
                  <span>{page.primaryCtaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={page.secondaryCtaLink || '/contact'}
                  className="rv-pill-btn inline-flex items-center gap-2 bg-white border border-blue-200 text-[#0B2240] px-6 py-3.5 text-sm font-bold hover:bg-blue-50/70"
                >
                  <span>{page.secondaryCtaText}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DemoImageFrame
                src={page.heroImage}
                alt={page.heroImageAlt}
                specLabel={page.heroImageSpec}
                aspectClass="aspect-[3/2]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <CurvedDivider fill="#FFFFFF" />

      {/* Full Services Breakdown */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-block rounded-full bg-blue-50 border border-blue-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
              Specialized Disciplines
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2240]">
              Every Capability Under One Calm Roof
            </h2>
            <p className="text-slate-600">
              All deliverables are executed in-house by senior specialists—no outsourced mystery work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cms.services.map((srv) => {
              const IconComp = ICON_MAP[srv.iconName] || Compass;
              return (
                <div
                  key={srv.id}
                  className="rounded-[32px] bg-gradient-to-b from-[#F7FAFF] to-white border border-blue-100 p-7 sm:p-9 shadow-[0_18px_45px_-20px_rgba(11,34,64,0.10)] hover:border-blue-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D63ED] to-[#38BDF8] text-white shadow-md">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="rounded-full bg-white border border-blue-200 px-3.5 py-1 text-xs font-bold text-[#1D63ED]">
                        {srv.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl font-extrabold text-[#0B2240]">{srv.title}</h3>
                    <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                      {srv.shortDesc}
                    </p>

                    <div className="mt-6 pt-5 border-t border-blue-100">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                        Key Monthly Deliverables
                      </div>
                      <ul className="space-y-2.5">
                        {srv.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0B2240]">
                            <CheckCircle2 className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-4 border-t border-blue-100 flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700">
                      {srv.outcomeMetric}
                    </span>
                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        to={`/services/${srv.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B2240] hover:underline"
                      >
                        <span>Explore This Service</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/hire-us?service=${encodeURIComponent(srv.title)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1D63ED] hover:underline"
                      >
                        <span>Add to Proposal</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CurvedDivider fill="#F6FAFF" />

      {/* CMS-composed methodology sections (process steps / text blocks) */}
      <SectionsRenderer sections={page.sections} />

      {/* Transparent Retainer Packages */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-block rounded-full bg-sky-50 border border-sky-200 px-4 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
              Honest, Flexible Investment
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2240]">
              Transparent Monthly Growth Voyages
            </h2>
            <p className="text-slate-600">
              Every partnership starts with a crystal-clear 90-day roadmap and moves to comfortable
              rolling monthly terms.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {cms.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className={`relative rounded-[34px] p-8 flex flex-col justify-between transition-all ${
                  tier.highlighted
                    ? 'bg-gradient-to-b from-[#0E2C59] via-[#133A73] to-[#0B2240] text-white shadow-[0_28px_70px_-14px_rgba(29,99,237,0.42)] ring-2 ring-sky-400 lg:-translate-y-2'
                    : 'bg-white border border-blue-100 text-[#0B2240] shadow-[0_18px_45px_-18px_rgba(11,34,64,0.09)]'
                }`}
              >
                <div>
                  {tier.highlighted && (
                    <span className="inline-block rounded-full bg-gradient-to-r from-sky-400 to-blue-400 text-[#07182E] px-3.5 py-1 text-xs font-extrabold mb-4">
                      Most Popular Partnership
                    </span>
                  )}
                  <h3 className="text-2xl font-extrabold">{tier.name}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      tier.highlighted ? 'text-blue-100/85' : 'text-slate-500'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <div className="mt-6 pb-6 border-b border-current/10">
                    <span className="text-4xl font-extrabold tracking-tight">
                      {tier.monthlyPrice}
                    </span>
                    <div
                      className={`mt-1 text-xs ${
                        tier.highlighted ? 'text-sky-200' : 'text-slate-500'
                      }`}
                    >
                      {tier.cadenceNote}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feat, fi) => (
                      <li key={fi} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.highlighted ? 'text-sky-300' : 'text-[#1D63ED]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/hire-us?tier=${encodeURIComponent(tier.name)}`}
                  className={`rv-pill-btn mt-8 w-full py-3.5 px-6 text-center text-sm font-extrabold shadow-md ${
                    tier.highlighted
                      ? 'bg-white text-[#0B2240] hover:bg-sky-50'
                      : 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white'
                  }`}
                >
                  {tier.ctaText}
                </Link>
              </div>
            ))}
          </div>

          {/* Service FAQs */}
          {page.faqs.length > 0 && (
            <div className="max-w-3xl mx-auto mt-20">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2240] text-center mb-8">
                Service & Retainer FAQs
              </h2>
              <div className="space-y-3.5">
                {page.faqs.map((faq) => {
                  const open = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-3xl bg-white border border-blue-100 overflow-hidden shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(open ? null : faq.id)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-bold text-[#0B2240] cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#1D63ED] transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
