import { BlogPost, AuthorEEAT } from '../types/cms';
import { stripHtml } from './sanitizeHtml';

export interface SEOAuditCheckResult {
  id: string;
  number: number;
  title: string;
  category: 'Keyphrase' | 'Meta & SERP' | 'Content Structure' | 'Links & Media' | 'E-E-A-T & Schema';
  status: 'pass' | 'warn' | 'fail';
  weight: number;
  earned: number;
  currentValue: string;
  recommendation: string;
  targetFieldId: string;
}

export interface BlogSEOAuditSummary {
  score: number;
  gradeLabel: 'Excellent · Ready to Rank' | 'Strong · Minor Polish' | 'Needs Optimization';
  passedCount: number;
  warningCount: number;
  failedCount: number;
  checks: SEOAuditCheckResult[];
  fixTheseFirst: SEOAuditCheckResult[];
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/#{1,6}\s+/g, ' ')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/[*_~`>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Plain text for audits/word counts: markdown for markdown posts, HTML-stripped for rich text. */
export function getBlogPlainText(blog: BlogPost): string {
  const content = blog.content || '';
  return blog.contentFormat === 'richtext' ? stripHtml(content) : stripMarkdown(content);
}

export function countWords(text: string): number {
  const clean = stripMarkdown(text);
  if (!clean) return 0;
  return clean.split(/\s+/).filter(Boolean).length;
}

export function countBlogWords(blog: BlogPost): number {
  const clean = getBlogPlainText(blog);
  if (!clean) return 0;
  return clean.split(/\s+/).filter(Boolean).length;
}

export function evaluateBlogSEO(blog: BlogPost): BlogSEOAuditSummary {
  const checks: SEOAuditCheckResult[] = [];
  // Tolerate legacy/imported posts that predate the author object.
  const author = blog.author || ({} as AuthorEEAT);
  const kp = (blog.seo.focusKeyphrase || '').trim().toLowerCase();
  const kpWords = kp.split(/\s+/).filter(Boolean);

  const metaTitle = (blog.seo.metaTitle || blog.title || '').trim();
  const metaDesc = (blog.seo.metaDescription || '').trim();
  const slug = (blog.slug || '').trim().toLowerCase();
  const isRich = blog.contentFormat === 'richtext';
  const rawContent = blog.content || '';
  const plainBody = isRich ? stripHtml(rawContent) : stripMarkdown(rawContent);
  const wordCount = countBlogWords(blog);

  // Extract headings (markdown ##/### or rich-text <h2>/<h3>)
  const headingsText: string[] = isRich
    ? (rawContent.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi) || []).map((h) =>
        stripHtml(h.replace(/<[^>]+>/g, '')).toLowerCase()
      )
    : (rawContent.match(/^#{2,3}\s+.+$/gm) || []).map((h) =>
        h.replace(/^#{2,3}\s+/, '').toLowerCase()
      );

  // Extract links (markdown [text](url) or rich-text href="…")
  const internalLinks: string[] = [];
  const externalLinks: string[] = [];
  const pushHref = (href: string) => {
    const clean = href.trim();
    if (clean.startsWith('/') || clean.includes('rankvoyage')) {
      internalLinks.push(clean);
    } else if (clean.startsWith('http://') || clean.startsWith('https://')) {
      externalLinks.push(clean);
    }
  };
  if (isRich) {
    const hrefRegex = /href\s*=\s*["']([^"']+)["']/gi;
    let hrefMatch: RegExpExecArray | null;
    while ((hrefMatch = hrefRegex.exec(rawContent)) !== null) {
      pushHref(hrefMatch[1]);
    }
  } else {
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let match: RegExpExecArray | null;
    while ((match = linkRegex.exec(rawContent)) !== null) {
      pushHref(match[2]);
    }
  }

  // Helper to check if keyphrase (or >=75% of its significant words) appears in target text
  const containsKeyphrase = (target: string): { exact: boolean; partial: boolean } => {
    if (!kp) return { exact: false, partial: false };
    const low = target.toLowerCase();
    if (low.includes(kp)) return { exact: true, partial: true };
    const sigWords = kpWords.filter((w) => w.length > 2);
    if (sigWords.length === 0) return { exact: false, partial: false };
    const matched = sigWords.filter((w) => low.includes(w));
    return {
      exact: false,
      partial: matched.length >= Math.ceil(sigWords.length * 0.75),
    };
  };

  // 1. Focus Keyphrase Defined & Length
  {
    const weight = 8;
    if (!kp) {
      checks.push({
        id: 'kp-defined',
        number: 1,
        title: 'Focus Keyphrase Defined & Optimal Length',
        category: 'Keyphrase',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: 'Empty',
        recommendation: 'Set a clear 2–6 word focus keyphrase representing primary search intent.',
        targetFieldId: 'field-focus-keyphrase',
      });
    } else if (kpWords.length >= 2 && kpWords.length <= 6) {
      checks.push({
        id: 'kp-defined',
        number: 1,
        title: 'Focus Keyphrase Defined & Optimal Length',
        category: 'Keyphrase',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `"${blog.seo.focusKeyphrase}" (${kpWords.length} words)`,
        recommendation: 'Focus keyphrase is specific and well-scoped.',
        targetFieldId: 'field-focus-keyphrase',
      });
    } else {
      checks.push({
        id: 'kp-defined',
        number: 1,
        title: 'Focus Keyphrase Defined & Optimal Length',
        category: 'Keyphrase',
        status: 'warn',
        weight,
        earned: 4,
        currentValue: `${kpWords.length} word(s)`,
        recommendation: 'Aim for 2–6 words so the focus keyphrase captures clear commercial or informational intent.',
        targetFieldId: 'field-focus-keyphrase',
      });
    }
  }

  // 2. Focus Keyphrase in SEO Meta Title
  {
    const weight = 8;
    const matchTitle = containsKeyphrase(metaTitle);
    if (matchTitle.exact) {
      checks.push({
        id: 'kp-in-title',
        number: 2,
        title: 'Focus Keyphrase in SEO Title',
        category: 'Meta & SERP',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: 'Exact match in Meta Title',
        recommendation: 'SEO title includes your exact focus keyphrase.',
        targetFieldId: 'field-meta-title',
      });
    } else if (matchTitle.partial) {
      checks.push({
        id: 'kp-in-title',
        number: 2,
        title: 'Focus Keyphrase in SEO Title',
        category: 'Meta & SERP',
        status: 'warn',
        weight,
        earned: 5,
        currentValue: 'Partial term match in Meta Title',
        recommendation: 'Include the exact focus keyphrase phrase inside the SEO Meta Title for stronger topical alignment.',
        targetFieldId: 'field-meta-title',
      });
    } else {
      checks.push({
        id: 'kp-in-title',
        number: 2,
        title: 'Focus Keyphrase in SEO Title',
        category: 'Meta & SERP',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: 'Missing from Meta Title',
        recommendation: 'Add your focus keyphrase near the beginning of the SEO Meta Title.',
        targetFieldId: 'field-meta-title',
      });
    }
  }

  // 3. SEO Meta Title Length (45-62 chars)
  {
    const weight = 6;
    const len = metaTitle.length;
    if (len >= 45 && len <= 62) {
      checks.push({
        id: 'meta-title-len',
        number: 3,
        title: 'SEO Meta Title Pixel & Character Length',
        category: 'Meta & SERP',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `${len} chars (Optimal 45–62)`,
        recommendation: 'Meta title fits cleanly in desktop and mobile Google SERPs without truncation.',
        targetFieldId: 'field-meta-title',
      });
    } else if (len >= 35 && len <= 70) {
      checks.push({
        id: 'meta-title-len',
        number: 3,
        title: 'SEO Meta Title Pixel & Character Length',
        category: 'Meta & SERP',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: `${len} chars`,
        recommendation: 'Trim or expand your SEO Meta Title to 45–62 characters to prevent SERP ellipsis.',
        targetFieldId: 'field-meta-title',
      });
    } else {
      checks.push({
        id: 'meta-title-len',
        number: 3,
        title: 'SEO Meta Title Pixel & Character Length',
        category: 'Meta & SERP',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: `${len} chars`,
        recommendation: 'Write a compelling 45–62 character SEO Meta Title.',
        targetFieldId: 'field-meta-title',
      });
    }
  }

  // 4. Focus Keyphrase in Meta Description
  {
    const weight = 6;
    const matchDesc = containsKeyphrase(metaDesc);
    if (matchDesc.exact) {
      checks.push({
        id: 'kp-in-desc',
        number: 4,
        title: 'Focus Keyphrase in Meta Description',
        category: 'Meta & SERP',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: 'Exact match present',
        recommendation: 'Google bolds matching search terms in the description snippet, boosting CTR.',
        targetFieldId: 'field-meta-description',
      });
    } else if (matchDesc.partial) {
      checks.push({
        id: 'kp-in-desc',
        number: 4,
        title: 'Focus Keyphrase in Meta Description',
        category: 'Meta & SERP',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: 'Partial match',
        recommendation: 'Include the exact focus keyphrase naturally inside the Meta Description.',
        targetFieldId: 'field-meta-description',
      });
    } else {
      checks.push({
        id: 'kp-in-desc',
        number: 4,
        title: 'Focus Keyphrase in Meta Description',
        category: 'Meta & SERP',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: 'Not found',
        recommendation: 'Weave your focus keyphrase into the Meta Description to lift organic click-through rate.',
        targetFieldId: 'field-meta-description',
      });
    }
  }

  // 5. Meta Description Length (120-160 chars)
  {
    const weight = 6;
    const len = metaDesc.length;
    if (len >= 120 && len <= 160) {
      checks.push({
        id: 'meta-desc-len',
        number: 5,
        title: 'Meta Description Length (120–160 chars)',
        category: 'Meta & SERP',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `${len} chars`,
        recommendation: 'Meta description length is right inside the sweet spot for desktop and mobile snippets.',
        targetFieldId: 'field-meta-description',
      });
    } else if (len >= 90 && len <= 175) {
      checks.push({
        id: 'meta-desc-len',
        number: 5,
        title: 'Meta Description Length (120–160 chars)',
        category: 'Meta & SERP',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: `${len} chars`,
        recommendation: 'Adjust Meta Description to 120–160 characters so Google displays your full value proposition.',
        targetFieldId: 'field-meta-description',
      });
    } else {
      checks.push({
        id: 'meta-desc-len',
        number: 5,
        title: 'Meta Description Length (120–160 chars)',
        category: 'Meta & SERP',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: `${len} chars`,
        recommendation: 'Write a 120–160 character Meta Description summarizing key insights.',
        targetFieldId: 'field-meta-description',
      });
    }
  }

  // 6. URL Slug Cleanliness & Keyphrase Alignment
  {
    const weight = 6;
    const cleanSlugFormat = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 75;
    const slugWithSpaces = slug.replace(/-/g, ' ');
    const slugMatch = containsKeyphrase(slugWithSpaces);
    if (cleanSlugFormat && (slugMatch.exact || slugMatch.partial)) {
      checks.push({
        id: 'slug-kp',
        number: 6,
        title: 'SEO-Friendly URL Slug with Keyphrase',
        category: 'Meta & SERP',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `/blogs/${slug}`,
        recommendation: 'URL slug is clean, lowercase, hyphenated, and aligned with the focus keyphrase.',
        targetFieldId: 'field-blog-slug',
      });
    } else if (cleanSlugFormat) {
      checks.push({
        id: 'slug-kp',
        number: 6,
        title: 'SEO-Friendly URL Slug with Keyphrase',
        category: 'Meta & SERP',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: `/blogs/${slug}`,
        recommendation: 'Include core terms from your focus keyphrase in the URL slug.',
        targetFieldId: 'field-blog-slug',
      });
    } else {
      checks.push({
        id: 'slug-kp',
        number: 6,
        title: 'SEO-Friendly URL Slug with Keyphrase',
        category: 'Meta & SERP',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: slug || 'Empty slug',
        recommendation: 'Use lowercase hyphenated words under 75 characters containing your focus keyphrase.',
        targetFieldId: 'field-blog-slug',
      });
    }
  }

  // 7. Focus Keyphrase in Opening Introduction (First 150 words)
  {
    const weight = 6;
    const first150Words = plainBody.split(/\s+/).slice(0, 150).join(' ');
    const introMatch = containsKeyphrase(first150Words);
    if (introMatch.exact) {
      checks.push({
        id: 'kp-in-intro',
        number: 7,
        title: 'Focus Keyphrase in Opening Paragraph',
        category: 'Keyphrase',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: 'Found in first 150 words',
        recommendation: 'Topic relevance is established immediately in the opening introduction.',
        targetFieldId: 'field-blog-content',
      });
    } else if (introMatch.partial) {
      checks.push({
        id: 'kp-in-intro',
        number: 7,
        title: 'Focus Keyphrase in Opening Paragraph',
        category: 'Keyphrase',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: 'Partial match in intro',
        recommendation: 'Use the exact focus keyphrase naturally in the opening paragraph (first 150 words).',
        targetFieldId: 'field-blog-content',
      });
    } else {
      checks.push({
        id: 'kp-in-intro',
        number: 7,
        title: 'Focus Keyphrase in Opening Paragraph',
        category: 'Keyphrase',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: 'Missing in first 150 words',
        recommendation: 'Introduce your exact focus keyphrase within the first paragraph of the article.',
        targetFieldId: 'field-blog-content',
      });
    }
  }

  // 8. Keyphrase Density (0.4% - 2.5%)
  {
    const weight = 6;
    let occurrences = 0;
    if (kp && plainBody) {
      const escaped = kp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const matches = plainBody.toLowerCase().match(new RegExp(escaped, 'g'));
      occurrences = matches ? matches.length : 0;
    }
    const phraseWordLen = Math.max(1, kpWords.length);
    const density = wordCount > 0 ? ((occurrences * phraseWordLen) / wordCount) * 100 : 0;

    if (occurrences >= 2 && density >= 0.35 && density <= 2.6) {
      checks.push({
        id: 'kp-density',
        number: 8,
        title: 'Natural Keyphrase Density (0.4% – 2.5%)',
        category: 'Keyphrase',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `${density.toFixed(1)}% (${occurrences} mentions)`,
        recommendation: 'Balanced semantic usage without keyword stuffing.',
        targetFieldId: 'field-blog-content',
      });
    } else if (occurrences === 1 || (density > 2.6 && density <= 3.5)) {
      checks.push({
        id: 'kp-density',
        number: 8,
        title: 'Natural Keyphrase Density (0.4% – 2.5%)',
        category: 'Keyphrase',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: `${density.toFixed(1)}% (${occurrences} mention${occurrences === 1 ? '' : 's'})`,
        recommendation:
          occurrences <= 1
            ? 'Mention the exact focus keyphrase at least 2–4 times naturally across the article.'
            : 'Slightly reduce exact-match repetition to avoid over-optimization.',
        targetFieldId: 'field-blog-content',
      });
    } else {
      checks.push({
        id: 'kp-density',
        number: 8,
        title: 'Natural Keyphrase Density (0.4% – 2.5%)',
        category: 'Keyphrase',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: `${density.toFixed(1)}% (${occurrences} mentions)`,
        recommendation: 'Include your focus keyphrase 3–5 times naturally throughout the body copy.',
        targetFieldId: 'field-blog-content',
      });
    }
  }

  // 9. Comprehensive Editorial Word Count (650+ words)
  {
    const weight = 7;
    if (wordCount >= 650) {
      checks.push({
        id: 'word-count',
        number: 9,
        title: 'Comprehensive Content Depth (650+ Words)',
        category: 'Content Structure',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `${wordCount} words`,
        recommendation: 'Strong long-form depth suited for complex multi-intent Google queries.',
        targetFieldId: 'field-blog-content',
      });
    } else if (wordCount >= 400) {
      checks.push({
        id: 'word-count',
        number: 9,
        title: 'Comprehensive Content Depth (650+ Words)',
        category: 'Content Structure',
        status: 'warn',
        weight,
        earned: 4,
        currentValue: `${wordCount} words`,
        recommendation: 'Expand article depth beyond 650 words with data, examples, or implementation steps.',
        targetFieldId: 'field-blog-content',
      });
    } else {
      checks.push({
        id: 'word-count',
        number: 9,
        title: 'Comprehensive Content Depth (650+ Words)',
        category: 'Content Structure',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: `${wordCount} words`,
        recommendation: 'Thin content risk: write at least 650 words of original, helpful analysis.',
        targetFieldId: 'field-blog-content',
      });
    }
  }

  // 10. Structured Subheading Hierarchy (H2 / H3)
  {
    const weight = 6;
    if (headingsText.length >= 4) {
      checks.push({
        id: 'heading-hierarchy',
        number: 10,
        title: 'Scannable H2 & H3 Subheading Hierarchy',
        category: 'Content Structure',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `${headingsText.length} subheadings`,
        recommendation: 'Clear H2/H3 section hierarchy supports passage indexing and AI Overview citations.',
        targetFieldId: 'field-blog-content',
      });
    } else if (headingsText.length >= 2) {
      checks.push({
        id: 'heading-hierarchy',
        number: 10,
        title: 'Scannable H2 & H3 Subheading Hierarchy',
        category: 'Content Structure',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: `${headingsText.length} subheadings`,
        recommendation: 'Add at least 4 "## H2" or "### H3" subheadings to break up long text blocks.',
        targetFieldId: 'field-blog-content',
      });
    } else {
      checks.push({
        id: 'heading-hierarchy',
        number: 10,
        title: 'Scannable H2 & H3 Subheading Hierarchy',
        category: 'Content Structure',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: `${headingsText.length} subheadings`,
        recommendation: 'Structure your article using "## H2" and "### H3" headings.',
        targetFieldId: 'field-blog-content',
      });
    }
  }

  // 11. Focus Keyphrase in Subheadings (H2/H3)
  {
    const weight = 5;
    const anyExact = headingsText.some((h) => containsKeyphrase(h).exact);
    const anyPartial = headingsText.some((h) => containsKeyphrase(h).partial);
    if (anyExact || anyPartial) {
      checks.push({
        id: 'kp-in-subheadings',
        number: 11,
        title: 'Focus Keyphrase in H2/H3 Subheadings',
        category: 'Content Structure',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: anyExact ? 'Exact keyphrase in subheading' : 'Core keyphrase terms in subheading',
        recommendation: 'Subheadings reinforce core search intent for readers and crawlers.',
        targetFieldId: 'field-blog-content',
      });
    } else {
      checks.push({
        id: 'kp-in-subheadings',
        number: 11,
        title: 'Focus Keyphrase in H2/H3 Subheadings',
        category: 'Content Structure',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: 'Not in any H2/H3',
        recommendation: 'Include your focus keyphrase (or its main terms) in at least one ## H2 subheading.',
        targetFieldId: 'field-blog-content',
      });
    }
  }

  // 12. Internal Link Architecture
  {
    const weight = 6;
    if (internalLinks.length >= 2) {
      checks.push({
        id: 'internal-links',
        number: 12,
        title: 'Internal Contextual Links (2+ Links)',
        category: 'Links & Media',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `${internalLinks.length} internal links`,
        recommendation: 'Strong internal linking distributes PageRank to Services, Hire Us, and sibling posts.',
        targetFieldId: 'field-blog-content',
      });
    } else if (internalLinks.length === 1) {
      checks.push({
        id: 'internal-links',
        number: 12,
        title: 'Internal Contextual Links (2+ Links)',
        category: 'Links & Media',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: '1 internal link',
        recommendation: 'Add at least 1 more internal link (e.g., to [SEO Services](/services) or [Hire Us](/hire-us)).',
        targetFieldId: 'field-blog-content',
      });
    } else {
      checks.push({
        id: 'internal-links',
        number: 12,
        title: 'Internal Contextual Links (2+ Links)',
        category: 'Links & Media',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: '0 internal links',
        recommendation: 'Add at least 2 contextual markdown links to internal pages like `/services` or `/hire-us`.',
        targetFieldId: 'field-blog-content',
      });
    }
  }

  // 13. Outbound Primary Source Citations
  {
    const weight = 6;
    const hasOfficialCitation = Boolean(author.officialSourceUrl?.startsWith('http'));
    const totalExternal = externalLinks.length + (hasOfficialCitation ? 1 : 0);
    if (externalLinks.length >= 1 && hasOfficialCitation) {
      checks.push({
        id: 'external-citations',
        number: 13,
        title: 'Authoritative Outbound Source Citations',
        category: 'Links & Media',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `${externalLinks.length} body citation(s) + verified source`,
        recommendation: 'Directly cites primary documentation (such as Google Search Status Dashboard).',
        targetFieldId: 'field-blog-content',
      });
    } else if (totalExternal >= 1) {
      checks.push({
        id: 'external-citations',
        number: 13,
        title: 'Authoritative Outbound Source Citations',
        category: 'Links & Media',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: `${totalExternal} external citation`,
        recommendation: 'Include both an inline outbound link in the article body and the Official Citation URL.',
        targetFieldId: 'field-official-source',
      });
    } else {
      checks.push({
        id: 'external-citations',
        number: 13,
        title: 'Authoritative Outbound Source Citations',
        category: 'Links & Media',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: 'No outbound citations',
        recommendation: 'Cite authoritative primary sources (e.g., https://status.search.google.com) to establish trust.',
        targetFieldId: 'field-blog-content',
      });
    }
  }

  // 14. Featured Image & Descriptive Alt Attribute
  {
    const weight = 6;
    const hasImg = Boolean(blog.featuredImage?.trim());
    const alt = (blog.featuredImageAlt || '').trim();
    const altHasKp = containsKeyphrase(alt);
    if (hasImg && alt.length >= 20 && (altHasKp.exact || altHasKp.partial)) {
      checks.push({
        id: 'image-alt',
        number: 14,
        title: 'Featured Image & Keyphrase-Rich Alt Text',
        category: 'Links & Media',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `Alt text: ${alt.length} chars`,
        recommendation: 'High-res visual and descriptive alt text support Google Images & Discover eligibility.',
        targetFieldId: 'field-featured-alt',
      });
    } else if (hasImg && alt.length >= 10) {
      checks.push({
        id: 'image-alt',
        number: 14,
        title: 'Featured Image & Keyphrase-Rich Alt Text',
        category: 'Links & Media',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: `Alt text: ${alt.length} chars`,
        recommendation: 'Expand featured image alt text (20+ chars) and weave in core focus keyphrase terms.',
        targetFieldId: 'field-featured-alt',
      });
    } else {
      checks.push({
        id: 'image-alt',
        number: 14,
        title: 'Featured Image & Keyphrase-Rich Alt Text',
        category: 'Links & Media',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: hasImg ? 'Missing descriptive alt text' : 'No featured image',
        recommendation: 'Provide a 1200×675 (16:9) featured image and descriptive alt text containing your topic.',
        targetFieldId: 'field-featured-alt',
      });
    }
  }

  // 15. Distinct Meta Keywords Configured
  {
    const weight = 6;
    const kwList = (blog.seo.metaKeywords || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (kwList.length >= 4 && kwList.length <= 12) {
      checks.push({
        id: 'meta-keywords',
        number: 15,
        title: 'Distinct Page-Specific Meta Keywords (4–12)',
        category: 'Meta & SERP',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: `${kwList.length} unique keywords`,
        recommendation: 'Page-specific semantic meta keywords are cleanly configured.',
        targetFieldId: 'field-meta-keywords',
      });
    } else if (kwList.length >= 2) {
      checks.push({
        id: 'meta-keywords',
        number: 15,
        title: 'Distinct Page-Specific Meta Keywords (4–12)',
        category: 'Meta & SERP',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: `${kwList.length} keywords`,
        recommendation: 'Configure 4–12 comma-separated meta keywords tailored specifically to this article.',
        targetFieldId: 'field-meta-keywords',
      });
    } else {
      checks.push({
        id: 'meta-keywords',
        number: 15,
        title: 'Distinct Page-Specific Meta Keywords (4–12)',
        category: 'Meta & SERP',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: `${kwList.length} keywords`,
        recommendation: 'Add at least 4 distinct comma-separated meta keywords for this blog post.',
        targetFieldId: 'field-meta-keywords',
      });
    }
  }

  // 16. E-E-A-T Author Box & Enriched BlogPosting Schema Signals
  {
    const weight = 6;
    const hasAuthor = Boolean((author.name || '').trim() && (author.role || '').trim());
    const hasBio = (author.bio || '').trim().length >= 60;
    const hasCreds = (author.credentials || []).length >= 2;
    const hasReviewer = Boolean(author.reviewedByName?.trim());
    const hasFaqs = (blog.faqs || []).length >= 2;

    if (hasAuthor && hasBio && hasCreds && hasReviewer && hasFaqs) {
      checks.push({
        id: 'eeat-schema',
        number: 16,
        title: 'E-E-A-T Author Credentials & Enriched BlogPosting Schema',
        category: 'E-E-A-T & Schema',
        status: 'pass',
        weight,
        earned: weight,
        currentValue: 'Verified Author + Reviewer + FAQs',
        recommendation: 'Complete E-E-A-T author bio, credentials, technical reviewer, and FAQ entities enrich BlogPosting JSON-LD.',
        targetFieldId: 'field-author-name',
      });
    } else if (hasAuthor && hasBio) {
      checks.push({
        id: 'eeat-schema',
        number: 16,
        title: 'E-E-A-T Author Credentials & Enriched BlogPosting Schema',
        category: 'E-E-A-T & Schema',
        status: 'warn',
        weight,
        earned: 3,
        currentValue: 'Partial E-E-A-T signals',
        recommendation: 'Add 2+ author credentials, a technical reviewer name, and at least 2 post FAQs for maximum schema richness.',
        targetFieldId: 'field-author-name',
      });
    } else {
      checks.push({
        id: 'eeat-schema',
        number: 16,
        title: 'E-E-A-T Author Credentials & Enriched BlogPosting Schema',
        category: 'E-E-A-T & Schema',
        status: 'fail',
        weight,
        earned: 0,
        currentValue: 'Incomplete E-E-A-T box',
        recommendation: 'Complete the Author Name, Role, 60+ char First-Hand Bio, Credentials, and Technical Reviewer.',
        targetFieldId: 'field-author-name',
      });
    }
  }

  const totalWeight = checks.reduce((acc, c) => acc + c.weight, 0);
  const totalEarned = checks.reduce((acc, c) => acc + c.earned, 0);
  const score = Math.round((totalEarned / totalWeight) * 100);

  const passedCount = checks.filter((c) => c.status === 'pass').length;
  const warningCount = checks.filter((c) => c.status === 'warn').length;
  const failedCount = checks.filter((c) => c.status === 'fail').length;

  // Priority queue: failed checks first (highest weight first), then warnings (highest weight first)
  const fixTheseFirst = checks
    .filter((c) => c.status !== 'pass')
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === 'fail' ? -1 : 1;
      return b.weight - a.weight;
    });

  const gradeLabel: BlogSEOAuditSummary['gradeLabel'] =
    score >= 88
      ? 'Excellent · Ready to Rank'
      : score >= 70
      ? 'Strong · Minor Polish'
      : 'Needs Optimization';

  return {
    score,
    gradeLabel,
    passedCount,
    warningCount,
    failedCount,
    checks,
    fixTheseFirst,
  };
}

export interface CanonicalOptions {
  stripQueryParams?: boolean;
  stripTrailingSlash?: boolean;
  forceLowercase?: boolean;
}

export function buildCanonicalUrl(
  baseUrl: string,
  pathname: string,
  override?: string,
  opts?: CanonicalOptions
): string {
  if (override && override.trim()) {
    return override.trim();
  }
  const cleanBase = (baseUrl || 'https://www.rankvoyage.com').replace(/\/+$/, '');
  let cleanPath = pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}`;
  if (opts?.stripQueryParams) {
    cleanPath = cleanPath.split('?')[0].split('#')[0] || '/';
  }
  if (opts?.stripTrailingSlash && cleanPath.length > 1) {
    cleanPath = cleanPath.replace(/\/+$/, '');
  }
  if (opts?.forceLowercase) {
    cleanPath = cleanPath.toLowerCase();
  }
  return `${cleanBase}${cleanPath}`;
}

export function canonicalOptionsFrom(flags?: {
  autoStripQueryParams?: boolean;
  autoStripTrailingSlash?: boolean;
  forceLowercaseCanonical?: boolean;
}): CanonicalOptions {
  return {
    stripQueryParams: flags?.autoStripQueryParams ?? true,
    stripTrailingSlash: flags?.autoStripTrailingSlash ?? true,
    forceLowercase: flags?.forceLowercaseCanonical ?? true,
  };
}

export function buildEnrichedBlogPostingSchema(
  blog: BlogPost,
  canonicalBaseUrl: string,
  brandName: string
) {
  // Tolerate legacy/imported posts that predate the author object.
  const author = blog.author || ({} as AuthorEEAT);
  const canonicalUrl = buildCanonicalUrl(
    canonicalBaseUrl,
    `/blogs/${blog.slug}`,
    blog.seo.canonicalOverride
  );
  const cleanBase = (canonicalBaseUrl || 'https://www.rankvoyage.com').replace(/\/+$/, '');
  const imageAbsolute = blog.featuredImage.startsWith('http')
    ? blog.featuredImage
    : `${cleanBase}${blog.featuredImage.startsWith('/') ? '' : '/'}${blog.featuredImage}`;
  const avatarUrl = author.avatarUrl || '';
  const avatarAbsolute = avatarUrl.startsWith('http')
    ? avatarUrl
    : `${cleanBase}${avatarUrl.startsWith('/') ? '' : '/'}${avatarUrl}`;

  const wordCount = countBlogWords(blog);
  const keywordArray = (blog.seo.metaKeywords || '')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);

  const citationEntries = [
    ...(blog.citations || [])
      .filter((c) => c.url && c.url.trim())
      .map((c) => ({
        '@type': 'CreativeWork' as const,
        name: c.title || c.url,
        url: c.url,
        ...(c.publisher ? { publisher: { '@type': 'Organization' as const, name: c.publisher } } : {}),
      })),
    {
      '@type': 'CreativeWork' as const,
      name:
        author.officialSourceLabel || 'Google Search Status Dashboard — Ranking History',
      url:
        author.officialSourceUrl ||
        'https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history',
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        headline: blog.title,
        alternativeHeadline: blog.subtitle,
        description: blog.seo.metaDescription || blog.excerpt,
        image: {
          '@type': 'ImageObject',
          url: imageAbsolute,
          width: 1200,
          height: 675,
          caption: blog.featuredImageAlt,
        },
        datePublished: blog.publishedAt,
        dateModified: blog.updatedAt,
        wordCount,
        timeRequired: `PT${Math.max(1, blog.readTimeMinutes)}M`,
        articleSection: blog.category,
        keywords: keywordArray,
        inLanguage: 'en-US',
        isAccessibleForFree: true,
        citation: citationEntries,
        author: {
          '@type': 'Person',
          name: author.name,
          jobTitle: author.role,
          description: author.bio,
          image: avatarAbsolute,
          knowsAbout: ['Search Engine Optimization', 'Google Core Updates', 'Technical SEO', 'E-E-A-T'],
          worksFor: {
            '@type': 'MarketingAgency',
            name: brandName,
            url: cleanBase,
          },
          sameAs: [
            author.linkedinUrl,
            author.twitterUrl,
            author.searchCentralUrl,
          ].filter(Boolean),
        },
        reviewedBy: author.reviewedByName
          ? {
              '@type': 'Person',
              name: author.reviewedByName,
              jobTitle: author.reviewedByRole,
            }
          : undefined,
        publisher: {
          '@type': 'MarketingAgency',
          '@id': `${cleanBase}#organization`,
          name: brandName,
          url: cleanBase,
          logo: {
            '@type': 'ImageObject',
            url: `${cleanBase}/favicon.svg`,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${cleanBase}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blogs',
            item: `${cleanBase}/blogs`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: blog.title,
            item: canonicalUrl,
          },
        ],
      },
      ...(blog.faqs && blog.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: blog.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };
}
