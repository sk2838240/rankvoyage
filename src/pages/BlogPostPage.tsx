import React, { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  Code2,
  ChevronDown,
  Award,
  BookOpen,
  Sliders,
  Linkedin,
  Twitter,
  Link2,
  FileText,
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useCMS } from '../context/cmsContextObject';
import { SEOHead } from '../components/SEOHead';
import { DemoImageFrame } from '../components/ui/DemoImageFrame';
import { MarkdownRenderer } from '../components/ui/MarkdownRenderer';
import {
  buildCanonicalUrl,
  buildEnrichedBlogPostingSchema,
  countBlogWords,
} from '../lib/seoAudit';
import { isPostLive, livePosts } from '../lib/posts';
import { sanitizeHtmlWithHeadingAnchors, stripHtml } from '../lib/sanitizeHtml';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { cms, showImageSpecs } = useCMS();
  const found = cms.blogs.find((b) => b.slug === slug);
  // Drafts and future-scheduled posts are not visible on the public site.
  const blog = found && isPostLive(found) ? found : undefined;

  const [showSchemaDrawer, setShowSchemaDrawer] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Reading-progress bar across the whole document scroll.
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  const headings = useMemo(() => {
    if (!blog) return [];
    const slugifyLabel = (label: string) =>
      label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    if (blog.contentFormat === 'richtext') {
      const matches = blog.content.match(/<h2[^>]*>([\s\S]*?)<\/h2>/gi) || [];
      return matches.map((m) => {
        const label = stripHtml(m.replace(/<[^>]+>/g, ''));
        return { label, id: slugifyLabel(label) };
      });
    }
    const matches = blog.content.match(/^##\s+.+$/gm) || [];
    return matches.map((m) => {
      const label = m.replace(/^##\s+/, '');
      return { label, id: slugifyLabel(label) };
    });
  }, [blog]);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = blog?.title || 'Rank Voyage';

  // Rich-text bodies get slugified heading ids so the "In This Briefing"
  // table of contents anchors actually resolve (markdown posts get their
  // ids from MarkdownRenderer instead).
  const richContentHtml = useMemo(
    () =>
      blog && blog.contentFormat === 'richtext'
        ? sanitizeHtmlWithHeadingAnchors(blog.content)
        : '',
    [blog]
  );

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable; ignore
    }
  };

  if (!blog) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-5">
        <h1 className="text-3xl font-extrabold text-[#0B2240]">Article Not Found</h1>
        <p className="text-slate-600">
          This blog URL may have moved or been updated. Explore our latest Google Search insights
          below.
        </p>
        <Link
          to="/blogs"
          className="rv-pill-btn inline-flex items-center gap-2 bg-[#1D63ED] text-white px-6 py-3 text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Blogs</span>
        </Link>
      </div>
    );
  }

  const canonicalUrl = buildCanonicalUrl(
    cms.navFooter.contact.canonicalBaseUrl,
    `/blogs/${blog.slug}`,
    blog.seo.canonicalOverride
  );

  const enrichedSchema = buildEnrichedBlogPostingSchema(
    blog,
    cms.navFooter.contact.canonicalBaseUrl,
    cms.navFooter.brandName
  );

  const relatedBlogs = livePosts(cms.blogs)
    .filter((b) => b.id !== blog.id)
    .slice(0, 2);
  const wordCount = countBlogWords(blog);

  return (
    <article className="rv-ambient-bg pb-16">
      <SEOHead seo={blog.seo} blogPost={blog} pageBreadcrumbName={blog.title} />

      {/* Reading progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScale }}
        className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] z-50"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        {/* Top Breadcrumb & Quick Edit in Admin */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
            <Link to="/" className="hover:text-[#1D63ED] font-medium">
              Home
            </Link>
            <span>/</span>
            <Link to="/blogs" className="hover:text-[#1D63ED] font-medium">
              Blogs
            </Link>
            <span>/</span>
            <span className="text-[#0B2240] font-semibold truncate max-w-[220px] sm:max-w-sm">
              {blog.category}
            </span>
          </div>

          <Link
            to={`/admin?tab=blogs&edit=${blog.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-blue-200 px-3.5 py-1.5 text-xs font-semibold text-[#1D63ED] hover:bg-blue-50 shadow-xs transition"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Edit & Run 16-Check SEO Audit in Admin</span>
          </Link>
        </div>

        {/* Article Header Card */}
        <div className="rv-card p-6 sm:p-10 lg:p-12 mb-10">
          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 font-bold text-[#1D63ED]">
                {blog.category}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                Published {blog.publishedAt} · Updated {blog.updatedAt}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                {blog.readTimeMinutes} min read ({wordCount} words)
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0B2240] leading-[1.15] tracking-tight">
              {blog.title}
            </h1>

            {blog.subtitle && (
              <p className="text-base sm:text-xl text-slate-600 leading-relaxed">{blog.subtitle}</p>
            )}

            {/* E-E-A-T Byline & Fact-Check Pill */}
            <div className="pt-4 border-t border-blue-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={blog.author.avatarUrl}
                  alt={blog.author.name}
                  className="h-12 w-12 rounded-2xl object-cover border-2 border-blue-200 shadow-xs"
                />
                <div>
                  <div className="text-sm font-bold text-[#0B2240] flex items-center gap-1.5">
                    <span>By {blog.author.name}</span>
                    <ShieldCheck className="w-4 h-4 text-[#1D63ED]" />
                  </div>
                  <div className="text-xs text-slate-500">{blog.author.role}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {blog.author.reviewedByName && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Fact-Checked by {blog.author.reviewedByName}
                  </span>
                )}
                {blog.author.officialSourceUrl && (
                  <a
                    href={blog.author.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition"
                  >
                    <span>Primary Source: Google Status</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <DemoImageFrame
              src={blog.featuredImage}
              alt={blog.featuredImageAlt}
              specLabel={blog.featuredImageSpec}
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>
        </div>

        {/* Two-Column Content + Sticky Table of Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Editorial Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Key Takeaways Box */}
            {blog.keyTakeaways && blog.keyTakeaways.length > 0 && (
              <div className="rounded-[30px] bg-gradient-to-br from-[#EAF3FF] via-white to-[#F0F9FF] border border-blue-200/80 p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#1D63ED] mb-4">
                  <BookOpen className="w-4 h-4" />
                  <span>Executive Key Takeaways</span>
                </div>
                <ul className="space-y-3">
                  {blog.keyTakeaways.map((kt) => (
                    <li key={kt.id} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0B2240]">
                      <CheckCircle2 className="w-5 h-5 text-[#1D63ED] shrink-0 mt-0.5" />
                      <span className="leading-relaxed font-medium">{kt.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Body Copy (markdown or sanitized rich text) */}
            <div className="rv-card p-6 sm:p-10">
              {blog.contentFormat === 'richtext' ? (
                <div
                  className="rich-content"
                  dangerouslySetInnerHTML={{ __html: richContentHtml }}
                />
              ) : (
                <MarkdownRenderer content={blog.content} />
              )}
            </div>

            {/* Share bar */}
            <div className="rv-card p-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Share this briefing
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-[#1D63ED] hover:bg-[#1D63ED] hover:text-white transition"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white transition"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={copyLink}
                  aria-label="Copy link to clipboard"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white transition cursor-pointer"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
                </button>
                {copied && (
                  <span className="text-xs font-semibold text-emerald-600" role="status">
                    Link copied
                  </span>
                )}
              </div>
            </div>

            {/* Verified Primary Sources & Citations */}
            {blog.citations && blog.citations.length > 0 && (
              <section
                id="sources-citations"
                aria-label="Sources and citations"
                className="rv-card p-6 sm:p-9 space-y-4"
              >
                <h2 className="text-xl font-extrabold text-[#0B2240] flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#1D63ED]" />
                  Verified Primary Sources & Citations
                </h2>
                <ol className="space-y-3">
                  {blog.citations.map((citation, idx) => (
                    <li key={citation.id} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-extrabold text-[#1D63ED]">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">
                        <a
                          href={citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#0B2240] hover:text-[#1D63ED] inline-flex items-center gap-1"
                        >
                          {citation.title || citation.url}
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                        </a>
                        <span className="block text-xs text-slate-500 mt-0.5">
                          {citation.publisher}
                          {citation.accessedDate ? ` · Accessed ${citation.accessedDate}` : ''}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Article FAQs */}
            {blog.faqs && blog.faqs.length > 0 && (
              <div className="rv-card p-6 sm:p-9">
                <h2 className="text-2xl font-extrabold text-[#0B2240] mb-5">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {blog.faqs.map((faq) => {
                    const open = openFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="rounded-2xl border border-blue-100 bg-blue-50/30 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(open ? null : faq.id)}
                          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-bold text-[#0B2240] cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#1D63ED] shrink-0 transition-transform ${
                              open ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {open && (
                          <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* E-E-A-T Author & Editorial Provenance Box */}
            <section
              aria-label="E-E-A-T Author Credentials"
              className="rounded-[32px] bg-white border-2 border-blue-100 p-7 sm:p-9 shadow-[0_20px_50px_-18px_rgba(29,99,237,0.16)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-blue-100">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-extrabold text-[#1D63ED]">
                  <Award className="w-4 h-4" />
                  Verified E-E-A-T Author & Editorial Provenance
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {blog.author.experienceYears}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="shrink-0">
                  <img
                    src={blog.author.avatarUrl}
                    alt={blog.author.name}
                    className="h-24 w-24 rounded-3xl object-cover border-2 border-blue-200 shadow-md"
                  />
                  {showImageSpecs && blog.author.avatarSpec && (
                    <div className="mt-2 max-w-[130px] text-[10px] font-mono text-slate-400 leading-tight">
                      {blog.author.avatarSpec}
                    </div>
                  )}
                </div>

                <div className="space-y-3.5 flex-1">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0B2240]">{blog.author.name}</h3>
                    <p className="text-sm font-semibold text-[#1D63ED]">{blog.author.role}</p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{blog.author.bio}</p>

                  {/* Credentials Chips */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {blog.author.credentials.map((cred, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 rounded-full bg-[#F2F7FF] border border-blue-200/80 px-3 py-1 text-xs font-semibold text-[#0B2240]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1D63ED]" />
                        {cred}
                      </span>
                    ))}
                  </div>

                  {/* Peer Review & Official Citation Links */}
                  <div className="pt-3 mt-2 border-t border-blue-50 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="text-slate-500">
                      <strong className="text-[#0B2240]">Technical Peer Review:</strong>{' '}
                      {blog.author.reviewedByName} ({blog.author.reviewedByRole})
                    </div>
                    <div className="flex items-center gap-3">
                      {blog.author.linkedinUrl && (
                        <a
                          href={blog.author.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#1D63ED] hover:underline"
                        >
                          LinkedIn ↗
                        </a>
                      )}
                      {blog.author.officialSourceUrl && (
                        <a
                          href={blog.author.officialSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#1D63ED] hover:underline"
                        >
                          Google Status Source ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Live Enriched BlogPosting JSON-LD & Meta Inspector */}
            <div className="rounded-3xl bg-[#0B2240] text-blue-100 p-6 shadow-lg">
              <button
                type="button"
                onClick={() => setShowSchemaDrawer((v) => !v)}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Live Page SEO Meta, Automatic Canonical & Enriched BlogPosting JSON-LD
                    </div>
                    <div className="text-xs text-sky-300 font-mono truncate max-w-md">
                      Canonical: {canonicalUrl}
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-sky-300 transition-transform ${
                    showSchemaDrawer ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showSchemaDrawer && (
                <div className="mt-5 pt-5 border-t border-white/10 space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/5 p-3.5 border border-white/10">
                      <div className="text-sky-300 font-bold mb-1">Meta Title</div>
                      <div className="text-white">{blog.seo.metaTitle}</div>
                    </div>
                    <div className="rounded-2xl bg-white/5 p-3.5 border border-white/10">
                      <div className="text-sky-300 font-bold mb-1">Distinct Meta Keywords</div>
                      <div className="text-white">{blog.seo.metaKeywords}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-sky-300 font-bold mb-1.5">
                      Injected &lt;script type="application/ld+json"&gt; (@graph: BlogPosting +
                      Person + BreadcrumbList + FAQPage)
                    </div>
                    <pre className="max-h-72 overflow-auto rounded-2xl bg-[#071529] p-4 font-mono text-[11px] text-sky-200 border border-white/10">
                      {JSON.stringify(enrichedSchema, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sticky Right Sidebar: Table of Contents + Calm Consultation CTA */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {headings.length > 0 && (
              <div className="rv-card p-6">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1D63ED] mb-4">
                  In This Briefing
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="block rounded-xl px-3 py-1.5 text-slate-600 hover:text-[#1D63ED] hover:bg-blue-50/70 font-medium transition"
                      >
                        {h.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-[30px] bg-gradient-to-br from-[#1D63ED] via-[#2276F7] to-[#0EA5E9] p-7 text-white shadow-xl space-y-4">
              <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold">
                Free Senior Domain Check
              </span>
              <h3 className="text-xl font-extrabold leading-snug">
                Want to know how the 2026 & Jan 2027 Google Updates affect your site?
              </h3>
              <p className="text-xs sm:text-sm text-blue-50 leading-relaxed">
                Our Search Architects will record a calm, personalized 5-minute Loom audit of your
                Search Console & schema opportunities.
              </p>
              <Link
                to="/hire-us"
                className="rv-pill-btn block text-center bg-white text-[#0B2240] hover:bg-sky-50 py-3 px-5 text-sm font-extrabold shadow-md"
              >
                Request Custom Roadmap →
              </Link>
            </div>

            {relatedBlogs.length > 0 && (
              <div className="rv-card p-6 space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Continue Reading
                </h3>
                {relatedBlogs.map((rb) => (
                  <Link
                    key={rb.id}
                    to={`/blogs/${rb.slug}`}
                    className="block rounded-2xl p-3 hover:bg-blue-50/60 transition border border-transparent hover:border-blue-100"
                  >
                    <div className="text-[11px] font-bold text-[#1D63ED] mb-1">{rb.category}</div>
                    <div className="text-sm font-bold text-[#0B2240] leading-snug">{rb.title}</div>
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
};
