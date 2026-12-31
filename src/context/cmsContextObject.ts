import { createContext, useContext } from 'react';
import {
  CMSState,
  PageData,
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

export interface CMSContextValue {
  cms: CMSState;
  snapshots: CmsSnapshot[];
  storageUsedBytes: number;
  showImageSpecs: boolean;
  setShowImageSpecs: (v: boolean) => void;
  popupResetCounter: number;
  triggerPopupNow: () => void;
  // Pages
  updatePage: (page: PageData) => void;
  addPage: (page: PageData) => void;
  deletePage: (id: string) => void;
  reorderPages: (pages: PageData[]) => void;
  // Blogs
  updateBlog: (blog: BlogPost) => void;
  addBlog: (blog: BlogPost) => void;
  deleteBlog: (id: string) => void;
  reorderBlogs: (blogs: BlogPost[]) => void;
  // Services, Pricing, Testimonials, Stats
  updateServices: (services: ServiceItem[]) => void;
  updatePricingTiers: (tiers: PricingTier[]) => void;
  updateTestimonials: (items: TestimonialItem[]) => void;
  updateStats: (stats: StatItem[]) => void;
  // Categories
  upsertCategory: (category: BlogCategory) => void;
  deleteCategory: (id: string) => void;
  renameCategory: (id: string, newName: string) => number;
  // Authors
  upsertAuthor: (author: AuthorEEAT) => void;
  deleteAuthor: (id: string) => void;
  // Chatbot & Site SEO
  updateChatbot: (chatbot: ChatbotConfig) => void;
  updateSiteSeo: (siteSeo: SiteGlobalSEO) => void;
  // Redirects
  updateRedirects: (redirects: RedirectRule[]) => void;
  incrementRedirectHit: (id: string) => void;
  // Nav & Footer
  updateNavFooter: (config: NavAndFooterConfig) => void;
  // Leads
  addLead: (lead: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
  updateLeads: (leads: LeadSubmission[]) => void;
  // Import / export / snapshots / reset
  exportCmsJson: () => string;
  importCmsJson: (raw: string) => { ok: boolean; error?: string };
  restoreSnapshot: (id: string) => boolean;
  deleteSnapshot: (id: string) => void;
  resetCmsToDefaults: () => void;
}

export const CMSContext = createContext<CMSContextValue | undefined>(undefined);

export function useCMS() {
  const ctx = useContext(CMSContext);
  if (!ctx) throw new Error('useCMS must be used inside CMSProvider');
  return ctx;
}