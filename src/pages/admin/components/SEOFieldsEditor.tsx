import React, { useState } from 'react';
import { Globe, Smartphone, Monitor, CheckCircle2, Sparkles } from 'lucide-react';
import { PageSEO } from '../../../types/cms';
import { buildCanonicalUrl } from '../../../lib/seoAudit';
import { useCMS } from '../../../context/cmsContextObject';

interface SEOFieldsEditorProps {
  seo: PageSEO;
  slugPath: string;
  onChange: (updated: PageSEO) => void;
  isBlog?: boolean;
}

export const SEOFieldsEditor: React.FC<SEOFieldsEditorProps> = ({
  seo,
  slugPath,
  onChange,
  isBlog = false,
}) => {
  const { cms } = useCMS();
  const [serpDevice, setSerpDevice] = useState<'desktop' | 'mobile'>('desktop');

  const autoCanonical = buildCanonicalUrl(cms.navFooter.contact.canonicalBaseUrl, slugPath, '');
  const effectiveCanonical = buildCanonicalUrl(
    cms.navFooter.contact.canonicalBaseUrl,
    slugPath,
    seo.canonicalOverride
  );

  const titleLen = (seo.metaTitle || '').trim().length;
  const descLen = (seo.metaDescription || '').trim().length;
  const keywordCount = (seo.metaKeywords || '')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean).length;

  const update = <K extends keyof PageSEO>(key: K, val: PageSEO[K]) => {
    onChange({ ...seo, [key]: val });
  };

  return (
    <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-blue-100">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-[#1D63ED] px-3 py-0.5 text-xs font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Comprehensive SEO, Canonical & Social Suite
          </span>
          <h3 className="text-lg font-extrabold text-[#0B2240]">
            Search Engine Optimization & Meta Tags
          </h3>
        </div>

        {/* SERP Preview Device Toggle */}
        <div className="inline-flex items-center rounded-full bg-blue-50/80 p-1 border border-blue-100">
          <button
            type="button"
            onClick={() => setSerpDevice('desktop')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
              serpDevice === 'desktop'
                ? 'bg-white text-[#1D63ED] shadow-xs'
                : 'text-slate-500 hover:text-[#0B2240]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop SERP</span>
          </button>
          <button
            type="button"
            onClick={() => setSerpDevice('mobile')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
              serpDevice === 'mobile'
                ? 'bg-white text-[#1D63ED] shadow-xs'
                : 'text-slate-500 hover:text-[#0B2240]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile SERP</span>
          </button>
        </div>
      </div>

      {/* Live Google SERP Preview Card */}
      <div className="rounded-3xl bg-[#F8FAFF] border border-blue-100/90 p-5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
          Live Google Search Result Preview ({serpDevice})
        </div>
        <div
          className={`rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs ${
            serpDevice === 'mobile' ? 'max-w-sm' : 'max-w-2xl'
          }`}
        >
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 border border-blue-100 text-[#1D63ED] text-xs font-extrabold">
              RV
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-800 leading-tight">
                {cms.navFooter.brandName}
              </div>
              <div className="text-[11px] text-slate-500 truncate">{effectiveCanonical}</div>
            </div>
          </div>
          <div className="text-[18px] font-medium text-[#1a0dab] leading-snug hover:underline truncate">
            {seo.metaTitle || 'Untitled Page — Rank Voyage'}
          </div>
          <p className="mt-1 text-[13px] text-[#4d5156] leading-relaxed line-clamp-2">
            {seo.metaDescription ||
              'Add a compelling 120–160 character meta description to boost organic click-through rate.'}
          </p>
        </div>
      </div>

      {/* Primary SEO Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="field-focus-keyphrase"
            className="block text-xs font-bold text-[#0B2240] mb-1.5"
          >
            Focus Keyphrase (2–6 words)
          </label>
          <input
            id="field-focus-keyphrase"
            type="text"
            value={seo.focusKeyphrase}
            onChange={(e) => update('focusKeyphrase', e.target.value)}
            placeholder="e.g., january 2027 google core update"
            className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="field-meta-keywords"
              className="text-xs font-bold text-[#0B2240]"
            >
              Distinct Meta Keywords (comma-separated)
            </label>
            <span className="text-[11px] font-mono font-semibold text-[#1D63ED]">
              {keywordCount} keyword{keywordCount === 1 ? '' : 's'}
            </span>
          </div>
          <input
            id="field-meta-keywords"
            type="text"
            value={seo.metaKeywords}
            onChange={(e) => update('metaKeywords', e.target.value)}
            placeholder="keyword one, keyword two, keyword three..."
            className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
          />
        </div>
      </div>

      {/* Meta Title with Character Meter */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="field-meta-title" className="text-xs font-bold text-[#0B2240]">
            SEO Meta Title (Optimal: 45–62 chars)
          </label>
          <span
            className={`text-xs font-mono font-bold ${
              titleLen >= 45 && titleLen <= 62
                ? 'text-emerald-600'
                : titleLen >= 35 && titleLen <= 70
                ? 'text-amber-600'
                : 'text-rose-600'
            }`}
          >
            {titleLen} / 60 chars
          </span>
        </div>
        <input
          id="field-meta-title"
          type="text"
          value={seo.metaTitle}
          onChange={(e) => update('metaTitle', e.target.value)}
          className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
        />
        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              titleLen >= 45 && titleLen <= 62
                ? 'bg-emerald-500'
                : titleLen >= 35 && titleLen <= 70
                ? 'bg-amber-400'
                : 'bg-rose-500'
            }`}
            style={{ width: `${Math.min(100, (titleLen / 65) * 100)}%` }}
          />
        </div>
      </div>

      {/* Meta Description with Character Meter */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="field-meta-description" className="text-xs font-bold text-[#0B2240]">
            SEO Meta Description (Optimal: 120–160 chars)
          </label>
          <span
            className={`text-xs font-mono font-bold ${
              descLen >= 120 && descLen <= 160
                ? 'text-emerald-600'
                : descLen >= 90 && descLen <= 175
                ? 'text-amber-600'
                : 'text-rose-600'
            }`}
          >
            {descLen} / 160 chars
          </span>
        </div>
        <textarea
          id="field-meta-description"
          rows={3}
          value={seo.metaDescription}
          onChange={(e) => update('metaDescription', e.target.value)}
          className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
        />
        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              descLen >= 120 && descLen <= 160
                ? 'bg-emerald-500'
                : descLen >= 90 && descLen <= 175
                ? 'bg-amber-400'
                : 'bg-rose-500'
            }`}
            style={{ width: `${Math.min(100, (descLen / 165) * 100)}%` }}
          />
        </div>
      </div>

      {/* Automatic Canonical & Robots */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-blue-50">
        <div>
          <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
            Canonical URL (Automatic unless overridden)
          </label>
          <input
            type="text"
            value={seo.canonicalOverride || ''}
            onChange={(e) => update('canonicalOverride', e.target.value)}
            placeholder={`Auto: ${autoCanonical}`}
            className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-xs font-mono text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
          />
          <p className="mt-1 text-[11px] text-emerald-700 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Active Canonical: {effectiveCanonical}</span>
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="block text-xs font-bold text-[#0B2240] mb-1.5">Robots & Schema Configuration</div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={seo.robotsIndex}
                onChange={(e) => update('robotsIndex', e.target.checked)}
                className="rounded text-[#1D63ED]"
              />
              <span>Allow Search Indexing (index)</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={seo.robotsFollow}
                onChange={(e) => update('robotsFollow', e.target.checked)}
                className="rounded text-[#1D63ED]"
              />
              <span>Follow Links (follow)</span>
            </label>
          </div>
          {!isBlog && (
            <select
              value={seo.schemaType}
              onChange={(e) =>
                update('schemaType', e.target.value as PageSEO['schemaType'])
              }
              className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs font-semibold text-[#0B2240]"
            >
              <option value="MarketingAgency">Schema: MarketingAgency + WebPage</option>
              <option value="WebPage">Schema: Standard WebPage</option>
              <option value="Service">Schema: Service</option>
              <option value="ContactPage">Schema: ContactPage</option>
              <option value="CollectionPage">Schema: CollectionPage</option>
            </select>
          )}
        </div>
      </div>

      {/* Open Graph & Twitter Card Fields */}
      <div className="pt-4 border-t border-blue-50 space-y-4">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500">
          <Globe className="w-3.5 h-3.5 text-[#1D63ED]" />
          <span>Open Graph & Social Sharing Metadata</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#0B2240] mb-1.5">OG Social Title</label>
            <input
              type="text"
              value={seo.ogTitle}
              onChange={(e) => update('ogTitle', e.target.value)}
              className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0B2240] mb-1.5">OG Image Path / URL</label>
            <input
              type="text"
              value={seo.ogImage}
              onChange={(e) => update('ogImage', e.target.value)}
              className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm font-mono text-[#0B2240]"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#0B2240] mb-1.5">OG Social Description</label>
          <input
            type="text"
            value={seo.ogDescription}
            onChange={(e) => update('ogDescription', e.target.value)}
            className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#0B2240] mb-1.5">Twitter Card</label>
            <select
              value={seo.twitterCard}
              onChange={(e) =>
                update('twitterCard', e.target.value as PageSEO['twitterCard'])
              }
              className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
            >
              <option value="summary_large_image">summary_large_image</option>
              <option value="summary">summary</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
