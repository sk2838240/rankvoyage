import type { CMSState, AuthorEEAT, BlogCategory, ChatbotConfig, SiteGlobalSEO } from '../types/cms';
import { GOOGLE_STATUS_HISTORY_URL } from './googleRankingHistory.ts';

const ELENA_AUTHOR: AuthorEEAT = {
  id: 'author-elena',
  name: 'Elena Vance, M.S.',
  role: 'Principal Search Architect & Co-Founder at Rank Voyage',
  experienceYears: '13+ Years in Technical & Enterprise SEO',
  credentials: [
    '13+ Yrs Core Update Recovery',
    'Ex-Enterprise Search Lead (SaaS & FinTech)',
    'Schema.org & Entity Graph Specialist',
  ],
  bio: 'Elena Vance leads algorithmic resilience and technical search architecture at Rank Voyage. Over the past 13 years, she has guided 140+ B2B, SaaS, and eCommerce brands through every major Google Core, Helpful Content, and Spam update using calm, evidence-backed engineering.',
  avatarUrl: '/images/author-elena.svg',
  avatarSpec: '400×400px (1:1 Square) · Bright Studio Portrait',
  linkedinUrl: 'https://www.linkedin.com',
  twitterUrl: 'https://x.com',
  searchCentralUrl: GOOGLE_STATUS_HISTORY_URL,
  reviewedByName: 'Marcus Sterling',
  reviewedByRole: 'Head of Content E-E-A-T & Analytics, Rank Voyage',
  officialSourceUrl: GOOGLE_STATUS_HISTORY_URL,
  officialSourceLabel: 'Google Search Status Dashboard — Official Ranking History',
};

const MARCUS_AUTHOR: AuthorEEAT = {
  id: 'author-marcus',
  name: 'Marcus Sterling',
  role: 'Head of Content E-E-A-T & Organic Growth at Rank Voyage',
  experienceYears: '11+ Years in Editorial SEO & Digital PR',
  credentials: [
    '11+ Yrs Editorial & E-E-A-T Strategy',
    'Google Search Status Analyst',
    '220+ Content Engines Scaled',
  ],
  bio: 'Marcus Sterling oversees E-E-A-T content ecosystems, digital PR authority, and multi-surface Discover visibility at Rank Voyage. He specializes in turning complex search intent into comfortable, high-converting buyer journeys that compound across algorithm cycles.',
  avatarUrl: '/images/author-marcus.svg',
  avatarSpec: '400×400px (1:1 Square) · Bright Studio Portrait',
  linkedinUrl: 'https://www.linkedin.com',
  twitterUrl: 'https://x.com',
  searchCentralUrl: GOOGLE_STATUS_HISTORY_URL,
  reviewedByName: 'Elena Vance, M.S.',
  reviewedByRole: 'Principal Search Architect, Rank Voyage',
  officialSourceUrl: GOOGLE_STATUS_HISTORY_URL,
  officialSourceLabel: 'Google Search Status Dashboard — Official Ranking History',
};

const INITIAL_CATEGORIES: BlogCategory[] = [
  {
    id: 'cat-core-updates',
    name: 'Google Core Updates',
    slug: 'google-core-updates',
    description: 'Analysis and recovery playbooks for every Google Core Update rollout.',
  },
  {
    id: 'cat-algorithm',
    name: 'Algorithm Analysis',
    slug: 'algorithm-analysis',
    description: 'Deep dives into how ranking systems evaluate content and sites.',
  },
  {
    id: 'cat-spam-policy',
    name: 'Spam & Policy Insights',
    slug: 'spam-policy-insights',
    description: 'Spam updates, enforcement waves, and policy compliance guidance.',
  },
  {
    id: 'cat-discover',
    name: 'Discover & Multi-Surface',
    slug: 'discover-multi-surface',
    description: 'Google Discover, AI Overviews, and multi-surface search visibility.',
  },
  {
    id: 'cat-eeat',
    name: 'Industry Insights & E-E-A-T',
    slug: 'industry-insights-eeat',
    description: 'E-E-A-T engineering, schema blueprints, and editorial standards.',
  },
];

const INITIAL_CHATBOT: ChatbotConfig = {
  assistantName: 'Voyage Concierge',
  greeting:
    "Hello, and welcome aboard. I'd love to learn a little about you and your business so our team can help. It takes about a minute.",
  successMessage:
    'Thank you. Your details are on their way to our team and we will be in touch soon.',
  questions: [
    {
      id: 'q-name',
      question: "First, what's your name?",
      fieldName: 'name',
      type: 'text',
      choices: [],
      optional: false,
    },
    {
      id: 'q-business',
      question: 'Lovely to meet you, {name}. What is your business called?',
      fieldName: 'business',
      type: 'text',
      choices: [],
      optional: false,
    },
    {
      id: 'q-type',
      question: 'What kind of business is it?',
      fieldName: 'type',
      type: 'choice',
      choices: ['Local service', 'Online store', 'B2B / SaaS', 'Healthcare', 'Real estate', 'Something else'],
      optional: false,
    },
    {
      id: 'q-website',
      question: 'Do you have a website? Paste the address, or skip.',
      fieldName: 'website',
      type: 'text',
      choices: [],
      optional: true,
    },
    {
      id: 'q-goal',
      question: 'What would you most like to improve?',
      fieldName: 'goal',
      type: 'choice',
      choices: ['More leads', 'Better Google ranking', 'More online sales', 'Brand awareness'],
      optional: false,
    },
    {
      id: 'q-budget',
      question: 'Roughly what monthly budget are you considering?',
      fieldName: 'budget',
      type: 'choice',
      choices: ['Under $500', '$500 to $2000', '$2000 to $5000', '$5000+', 'Not sure yet'],
      optional: true,
    },
    {
      id: 'q-email',
      question: 'Which email should we reply to?',
      fieldName: 'email',
      type: 'email',
      choices: [],
      optional: false,
    },
    {
      id: 'q-phone',
      question: 'A phone or WhatsApp number? You can skip this.',
      fieldName: 'phone',
      type: 'phone',
      choices: [],
      optional: true,
    },
    {
      id: 'q-message',
      question: 'Anything else we should know?',
      fieldName: 'message',
      type: 'text',
      choices: [],
      optional: true,
    },
  ],
};

const INITIAL_SITE_SEO: SiteGlobalSEO = {
  siteName: 'Rank Voyage',
  titleSuffix: '',
  canonicalBaseOrigin: '',
  autoStripQueryParams: true,
  autoStripTrailingSlash: true,
  forceLowercaseCanonical: true,
  defaultOgImage: '/images/home-hero.jpg',
  globalDescription:
    'Rank Voyage is a calm, senior-led digital marketing agency delivering technical SEO, E-E-A-T content, precision paid media, and conversion-focused design.',
  globalKeywords: [],
  schemaPriceRange: '$2,400 – $8,900+ per month',
};

export const INITIAL_CMS_STATE: CMSState = {
  categories: INITIAL_CATEGORIES,
  authors: [ELENA_AUTHOR, MARCUS_AUTHOR],
  chatbot: INITIAL_CHATBOT,
  siteSeo: INITIAL_SITE_SEO,

  pages: [
    {
      id: 'page-home',
      slug: '/',
      internalName: 'Home',
      isSystemPage: true,
      heroBadge: 'Calm, Experienced Digital Marketing · Ready for 2027 Search',
      heroTitle: 'Smooth, Compounding Growth for Brands Ready to',
      heroHighlight: 'Lead Every Search Horizon',
      heroSubtitle:
        'Welcome aboard Rank Voyage. We blend 13+ years of technical SEO mastery, E-E-A-T editorial craft, and full-funnel performance marketing into a calm, transparent partnership—no jargon storms, just steady revenue lift.',
      primaryCtaText: 'Start Your Growth Voyage',
      primaryCtaLink: '/hire-us',
      secondaryCtaText: 'Explore Recent Google Insights',
      secondaryCtaLink: '/blogs',
      heroImage: '/images/home-hero.jpg',
      heroImageAlt: 'Rank Voyage calm futuristic 3D SEO analytics and search growth dashboard',
      heroImageSpec: '1536×1024px (3:2 Landscape) · Soft Azure & White 3D Glassmorphic UI',
      sections: [
        {
          id: 'home-sec-stats',
          type: 'stats',
          heading: 'Voyage Telemetry',
        },
        {
          id: 'home-sec-features',
          type: 'featureCards',
          eyebrow: 'Calm & Experienced Partnership',
          heading: 'Digital Marketing That Feels Like a Smooth First-Class Voyage',
          supportingText:
            'We built Rank Voyage for founders and marketing leaders tired of chaotic agencies. Every strategy is senior-crafted, jargon-free, and grounded in verifiable search science.',
          items: [
            {
              id: 'hb-1',
              badge: 'Comfy Collaboration',
              title: 'Experienced Strategists Who Keep Your Marketing Calm & Predictable',
              text: 'Algorithmic shifts like the November & December 2026 Core Updates and the preannounced January 2027 Core Update should never cause panic. Our senior-only team monitors official Google Search Status signals daily and builds durable topical authority so you sleep soundly while rankings climb.',
            },
            {
              id: 'hb-2',
              badge: 'Full-Funnel Clarity',
              title: 'Every Click Connected Directly to Pipeline & Qualified Revenue',
              text: 'Traffic vanity metrics belong in the past. We unify technical crawl health, long-query conversational content, conversion-rate psychology, and precision paid media into a single comfortable executive dashboard.',
            },
            {
              id: 'hb-3',
              badge: '2027-Ready Architecture',
              title: 'Engineered for Complex Queries, AI Overviews & Enriched Schema',
              text: 'From enriched JSON-LD entity graphs and verifiable E-E-A-T authorship to ultra-clean Core Web Vitals, we future-proof your digital footprint across traditional SERPs, Google Discover, and AI-assisted search.',
            },
          ],
        },
        {
          id: 'home-sec-services',
          type: 'servicesGrid',
          eyebrow: 'Full-Horizon Capabilities',
          heading: 'Services Engineered for 2027 Search & Revenue',
          supportingText:
            'Modular, senior-led capabilities that harmonize technical SEO, E-E-A-T authority, paid precision, and conversion UX.',
        },
        {
          id: 'home-sec-blogs',
          type: 'blogPosts',
          eyebrow: 'E-E-A-T Verified Briefings',
          heading: 'Latest Google Update & Search Strategy Blogs',
          supportingText:
            'Every article features practitioner E-E-A-T authorship, peer fact-checking, and enriched BlogPosting schema.',
          limit: 3,
        },
        {
          id: 'home-sec-testimonials',
          type: 'testimonials',
          eyebrow: 'Pleasant Partnerships',
          heading: 'Trusted by Calm, High-Growth Leaders',
          limit: 6,
        },
      ],
      faqs: [
        {
          id: 'hfaq-1',
          question: 'How quickly does Rank Voyage deliver measurable SEO and pipeline movement?',
          answer:
            'Technical indexation, internal link architecture, and conversion wins typically lift qualified inquiries within the first 30–45 days, while compounding topical authority scales steadily across months 3 to 6 and beyond.',
        },
        {
          id: 'hfaq-2',
          question: 'How do you protect our site during back-to-back Google Core and Spam updates?',
          answer:
            'We build strictly around first-hand E-E-A-T authorship, genuine user freshness, clean structured schema, and white-hat digital PR—referencing Google Search Status Dashboard guidance directly rather than chasing brittle shortcuts.',
        },
        {
          id: 'hfaq-3',
          question: 'Do we work directly with senior strategists or junior account managers?',
          answer:
            'Always senior strategists. Your dedicated Search Architect and Content Lead host calm bi-weekly voyage check-ins with plain-English Loom walkthroughs and live KPI workspaces.',
        },
      ],
      seo: {
        focusKeyphrase: 'digital marketing and seo agency',
        metaTitle: 'Rank Voyage | Calm, Experienced SEO & Digital Marketing Agency',
        metaDescription:
          'Rank Voyage is an experienced, people-first digital marketing and SEO agency delivering compounding organic traffic, core update resilience, and revenue growth.',
        metaKeywords:
          'digital marketing agency, enterprise seo agency, rank voyage, google core update recovery, technical seo company, organic growth agency, eeat content marketing',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: 'Rank Voyage — Calm, Futuristic SEO & Digital Marketing Agency',
        ogDescription:
          'Partner with senior search architects and conversion strategists for steady, stress-free organic and paid growth.',
        ogImage: '/images/home-hero.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'MarketingAgency',
      },
      updatedAt: '2026-12-29',
    },
    {
      id: 'page-blogs',
      slug: '/blogs',
      internalName: 'Blogs',
      isSystemPage: true,
      heroBadge: 'Verified Search Intelligence · Sourced from Google Status Dashboard',
      heroTitle: 'Google Ranking Updates &',
      heroHighlight: 'Actionable SEO Insights',
      heroSubtitle:
        'Deep-dive editorial briefings on the preannounced January 2027 Core Update, Q4 2026 Core & Spam rollouts, Discover visibility, and E-E-A-T engineering—written and peer-reviewed by Rank Voyage practitioners.',
      primaryCtaText: 'Request a Custom Site Audit',
      primaryCtaLink: '/hire-us',
      secondaryCtaText: 'View Our SEO Services',
      secondaryCtaLink: '/services',
      heroImage: '/images/blogs-hub.jpg',
      heroImageAlt: 'SEO analytics trends and Google Search Status Dashboard insights by Rank Voyage',
      heroImageSpec: '1200×675px (16:9 Widescreen) · Clean Blue Analytics Photography',
      sections: [
        {
          id: 'blogs-sec-1',
          type: 'text',
          eyebrow: 'Primary-Source Grounded',
          heading: 'Tracked Against Official Google Search Ranking History',
          body: 'Every update analysis cross-references official incident timestamps from status.search.google.com alongside anonymized Rank Voyage telemetry across SaaS, eCommerce, healthcare, and local service verticals.',
        },
      ],
      faqs: [
        {
          id: 'bfaq-1',
          question: 'How often does Rank Voyage update these Google algorithm guides?',
          answer:
            'Whenever Google opens or completes a Ranking incident on the Search Status Dashboard, our research desk updates rollout durations, volatility notes, and recovery checklists within 24 hours.',
        },
      ],
      seo: {
        focusKeyphrase: 'google ranking updates seo blog',
        metaTitle: 'SEO Blog & 2026–2027 Google Ranking Updates | Rank Voyage',
        metaDescription:
          'Read E-E-A-T verified analyses on the January 2027 Core Update, December 2026 Core & Spam Updates, Google Discover, and technical SEO strategy.',
        metaKeywords:
          'google ranking updates blog, january 2027 core update, december 2026 core update, google spam update analysis, seo industry insights, search status dashboard history',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: 'Rank Voyage SEO Journal — Google Updates & Search Strategy',
        ogDescription:
          'Practitioner-written SEO guides grounded in official Google Search Status Dashboard data.',
        ogImage: '/images/blogs-hub.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'CollectionPage',
      },
      updatedAt: '2026-12-29',
    },
    {
      id: 'page-services',
      slug: '/services',
      internalName: 'Services',
      isSystemPage: true,
      heroBadge: 'End-to-End Organic & Performance Growth',
      heroTitle: 'Crafted Digital Marketing Services Built for',
      heroHighlight: 'Lasting Search Authority',
      heroSubtitle:
        'Whether you need technical SEO remediation, E-E-A-T editorial engines, high-intent PPC, or conversion rate design, our modular retainers fit comfortably around your business goals.',
      primaryCtaText: 'Build Your Custom Plan',
      primaryCtaLink: '/hire-us',
      secondaryCtaText: 'Talk to a Strategist',
      secondaryCtaLink: '/contact',
      heroImage: '/images/services-hub.jpg',
      heroImageAlt: 'Rank Voyage senior digital marketing strategists collaborating in bright studio',
      heroImageSpec: '1400×933px (3:2 Landscape) · Bright Minimalist Office Photography',
      sections: [
        {
          id: 'services-sec-process',
          type: 'processSteps',
          eyebrow: 'Our Methodology',
          heading: 'A Calm, Three-Stage Voyage From Audit to Compounding Growth',
          steps: [
            {
              id: 'sb-1',
              label: 'Step 01 · Compass Audit',
              title: 'Deep Technical, Entity & Competitor Diagnostics',
              text: 'We start every engagement by mapping crawl budget waste, Core Web Vitals bottlenecks, schema gaps, and long-query topical opportunities your competitors missed.',
            },
            {
              id: 'sb-2',
              label: 'Step 02 · Calm Execution',
              title: 'Sprint-Based Content, Schema, PR & CRO Delivery',
              text: 'No endless slide decks left for your busy team to implement. Our engineers, writers, and designers ship production-ready updates directly with your approval.',
            },
            {
              id: 'sb-3',
              label: 'Step 03 · Horizon Scaling',
              title: 'Continuous Freshness & Algorithm-Proof Expansion',
              text: 'With freshness explicitly highlighted in Google’s January 2027 Core Update preannouncement, we continuously refresh high-value pages so rankings compound quarter after quarter.',
            },
          ],
        },
      ],
      faqs: [
        {
          id: 'sfaq-1',
          question: 'Can we combine Technical SEO, Content Marketing, and Paid Search in one retainer?',
          answer:
            'Yes! Over 70% of Rank Voyage partners choose a blended Growth Voyage retainer so paid search insights immediately inform organic keyphrase prioritization and landing page CRO.',
        },
        {
          id: 'sfaq-2',
          question: 'Are there rigid 12-month lock-in contracts?',
          answer:
            'Never. We work on comfortable 90-day initial roadmaps followed by flexible rolling agreements because we earn retention through transparent ROI and pleasant collaboration.',
        },
      ],
      seo: {
        focusKeyphrase: 'seo and digital marketing services',
        metaTitle: 'SEO, Content E-E-A-T, PPC & CRO Services | Rank Voyage Agency',
        metaDescription:
          'Explore Rank Voyage digital marketing services: Technical SEO, Core Update Recovery, E-E-A-T Content Strategy, Digital PR, Precision PPC, and Conversion Optimization.',
        metaKeywords:
          'technical seo services, eeat content writing agency, ppc management services, conversion rate optimization agency, local seo packages, link building digital pr, schema markup service',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: 'Digital Marketing & Technical SEO Services — Rank Voyage',
        ogDescription:
          'Senior-led SEO, E-E-A-T editorial, Digital PR, and Performance Media tailored to revenue growth.',
        ogImage: '/images/services-hub.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'Service',
      },
      updatedAt: '2026-12-29',
    },
    {
      id: 'page-contact',
      slug: '/contact',
      internalName: 'Contact Now',
      isSystemPage: true,
      heroBadge: 'Warm, Zero-Pressure Conversation · < 4 Business Hour Response',
      heroTitle: 'Say Hello & Share Where You Want to',
      heroHighlight: 'Take Your Brand Next',
      heroSubtitle:
        'Have a question about recent Google ranking volatility, want a second opinion on your current SEO roadmap, or simply want to meet our team? Reach out below—we love talking shop.',
      primaryCtaText: 'Ready for a Proposal? Hire Us',
      primaryCtaLink: '/hire-us',
      secondaryCtaText: 'Browse Services First',
      secondaryCtaLink: '/services',
      heroImage: '/images/contact.jpg',
      heroImageAlt: 'Calm bright desk setup for Rank Voyage client consultation',
      heroImageSpec: '1200×800px (3:2 Landscape) · Calm Daylight Workspace Photo',
      sections: [
        {
          id: 'contact-sec-1',
          type: 'text',
          eyebrow: 'People-First Support',
          heading: 'Real Strategists Replying Thoughtfully—Never Automated Sales Scripts',
          body: 'Every message sent through our Contact form, WhatsApp, or Voyage Chatbot goes straight to a senior partner via FormSubmit, complete with a complimentary Loom mini-review of your domain if you share your URL.',
        },
      ],
      faqs: [
        {
          id: 'cfaq-1',
          question: 'What happens right after I submit the contact form?',
          answer:
            'Within 4 business hours, a senior strategist replies personally with clear answers to your questions and, if helpful, a calm 5-minute Loom walkthrough of your current organic visibility.',
        },
      ],
      seo: {
        focusKeyphrase: 'contact rank voyage digital marketing agency',
        metaTitle: 'Contact Rank Voyage | Speak With Senior SEO & Growth Strategists',
        metaDescription:
          'Get in touch with Rank Voyage via email, phone, WhatsApp, or live consultation form. Receive a thoughtful strategist reply within 4 business hours.',
        metaKeywords:
          'contact rank voyage, seo consultation call, digital marketing inquiry, speak with seo expert, marketing agency whatsapp support, free website seo review',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: 'Contact Rank Voyage — Friendly Senior SEO & Marketing Team',
        ogDescription:
          'Connect with Rank Voyage for calm, honest guidance on search growth and digital strategy.',
        ogImage: '/images/contact.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'ContactPage',
      },
      updatedAt: '2026-12-29',
    },
    {
      id: 'page-hire',
      slug: '/hire-us',
      internalName: 'Hire Us',
      isSystemPage: true,
      heroBadge: 'Custom 90-Day Growth Roadmap · Delivered in 24 Hours',
      heroTitle: 'Partner With Rank Voyage & Receive Your',
      heroHighlight: 'Tailored Growth Blueprint',
      heroSubtitle:
        'Tell us a bit about your website, growth targets, and preferred pace. We will prepare a transparent, data-backed 90-day SEO & digital marketing proposal with projected traffic and pipeline milestones.',
      primaryCtaText: 'Prefer Quick Questions? Contact Us',
      primaryCtaLink: '/contact',
      secondaryCtaText: 'Compare Retainer Tiers',
      secondaryCtaLink: '/services',
      heroImage: '/images/hire-us.jpg',
      heroImageAlt: 'Rank Voyage onboarding strategy session and 90-day SEO blueprint planning',
      heroImageSpec: '1200×800px (3:2 Landscape) · Collaborative Agency Strategy Photo',
      sections: [
        {
          id: 'hire-sec-1',
          type: 'text',
          eyebrow: 'Transparent Onboarding',
          heading: 'What You Receive Before Spending a Dollar',
          body: 'Every Hire Us submission receives a custom technical health snapshot, 5 high-intent keyword & long-query gaps, competitor authority comparison, and clear monthly investment options.',
        },
      ],
      faqs: [
        {
          id: 'hufaq-1',
          question: 'Do you work with international as well as local businesses?',
          answer:
            'Absolutely. We support local multi-location service brands, nationwide eCommerce stores, and global B2B SaaS teams across North America, Europe, APAC, and MENA.',
        },
      ],
      seo: {
        focusKeyphrase: 'hire seo and digital marketing agency',
        metaTitle: 'Hire Rank Voyage | Request Your Custom 90-Day SEO & Growth Proposal',
        metaDescription:
          'Hire Rank Voyage to scale qualified organic traffic, recover from core updates, and turn search demand into revenue. Request your custom 90-day roadmap today.',
        metaKeywords:
          'hire seo agency, digital marketing proposal,seo retainer pricing, request marketing quote, hire technical seo consultant, b2b saas seo partner, ecommerce growth agency',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: 'Hire Rank Voyage — Custom 90-Day SEO & Digital Growth Proposal',
        ogDescription:
          'Share your goals and website URL to receive a senior-crafted growth roadmap within 24 hours.',
        ogImage: '/images/hire-us.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'WebPage',
      },
      updatedAt: '2026-12-29',
    },
  ],

  blogs: [
    {
      id: 'blog-jan-2027-core',
      slug: 'january-2027-google-core-update-freshness-complex-queries',
      status: 'published',
      contentFormat: 'markdown',
      citations: [
        {
          id: 'cit-jan-1',
          title: 'January 2027 Core Update — official incident entry',
          publisher: 'Google Search Status Dashboard',
          url: 'https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp',
          accessedDate: '2026-12-28',
        },
        {
          id: 'cit-jan-2',
          title: 'Core Updates — how Google keeps its results relevant',
          publisher: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/appearance/core-updates',
          accessedDate: '2026-12-28',
        },
      ],
      title: 'Google’s Preannounced January 2027 Core Update: Freshness & Complex Queries Explained',
      subtitle:
        'Why Google took the rare step on December 16, 2026 of preannouncing the January 2027 Core Update—and how to align your content freshness and multi-intent architecture now.',
      category: 'Google Core Updates',
      publishedAt: '2026-12-22',
      updatedAt: '2026-12-29',
      readTimeMinutes: 7,
      featuredImage: '/images/blog-core-update.jpg',
      featuredImageAlt:
        'January 2027 Google Core Update freshness and complex query SEO analytics dashboard',
      featuredImageSpec: '1200×675px (16:9 Widescreen) · Clean Blue Data Analytics Photo',
      excerpt:
        'On December 16, 2026, Google logged a rare preannouncement on the Search Status Dashboard for the January 2027 Core Update. Here is what its focus on freshness and longer, complex questions means for your site.',
      content: `On December 16, 2026—even before the December 2026 Core Update finished rolling out—Google published a rare advance notice on the official [Google Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) detailing the **January 2027 Google Core Update**. For brands investing in sustainable organic growth, this early signal is a gift: Google explicitly outlined which ranking dimensions are evolving next.

At Rank Voyage, our technical search team analyzed the official incident log (\`incidents/fU879N8NogSGvAqh2dqp\`) alongside query-length shifts across 60+ client properties. In this guide, we unpack what the **January 2027 Google Core Update** targets and how to prepare calmly before rollout begins.

## What Google Officially Announced on December 16, 2026

According to Google's official Ranking service notice on the [Search Status Dashboard](https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp), the preannounced update carries three foundational traits:

- **Primary Evaluation Focus:** Improving how Google's core systems evaluate content quality, specifically highlighting **content freshness**.
- **Query Complexity Emphasis:** Stronger evaluation when searchers ask **longer, more complex questions** across Search.
- **Global Reach:** Applies to all locations and languages where Google Search operates, governed by Google's core update quality guidelines.

Why preannounce a January update in mid-December? Throughout late 2026, Google shifted toward transparent preannouncements (as seen on November 24, 2026 ahead of the December Core Update) so publishers and eCommerce teams are not caught off guard during holiday code freezes.

## Why Content Freshness Matters More for Longer, Complex Questions

Historically, many SEO teams treated "freshness" as simply changing a \`dateModified\` timestamp and swapping the year in an H1 tag. Under modern core ranking systems—and especially in the **January 2027 Google Core Update**—superficial date-bumping fails completely.

### 1. Multi-Clause Conversational Search Behavior
Users in 2026 and heading into 2027 routinely type 10-to-22-word comparative questions such as *"best SOC2 compliant workflow software for 50-person remote healthcare teams under $1,500 monthly"*. Answering complex queries requires synthesized, up-to-date pricing, current regulatory facts, and clear decision matrices rather than generic 2023 glossary definitions.

### 2. Verifiable Temporal Signals ("Query Deserves Freshness" 2.0)
True freshness means updating underlying facts, screenshots, benchmark metrics, outbound primary citations, and internal product links whenever industry conditions change. When our [Technical & Content SEO Services](/services) team refreshes decaying URLs, we audit factual deltas paragraph by paragraph before updating \`dateModified\` in enriched \`BlogPosting\` JSON-LD.

## 5-Step Preparation Checklist Before Rollout Completes

Rather than making reactive edits mid-rollout, work through this calm, structured preparation sequence:

1. **Audit Top 25 Revenue Pages for Stale Assumptions:** Replace outdated statistics, retired tool references, and pre-2026 screenshots with verified late-2026 benchmarks.
2. **Add Decision Tables & Nuanced Sub-Sections:** Long, complex queries contain constraints (budget, team size, compliance, geography). Dedicate crisp \`H2\` and \`H3\` sections to those real-world trade-offs.
3. **Verify Schema Date Integrity:** Ensure \`datePublished\` and \`dateModified\` in your JSON-LD match visible editorial timestamps on the page.
4. **Strengthen Internal Topic Clusters:** Connect informational deep dives directly to relevant commercial hubs—just as we connect update briefings to our [90-Day Growth Blueprint](/hire-us) and [Back-to-Back Core Update Analysis](/blogs/november-december-2026-google-core-updates-personalization).
5. **Annotate Analytics Benchmarks:** Mark December 16, 2026 (preannouncement) and the upcoming January 2027 launch date in Search Console annotations so you can separate seasonal January demand rebounds from algorithmic movement.

> "Google's rare preannouncement tells us exactly where search is heading in 2027: reward living, practitioner-maintained answers built for nuanced human questions, not static keyword placeholders."

## Technical Architecture Signals That Support Freshness Discovery

Even the sharpest editorial refresh stalls if Googlebot cannot efficiently recrawl updated URLs or parse entity relationships. Across enterprise audits at Rank Voyage, three technical levers accelerate how fast updated pages gain impressions once a core update begins:

### Clean XML Sitemap \`lastmod\` Hygiene & Crawl Prioritization
Only update \`<lastmod>\` in your XML sitemaps when genuine primary content changes occur. When your sitemap \`lastmod\` aligns cleanly with visible editorial revisions and structured \`dateModified\` properties, Googlebot prioritizes recrawling refreshed commercial hubs within hours rather than weeks.

### Passage-Level Clarity for Multi-Constraint Queries
Because longer, complex questions combine buyer role, industry compliance, pricing tier, and integration needs inside a single prompt, avoid burying critical specifications inside dense walls of prose. Break implementation criteria into scannable bullet summaries, clear \`H3\` sub-topics, and concise FAQ answers so search systems can map exact passages to specific user constraints with high confidence.

### Measuring Post-Update Success Beyond Single-Keyword Ranks
When evaluating your organic performance across Q1 2027, track **total impressions and clicks per URL** in Google Search Console rather than obsessing over a single head keyword. Pages optimized for complex conversational intent routinely rank for 80 to 250 distinct long-tail queries simultaneously—delivering warmer, lower-CAC sales conversations.

### Need a Calm Pre-Update Freshness Audit?
If your flagship guides or category pages haven't had a structural E-E-A-T and freshness review in the past six months, [schedule a calm strategy review with Rank Voyage](/contact) or [request a tailored 90-day SEO roadmap](/hire-us) today.`,
      keyTakeaways: [
        {
          id: 'kt-1',
          text: 'Google preannounced the January 2027 Core Update on Dec 16, 2026 via the official Search Status Dashboard.',
        },
        {
          id: 'kt-2',
          text: 'The update specifically targets content evaluation and freshness on longer, multi-constraint user questions.',
        },
        {
          id: 'kt-3',
          text: 'Genuine factual updates, decision matrices, and honest JSON-LD dateModified signals outperform superficial date changes.',
        },
      ],
      faqs: [
        {
          id: 'b1faq-1',
          question: 'Should we rewrite pages while the January 2027 Core Update is actively rolling out?',
          answer:
            'Google advises completing substantive freshness and E-E-A-T improvements before a rollout or waiting until the Search Status Dashboard marks the rollout complete before diagnosing net ranking changes.',
        },
        {
          id: 'b1faq-2',
          question: 'Does changing the published date alone help with Google freshness evaluation?',
          answer:
            'No. Changing dates without meaningful improvements to body facts, examples, or accuracy contradicts Google Search Central guidance and can erode trust signals.',
        },
      ],
      author: ELENA_AUTHOR,
      seo: {
        focusKeyphrase: 'january 2027 google core update',
        metaTitle: 'January 2027 Google Core Update: Freshness & SEO Guide',
        metaDescription:
          'Prepare for the preannounced January 2027 Google Core Update. Learn how content freshness and longer, complex queries impact rankings in 2027.',
        metaKeywords:
          'january 2027 google core update, google core update freshness, complex search queries seo, google search status dashboard 2027, core update preparation checklist, content decay refresh',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: 'January 2027 Google Core Update — Freshness & Complex Queries Guide',
        ogDescription:
          'Official breakdown of Google’s Dec 16, 2026 preannouncement and 5 steps to future-proof your rankings.',
        ogImage: '/images/blog-core-update.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'WebPage',
      },
      featured: true,
    },

    {
      id: 'blog-nov-dec-2026-core',
      slug: 'november-december-2026-google-core-updates-personalization',
      status: 'published',
      contentFormat: 'markdown',
      citations: [
        {
          id: 'cit-nc-1',
          title: 'December 2026 Core Update — official incident entry',
          publisher: 'Google Search Status Dashboard',
          url: 'https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X',
          accessedDate: '2026-12-28',
        },
        {
          id: 'cit-nc-2',
          title: 'November 2026 Core Update — official incident entry',
          publisher: 'Google Search Status Dashboard',
          url: 'https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc',
          accessedDate: '2026-12-28',
        },
      ],
      title: 'Back-to-Back November & December 2026 Core Updates: Personalization & Recovery',
      subtitle:
        'Analyzing 38 days of near-continuous Q4 ranking recalibration—from November 10 through December 18, 2026—and how personalized search changed click distribution.',
      category: 'Algorithm Analysis',
      publishedAt: '2026-12-19',
      updatedAt: '2026-12-28',
      readTimeMinutes: 8,
      featuredImage: '/images/blog-gsc.png',
      featuredImageAlt:
        'December 2026 Google Core Update personalization and neural search relevance illustration',
      featuredImageSpec: '1200×675px (16:9 Widescreen) · Futuristic Azure & White AI Network Visual',
      excerpt:
        'Between November 10 and December 18, 2026, Google executed two consecutive global core updates. Discover how personalization and intent depth shaped Q4 winners.',
      content: `Few quarters in modern search history have been as eventful as Q4 2026. Reviewing the official [Google Search Status Dashboard Ranking History](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) reveals how tightly compressed the **December 2026 Google Core Update** and its November predecessor truly were.

Let's examine the exact timeline verified by Google's incident logs and unpack what separated surging domains from sites that lost impression share during this back-to-back recalibration.

## Verified Timeline: 38 Days of Q4 Core System Evolution

Tracking the exact timestamps on [status.search.google.com](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) clarifies why rank trackers looked unusually active throughout November and December:

- **November 10, 2026 (18:06 UTC):** Google released the global November 2026 Core Update (\`WLxcJyC6jMWMfryxsKMc\`).
- **November 24, 2026 (14:03 UTC):** November 2026 Core Update completed after nearly 14 days.
- **November 24, 2026 (15:02 UTC — just 59 minutes later!):** Google preannounced the **December 2026 Google Core Update** (\`AXrqxXXdtSjj3672ux7X\`).
- **December 2, 2026:** Active rollout of the **December 2026 Google Core Update** began globally across all languages.
- **December 8–9, 2026:** Mid-rollout, Google also deployed and completed the December 2026 Spam Update!
- **December 18, 2026 (10:10 UTC):** The **December 2026 Google Core Update** officially completed (\`#December2026CoreUpdate\`).

Across 2026 as a whole—March, May, November, and December—Google completed four broad core updates, culminating in this unprecedented Q4 sequence.

## The Big Shift in the December 2026 Google Core Update: Personalization

Unlike routine core notices that offer only boilerplate text, Google's November 24 preannouncement explicitly stated two engineering priorities:

1. **Multiple improvements to how systems understand and rank relevant content**, including for longer and more complex questions.
2. **Improving personalized results** for searchers who have Google Search personalization turned on.

### What Personalized Search Means for Rank Tracking vs. Real Traffic
When personalization plays a larger role for opted-in users, sterile incognito rank trackers tell only half the story. Two buyers searching the exact same commercial query may see slightly reordered top-5 results depending on their prior brand interactions, geographic context, and content format affinity.

For B2B and eCommerce marketers, **brand recall and repeat organic engagement** are now direct ranking multipliers. When searchers recognize your brand from helpful guides, select your result repeatedly, and engage deeply without pogo-sticking back to the SERP, personalized ranking signals reinforce your visibility.

## Post-Rollout Diagnostic Protocol for Q1 2027

Now that the December 18 completion marker is behind us, you have a clean baseline window to diagnose performance accurately:

### Segment Branded vs. Non-Branded Long-Tail Queries
Filter Google Search Console queries of 6+ words comparing **Oct 25 – Nov 9, 2026** (pre-November Core) against **Dec 19 – Dec 28, 2026** (post-December Core). Many brands that saw flat head-term positions actually gained 25%+ clicks on high-converting long-tail questions.

### Consolidate Cannibalizing Thin URLs
Domains with three overlapping 400-word blog posts targeting slight keyword variations struggled during both Q4 updates. Consolidating overlapping URLs via clean 301 redirects into one authoritative, practitioner-authored resource consistently restored top-3 visibility across our client portfolio.

## How E-E-A-T & User Engagement Signals Intersected in Q4 2026

Beyond personalization and long-query comprehension, our cross-industry cohort analysis of 60+ B2B and eCommerce properties highlighted three practical differentiators between Q4 gainers and decliners:

- **Clear First-Screen Value Delivery:** Pages that answered the searcher's primary question within the opening viewport—before expanding into deeper architectural methodology—retained visitors significantly longer and reduced immediate SERP bounce-backs.
- **Transparent Commercial Provenance:** Sites featuring verifiable team bios, peer review attribution, direct phone and WhatsApp touchpoints, and clean canonical tags weathered both November and December rollouts without volatility spikes.
- **Internal Link Equity Concentration:** Rather than scattering internal links across dozens of dated tag archives, winning brands funneled contextual anchor links from high-authority update analyses directly into core commercial solution hubs and [2027 Core Update readiness guides](/blogs/january-2027-google-core-update-freshness-complex-queries).

### Building an Update-Proof Measurement Cadence
Instead of reacting emotionally to mid-rollout tremors, establish a calm 14-day post-completion review ritual. Export query-level click changes, map affected URLs to intent buckets, and prioritize high-converting commercial pages first.

If your domain experienced Q4 volatility, explore our [Core Update Recovery & Technical SEO Services](/services) or [connect with our search architects](/hire-us) for a calm, forensic Search Console breakdown.`,
      keyTakeaways: [
        {
          id: 'kt2-1',
          text: 'Google preannounced the December 2026 Core Update less than one hour after completing the November 2026 Core Update on Nov 24, 2026.',
        },
        {
          id: 'kt2-2',
          text: 'Enhanced search personalization for opted-in users makes brand affinity and Search Console click data far more reliable than static rank trackers.',
        },
        {
          id: 'kt2-3',
          text: 'Compare Oct 25–Nov 9 vs. post-Dec 18 Search Console segments to isolate genuine core update impacts from holiday seasonality.',
        },
      ],
      faqs: [
        {
          id: 'b2faq-1',
          question: 'Why did my third-party keyword rank tracker disagree with Google Search Console in December 2026?',
          answer:
            'Third-party rank trackers scrape non-personalized profiles, whereas the December 2026 Core Update specifically improved personalized results for real signed-in users—reflected accurately in Google Search Console impressions and clicks.',
        },
        {
          id: 'b2faq-2',
          question: 'Where can I submit official feedback on the December 2026 Core Update?',
          answer:
            'Google invited webmasters on the Search Status Dashboard to use the Search Ranking Feedback form with the hashtag #December2026CoreUpdate.',
        },
      ],
      author: ELENA_AUTHOR,
      seo: {
        focusKeyphrase: 'december 2026 google core update',
        metaTitle: 'December 2026 Google Core Update & Personalization Analysis',
        metaDescription:
          'Complete breakdown of the November and December 2026 Google Core Updates, personalized search ranking signals, and post-rollout recovery steps.',
        metaKeywords:
          'december 2026 google core update, november 2026 core update, personalized search rankings, #December2026CoreUpdate, core update recovery audit, q4 2026 seo volatility',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: 'November & December 2026 Google Core Updates — Personalization & Recovery',
        ogDescription:
          'How 38 days of Q4 2026 Google core recalibration reshaped personalized SERPs and complex query rankings.',
        ogImage: '/images/blog-gsc.png',
        twitterCard: 'summary_large_image',
        schemaType: 'WebPage',
      },
      featured: true,
    },

    {
      id: 'blog-2026-spam-updates',
      slug: 'google-spam-updates-2026-scaled-content-enforcement',
      status: 'published',
      contentFormat: 'markdown',
      citations: [
        {
          id: 'cit-spam-1',
          title: 'December 2026 Spam Update — official incident entry',
          publisher: 'Google Search Status Dashboard',
          url: 'https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z',
          accessedDate: '2026-12-28',
        },
        {
          id: 'cit-spam-2',
          title: 'Spam policies — how Google keeps its search results healthy',
          publisher: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/essentials/spam-policies',
          accessedDate: '2026-12-28',
        },
      ],
      title: 'Five Google Spam Updates in 2026: Lessons from the 28-Hour December Enforcement',
      subtitle:
        'March, June, August, September, and December 2026—why Google accelerated automated spam sweeps and how clean editorial brands gain market share every time.',
      category: 'Spam & Policy Insights',
      publishedAt: '2026-12-14',
      updatedAt: '2026-12-27',
      readTimeMinutes: 7,
      featuredImage: '/images/blog-spam.jpg',
      featuredImageAlt:
        'Google spam updates 2026 clean editorial strategy and white-hat SEO compliance workspace',
      featuredImageSpec: '1200×675px (16:9 Widescreen) · Serene Minimalist Desk & Daylight Photo',
      excerpt:
        'Google rolled out five separate global Spam Updates in 2026—including a rapid 28-hour enforcement on December 8–9 right inside a Core Update. Learn how to keep your site 100% insulated.',
      content: `While Core Updates capture most marketing headlines, the biggest structural cleanup of search results in 2026 came from **Google Spam Updates 2026**. According to the official [Google Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history), Google launched **five global spam updates** in a single calendar year—several completing in roughly one to three days.

For ethical, brand-focused companies, **Google Spam Updates 2026** have been overwhelmingly positive: every rapid sweep clears manipulative competitors out of commercial SERPs and opens organic real estate for trustworthy businesses.

## Every 2026 Spam Update Logged on Google’s Status Dashboard

Here is the complete 2026 spam enforcement record from Google's Ranking history:

- **March 2026 Spam Update (Mar 24 – Mar 25, 2026):** Completed in just **19 hours, 30 minutes** (\`VbnSXAH4SmEcxPtx4YSD\`), immediately preceding the March Core Update.
- **June 2026 Spam Update (Jun 24 – Jun 26, 2026):** Completed in **2 days, 1 hour** (\`YUX1peHev5a4fkxLDiUQ\`).
- **August 2026 Spam Update (Aug 18 – Aug 21, 2026):** Completed in **2 days, 16 hours** (\`LEubPCm2octf2uMqCFKE\`).
- **September 2026 Spam Update (Sep 24 – Oct 8, 2026):** A broader **14-day** classifier refresh (\`XhUDXP7A67iHCD2kmbVu\`).
- **December 2026 Spam Update (Dec 8 – Dec 9, 2026):** Completed in **28 hours, 16 minutes** (\`heo3hA3QQ3rnMjqxFW5z\`)—deployed right in the middle of the December 2026 Core Update!

## Why Are Spam Rollouts Finishing in Under 30 Hours?

Notice a striking pattern in **Google Spam Updates 2026**: three of the five rollouts finished in 19 to 49 hours. Google's spam-brain classifiers no longer require weeks to re-score obvious policy violations. Instead, refreshed models rapidly demote or deindex three specific practices:

### 1. Unedited Scaled Content Abuse
Publishing hundreds of templated city pages or AI-spun comparison articles without original human data, unique product testing, or editorial accountability triggers fast site-wide trust dampening.

### 2. Site Reputation Abuse ("Parasite SEO")
Hosting unrelated third-party affiliate subfolders or sponsored coupon directories with zero editorial oversight from the host brand remains a top enforcement target throughout late 2026.

### 3. Artificial Link Exchanges & PBN Footprints
Paid guest-post farms with zero organic readership are neutralized or flagged during rapid spam sweeps. By contrast, earned digital PR citations from genuine industry publications continue to compound authority safely.

## How Rank Voyage Keeps Client Domains 100% Spam-Resilient

Our philosophy is simple: **comfortable, white-hat craftsmanship always wins the long game.** When you partner with our [E-E-A-T Content & Digital PR team](/services), every article carries named practitioner authorship, verified primary citations, custom media specs, and honest commercial intent.

### Practical 4-Point Spam Immunity Audit for Growing Brands
Even ethical marketing teams occasionally inherit risky technical debt from historical agency engagements, M&A domain migrations, or legacy subdomain experiments. Run through these four preventative checks every quarter:

1. **Subfolder & Subdomain Inventory:** Crawl every indexed directory on your root domain to confirm no forgotten coupon folders, unmoderated user-profile pages, or orphaned programmatic location stubs remain live.
2. **Programmatic Page Value Threshold:** If your SaaS or marketplace legitimately uses structured templates (such as integration directories or currency converters), enrich every URL with unique proprietary data, real customer workflows, and genuine editorial guidance.
3. **Outbound & Inbound Link Hygiene:** Use \`rel="sponsored"\` on any paid placements, audit sudden spikes of low-quality scraper backlinks, and focus link acquisition on original research studies that journalists cite naturally.
4. **Clean 410 Gone Retirement for Thin Legacy Archives:** When pruning zero-value tag archives or outdated doorway stubs, serving a crisp HTTP 410 Gone status signals intentional quality curation faster than leaving broken 404 chains behind.

If you inherited questionable legacy backlinks or programmatic pages from a previous vendor, don't wait for the next 24-hour sweep. Read our [2027 E-E-A-T & Schema Blueprint](/blogs/eeat-structured-data-seo-blueprint-2027) or [book a confidential backlink & policy hygiene audit](/hire-us) with Rank Voyage.`,
      keyTakeaways: [
        {
          id: 'kt3-1',
          text: 'Google executed 5 global spam updates in 2026 (March, June, August, September, and December).',
        },
        {
          id: 'kt3-2',
          text: 'The Dec 8–9, 2026 Spam Update completed in ~28 hours while the December Core Update was actively rolling out.',
        },
        {
          id: 'kt3-3',
          text: 'Replacing programmatic thin subfolders with human-reviewed E-E-A-T hubs insulates your domain and captures vacated competitor rankings.',
        },
      ],
      faqs: [
        {
          id: 'b3faq-1',
          question: 'How do I tell if a December 2026 traffic drop came from the Core Update or the Spam Update?',
          answer:
            'Check exact inflection dates in Google Search Console: sharp cliff-like drops starting Dec 8–10 on programmatic or heavily link-built sections point toward the December Spam Update, whereas gradual shifts across Dec 2–18 align with the Core Update.',
        },
        {
          id: 'b3faq-2',
          question: 'Can a site recover after a Google Spam Update?',
          answer:
            'Yes, after removing or consolidating non-compliant scaled pages and cleaning manipulative link schemes, Google’s automated spam systems re-evaluate compliance over subsequent crawls and future spam refreshes.',
        },
      ],
      author: MARCUS_AUTHOR,
      seo: {
        focusKeyphrase: 'google spam updates 2026',
        metaTitle: 'Google Spam Updates 2026: Lessons from 5 Global Rollouts',
        metaDescription:
          'Review all five Google Spam Updates 2026 from the Search Status Dashboard, including the 28-hour December rollout, and keep your SEO strategy compliant.',
        metaKeywords:
          'google spam updates 2026, december 2026 spam update, scaled content abuse seo, site reputation abuse policy, white hat link building, spam update recovery',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: 'Five Google Spam Updates in 2026 — What Clean Brands Need to Know',
        ogDescription:
          'Why Google’s automated spam sweeps now complete in ~24 hours and how white-hat E-E-A-T brands benefit.',
        ogImage: '/images/blog-spam.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'WebPage',
      },
      featured: false,
    },

    {
      id: 'blog-discover-multi-surface',
      slug: 'google-discover-core-update-multi-surface-seo',
      status: 'published',
      contentFormat: 'markdown',
      citations: [
        {
          id: 'cit-disc-1',
          title: 'February 2026 Discover Update — official incident entry',
          publisher: 'Google Search Status Dashboard',
          url: 'https://status.search.google.com/incidents/mYbNTqV1ytDc2fA8hUz4',
          accessedDate: '2026-12-28',
        },
        {
          id: 'cit-disc-2',
          title: 'Google Discover documentation',
          publisher: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/appearance/google-discover',
          accessedDate: '2026-12-28',
        },
      ],
      title: 'Google Discover Core Update & Multi-Surface SEO: Winning Beyond Ten Blue Links',
      subtitle:
        'From the 22-day February 2026 Discover Core Update to visual entity feeds—how modern agencies diversify organic acquisition across Search, Discover, and AI Overviews.',
      category: 'Discover & Multi-Surface',
      publishedAt: '2026-11-28',
      updatedAt: '2026-12-20',
      readTimeMinutes: 6,
      featuredImage: '/images/blog-ai.jpg',
      featuredImageAlt:
        'Google Discover core update mobile search feed interface on modern smartphone',
      featuredImageSpec: '1200×675px (16:9 Widescreen) · Clean Mobile Search UI Photography',
      excerpt:
        'Google’s dedicated February 2026 Discover Core Update marked a turning point for feed-driven organic traffic. Learn how 1200px+ visuals, max-image-preview, and genuine curiosity headlines unlock Discover scale.',
      content: `When marketers review the 2026 [Google Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history), one milestone stands apart from traditional web ranking updates: the **Google Discover Core Update** (\`incidents/mYbNTqV1ytDc2fA8hUz4\`), which rolled out from February 5 to February 27, 2026 over 21 days and 17 hours.

By introducing a dedicated **Google Discover Core Update**, Google signaled that mobile Discover feeds are no longer a side experiment for news tabloids—they are a primary, quality-governed discovery channel for B2B thought leaders, eCommerce brands, and consumer publications alike.

## What Changed in the February 2026 Google Discover Core Update

Initially launched for English-language users in the US with global expansion on the roadmap, the update focused squarely on elevating overall Discover feed quality:

- **Demoting Sensationalist Clickbait:** Headlines that withhold basic context or exaggerate outcomes saw immediate Discover impression contraction.
- **Rewarding Original Visuals & First-Hand Analysis:** Articles featuring crisp, original 16:9 visuals (at least 1200px wide) paired with \`max-image-preview:large\` earned dramatically higher feed card CTR.
- **Topical Entity Alignment:** Google connects your brand entity to specific interest graphs. Consistent depth in your core niche outperforms sporadic off-topic viral attempts.

## Engineering Pages for Both Search Intent and Discover Feeds

Most companies optimize strictly for pull-based keyword search while ignoring push-based Discover eligibility. Combining both requires three straightforward technical habits:

### 1. High-Resolution 16:9 Aspect Ratio Images + Robots Directives
Every Rank Voyage page and blog automatically outputs \`max-image-preview:large\` alongside clean Open Graph and \`ImageObject\` schema dimensions (\`1200×675\`). Without \`max-image-preview:large\`, Discover cards shrink to tiny thumbnails that rarely earn taps.

### 2. Honest, High-Curiosity Editorial Titles
Compare *"You Won't Believe What Google Changed"* (clickbait penalized by Discover systems) against *"How 60 SaaS Sites Performed Across Four 2026 Google Core Updates"*. The second headline sparks immediate professional interest while delivering 100% on its promise.

### 3. Crisp Author Entities & Fast Mobile Rendering
Discover traffic is almost exclusively mobile. Sub-2.0s Largest Contentful Paint (LCP), zero layout shift from intrusive popups, and clear author bylines keep mobile readers engaged and build repeat feed affinity.

## Diversify Your 2027 Organic Traffic Mix

Relying solely on ten desktop blue links leaves revenue on the table. Modern search journeys weave fluidly across pull-based Google Search queries, push-based mobile Discover recommendations, YouTube explainers, and AI-synthesized answer cards.

### Measuring Discover & Multi-Surface ROI Without Guesswork
Because Discover impressions crest in waves over 48-to-96-hour cycles rather than sitting static like traditional keyword positions, smart marketing leaders evaluate multi-surface content using cohort metrics:

- **Assisted Newsletter & Lead Magnet Conversions:** Pair every high-visibility industry briefing with a calm, relevant consultation prompt or downloadable checklist so mobile feed readers join your owned CRM pipeline.
- **Repeat Branded Search Lift:** Track 30-day rolling branded query growth in Google Search Console following major Discover traffic bursts—a direct indicator that your visual storytelling is building durable market memory.
- **Visual Asset Reusability:** Designing clean, consistent 16:9 editorial graphics and glassmorphic data charts allows your team to repurpose every flagship study across Discover cards, LinkedIn carousels, and executive slide decks without extra production overhead.
- **Topic Cluster Continuity:** Guide curious mobile readers naturally into deeper architectural resources so a single feed tap turns into a multi-page brand session.

Explore how our [Multi-Surface SEO & Content Services](/services) help brands capture high-intent Search queries, mobile Discover impressions, and AI Overview citations simultaneously.`,
      keyTakeaways: [
        {
          id: 'kt4-1',
          text: 'The Feb 5–27, 2026 Google Discover Core Update established dedicated core-level quality standards for mobile Discover feeds.',
        },
        {
          id: 'kt4-2',
          text: '1200px+ 16:9 images paired with robots max-image-preview:large are essential technical prerequisites for high-CTR Discover cards.',
        },
        {
          id: 'kt4-3',
          text: 'Data-backed, non-clickbait headlines satisfy both Search query intent and Discover interest-graph recommendations.',
        },
      ],
      faqs: [
        {
          id: 'b4faq-1',
          question: 'Can B2B and SaaS blogs earn traffic from Google Discover?',
          answer:
            'Yes! Original industry benchmark reports, Google update analyses, and visual teardown case studies regularly earn tens of thousands of targeted professional clicks in Google Discover.',
        },
        {
          id: 'b4faq-2',
          question: 'Where do we track Google Discover clicks separately from Web Search?',
          answer:
            'Once your property crosses Google’s minimum Discover impression threshold, a dedicated "Discover" report appears directly inside the Performance section of Google Search Console.',
        },
      ],
      author: MARCUS_AUTHOR,
      seo: {
        focusKeyphrase: 'google discover core update',
        metaTitle: 'Google Discover Core Update & Multi-Surface SEO Strategy',
        metaDescription:
          'Learn how the February 2026 Google Discover Core Update changed mobile feed rankings, image requirements, and multi-surface organic SEO strategy for 2027 growth today.',
        metaKeywords:
          'google discover core update, february 2026 discover update, google discover seo, max-image-preview large, multi-surface search optimization, mobile organic traffic',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: 'Google Discover Core Update — Multi-Surface SEO Playbook',
        ogDescription:
          'How to optimize visuals, headlines, and entity authority for Google Discover and modern mobile SERPs.',
        ogImage: '/images/blog-ai.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'WebPage',
      },
      featured: false,
    },

    {
      id: 'blog-eeat-schema-2027',
      slug: 'eeat-structured-data-seo-blueprint-2027',
      status: 'published',
      contentFormat: 'markdown',
      citations: [
        {
          id: 'cit-eeat-1',
          title: 'Creating helpful, people-first content (E-E-A-T guidance)',
          publisher: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
          accessedDate: '2026-12-28',
        },
        {
          id: 'cit-eeat-2',
          title: 'BlogPosting — schema.org structured data type',
          publisher: 'schema.org',
          url: 'https://schema.org/BlogPosting',
          accessedDate: '2026-12-28',
        },
      ],
      title: 'E-E-A-T & Structured Data SEO Blueprint for 2027: Turning Volatility into Leads',
      subtitle:
        'Connecting a full year of Google Search Status history into a calm, repeatable technical and editorial system for compounding B2B & eCommerce growth.',
      category: 'Industry Insights & E-E-A-T',
      publishedAt: '2026-12-27',
      updatedAt: '2026-12-29',
      readTimeMinutes: 8,
      featuredImage: '/images/blog-schema.jpg',
      featuredImageAlt:
        'E-E-A-T structured data SEO blueprint 2027 team planning workshop at Rank Voyage',
      featuredImageSpec: '1200×675px (16:9 Widescreen) · Collaborative Agency Whiteboard Photo',
      excerpt:
        'After 4 Core Updates, 5 Spam Updates, and 1 Discover Update in 2026, one pattern is unmistakable: explicit E-E-A-T authorship paired with enriched JSON-LD schema is the ultimate competitive moat.',
      content: `Stepping back at the close of 2026 to study the entire [Google Search Status Dashboard Ranking History](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)—four Core Updates, five Spam Updates, one Discover Core Update, and the preannounced January 2027 Core Update—reveals a remarkably coherent story.

Google is not randomly shuffling rankings. Every update rewards machine-verifiable provenance, real human experience, and frictionless user journeys. That is why an integrated **E-E-A-T structured data SEO** architecture is the highest-leverage investment a growing brand can make in 2027.

## Why E-E-A-T Must Be Machine-Readable, Not Just Visual

Many websites add a tiny author name at the top of a blog post and assume their Experience, Expertise, Authoritativeness, and Trustworthiness work is finished. In reality, modern search engines and AI synthesis layers connect entities through structured graphs.

An effective **E-E-A-T structured data SEO** implementation connects four concrete layers on every single URL:

### 1. Enriched \`BlogPosting\` + \`Person\` + \`reviewedBy\` JSON-LD
Every article on Rank Voyage outputs interconnected JSON-LD linking the \`BlogPosting\` node to:
- A rich \`author\` \`Person\` entity (\`jobTitle\`, \`knowsAbout\`, \`worksFor\`, verified \`sameAs\` profiles).
- A peer \`reviewedBy\` \`Person\` node demonstrating editorial fact-checking.
- Explicit \`citation\` links pointing to primary sources like \`status.search.google.com\`.
- Accurate \`wordCount\`, \`datePublished\`, \`dateModified\`, and \`ImageObject\` dimensions.

### 2. Automatic Self-Referencing Canonicals & Clean Redirect Hygiene
Duplicate query parameters, trailing-slash mismatches, and orphaned legacy URLs dilute link equity across crawls. Enforcing automatic canonical tags alongside clean 301 redirect governance preserves 100% of earned authority whenever you consolidate content.

## First-Hand Experience Signals That AI Cannot Counterfeit

As generative text flooded the web throughout 2025 and 2026, Google's core systems doubled down on **Experience**—the first "E" in E-E-A-T. How do you demonstrate unmistakable first-hand experience on commercial and informational pages?

- **Original Methodologies & Frameworks:** Share how your team actually executes the work, including edge cases, trade-offs, and realistic timelines.
- **Custom Reproducible Visuals & Data Tables:** Replace generic filler stock with annotated diagrams, real benchmarks, and clear media specifications.
- **Transparent Contact & Business Accountability:** Real phone, WhatsApp, email, and clear team leadership signal authentic commercial trust to both human buyers and quality raters.

## Building a Calm, High-Converting SEO Engine for 2027

Traffic only matters when visitors feel comfortable enough to start a conversation. By pairing **E-E-A-T structured data SEO** with calm, curved, high-clarity UX and conversational lead capture, Rank Voyage clients routinely convert organic readers at **2.4× industry baseline**.

### Your 90-Day Implementation Roadmap for Entity & Schema Mastery
Upgrading your website's structured data and editorial credibility does not require a painful 12-month replatforming project. We sequence implementation across three calm 30-day horizons:

1. **Days 1–30 (Technical & Entity Foundation):** Deploy site-wide \`MarketingAgency\` / \`Organization\` schema, enforce automatic self-referencing canonicals, resolve redirect chains, and establish verified author profile pages with \`sameAs\` credentials.
2. **Days 31–60 (Editorial E-E-A-T & Enriched BlogPosting Rollout):** Upgrade top-performing articles with peer-reviewed bylines, primary citations to official documentation, executive key takeaways, and interconnected \`FAQPage\` nodes.
3. **Days 61–90 (Complex-Query Expansion & Conversion Optimization):** Launch net-new multi-constraint guides aligned with Q1 2027 search demand while refining conversational chatbot and consultation touchpoints to maximize pipeline capture.

When every technical tag, editorial paragraph, and interface curve works in harmony, algorithm updates stop feeling like turbulence and start acting like tailwinds for your brand.

Ready to upgrade your domain's schema graph, editorial E-E-A-T, and technical foundation ahead of the [January 2027 Google Core Update](/blogs/january-2027-google-core-update-freshness-complex-queries)? Explore our [Full-Stack SEO Services](/services) or [request your custom 2027 Growth Proposal](/hire-us) today.`,
      keyTakeaways: [
        {
          id: 'kt5-1',
          text: 'Across 10+ official Google ranking incidents in 2026, explicit entity provenance and human experience consistently outperformed generic volume.',
        },
        {
          id: 'kt5-2',
          text: 'Enriched BlogPosting schema should connect author, reviewedBy, publisher, citation, and FAQPage entities in a unified @graph.',
        },
        {
          id: 'kt5-3',
          text: 'Combining technical schema hygiene with calm, trustworthy UX turns algorithmic resilience directly into qualified sales pipeline.',
        },
      ],
      faqs: [
        {
          id: 'b5faq-1',
          question: 'Does JSON-LD structured data directly guarantee higher Google rankings?',
          answer:
            'Structured data is not a standalone magic ranking boost for low-quality content, but it disambiguates your entities, unlocks rich results, and helps Google’s knowledge graph verify authorship, citations, and topical relevance.',
        },
        {
          id: 'b5faq-2',
          question: 'How often should we audit our site’s canonicals, redirects, and schema?',
          answer:
            'We recommend automated checks on every publish—using a 16-point pre-flight SEO audit like Rank Voyage’s built-in CMS checker—plus a full-domain technical crawl once per month.',
        },
      ],
      author: ELENA_AUTHOR,
      seo: {
        focusKeyphrase: 'e-e-a-t structured data seo',
        metaTitle: 'E-E-A-T Structured Data SEO Blueprint for 2027 Growth',
        metaDescription:
          'Master E-E-A-T structured data SEO for 2027. Learn how enriched BlogPosting JSON-LD, author entities, and canonical hygiene drive resilient organic leads.',
        metaKeywords:
          'e-e-a-t structured data seo, enriched blogposting schema, author entity seo 2027, json-ld seo agency, google eeat guidelines, technical seo blueprint',
        canonicalOverride: '',
        robotsIndex: true,
        robotsFollow: true,
        ogTitle: '2027 E-E-A-T & Structured Data SEO Blueprint — Rank Voyage',
        ogDescription:
          'Turn 2026 Google algorithm lessons into a calm, compounding 2027 organic lead engine.',
        ogImage: '/images/blog-schema.jpg',
        twitterCard: 'summary_large_image',
        schemaType: 'WebPage',
      },
      featured: true,
    },
  ],

  services: [
    {
      id: 'srv-tech-seo',
      title: 'Technical SEO & Core Update Architecture',
      badge: 'Foundation',
      shortDesc:
        'Crawl budget engineering, Core Web Vitals optimization, automatic canonicals, clean redirect governance, and enriched JSON-LD entity graphs.',
      deliverables: [
        'Full 180-point technical crawl & indexation diagnostic',
        'Enriched Organization, Service & BlogPosting JSON-LD',
        'Core Web Vitals (LCP, INP, CLS) engineering sprints',
        'Google Search Status volatility monitoring & recovery',
      ],
      outcomeMetric: '+148% Avg. Non-Branded Organic Impressions in 6 Mos',
      iconName: 'Compass',
      slug: 'technical-seo',
      priceFrom: '$2,500 – $8,000',
      heroImage: '/images/svc-technical.jpg',
      overview:
        'Most ranking problems on mature sites are architectural before they are editorial: duplicate URL variants splitting signals, orphaned templates, JavaScript rendering traps, redirect chains, and structured data that contradicts the visible page. We start every engagement with a full crawl and index-coverage review so fixes target the actual bottlenecks instead of symptoms.\n\nOur technical team works in your stack — React, Next.js, Shopify, headless CMS, or custom — and delivers engineering-ready tickets with acceptance criteria, not a PDF of observations. Migrations and redesigns get dedicated redirect governance so equity is preserved URL by URL.',
      included: [
        { id: 'tech-inc-1', title: 'Full Crawl & Index Coverage Audit', text: 'Crawl-budget analysis, index-coverage segmentation, orphan pages, and thin-template detection across every page type.' },
        { id: 'tech-inc-2', title: 'Canonical & Duplicate URL Governance', text: 'Self-referencing canonical strategy, parameter handling, cross-domain duplication, and trailing-slash normalization.' },
        { id: 'tech-inc-3', title: 'Core Web Vitals Remediation', text: 'INP, LCP, and CLS diagnostics with prioritized fixes for rendering, media, and third-party script load.' },
        { id: 'tech-inc-4', title: 'JSON-LD Schema Engineering', text: 'Organization, Article/BlogPosting, Product, FAQ, and Breadcrumb markup validated against rich-results requirements.' },
        { id: 'tech-inc-5', title: 'Migration & Redirect Planning', text: 'URL-mapping spreadsheets, 301 governance, and post-launch monitoring to protect equity through redesigns.' },
        { id: 'tech-inc-6', title: 'Log-File & Crawl-Behavior Analysis', text: 'Server-log review to see exactly how Googlebot spends its crawl budget on your templates and directories.' },
      ],
      process: [
        { id: 'tech-pro-1', label: 'Stage 01', title: 'Baseline & Log Verification', text: 'Full crawl, Search Console cohort baselines, and server-log analysis before anything is changed on working pages.' },
        { id: 'tech-pro-2', label: 'Stage 02', title: 'Prioritized Fix Blueprint', text: 'Every finding scored by revenue impact and engineering effort into a sequenced 90-day backlog.' },
        { id: 'tech-pro-3', label: 'Stage 03', title: 'Implementation Support', text: 'Engineering-ready tickets, schema templates, and QA reviews — hands-on or advisory, your team chooses.' },
        { id: 'tech-pro-4', label: 'Stage 04', title: 'Verification & Monitoring', text: 'Post-fix index-coverage and CWV verification, with ongoing monitoring through each core update cycle.' },
      ],
      faqs: [
        { id: 'tech-faq-1', question: 'Can we start with a one-time audit before a retainer?', answer: 'Yes — many partnerships begin with a technical audit sprint. You receive an actionable 90-day roadmap your team can implement internally or hand back to us.' },
        { id: 'tech-faq-2', question: 'Do you work alongside our in-house engineers?', answer: 'Absolutely. We deliver tickets with acceptance criteria and QA reviews, so your engineers keep ownership of the codebase while we own the search outcomes.' },
      ],
    },
    {
      id: 'srv-eeat-content',
      title: 'E-E-A-T Content Engines & Freshness Sprints',
      badge: 'Most Popular',
      shortDesc:
        'Practitioner-led topic clusters, complex-query guides, fact-checked authorship, and continuous freshness updates aligned with 2027 Core systems.',
      deliverables: [
        'Long-query conversational intent & entity gap mapping',
        '16-check SEO & E-E-A-T audited editorial production',
        'Quarterly content decay & factual freshness upgrades',
        'Google Discover 16:9 visual & headline optimization',
      ],
      outcomeMetric: '3.1× Qualified Organic Pipeline Velocity',
      iconName: 'Sparkles',
      slug: 'content-ai-search',
      priceFrom: '$3,000 – $8,000 / mo',
      heroImage: '/images/svc-content.jpg',
      overview:
        'Broad, single-intent content is increasingly commoditized by AI answers. What still wins — in both classic rankings and generative responses — is depth: pages that walk buyers through multi-constraint scenarios with primary-source citations and genuine first-hand experience.\n\nWe build topic clusters around the questions your buyers actually ask at each funnel stage, brief them with subject-matter interviews, and hold every article to an E-E-A-T editorial standard. Decay refreshes and cannibalization pruning keep the cluster compounding instead of rotting.',
      included: [
        { id: 'cont-inc-1', title: 'Complex-Query & Keyword Research', text: 'Multi-part buyer question mapping across classic search, AI Overviews, and AI Mode discovery surfaces.' },
        { id: 'cont-inc-2', title: 'Topic Cluster Architecture', text: 'Hub-and-spoke information architecture with internal link graphs that concentrate authority on money pages.' },
        { id: 'cont-inc-3', title: 'Editorial Briefs & SME Interviews', text: 'Research-backed briefs plus subject-matter expert interviews that produce genuine first-hand experience signals.' },
        { id: 'cont-inc-4', title: 'Content Production & QA', text: 'Senior writers, fact-checking against primary sources, and E-E-A-T attribution on every published article.' },
        { id: 'cont-inc-5', title: 'Decay Refresh & Pruning Program', text: 'Quarterly content-decay detection, refresh sprints, and cannibalization pruning to protect cluster performance.' },
        { id: 'cont-inc-6', title: 'AI Search Citation Optimization', text: 'Structured, cited, clearly-attributed content formatted to earn citations in AI Overviews and AI Mode responses.' },
      ],
      process: [
        { id: 'cont-pro-1', label: 'Stage 01', title: 'Opportunity Map', text: 'Complex-query research mapped to revenue potential, competitive difficulty, and AI-answer coverage gaps.' },
        { id: 'cont-pro-2', label: 'Stage 02', title: 'Cluster Blueprint', text: 'Hub-and-spoke architecture with briefs sequenced so authority flows to commercial pages first.' },
        { id: 'cont-pro-3', label: 'Stage 03', title: 'Produce & Review', text: 'Interviews, drafting, fact-checking, and E-E-A-T attribution — shipped in structured monthly sprints.' },
        { id: 'cont-pro-4', label: 'Stage 04', title: 'Measure & Refresh', text: 'Citation tracking, decay detection, and quarterly refresh/prune cycles keep the cluster compounding.' },
      ],
      faqs: [
        { id: 'cont-faq-1', question: 'How many articles will we produce each month?', answer: 'Retainers typically ship 4–12 articles per month depending on depth and research intensity. We optimize for cluster coverage and quality, never volume quotas.' },
        { id: 'cont-faq-2', question: 'Can you guarantee AI Overviews citations?', answer: 'No one can guarantee generative-surface citations — they are non-deterministic. We optimize structure, citations, and attribution to maximize your probability, and we report what actually happens.' },
      ],
    },
    {
      id: 'srv-digital-pr',
      title: 'White-Hat Digital PR & Brand Authority',
      badge: 'Spam-Safe',
      shortDesc:
        'Original data studies, journalist commentary, and high-trust editorial mentions that build durable domain authority immune to Google Spam Updates.',
      deliverables: [
        'Original industry data studies & linkable assets',
        'Tier-1 trade & media relationship outreach',
        'Legacy toxic backlink audit & disavow hygiene',
        'Unlinked brand mention reclamation',
      ],
      outcomeMetric: '100% Zero-Penalty White-Hat Authority Growth',
      iconName: 'ShieldCheck',
      slug: 'digital-pr-authority',
      priceFrom: '$2,000 – $5,000 / mo',
      heroImage: '/images/services-hub.jpg',
      overview:
        'Links are still one of Google\'s strongest signals — but only when they are earned the way editorial teams actually work: original data, genuine expertise, and stories journalists want to tell. We build authority that survives spam updates because every mention is real, relevant, and risk-free.\n\nOur PR desk pairs original research with relationship-driven outreach to trade publications and industry podcasts, then reclaims unlinked brand mentions and retires toxic legacy links so your profile stays clean through every enforcement wave.',
      included: [
        { id: 'pr-inc-1', title: 'Original Data Studies & Linkable Assets', text: 'Survey-powered research and calculators that earn editorial links naturally.' },
        { id: 'pr-inc-2', title: 'Tier-1 Media & Trade Outreach', text: 'Journalist-ready pitches to respected publications in your vertical — no link networks, no PBNs.' },
        { id: 'pr-inc-3', title: 'Toxic Backlink Audit & Disavow Hygiene', text: 'Full link-profile review with safe disavow files and removal campaigns.' },
        { id: 'pr-inc-4', title: 'Unlinked Mention Reclamation', text: 'Finding brands that mention you without linking and converting those into citations.' },
        { id: 'pr-inc-5', title: 'Digital PR Campaign Reporting', text: 'Placement quality, referral traffic, and domain-authority movement reported in plain language.' },
      ],
      process: [
        { id: 'pr-pro-1', label: 'Stage 01', title: 'Authority Baseline', text: 'Link-profile audit, competitor gap analysis, and discovery of your most citable first-hand insights.' },
        { id: 'pr-pro-2', label: 'Stage 02', title: 'Asset & Pitch Production', text: 'We build the linkable asset and craft publication-specific pitches with editorial calendars.' },
        { id: 'pr-pro-3', label: 'Stage 03', title: 'Outreach & Placement', text: 'Relationship-driven outreach tracked to live placements with genuine editorial context.' },
        { id: 'pr-pro-4', label: 'Stage 04', title: 'Protect & Compound', text: 'Ongoing hygiene monitoring and quarterly campaigns that keep authority growing penalty-free.' },
      ],
      faqs: [
        { id: 'pr-faq-1', question: 'Do you guarantee specific link placements?', answer: 'We guarantee effort, transparency, and white-hat method — never guaranteed placements. No honest agency can promise editorial links, and anyone who does is a risk to your site.' },
        { id: 'pr-faq-2', question: 'How is this different from typical link building?', answer: 'Traditional link building often relies on networks Google actively penalizes. We only pursue placements Google\'s own guidance describes as natural: original data, expert commentary, and unlinked mention reclamation.' },
      ],
    },
    {
      id: 'srv-ppc-paid',
      title: 'Precision Search & Paid Social Voyages',
      badge: 'Immediate Lift',
      shortDesc:
        'High-intent Google Ads, Microsoft Search, and LinkedIn demand capture tightly synchronized with your organic keyword intelligence.',
      deliverables: [
        'Search query mining shared live between PPC & SEO',
        'Curvy, fast-loading dedicated conversion landing pages',
        'Offline CRM & revenue attribution tracking',
        'Weekly wasted-spend pruning & creative testing',
      ],
      outcomeMetric: '38% Lower Cost Per Qualified Opportunity',
      iconName: 'TrendingUp',
      slug: 'paid-media',
      priceFrom: '$2,000 – $5,000 / mo',
      heroImage: '/images/svc-paid.jpg',
      overview:
        'Paid media fails when it is run in a silo. We share query-level conversion insights between your organic and paid channels: paid tests validate which commercial angles convert, and organic content builds compounding coverage around them. The result is a single demand-capture system instead of two budgets guessing independently.\n\nEvery account is structured around intent tiers — brand protection, high-intent commercial, and considered-evaluation campaigns — with negative-keyword hygiene, message-matched landing pages, and clean conversion tracking from day one.',
      included: [
        { id: 'ppc-inc-1', title: 'Account Audit & Restructure', text: 'Intent-tiered campaign architecture with quality-score recovery and wasted-spend elimination.' },
        { id: 'ppc-inc-2', title: 'Keyword & Audience Strategy', text: 'High-intent query harvesting from organic data, competitor gap analysis, and B2B audience targeting.' },
        { id: 'ppc-inc-3', title: 'Creative & Message-Match Testing', text: 'Continuous RSA/social creative testing aligned to the exact query or audience intent that triggered the click.' },
        { id: 'ppc-inc-4', title: 'Landing Page CRO Alignment', text: 'Post-click experience refinement so ad promises, page content, and forms stay in one coherent story.' },
        { id: 'ppc-inc-5', title: 'Conversion Tracking & Attribution', text: 'GA4, enhanced conversions, offline-conversion imports, and UTM governance across channels.' },
        { id: 'ppc-inc-6', title: 'Bid, Budget & Pacing Management', text: 'Weekly bid and budget optimization paced to qualified-pipeline targets, not spend deadlines.' },
      ],
      process: [
        { id: 'ppc-pro-1', label: 'Stage 01', title: 'Account & Funnel Audit', text: 'Wasted-spend analysis, tracking validation, and funnel friction review before a single bid changes.' },
        { id: 'ppc-pro-2', label: 'Stage 02', title: 'Restructure & Launch', text: 'Intent-tiered campaigns, negative-keyword baselines, and message-matched landing pages go live.' },
        { id: 'ppc-pro-3', label: 'Stage 03', title: 'Test & Optimize', text: 'Creative and landing-page experiments validated against pipeline quality, iterated weekly.' },
        { id: 'ppc-pro-4', label: 'Stage 04', title: 'Report & Scale', text: 'Monthly cohort attribution reviews decide where the next dollar scales — and where it stops.' },
      ],
      faqs: [
        { id: 'ppc-faq-1', question: 'Is there a minimum ad spend?', answer: 'We recommend at least $3,000/month in media spend for search programs to gather statistically meaningful data. Below that, an audit-plus-consulting model usually delivers more.' },
        { id: 'ppc-faq-2', question: 'How do you report on performance?', answer: 'Monthly pipeline-focused reviews: qualified leads, CAC by channel, cohort attribution, and a scaled/stopped decision log — not impressions and click-through rates.' },
      ],
    },
    {
      id: 'srv-cro-ux',
      title: 'Comfy UX & Conversion Rate Optimization',
      badge: 'Revenue Multiplier',
      shortDesc:
        'Turn existing search traffic into warm conversations through calm blue-and-white interface polish, trust signals, and smart conversational lead flows.',
      deliverables: [
        'Heatmap, scroll-depth & funnel drop-off diagnostics',
        'Conversational chatbot & non-intrusive trigger flows',
        'A/B tested hero clarity & social proof hierarchy',
        'Frictionless mobile contact & proposal experiences',
      ],
      outcomeMetric: '+64% Lift in Visitor-to-Lead Conversion Rate',
      iconName: 'Layers',
      slug: 'analytics-cro',
      priceFrom: '$2,500 – $5,500 / mo',
      heroImage: '/images/svc-analytics.jpg',
      overview:
        'Before you can optimize conversion, you need measurement you believe. We implement GA4, Tag Manager, and Search Console patterns that survive ad-blockers and bot traffic, then build Looker Studio dashboards that answer executive questions in plain language.\n\nOn top of that foundation we run hypothesis-driven CRO: friction audits, form and chatbot optimization, and A/B tests prioritized by revenue impact. After every Google core update, our cohort diagnostics separate measurement shifts from genuine relevance changes — so decisions stay calm and evidence-based.',
      included: [
        { id: 'cro-inc-1', title: 'GA4 & Tag Manager Implementation', text: 'Privacy-conscious measurement plans, key events, enhanced conversions, and data-layer governance.' },
        { id: 'cro-inc-2', title: 'Search Console Cohort Diagnostics', text: 'Page-, device-, and position-level query segmentation that survives update volatility.' },
        { id: 'cro-inc-3', title: 'Looker Studio Executive Dashboards', text: 'Board-ready reporting on pipeline, CAC, and channel contribution — zero vanity metrics.' },
        { id: 'cro-inc-4', title: 'UX & Friction Audits', text: 'Session-review and heatmap-informed audits of forms, funnels, and high-intent landing pages.' },
        { id: 'cro-inc-5', title: 'A/B Testing Program', text: 'Hypothesis backlog, statistical design, and shipped experiments with documented learnings.' },
        { id: 'cro-inc-6', title: 'Post-Update Impact Analysis', text: 'Core-update and spam-update cohort analysis so stakeholders see real shifts, not dashboard noise.' },
      ],
      process: [
        { id: 'cro-pro-1', label: 'Stage 01', title: 'Measurement Foundation', text: 'GA4/GSC/CRM integration and data-quality validation before any optimization begins.' },
        { id: 'cro-pro-2', label: 'Stage 02', title: 'Opportunity Sizing', text: 'Friction audits and funnel analysis ranked by revenue impact and implementation effort.' },
        { id: 'cro-pro-3', label: 'Stage 03', title: 'Experiment Sprints', text: 'Two-week hypothesis cycles: design, ship, measure, document — wins and losses alike.' },
        { id: 'cro-pro-4', label: 'Stage 04', title: 'Dashboard & Cadence', text: 'Executive dashboards and monthly cohort reviews keep the whole team pointed at the same numbers.' },
      ],
      faqs: [
        { id: 'cro-faq-1', question: 'Do we need specific analytics tools already in place?', answer: 'No. Most engagements start with the measurement foundation, which implements GA4, Tag Manager, and Search Console patterns properly — then everything else builds on clean data.' },
        { id: 'cro-faq-2', question: 'How many experiments can we realistically run?', answer: 'It depends on traffic. As a rule of thumb, sites below 10k monthly sessions should prioritize high-impact fixes and qualitative audits over split testing; above 50k, a steady 2–4 experiment cadence works well.' },
      ],
    },
    {
      id: 'srv-local-global',
      title: 'Multi-Location Local & International SEO',
      badge: 'Expansion',
      shortDesc:
        'Dominate Google Business Profile map packs locally or scale cleanly across global regions with bulletproof hreflang and localized intent.',
      deliverables: [
        'Google Business Profile & local entity optimization',
        'Hreflang architecture for multi-region websites',
        'Localized non-templated landing hubs (zero spam risk)',
        'Review velocity & reputation trust workflows',
      ],
      outcomeMetric: 'Top-3 Map & Regional Pack Visibility',
      iconName: 'Globe',
      slug: 'local-international-seo',
      priceFrom: '$2,000 – $6,000 / mo',
      heroImage: '/images/home-hero.jpg',
      overview:
        'Local search lives and dies on proximity, relevance, and prominence — and Google Business Profile is where most of it is decided. We optimize your profile, categories, service areas, and review velocity so nearby customers find you first, then keep that momentum with location-relevant content that never reads like templated spam.\n\nFor international brands, we architect hreflang correctly, localize intent instead of translating word-for-word, and structure regional hubs so each market earns its own visibility without cannibalizing the others.',
      included: [
        { id: 'loc-inc-1', title: 'Google Business Profile Optimization', text: 'Categories, services, attributes, posts, and Q&A tuned for map-pack relevance.' },
        { id: 'loc-inc-2', title: 'Local Entity & Citation Building', text: 'Consistent NAP data, directory hygiene, and local entity associations.' },
        { id: 'loc-inc-3', title: 'Review Velocity & Reputation Workflows', text: 'Compliant review generation and response playbooks that feed prominence.' },
        { id: 'loc-inc-4', title: 'Hreflang Architecture', text: 'Correct language/region targeting for multi-market sites, validated with crawl data.' },
        { id: 'loc-inc-5', title: 'Localized Landing Hubs', text: 'Non-templated location and market pages written for local intent — zero doorway-page risk.' },
      ],
      process: [
        { id: 'loc-pro-1', label: 'Stage 01', title: 'Visibility Baseline', text: 'Map-pack grid studies, competitor prominence analysis, and hreflang/crawl audit.' },
        { id: 'loc-pro-2', label: 'Stage 02', title: 'Profile & Entity Fixes', text: 'Business Profile, citations, and on-site local signals corrected and verified.' },
        { id: 'loc-pro-3', label: 'Stage 03', title: 'Content & Hubs Launch', text: 'Localized hubs and review workflows ship with tracking in place.' },
        { id: 'loc-pro-4', label: 'Stage 04', title: 'Rank & Expand', text: 'Grid rank tracking and quarterly expansion into new locations or markets.' },
      ],
      faqs: [
        { id: 'loc-faq-1', question: 'How long does map-pack movement take?', answer: 'Profile and citation fixes often move rankings within 2–6 weeks; content-driven prominence and review velocity compound over 3–6 months depending on how competitive your market is.' },
        { id: 'loc-faq-2', question: 'Do you create separate pages for every city?', answer: 'Only where we can write genuinely localized content. Thin doorway pages hurt more than help — we prioritize depth in markets that matter over mass-produced templates.' },
      ],
    },
    {
      id: 'srv-email',
      title: 'Email Marketing & Lifecycle',
      badge: 'Lifecycle & Retention',
      shortDesc:
        'Revenue-ready email programs — lifecycle flows, campaigns, and automation that turn one-time subscribers into repeat customers.',
      deliverables: [
        'Lifecycle flow architecture (welcome, abandon, win-back)',
        'Campaign calendar with designed, on-brand templates',
        'List hygiene & deliverability monitoring',
        'A/B testing on subject lines, send times, and offers',
        'ESP & CRM integration (Klaviyo, HubSpot, Mailchimp)',
      ],
      outcomeMetric: '32% of Revenue From Email Within 2 Quarters',
      iconName: 'Mail',
      slug: 'email-marketing',
      priceFrom: '$1,800 – $4,500 / mo',
      heroImage: '/images/svc-content.jpg',
      overview:
        'Email is still the highest-ROI channel most agencies neglect: you own the list, the data, and the margin. We build lifecycle programs that map to real customer journeys — welcome series that convert, abandonment flows that recover revenue, and win-back sequences that reactivate lapsed buyers — instead of blasting the same newsletter to everyone.\n\nEvery program ships with deliverability hygiene (authentication, list cleaning, engagement-based sending) and a testing cadence, so each quarter performs better than the last. We integrate with your ESP and CRM and report on revenue per recipient, not open rates.',
      included: [
        { id: 'em-inc-1', title: 'Lifecycle Flow Architecture', text: 'Welcome, browse/cart abandonment, post-purchase, and win-back flows mapped to your customer journey.' },
        { id: 'em-inc-2', title: 'Campaign Calendar & Templates', text: 'A monthly campaign plan with designed, responsive templates that match your brand system.' },
        { id: 'em-inc-3', title: 'Deliverability & List Hygiene', text: 'SPF/DKIM/DMARC checks, engagement-based sending, and suppression of dead addresses.' },
        { id: 'em-inc-4', title: 'Segmentation & Personalization', text: 'RFM segments, behavioral triggers, and dynamic content blocks that make each send relevant.' },
        { id: 'em-inc-5', title: 'Testing & Reporting', text: 'Subject-line and send-time tests plus revenue-per-recipient dashboards — not vanity open rates.' },
      ],
      process: [
        { id: 'em-pro-1', label: 'Stage 01', title: 'List & Journey Audit', text: 'We review list health, past performance, and your customer journey to find the revenue gaps.' },
        { id: 'em-pro-2', label: 'Stage 02', title: 'Flow & Calendar Build', text: 'Lifecycle flows, templates, and the first quarter of campaigns are designed and built in your ESP.' },
        { id: 'em-pro-3', label: 'Stage 03', title: 'Launch & Verify', text: 'Deliverability checks, trigger testing, and a controlled launch with monitoring on every flow.' },
        { id: 'em-pro-4', label: 'Stage 04', title: 'Optimize & Scale', text: 'Monthly testing cycles and segment expansion grow revenue per recipient quarter over quarter.' },
      ],
      faqs: [
        { id: 'em-faq-1', question: 'Which email platforms do you work with?', answer: 'Klaviyo, HubSpot, Mailchimp, Brevo, and most major ESPs. If you do not have one yet, we recommend and set up the right platform for your stack and budget.' },
        { id: 'em-faq-2', question: 'How fast does email revenue show up?', answer: 'Lifecycle flows (especially abandonment) typically recover measurable revenue within the first 30–60 days. List growth and campaign cadence compound from there.' },
      ],
    },
    {
      id: 'srv-social',
      title: 'Social Media Marketing',
      badge: 'Organic & Paid Social',
      shortDesc:
        'Platform-native social programs for LinkedIn, Instagram, and TikTok that build demand and pipeline — not just vanity metrics.',
      deliverables: [
        'Channel strategy with content pillars per platform',
        'Editorial calendar of native posts, reels, and carousels',
        'Community management & engagement SOPs',
        'Paid amplification of proven organic winners',
        'Monthly analytics tied to site traffic & pipeline',
      ],
      outcomeMetric: '2.7× Qualified Social Engagement Rate',
      iconName: 'MessageCircle',
      slug: 'social-media-marketing',
      priceFrom: '$2,000 – $5,000 / mo',
      heroImage: '/images/blogs-hub.jpg',
      overview:
        'Social fails when it is treated as a broadcast channel. We run social as demand creation: platform-native content built around your customers\u2019 real questions, consistent publishing cadence, and community engagement that turns followers into site visitors — and visitors into pipeline.\n\nEvery program pairs organic content with small, disciplined paid amplification behind proven winners, so budget follows evidence instead of guesses. Reporting connects social to real business outcomes: site sessions, assisted conversions, and qualified engagement — not impressions.',
      included: [
        { id: 'so-inc-1', title: 'Channel & Pillar Strategy', text: 'Platform selection, content pillars, and formatting rules tailored to each network\u2019s algorithm.' },
        { id: 'so-inc-2', title: 'Native Content Production', text: 'Posts, carousels, short-form video scripts, and visuals produced in your brand voice.' },
        { id: 'so-inc-3', title: 'Community Management', text: 'Prompt, on-brand engagement SOPs for comments and DMs that build trust and surface sales signals.' },
        { id: 'so-inc-4', title: 'Paid Amplification', text: 'Boosting only proven organic winners, with audience targeting and creative iteration.' },
        { id: 'so-inc-5', title: 'Pipeline Attribution', text: 'Monthly reporting that ties social activity to site traffic, conversions, and qualified engagement.' },
      ],
      process: [
        { id: 'so-pro-1', label: 'Stage 01', title: 'Audit & Positioning', text: 'We audit your current presence and competitors, then define pillars and cadence per platform.' },
        { id: 'so-pro-2', label: 'Stage 02', title: 'Content Engine Setup', text: 'Editorial calendar, template library, and production workflow go live with your brand approvals.' },
        { id: 'so-pro-3', label: 'Stage 03', title: 'Publish & Engage', text: 'Consistent native publishing with active community management from week one.' },
        { id: 'so-pro-4', label: 'Stage 04', title: 'Amplify & Report', text: 'Winning organic content gets paid amplification; monthly reports tie it all to pipeline.' },
      ],
      faqs: [
        { id: 'so-faq-1', question: 'Which platforms do you recommend first?', answer: 'It depends on where your buyers are: LinkedIn for B2B, Instagram/TikTok for consumer, YouTube for education-heavy products. We start where the audience already is and expand deliberately.' },
        { id: 'so-faq-2', question: 'Do you handle posting and comments, or just strategy?', answer: 'Both. Programs include production, scheduling, and community management — strategy decks without execution do not grow pipelines.' },
      ],
    },
    {
      id: 'srv-webdesign',
      title: 'Web Design & Development',
      badge: 'Conversion-Focused Builds',
      shortDesc:
        'Fast, accessible, SEO-ready websites and landing pages engineered to convert — from marketing sites to headless builds.',
      deliverables: [
        'UX wireframes & conversion-first design system',
        'Responsive build (React/Next.js, Webflow, or Shopify)',
        'Core Web Vitals budget & performance optimization',
        'On-page SEO, schema, and analytics implementation',
        'CMS training, documentation, and handover',
      ],
      outcomeMetric: '95+ Average Lighthouse Performance',
      iconName: 'Monitor',
      slug: 'web-design-development',
      priceFrom: '$4,000 – $12,000 per project',
      heroImage: '/images/svc-technical.jpg',
      overview:
        'A website is the conversion engine everything else points at — and most are slowed down by bloated templates, disconnected analytics, and design decisions made without data. We design and build marketing sites and landing pages with a performance budget from the first wireframe: clean semantics, accessible components, and Core Web Vitals that pass on real devices, not just lab runs.\n\nEvery build ships with on-page SEO and structured data already implemented, analytics wired to business events, and a CMS your team can actually use. We handle redirects and equity preservation for redesigns, so launch day does not cost you rankings.',
      included: [
        { id: 'wd-inc-1', title: 'Conversion-First UX & Wireframes', text: 'Page flows, wireframes, and a design system grounded in your funnel data and brand.' },
        { id: 'wd-inc-2', title: 'Performance-Budget Development', text: 'Fast, responsive builds with Lighthouse budgets enforced before handover.' },
        { id: 'wd-inc-3', title: 'SEO & Schema Implementation', text: 'Semantic HTML, meta/canonical strategy, JSON-LD, and sitemap-ready architecture built in.' },
        { id: 'wd-inc-4', title: 'Analytics & Event Tracking', text: 'GA4, conversion events, and dashboards connected to real business outcomes.' },
        { id: 'wd-inc-5', title: 'CMS, Training & Handover', text: 'Editable CMS setup, documentation, and team training so updates never need a developer.' },
      ],
      process: [
        { id: 'wd-pro-1', label: 'Stage 01', title: 'Discover & Wireframe', text: 'Funnel audit, competitor teardown, and wireframes that map every page to a conversion goal.' },
        { id: 'wd-pro-2', label: 'Stage 02', title: 'Design System', text: 'Visual design in Figma with components, states, and responsive rules documented.' },
        { id: 'wd-pro-3', label: 'Stage 03', title: 'Build & Optimize', text: 'Development against the performance budget, with SEO, schema, and analytics implemented as we go.' },
        { id: 'wd-pro-4', label: 'Stage 04', title: 'QA, Launch & Handover', text: 'Cross-device QA, redirect mapping, launch monitoring, and team training.' },
      ],
      faqs: [
        { id: 'wd-faq-1', question: 'Can you rebuild our existing site without losing rankings?', answer: 'Yes — redesigns get a full URL-mapping and redirect governance plan, plus post-launch monitoring, so accumulated search equity carries over.' },
        { id: 'wd-faq-2', question: 'Which platforms do you build on?', answer: 'React/Next.js for custom performance-critical sites, Webflow for marketing teams, and Shopify for commerce. We recommend based on your team and roadmap, not preference.' },
      ],
    },
    {
      id: 'srv-video',
      title: 'Video Marketing & YouTube SEO',
      badge: 'Video & YouTube SEO',
      shortDesc:
        'YouTube and short-form video programs that rank, educate, and convert — with chapters, schema, and repurposing built in.',
      deliverables: [
        'Video strategy & content roadmap by funnel stage',
        'YouTube SEO: titles, chapters, descriptions, and VideoObject schema',
        'Short-form repurposing for Shorts, Reels, and TikTok',
        'Embedding, video sitemaps, and thumbnail optimization',
        'Retention analytics & iteration on every upload',
      ],
      outcomeMetric: '4.2× Video-Assisted Organic Growth',
      iconName: 'Video',
      slug: 'video-marketing',
      priceFrom: '$2,500 – $6,000 / mo',
      heroImage: '/images/blog-ai.jpg',
      overview:
        'Video is where product education and search intent meet — and YouTube is the second largest search engine most brands still treat as an afterthought. We plan video around real search questions and buying stages, then optimize every upload the way SEO articles get optimized: keyword-informed titles, chaptered descriptions, thumbnails tested for CTR, and VideoObject schema so surfaces understand the content.\n\nLong-form anchors get repurposed into Shorts, Reels, and embedded players across your site, multiplying one production effort into a full-funnel presence. Retention analytics tell us what to make next, so the channel compounds instead of guessing.',
      included: [
        { id: 'vi-inc-1', title: 'Video Strategy & Roadmap', text: 'A quarter of video topics mapped to search intent and funnel stage, prioritized by opportunity.' },
        { id: 'vi-inc-2', title: 'YouTube SEO Optimization', text: 'Titles, descriptions, chapters, tags, and VideoObject schema optimized for search and suggested feeds.' },
        { id: 'vi-inc-3', title: 'Short-Form Repurposing', text: 'Each long-form video cut into Shorts/Reels/TikTok clips to feed discovery channels.' },
        { id: 'vi-inc-4', title: 'On-Site Video Embedding', text: 'Strategic embedding, video sitemaps, and lazy-load patterns that keep Core Web Vitals intact.' },
        { id: 'vi-inc-5', title: 'Thumbnail & CTR Testing', text: 'Thumbnail concepts and title variants tested to lift click-through, the metric YouTube rewards most.' },
      ],
      process: [
        { id: 'vi-pro-1', label: 'Stage 01', title: 'Intent & Gap Research', text: 'We map the questions your audience searches for and the video gaps your competitors leave open.' },
        { id: 'vi-pro-2', label: 'Stage 02', title: 'Production Pipeline', text: 'Scripts, shoot guidance, and editing workflow established with your team or our producers.' },
        { id: 'vi-pro-3', label: 'Stage 03', title: 'Optimize & Publish', text: 'Every upload shipped with full YouTube SEO, chapters, schema, and repurposed short-form cuts.' },
        { id: 'vi-pro-4', label: 'Stage 04', title: 'Measure & Iterate', text: 'Retention, CTR, and assisted-conversion analysis steers the next quarter\u2019s content roadmap.' },
      ],
      faqs: [
        { id: 'vi-faq-1', question: 'Do we need to appear on camera?', answer: 'Not necessarily. Many programs run on screen recordings, voiceover with motion graphics, or animated explainers. We design formats that fit your comfort and budget.' },
        { id: 'vi-faq-2', question: 'How does video connect to SEO results?', answer: 'YouTube rankings feed Google search results, embedded video increases time-on-page, and video-branded queries build search demand — all measured alongside your organic pipeline.' },
      ],
    },
    {
      id: 'srv-marketplace',
      title: 'Marketplace & Amazon SEO',
      badge: 'Marketplace Growth',
      shortDesc:
        'Amazon and marketplace listing optimization that wins search inside the marketplace — and feeds your brand\u2019s own SERP presence.',
      deliverables: [
        'Keyword & competitor listing audits per ASIN',
        'Listing optimization: titles, bullets, backend terms, A+ content',
        'Review & rating compliance workflows',
        'Sponsored Products & Brands management',
        'Marketplace-to-brand-site traffic strategy',
      ],
      outcomeMetric: '+118% Marketplace Listing Conversion',
      iconName: 'ShoppingBag',
      slug: 'marketplace-amazon-seo',
      priceFrom: '$1,500 – $4,000 / mo',
      heroImage: '/images/svc-paid.jpg',
      overview:
        'Marketplace search is its own ecosystem: Amazon\u2019s A9/A10 algorithm weighs sales velocity, reviews, conversion, and relevance differently than Google — and the same principles apply to Walmart Marketplace, Target Plus, and your own product SERP. We optimize listings the way good SEO works: keyword-informed titles and bullets, conversion-focused imagery and A+ content, and backend terms that capture queries your visible copy cannot.\n\nBeyond the listing, we manage sponsored campaigns against ACOS targets, keep review workflows compliant with platform policy, and build the bridge between marketplace and brand site so marketplace demand lifts your owned search presence instead of staying trapped in the marketplace.',
      included: [
        { id: 'mk-inc-1', title: 'ASIN-Level Keyword Audits', text: 'Search-term reports, competitor benchmarking, and relevance scoring for every priority ASIN.' },
        { id: 'mk-inc-2', title: 'Listing Copy & A+ Optimization', text: 'Titles, bullets, backend search terms, and A+/EBC content rewritten for rank and conversion.' },
        { id: 'mk-inc-3', title: 'Review & Rating Programs', text: 'Policy-compliant review generation (Vine, automate, request-a-review flows) and response playbooks.' },
        { id: 'mk-inc-4', title: 'Sponsored Products Management', text: 'Campaign structure, bid management, and negative-keyword hygiene tuned to ACOS/TACOS targets.' },
        { id: 'mk-inc-5', title: 'Brand Bridge Strategy', text: 'Packaging, insert, and site strategy that converts marketplace buyers into owned-channel customers.' },
      ],
      process: [
        { id: 'mk-pro-1', label: 'Stage 01', title: 'Listing & Market Audit', text: 'ASIN-level keyword, competitor, and conversion audits across your priority marketplaces.' },
        { id: 'mk-pro-2', label: 'Stage 02', title: 'Optimization Sprint', text: 'Rewritten listings, A+ content, and backend terms ship per ASIN with before/after baselines.' },
        { id: 'mk-pro-3', label: 'Stage 03', title: 'Ads & Reviews Launch', text: 'Sponsored campaigns go live against ACOS targets alongside compliant review workflows.' },
        { id: 'mk-pro-4', label: 'Stage 04', title: 'Track & Expand', text: 'Rank, conversion, and TACOS tracking steers expansion into new ASINs or marketplaces.' },
      ],
      faqs: [
        { id: 'mk-faq-1', question: 'Do you only work with Amazon?', answer: 'No — we optimize for Amazon, Walmart, Target Plus, and other marketplaces where your category buys, plus the brand-site search presence those channels influence.' },
        { id: 'mk-faq-2', question: 'Can you help if our reviews are weak?', answer: 'Yes — review velocity is a ranking factor. We build policy-compliant programs (Vine, automated request-a-review, insert strategy) to recover rating momentum safely.' },
      ],
    },
  ],

  pricingTiers: [
    {
      id: 'tier-harbor',
      name: 'Harbor Launch',
      subtitle: 'Ideal for growing brands establishing clean technical & local search authority.',
      monthlyPrice: '$2,400',
      cadenceNote: '/month · 90-day initial voyage, rolling monthly after',
      highlighted: false,
      features: [
        'Complete Technical SEO & Canonical Hygiene',
        '4 E-E-A-T Audited Long-Form Articles / Mo',
        'Enriched JSON-LD Schema Implementation',
        'Monthly Freshness Refresh on 3 Existing Pages',
        'Live KPI Dashboard & Bi-Weekly Loom Updates',
      ],
      ctaText: 'Select Harbor Launch',
    },
    {
      id: 'tier-horizon',
      name: 'Horizon Accelerator',
      subtitle: 'Our signature full-stack SEO, E-E-A-T content, Digital PR & CRO growth partnership.',
      monthlyPrice: '$4,800',
      cadenceNote: '/month · Senior Search Architect + Content Lead dedicated',
      highlighted: true,
      features: [
        'Everything in Harbor Launch + Priority Sprints',
        '8 E-E-A-T & Complex-Query Articles / Mo',
        'White-Hat Digital PR & Editorial Authority Outreach',
        'Google Core & Spam Update Real-Time Protection',
        'Conversion Rate Optimization & Funnel Testing',
        'Bi-Weekly Live Strategy Calls with Senior Founders',
      ],
      ctaText: 'Start Horizon Voyage',
    },
    {
      id: 'tier-enterprise',
      name: 'Odyssey Enterprise',
      subtitle: 'Custom multi-market organic + paid search orchestration for category leaders.',
      monthlyPrice: '$8,900+',
      cadenceNote: '/month · Custom SLA, multi-domain & international scope',
      highlighted: false,
      features: [
        'Enterprise Crawl Budget & Log-File Engineering',
        '15+ Practitioner-Reviewed Editorial & Data Assets',
        'Synchronized Paid Search (PPC) + Organic Intelligence',
        'International Hreflang & Multi-Surface Discover Scale',
        'Dedicated Slack Channel & Executive Board Reporting',
      ],
      ctaText: 'Design Custom Odyssey',
    },
  ],

  testimonials: [
    {
      id: 'test-1',
      quote:
        'Rank Voyage is the calmest, sharpest marketing team we have ever hired. While competitors panicked during the November and December 2026 Google Core Updates, our non-branded demo requests grew 42%.',
      clientName: 'Hannah Lindqvist',
      clientRole: 'VP of Marketing',
      company: 'CloudPulse FinTech',
      resultPill: '+184% Organic SQLs in 7 Months',
      rating: 5,
      featured: true,
    },
    {
      id: 'test-2',
      quote:
        'Every deliverable arrives polished, fact-checked, and backed by structured schema. Their senior strategists explain everything clearly without agency fluff—working with them genuinely feels effortless.',
      clientName: 'Devon Patel',
      clientRole: 'Founder & CEO',
      company: 'Veridian Health Systems',
      resultPill: '3.4× Return on Organic Retainer',
      rating: 5,
      featured: true,
    },
    {
      id: 'test-3',
      quote:
        'Consolidating our legacy blog and adding E-E-A-T author entities turned stagnant traffic into our #1 acquisition channel, plus unlocked 90,000+ monthly Google Discover clicks.',
      clientName: 'Claire Beaumont',
      clientRole: 'Head of Digital Commerce',
      company: 'Lumina Home & Living',
      resultPill: '+90K Monthly Discover Visits',
      rating: 4,
      featured: true,
    },
  ],

  stats: [
    {
      id: 'st-1',
      value: '13+ Yrs',
      label: 'Senior Search Experience',
      detail: 'Guiding brands calmly since Panda & Penguin through 2027 Core systems',
    },
    {
      id: 'st-2',
      value: '96.4%',
      label: 'Client Retention Rate',
      detail: 'Pleasant, zero-lock-in partnerships built on transparent pipeline ROI',
    },
    {
      id: 'st-3',
      value: '140+',
      label: 'Growth Voyages Scaled',
      detail: 'Across SaaS, FinTech, Healthcare, eCommerce & multi-location services',
    },
    {
      id: 'st-4',
      value: '16-Point',
      label: 'E-E-A-T & SEO Standard',
      detail: 'Every page & blog audited for canonicals, schema, freshness & intent',
    },
  ],

  redirects: [
    {
      id: 'red-1',
      sourcePath: '/old-seo-packages',
      targetUrl: '/services',
      statusCode: '301',
      active: true,
      notes: 'Legacy pricing URL migrated cleanly to unified Services page',
      hits: 142,
      createdAt: '2026-10-12',
    },
    {
      id: 'red-2',
      sourcePath: '/google-updates-2026',
      targetUrl: '/blogs/november-december-2026-google-core-updates-personalization',
      statusCode: '301',
      active: true,
      notes: 'Short vanity campaign URL pointing to Q4 2026 Core Update guide',
      hits: 89,
      createdAt: '2026-12-19',
    },
    {
      id: 'red-3',
      sourcePath: '/book-audit',
      targetUrl: '/hire-us',
      statusCode: '302',
      active: true,
      notes: 'Seasonal Q1 2027 audit landing redirect',
      hits: 54,
      createdAt: '2026-12-20',
    },
    {
      id: 'red-4',
      sourcePath: '/deprecated-tag-archive',
      targetUrl: '',
      statusCode: '410',
      active: true,
      notes: 'Intentionally retired thin tag archive returning clean 410 Gone',
      hits: 17,
      createdAt: '2026-09-28',
    },
  ],

  navFooter: {
    brandName: 'Rank Voyage',
    brandSubtext: 'Calm, Futuristic Search Growth',
    navbarLinks: [
      { id: 'nav-home', label: 'Home', path: '/', isButton: false, visible: true, openInNewTab: false },
      { id: 'nav-blogs', label: 'Blogs', path: '/blogs', isButton: false, visible: true, openInNewTab: false },
      { id: 'nav-services', label: 'Services', path: '/services', isButton: false, visible: true, openInNewTab: false },
      { id: 'nav-contact', label: 'Contact Now', path: '/contact', isButton: false, visible: true, openInNewTab: false },
      { id: 'nav-hire', label: 'Hire Us', path: '/hire-us', isButton: true, visible: true, openInNewTab: false },
    ],
    footerTagline:
      'Charting calm, ethical, and compounding digital growth for ambitious brands—engineered for 2027 search and human delight.',
    footerCopyright: '© 2026 Rank Voyage Digital Marketing Agency. All rights reserved.',
    footerNotes: '',
    footerColumns: [
      {
        id: 'fcol-company',
        heading: 'Agency & Solutions',
        links: [
          { id: 'fl-1', label: 'About Rank Voyage', path: '/', openInNewTab: false },
          { id: 'fl-2', label: 'Technical SEO & E-E-A-T', path: '/services', openInNewTab: false },
          { id: 'fl-3', label: 'Request 90-Day Proposal', path: '/hire-us', openInNewTab: false },
          { id: 'fl-4', label: 'Speak With a Strategist', path: '/contact', openInNewTab: false },
        ],
      },
      {
        id: 'fcol-insights',
        heading: 'Latest Google Update Briefings',
        links: [
          {
            id: 'fl-5',
            label: 'January 2027 Core Update Guide',
            path: '/blogs/january-2027-google-core-update-freshness-complex-queries',
            openInNewTab: false,
          },
          {
            id: 'fl-6',
            label: 'Nov & Dec 2026 Core Updates',
            path: '/blogs/november-december-2026-google-core-updates-personalization',
            openInNewTab: false,
          },
          {
            id: 'fl-7',
            label: '2026 Google Spam Enforcement',
            path: '/blogs/google-spam-updates-2026-scaled-content-enforcement',
            openInNewTab: false,
          },
          {
            id: 'fl-8',
            label: 'Google Search Status History ↗',
            path: GOOGLE_STATUS_HISTORY_URL,
            openInNewTab: true,
          },
        ],
      },
      {
        id: 'fcol-governance',
        heading: 'CMS & Site Governance',
        links: [
          { id: 'fl-9', label: 'All SEO Articles', path: '/blogs', openInNewTab: false },
          { id: 'fl-10', label: '2027 E-E-A-T Schema Blueprint', path: '/blogs/eeat-structured-data-seo-blueprint-2027', openInNewTab: false },
          { id: 'fl-11', label: 'Hire Rank Voyage', path: '/hire-us', openInNewTab: false },
        ],
      },
    ],
    contact: {
      formSubmitEmail: 'your-email@rankvoyage-placeholder.com',
      phoneDisplay: '+1 (000) 555-0199 (Placeholder)',
      phoneHref: '+10005550199',
      whatsappNumber: '10005550199',
      whatsappPrefill: 'Hi Rank Voyage! I would love to discuss growing our organic search & digital marketing.',
      publicEmail: 'hello@rankvoyage-placeholder.com',
      officeAddress: 'Suite 400, 100 Horizon Bay Blvd, Your City, ST 00000 (Placeholder)',
      workingHours: 'Mon – Fri · 9:00 AM – 6:00 PM (Your Local Timezone)',
      canonicalBaseUrl: 'https://www.rankvoyage.com',
      linkedinUrl: 'https://www.linkedin.com',
      twitterUrl: 'https://x.com',
      youtubeUrl: 'https://www.youtube.com',
      instagramUrl: 'https://www.instagram.com',
    },
    popup: {
      enabled: true,
      delaySeconds: 5,
      scrollPercent: 50,
      headline: 'Wanna connect or hire us?',
      subtext:
        'Let’s chart a calm, predictable search & digital growth voyage for your business. Share a quick note or jump straight to your 90-day roadmap—zero pressure.',
      ctaLabel: 'Send & Connect Now',
    },
  },

  leads: [
    {
      id: 'lead-demo-1',
      source: 'Chatbot',
      visitorName: 'Jordan Vance (Sample Lead)',
      businessName: 'Northstar Cloud CRM',
      email: 'jordan@northstar-sample.io',
      phoneOrWhatsapp: '+1 (555) 234-8890',
      websiteUrl: 'https://northstarcrm.example',
      serviceInterest: 'Technical SEO & Core Update Recovery',
      budgetRange: '$4,500 – $7,500 / mo',
      message: 'Looking to prepare our SaaS resource hub ahead of the January 2027 Google Core Update.',
      deliveryMode: 'placeholder-preview',
      customAnswers: [],
      createdAt: '2026-12-28 14:20',
    },
  ],
};