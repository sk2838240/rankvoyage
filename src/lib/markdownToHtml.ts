/**
 * Minimal Markdown → HTML converter, used when legacy markdown posts are
 * opened in the rich-text editor (the CMS is WYSIWYG-only now). Covers the
 * subset the content uses: ##/### headings, **bold**, *italic*, `code`,
 * [links](url), - / 1. lists, > blockquotes, and paragraphs. Output is plain
 * HTML — it gets re-sanitized wherever it is rendered.
 */
export function markdownToHtml(markdown: string): string {
  if (!markdown) return '';

  const escapeHtml = (s: string): string =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // Links keep relative targets and http(s)/mailto/tel; anything with an
  // executable scheme (javascript:, data:, vbscript:, …) degrades to plain
  // label text so the converter never emits clickable script URLs.
  const HAS_SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i;
  const ALLOWED_SCHEME_RE = /^(https?:|mailto:|tel:)/i;

  const inline = (text: string): string => {
    let out = escapeHtml(text);
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    // The URL part allows one level of nested parentheses so citation-style
    // targets like /wiki/Foo_(bar) are not truncated at the first ")".
    out = out.replace(
      /\[([^\]]+)\]\(([^()\s]*(?:\([^()\s]*\)[^()\s]*)*)\)/g,
      (_match, label: string, href: string) => {
        const safe = !HAS_SCHEME_RE.test(href) || ALLOWED_SCHEME_RE.test(href);
        return safe ? `<a href="${href}">${label}</a>` : label;
      }
    );
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return out;
  };

  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: string[] = [];
  let paragraph: string[] = [];
  let listType: 'ul' | 'ol' | null = null;
  const listItems: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(`<p>${inline(paragraph.join(' '))}</p>`);
      paragraph = [];
    }
  };

  const flushList = () => {
    if (listType) {
      blocks.push(
        `<${listType}>${listItems.map((li) => `<li>${inline(li)}</li>`).join('')}</${listType}>`
      );
      listType = null;
      listItems.length = 0;
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushParagraph();
      flushList();
      continue;
    }

    const h2 = line.match(/^##\s+(.*)$/);
    const h3 = line.match(/^###\s+(.*)$/);
    const quote = line.match(/^>\s+(.*)$/);
    const ul = line.match(/^-\s+(.*)$/);
    const ol = line.match(/^\d+\.\s+(.*)$/);

    if (h2) {
      flushParagraph();
      flushList();
      blocks.push(`<h2>${inline(h2[1])}</h2>`);
      continue;
    }
    if (h3) {
      flushParagraph();
      flushList();
      blocks.push(`<h3>${inline(h3[1])}</h3>`);
      continue;
    }
    if (quote) {
      flushParagraph();
      flushList();
      blocks.push(`<blockquote><p>${inline(quote[1])}</p></blockquote>`);
      continue;
    }
    if (ul) {
      flushParagraph();
      if (listType !== 'ul') flushList();
      listType = 'ul';
      listItems.push(ul[1]);
      continue;
    }
    if (ol) {
      flushParagraph();
      if (listType !== 'ol') flushList();
      listType = 'ol';
      listItems.push(ol[1]);
      continue;
    }

    flushList();
    paragraph.push(line.trim());
  }

  flushParagraph();
  flushList();
  return blocks.join('\n');
}