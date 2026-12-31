import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Edit3,
  ArrowLeft,
  Save,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  Wrench,
  Code2,
  Award,
} from 'lucide-react';
import { BlogPost } from '../../types/cms';
import { useCMS } from '../../context/cmsContextObject';
import {
  evaluateBlogSEO,
  buildEnrichedBlogPostingSchema,
  countBlogWords,
} from '../../lib/seoAudit';
import { GOOGLE_STATUS_HISTORY_URL } from '../../data/googleRankingHistory';
import { SortableList } from '../../components/ui/SortableList';
import { TwoStepDeleteButton } from '../../components/ui/TwoStepDeleteButton';
import { SEOFieldsEditor } from './components/SEOFieldsEditor';
import { RichTextEditor } from '../../components/admin/RichTextEditor';
import { ImageUploadField } from '../../components/admin/ImageUploadField';

interface AdminBlogsManagerProps {
  initialEditId?: string | null;
  createTrigger?: string | null;
  onNotify: (msg: string) => void;
}

export const AdminBlogsManager: React.FC<AdminBlogsManagerProps> = ({
  initialEditId,
  createTrigger,
  onNotify,
}) => {
  const { cms, updateBlog, addBlog, deleteBlog, reorderBlogs } = useCMS();
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(() => {
    if (initialEditId) {
      return cms.blogs.find((b) => b.id === initialEditId) || null;
    }
    return null;
  });
  const [showSchemaPreview, setShowSchemaPreview] = useState(false);
  const [auditFilter, setAuditFilter] = useState<'all' | 'fixes' | 'passed'>('all');

  // Adjust the editing draft when the URL's edit/create params change. This is
  // a render-time sync (React's "adjusting state when props change" pattern),
  // so it avoids a setState-in-effect and — unlike keying on cms.blogs — never
  // clobbers an unsaved draft when the blog list changes underneath.
  const editKey = `${initialEditId || ''}|${createTrigger || ''}`;
  const [prevEditKey, setPrevEditKey] = useState(editKey);
  if (editKey !== prevEditKey) {
    setPrevEditKey(editKey);
    if (initialEditId) {
      const found = cms.blogs.find((b) => b.id === initialEditId);
      if (found) setEditingBlog(found);
    } else if (!createTrigger) {
      setEditingBlog(null);
    }
  }

  const liveAudit = useMemo(
    () => (editingBlog ? evaluateBlogSEO(editingBlog) : null),
    [editingBlog]
  );

  const jumpToField = (fieldId: string) => {
    const el = document.getElementById(fieldId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if ('focus' in el && typeof (el as HTMLElement).focus === 'function') {
        (el as HTMLElement).focus();
      }
    }
  };

  const handleCreateBlog = () => {
    const stamp = Date.now().toString().slice(-4);
    const templateAuthor = cms.authors[0] || cms.blogs[0]?.author || {
      id: 'author-elena',
      name: 'Elena Vance, M.S.',
      role: 'Principal Search Architect at Rank Voyage',
      experienceYears: '13+ Years in Technical SEO',
      credentials: ['13+ Yrs Core Update Recovery', 'Schema.org Specialist'],
      bio: 'Elena Vance leads algorithmic resilience and technical search architecture at Rank Voyage, helping brands compound organic search traffic.',
      avatarUrl: '/images/author-elena.svg',
      avatarSpec: '400×400px (1:1 Square) · Studio Portrait',
      linkedinUrl: 'https://www.linkedin.com',
      twitterUrl: 'https://x.com',
      searchCentralUrl: GOOGLE_STATUS_HISTORY_URL,
      reviewedByName: 'Marcus Sterling',
      reviewedByRole: 'Head of Content E-E-A-T, Rank Voyage',
      officialSourceUrl: GOOGLE_STATUS_HISTORY_URL,
      officialSourceLabel: 'Google Search Status Dashboard — Ranking History',
    };

    const newPost: BlogPost = {
      id: `blog-${Date.now()}`,
      slug: `google-search-strategy-briefing-${stamp}`,
      title: `New Google Search Strategy Briefing #${stamp}`,
      subtitle: 'Use the 16-check SEO Audit & "Fix These First" panel on the right to optimize this post to 100/100.',
      category: 'Google Core Updates',
      publishedAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
      readTimeMinutes: 6,
      featuredImage: '/images/blog-core-update.jpg',
      featuredImageAlt: 'Google search strategy briefing analytics dashboard',
      featuredImageSpec: '1200×675px (16:9 Widescreen) · Clean Blue Analytics Photo',
      excerpt:
        'Draft SEO briefing ready for optimization. Follow the 16-point audit checklist to hit 100/100 before publishing.',
      content: `Start writing your **google search strategy** insight here, referencing official [Google Search Status Dashboard](${GOOGLE_STATUS_HISTORY_URL}) updates and linking internally to [Rank Voyage SEO Services](/services) and [Hire Us](/hire-us).\n\n## Key Google Search Strategy Shifts\n\nExpand this draft past 650 words with structured H2 and H3 subheadings to pass all 16 checks.`,
      keyTakeaways: [
        {
          id: `kt-new-${Date.now()}`,
          text: 'Ground every SEO recommendation in official Google Search Status history.',
        },
      ],
      faqs: [
        {
          id: `faq-new-1-${Date.now()}`,
          question: 'How do we verify ranking update rollout completion?',
          answer: 'Check the official Google Search Status Dashboard Ranking history log.',
        },
        {
          id: `faq-new-2-${Date.now()}`,
          question: 'Why include E-E-A-T author credentials?',
          answer: 'Machine-readable authorship and peer review strengthen trust and enriched BlogPosting schema.',
        },
      ],
      author: { ...templateAuthor },
      seo: {
        focusKeyphrase: 'google search strategy',
        metaTitle: `Google Search Strategy Guide ${stamp} | Rank Voyage`,
        metaDescription:
          'Explore our actionable Google search strategy guide grounded in official Search Status Dashboard updates and senior E-E-A-T methodology.',
        metaKeywords:
          'google search strategy, core update seo, technical seo guide, eeat blog optimization',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: `Google Search Strategy Briefing #${stamp}`,
        ogDescription: 'Actionable SEO analysis from Rank Voyage.',
        ogImage: '/images/blog-core-update.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'WebPage',
      },
      featured: false,
      status: 'draft',
      contentFormat: 'markdown',
      citations: [],
    };

    addBlog(newPost);
    setEditingBlog(newPost);
    onNotify('Created new blog draft! Check "Fix These First" in the 16-Check SEO Audit panel.');
  };

  const handledCreateRef = useRef<string | null>(null);
  useEffect(() => {
    if (createTrigger && handledCreateRef.current !== createTrigger) {
      handledCreateRef.current = createTrigger;
      handleCreateBlog();
    }
  });

  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;
    const cleanSlug = editingBlog.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const words = countBlogWords(editingBlog);
    const readTimeMinutes = Math.max(3, Math.round(words / 190));
    const saved: BlogPost = {
      ...editingBlog,
      slug: cleanSlug || `post-${Date.now()}`,
      readTimeMinutes,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    updateBlog(saved);
    setEditingBlog(saved);
    onNotify(`Saved blog "${saved.title}" (SEO Score: ${evaluateBlogSEO(saved).score}/100)!`);
  };

  // ============================================================================
  // PER-BLOG EDIT SCREEN + 16-CHECK SEO AUDIT WITH SCORE & "FIX THESE FIRST"
  // ============================================================================
  if (editingBlog && liveAudit) {
    const ringCircumference = 2 * Math.PI * 38;
    const ringOffset = ringCircumference - (liveAudit.score / 100) * ringCircumference;
    const scoreColor =
      liveAudit.score >= 88
        ? '#10b981'
        : liveAudit.score >= 70
        ? '#f59e0b'
        : '#ef4444';

    const schemaJson = buildEnrichedBlogPostingSchema(
      editingBlog,
      cms.navFooter.contact.canonicalBaseUrl,
      cms.navFooter.brandName
    );

    return (
      <form onSubmit={handleSaveBlog} className="space-y-6">
        {/* Sticky Top Bar */}
        <div className="sticky top-20 z-20 flex flex-wrap items-center justify-between gap-3 rounded-[26px] bg-white/95 backdrop-blur-xl border border-blue-200 px-5 py-3.5 shadow-lg">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setEditingBlog(null)}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-3.5 py-2 text-xs font-bold cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Blogs</span>
            </button>
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-[#0B2240] truncate">
                {editingBlog.title}
              </div>
              <div className="text-xs text-slate-500 font-mono truncate">
                /blogs/{editingBlog.slug} · {countBlogWords(editingBlog)} words
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                liveAudit.score >= 88
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : liveAudit.score >= 70
                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}
            >
              SEO Score: {liveAudit.score}/100 ({liveAudit.passedCount}/16)
            </span>
            <Link
              to={`/blogs/${editingBlog.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white hover:bg-blue-50 px-4 py-2 text-xs font-bold text-[#0B2240]"
            >
              <span>View Post</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#1D63ED]" />
            </Link>
            <button
              type="submit"
              className="rv-pill-btn inline-flex items-center gap-1.5 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-5 py-2.5 text-xs font-extrabold shadow-md cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Blog</span>
            </button>
          </div>
        </div>

        {/* Two-Column Split: Left = Full Content, E-E-A-T & SEO Fields; Right = Sticky 16-Check SEO Audit */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
          {/* LEFT 7 COLUMNS: Blog Editor, Takeaways, FAQs, E-E-A-T Author Box, Comprehensive SEO */}
          <div className="xl:col-span-7 space-y-6">
            {/* 1. Core Article Content */}
            <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-5">
              <h3 className="text-lg font-extrabold text-[#0B2240] pb-3 border-b border-blue-100">
                Blog Headline, Slug & Editorial Body
              </h3>

              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                  Article H1 Title *
                </label>
                <input
                  type="text"
                  required
                  value={editingBlog.title}
                  onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm font-bold text-[#0B2240]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="field-blog-slug"
                    className="block text-xs font-bold text-[#0B2240] mb-1.5"
                  >
                    URL Slug (lowercase, hyphenated)
                  </label>
                  <input
                    id="field-blog-slug"
                    type="text"
                    required
                    value={editingBlog.slug}
                    onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value })}
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-xs font-mono text-[#0B2240]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1.5">Category</label>
                  <select
                    value={editingBlog.category}
                    onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
                  >
                    {cms.categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                    {/* Keep a legacy value visible if it is not in the managed list */}
                    {!cms.categories.some((c) => c.name === editingBlog.category) && (
                      <option value={editingBlog.category}>{editingBlog.category} (unmanaged)</option>
                    )}
                  </select>
                </div>
              </div>

              {/* Publishing status, dates & featured flag */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1.5">Status</label>
                  <select
                    value={editingBlog.status}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, status: e.target.value as 'published' | 'draft' })
                    }
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
                  >
                    <option value="published">Published (live)</option>
                    <option value="draft">Draft (hidden)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                    Scheduled date <span className="font-normal text-slate-400">(future = hidden)</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={editingBlog.scheduledDate || ''}
                      onChange={(e) =>
                        setEditingBlog({ ...editingBlog, scheduledDate: e.target.value || undefined })
                      }
                      className="flex-1 rounded-2xl bg-blue-50/40 border border-blue-100 px-3 py-2.5 text-sm text-[#0B2240]"
                    />
                    {editingBlog.scheduledDate && (
                      <button
                        type="button"
                        onClick={() => setEditingBlog({ ...editingBlog, scheduledDate: undefined })}
                        className="rounded-2xl bg-slate-100 text-slate-500 px-3 text-xs font-bold cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1.5">Published at</label>
                  <input
                    type="text"
                    value={editingBlog.publishedAt}
                    onChange={(e) => setEditingBlog({ ...editingBlog, publishedAt: e.target.value })}
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm font-mono text-[#0B2240]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1.5">Last updated</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editingBlog.updatedAt}
                      onChange={(e) => setEditingBlog({ ...editingBlog, updatedAt: e.target.value })}
                      className="flex-1 rounded-2xl bg-blue-50/40 border border-blue-100 px-3 py-2.5 text-sm font-mono text-[#0B2240]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingBlog({
                          ...editingBlog,
                          updatedAt: new Date().toISOString().slice(0, 10),
                        })
                      }
                      className="rounded-2xl bg-blue-50 text-[#1D63ED] px-3 text-xs font-bold cursor-pointer"
                    >
                      Today
                    </button>
                  </div>
                </div>
                <div className="sm:col-span-2 lg:col-span-4 flex items-center justify-between gap-3 rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3">
                  <div>
                    <div className="text-sm font-bold text-[#0B2240]">Featured on blogs page</div>
                    <div className="text-[11px] text-slate-500">
                      Featured posts lead the blog index and home page sections.
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={editingBlog.featured}
                    onClick={() => setEditingBlog({ ...editingBlog, featured: !editingBlog.featured })}
                    className={`relative h-7 w-12 shrink-0 rounded-full transition cursor-pointer ${
                      editingBlog.featured ? 'bg-[#1D63ED]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                        editingBlog.featured ? 'left-6' : 'left-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                  Subtitle / Standfirst
                </label>
                <input
                  type="text"
                  value={editingBlog.subtitle}
                  onChange={(e) => setEditingBlog({ ...editingBlog, subtitle: e.target.value })}
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                  Card Excerpt Summary
                </label>
                <textarea
                  rows={2}
                  value={editingBlog.excerpt}
                  onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
                />
              </div>

              {/* Featured Image & Alt Text */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-blue-50">
                <div>
                  <ImageUploadField
                    label="Featured Image"
                    value={editingBlog.featuredImage}
                    onChange={(v) => setEditingBlog({ ...editingBlog, featuredImage: v })}
                    hint="Path/URL or upload (downscaled to ≤1400px)."
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-featured-alt"
                    className="block text-xs font-bold text-[#0B2240] mb-1"
                  >
                    Image Alt Text (Include Keyphrase)
                  </label>
                  <input
                    id="field-featured-alt"
                    type="text"
                    value={editingBlog.featuredImageAlt}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, featuredImageAlt: e.target.value })
                    }
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1">
                    Demo Recreation Size Spec
                  </label>
                  <input
                    type="text"
                    value={editingBlog.featuredImageSpec}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, featuredImageSpec: e.target.value })
                    }
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs font-mono"
                  />
                </div>
              </div>

              {/* Markdown Content Body + Quick Insert Helpers */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="field-blog-content"
                    className="text-xs font-bold text-[#0B2240]"
                  >
                    Article Body (Supports ## H2, ### H3, **bold**, - lists, [links](/services))
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setEditingBlog({
                          ...editingBlog,
                          content: `${editingBlog.content}\n\n## ${
                            editingBlog.seo.focusKeyphrase
                              ? `Why ${editingBlog.seo.focusKeyphrase} Matters in 2027`
                              : 'New Strategic Section'
                          }\n\nAdd practitioner insights here.`,
                        })
                      }
                      className="rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-2.5 py-1 text-[11px] font-bold cursor-pointer"
                    >
                      + H2 with Keyphrase
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingBlog({
                          ...editingBlog,
                          content: `${editingBlog.content} Explore our [Technical SEO Services](/services) or [Hire Rank Voyage](/hire-us).`,
                        })
                      }
                      className="rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-2.5 py-1 text-[11px] font-bold cursor-pointer"
                    >
                      + Internal Links
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingBlog({
                          ...editingBlog,
                          content: `${editingBlog.content} Verified via [Google Search Status Dashboard](${GOOGLE_STATUS_HISTORY_URL}).`,
                        })
                      }
                      className="rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 px-2.5 py-1 text-[11px] font-bold cursor-pointer"
                    >
                      + Google Status Citation
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                  <span className="text-xs font-bold text-[#0B2240]">Editor format</span>
                  <div className="inline-flex rounded-full bg-blue-50/60 border border-blue-100 p-0.5">
                    <button
                      type="button"
                      onClick={() => setEditingBlog({ ...editingBlog, contentFormat: 'markdown' })}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                        editingBlog.contentFormat === 'markdown'
                          ? 'bg-[#1D63ED] text-white shadow-sm'
                          : 'text-slate-500 hover:text-[#1D63ED]'
                      }`}
                    >
                      Markdown
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingBlog({ ...editingBlog, contentFormat: 'richtext' })}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                        editingBlog.contentFormat === 'richtext'
                          ? 'bg-[#1D63ED] text-white shadow-sm'
                          : 'text-slate-500 hover:text-[#1D63ED]'
                      }`}
                    >
                      Rich text
                    </button>
                  </div>
                </div>
                {editingBlog.contentFormat === 'richtext' ? (
                  <RichTextEditor
                    value={editingBlog.content}
                    onChange={(html) => setEditingBlog({ ...editingBlog, content: html })}
                    placeholder="Write your briefing…"
                    minHeightClass="min-h-72"
                  />
                ) : (
                  <textarea
                    id="field-blog-content"
                    rows={16}
                    value={editingBlog.content}
                    onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                    className="w-full rounded-3xl bg-blue-50/30 border border-blue-100 p-4 text-sm font-mono leading-relaxed text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white"
                  />
                )}
              </div>
            </div>

            {/* 2. Drag-to-Reorder Key Takeaways & Blog FAQs */}
            <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-extrabold text-[#0B2240]">
                    Executive Key Takeaways (Drag to Reorder)
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingBlog({
                        ...editingBlog,
                        keyTakeaways: [
                          ...editingBlog.keyTakeaways,
                          { id: `kt-${Date.now()}`, text: 'New actionable takeaway.' },
                        ],
                      })
                    }
                    className="rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                  >
                    + Add Takeaway
                  </button>
                </div>
                <SortableList
                  items={editingBlog.keyTakeaways}
                  onReorder={(keyTakeaways) => setEditingBlog({ ...editingBlog, keyTakeaways })}
                  renderItem={(kt) => (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={kt.text}
                        onChange={(e) =>
                          setEditingBlog({
                            ...editingBlog,
                            keyTakeaways: editingBlog.keyTakeaways.map((item) =>
                              item.id === kt.id ? { ...item, text: e.target.value } : item
                            ),
                          })
                        }
                        className="flex-1 rounded-xl bg-slate-50 border border-blue-100 px-3 py-2 text-xs text-[#0B2240]"
                      />
                      <TwoStepDeleteButton
                        compact
                        itemLabel="takeaway"
                        onConfirmDelete={() =>
                          setEditingBlog({
                            ...editingBlog,
                            keyTakeaways: editingBlog.keyTakeaways.filter(
                              (item) => item.id !== kt.id
                            ),
                          })
                        }
                      />
                    </div>
                  )}
                />
              </div>

              <div className="pt-4 border-t border-blue-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-extrabold text-[#0B2240]">
                    Blog FAQ Schema Items (Drag to Reorder)
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingBlog({
                        ...editingBlog,
                        faqs: [
                          ...editingBlog.faqs,
                          {
                            id: `bfaq-${Date.now()}`,
                            question: 'New article FAQ question?',
                            answer: 'Clear, concise practitioner answer.',
                          },
                        ],
                      })
                    }
                    className="rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                  >
                    + Add FAQ
                  </button>
                </div>
                <SortableList
                  items={editingBlog.faqs}
                  onReorder={(faqs) => setEditingBlog({ ...editingBlog, faqs })}
                  renderItem={(f) => (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={f.question}
                          onChange={(e) =>
                            setEditingBlog({
                              ...editingBlog,
                              faqs: editingBlog.faqs.map((item) =>
                                item.id === f.id ? { ...item, question: e.target.value } : item
                              ),
                            })
                          }
                          className="flex-1 rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs font-bold text-[#0B2240]"
                        />
                        <TwoStepDeleteButton
                          compact
                          itemLabel="FAQ"
                          onConfirmDelete={() =>
                            setEditingBlog({
                              ...editingBlog,
                              faqs: editingBlog.faqs.filter((item) => item.id !== f.id),
                            })
                          }
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={f.answer}
                        onChange={(e) =>
                          setEditingBlog({
                            ...editingBlog,
                            faqs: editingBlog.faqs.map((item) =>
                              item.id === f.id ? { ...item, answer: e.target.value } : item
                            ),
                          })
                        }
                        className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
                      />
                    </div>
                  )}
                />
              </div>
            </div>

            {/* 3. Verified Primary Sources & Citations */}
            <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-blue-100">
                <h3 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#1D63ED]" />
                  Sources & Citations ({editingBlog.citations.length})
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setEditingBlog({
                      ...editingBlog,
                      citations: [
                        ...editingBlog.citations,
                        {
                          id: `cit-${Date.now().toString(36)}`,
                          title: 'New source',
                          publisher: '',
                          url: 'https://',
                          accessedDate: new Date().toISOString().slice(0, 10),
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-3.5 py-1.5 text-[11px] font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add source
                </button>
              </div>
              <p className="text-xs text-slate-500">
                Primary sources render on the post page and feed the BlogPosting schema citation
                array — a core E-E-A-T trust signal.
              </p>
              <div className="space-y-3">
                {editingBlog.citations.map((citation) => (
                  <div key={citation.id} className="rv-admin-inset p-3.5 space-y-2.5">
                    <div className="flex flex-wrap gap-2">
                      <input
                        value={citation.title}
                        onChange={(e) =>
                          setEditingBlog({
                            ...editingBlog,
                            citations: editingBlog.citations.map((c) =>
                              c.id === citation.id ? { ...c, title: e.target.value } : c
                            ),
                          })
                        }
                        placeholder="Source title"
                        aria-label="Citation title"
                        className="flex-1 min-w-[180px] rounded-xl bg-white border border-blue-100 px-3 py-2 text-sm"
                      />
                      <input
                        value={citation.publisher}
                        onChange={(e) =>
                          setEditingBlog({
                            ...editingBlog,
                            citations: editingBlog.citations.map((c) =>
                              c.id === citation.id ? { ...c, publisher: e.target.value } : c
                            ),
                          })
                        }
                        placeholder="Publisher"
                        aria-label="Citation publisher"
                        className="w-40 rounded-xl bg-white border border-blue-100 px-3 py-2 text-sm"
                      />
                      <input
                        value={citation.accessedDate}
                        onChange={(e) =>
                          setEditingBlog({
                            ...editingBlog,
                            citations: editingBlog.citations.map((c) =>
                              c.id === citation.id ? { ...c, accessedDate: e.target.value } : c
                            ),
                          })
                        }
                        type="date"
                        aria-label="Citation accessed date"
                        className="rounded-xl bg-white border border-blue-100 px-3 py-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditingBlog({
                            ...editingBlog,
                            citations: editingBlog.citations.filter((c) => c.id !== citation.id),
                          })
                        }
                        aria-label="Remove citation"
                        className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      value={citation.url}
                      onChange={(e) =>
                        setEditingBlog({
                          ...editingBlog,
                          citations: editingBlog.citations.map((c) =>
                            c.id === citation.id ? { ...c, url: e.target.value } : c
                          ),
                        })
                      }
                      type="url"
                      placeholder="https://…"
                      aria-label="Citation URL"
                      className="w-full rounded-xl bg-white border border-blue-100 px-3 py-2 text-xs font-mono"
                    />
                  </div>
                ))}
                {editingBlog.citations.length === 0 && (
                  <p className="text-xs text-slate-400">
                    No citations yet — add at least one primary source for a full E-E-A-T score.
                  </p>
                )}
              </div>
            </div>

            {/* 4. E-E-A-T Author Box & Official Citation Editor */}
            <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-blue-100">
                <Award className="w-5 h-5 text-[#1D63ED]" />
                <h3 className="text-lg font-extrabold text-[#0B2240]">
                  E-E-A-T Author Credentials & Fact-Check Schema
                </h3>
              </div>

              {/* Author picker: copy a managed E-E-A-T profile into this post */}
              {cms.authors.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 rv-admin-inset p-3.5">
                  <span className="text-xs font-bold text-[#0B2240]">Use a managed author profile:</span>
                  <select
                    value=""
                    onChange={(e) => {
                      const author = cms.authors.find((a) => a.id === e.target.value);
                      if (!author) return;
                      setEditingBlog({ ...editingBlog, author: { ...author } });
                      onNotify(`Author profile "${author.name}" applied to this post.`);
                    }}
                    className="rounded-xl bg-white border border-blue-100 px-3 py-2 text-sm"
                    aria-label="Apply managed author profile"
                  >
                    <option value="">Select author…</option>
                    {cms.authors.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name} — {a.role}
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] text-slate-400">
                    Fields below remain editable per post.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="field-author-name"
                    className="block text-xs font-bold text-[#0B2240] mb-1"
                  >
                    Author Name
                  </label>
                  <input
                    id="field-author-name"
                    type="text"
                    value={editingBlog.author.name}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        author: { ...editingBlog.author, name: e.target.value },
                      })
                    }
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1">
                    Author Role / Title
                  </label>
                  <input
                    type="text"
                    value={editingBlog.author.role}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        author: { ...editingBlog.author, role: e.target.value },
                      })
                    }
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1">
                    Experience Badge (e.g., 13+ Years SEO)
                  </label>
                  <input
                    type="text"
                    value={editingBlog.author.experienceYears}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        author: { ...editingBlog.author, experienceYears: e.target.value },
                      })
                    }
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1">
                    Author Avatar URL
                  </label>
                  <input
                    type="text"
                    value={editingBlog.author.avatarUrl}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        author: { ...editingBlog.author, avatarUrl: e.target.value },
                      })
                    }
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  First-Hand Experience Bio (60+ chars recommended)
                </label>
                <textarea
                  rows={3}
                  value={editingBlog.author.bio}
                  onChange={(e) =>
                    setEditingBlog({
                      ...editingBlog,
                      author: { ...editingBlog.author, bio: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  Credentials Badges (comma-separated)
                </label>
                <input
                  type="text"
                  value={editingBlog.author.credentials.join(', ')}
                  onChange={(e) =>
                    setEditingBlog({
                      ...editingBlog,
                      author: {
                        ...editingBlog.author,
                        credentials: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1">
                    Technical Reviewer Name (reviewedBy Schema)
                  </label>
                  <input
                    type="text"
                    value={editingBlog.author.reviewedByName}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        author: { ...editingBlog.author, reviewedByName: e.target.value },
                      })
                    }
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-official-source"
                    className="block text-xs font-bold text-[#0B2240] mb-1"
                  >
                    Official Primary Citation URL
                  </label>
                  <input
                    id="field-official-source"
                    type="text"
                    value={editingBlog.author.officialSourceUrl}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        author: { ...editingBlog.author, officialSourceUrl: e.target.value },
                      })
                    }
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {/* 4. Comprehensive Per-Blog SEO Fields */}
            <SEOFieldsEditor
              seo={editingBlog.seo}
              slugPath={`/blogs/${editingBlog.slug}`}
              onChange={(seo) => setEditingBlog({ ...editingBlog, seo })}
              isBlog
            />

            {/* 5. Enriched BlogPosting JSON-LD Schema Live Preview */}
            <div className="rounded-[28px] bg-[#0B2240] text-white p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Code2 className="w-5 h-5 text-sky-400" />
                  <div>
                    <div className="text-sm font-bold">
                      Auto-Generated Enriched BlogPosting JSON-LD Schema
                    </div>
                    <div className="text-xs text-sky-300">
                      Includes Author E-E-A-T, reviewedBy, Citation, ImageObject &amp; FAQPage
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSchemaPreview((v) => !v)}
                  className="rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                >
                  {showSchemaPreview ? 'Hide JSON-LD' : 'Inspect JSON-LD'}
                </button>
              </div>
              {showSchemaPreview && (
                <pre className="mt-4 max-h-72 overflow-auto rounded-2xl bg-[#071529] p-4 text-[11px] font-mono text-sky-200 border border-white/10">
                  {JSON.stringify(schemaJson, null, 2)}
                </pre>
              )}
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: LIVE 16-CHECK SEO AUDIT + SCORE + "FIX THESE FIRST" */}
          <aside className="xl:col-span-5 xl:sticky xl:top-24 space-y-5">
            {/* Score Summary Card */}
            <div className="rounded-[30px] bg-white border border-blue-100 p-6 shadow-md">
              <div className="flex items-center gap-5">
                <div className="relative h-24 w-24 shrink-0">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 90 90">
                    <circle
                      cx="45"
                      cy="45"
                      r="38"
                      stroke="#E2EEFF"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="45"
                      cy="45"
                      r="38"
                      stroke={scoreColor}
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-extrabold text-[#0B2240]">
                      {liveAudit.score}
                    </span>
                    <span className="text-[10px] font-bold uppercase text-slate-400">/ 100</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 text-[#1D63ED] px-3 py-0.5 text-[11px] font-extrabold">
                    <Sparkles className="w-3 h-3" />
                    16-Point SEO Audit
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B2240]">
                    {liveAudit.gradeLabel}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="text-emerald-600">{liveAudit.passedCount} Passed</span>
                    <span>·</span>
                    <span className="text-amber-600">{liveAudit.warningCount} Warnings</span>
                    <span>·</span>
                    <span className="text-rose-600">{liveAudit.failedCount} Failed</span>
                  </div>
                </div>
              </div>

              {/* "FIX THESE FIRST" PRIORITY QUEUE */}
              <div className="mt-6 pt-5 border-t border-blue-100">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B2240]">
                    <Wrench className="w-4 h-4 text-[#1D63ED]" />
                    <span>Fix These First ({liveAudit.fixTheseFirst.length})</span>
                  </div>
                  <span className="text-[11px] text-slate-400">Sorted by SEO impact</span>
                </div>

                {liveAudit.fixTheseFirst.length === 0 ? (
                  <div className="rounded-2xl bg-emerald-50/90 border border-emerald-200 p-4 flex items-start gap-3 text-xs text-emerald-900">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-extrabold">All 16 SEO Checks Passed!</div>
                      <p className="mt-0.5 text-emerald-800/90">
                        This article satisfies every keyphrase, meta, internal/external citation,
                        and E-E-A-T schema benchmark.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {liveAudit.fixTheseFirst.map((issue) => (
                      <div
                        key={issue.id}
                        className={`rounded-2xl p-3.5 border text-xs space-y-1.5 ${
                          issue.status === 'fail'
                            ? 'bg-rose-50/70 border-rose-200'
                            : 'bg-amber-50/70 border-amber-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-extrabold text-[#0B2240]">
                            #{issue.number}. {issue.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => jumpToField(issue.targetFieldId)}
                            className="shrink-0 rounded-full bg-white hover:bg-[#1D63ED] text-[#1D63ED] hover:text-white border border-blue-200 px-2.5 py-0.5 text-[11px] font-bold transition cursor-pointer"
                          >
                            Jump &amp; Fix →
                          </button>
                        </div>
                        <p className="text-slate-700 leading-relaxed">{issue.recommendation}</p>
                        <div className="text-[11px] font-mono text-slate-500">
                          Current: {issue.currentValue} · Impact: +{issue.weight - issue.earned} pts
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* All 16 Checks Detailed Breakdown */}
            <div className="rounded-[30px] bg-white border border-blue-100 p-6 shadow-xs space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-blue-100">
                <h4 className="text-sm font-extrabold text-[#0B2240]">
                  Complete 16-Check SEO Breakdown
                </h4>
                <div className="inline-flex items-center rounded-full bg-blue-50/80 p-0.5 border border-blue-100 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setAuditFilter('all')}
                    className={`rounded-full px-2.5 py-0.5 transition cursor-pointer ${
                      auditFilter === 'all'
                        ? 'bg-white text-[#1D63ED] shadow-2xs'
                        : 'text-slate-500 hover:text-[#0B2240]'
                    }`}
                  >
                    All (16)
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuditFilter('fixes')}
                    className={`rounded-full px-2.5 py-0.5 transition cursor-pointer ${
                      auditFilter === 'fixes'
                        ? 'bg-white text-amber-700 shadow-2xs'
                        : 'text-slate-500 hover:text-[#0B2240]'
                    }`}
                  >
                    Fixes ({liveAudit.fixTheseFirst.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuditFilter('passed')}
                    className={`rounded-full px-2.5 py-0.5 transition cursor-pointer ${
                      auditFilter === 'passed'
                        ? 'bg-white text-emerald-700 shadow-2xs'
                        : 'text-slate-500 hover:text-[#0B2240]'
                    }`}
                  >
                    Passed ({liveAudit.passedCount})
                  </button>
                </div>
              </div>
              <div className="max-h-[480px] overflow-y-auto pr-1 space-y-2.5">
                {liveAudit.checks
                  .filter((c) =>
                    auditFilter === 'all'
                      ? true
                      : auditFilter === 'fixes'
                      ? c.status !== 'pass'
                      : c.status === 'pass'
                  )
                  .map((chk) => (
                  <div
                    key={chk.id}
                    onClick={() => jumpToField(chk.targetFieldId)}
                    className="group rounded-2xl border border-blue-50 hover:border-blue-200 bg-[#F9FBFF] p-3 transition cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        {chk.status === 'pass' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        ) : chk.status === 'warn' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="text-xs font-bold text-[#0B2240] group-hover:text-[#1D63ED]">
                            {chk.number}. {chk.title}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {chk.recommendation}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-white border border-blue-100 px-2 py-0.5 text-[10px] font-mono font-semibold text-slate-600">
                        {chk.currentValue}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </form>
    );
  }

  // ============================================================================
  // ALL BLOGS LIST WITH LIVE 16-CHECK SCORE, DRAG-TO-REORDER & TWO-STEP DELETE
  // ============================================================================
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-white border border-blue-100 p-6 shadow-xs">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0B2240]">
            SEO Blogs &amp; 16-Check Audit Manager
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Drag posts to reorder featured sequence. Click Edit on any blog to inspect its 16-check
            SEO score, "Fix These First" queue, E-E-A-T author box, and enriched BlogPosting schema.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCreateBlog}
          className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-5 py-3 text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Blog Post</span>
        </button>
      </div>

      <SortableList
        items={cms.blogs}
        onReorder={(reordered) => {
          reorderBlogs(reordered);
          onNotify('Blog display order updated!');
        }}
        renderItem={(b) => {
          const audit = evaluateBlogSEO(b);
          return (
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <img
                  src={b.featuredImage}
                  alt={b.featuredImageAlt}
                  className="hidden sm:block h-16 w-24 rounded-2xl object-cover border border-blue-100 shrink-0"
                />
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 text-[#1D63ED] px-2.5 py-0.5 text-[11px] font-bold">
                      {b.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                        audit.score >= 88
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : audit.score >= 70
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      SEO Score: {audit.score}/100 ({audit.passedCount}/16 Checks)
                    </span>
                    {audit.fixTheseFirst.length > 0 && (
                      <span className="text-[11px] font-semibold text-amber-700">
                        · {audit.fixTheseFirst.length} "Fix First" item(s)
                      </span>
                    )}
                  </div>
                  <h3 className="font-extrabold text-[#0B2240] text-base truncate">{b.title}</h3>
                  <div className="text-xs text-slate-500 truncate">
                    By <strong>{b.author.name}</strong> · Keyphrase:{' '}
                    <code className="bg-blue-50/80 px-1.5 py-0.5 rounded text-[#1D63ED]">
                      {b.seo.focusKeyphrase}
                    </code>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  to={`/blogs/${b.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50/50 hover:bg-blue-100 px-3 py-2 text-xs font-semibold text-slate-700"
                >
                  <span>Read</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
                <button
                  type="button"
                  onClick={() => setEditingBlog(b)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1D63ED] hover:bg-blue-700 text-white px-4 py-2 text-xs font-bold transition cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit &amp; SEO Audit</span>
                </button>
                <TwoStepDeleteButton
                  itemLabel={b.title}
                  onConfirmDelete={() => {
                    deleteBlog(b.id);
                    onNotify(`Deleted blog post "${b.title}".`);
                  }}
                />
              </div>
            </div>
          );
        }}
      />
    </div>
  );
};
