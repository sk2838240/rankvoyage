const BLOCKED_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'IFRAME',
  'OBJECT',
  'EMBED',
  'FORM',
  'INPUT',
  'BUTTON',
  'META',
  'LINK',
  'BASE',
]);

/**
 * Inline styles are allowed (the editor's color tooling emits them), but a
 * style value must never carry external-resource or script-ish CSS:
 * url(...) beacons, expression(), -moz-binding, or behavior:.
 */
const UNSAFE_STYLE_RE = /url\s*\(|expression\s*\(|-moz-binding|behavior\s*:/i;

function sanitizeDocument(doc: Document): void {
  const walk = (node: Element) => {
    const children = Array.from(node.children);
    for (const child of children) {
      if (BLOCKED_TAGS.has(child.tagName)) {
        child.remove();
        continue;
      }
      for (const attr of Array.from(child.attributes)) {
        const name = attr.name.toLowerCase();
        // Strip control characters before the scheme check: browsers ignore
        // tabs/newlines inside URLs, so "jav&#x09;ascript:" must not slip through.
        const cleaned = attr.value.trim().toLowerCase();
        // eslint-disable-next-line no-control-regex -- intentional: control chars are the attack being blocked
        const val = cleaned.replace(/[\u0000-\u001F\u007F]/g, '');
        if (name.startsWith('on')) {
          child.removeAttribute(attr.name);
        } else if ((name === 'href' || name === 'src') && /^(javascript|vbscript):/.test(val)) {
          child.removeAttribute(attr.name);
        } else if (name === 'href' && val.startsWith('data:text/html')) {
          child.removeAttribute(attr.name);
        } else if (name === 'style' && UNSAFE_STYLE_RE.test(attr.value)) {
          child.removeAttribute(attr.name);
        }
      }
      walk(child);
    }
  };

  walk(doc.body);
}

export function sanitizeHtml(input: string): string {
  if (!input) return '';
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return input;
  }

  const doc = new DOMParser().parseFromString(input, 'text/html');
  sanitizeDocument(doc);
  return doc.body.innerHTML;
}

/** Slugify rule shared with the blog table-of-contents and MarkdownRenderer. */
function slugifyHeading(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Sanitize HTML and give every h2/h3 a slugified id (matching the blog
 * post-page table of contents) so in-page anchor links resolve. Headings
 * that already carry an id keep it.
 */
export function sanitizeHtmlWithHeadingAnchors(input: string): string {
  if (!input) return '';
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return sanitizeHtml(input);
  }

  const doc = new DOMParser().parseFromString(input, 'text/html');
  sanitizeDocument(doc);
  doc.body.querySelectorAll('h2, h3').forEach((heading) => {
    if (heading.id) return;
    const id = slugifyHeading((heading.textContent || '').trim());
    if (id) heading.id = id;
  });
  return doc.body.innerHTML;
}

export function stripHtml(input: string): string {
  if (!input) return '';
  return input
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function hasRichMarkup(input: string): boolean {
  return /<[a-z][\s\S]*>/i.test(input);
}

export function safeHtmlProps(content: string) {
  return { dangerouslySetInnerHTML: { __html: sanitizeHtml(content) } };
}