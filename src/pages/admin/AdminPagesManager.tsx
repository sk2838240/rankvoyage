import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Edit3,
  ExternalLink,
  ArrowLeft,
  Save,
  CheckCircle2,
  Lock,
  FileText,
} from 'lucide-react';
import { PageData, FAQItem } from '../../types/cms';
import { useCMS } from '../../context/cmsContextObject';
import { SortableList } from '../../components/ui/SortableList';
import { TwoStepDeleteButton } from '../../components/ui/TwoStepDeleteButton';
import { SEOFieldsEditor } from './components/SEOFieldsEditor';
import { PageSectionEditor } from './components/PageSectionEditor';

interface AdminPagesManagerProps {
  initialEditId?: string | null;
  createTrigger?: string | null;
  onNotify: (msg: string) => void;
}

export const AdminPagesManager: React.FC<AdminPagesManagerProps> = ({
  initialEditId,
  createTrigger,
  onNotify,
}) => {
  const { cms, updatePage, addPage, deletePage, reorderPages } = useCMS();
  const [editingPage, setEditingPage] = useState<PageData | null>(() => {
    if (initialEditId) {
      return cms.pages.find((p) => p.id === initialEditId) || null;
    }
    return null;
  });

  // Adjust the editing draft when the URL's edit/create params change
  // (render-time sync — no setState-in-effect, and unsaved drafts are never
  // clobbered when the page list changes underneath).
  const editKey = `${initialEditId || ''}|${createTrigger || ''}`;
  const [prevEditKey, setPrevEditKey] = useState(editKey);
  if (editKey !== prevEditKey) {
    setPrevEditKey(editKey);
    if (initialEditId) {
      const found = cms.pages.find((p) => p.id === initialEditId);
      if (found) setEditingPage(found);
    } else if (!createTrigger) {
      setEditingPage(null);
    }
  }

  const handleCreateNewPage = () => {
    const stamp = Date.now().toString().slice(-4);
    const newPage: PageData = {
      id: `page-custom-${Date.now()}`,
      slug: `/landing-${stamp}`,
      internalName: `New Landing Page ${stamp}`,
      isSystemPage: false,
      heroBadge: 'Custom Rank Voyage Campaign Page',
      heroTitle: 'Tailored Organic Growth for',
      heroHighlight: 'Ambitious Industry Leaders',
      heroSubtitle:
        'Customize this page’s hero, content blocks, FAQs, and comprehensive SEO metadata directly in the Rank Voyage CMS.',
      primaryCtaText: 'Hire Rank Voyage',
      primaryCtaLink: '/hire-us',
      secondaryCtaText: 'Explore Services',
      secondaryCtaLink: '/services',
      heroImage: '/images/home-hero.jpg',
      heroImageAlt: 'Custom landing page hero visual',
      heroImageSpec: '1536×1024px (3:2 Landscape) · Calm Blue & White Visual',
      sections: [
        {
          id: `sec-${Date.now()}`,
          type: 'text',
          eyebrow: 'Custom Section',
          heading: 'Senior-Led Strategy & Execution',
          body: 'Add unlimited drag-to-reorderable typed sections to this page.',
        },
      ],
      faqs: [
        {
          id: `faq-${Date.now()}`,
          question: 'How fast can we launch this campaign?',
          answer: 'Immediately—every edit saves directly to your live site with automatic canonicals.',
        },
      ],
      seo: {
        focusKeyphrase: 'custom digital marketing landing page',
        metaTitle: `Custom Growth Solution ${stamp} | Rank Voyage Agency`,
        metaDescription:
          'Discover custom SEO, E-E-A-T content, and digital growth solutions built by Rank Voyage senior search strategists.',
        metaKeywords:
          'custom seo strategy, digital marketing campaign, rank voyage landing page, organic growth partner',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: `Custom Growth Solution ${stamp} — Rank Voyage`,
        ogDescription: 'Senior-crafted digital marketing and search architecture.',
        ogImage: '/images/home-hero.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'WebPage',
      },
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    addPage(newPage);
    setEditingPage(newPage);
    onNotify(`Created "${newPage.internalName}" — customize its content and SEO fields below!`);
  };

  const handledCreateRef = useRef<string | null>(null);
  useEffect(() => {
    if (createTrigger && handledCreateRef.current !== createTrigger) {
      handledCreateRef.current = createTrigger;
      handleCreateNewPage();
    }
  });

  const handleSavePage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage) return;
    const normalizedSlug =
      editingPage.slug === '/'
        ? '/'
        : `/${editingPage.slug.replace(/^\/+|\/+$/g, '')}`;
    const updated: PageData = {
      ...editingPage,
      slug: normalizedSlug,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    updatePage(updated);
    setEditingPage(updated);
    onNotify(`Saved page "${updated.internalName}" (${updated.slug}) & updated live SEO tags!`);
  };

  // Dedicated Per-Page Edit Screen
  if (editingPage) {
    const addFaqItem = () => {
      const next: FAQItem = {
        id: `pfaq-${Date.now()}`,
        question: 'New frequently asked question?',
        answer: 'Provide a clear, trustworthy practitioner answer.',
      };
      setEditingPage({
        ...editingPage,
        faqs: [...editingPage.faqs, next],
      });
    };

    return (
      <form onSubmit={handleSavePage} className="space-y-7">
        {/* Sticky Action Bar */}
        <div className="sticky top-20 z-20 flex flex-wrap items-center justify-between gap-3 rounded-[26px] bg-white/95 backdrop-blur-xl border border-blue-200 px-5 py-3.5 shadow-lg">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditingPage(null)}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-3.5 py-2 text-xs font-bold transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Pages</span>
            </button>
            <div>
              <div className="text-sm font-extrabold text-[#0B2240]">
                Editing Page: {editingPage.internalName}
              </div>
              <div className="text-xs font-mono text-slate-500">{editingPage.slug}</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to={editingPage.slug}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white hover:bg-blue-50 px-4 py-2 text-xs font-bold text-[#0B2240]"
            >
              <span>Preview Page</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#1D63ED]" />
            </Link>
            <button
              type="submit"
              className="rv-pill-btn inline-flex items-center gap-1.5 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-5 py-2.5 text-xs font-extrabold shadow-md cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Page & SEO</span>
            </button>
          </div>
        </div>

        {/* 1. Core Page Identity & Hero Section */}
        <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-5">
          <h3 className="text-lg font-extrabold text-[#0B2240] pb-3 border-b border-blue-100">
            Page Identity & Hero Content
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                Internal Page Label
              </label>
              <input
                type="text"
                required
                value={editingPage.internalName}
                onChange={(e) =>
                  setEditingPage({ ...editingPage, internalName: e.target.value })
                }
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                URL Path / Slug {editingPage.isSystemPage && '(Core Route Locked)'}
              </label>
              <input
                type="text"
                disabled={editingPage.isSystemPage}
                value={editingPage.slug}
                onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })}
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm font-mono text-[#0B2240] disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
              Hero Eyebrow Badge
            </label>
            <input
              type="text"
              value={editingPage.heroBadge}
              onChange={(e) => setEditingPage({ ...editingPage, heroBadge: e.target.value })}
              className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                Hero Main Heading (Part 1)
              </label>
              <input
                type="text"
                value={editingPage.heroTitle}
                onChange={(e) => setEditingPage({ ...editingPage, heroTitle: e.target.value })}
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                Hero Gradient Highlight (Part 2)
              </label>
              <input
                type="text"
                value={editingPage.heroHighlight}
                onChange={(e) =>
                  setEditingPage({ ...editingPage, heroHighlight: e.target.value })
                }
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#1D63ED] font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
              Hero Lead Paragraph
            </label>
            <textarea
              rows={3}
              value={editingPage.heroSubtitle}
              onChange={(e) => setEditingPage({ ...editingPage, heroSubtitle: e.target.value })}
              className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1">Primary CTA Label</label>
              <input
                type="text"
                value={editingPage.primaryCtaText}
                onChange={(e) =>
                  setEditingPage({ ...editingPage, primaryCtaText: e.target.value })
                }
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1">Primary CTA Link</label>
              <input
                type="text"
                value={editingPage.primaryCtaLink}
                onChange={(e) =>
                  setEditingPage({ ...editingPage, primaryCtaLink: e.target.value })
                }
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1">Secondary CTA Label</label>
              <input
                type="text"
                value={editingPage.secondaryCtaText}
                onChange={(e) =>
                  setEditingPage({ ...editingPage, secondaryCtaText: e.target.value })
                }
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1">Secondary CTA Link</label>
              <input
                type="text"
                value={editingPage.secondaryCtaLink}
                onChange={(e) =>
                  setEditingPage({ ...editingPage, secondaryCtaLink: e.target.value })
                }
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-sm font-mono"
              />
            </div>
          </div>

          {/* Demo Image & Recreation Spec */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-blue-50">
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1">Hero Image URL</label>
              <input
                type="text"
                value={editingPage.heroImage}
                onChange={(e) => setEditingPage({ ...editingPage, heroImage: e.target.value })}
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1">Hero Image Alt Text</label>
              <input
                type="text"
                value={editingPage.heroImageAlt}
                onChange={(e) =>
                  setEditingPage({ ...editingPage, heroImageAlt: e.target.value })
                }
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1">
                Demo Recreation Size & Style Note
              </label>
              <input
                type="text"
                value={editingPage.heroImageSpec}
                onChange={(e) =>
                  setEditingPage({ ...editingPage, heroImageSpec: e.target.value })
                }
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* 2. Typed Page Sections (online-admin style page builder) */}
        <PageSectionEditor
          sections={editingPage.sections}
          onChange={(sections) => setEditingPage({ ...editingPage, sections })}
        />

        {/* 3. Drag-to-Reorder Page FAQs */}
        <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-[#0B2240]">
                Page FAQs (Drag to Reorder)
              </h3>
              <p className="text-xs text-slate-500">
                Accordion Q&amp;As rendered at the bottom of the page.
              </p>
            </div>
            <button
              type="button"
              onClick={addFaqItem}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-4 py-2 text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add FAQ</span>
            </button>
          </div>

          <SortableList
            items={editingPage.faqs}
            onReorder={(faqs) => setEditingPage({ ...editingPage, faqs })}
            renderItem={(faq) => (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) =>
                      setEditingPage({
                        ...editingPage,
                        faqs: editingPage.faqs.map((f) =>
                          f.id === faq.id ? { ...f, question: e.target.value } : f
                        ),
                      })
                    }
                    className="flex-1 rounded-xl bg-slate-50 border border-blue-100 px-3.5 py-2 text-sm font-bold text-[#0B2240]"
                  />
                  <TwoStepDeleteButton
                    compact
                    itemLabel="FAQ"
                    onConfirmDelete={() =>
                      setEditingPage({
                        ...editingPage,
                        faqs: editingPage.faqs.filter((f) => f.id !== faq.id),
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) =>
                    setEditingPage({
                      ...editingPage,
                      faqs: editingPage.faqs.map((f) =>
                        f.id === faq.id ? { ...f, answer: e.target.value } : f
                      ),
                    })
                  }
                  className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3.5 py-2 text-xs text-slate-600"
                />
              </div>
            )}
          />
        </div>

        {/* 4. Comprehensive Per-Page SEO Fields */}
        <SEOFieldsEditor
          seo={editingPage.seo}
          slugPath={editingPage.slug}
          onChange={(seo) => setEditingPage({ ...editingPage, seo })}
        />
      </form>
    );
  }

  // Pages Overview List with Drag-to-Reorder & Two-Step Delete
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-white border border-blue-100 p-6 shadow-xs">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0B2240]">Site Pages Manager</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Every page has its own dedicated edit screen with comprehensive SEO fields, automatic
            canonical, and distinct meta keywords. Drag any row to reorder.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCreateNewPage}
          className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-5 py-3 text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Page</span>
        </button>
      </div>

      <SortableList
        items={cms.pages}
        onReorder={(reordered) => {
          reorderPages(reordered);
          onNotify('Page order updated!');
        }}
        renderItem={(p) => {
          const kwCount = p.seo.metaKeywords
            .split(',')
            .map((k) => k.trim())
            .filter(Boolean).length;

          return (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1D63ED] shrink-0" />
                  <span className="font-extrabold text-[#0B2240] text-base">{p.internalName}</span>
                  <code className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-mono text-[#1D63ED]">
                    {p.slug}
                  </code>
                  {p.isSystemPage && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 text-slate-600 px-2.5 py-0.5 text-[11px] font-semibold">
                      <Lock className="w-3 h-3" />
                      Core Route
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 truncate">
                  <strong>Meta Title:</strong> {p.seo.metaTitle}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Auto Canonical Active
                  </span>
                  <span>· {kwCount} Distinct Meta Keywords</span>
                  <span>· Updated {p.updatedAt}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  to={p.slug}
                  target="_blank"
                  className="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50/50 hover:bg-blue-100 px-3 py-2 text-xs font-semibold text-slate-700"
                >
                  <span>View</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
                <button
                  type="button"
                  onClick={() => setEditingPage(p)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1D63ED] hover:bg-blue-700 text-white px-4 py-2 text-xs font-bold transition cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Page & SEO</span>
                </button>
                {!p.isSystemPage && (
                  <TwoStepDeleteButton
                    itemLabel={p.internalName}
                    onConfirmDelete={() => {
                      deletePage(p.id);
                      onNotify(`Deleted page "${p.internalName}".`);
                    }}
                  />
                )}
              </div>
            </div>
          );
        }}
      />
    </div>
  );
};
