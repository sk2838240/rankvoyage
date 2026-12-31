import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  CMSState,
  PageData,
  PageSection,
  PageSEO,
  BlogPost,
  RedirectRule,
  NavAndFooterConfig,
  ServiceItem,
  PricingTier,
  TestimonialItem,
  LeadSubmission,
  BlogCategory,
  AuthorEEAT,
  ChatbotConfig,
  SiteGlobalSEO,
  StatItem,
  CmsSnapshot,
} from '../types/cms';
import { INITIAL_CMS_STATE } from '../data/initialCmsData';
import { CMSContext } from './cmsContextObject';

const STORAGE_KEY = 'rank_voyage_cms_v2';
const SNAPSHOTS_KEY = 'rank_voyage_cms_snapshots_v1';
const MAX_SNAPSHOTS = 8;
const MAX_SNAPSHOT_BYTES = 1.5 * 1024 * 1024;
const SNAPSHOT_DEBOUNCE_MS = 8000;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Migrate/repair a stored CMS state so older exports keep working. */
function mergeCmsDefaults(saved: Partial<CMSState>): CMSState {
  const initial = INITIAL_CMS_STATE;
  const merged: CMSState = {
    pages: Array.isArray(saved.pages) ? saved.pages : initial.pages,
    blogs: Array.isArray(saved.blogs) ? saved.blogs : initial.blogs,
    services: Array.isArray(saved.services) ? saved.services : initial.services,
    pricingTiers:
      Array.isArray(saved.pricingTiers) && saved.pricingTiers.length
        ? saved.pricingTiers
        : initial.pricingTiers,
    testimonials: Array.isArray(saved.testimonials) ? saved.testimonials : initial.testimonials,
    stats: Array.isArray(saved.stats) && saved.stats.length ? saved.stats : initial.stats,
    categories:
      Array.isArray(saved.categories) && saved.categories.length
        ? saved.categories
        : initial.categories,
    authors: Array.isArray(saved.authors) && saved.authors.length ? saved.authors : initial.authors,
    chatbot: saved.chatbot && Array.isArray(saved.chatbot.questions) ? saved.chatbot : initial.chatbot,
    siteSeo: saved.siteSeo ? { ...initial.siteSeo, ...saved.siteSeo } : initial.siteSeo,
    redirects: Array.isArray(saved.redirects) ? saved.redirects : initial.redirects,
    navFooter: saved.navFooter
      ? {
          ...initial.navFooter,
          ...saved.navFooter,
          contact: { ...initial.navFooter.contact, ...(saved.navFooter.contact || {}) },
          popup: { ...initial.navFooter.popup, ...(saved.navFooter.popup || {}) },
        }
      : initial.navFooter,
    leads: Array.isArray(saved.leads) ? saved.leads : initial.leads,
  };

  // Page migration: legacy contentBlocks → text sections; fill missing fields.
  merged.pages = merged.pages.map((page) => {
    const legacy = page as PageData & { contentBlocks?: { id: string; heading: string; body: string; highlightPill?: string }[] };
    let sections = Array.isArray(page.sections) ? page.sections : null;
    if (!sections && Array.isArray(legacy.contentBlocks)) {
      sections = legacy.contentBlocks.map(
        (b): PageSection => ({
          id: b.id || uid('sec'),
          type: 'text',
          heading: b.heading || '',
          supportingText: b.highlightPill,
          body: b.body || '',
        })
      );
    }
    return {
      ...page,
      sections: sections || [],
      faqs: Array.isArray(page.faqs) ? page.faqs : [],
    } as PageData;
  });

  // Blog migration: seo/status/citations/contentFormat/author defaults so a
  // partial or legacy import can never leave a post without the fields the
  // public renderer and SEO audit read.
  const fallbackSeo = initial.blogs[0]?.seo;
  merged.blogs = merged.blogs.map((blog) => ({
    ...blog,
    seo: { ...(fallbackSeo as PageSEO), ...(blog.seo || {}) },
    contentFormat: blog.contentFormat === 'richtext' ? 'richtext' : 'markdown',
    citations: Array.isArray(blog.citations) ? blog.citations : [],
    status: blog.status === 'draft' ? 'draft' : 'published',
    keyTakeaways: Array.isArray(blog.keyTakeaways) ? blog.keyTakeaways : [],
    faqs: Array.isArray(blog.faqs) ? blog.faqs : [],
    author: blog.author
      ? { ...initial.blogs[0]?.author, ...blog.author, id: blog.author.id || uid('author') }
      : initial.blogs[0]?.author,
  })) as BlogPost[];

  // Testimonial migration: rating/featured defaults.
  merged.testimonials = merged.testimonials.map((t) => ({
    ...t,
    rating: ([1, 2, 3, 4, 5] as const).includes(t.rating) ? t.rating : 5,
    featured: typeof t.featured === 'boolean' ? t.featured : true,
  })) as TestimonialItem[];

  // Service migration: slug + detail-page fields.
  merged.services = merged.services.map((s) => ({
    ...s,
    slug: s.slug || slugify(s.title),
    priceFrom: s.priceFrom || 'Custom scope',
    heroImage: s.heroImage || '/images/services-hub.jpg',
    overview: s.overview || s.shortDesc,
    included: Array.isArray(s.included) ? s.included : [],
    process: Array.isArray(s.process) ? s.process : [],
    faqs: Array.isArray(s.faqs) ? s.faqs : [],
  })) as ServiceItem[];

  return merged;
}

function readSnapshots(): CmsSnapshot[] {
  try {
    const raw = localStorage.getItem(SNAPSHOTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CmsSnapshot[]) : [];
  } catch {
    return [];
  }
}

function writeSnapshots(snapshots: CmsSnapshot[]): CmsSnapshot[] {
  try {
    let list = snapshots.slice(0, MAX_SNAPSHOTS);
    // Trim oldest snapshots while over the byte budget.
    while (list.length > 1) {
      const total = new Blob([JSON.stringify(list)]).size;
      if (total <= MAX_SNAPSHOT_BYTES) break;
      list = list.slice(0, -1);
    }
    localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(list));
    return list;
  } catch {
    return snapshots;
  }
}

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cms, setCms] = useState<CMSState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.pages) && Array.isArray(parsed.blogs)) {
          return mergeCmsDefaults(parsed as Partial<CMSState>);
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CMS_STATE;
  });

  const [snapshots, setSnapshots] = useState<CmsSnapshot[]>(() => readSnapshots());
  const [showImageSpecs, setShowImageSpecs] = useState<boolean>(true);
  const [popupResetCounter, setPopupResetCounter] = useState<number>(0);
  const firstRender = useRef(true);
  const snapshotTimer = useRef<number | null>(null);

  // Persist state + debounced auto-snapshots.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cms));
    } catch {
      // ignore quota issues
    }
    if (snapshotTimer.current) window.clearTimeout(snapshotTimer.current);
    snapshotTimer.current = window.setTimeout(() => {
      setSnapshots((prev) => {
        const snapshot: CmsSnapshot = {
          id: uid('snap'),
          createdAt: new Date().toISOString(),
          sizeBytes: new Blob([JSON.stringify(cms)]).size,
          state: cms,
        };
        return writeSnapshots([snapshot, ...prev]);
      });
    }, SNAPSHOT_DEBOUNCE_MS);
    return () => {
      if (snapshotTimer.current) window.clearTimeout(snapshotTimer.current);
    };
  }, [cms]);

  const storageUsedBytes = useMemo(() => {
    try {
      return new Blob([JSON.stringify(cms)]).size;
    } catch {
      return 0;
    }
  }, [cms]);

  const triggerPopupNow = useCallback(() => {
    try {
      sessionStorage.removeItem('rv_popup_dismissed');
    } catch {
      // ignore
    }
    setPopupResetCounter((c) => c + 1);
  }, []);

  const updatePage = useCallback((updated: PageData) => {
    setCms((prev) => ({
      ...prev,
      pages: prev.pages.map((p) => (p.id === updated.id ? updated : p)),
    }));
  }, []);

  const addPage = useCallback((page: PageData) => {
    setCms((prev) => ({ ...prev, pages: [...prev.pages, page] }));
  }, []);

  const deletePage = useCallback((id: string) => {
    setCms((prev) => ({ ...prev, pages: prev.pages.filter((p) => p.id !== id) }));
  }, []);

  const reorderPages = useCallback((pages: PageData[]) => {
    setCms((prev) => ({ ...prev, pages }));
  }, []);

  const updateBlog = useCallback((updated: BlogPost) => {
    setCms((prev) => ({
      ...prev,
      blogs: prev.blogs.map((b) => (b.id === updated.id ? updated : b)),
    }));
  }, []);

  const addBlog = useCallback((blog: BlogPost) => {
    setCms((prev) => ({ ...prev, blogs: [blog, ...prev.blogs] }));
  }, []);

  const deleteBlog = useCallback((id: string) => {
    setCms((prev) => ({ ...prev, blogs: prev.blogs.filter((b) => b.id !== id) }));
  }, []);

  const reorderBlogs = useCallback((blogs: BlogPost[]) => {
    setCms((prev) => ({ ...prev, blogs }));
  }, []);

  const updateServices = useCallback((services: ServiceItem[]) => {
    setCms((prev) => ({ ...prev, services }));
  }, []);

  const updatePricingTiers = useCallback((pricingTiers: PricingTier[]) => {
    setCms((prev) => ({ ...prev, pricingTiers }));
  }, []);

  const updateTestimonials = useCallback((testimonials: TestimonialItem[]) => {
    setCms((prev) => ({ ...prev, testimonials }));
  }, []);

  const updateStats = useCallback((stats: StatItem[]) => {
    setCms((prev) => ({ ...prev, stats }));
  }, []);

  const upsertCategory = useCallback((category: BlogCategory) => {
    setCms((prev) => {
      const exists = prev.categories.some((c) => c.id === category.id);
      return {
        ...prev,
        categories: exists
          ? prev.categories.map((c) => (c.id === category.id ? category : c))
          : [...prev.categories, category],
      };
    });
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setCms((prev) => ({ ...prev, categories: prev.categories.filter((c) => c.id !== id) }));
  }, []);

  /** Rename a category everywhere it is used on posts; returns the post count updated. */
  const renameCategory = useCallback(
    (id: string, newName: string) => {
      // Compute the count synchronously from current state so the return value
      // is correct (the setState updater below stays pure — no side effects).
      const category = cms.categories.find((c) => c.id === id);
      if (!category) return 0;
      const oldName = category.name;
      const updatedCount = cms.blogs.filter((b) => b.category === oldName).length;
      setCms((prev) => ({
        ...prev,
        categories: prev.categories.map((c) => (c.id === id ? { ...c, name: newName } : c)),
        blogs:
          updatedCount > 0
            ? prev.blogs.map((b) => (b.category === oldName ? { ...b, category: newName } : b))
            : prev.blogs,
      }));
      return updatedCount;
    },
    [cms]
  );

  const upsertAuthor = useCallback((author: AuthorEEAT) => {
    setCms((prev) => {
      const exists = prev.authors.some((a) => a.id === author.id);
      return {
        ...prev,
        authors: exists
          ? prev.authors.map((a) => (a.id === author.id ? author : a))
          : [...prev.authors, author],
      };
    });
  }, []);

  const deleteAuthor = useCallback((id: string) => {
    setCms((prev) => ({ ...prev, authors: prev.authors.filter((a) =>a.id !== id) }));
  }, []);

  const updateChatbot = useCallback((chatbot: ChatbotConfig) => {
    setCms((prev) => ({ ...prev, chatbot }));
  }, []);

  const updateSiteSeo = useCallback((siteSeo: SiteGlobalSEO) => {
    setCms((prev) => ({ ...prev, siteSeo }));
  }, []);

  const updateRedirects = useCallback((redirects: RedirectRule[]) => {
    setCms((prev) => ({ ...prev, redirects }));
  }, []);

  const incrementRedirectHit = useCallback((id: string) => {
    setCms((prev) => ({
      ...prev,
      redirects: prev.redirects.map((r) => (r.id === id ? { ...r, hits: r.hits + 1 } : r)),
    }));
  }, []);

  const updateNavFooter = useCallback((navFooter: NavAndFooterConfig) => {
    setCms((prev) => ({ ...prev, navFooter }));
  }, []);

  const addLead = useCallback((leadInput: Omit<LeadSubmission, 'id' | 'createdAt'>) => {
    const now = new Date();
    const createdAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const newLead: LeadSubmission = {
      ...leadInput,
      id: `lead-${Date.now()}`,
      createdAt,
    };
    setCms((prev) => ({ ...prev, leads: [newLead, ...prev.leads] }));
  }, []);

  const updateLeads = useCallback((leads: LeadSubmission[]) => {
    setCms((prev) => ({ ...prev, leads }));
  }, []);

  const exportCmsJson = useCallback(() => JSON.stringify(cms, null, 2), [cms]);

  const importCmsJson = useCallback((raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'File is not a valid JSON object.' };
      }
      if (!Array.isArray(parsed.pages) || !Array.isArray(parsed.blogs)) {
        return { ok: false, error: 'Missing required "pages" or "blogs" arrays.' };
      }
      const next = mergeCmsDefaults(parsed as Partial<CMSState>);
      setCms(next);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse the selected file as JSON.' };
    }
  }, []);

  const restoreSnapshot = useCallback((id: string): boolean => {
    const snapshot = snapshots.find((s) => s.id === id);
    if (!snapshot) return false;
    setCms(mergeCmsDefaults(snapshot.state));
    return true;
  }, [snapshots]);

  const deleteSnapshot = useCallback((id: string) => {
    setSnapshots((prev) => writeSnapshots(prev.filter((s) => s.id !== id)));
  }, []);

  const resetCmsToDefaults = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setCms(INITIAL_CMS_STATE);
  }, []);

  return (
    <CMSContext.Provider
      value={{
        cms,
        snapshots,
        storageUsedBytes,
        showImageSpecs,
        setShowImageSpecs,
        popupResetCounter,
        triggerPopupNow,
        updatePage,
        addPage,
        deletePage,
        reorderPages,
        updateBlog,
        addBlog,
        deleteBlog,
        reorderBlogs,
        updateServices,
        updatePricingTiers,
        updateTestimonials,
        updateStats,
        upsertCategory,
        deleteCategory,
        renameCategory,
        upsertAuthor,
        deleteAuthor,
        updateChatbot,
        updateSiteSeo,
        updateRedirects,
        incrementRedirectHit,
        updateNavFooter,
        addLead,
        updateLeads,
        exportCmsJson,
        importCmsJson,
        restoreSnapshot,
        deleteSnapshot,
        resetCmsToDefaults,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};