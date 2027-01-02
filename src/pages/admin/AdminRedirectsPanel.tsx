import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRightLeft, ExternalLink, CheckCircle2 } from 'lucide-react';
import { RedirectRule } from '../../types/cms';
import { useCMS } from '../../context/cmsContextObject';
import { SortableList } from '../../components/ui/SortableList';
import { TwoStepDeleteButton } from '../../components/ui/TwoStepDeleteButton';

interface AdminRedirectsPanelProps {
  onNotify: (msg: string) => void;
}

export const AdminRedirectsPanel: React.FC<AdminRedirectsPanelProps> = ({ onNotify }) => {
  const { cms, updateRedirects } = useCMS();

  const [sourcePath, setSourcePath] = useState('');
  const [targetUrl, setTargetUrl] = useState('/services');
  const [statusCode, setStatusCode] = useState<RedirectRule['statusCode']>('301');
  const [notes, setNotes] = useState('');

  const handleAddRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourcePath.trim()) return;
    const formattedSource = `/${sourcePath.trim().replace(/^\/+|\/+$/g, '')}`;
    const newRule: RedirectRule = {
      id: `red-${Date.now()}`,
      sourcePath: formattedSource,
      targetUrl: statusCode === '410' ? '' : targetUrl.trim() || '/',
      statusCode,
      active: true,
      notes: notes.trim() || 'Custom redirect rule',
      hits: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    updateRedirects([newRule, ...cms.redirects]);
    setSourcePath('');
    setNotes('');
    onNotify(`Added ${statusCode} redirect rule from ${formattedSource}!`);
  };

  const patchRule = (id: string, partial: Partial<RedirectRule>) => {
    updateRedirects(
      cms.redirects.map((r) => (r.id === id ? { ...r, ...partial } : r))
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-[28px] bg-white border border-blue-100 p-6 shadow-xs">
        <div className="flex items-center gap-2.5 mb-1">
          <ArrowRightLeft className="w-5 h-5 text-[#1D63ED]" />
          <h2 className="text-2xl font-extrabold text-[#0B2240]">URL Redirection Manager</h2>
        </div>
        <p className="text-sm text-slate-500">
          Preserve link equity during content consolidations and Core Update cleanups. Supports
          live 301, 302, 307 redirects and 410 Gone responses. Drag rules to prioritize evaluation order.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-3">
          <button
            type="button"
            onClick={() => {
              // Vercel edge redirects support 301/302/307/308; 410 rules stay client-side.
              const edgeRules = cms.redirects
                .filter((r) => r.active && r.statusCode !== '410')
                .map((r) => ({
                  source: r.sourcePath.startsWith('/') ? r.sourcePath : `/${r.sourcePath}`,
                  destination: r.targetUrl,
                  statusCode: Number(r.statusCode),
                }));
              const vercelConfig = {
                installCommand: 'npm install',
                buildCommand: 'npm run build',
                outputDirectory: 'dist',
                redirects: [
                  ...edgeRules,
                  { source: '/services/:slug', destination: '/service/:slug', permanent: true },
                  { source: '/((?!api/.*|_next/.*|assets/.*|images/.*|favicon.svg|robots.txt|sitemap.xml|feed.xml).*)', destination: '/$1', permanent: false },
                ],
                rewrites: [{ source: '/(.*)', destination: '/index.html' }],
                headers: [
                  { source: '/(.*)', headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
                  ]},
                  { source: '/assets/(.*)', headers: [
                    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
                  ]},
                ],
              };
              const blob = new Blob([JSON.stringify(vercelConfig, null, 2)], {
                type: 'application/json',
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'vercel.json';
              document.body.appendChild(a);
              a.click();
              a.remove();
              URL.revokeObjectURL(url);
              onNotify('vercel.json exported — merge it into the repository root before deploying.');
            }}
            className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-5 py-2.5 text-xs font-extrabold shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Download vercel.json</span>
          </button>
          <span className="text-[11px] text-slate-400">
            Exports active 301/302/307 rules + SPA rewrite + security headers. 410 rules are handled client-side.
          </span>
        </div>
      </div>

      {/* Add New Redirect Form */}
      <form
        onSubmit={handleAddRedirect}
        className="rounded-[28px] bg-white border border-blue-100 p-6 shadow-xs space-y-4"
      >
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1D63ED]">
          Create New Redirect Rule
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-4">
            <label className="block text-xs font-bold text-[#0B2240] mb-1">Source Path *</label>
            <input
              type="text"
              required
              value={sourcePath}
              onChange={(e) => setSourcePath(e.target.value)}
              placeholder="/legacy-blog-slug"
              className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2.5 text-xs font-mono text-[#0B2240]"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-[#0B2240] mb-1">HTTP Code</label>
            <select
              value={statusCode}
              onChange={(e) =>
                setStatusCode(e.target.value as RedirectRule['statusCode'])
              }
              className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3 py-2.5 text-xs font-bold text-[#0B2240]"
            >
              <option value="301">301 Permanent</option>
              <option value="302">302 Found</option>
              <option value="307">307 Temporary</option>
              <option value="410">410 Gone</option>
            </select>
          </div>
          <div className="md:col-span-4">
            <label className="block text-xs font-bold text-[#0B2240] mb-1">
              Target Destination {statusCode === '410' && '(N/A for 410)'}
            </label>
            <input
              type="text"
              disabled={statusCode === '410'}
              value={statusCode === '410' ? '' : targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="/services or https://..."
              className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2.5 text-xs font-mono text-[#0B2240] disabled:opacity-50"
            />
          </div>
          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              className="rv-pill-btn w-full inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white py-2.5 px-4 text-xs font-extrabold shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Rule</span>
            </button>
          </div>
        </div>
        <div>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional SEO note (e.g., Consolidated thin 2025 article after Q4 Core Update)"
            className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs text-slate-600"
          />
        </div>
      </form>

      {/* Drag-to-Reorder Redirects List */}
      <SortableList
        items={cms.redirects}
        onReorder={(reordered) => {
          updateRedirects(reordered);
          onNotify('Redirect priority order saved!');
        }}
        emptyMessage="No redirect rules configured yet."
        renderItem={(rule) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
              <div className="lg:col-span-4">
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-0.5">
                  Source URL Path
                </label>
                <input
                  type="text"
                  value={rule.sourcePath}
                  onChange={(e) => patchRule(rule.id, { sourcePath: e.target.value })}
                  className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs font-mono font-bold text-[#0B2240]"
                />
              </div>

              <div className="lg:col-span-2">
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-0.5">
                  Status Code
                </label>
                <select
                  value={rule.statusCode}
                  onChange={(e) =>
                    patchRule(rule.id, {
                      statusCode: e.target.value as RedirectRule['statusCode'],
                    })
                  }
                  className="w-full rounded-xl bg-slate-50 border border-blue-100 px-2.5 py-1.5 text-xs font-bold text-[#1D63ED]"
                >
                  <option value="301">301</option>
                  <option value="302">302</option>
                  <option value="307">307</option>
                  <option value="410">410 Gone</option>
                </select>
              </div>

              <div className="lg:col-span-4">
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-0.5">
                  Target URL
                </label>
                <input
                  type="text"
                  disabled={rule.statusCode === '410'}
                  value={rule.statusCode === '410' ? '(Returns 410 Gone)' : rule.targetUrl}
                  onChange={(e) => patchRule(rule.id, { targetUrl: e.target.value })}
                  className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs font-mono text-slate-700 disabled:opacity-55"
                />
              </div>

              <div className="lg:col-span-2 flex items-center justify-end gap-2 pt-3 lg:pt-0">
                <Link
                  to={rule.sourcePath}
                  target="_blank"
                  title="Test this redirect rule live"
                  className="inline-flex items-center gap-1 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-3 py-1.5 text-xs font-bold transition"
                >
                  <span>Test</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
                <TwoStepDeleteButton
                  compact
                  itemLabel={rule.sourcePath}
                  onConfirmDelete={() => {
                    updateRedirects(cms.redirects.filter((r) => r.id !== rule.id));
                    onNotify(`Deleted redirect ${rule.sourcePath}.`);
                  }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-blue-50 text-xs">
              <input
                type="text"
                value={rule.notes}
                onChange={(e) => patchRule(rule.id, { notes: e.target.value })}
                placeholder="Rule note..."
                className="flex-1 min-w-[200px] bg-transparent text-slate-500 focus:outline-none focus:text-[#0B2240]"
              />
              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] text-slate-500">
                  Hits: <strong className="text-[#0B2240]">{rule.hits}</strong>
                </span>
                <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rule.active}
                    onChange={(e) => patchRule(rule.id, { active: e.target.checked })}
                    className="rounded text-[#1D63ED]"
                  />
                  <span className={rule.active ? 'text-emerald-700 flex items-center gap-1' : 'text-slate-400'}>
                    {rule.active && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {rule.active ? 'Active' : 'Paused'}
                  </span>
                </label>
              </div>
            </div>
          </div>
        )}
      />
    </div>
  );
};
