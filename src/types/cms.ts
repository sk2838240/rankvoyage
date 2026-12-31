export interface PageSEO {
  focusKeyphrase: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string; // comma-separated distinct keywords per page/blog
  canonicalOverride?: string; // empty = automatic canonical
  robotsIndex: boolean;
  robotsFollow: boolean;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: 'summary_large_image' | 'summary';
  schemaType: 'MarketingAgency' | 'WebPage' | 'Service' | 'ContactPage' | 'CollectionPage';
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ServiceProcessStep {
  id: string;
  label?: string;
  title: string;
  text: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  badge: string;
  shortDesc: string;
  deliverables: string[];
  outcomeMetric: string;
  iconName: string;
  // Service detail page (/services/:slug)
  priceFrom: string;
  heroImage: string;
  overview: string;
  included: { id: string; title: string; text: string }[];
  process: ServiceProcessStep[];
  faqs: FAQItem[];
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: string;
  cadenceNote: string;
  highlighted: boolean;
  features: string[];
  ctaText: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  company: string;
  resultPill: string;
  rating: 1 | 2 | 3 | 4 | 5;
  featured: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export type SectionType =
  | 'text'
  | 'featureCards'
  | 'imageChecklist'
  | 'processSteps'
  | 'faq'
  | 'servicesGrid'
  | 'blogPosts'
  | 'stats'
  | 'testimonials'
  | 'cta'
  | 'contactForm'
  | 'hireForm';

interface SectionBase {
  id: string;
  type: SectionType;
  eyebrow?: string;
  heading: string;
  supportingText?: string;
}

export interface TextSection extends SectionBase {
  type: 'text';
  body: string;
}

export interface FeatureCardsSection extends SectionBase {
  type: 'featureCards';
  items: { id: string; badge?: string; title: string; text: string; iconName?: string }[];
}

export interface ImageChecklistSection extends SectionBase {
  type: 'imageChecklist';
  image: string;
  imageAlt: string;
  checklist: { id: string; text: string }[];
}

export interface ProcessStepsSection extends SectionBase {
  type: 'processSteps';
  steps: { id: string; label?: string; title: string; text: string }[];
}

export interface FaqSection extends SectionBase {
  type: 'faq';
  items: FAQItem[];
}

export interface ServicesGridSection extends SectionBase {
  type: 'servicesGrid';
}

export interface BlogPostsSection extends SectionBase {
  type: 'blogPosts';
  limit: number;
}

export interface StatsSection extends SectionBase {
  type: 'stats';
}

export interface TestimonialsSection extends SectionBase {
  type: 'testimonials';
  limit: number;
}

export interface CtaSection extends SectionBase {
  type: 'cta';
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

export interface ContactFormSection extends SectionBase {
  type: 'contactForm';
}

export interface HireFormSection extends SectionBase {
  type: 'hireForm';
}

export type PageSection =
  | TextSection
  | FeatureCardsSection
  | ImageChecklistSection
  | ProcessStepsSection
  | FaqSection
  | ServicesGridSection
  | BlogPostsSection
  | StatsSection
  | TestimonialsSection
  | CtaSection
  | ContactFormSection
  | HireFormSection;

export interface PageData {
  id: string;
  slug: string; // '/', '/blogs', '/services', '/contact', '/hire-us', or custom '/...'
  internalName: string;
  isSystemPage: boolean;
  heroBadge: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageSpec: string; // e.g., "1536×1024px (3:2) · Calm 3D Azure & White Illustration"
  sections: PageSection[];
  faqs: FAQItem[];
  seo: PageSEO;
  updatedAt: string;
}

export interface AuthorEEAT {
  id: string;
  name: string;
  role: string;
  experienceYears: string;
  credentials: string[];
  bio: string;
  avatarUrl: string;
  avatarSpec: string;
  linkedinUrl: string;
  twitterUrl: string;
  searchCentralUrl: string;
  reviewedByName: string;
  reviewedByRole: string;
  officialSourceUrl: string;
  officialSourceLabel: string;
}

export interface BlogCitation {
  id: string;
  title: string;
  publisher: string;
  url: string;
  accessedDate: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  featuredImage: string;
  featuredImageAlt: string;
  featuredImageSpec: string;
  excerpt: string;
  content: string; // markdown-style (## H2, ### H3, links, lists) or rich-text HTML when contentFormat = 'richtext'
  contentFormat: 'markdown' | 'richtext';
  keyTakeaways: { id: string; text: string }[];
  faqs: FAQItem[];
  citations: BlogCitation[];
  author: AuthorEEAT;
  seo: PageSEO;
  featured: boolean;
  status: 'published' | 'draft';
  scheduledDate?: string; // future date hides the post until then
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface RedirectRule {
  id: string;
  sourcePath: string;
  targetUrl: string;
  statusCode: '301' | '302' | '307' | '410';
  active: boolean;
  notes: string;
  hits: number;
  createdAt: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  path: string;
  isButton: boolean;
  visible: boolean;
  openInNewTab: boolean;
}

export interface FooterLinkItem {
  id: string;
  label: string;
  path: string;
  openInNewTab: boolean;
}

export interface FooterColumn {
  id: string;
  heading: string;
  links: FooterLinkItem[];
}

export interface ContactSettings {
  formSubmitEmail: string; // placeholder until user provides real email
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  publicEmail: string;
  officeAddress: string;
  workingHours: string;
  canonicalBaseUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
}

export interface PopupSettings {
  enabled: boolean;
  delaySeconds: number;
  scrollPercent: number;
  headline: string;
  subtext: string;
  ctaLabel: string;
}

export interface NavAndFooterConfig {
  brandName: string;
  brandSubtext: string;
  navbarLinks: NavLinkItem[];
  footerTagline: string;
  footerCopyright: string;
  footerNotes: string;
  footerColumns: FooterColumn[];
  contact: ContactSettings;
  popup: PopupSettings;
}

export type ChatbotQuestionType = 'text' | 'email' | 'phone' | 'choice';

export interface ChatbotQuestion {
  id: string;
  question: string;
  fieldName: string; // field name used in the lead email
  type: ChatbotQuestionType;
  choices: string[]; // comma-separated choices when type = 'choice'
  optional: boolean;
}

export interface ChatbotConfig {
  assistantName: string;
  greeting: string;
  successMessage: string;
  questions: ChatbotQuestion[];
}

export interface LeadSubmission {
  id: string;
  source: 'Chatbot' | 'Popup' | 'Contact Page' | 'Hire Us Proposal' | 'Newsletter' | 'Section Form';
  visitorName: string;
  businessName: string;
  email: string;
  phoneOrWhatsapp: string;
  websiteUrl: string;
  serviceInterest: string;
  budgetRange: string;
  message: string;
  /** Extra answers from configurable chatbot questions that map to no fixed field. */
  customAnswers: { label: string; value: string }[];
  deliveryMode: 'formsubmit-live' | 'placeholder-preview' | 'honeypot';
  createdAt: string;
}

export interface SiteGlobalSEO {
  siteName: string;
  titleSuffix: string;
  canonicalBaseOrigin: string; // empty = auto window.location.origin
  autoStripQueryParams: boolean;
  autoStripTrailingSlash: boolean;
  forceLowercaseCanonical: boolean;
  defaultOgImage: string;
  globalDescription: string;
  globalKeywords: string[];
  schemaPriceRange: string;
}

export interface GoogleRankingIncident {
  id: string;
  name: string;
  type: 'Core Update' | 'Spam Update' | 'Discover Update';
  status: 'Rolling Out / Preannounced' | 'Completed';
  startDate: string;
  endDate: string;
  durationLabel: string;
  summary: string;
  incidentUrl: string;
}

export interface CmsSnapshot {
  id: string;
  createdAt: string;
  sizeBytes: number;
  state: CMSState;
}

export interface CMSState {
  pages: PageData[];
  blogs: BlogPost[];
  services: ServiceItem[];
  pricingTiers: PricingTier[];
  testimonials: TestimonialItem[];
  stats: StatItem[];
  categories: BlogCategory[];
  authors: AuthorEEAT[];
  chatbot: ChatbotConfig;
  siteSeo: SiteGlobalSEO;
  redirects: RedirectRule[];
  navFooter: NavAndFooterConfig;
  leads: LeadSubmission[];
}