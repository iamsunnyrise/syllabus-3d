import { describe, it, expect } from 'vitest';
import {
  buildSandboxedHtmlDocument,
  extractHtmlTitle,
  extractSafeTextPreview,
  sanitizeHtmlDocument
} from './htmlSanitizer';

describe('htmlSanitizer', () => {
  it('strips dangerous tags, event handlers, and javascript URIs while preserving study markup', () => {
    const dirtyHtml = `
      <style>.callout { color: #ea580c; } @import url("https://evil.test/x.css");</style>
      <script>alert("xss")</script>
      <iframe src="https://evil.test"></iframe>
      <meta http-equiv="refresh" content="0;url=https://evil.test" />
      <h1 onclick="stealCookies()">Trigonometry Notes</h1>
      <img src="diagram.png" onerror="alert(1)" />
      <a href="javascript:alert(2)">Bad Link</a>
      <a href="https://ncert.nic.in">Safe Reference</a>
      <details><summary>Formula</summary><p>sin^2 + cos^2 = 1</p></details>
    `;

    const { headStyles, bodyHtml } = sanitizeHtmlDocument(dirtyHtml);

    expect(headStyles).toContain('.callout');
    expect(headStyles).not.toContain('@import');
    expect(bodyHtml).not.toContain('<script');
    expect(bodyHtml).not.toContain('<iframe');
    expect(bodyHtml).not.toContain('http-equiv');
    expect(bodyHtml).not.toContain('onclick');
    expect(bodyHtml).not.toContain('onerror');
    expect(bodyHtml).not.toContain('javascript:');
    expect(bodyHtml).toContain('Trigonometry Notes');
    expect(bodyHtml).toContain('https://ncert.nic.in');
    expect(bodyHtml).toContain('<details>');
  });

  it('extracts safe plain text preview and infers title cleanly', () => {
    const html = `
      <html>
        <head><title>Percentage Shortcut Notes</title><style>body{color:red}</style></head>
        <body><script>evil()</script><h1>Ignore H1</h1><p>Key ratio fractions for SSC CGL.</p></body>
      </html>
    `;

    expect(extractHtmlTitle(html)).toBe('Percentage Shortcut Notes');
    const preview = extractSafeTextPreview(html);
    expect(preview).toContain('Key ratio fractions for SSC CGL.');
    expect(preview).not.toContain('evil()');
    expect(preview).not.toContain('color:red');
  });

  it('builds sandbox-ready HTML document with White & Orange theme overrides', () => {
    const doc = buildSandboxedHtmlDocument('<style>.x{color:blue}</style><h1>Algebra</h1><script>bad()</script>', {
      theme: 'light',
      zoomPercent: 120,
      title: 'Algebra Notes'
    });

    expect(doc).toContain('<title>Algebra Notes</title>');
    expect(doc).toContain('font-size: 120%');
    expect(doc).toContain('#9a3412');
    expect(doc).not.toContain('<script');
    expect(doc).not.toContain('.x{color:blue}');
  });
});
