import { describe, expect, it } from 'vitest';
import { buildCanonicalUrl, evaluateBlogSEO, getBlogPlainText, countBlogWords } from './seoAudit';
import type { BlogPost, AuthorEEAT } from '../types/cms';

const author = {
  id: 'author-elena',
  name: 'Elena Vance, M.S.',
  role: 'Principal Search Architect',
  experienceYears: '13+ Years',
  credentials: ['Technical SEO', 'Schema.org'],
  bio: 'Elena leads algorithmic resilience work at Rank Voyage.',
  avatarUrl: '/images/author-elena.svg',
  avatarSpec: 'Square',
  linkedinUrl: 'https://www.linkedin.com',
  twitterUrl: 'https://x.com',
  searchCentralUrl: 'https://status.search.google.com',
  reviewedByName: 'Marcus Sterling',
  reviewedByRole: 'Head of Content',
  officialSourceLabel: 'Google Search Status Dashboard',
  officialSourceUrl: 'https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history',
} as AuthorEEAT;

const KP = 'core update recovery';

// Build ~760 words of markdown with the keyphrase only in headings (keeps density in range).
const makeContent = (): string => {
  const filler =
    'Start from a clean Search Console baseline and compare click and impression trends week over week. ' +
    'Group affected URLs by template so you can separate genuine relevance loss from measurement noise. ' +
    'Document every change you make, because rollback decisions depend on a trustworthy change log. ';
  return [
    `## Why ${KP} matters`,
    filler.repeat(12),
    `## The ${KP} checklist`,
    filler.repeat(12),
    `### Common ${KP} mistakes`,
    filler.repeat(12),
    `## Pair ${KP} with [content strategy](/blogs) and a [technical audit](/services/technical-seo)`,
    filler.repeat(12),
  ].join('\n\n');
};

const richPost = {
  id: 'b1',
  slug: 'core-update-recovery-playbook',
  title: 'Core Update Recovery Playbook',
  subtitle: 'A calm, evidence-led method.',
  category: 'Google Core Updates',
  publishedAt: '2026-12-20',
  updatedAt: '2026-12-27',
  readTimeMinutes: 9,
  featuredImage: '/images/blog-core-update.jpg',
  featuredImageAlt: 'Core update recovery analytics dashboard for SEO teams',
  featuredImageSpec: '16:9',
  excerpt: 'A complete core update recovery playbook.',
  content: makeContent(),
  contentFormat: 'markdown',
  keyTakeaways: [{ id: 'kt1', text: 'Baseline before you change anything.' }],
  faqs: [
    { id: 'f1', question: 'How long does recovery take?', answer: 'Often several update cycles.' },
    { id: 'f2', question: 'Do we need developers?', answer: 'Sometimes, for rendering fixes.' },
  ],
  citations: [
    {
      id: 'c1',
      title: 'Google Search Central',
      publisher: 'Google',
      url: 'https://developers.google.com/search',
      accessedDate: '2026-12-27',
    },
  ],
  author,
  featured: true,
  status: 'published',
  seo: {
    focusKeyphrase: KP,
    metaTitle: 'Core Update Recovery Playbook for SEO Teams (2027)',
    metaDescription:
      'A complete core update recovery playbook with Search Console baselines, prioritized fixes, and an E-E-A-T author box for lasting trust.',
    metaKeywords: 'core update recovery, google core update, seo recovery, search console, technical seo',
    canonicalOverride: '',
    robotsIndex: true,
    robotsFollow: true,
    ogTitle: 'Core Update Recovery Playbook',
    ogDescription: 'A complete core update recovery playbook.',
    ogImage: '/images/blog-core-update.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'WebPage',
  },
} as unknown as BlogPost;

describe('buildCanonicalUrl', () => {
  it('returns a non-empty override untouched', () => {
    expect(buildCanonicalUrl('https://rankvoyage.com', '/anything', 'https://other.com/page')).toBe(
      'https://other.com/page'
    );
  });

  it('joins the base origin and pathname, trimming trailing slashes', () => {
    expect(buildCanonicalUrl('https://rankvoyage.com///', '/blogs/post')).toBe(
      'https://rankvoyage.com/blogs/post'
    );
  });

  it('maps the root pathname to a trailing slash', () => {
    expect(buildCanonicalUrl('https://rankvoyage.com', '/')).toBe('https://rankvoyage.com/');
  });

  it('applies canonicalization options (lowercase + strip trailing slash)', () => {
    expect(
      buildCanonicalUrl('https://rankvoyage.com', '/Blogs/Post/', '', {
        forceLowercase: true,
        stripTrailingSlash: true,
      })
    ).toBe('https://rankvoyage.com/blogs/post');
  });
});

describe('getBlogPlainText / countBlogWords', () => {
  it('strips markdown syntax from markdown content', () => {
    const text = getBlogPlainText(richPost);
    expect(text).not.toContain('##');
    expect(text).toContain('core update recovery');
  });

  it('strips HTML from rich-text content', () => {
    const rich = {
      ...richPost,
      contentFormat: 'richtext',
      content: '<h2>Headline</h2><p>Paragraph about <strong>core update recovery</strong>.</p>',
    } as BlogPost;
    const text = getBlogPlainText(rich);
    expect(text).not.toContain('<');
    expect(text).toContain('core update recovery');
  });

  it('counts words for the active format', () => {
    expect(countBlogWords(richPost)).toBeGreaterThan(600);
  });
});

describe('evaluateBlogSEO', () => {
  it('always returns exactly 16 checks with a bounded score', () => {
    const result = evaluateBlogSEO(richPost);
    expect(result.checks).toHaveLength(16);
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(100);
    expect(result.passedCount).toBeLessThanOrEqual(16);
  });

  it('scores a content-rich post higher than an empty stub', () => {
    const rich = evaluateBlogSEO(richPost);
    const stub = evaluateBlogSEO({
      id: 'stub',
      slug: 'stub',
      title: 'Hi',
      content: '',
      contentFormat: 'markdown',
      seo: { focusKeyphrase: '', metaTitle: '', metaDescription: '', metaKeywords: '' },
    } as unknown as BlogPost);
    expect(rich.score).toBeGreaterThan(stub.score);
    expect(rich.passedCount).toBeGreaterThan(stub.passedCount);
  });
});