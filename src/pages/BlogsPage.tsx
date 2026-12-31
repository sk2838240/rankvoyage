import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useCMS } from '../context/cmsContextObject';
import { SEOHead } from '../components/SEOHead';
import { DemoImageFrame } from '../components/ui/DemoImageFrame';
import { GOOGLE_RANKING_HISTORY, GOOGLE_STATUS_HISTORY_URL } from '../data/googleRankingHistory';
import { livePosts } from '../lib/posts';

export const BlogsPage: React.FC = () => {
  const { cms } = useCMS();
  const page = cms.pages.find((p) => p.slug === '/blogs') || cms.pages[1];

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Admin-managed categories first, plus any legacy category still used by a
  // live post so no published content is unreachable.
  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    cms.categories.forEach((c) => set.add(c.name));
    livePosts(cms.blogs).forEach((b) => set.add(b.category));
    return Array.from(set);
  }, [cms.categories, cms.blogs]);

  const filteredBlogs = useMemo(() => {
    return livePosts(cms.blogs).filter((b) => {
      const matchesCat = selectedCategory === 'All' || b.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.seo.metaKeywords.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [cms.blogs, selectedCategory, query]);

  const spotlight = filteredBlogs[0];
  const restBlogs = filteredBlogs.slice(1);

  return (
    <div className="rv-ambient-bg pb-12">
      <SEOHead seo={page.seo} pageBreadcrumbName="Blogs" />

      {/* Hero Header */}
      <section className="pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[36px] bg-white/90 backdrop-blur-xl border border-blue-100 p-8 sm:p-12 shadow-[0_24px_60px_-18px_rgba(29,99,237,0.12)]">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs font-bold text-[#1D63ED]">
                <Sparkles className="w-3.5 h-3.5" />
                {page.heroBadge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2240] tracking-tight leading-tight">
                {page.heroTitle}{' '}
                <span className="bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] bg-clip-text text-transparent">
                  {page.heroHighlight}
                </span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {page.heroSubtitle}
              </p>
            </div>

            {/* Search & Category Pills */}
            <div className="mt-8 pt-6 border-t border-blue-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#1D63ED] text-white shadow-md'
                        : 'bg-blue-50/70 text-slate-600 hover:bg-blue-100/70'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Google updates, E-E-A-T..."
                  className="w-full rounded-full bg-blue-50/50 border border-blue-200/80 pl-10 pr-4 py-2.5 text-sm text-[#0B2240] placeholder:text-slate-400 focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight Featured Post */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {spotlight ? (
          <Link
            to={`/blogs/${spotlight.slug}`}
            className="rv-card rv-card-hover grid grid-cols-1 lg:grid-cols-12 gap-8 p-5 sm:p-8 items-center group"
          >
            <div className="lg:col-span-6">
              <DemoImageFrame
                src={spotlight.featuredImage}
                alt={spotlight.featuredImageAlt}
                specLabel={spotlight.featuredImageSpec}
                aspectClass="aspect-[16/9]"
                priority
              />
            </div>
            <div className="lg:col-span-6 space-y-4 pr-2">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="rounded-full bg-[#1D63ED] text-white px-3.5 py-1 font-bold">
                  Featured Briefing
                </span>
                <span className="rounded-full bg-blue-50 text-[#1D63ED] px-3 py-1 font-semibold">
                  {spotlight.category}
                </span>
                <span className="text-slate-500 inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {spotlight.readTimeMinutes} min read
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2240] group-hover:text-[#1D63ED] transition leading-snug">
                {spotlight.title}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {spotlight.excerpt}
              </p>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-blue-50">
                <div className="flex items-center gap-3">
                  <img
                    src={spotlight.author.avatarUrl}
                    alt={spotlight.author.name}
                    className="h-10 w-10 rounded-full object-cover border border-blue-200"
                  />
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#0B2240] flex items-center gap-1.5">
                      <span>{spotlight.author.name}</span>
                      <ShieldCheck className="w-4 h-4 text-[#1D63ED]" />
                    </div>
                    <div className="text-xs text-slate-500">
                      Updated {spotlight.updatedAt} · E-E-A-T Verified
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 group-hover:bg-[#1D63ED] text-[#1D63ED] group-hover:text-white px-4 py-2 text-xs font-bold transition">
                  <span>Read Full Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ) : (
          <div className="rv-card p-12 text-center text-slate-500">
            No blog articles match your current filter. Try clearing your search query!
          </div>
        )}

        {/* Remaining Blog Cards Grid */}
        {restBlogs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {restBlogs.map((blog) => (
              <Link
                key={blog.id}
                to={`/blogs/${blog.slug}`}
                className="rv-card rv-card-hover overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="p-4 pb-0">
                    <DemoImageFrame
                      src={blog.featuredImage}
                      alt={blog.featuredImageAlt}
                      specLabel={blog.featuredImageSpec}
                      aspectClass="aspect-[16/9]"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="rounded-full bg-blue-50 text-[#1D63ED] font-bold px-3 py-1">
                        {blog.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {blog.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {blog.readTimeMinutes} min read
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0B2240] group-hover:text-[#1D63ED] transition leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-blue-50 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={blog.author.avatarUrl}
                      alt={blog.author.name}
                      className="h-9 w-9 rounded-full object-cover border border-blue-200"
                    />
                    <div>
                      <div className="text-xs font-bold text-[#0B2240]">{blog.author.name}</div>
                      <div className="text-[11px] text-slate-500">
                        Reviewed by {blog.author.reviewedByName}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#1D63ED] group-hover:translate-x-1 transition">
                    Read Article →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Complete Official Google Search Status Dashboard Reference Table */}
        <div className="rv-card p-7 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2240]">
                2026–2027 Google Search Ranking Incident Reference Log
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Primary source reference used across Rank Voyage editorial analyses.
              </p>
            </div>
            <a
              href={GOOGLE_STATUS_HISTORY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-4 py-2 text-xs font-bold transition self-start"
            >
              <span>status.search.google.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-blue-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Update Incident</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Start → Completion</th>
                  <th className="py-3 px-4">Duration</th>
                  <th className="py-3 pl-4 text-right">Official Log</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-50">
                {GOOGLE_RANKING_HISTORY.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/40 transition">
                    <td className="py-3.5 pr-4 font-bold text-[#0B2240]">{item.name}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.type === 'Core Update'
                            ? 'bg-blue-50 text-[#1D63ED]'
                            : item.type === 'Spam Update'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-sky-50 text-sky-700'
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 font-mono text-xs">
                      {item.startDate} → {item.endDate}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 text-xs">{item.durationLabel}</td>
                    <td className="py-3.5 pl-4 text-right">
                      <a
                        href={item.incidentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D63ED] hover:underline"
                      >
                        <span>Incident</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
