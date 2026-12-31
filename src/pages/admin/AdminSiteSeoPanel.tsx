import React, { useState } from 'react';
import { Globe, Link2, X, Plus } from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';
import { ImageUploadField } from '../../components/admin/ImageUploadField';

const Toggle: React.FC<{
  label: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}> = ({ label, hint, checked, onChange }) => (
  <label className="rv-admin-inset p-4 flex items-start justify-between gap-3 cursor-pointer">
    <span>
      <span className="block text-sm font-bold text-[#0B2240]">{label}</span>
      <span className="block text-xs text-slate-500 mt-0.5">{hint}</span>
    </span>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition cursor-pointer ${
        checked ? 'bg-[#1D63ED]' : 'bg-slate-300'
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
          checked ? 'left-6' : 'left-1'
        }`}
      />
    </button>
  </label>
);

/**
 * Site-wide SEO defaults (ported from the old admin's Site SEO tab):
 * title suffix, canonicalization behaviour, default OG image, global
 * description/keywords, and the schema price range.
 */
export const AdminSiteSeoPanel: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const { cms, updateSiteSeo } = useCMS();
  const siteSeo = cms.siteSeo;
  const [keywordInput, setKeywordInput] = useState('');

  const addKeyword = () => {
    const kw = keywordInput.trim();
    if (!kw || siteSeo.globalKeywords.includes(kw)) return;
    updateSiteSeo({ ...siteSeo, globalKeywords: [...siteSeo.globalKeywords, kw] });
    setKeywordInput('');
  };

  return (
    <div className="space-y-6">
      <div className="rv-admin-card p-6 sm:p-7 space-y-5">
        <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
          <Globe className="w-5 h-5 text-[#1D63ED]" />
          Site-Wide SEO Defaults
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block text-xs font-bold text-[#0B2240]">
            Site name
            <input
              value={siteSeo.siteName}
              onChange={(e) => updateSiteSeo({ ...siteSeo, siteName: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
            />
          </label>
          <label className="block text-xs font-bold text-[#0B2240]">
            Title suffix (appended to every meta title)
            <input
              value={siteSeo.titleSuffix}
              onChange={(e) => updateSiteSeo({ ...siteSeo, titleSuffix: e.target.value })}
              placeholder="e.g. | Rank Voyage"
              className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
            />
          </label>
        </div>

        <label className="block text-xs font-bold text-[#0B2240]">
          Canonical base origin (empty = use the canonical site URL from Nav &amp; Footer → Contact)
          <input
            value={siteSeo.canonicalBaseOrigin}
            onChange={(e) => updateSiteSeo({ ...siteSeo, canonicalBaseOrigin: e.target.value })}
            placeholder="https://www.rankvoyage.com"
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
        </label>

        <div className="space-y-2.5">
          <span className="block text-xs font-bold text-[#0B2240] inline-flex items-center gap-1.5">
            <Link2 className="w-3.5 h-3.5 text-[#1D63ED]" />
            Canonicalization options
          </span>
          <Toggle
            label="Strip query parameters"
            hint="Canonical URLs drop ?utm_* and other tracking parameters."
            checked={siteSeo.autoStripQueryParams}
            onChange={(v) => updateSiteSeo({ ...siteSeo, autoStripQueryParams: v })}
          />
          <Toggle
            label="Strip trailing slash"
            hint="/services/ and /services resolve to the same canonical /services."
            checked={siteSeo.autoStripTrailingSlash}
            onChange={(v) => updateSiteSeo({ ...siteSeo, autoStripTrailingSlash: v })}
          />
          <Toggle
            label="Force lowercase canonical"
            hint="Uppercase URL paths are normalized to lowercase."
            checked={siteSeo.forceLowercaseCanonical}
            onChange={(v) => updateSiteSeo({ ...siteSeo, forceLowercaseCanonical: v })}
          />
        </div>
      </div>

      <div className="rv-admin-card p-6 sm:p-7 space-y-5">
        <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
          <Globe className="w-5 h-5 text-[#1D63ED]" />
          Fallbacks & Schema
        </h2>

        <ImageUploadField
          label="Default OG image (used when a page/post has none)"
          value={siteSeo.defaultOgImage}
          onChange={(v) => updateSiteSeo({ ...siteSeo, defaultOgImage: v })}
        />

        <label className="block text-xs font-bold text-[#0B2240]">
          Global description (fallback meta description)
          <textarea
            rows={2}
            value={siteSeo.globalDescription}
            onChange={(e) => updateSiteSeo({ ...siteSeo, globalDescription: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
        </label>

        <div className="space-y-2">
          <span className="block text-xs font-bold text-[#0B2240]">
            Global keywords (site-wide fallback when a page defines none)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {siteSeo.globalKeywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center gap-1 rounded-full bg-white border border-blue-200 px-2.5 py-1 text-[11px] font-semibold text-[#0B2240]"
              >
                {kw}
                <button
                  type="button"
                  onClick={() =>
                    updateSiteSeo({
                      ...siteSeo,
                      globalKeywords: siteSeo.globalKeywords.filter((k) => k !== kw),
                    })
                  }
                  aria-label={`Remove ${kw}`}
                  className="text-rose-500 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addKeyword();
                }
              }}
              placeholder="e.g. digital marketing agency"
              className="flex-1 rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
            />
            <button
              type="button"
              onClick={addKeyword}
              className="inline-flex items-center gap-1 rounded-full bg-blue-50 text-[#1D63ED] px-3.5 py-1.5 text-[11px] font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
        </div>

        <label className="block text-xs font-bold text-[#0B2240]">
          Schema price range (MarketingAgency schema priceRange)
          <input
            value={siteSeo.schemaPriceRange}
            onChange={(e) => updateSiteSeo({ ...siteSeo, schemaPriceRange: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
        </label>

        <button
          type="button"
          onClick={() => onNotify('Site SEO defaults saved to this browser — export published.json to publish.')}
          className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-5 py-2.5 text-xs font-bold cursor-pointer"
        >
          <span>Done — changes autosave locally</span>
        </button>
      </div>
    </div>
  );
};