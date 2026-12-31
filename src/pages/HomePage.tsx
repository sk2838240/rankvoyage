import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Award,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useCMS } from '../context/cmsContextObject';
import { SEOHead } from '../components/SEOHead';
import { DemoImageFrame } from '../components/ui/DemoImageFrame';
import { CurvedDivider } from '../components/ui/CurvedDivider';
import { SectionsRenderer } from '../components/ui/SectionRenderer';
import { GOOGLE_RANKING_HISTORY, GOOGLE_STATUS_HISTORY_URL } from '../data/googleRankingHistory';

export const HomePage: React.FC = () => {
  const { cms } = useCMS();
  const page = cms.pages.find((p) => p.slug === '/') || cms.pages[0];
  const [openFaqId, setOpenFaqId] = useState<string | null>(page.faqs[0]?.id || null);

  return (
    <div className="rv-ambient-bg">
      <SEOHead seo={page.seo} pageBreadcrumbName="Home" />

      {/* 1. Calm, Curvy Futuristic Hero Section */}
      <section className="relative pt-6 pb-16 sm:pt-10 sm:pb-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-200/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#1D63ED] shadow-sm">
                <Sparkles className="w-4 h-4 text-sky-500 shrink-0" />
                <span>{page.heroBadge}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-extrabold text-[#0B2240] leading-[1.12] tracking-tight">
                {page.heroTitle}{' '}
                <span className="bg-gradient-to-r from-[#1D63ED] via-[#2584FF] to-[#0EA5E9] bg-clip-text text-transparent">
                  {page.heroHighlight}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {page.heroSubtitle}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={page.primaryCtaLink || '/hire-us'}
                  className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-7 py-4 text-sm sm:text-base font-bold shadow-[0_16px_35px_-8px_rgba(29,99,237,0.5)] hover:shadow-[0_20px_42px_-8px_rgba(29,99,237,0.65)]"
                >
                  <span>{page.primaryCtaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={page.secondaryCtaLink || '/blogs'}
                  className="rv-pill-btn inline-flex items-center gap-2 bg-white hover:bg-blue-50/70 text-[#0B2240] border border-blue-200/80 px-6 py-4 text-sm sm:text-base font-semibold shadow-sm"
                >
                  <span>{page.secondaryCtaText}</span>
                </Link>
              </div>

              {/* Comfy Reassurance Pills */}
              <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Senior-Only Search Architects
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Zero Rigid Lock-In Contracts
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  2027 Core Update Ready
                </span>
              </div>
            </motion.div>

            {/* Hero Demo Image + Floating Calm Telemetry Badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative">
                <DemoImageFrame
                  src={page.heroImage}
                  alt={page.heroImageAlt}
                  specLabel={page.heroImageSpec}
                  aspectClass="aspect-[3/2]"
                  priority
                />

                {/* Floating Comfy Metric Card 1 */}
                <div className="hidden sm:flex items-center gap-3 absolute -top-5 -left-4 rounded-3xl bg-white/95 backdrop-blur-xl border border-blue-100 px-4 py-3 shadow-[0_18px_38px_-10px_rgba(11,34,64,0.16)] animate-float-slow">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Organic Pipeline Lift</div>
                    <div className="text-base font-extrabold text-[#0B2240]">+184% YoY SQLs</div>
                  </div>
                </div>

                {/* Floating Comfy Metric Card 2 */}
                <div className="hidden sm:flex items-center gap-3 absolute -top-5 right-4 rounded-3xl bg-white/95 backdrop-blur-xl border border-blue-100 px-4 py-3 shadow-[0_18px_38px_-10px_rgba(11,34,64,0.16)]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#1D63ED]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Jan 2027 Core Readiness</div>
                    <div className="text-sm font-extrabold text-[#1D63ED]">
                      16/16 E-E-A-T Verified
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CMS-composed page sections (stats, feature cards, services, blogs, testimonials…) */}
      <SectionsRenderer sections={page.sections} />

      {/* 3. Live Google Search Status Dashboard Tracker Strip */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[36px] bg-gradient-to-br from-[#0E2B56] via-[#133A73] to-[#1A529E] text-white p-7 sm:p-11 shadow-[0_28px_65px_-16px_rgba(11,34,64,0.35)]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="space-y-2.5 max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-sky-400/20 border border-sky-300/30 px-3.5 py-1 text-xs font-semibold text-sky-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
                  Verified Official Feed · Google Search Status Dashboard
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Recent Google Ranking Updates We Track for Every Client
                </h2>
                <p className="text-sm sm:text-base text-blue-100/85">
                  Sourced directly from Google’s official Ranking service history—including the
                  preannounced January 2027 Core Update and Q4 2026 Core & Spam rollouts.
                </p>
              </div>
              <a
                href={GOOGLE_STATUS_HISTORY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rv-pill-btn self-start inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/20 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white"
              >
                <span>Official Google Status History</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {GOOGLE_RANKING_HISTORY.slice(0, 4).map((inc) => (
                <a
                  key={inc.id}
                  href={inc.incidentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl bg-white/10 hover:bg-white/16 backdrop-blur-md border border-white/15 p-5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          inc.status.includes('Rolling')
                            ? 'bg-amber-300/25 text-amber-200 border border-amber-300/40'
                            : 'bg-emerald-400/20 text-emerald-200 border border-emerald-300/30'
                        }`}
                      >
                        {inc.status}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-sky-200 opacity-60 group-hover:opacity-100" />
                    </div>
                    <h3 className="text-base font-bold text-white group-hover:text-sky-200 transition">
                      {inc.name}
                    </h3>
                    <p className="mt-1 text-xs text-sky-200 font-mono">
                      {inc.startDate} → {inc.endDate}
                    </p>
                    <p className="mt-2.5 text-xs text-blue-100/80 leading-relaxed line-clamp-3">
                      {inc.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-white/10 text-[11px] font-semibold text-sky-200">
                    Duration: {inc.durationLabel}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CurvedDivider fill="#FFFFFF" />

      {/* 4. Home FAQs (page-level, always rendered from page FAQs) */}
      {page.faqs.length > 0 && (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2240] text-center mb-8">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3.5">
                {page.faqs.map((faq) => {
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
                          className={`w-5 h-5 text-[#1D63ED] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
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
          </div>
        </section>
      )}
    </div>
  );
};