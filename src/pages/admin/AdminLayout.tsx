import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  ArrowRightLeft,
  Compass,
  Layers,
  Inbox,
  ExternalLink,
  CheckCircle2,
  Menu,
  X,
  RotateCcw,
  Wrench,
  Plus,
  Search,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  BellRing,
  Globe,
  Tags,
  Users,
  MessageSquare,
  Images,
  Settings,
  Lock,
  CloudCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../../context/cmsContextObject';
import { evaluateBlogSEO, buildCanonicalUrl } from '../../lib/seoAudit';
import { isAdminUnlocked, lockAdmin } from '../../lib/adminAuth';
import { AdminPagesManager } from './AdminPagesManager';
import { AdminBlogsManager } from './AdminBlogsManager';
import { AdminRedirectsPanel } from './AdminRedirectsPanel';
import { AdminNavFooterPanel } from './AdminNavFooterPanel';
import { AdminServicesManager, AdminLeadsPanel } from './AdminServicesAndLeadsPanel';
import { AdminCategoriesPanel } from './AdminCategoriesPanel';
import { AdminAuthorsPanel } from './AdminAuthorsPanel';
import { AdminChatbotPopupPanel } from './AdminChatbotPopupPanel';
import { AdminMediaGuidePanel } from './AdminMediaGuidePanel';
import { AdminSiteSeoPanel } from './AdminSiteSeoPanel';
import { AdminSettingsPanel } from './AdminSettingsPanel';
import { AdminSiteHealth } from './AdminSiteHealth';
import { AdminPasscodeGate } from './AdminPasscodeGate';

type AdminTab =
  | 'dashboard'
  | 'pages'
  | 'blogs'
  | 'categories'
  | 'authors'
  | 'services'
  | 'chatbot'
  | 'redirects'
  | 'nav-footer'
  | 'site-seo'
  | 'media'
  | 'leads'
  | 'settings';

/**
 * Credential-gated admin shell (online Rank Voyage design): sign in with the
 * hardcoded admin credentials (src/lib/adminAuth.ts) to unlock the editor.
 */
export const AdminLayout: React.FC = () => {
  const [unlocked, setUnlocked] = useState<boolean>(() => isAdminUnlocked());
  if (!unlocked) {
    return <AdminPasscodeGate onUnlock={() => setUnlocked(true)} />;
  }
  return (
    <AdminWorkspace
      onLock={() => {
        lockAdmin();
        setUnlocked(false);
      }}
    />
  );
};

const AdminWorkspace: React.FC<{ onLock: () => void }> = ({ onLock }) => {
  const { cms, resetCmsToDefaults, triggerPopupNow } = useCMS();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = (searchParams.get('tab') as AdminTab) || 'dashboard';
  const initialEditId = searchParams.get('edit');
  const initialSub = searchParams.get('sub');
  const createTrigger = searchParams.get('create');

  // Active tab is derived from the URL (single source of truth), so browser
  // back/forward and deep links stay in sync without a syncing effect.
  const activeTab: AdminTab = initialTab;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    pages: true,
    blogs: true,
    'nav-footer': false,
  });
  const [newMenuOpen, setNewMenuOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const navigateAdmin = (params: Record<string, string>) => {
    const tab = (params.tab as AdminTab) || 'dashboard';
    setSidebarOpen(false);
    setNewMenuOpen(false);
    if (tab === 'dashboard' && Object.keys(params).length <= 1) {
      setSearchParams({});
    } else {
      setSearchParams(params);
    }
  };

  const toggleSubmenu = (key: string) => {
    if (collapsed) {
      setCollapsed(false);
      setExpandedGroups((prev) => ({ ...prev, [key]: true }));
      return;
    }
    setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 4200);
  };

  const blogAudits = useMemo(
    () => cms.blogs.map((b) => ({ blog: b, audit: evaluateBlogSEO(b) })),
    [cms.blogs]
  );

  const avgBlogScore =
    blogAudits.length > 0
      ? Math.round(
          blogAudits.reduce((sum, item) => sum + item.audit.score, 0) / blogAudits.length
        )
      : 100;

  const quickSearchResults = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { label: string; type: string; params: Record<string, string> }[] = [];

    cms.pages.forEach((p) => {
      if (
        p.internalName.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.seo.metaKeywords.toLowerCase().includes(q)
      ) {
        results.push({
          label: p.internalName,
          type: `Page (${p.slug})`,
          params: { tab: 'pages', edit: p.id },
        });
      }
    });

    cms.blogs.forEach((b) => {
      if (
        b.title.toLowerCase().includes(q) ||
        b.seo.focusKeyphrase.toLowerCase().includes(q)
      ) {
        results.push({
          label: b.title,
          type: 'Blog & 16-Check SEO',
          params: { tab: 'blogs', edit: b.id },
        });
      }
    });

    cms.redirects.forEach((r) => {
      if (r.sourcePath.toLowerCase().includes(q) || r.targetUrl.toLowerCase().includes(q)) {
        results.push({
          label: `${r.sourcePath} → ${r.targetUrl || '410 Gone'}`,
          type: `${r.statusCode} Redirect`,
          params: { tab: 'redirects' },
        });
      }
    });

    cms.categories.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q)) {
        results.push({
          label: c.name,
          type: 'Category',
          params: { tab: 'categories' },
        });
      }
    });

    cms.testimonials.forEach((t) => {
      if (t.clientName.toLowerCase().includes(q) || t.company.toLowerCase().includes(q)) {
        results.push({
          label: `${t.clientName} · ${t.company}`,
          type: 'Testimonial',
          params: { tab: 'services' },
        });
      }
    });

    [
      { label: 'Site Health', tab: 'dashboard' },
      { label: 'Site-Wide SEO Defaults', tab: 'site-seo' },
      { label: 'Media Guide & Image Index', tab: 'media' },
      { label: 'Settings, Export & Credentials', tab: 'settings' },
    ].forEach((entry) => {
      if (entry.label.toLowerCase().includes(q)) {
        results.push({ label: entry.label, type: 'Panel', params: { tab: entry.tab } });
      }
    });

    return results.slice(0, 8);
  }, [quickQuery, cms.pages, cms.blogs, cms.redirects, cms.categories, cms.testimonials]);

  const activeTabTitle: Record<AdminTab, string> = {
    dashboard: 'Agency Command Overview',
    pages: 'Pages & Comprehensive Page SEO',
    blogs: 'Blogs, E-E-A-T & 16-Check SEO Audit',
    categories: 'Blog Categories',
    authors: 'Authors & E-E-A-T Profiles',
    services: 'Services & Social Proof',
    chatbot: 'Chatbot & Popup',
    redirects: 'URL Redirection Panel',
    'nav-footer': 'Nav, Brand Subtext, Footer & Contact',
    'site-seo': 'Site-Wide SEO Defaults',
    media: 'Media Guide & Image Index',
    leads: 'FormSubmit Leads & Chatbot Inbox',
    settings: 'Settings, Export & Credentials',
  };

  // Ctrl/Cmd+K focuses the quick search, matching the old admin's global search habit.
  const quickSearchRef = useRef<HTMLInputElement>(null);
  const handleGlobalKeydown = useCallback((e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      quickSearchRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleGlobalKeydown);
    return () => window.removeEventListener('keydown', handleGlobalKeydown);
  }, [handleGlobalKeydown]);

  return (
    <div className="min-h-screen bg-[#F2F7FF] text-[#0B2240] flex flex-col">
      {/* Subtle Calm Blue-and-White Ambient Background Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(at 8% 12%, rgba(56, 189, 248, 0.14) 0px, transparent 45%), radial-gradient(at 92% 10%, rgba(29, 99, 237, 0.11) 0px, transparent 45%)',
        }}
      />

      {/* Curvy Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-white/95 backdrop-blur-xl text-[#0B2240] px-5 py-3 text-xs sm:text-sm font-bold shadow-[0_20px_50px_-12px_rgba(29,99,237,0.32)] border border-blue-200"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            </span>
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/* TOP WORDPRESS-STYLE FROSTED BLUE-AND-WHITE ADMIN BAR                */}
      {/* =================================================================== */}
      <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur-2xl border-b border-blue-100/90 px-4 sm:px-6 shadow-[0_8px_30px_-16px_rgba(11,34,64,0.10)] flex items-center justify-between gap-4">
        {/* Left: Mobile Menu + Brand + WP-style "+ New" Quick Action */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Toggle Admin Sidebar"
            className="lg:hidden inline-flex items-center justify-center rounded-2xl p-2 bg-blue-50 text-[#1D63ED] hover:bg-blue-100 transition cursor-pointer"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => navigateAdmin({ tab: 'dashboard' })}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D63ED] via-[#2584FF] to-[#38BDF8] text-white shadow-[0_8px_18px_-4px_rgba(29,99,237,0.45)] group-hover:scale-105 transition">
              <Compass className="w-4 h-4" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-extrabold tracking-tight text-[#0B2240] leading-none">
                {cms.navFooter.brandName}
              </div>
              <div className="text-[11px] font-semibold text-[#1D63ED] mt-0.5">
                WordPress-Style Studio
              </div>
            </div>
          </button>

          {/* WordPress-Style "+ New" Dropdown */}
          <div className="relative ml-1 sm:ml-3">
            <button
              type="button"
              onClick={() => setNewMenuOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-3.5 py-1.5 text-xs font-extrabold shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New</span>
              <ChevronDown className="w-3 h-3 opacity-80" />
            </button>

            <AnimatePresence>
              {newMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  className="absolute left-0 mt-2 w-52 rounded-3xl bg-white border border-blue-100 p-2 shadow-xl z-40"
                >
                  <button
                    type="button"
                    onClick={() =>
                      navigateAdmin({ tab: 'blogs', create: String(Date.now()) })
                    }
                    className="w-full flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-[#0B2240] hover:bg-blue-50 hover:text-[#1D63ED] transition cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[#1D63ED]" />
                    <span>+ New SEO Blog Post</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigateAdmin({ tab: 'pages', create: String(Date.now()) })
                    }
                    className="w-full flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-[#0B2240] hover:bg-blue-50 hover:text-[#1D63ED] transition cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#1D63ED]" />
                    <span>+ New Site Page</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAdmin({ tab: 'redirects' })}
                    className="w-full flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-[#0B2240] hover:bg-blue-50 hover:text-[#1D63ED] transition cursor-pointer"
                  >
                    <ArrowRightLeft className="w-4 h-4 text-[#1D63ED]" />
                    <span>+ New Redirect Rule</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center: Instant Quick-Jump Search */}
        <div className="relative hidden md:block flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            ref={quickSearchRef}
            type="text"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Quick-jump… (Ctrl+K) pages, blogs, categories, redirects"
            className="w-full rounded-full bg-[#F2F7FF] border border-blue-100/90 pl-10 pr-4 py-2 text-xs text-[#0B2240] placeholder:text-slate-400 focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
          />
          {quickQuery.trim() && (
            <div className="absolute left-0 right-0 mt-2 rounded-3xl bg-white border border-blue-100 p-2 shadow-2xl z-40">
              {quickSearchResults.length === 0 ? (
                <div className="px-4 py-3 text-xs text-slate-500">
                  No matching pages, blogs, or redirects.
                </div>
              ) : (
                quickSearchResults.map((res, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setQuickQuery('');
                      navigateAdmin(res.params);
                    }}
                    className="w-full flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left hover:bg-blue-50 transition cursor-pointer"
                  >
                    <span className="text-xs font-bold text-[#0B2240] truncate">
                      {res.label}
                    </span>
                    <span className="shrink-0 rounded-full bg-blue-50 text-[#1D63ED] px-2.5 py-0.5 text-[10px] font-bold">
                      {res.type}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Right: SEO Score Badge + Popup Preview + Live Website Link */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => navigateAdmin({ tab: 'blogs' })}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 text-xs font-extrabold text-emerald-700 hover:bg-emerald-100/70 transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Avg SEO: {avgBlogScore}/100</span>
          </button>

          <button
            type="button"
            onClick={() => {
              triggerPopupNow();
              notify('Popup session reset! Visit any public page to preview the 5s/50% modal.');
            }}
            title="Reset session dismissal for the 5s / 50% scroll popup"
            className="hidden xl:inline-flex items-center gap-1.5 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 px-3.5 py-1.5 text-xs font-bold text-sky-700 transition cursor-pointer"
          >
            <BellRing className="w-3.5 h-3.5" />
            <span>Reset Popup</span>
          </button>

          <span
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-[11px] font-bold text-emerald-700"
            title="All edits autosave to this browser's local storage"
          >
            <CloudCheck className="w-3.5 h-3.5" />
            <span>Auto-saved locally</span>
          </span>

          <button
            type="button"
            onClick={onLock}
            title="Lock the admin editor (requires signing in again)"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0B2240] hover:bg-[#132F55] text-white px-3.5 py-1.5 text-xs font-bold transition cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>

          <Link
            to="/"
            className="rv-pill-btn inline-flex items-center gap-1.5 bg-white hover:bg-blue-50 text-[#1D63ED] border border-blue-200 px-4 py-1.5 text-xs font-extrabold shadow-xs"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Visit Live Site</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </header>

      {/* =================================================================== */}
      {/* BODY: WORDPRESS-STYLE VERTICAL SIDEBAR + CURVY WORKSPACE CANVAS     */}
      {/* =================================================================== */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row max-w-[1600px] w-full mx-auto px-3 sm:px-5 py-4 gap-5 items-start">
        {/* Smooth, Curvy Light Blue-and-White WordPress-Style Vertical Sidebar */}
        <aside
          aria-label="WordPress-Style Admin Sidebar"
          className={`${
            sidebarOpen ? 'flex' : 'hidden'
          } lg:flex flex-col justify-between shrink-0 w-full ${
            collapsed ? 'lg:w-20' : 'lg:w-72'
          } rounded-[30px] bg-white/95 backdrop-blur-2xl border border-blue-100/90 p-3.5 shadow-[0_20px_50px_-20px_rgba(29,99,237,0.14)] lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] overflow-y-auto transition-all duration-300`}
        >
          <div className="space-y-5">
            {/* Group 1: Overview */}
            <div>
              {!collapsed && (
                <div className="px-3 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Command Center
                </div>
              )}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'dashboard' })}
                title="Dashboard"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Dashboard</span>}
                </span>
              </button>
            </div>

            {/* Group 2: Content & SEO (Expandable WP-style Menus!) */}
            <div className="space-y-1">
              {!collapsed && (
                <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Content &amp; 16-Check SEO
                </div>
              )}

              {/* PAGES MENU + SUBMENU */}
              <div>
                <div
                  className={`flex items-center rounded-2xl transition-all ${
                    activeTab === 'pages'
                      ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                      : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => navigateAdmin({ tab: 'pages' })}
                    title="Pages & Page SEO"
                    className={`flex-1 flex items-center ${
                      collapsed ? 'justify-center px-2' : 'justify-between pl-3.5 pr-2'
                    } py-2.5 text-xs sm:text-[13px] font-bold cursor-pointer`}
                  >
                    <span className="flex items-center gap-3">
                      <FileText className="w-4 h-4 shrink-0" />
                      {!collapsed && <span>Pages</span>}
                    </span>
                    {!collapsed && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                          activeTab === 'pages'
                            ? 'bg-white/25 text-white'
                            : 'bg-blue-50 text-[#1D63ED]'
                        }`}
                      >
                        {cms.pages.length}
                      </span>
                    )}
                  </button>
                  {!collapsed && (
                    <button
                      type="button"
                      onClick={() => toggleSubmenu('pages')}
                      aria-label="Toggle Pages Submenu"
                      className="p-2 mr-1 rounded-xl opacity-80 hover:opacity-100 cursor-pointer"
                    >
                      {expandedGroups.pages ? (
                        <ChevronDown className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {!collapsed && expandedGroups.pages && (
                  <div className="mt-1.5 ml-4 pl-3 border-l-2 border-blue-100 space-y-1">
                    <button
                      type="button"
                      onClick={() => navigateAdmin({ tab: 'pages' })}
                      className={`w-full text-left rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        activeTab === 'pages' && !initialEditId
                          ? 'bg-blue-50 text-[#1D63ED] font-bold'
                          : 'text-slate-600 hover:text-[#1D63ED] hover:bg-blue-50/50'
                      }`}
                    >
                      All Pages ({cms.pages.length})
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigateAdmin({ tab: 'pages', create: String(Date.now()) })
                      }
                      className="w-full text-left rounded-xl px-3 py-1.5 text-xs font-bold text-[#1D63ED] hover:bg-blue-50/70 transition cursor-pointer"
                    >
                      + Add New Page
                    </button>
                    {cms.pages.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => navigateAdmin({ tab: 'pages', edit: p.id })}
                        className={`w-full flex items-center justify-between rounded-xl px-3 py-1.5 text-xs transition cursor-pointer ${
                          activeTab === 'pages' && initialEditId === p.id
                            ? 'bg-blue-100/80 text-[#1D63ED] font-bold'
                            : 'text-slate-500 hover:text-[#0B2240] hover:bg-blue-50/40'
                        }`}
                      >
                        <span className="truncate">{p.internalName}</span>
                        <span className="text-[10px] font-mono opacity-75">{p.slug}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* BLOGS MENU + SUBMENU */}
              <div>
                <div
                  className={`flex items-center rounded-2xl transition-all ${
                    activeTab === 'blogs'
                      ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                      : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => navigateAdmin({ tab: 'blogs' })}
                    title="Blogs & 16-Check SEO Audit"
                    className={`flex-1 flex items-center ${
                      collapsed ? 'justify-center px-2' : 'justify-between pl-3.5 pr-2'
                    } py-2.5 text-xs sm:text-[13px] font-bold cursor-pointer`}
                  >
                    <span className="flex items-center gap-3">
                      <BookOpen className="w-4 h-4 shrink-0" />
                      {!collapsed && <span>Blogs &amp; SEO</span>}
                    </span>
                    {!collapsed && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                          activeTab === 'blogs'
                            ? 'bg-white/25 text-white'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {cms.blogs.length} · {avgBlogScore}%
                      </span>
                    )}
                  </button>
                  {!collapsed && (
                    <button
                      type="button"
                      onClick={() => toggleSubmenu('blogs')}
                      aria-label="Toggle Blogs Submenu"
                      className="p-2 mr-1 rounded-xl opacity-80 hover:opacity-100 cursor-pointer"
                    >
                      {expandedGroups.blogs ? (
                        <ChevronDown className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {!collapsed && expandedGroups.blogs && (
                  <div className="mt-1.5 ml-4 pl-3 border-l-2 border-blue-100 space-y-1">
                    <button
                      type="button"
                      onClick={() => navigateAdmin({ tab: 'blogs' })}
                      className={`w-full text-left rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        activeTab === 'blogs' && !initialEditId
                          ? 'bg-blue-50 text-[#1D63ED] font-bold'
                          : 'text-slate-600 hover:text-[#1D63ED] hover:bg-blue-50/50'
                      }`}
                    >
                      All Blog Posts ({cms.blogs.length})
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigateAdmin({ tab: 'blogs', create: String(Date.now()) })
                      }
                      className="w-full text-left rounded-xl px-3 py-1.5 text-xs font-bold text-[#1D63ED] hover:bg-blue-50/70 transition cursor-pointer"
                    >
                      + Add New Blog Post
                    </button>
                    {blogAudits.map(({ blog, audit }) => (
                      <button
                        key={blog.id}
                        type="button"
                        onClick={() => navigateAdmin({ tab: 'blogs', edit: blog.id })}
                        className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-xs transition cursor-pointer ${
                          activeTab === 'blogs' && initialEditId === blog.id
                            ? 'bg-blue-100/80 text-[#1D63ED] font-bold'
                            : 'text-slate-500 hover:text-[#0B2240] hover:bg-blue-50/40'
                        }`}
                      >
                        <span className="truncate">{blog.title}</span>
                        <span
                          className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-mono font-bold ${
                            audit.score >= 88
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {audit.score}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* SERVICES & PROOF */}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'services' })}
                title="Services & Proof"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'services'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Layers className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Services &amp; Proof</span>}
                </span>
                {!collapsed && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                      activeTab === 'services'
                        ? 'bg-white/25 text-white'
                        : 'bg-blue-50 text-[#1D63ED]'
                    }`}
                  >
                    {cms.services.length}
                  </span>
                )}
              </button>

              {/* CATEGORIES MENU */}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'categories' })}
                title="Blog Categories"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'categories'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Tags className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Categories</span>}
                </span>
                {!collapsed && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                      activeTab === 'categories' ? 'bg-white/25 text-white' : 'bg-blue-50 text-[#1D63ED]'
                    }`}
                  >
                    {cms.categories.length}
                  </span>
                )}
              </button>

              {/* AUTHORS MENU */}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'authors' })}
                title="Authors & E-E-A-T Profiles"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'authors'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Users className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Authors</span>}
                </span>
                {!collapsed && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                      activeTab === 'authors' ? 'bg-white/25 text-white' : 'bg-blue-50 text-[#1D63ED]'
                    }`}
                  >
                    {cms.authors.length}
                  </span>
                )}
              </button>

              {/* CHATBOT & POPUP MENU */}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'chatbot' })}
                title="Chatbot & Popup"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'chatbot'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Chatbot &amp; Popup</span>}
                </span>
                {!collapsed && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                      activeTab === 'chatbot' ? 'bg-white/25 text-white' : 'bg-blue-50 text-[#1D63ED]'
                    }`}
                  >
                    {cms.chatbot.questions.length}
                  </span>
                )}
              </button>
            </div>

            {/* Group 3: Technical Routing & Site Settings */}
            <div className="space-y-1">
              {!collapsed && (
                <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Routing &amp; Site Governance
                </div>
              )}

              {/* REDIRECTION PANEL */}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'redirects' })}
                title="Redirection Panel"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'redirects'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <ArrowRightLeft className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Redirection Panel</span>}
                </span>
                {!collapsed && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                      activeTab === 'redirects'
                        ? 'bg-white/25 text-white'
                        : 'bg-blue-50 text-[#1D63ED]'
                    }`}
                  >
                    {cms.redirects.filter((r) => r.active).length}
                  </span>
                )}
              </button>

              {/* NAV & FOOTER + SUBMENU */}
              <div>
                <div
                  className={`flex items-center rounded-2xl transition-all ${
                    activeTab === 'nav-footer'
                      ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                      : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => navigateAdmin({ tab: 'nav-footer', sub: 'navbar' })}
                    title="Nav & Footer"
                    className={`flex-1 flex items-center ${
                      collapsed ? 'justify-center px-2' : 'justify-between pl-3.5 pr-2'
                    } py-2.5 text-xs sm:text-[13px] font-bold cursor-pointer`}
                  >
                    <span className="flex items-center gap-3">
                      <Compass className="w-4 h-4 shrink-0" />
                      {!collapsed && <span>Nav &amp; Footer</span>}
                    </span>
                  </button>
                  {!collapsed && (
                    <button
                      type="button"
                      onClick={() => toggleSubmenu('nav-footer')}
                      aria-label="Toggle Nav & Footer Submenu"
                      className="p-2 mr-1 rounded-xl opacity-80 hover:opacity-100 cursor-pointer"
                    >
                      {expandedGroups['nav-footer'] ? (
                        <ChevronDown className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {!collapsed && (expandedGroups['nav-footer'] || activeTab === 'nav-footer') && (
                  <div className="mt-1.5 ml-4 pl-3 border-l-2 border-blue-100 space-y-1">
                    <button
                      type="button"
                      onClick={() => navigateAdmin({ tab: 'nav-footer', sub: 'navbar' })}
                      className={`w-full text-left rounded-xl px-3 py-1.5 text-xs transition cursor-pointer ${
                        activeTab === 'nav-footer' && (!initialSub || initialSub === 'navbar')
                          ? 'bg-blue-50 text-[#1D63ED] font-bold'
                          : 'text-slate-600 hover:text-[#1D63ED] hover:bg-blue-50/50'
                      }`}
                    >
                      Navbar &amp; Brand Subtext
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateAdmin({ tab: 'nav-footer', sub: 'footer' })}
                      className={`w-full text-left rounded-xl px-3 py-1.5 text-xs transition cursor-pointer ${
                        activeTab === 'nav-footer' && initialSub === 'footer'
                          ? 'bg-blue-50 text-[#1D63ED] font-bold'
                          : 'text-slate-600 hover:text-[#1D63ED] hover:bg-blue-50/50'
                      }`}
                    >
                      Footer &amp; Independent Nav
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateAdmin({ tab: 'nav-footer', sub: 'contact' })}
                      className={`w-full text-left rounded-xl px-3 py-1.5 text-xs transition cursor-pointer ${
                        activeTab === 'nav-footer' && initialSub === 'contact'
                          ? 'bg-blue-50 text-[#1D63ED] font-bold'
                          : 'text-slate-600 hover:text-[#1D63ED] hover:bg-blue-50/50'
                      }`}
                    >
                      Contact, FormSubmit &amp; Popup
                    </button>
                  </div>
                )}
              </div>

              {/* FORMSUBMIT LEADS */}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'leads' })}
                title="FormSubmit Leads"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'leads'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Inbox className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>FormSubmit Leads</span>}
                </span>
                {!collapsed && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                      activeTab === 'leads'
                        ? 'bg-white/25 text-white'
                        : 'bg-sky-50 text-sky-700'
                    }`}
                  >
                    {cms.leads.length}
                  </span>
                )}
              </button>

              {/* SITE-WIDE SEO MENU */}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'site-seo' })}
                title="Site-Wide SEO Defaults"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'site-seo'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Globe className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Site SEO</span>}
                </span>
              </button>

              {/* MEDIA GUIDE MENU */}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'media' })}
                title="Media Guide & Image Index"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'media'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Images className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Media Guide</span>}
                </span>
              </button>

              {/* SETTINGS MENU */}
              <button
                type="button"
                onClick={() => navigateAdmin({ tab: 'settings' })}
                title="Settings, Export & Credentials"
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-2xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === 'settings'
                    ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_10px_24px_-6px_rgba(29,99,237,0.45)]'
                    : 'text-[#0B2240] hover:bg-blue-50/80 hover:text-[#1D63ED]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Settings className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Settings</span>}
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Sidebar Controls: Collapse Menu + Two-Step Factory Reset */}
          <div className="pt-4 mt-6 border-t border-blue-100/80 space-y-2">
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              className="hidden lg:flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-50/60 hover:bg-blue-100/70 text-[#1D63ED] py-2 px-3 text-xs font-bold transition cursor-pointer"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <>
                  <PanelLeftClose className="w-4 h-4" />
                  <span>Collapse Menu</span>
                </>
              )}
            </button>

            {!collapsed && (
              <>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="w-full flex items-center justify-center gap-1.5 rounded-2xl bg-slate-50 hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-slate-200/70 hover:border-rose-200 py-2 px-3 text-[11px] font-semibold transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Demo Content</span>
                  </button>
                ) : (
                  <div className="rounded-2xl bg-rose-50 border border-rose-200 p-2.5 text-center space-y-2">
                    <div className="text-[11px] font-bold text-rose-800">
                      Restore factory Rank Voyage demo data?
                    </div>
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          resetCmsToDefaults();
                          setConfirmReset(false);
                          notify('Factory Rank Voyage demo content restored!');
                        }}
                        className="rounded-full bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 text-[11px] font-bold cursor-pointer"
                      >
                        Yes, Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="rounded-full bg-white text-slate-600 border border-slate-200 px-3 py-1 text-[11px] font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </aside>

        {/* ================================================================= */}
        {/* MAIN CURVY BLUE-AND-WHITE WORKSPACE                               */}
        {/* ================================================================= */}
        <main className="flex-1 min-w-0 w-full space-y-6 pb-12">
          {/* Breadcrumb Context Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <span>{cms.navFooter.brandName} CMS</span>
              <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[#1D63ED] font-bold">{activeTabTitle[activeTab]}</span>
            </div>
            <div className="text-[11px] text-slate-400 font-medium">
              Two-step delete safety &amp; drag-to-reorder active across all lists
            </div>
          </div>

          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Calm Light-Blue & White Welcome Hero Card */}
              <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-white via-[#F4F9FF] to-[#E6F2FF] border border-blue-200/80 p-7 sm:p-9 shadow-[0_22px_50px_-18px_rgba(29,99,237,0.14)]">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-[#1D63ED]/12 to-[#38BDF8]/18 blur-2xl" />
                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2.5 max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 border border-blue-200 px-3.5 py-1 text-xs font-extrabold text-[#1D63ED]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Calm, Curvy WordPress-Style CMS
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2240]">
                      Welcome aboard, {cms.navFooter.brandName} Team
                    </h1>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Every page and blog has its own edit screen with comprehensive SEO metadata,
                      automatic canonicals, and distinct keywords. Drag any item to reorder, and
                      rely on two-step confirmation before anything is ever deleted.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        navigateAdmin({ tab: 'blogs', create: String(Date.now()) })
                      }
                      className="rv-pill-btn inline-flex items-center gap-1.5 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-5 py-3 text-xs font-extrabold shadow-[0_12px_26px_-6px_rgba(29,99,237,0.48)] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>New SEO Blog</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateAdmin({ tab: 'nav-footer', sub: 'contact' })}
                      className="rv-pill-btn inline-flex items-center gap-1.5 bg-white hover:bg-blue-50 text-[#0B2240] border border-blue-200 px-5 py-3 text-xs font-extrabold shadow-xs cursor-pointer"
                    >
                      <span>Configure Placeholders</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 4 Sculpted Blue-and-White KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <button
                  type="button"
                  onClick={() => navigateAdmin({ tab: 'pages' })}
                  className="rv-card rv-card-hover p-6 text-left cursor-pointer flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Site Pages
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#1D63ED]">
                      <FileText className="w-5 h-5" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="text-3xl font-extrabold text-[#0B2240]">
                      {cms.pages.length}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#1D63ED]">
                      Per-page edit &amp; auto canonicals →
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navigateAdmin({ tab: 'blogs' })}
                  className="rv-card rv-card-hover p-6 text-left cursor-pointer flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      16-Check Blog SEO
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                      <BookOpen className="w-5 h-5" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="text-3xl font-extrabold text-emerald-600">
                      {avgBlogScore}/100
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#1D63ED]">
                      {cms.blogs.length} E-E-A-T articles audited →
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navigateAdmin({ tab: 'redirects' })}
                  className="rv-card rv-card-hover p-6 text-left cursor-pointer flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Active Redirects
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                      <ArrowRightLeft className="w-5 h-5" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="text-3xl font-extrabold text-[#0B2240]">
                      {cms.redirects.filter((r) => r.active).length}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#1D63ED]">
                      301, 302, 307 &amp; 410 rules →
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navigateAdmin({ tab: 'leads' })}
                  className="rv-card rv-card-hover p-6 text-left cursor-pointer flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      FormSubmit Inbox
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                      <Inbox className="w-5 h-5" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="text-3xl font-extrabold text-[#0B2240]">
                      {cms.leads.length}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#1D63ED]">
                      Chatbot, Popup &amp; Hire leads →
                    </div>
                  </div>
                </button>
              </div>

              {/* Site Health checks (SEO scores, internal links, cannibalization, alt/meta) */}
              <AdminSiteHealth />

              {/* Two-Column Overview: 16-Check Blog Audit Health + Page SEO & Canonical Matrix */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                {/* Left 7 Cols: 16-Check Blog SEO Health */}
                <div className="xl:col-span-7 rounded-[30px] bg-white border border-blue-100 p-6 sm:p-7 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-blue-50">
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0B2240]">
                        Per-Blog 16-Check SEO Audit Snapshot
                      </h2>
                      <p className="text-xs text-slate-500">
                        Open any post to inspect all 16 checks and its "Fix These First" queue.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateAdmin({ tab: 'blogs' })}
                      className="rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                    >
                      All Blogs →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {blogAudits.map(({ blog, audit }) => (
                      <div
                        key={blog.id}
                        className="rounded-2xl bg-[#F8FBFF] hover:bg-blue-50/60 border border-blue-100/80 p-4 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-1.5 flex-1">
                          <div className="font-bold text-sm text-[#0B2240] truncate">
                            {blog.title}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                            <span>
                              Keyphrase:{' '}
                              <code className="text-[#1D63ED] font-semibold">
                                {blog.seo.focusKeyphrase}
                              </code>
                            </span>
                            <span>· {audit.passedCount}/16 Passed</span>
                          </div>
                          <div className="h-1.5 w-full max-w-xs rounded-full bg-blue-100 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                audit.score >= 88 ? 'bg-emerald-500' : 'bg-amber-500'
                              }`}
                              style={{ width: `${audit.score}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          {audit.fixTheseFirst.length > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                              <Wrench className="w-3 h-3" />
                              {audit.fixTheseFirst.length} Fix First
                            </span>
                          )}
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                              audit.score >= 88
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                          >
                            {audit.score}/100
                          </span>
                          <button
                            type="button"
                            onClick={() => navigateAdmin({ tab: 'blogs', edit: blog.id })}
                            className="rounded-full bg-[#1D63ED] hover:bg-blue-700 text-white px-3.5 py-1.5 text-xs font-bold transition cursor-pointer"
                          >
                            Audit →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right 5 Cols: Page Canonicals & Distinct Meta Keywords Matrix */}
                <div className="xl:col-span-5 rounded-[30px] bg-white border border-blue-100 p-6 sm:p-7 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-blue-50">
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0B2240]">
                        Page SEO &amp; Auto Canonicals
                      </h2>
                      <p className="text-xs text-slate-500">
                        Distinct meta keywords &amp; canonicals per route.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateAdmin({ tab: 'pages' })}
                      className="rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                    >
                      All Pages →
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {cms.pages.map((p) => {
                      const can = buildCanonicalUrl(
                        cms.navFooter.contact.canonicalBaseUrl,
                        p.slug,
                        p.seo.canonicalOverride
                      );
                      const kwCount = p.seo.metaKeywords
                        .split(',')
                        .map((k) => k.trim())
                        .filter(Boolean).length;
                      return (
                        <div
                          key={p.id}
                          className="rounded-2xl bg-[#F8FBFF] border border-blue-100/80 p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs sm:text-sm text-[#0B2240]">
                                {p.internalName}
                              </span>
                              <span className="rounded-full bg-blue-50 text-[#1D63ED] px-2 py-0.5 text-[10px] font-bold">
                                {kwCount} keywords
                              </span>
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                              {can}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => navigateAdmin({ tab: 'pages', edit: p.id })}
                            className="shrink-0 rounded-full bg-white hover:bg-[#1D63ED] text-[#1D63ED] hover:text-white border border-blue-200 px-3 py-1.5 text-xs font-bold transition cursor-pointer"
                          >
                            Edit SEO
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pages' && (
            <AdminPagesManager
              initialEditId={initialEditId}
              createTrigger={createTrigger}
              onNotify={notify}
            />
          )}

          {activeTab === 'blogs' && (
            <AdminBlogsManager
              initialEditId={initialEditId}
              createTrigger={createTrigger}
              onNotify={notify}
            />
          )}

          {activeTab === 'services' && <AdminServicesManager onNotify={notify} />}

          {activeTab === 'redirects' && <AdminRedirectsPanel onNotify={notify} />}

          {activeTab === 'nav-footer' && (
            <AdminNavFooterPanel initialSubTab={initialSub} onNotify={notify} />
          )}

          {activeTab === 'leads' && <AdminLeadsPanel onNotify={notify} />}

          {activeTab === 'categories' && <AdminCategoriesPanel onNotify={notify} />}

          {activeTab === 'authors' && <AdminAuthorsPanel onNotify={notify} />}

          {activeTab === 'chatbot' && <AdminChatbotPopupPanel onNotify={notify} />}

          {activeTab === 'site-seo' && <AdminSiteSeoPanel onNotify={notify} />}

          {activeTab === 'media' && <AdminMediaGuidePanel />}

          {activeTab === 'settings' && <AdminSettingsPanel onLock={onLock} onNotify={notify} />}
        </main>
      </div>
    </div>
  );
};
