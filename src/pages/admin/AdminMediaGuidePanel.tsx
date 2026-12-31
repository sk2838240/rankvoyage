import React, { useMemo, useState } from 'react';
import { Images, Copy, Check, Search } from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';
import { livePosts } from '../../lib/posts';

/**
 * Media guide (online admin design): an index of every image the site uses,
 * with the shared recreation style prompt so new art stays on-brand.
 */

const SHARED_STYLE_PROMPT =
  'Calm 3D illustration, soft azure and white palette, matte finishes, gentle global illumination, ' +
  'no text, no logos, 16:9 or 3:2 composition, premium editorial tech aesthetic.';

const KNOWN_IMAGES: { path: string; width: number; height: number; aspect: string; usedFor: string }[] = [
  { path: '/images/home-hero.jpg', width: 1536, height: 1024, aspect: '3:2', usedFor: 'Home hero' },
  { path: '/images/blogs-hub.jpg', width: 1536, height: 1024, aspect: '3:2', usedFor: 'Blogs hero' },
  { path: '/images/services-hub.jpg', width: 1536, height: 1024, aspect: '3:2', usedFor: 'Services hero, Digital PR' },
  { path: '/images/contact.jpg', width: 1536, height: 1024, aspect: '3:2', usedFor: 'Contact hero' },
  { path: '/images/hire-us.jpg', width: 1536, height: 1024, aspect: '3:2', usedFor: 'Hire Us hero' },
  { path: '/images/svc-technical.jpg', width: 1536, height: 1024, aspect: '3:2', usedFor: 'Technical SEO detail' },
  { path: '/images/svc-content.jpg', width: 1536, height: 1024, aspect: '3:2', usedFor: 'Content detail' },
  { path: '/images/svc-paid.jpg', width: 1536, height: 1024, aspect: '3:2', usedFor: 'Paid media detail' },
  { path: '/images/svc-analytics.jpg', width: 1536, height: 1024, aspect: '3:2', usedFor: 'CRO & Analytics detail' },
  { path: '/images/blog-core-update.jpg', width: 1600, height: 900, aspect: '16:9', usedFor: 'Core update briefings' },
  { path: '/images/blog-gsc.png', width: 1600, height: 900, aspect: '16:9', usedFor: 'Search Console analysis' },
  { path: '/images/blog-spam.jpg', width: 1600, height: 900, aspect: '16:9', usedFor: 'Spam update analysis' },
  { path: '/images/blog-ai.jpg', width: 1600, height: 900, aspect: '16:9', usedFor: 'AI & Discover analysis' },
  { path: '/images/blog-schema.jpg', width: 1600, height: 900, aspect: '16:9', usedFor: 'Schema & E-E-A-T analysis' },
  { path: '/images/author-elena.svg', width: 400, height: 400, aspect: '1:1', usedFor: 'Author avatar' },
  { path: '/images/author-marcus.svg', width: 400, height: 400, aspect: '1:1', usedFor: 'Author avatar' },
];

export const AdminMediaGuidePanel: React.FC = () => {
  const { cms } = useCMS();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  // Also surface any image referenced by current content that is not in the
  // known index (e.g. uploaded data-URLs or new paths).
  const extraImages = useMemo(() => {
    const known = new Set(KNOWN_IMAGES.map((i) => i.path));
    const used = new Set<string>();
    cms.pages.forEach((p) => {
      if (p.heroImage && !p.heroImage.startsWith('data:')) used.add(p.heroImage);
      p.sections.forEach((s) => {
        if (s.type === 'imageChecklist' && s.image && !s.image.startsWith('data:')) used.add(s.image);
      });
    });
    cms.services.forEach((s) => {
      if (s.heroImage && !s.heroImage.startsWith('data:')) used.add(s.heroImage);
    });
    livePosts(cms.blogs).forEach((b) => {
      if (b.featuredImage && !b.featuredImage.startsWith('data:')) used.add(b.featuredImage);
    });
    cms.authors.forEach((a) => {
      if (a.avatarUrl && !a.avatarUrl.startsWith('data:')) used.add(a.avatarUrl);
    });
    return [...used].filter((p) => !known.has(p));
  }, [cms]);

  const filtered = KNOWN_IMAGES.filter(
    (img) =>
      !query.trim() ||
      img.path.toLowerCase().includes(query.toLowerCase()) ||
      img.usedFor.toLowerCase().includes(query.toLowerCase())
  );

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(SHARED_STYLE_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="space-y-6">
      <div className="rv-admin-card p-6 sm:p-7 space-y-4">
        <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
          <Images className="w-5 h-5 text-[#1D63ED]" />
          Shared Image Style Prompt
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed">
          Use this prompt with any image generator so new art matches the site’s calm, premium
          look. Exact dimensions keep layout shift at zero.
        </p>
        <div className="rv-admin-inset p-4 flex items-start justify-between gap-3">
          <code className="text-xs text-slate-700 leading-relaxed font-mono">{SHARED_STYLE_PROMPT}</code>
          <button
            type="button"
            onClick={copyPrompt}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#1D63ED] text-white px-3.5 py-1.5 text-[11px] font-bold cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      <div className="rv-admin-card p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
            <Images className="w-5 h-5 text-[#1D63ED]" />
            Image Index ({KNOWN_IMAGES.length + extraImages.length})
          </h2>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by path or usage…"
              aria-label="Filter images"
              className="w-full rounded-full border border-blue-200 bg-white pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((img) => (
            <div key={img.path} className="rv-admin-inset p-3.5 space-y-2.5">
              <img
                src={img.path}
                alt={img.usedFor}
                loading="lazy"
                className="w-full h-28 object-cover rounded-xl border border-blue-100"
              />
              <div className="text-xs">
                <div className="font-mono font-bold text-[#0B2240] break-all">{img.path}</div>
                <div className="text-slate-500 mt-1">
                  {img.width}×{img.height}px · {img.aspect} · {img.usedFor}
                </div>
              </div>
            </div>
          ))}
        </div>

        {extraImages.length > 0 && (
          <div className="pt-3 border-t border-blue-100 space-y-2">
            <h3 className="text-sm font-bold text-[#0B2240]">Referenced by content (not in the static index)</h3>
            <ul className="space-y-1.5">
              {extraImages.map((p) => (
                <li key={p} className="text-xs font-mono text-slate-600 rv-admin-inset px-3 py-2 break-all">
                  {p}
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-slate-400">
              Uploads stored as data-URLs live in browser storage; move important images into{' '}
              <code className="font-mono">public/images/</code> before deploying.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};