// Generates public/sitemap.xml and public/feed.xml from the bundled seed data.
// Runs automatically before every build (prebuild) so both files stay in sync
// with content changes. Node >= 23.6 strips TypeScript types natively.
import { writeFileSync } from 'node:fs';
import { INITIAL_CMS_STATE } from '../src/data/initialCmsData.ts';

const SITE = (
  INITIAL_CMS_STATE.siteSeo?.canonicalBaseOrigin ||
  INITIAL_CMS_STATE.navFooter?.contact?.canonicalBaseUrl ||
  'https://www.rankvoyage.com'
).replace(/\/+$/, '');

const TODAY = new Date().toISOString().slice(0, 10);

const xmlEscape = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Mirror the public-site draft/schedule rules from src/lib/posts.ts
const isLive = (b) => {
  if (b.status === 'draft') return false;
  if (b.scheduledDate && b.scheduledDate > TODAY) return false;
  return true;
};

const liveBlogs = (INITIAL_CMS_STATE.blogs || []).filter(isLive);
const latestBlogDate = liveBlogs.reduce(
  (acc, b) => (b.updatedAt && b.updatedAt > acc ? b.updatedAt : acc),
  TODAY
);

// ---------- sitemap.xml ----------
const urlEntries = [
  { loc: '/', changefreq: 'weekly', priority: '1.0', lastmod: latestBlogDate },
  { loc: '/blogs', changefreq: 'weekly', priority: '0.9', lastmod: latestBlogDate },
  { loc: '/services', changefreq: 'monthly', priority: '0.9', lastmod: TODAY },
  { loc: '/contact', changefreq: 'monthly', priority: '0.8', lastmod: TODAY },
  { loc: '/hire-us', changefreq: 'monthly', priority: '0.8', lastmod: TODAY },
  ...(INITIAL_CMS_STATE.services || []).map((s) => ({
    loc: `/service/${s.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: TODAY,
  })),
  ...(INITIAL_CMS_STATE.pages || [])
    .filter((p) => !p.isSystemPage && p.slug && p.slug !== '/')
    .map((p) => ({
      loc: p.slug.startsWith('/') ? p.slug : `/${p.slug}`,
      changefreq: 'monthly',
      priority: '0.6',
      lastmod: p.updatedAt || TODAY,
    })),
  ...liveBlogs.map((b) => ({
    loc: `/blogs/${b.slug}`,
    changefreq: 'yearly',
    priority: '0.7',
    lastmod: b.updatedAt || TODAY,
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries
  .map(
    (u) => `  <url>
    <loc>${SITE}${u.loc === '/' ? '/' : u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

// ---------- feed.xml (RSS 2.0) ----------
const rfc822 = (dateStr) => {
  const d = dateStr ? new Date(`${dateStr}T09:00:00Z`) : new Date();
  return Number.isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
};

const feedItems = liveBlogs
  .map(
    (b) => `    <item>
      <title>${xmlEscape(b.title)}</title>
      <link>${SITE}/blogs/${b.slug}</link>
      <guid isPermaLink="true">${SITE}/blogs/${b.slug}</guid>
      <pubDate>${rfc822(b.updatedAt || b.publishedAt)}</pubDate>
      <description>${xmlEscape(b.excerpt)}</description>
      <category>${xmlEscape(b.category)}</category>
    </item>`
  )
  .join('\n');

const siteSeo = INITIAL_CMS_STATE.siteSeo || {};
const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xmlEscape(siteSeo.siteName || 'Rank Voyage')} — Search Briefings</title>
    <link>${SITE}/blogs</link>
    <description>${xmlEscape(
      siteSeo.globalDescription ||
        'Google core update analyses, technical SEO guides, and AI search strategy from Rank Voyage.'
    )}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <ttl>1440</ttl>
${feedItems}
  </channel>
</rss>
`;

try {
  writeFileSync(new URL('../public/sitemap.xml', import.meta.url), sitemap);
  writeFileSync(new URL('../public/feed.xml', import.meta.url), feed);
  console.log(
    `[generate-content] sitemap.xml + feed.xml written (${urlEntries.length} URLs, ${liveBlogs.length} feed items)`
  );
} catch (err) {
  // Never fail the build over feed generation — keep the previous files.
  console.warn('[generate-content] FAILED to write feed/sitemap, keeping existing files:', err?.message);
}