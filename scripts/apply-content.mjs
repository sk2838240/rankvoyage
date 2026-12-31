// Applies an admin-panel "Export published.json" backup as the published site
// content seed.
//
//   npm run apply-content <path-to-published.json>
//
// Validates the export, rewrites src/data/initialCmsData.ts (the generated
// seed the CMS falls back to), and reminds you to commit + push. Never writes
// anything when validation fails.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const inputPath = process.argv[2];
if (!inputPath) {
  console.error('Usage: npm run apply-content <path-to-published.json>');
  console.error('Export the file from Admin → Settings → Export published.json first.');
  process.exit(1);
}
const resolved = path.resolve(inputPath);
if (!existsSync(resolved)) {
  console.error(`File not found: ${resolved}`);
  process.exit(1);
}

let parsed;
const rawText = readFileSync(resolved, 'utf8');
try {
  parsed = JSON.parse(rawText);
} catch (err) {
  console.error(`Invalid JSON: ${err.message}`);
  process.exit(1);
}

// Reject exports that reference artwork that no longer exists in
// public/images — applying one would ship broken images to visitors.
const LEGACY_IMAGE_PATHS = [
  '/images/hero-voyage.png',
  '/images/agency-team.jpg',
  '/images/blog-1.jpg',
  '/images/blog-2.jpg',
  '/images/blog-3.jpg',
  '/images/blog-4.jpg',
  '/images/blog-5.jpg',
  '/images/author-elena.jpg',
  '/images/author-marcus.jpg',
];
const legacyHits = LEGACY_IMAGE_PATHS.filter((p) => rawText.includes(p));

// ---- Validate the export shape (mirrors the admin import checks) ----
const errors = [];
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

if (!isObj(parsed)) {
  errors.push('Root of the file must be a JSON object');
} else {
  if (!Array.isArray(parsed.pages)) {
    errors.push('Missing "pages" array');
  } else {
    for (const slug of ['/', '/blogs', '/services', '/contact', '/hire-us']) {
      if (!parsed.pages.some((p) => p?.slug === slug)) {
        errors.push(`Missing system page with slug "${slug}"`);
      }
    }
  }
  if (!Array.isArray(parsed.blogs)) errors.push('Missing "blogs" array');
  if (!Array.isArray(parsed.services)) errors.push('Missing "services" array');
  if (!Array.isArray(parsed.pricingTiers)) errors.push('Missing "pricingTiers" array');
  if (!Array.isArray(parsed.testimonials)) errors.push('Missing "testimonials" array');
  if (!Array.isArray(parsed.stats)) errors.push('Missing "stats" array');
  if (!Array.isArray(parsed.categories) || parsed.categories.length === 0) {
    errors.push('Missing "categories" — re-export from the current admin panel');
  }
  if (!Array.isArray(parsed.authors)) errors.push('Missing "authors" array');
  if (!isObj(parsed.chatbot) || !Array.isArray(parsed.chatbot.questions)) {
    errors.push('Missing "chatbot" with a "questions" array');
  }
  if (!isObj(parsed.siteSeo)) errors.push('Missing "siteSeo" object');
  if (!Array.isArray(parsed.redirects)) errors.push('Missing "redirects" array');
  if (!isObj(parsed.navFooter) || !isObj(parsed.navFooter.contact)) {
    errors.push('Missing "navFooter" with a "contact" object');
  }
  if (!Array.isArray(parsed.leads)) errors.push('Missing "leads" array');

  if (Array.isArray(parsed.blogs)) {
    parsed.blogs.forEach((b, i) => {
      if (b?.status !== undefined && b.status !== 'published' && b.status !== 'draft') {
        errors.push(`blogs[${i}].status must be "published" or "draft"`);
      }
      if (b?.contentFormat !== undefined && b.contentFormat !== 'markdown' && b.contentFormat !== 'richtext') {
        errors.push(`blogs[${i}].contentFormat must be "markdown" or "richtext"`);
      }
    });
  }
  if (Array.isArray(parsed.categories)) {
    parsed.categories.forEach((c, i) => {
      if (!c?.name || !c?.slug) errors.push(`categories[${i}] needs name + slug`);
    });
  }
  if (Array.isArray(parsed.services)) {
    parsed.services.forEach((s, i) => {
      if (!s?.slug) errors.push(`services[${i}] needs a slug`);
    });
  }
}

if (legacyHits.length) {
  errors.push(
    `export references removed placeholder artwork (${legacyHits.join(', ')}) — re-export from the current admin panel`
  );
}

if (errors.length) {
  console.error('Validation failed — nothing was written:\n- ' + errors.join('\n- '));
  process.exit(1);
}

// ---- Write the generated seed ----
const header = `// GENERATED FILE — do not edit by hand.
// Published site content seed, applied via: npm run apply-content <published.json>
// Source file: ${path.basename(resolved)}
// Applied at: ${new Date().toISOString()}
import type { CMSState } from '../types/cms';

`;

const target = path.join(root, 'src', 'data', 'initialCmsData.ts');
writeFileSync(
  target,
  header + 'export const INITIAL_CMS_STATE: CMSState = ' + JSON.stringify(parsed, null, 2) + ';\n'
);

const blogCount = parsed.blogs.length;
const liveCount = parsed.blogs.filter(
  (b) =>
    b.status !== 'draft' &&
    !(b.scheduledDate && b.scheduledDate > new Date().toISOString().slice(0, 10))
).length;

console.log(`✓ Applied ${path.basename(resolved)} → src/data/initialCmsData.ts`);
console.log(
  `  Content: ${blogCount} blog posts (${liveCount} live), ${parsed.categories.length} categories, ${parsed.testimonials.length} testimonials, ${parsed.services.length} services`
);
console.log('');
console.log('Next steps:');
console.log('  1. npm run build   (verifies the content typechecks + regenerates feed/sitemap)');
console.log('  2. git add -A && git commit -m "Publish content update" && git push');
console.log('  3. Vercel deploys automatically — the site now shows the published content.');