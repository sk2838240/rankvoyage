import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Link2,
  Gauge,
  Type,
} from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';
import { evaluateBlogSEO } from '../../lib/seoAudit';
import { livePosts } from '../../lib/posts';

type CheckStatus = 'good' | 'warn' | 'bad';

interface HealthCheck {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  status: CheckStatus;
  summary: string;
  details: string[];
}

const statusStyles: Record<CheckStatus, { badge: string; dot: string; label: string }> = {
  good: { badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', label: 'OK' },
  warn: { badge: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500', label: 'Review' },
  bad: { badge: 'bg-rose-50 text-rose-700 border-rose-200', dot: 'bg-rose-500', label: 'Fix' },
};

/**
 * Four automated site-health checks: blog SEO averages, broken internal
 * links, keyword cannibalization, and missing alt text / meta descriptions.
 */
export const AdminSiteHealth: React.FC = () => {
  const { cms } = useCMS();
  const [openId, setOpenId] = useState<string | null>(null);

  const checks = useMemo<HealthCheck[]>(() => {
    const list: HealthCheck[] = [];

    // 1. Blog SEO scores
    {
      const live = livePosts(cms.blogs);
      const audits = live.map((b) => ({ blog: b, audit: evaluateBlogSEO(b) }));
      const avg = audits.length
        ? Math.round(audits.reduce((s, a) => s + a.audit.score, 0) / audits.length)
        : 0;
      const weak = audits.filter((a) => a.audit.score < 80);
      const status: CheckStatus =
        audits.length === 0 ? 'warn' : avg >= 85 && weak.length === 0 ? 'good' : avg >= 70 ? 'warn' : 'bad';
      list.push({
        id: 'seo-scores',
        title: 'Blog SEO scores',
        icon: Gauge,
        status,
        summary: audits.length
          ? `Average ${avg}/100 across ${audits.length} live post${audits.length === 1 ? '' : 's'}${weak.length ? ` · ${weak.length} below 80` : ''}`
          : 'No live blog posts to score yet.',
        details: weak.map((w) => `${w.blog.title} — ${w.audit.score}/100`),
      });
    }

    // 2. Internal links
    {
      const validRoutes = new Set<string>(['/', '/blogs', '/services', '/contact', '/hire-us']);
      cms.services.forEach((s) => validRoutes.add(`/service/${s.slug}`));
      livePosts(cms.blogs).forEach((b) => validRoutes.add(`/blogs/${b.slug}`));
      cms.pages.forEach((p) => validRoutes.add(p.slug));

      const broken: string[] = [];
      const checkPath = (from: string, path: string) => {
        if (!path || path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:')) return;
        const clean = path.split('?')[0].split('#')[0];
        const normalized = clean === '' ? '/' : `/${clean.replace(/^\/+|\/+$/g, '')}`;
        if (!validRoutes.has(normalized)) {
          broken.push(`${from} → ${path}`);
        }
      };

      cms.navFooter.navbarLinks
        .filter((l) => l.visible)
        .forEach((l) => checkPath('Navbar', l.path));
      cms.navFooter.footerColumns.forEach((col) =>
        col.links.forEach((l) => checkPath(`Footer · ${col.heading}`, l.path))
      );
      livePosts(cms.blogs).forEach((b) => {
        // Match links in the raw content: stripHtml() removes the href
        // attributes it needs to find, so richtext posts must be scanned
        // before stripping (markdown posts use ](path) links).
        const links =
          b.contentFormat === 'richtext'
            ? b.content.match(/href=["'](\/[^"']+)["']/g) || []
            : b.content.match(/\]\((\/[^)]+)\)/g) || [];
        links.forEach((m) => {
          const path = m.match(/\((\/[^)]+)\)/)?.[1] || m.match(/["'](\/[^"']+)["']/)?.[1];
          if (path) checkPath(`Blog · ${b.slug}`, path);
        });
      });
      cms.pages.forEach((p) => {
        checkPath(`Page · ${p.internalName}`, p.primaryCtaLink);
        checkPath(`Page · ${p.internalName}`, p.secondaryCtaLink);
      });

      const status: CheckStatus = broken.length === 0 ? 'good' : broken.length <= 2 ? 'warn' : 'bad';
      list.push({
        id: 'internal-links',
        title: 'Internal links',
        icon: Link2,
        status,
        summary: broken.length
          ? `${broken.length} link${broken.length === 1 ? '' : 's'} point to routes that do not exist`
          : 'Every navbar, footer, CTA, and in-article link resolves.',
        details: broken.slice(0, 12),
      });
    }

    // 3. Keyword cannibalization
    {
      const byKeyword = new Map<string, string[]>();
      livePosts(cms.blogs).forEach((b) => {
        const kp = (b.seo.focusKeyphrase || '').trim().toLowerCase();
        if (!kp) return;
        byKeyword.set(kp, [...(byKeyword.get(kp) || []), b.title]);
      });
      const shared = [...byKeyword.entries()].filter(([, titles]) => titles.length > 1);
      const status: CheckStatus = shared.length === 0 ? 'good' : 'warn';
      list.push({
        id: 'cannibalization',
        title: 'Keyword cannibalization',
        icon: Type,
        status,
        summary: shared.length
          ? `${shared.length} focus keyword${shared.length === 1 ? '' : 's'} used by multiple posts`
          : 'No focus keywords are shared between posts.',
        details: shared.map(([kp, titles]) => `“${kp}” — ${titles.join(' · ')}`),
      });
    }

    // 4. Alt text & meta descriptions
    {
      const missing: string[] = [];
      livePosts(cms.blogs).forEach((b) => {
        if (!b.featuredImageAlt || b.featuredImageAlt.trim().length < 15) {
          missing.push(`Blog “${b.title}” is missing descriptive featured-image alt text`);
        }
        if (!b.seo.metaDescription || !b.seo.metaDescription.trim()) {
          missing.push(`Blog “${b.title}” has no meta description`);
        }
      });
      cms.pages.forEach((p) => {
        if (!p.heroImageAlt || !p.heroImageAlt.trim()) {
          missing.push(`Page “${p.internalName}” is missing hero image alt text`);
        }
        if (!p.seo.metaDescription || !p.seo.metaDescription.trim()) {
          missing.push(`Page “${p.internalName}” has no meta description`);
        }
      });
      const status: CheckStatus = missing.length === 0 ? 'good' : missing.length <= 2 ? 'warn' : 'bad';
      list.push({
        id: 'alt-meta',
        title: 'Alt text & meta descriptions',
        icon: AlertTriangle,
        status,
        summary: missing.length
          ? `${missing.length} item${missing.length === 1 ? '' : 's'} missing alt text or meta descriptions`
          : 'All live pages and posts carry alt text and meta descriptions.',
        details: missing.slice(0, 12),
      });
    }

    return list;
  }, [cms]);

  const greenCount = checks.filter((c) => c.status === 'good').length;

  return (
    <div className="rv-admin-card p-6 sm:p-7 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#1D63ED]" />
          Site Health
        </h2>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
            greenCount === checks.length
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-amber-50 text-amber-700 border-amber-200'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {greenCount}/{checks.length} checks green
        </span>
      </div>

      <div className="space-y-2.5">
        {checks.map((check) => {
          const styles = statusStyles[check.status];
          const Icon = check.icon;
          const isOpen = openId === check.id;
          return (
            <div key={check.id} className="rv-admin-inset overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : check.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-[#0B2240]">{check.title}</span>
                    <span className="block text-xs text-slate-500 truncate">{check.summary}</span>
                  </span>
                </span>
                <span className="flex items-center gap-2 shrink-0">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${styles.badge}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                    {styles.label}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>
              {isOpen && check.details.length > 0 && (
                <ul className="px-4 pb-3.5 space-y-1.5 text-xs text-slate-600 border-t border-blue-100/70 pt-2.5">
                  {check.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-300 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              )}
              {isOpen && check.details.length === 0 && (
                <p className="px-4 pb-3.5 text-xs text-emerald-700 font-semibold">Nothing to fix here.</p>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-[11px] text-slate-400">
        Checks run live against your browser-local content.{' '}
        <Link to="/" className="font-semibold text-[#1D63ED] hover:underline">
          View the public site
        </Link>{' '}
        to confirm the fixes.
      </p>
    </div>
  );
};