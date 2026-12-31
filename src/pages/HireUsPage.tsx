import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  Rocket,
  ShieldCheck,
  Clock,
  FileCheck2,
  Compass,
} from 'lucide-react';
import { useCMS } from '../context/cmsContextObject';
import { SEOHead } from '../components/SEOHead';
import { DemoImageFrame } from '../components/ui/DemoImageFrame';
import { submitViaFormSubmit } from '../lib/formSubmit';
import { HoneypotField } from '../components/widgets/HoneypotField';

const CUSTOM_BUDGET_OPTION = 'Custom Project / One-Time SEO Audit';

const ESTIMATE_RANGES = [
  { label: 'Under $3,000 / mo', min: 0, max: 3000 },
  { label: '$3,000 – $6,000 / mo', min: 3000, max: 6000 },
  { label: '$6,000+ / mo', min: 6000, max: Infinity },
  { label: 'One-time project / audit', min: -1, max: -1 },
];

/** Extract the first number from a price string like "$4,800+" or "$8,900+". */
function priceToNumber(price: string): number {
  const match = price.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 0;
}

export const HireUsPage: React.FC = () => {
  const { cms, addLead } = useCMS();
  const page = cms.pages.find((p) => p.slug === '/hire-us') || cms.pages[4];
  const { contact } = cms.navFooter;
  const [searchParams] = useSearchParams();

  // Budget options stay in sync with the CMS-managed pricing tiers.
  const budgetOptions = useMemo(
    () => [
      ...cms.pricingTiers.map((tier) => `${tier.monthlyPrice} / mo (${tier.name})`),
      CUSTOM_BUDGET_OPTION,
    ],
    [cms.pricingTiers]
  );

  // Pre-select services / budget from URL params on mount (e.g. arriving from
  // a service card's "Add to Proposal" or a pricing-tier CTA). Applied in the
  // state initializers so no URL-syncing effect is required.
  const initialService = searchParams.get('service');
  const initialTier = searchParams.get('tier');

  const [selectedServices, setSelectedServices] = useState<string[]>(() => {
    const base = [
      'Technical SEO & Core Update Architecture',
      'E-E-A-T Content Engines & Freshness Sprints',
    ];
    return initialService && !base.includes(initialService) ? [...base, initialService] : base;
  });
  const [budget, setBudget] = useState(() => {
    if (!initialTier) return '';
    return budgetOptions.find((b) => b.toLowerCase().includes(initialTier.toLowerCase())) || '';
  });
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [goals, setGoals] = useState('');
  const [honey, setHoney] = useState('');
  const [sending, setSending] = useState(false);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  // Scope estimator state
  const [estService, setEstService] = useState('');
  const [estRange, setEstRange] = useState(ESTIMATE_RANGES[1].label);

  const activeBudget = budget || budgetOptions[1] || budgetOptions[0] || '';

  // If the URL params change while already on this page (rare — no in-page
  // links rewrite them), sync the form via a render-time adjustment.
  const urlKey = `${initialService || ''}|${initialTier || ''}`;
  const [prevUrlKey, setPrevUrlKey] = useState(urlKey);
  if (urlKey !== prevUrlKey) {
    setPrevUrlKey(urlKey);
    if (initialService) {
      setSelectedServices((prev) =>
        prev.includes(initialService) ? prev : [...prev, initialService]
      );
    }
    if (initialTier) {
      const matched = budgetOptions.find((b) => b.toLowerCase().includes(initialTier.toLowerCase()));
      if (matched) setBudget(matched);
    }
  }

  const estimate = useMemo(() => {
    const range = ESTIMATE_RANGES.find((r) => r.label === estRange);
    if (!range) return null;
    if (range.max === -1) {
      return {
        tierName: 'One-Time Diagnostic Sprint',
        rationale:
          'A fixed-scope audit or sprint fits one-time budgets best. We deliver a prioritised 90-day roadmap your team can run internally.',
      };
    }
    const candidates = cms.pricingTiers
      .map((tier) => ({ tier, price: priceToNumber(tier.monthlyPrice) }))
      .filter((c) => c.price > 0)
      .sort((a, b) => a.price - b.price);
    if (candidates.length === 0) return null;
    // Prefer a tier priced inside the selected range; otherwise fall back to
    // the tier closest to the bottom of the range.
    const inRange = candidates.find((c) => c.price >= range.min && c.price <= range.max);
    const chosen =
      inRange ||
      candidates.reduce((best, c) =>
        Math.abs(c.price - range.min) < Math.abs(best.price - range.min) ? c : best
      );
    return {
      tierName: chosen.tier.name,
      rationale: `${chosen.tier.name} starts at ${chosen.tier.monthlyPrice}${chosen.tier.cadenceNote}. ${chosen.tier.subtitle}`,
    };
  }, [estRange, cms.pricingTiers]);

  const useEstimate = () => {
    if (!estimate) return;
    const matched = budgetOptions.find((b) =>
      b.toLowerCase().includes(estimate.tierName.toLowerCase())
    );
    if (matched) setBudget(matched);
    if (estService && !selectedServices.includes(estService)) {
      setSelectedServices((prev) => [...prev, estService]);
    }
    document.getElementById('project-brief')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSending(true);

    const servicesSummary = selectedServices.join(', ') || 'Custom Growth Scope';

    const res = await submitViaFormSubmit(contact.formSubmitEmail, {
      source: 'Hire Us Brief',
      honeypot: honey,
      visitorName: name,
      businessName,
      email,
      phone,
      websiteUrl: website,
      serviceInterest: servicesSummary,
      budgetRange: activeBudget,
      message: goals,
    });

    addLead({
      source: 'Hire Us Proposal',
      visitorName: name,
      businessName: businessName || website || '',
      email,
      phoneOrWhatsapp: phone,
      websiteUrl: website,
      serviceInterest: servicesSummary,
      budgetRange: activeBudget,
      message: goals,
      customAnswers: [],
      deliveryMode: res.isPlaceholderRecipient
        ? 'placeholder-preview'
        : res.endpointUsed === 'honeypot'
          ? 'honeypot'
          : 'formsubmit-live',
    });

    setSending(false);
    setDoneMessage(res.notice);
  };

  return (
    <div className="rv-ambient-bg pb-16">
      <SEOHead seo={page.seo} pageBreadcrumbName="Hire Us" />

      <section className="pt-8 pb-12 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Intro + Deliverables Preview */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs font-bold text-[#1D63ED]">
                <Sparkles className="w-3.5 h-3.5" />
                {page.heroBadge}
              </span>

              <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold text-[#0B2240] leading-[1.14] tracking-tight">
                {page.heroTitle}{' '}
                <span className="bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] bg-clip-text text-transparent">
                  {page.heroHighlight}
                </span>
              </h1>

              <p className="text-slate-600 text-base leading-relaxed">{page.heroSubtitle}</p>

              <DemoImageFrame
                src={page.heroImage}
                alt={page.heroImageAlt}
                specLabel={page.heroImageSpec}
                aspectClass="aspect-[16/10]"
              />

              <div className="rv-card p-6 space-y-4">
                <h2 className="text-base font-extrabold text-[#0B2240]">
                  Included Free in Your 24-Hour Proposal Pack:
                </h2>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <FileCheck2 className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" />
                    <span>Technical SEO, Canonical & Schema Health Scorecard</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" />
                    <span>2026–2027 Google Core & Spam Update Exposure Check</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" />
                    <span>Month-by-Month 90-Day Deliverables & ROI Projection</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Interactive Proposal Builder Form */}
            <div className="lg:col-span-7 rv-card p-7 sm:p-10">
              {doneMessage ? (
                <div className="py-12 text-center space-y-5">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2240]">
                    Your Growth Voyage Blueprint Is in Motion!
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
                    {doneMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDoneMessage(null)}
                    className="rv-pill-btn bg-[#1D63ED] text-white px-7 py-3 text-sm font-bold cursor-pointer"
                  >
                    Submit Another Project Brief
                  </button>
                </div>
              ) : (
                <form id="project-brief" onSubmit={handleSubmit} className="relative space-y-6">
                  <HoneypotField value={honey} onChange={setHoney} />
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D63ED] mb-2">
                      Step 1 · Select Desired Capabilities
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cms.services.map((s) => {
                        const active = selectedServices.includes(s.title);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => toggleService(s.title)}
                            className={`rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-semibold border transition cursor-pointer text-left ${
                              active
                                ? 'bg-[#1D63ED] text-white border-[#1D63ED] shadow-md'
                                : 'bg-blue-50/50 text-[#0B2240] border-blue-100 hover:bg-blue-100/60'
                            }`}
                          >
                            {active ? '✓ ' : '+ '}
                            {s.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 10-Second Scope Estimator */}
                  <div className="rv-admin-inset p-5 space-y-3.5">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1D63ED]">
                      <Compass className="w-4 h-4" />
                      <span>10-Second Scope Estimator</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <label className="block text-xs font-semibold text-slate-500">
                        Primary focus
                        <select
                          value={estService}
                          onChange={(e) => setEstService(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm text-[#0B2240] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        >
                          <option value="">Not sure yet</option>
                          {cms.services.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block text-xs font-semibold text-slate-500">
                        Monthly investment range
                        <select
                          value={estRange}
                          onChange={(e) => setEstRange(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm text-[#0B2240] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        >
                          {ESTIMATE_RANGES.map((r) => (
                            <option key={r.label} value={r.label}>
                              {r.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    {estimate && (
                      <div className="rounded-2xl bg-white border border-blue-100 p-4 space-y-2">
                        <div className="text-sm font-bold text-[#0B2240]">
                          Recommended: {estimate.tierName}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{estimate.rationale}</p>
                        <button
                          type="button"
                          onClick={useEstimate}
                          className="rv-pill-btn inline-flex items-center gap-1.5 bg-[#1D63ED] text-white px-4 py-2 text-xs font-bold cursor-pointer"
                        >
                          <span>Use This Scope</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D63ED] mb-2">
                      Step 2 · Preferred Monthly Pace
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {budgetOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setBudget(opt)}
                          className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold border text-left transition cursor-pointer ${
                            activeBudget === opt
                              ? 'bg-sky-50 border-[#1D63ED] text-[#1D63ED] ring-2 ring-blue-100'
                              : 'bg-white border-blue-100 text-slate-600 hover:border-blue-200'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-blue-100">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D63ED]">
                      Step 3 · Your Business & Contact Details
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Taylor Brooks"
                          className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                          Business / Brand Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="Acme Cloud Inc."
                          className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="taylor@acmecloud.com"
                          className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 123-4567"
                          className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                        Website URL *
                      </label>
                      <input
                        type="text"
                        required
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://www.yourwebsite.com"
                        className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                        Primary 90-Day Goals & Any Context
                      </label>
                      <textarea
                        rows={3}
                        value={goals}
                        onChange={(e) => setGoals(e.target.value)}
                        placeholder="Share target markets, recent traffic shifts, or revenue milestones..."
                        className="w-full rounded-3xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="rv-pill-btn w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#1D63ED] via-[#2478F8] to-[#0EA5E9] text-white py-4 px-8 text-base font-extrabold shadow-[0_16px_36px_-8px_rgba(29,99,237,0.55)] cursor-pointer disabled:opacity-50"
                  >
                    <Rocket className="w-5 h-5" />
                    <span>
                      {sending
                        ? 'Submitting Proposal Brief via FormSubmit...'
                        : 'Request My Custom 90-Day Roadmap'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
