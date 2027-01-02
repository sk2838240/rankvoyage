// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import {
  hasRichMarkup,
  safeHtmlProps,
  sanitizeHtml,
  sanitizeHtmlWithHeadingAnchors,
  stripHtml,
} from './sanitizeHtml';

describe('sanitizeHtml', () => {
  it('removes dangerous tags entirely', () => {
    const dirty =
      '<p>Hi</p><script>alert(1)</script><style>body{}</style><iframe src="x"></iframe>' +
      '<object></object><embed><form><input></form><meta><link><base>';
    const clean = sanitizeHtml(dirty);
    expect(clean).toContain('<p>Hi</p>');
    expect(clean).not.toContain('script');
    expect(clean).not.toContain('iframe');
    expect(clean).not.toContain('<form');
    expect(clean).not.toContain('<input');
  });

  it('strips event-handler attributes', () => {
    const clean = sanitizeHtml('<p onclick="alert(1)" onload="x()">text</p>');
    expect(clean).not.toContain('onclick');
    expect(clean).not.toContain('onload');
    expect(clean).toContain('text');
  });

  it('removes javascript: and vbscript: URLs, including control-character obfuscation', () => {
    const clean = sanitizeHtml(
      '<a href="javascript:alert(1)">x</a><a href="jav&#x09;ascript:alert(1)">y</a>' +
        '<a href="vbscript:msgbox">z</a>'
    );
    expect(clean).not.toContain('javascript:');
    expect(clean).not.toContain('vbscript:');
    expect(clean).not.toContain('alert');
  });

  it('keeps safe formatting, links, and structure', () => {
    const clean = sanitizeHtml(
      '<h2>Head</h2><p>Body with <strong>bold</strong> and <a href="https://rankvoyage.com">link</a></p>' +
        '<ul><li>item</li></ul><blockquote>quote</blockquote>'
    );
    expect(clean).toContain('<h2>Head</h2>');
    expect(clean).toContain('<strong>bold</strong>');
    expect(clean).toContain('href="https://rankvoyage.com"');
    expect(clean).toContain('<li>item</li>');
    expect(clean).toContain('<blockquote>quote</blockquote>');
  });

  it('keeps safe inline styles but strips url()/expression() style values', () => {
    const clean = sanitizeHtml(
      '<p style="color: #1D63ED;">colored</p>' +
        '<p style="background-image: url(https://evil.example/beacon);">tracked</p>' +
        '<p style="width: expression(alert(1));">expr</p>'
    );
    expect(clean).toContain('style="color: #1D63ED;"');
    expect(clean).not.toContain('url(');
    expect(clean).not.toContain('expression(');
  });
});

describe('sanitizeHtmlWithHeadingAnchors', () => {
  it('adds slugified ids to h2/h3 so TOC anchors resolve', () => {
    const clean = sanitizeHtmlWithHeadingAnchors(
      '<h2>Why Technical SEO Matters</h2><h3>Core Updates 2027</h3><p>body</p>'
    );
    expect(clean).toContain('<h2 id="why-technical-seo-matters">');
    expect(clean).toContain('<h3 id="core-updates-2027">');
  });

  it('preserves existing heading ids', () => {
    const clean = sanitizeHtmlWithHeadingAnchors('<h2 id="custom">Headline</h2>');
    expect(clean).toContain('<h2 id="custom">');
    expect(clean).not.toContain('headline');
  });

  it('still strips dangerous content', () => {
    const clean = sanitizeHtmlWithHeadingAnchors(
      '<h2 onclick="alert(1)">Head</h2><script>bad()</script>'
    );
    expect(clean).not.toContain('onclick');
    expect(clean).not.toContain('script');
    expect(clean).toContain('id="head"');
  });
});

describe('stripHtml', () => {
  it('removes tags and collapses whitespace', () => {
    expect(stripHtml('<p>Hello <strong>world</strong></p>   <br>again')).toBe('Hello world again');
    expect(stripHtml('')).toBe('');
  });
});

describe('hasRichMarkup', () => {
  it('detects tag-like markup', () => {
    expect(hasRichMarkup('<p>x</p>')).toBe(true);
    expect(hasRichMarkup('plain text only')).toBe(false);
  });
});

describe('safeHtmlProps', () => {
  it('wraps sanitized content for dangerouslySetInnerHTML', () => {
    const props = safeHtmlProps('<p onclick="x()">safe</p><script>bad</script>');
    const html = (props.dangerouslySetInnerHTML as { __html: string }).__html;
    expect(html).toContain('safe');
    expect(html).not.toContain('onclick');
    expect(html).not.toContain('script');
  });
});