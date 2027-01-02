import { describe, expect, it } from 'vitest';
import { markdownToHtml } from './markdownToHtml';

describe('markdownToHtml', () => {
  it('converts h2/h3 headings', () => {
    expect(markdownToHtml('## Section Title')).toBe('<h2>Section Title</h2>');
    expect(markdownToHtml('### Sub Section')).toBe('<h3>Sub Section</h3>');
  });

  it('converts bold, italic, and inline code', () => {
    expect(markdownToHtml('**bold** text *italic* `code`')).toBe(
      '<p><strong>bold</strong> text <em>italic</em> <code>code</code></p>'
    );
  });

  it('keeps relative and http(s) links', () => {
    expect(markdownToHtml('[Services](/services)')).toBe(
      '<p><a href="/services">Services</a></p>'
    );
    expect(markdownToHtml('[Google](https://google.com)')).toBe(
      '<p><a href="https://google.com">Google</a></p>'
    );
  });

  it('degrades executable-scheme links to plain label text', () => {
    expect(markdownToHtml('[click](javascript:alert(1))')).toBe('<p>click</p>');
    expect(markdownToHtml('[click](data:text/html,<script>x</script>)')).toContain('<p>click</p>');
    expect(markdownToHtml('[click](javascript:alert(1))')).not.toContain('javascript:');
  });

  it('converts unordered and ordered lists', () => {
    expect(markdownToHtml('- one\n- two')).toBe('<ul><li>one</li><li>two</li></ul>');
    expect(markdownToHtml('1. first\n2. second')).toBe('<ol><li>first</li><li>second</li></ol>');
  });

  it('switches list type without nesting', () => {
    const out = markdownToHtml('- a\n1. b');
    expect(out).toBe('<ul><li>a</li></ul>\n<ol><li>b</li></ol>');
  });

  it('keeps citation URLs with one level of nested parentheses intact', () => {
    expect(markdownToHtml('[Wiki](https://en.wikipedia.org/wiki/Foo_(bar))')).toBe(
      '<p><a href="https://en.wikipedia.org/wiki/Foo_(bar)">Wiki</a></p>'
    );
  });

  it('converts blockquotes', () => {
    expect(markdownToHtml('> quoted words')).toBe('<blockquote><p>quoted words</p></blockquote>');
  });

  it('joins consecutive lines into one paragraph and splits on blank lines', () => {
    expect(markdownToHtml('line one\nline two')).toBe('<p>line one line two</p>');
    expect(markdownToHtml('para one\n\npara two')).toBe('<p>para one</p>\n<p>para two</p>');
  });

  it('escapes raw HTML in source text', () => {
    const out = markdownToHtml('danger <script>alert(1)</script> end');
    expect(out).not.toContain('<script>');
    expect(out).toContain('&lt;script&gt;');
  });

  it('returns empty string for empty input', () => {
    expect(markdownToHtml('')).toBe('');
  });
});