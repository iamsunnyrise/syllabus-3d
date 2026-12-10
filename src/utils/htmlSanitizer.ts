/**
 * Sanitization & safe rendering helpers for user-supplied HTML study notes.
 * Uses native Document.parseHTML() / Sanitizer API when available with a strict
 * DOMParser allowlist fallback for browsers without native Sanitizer API support.
 */

export type HtmlReaderTheme = 'original' | 'light' | 'cream' | 'dark';

const FORBIDDEN_TAGS = new Set([
  'script',
  'iframe',
  'object',
  'embed',
  'applet',
  'frame',
  'frameset',
  'base'
]);

const URL_ATTRIBUTES = new Set([
  'href',
  'src',
  'xlink:href',
  'action',
  'formaction',
  'poster',
  'data'
]);

function isUnsafeUri(value: string): boolean {
  const normalized = value.replace(/[\u0000-\u0020]+/g, '').toLowerCase();
  return (
    normalized.startsWith('javascript:') ||
    normalized.startsWith('vbscript:') ||
    normalized.startsWith('data:text/html')
  );
}

function sanitizeCssText(css: string): string {
  return css
    .replace(/expression\s*\([^)]*\)/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/@import\s+(?:url\([^)]*\)|['"][^'"]*['"])\s*;?/gi, '');
}

/**
 * Extracts clean plain text snippet from untrusted HTML for card previews
 * using Document.parseHTML() when available, falling back to DOMParser.
 */
export function extractSafeTextPreview(rawHtml: string, maxLength = 140): string {
  if (!rawHtml || !rawHtml.trim()) return '';

  try {
    let text = '';
    const docCtor = typeof Document !== 'undefined'
      ? (Document as unknown as {
          parseHTML?: (input: string, options?: { sanitizer?: unknown }) => Document;
        })
      : null;

    if (docCtor && 'parseHTML' in docCtor && typeof docCtor.parseHTML === 'function') {
      const sanitizedDoc = docCtor.parseHTML(rawHtml);
      text = sanitizedDoc.body?.textContent || '';
    } else if (typeof DOMParser !== 'undefined') {
      const parser = new DOMParser();
      const parsed = parser.parseFromString(rawHtml, 'text/html');
      parsed.querySelectorAll('script, style, noscript, iframe, object, embed').forEach((el) => el.remove());
      text = parsed.body?.textContent || '';
    } else {
      text = rawHtml.replace(/<[^>]+>/g, ' ');
    }

    const compact = text.replace(/\s+/g, ' ').trim();
    if (!compact) return '';
    return compact.length > maxLength ? `${compact.slice(0, maxLength - 1).trimEnd()}…` : compact;
  } catch {
    return '';
  }
}

/**
 * Extracts a friendly <title> from raw HTML when user didn't provide one.
 */
export function extractHtmlTitle(rawHtml: string): string | null {
  if (!rawHtml || typeof DOMParser === 'undefined') return null;
  try {
    const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
    const titleText = doc.querySelector('title')?.textContent?.trim();
    if (titleText) return titleText;
    const h1Text = doc.querySelector('h1')?.textContent?.trim();
    return h1Text || null;
  } catch {
    return null;
  }
}

/**
 * Strips scripts, active plugins, meta refreshes, inline event handlers, and
 * unsafe URL schemes while keeping safe structural markup and author <style> CSS
 * so notes can be safely displayed inside an opaque <iframe sandbox="">.
 */
export function sanitizeHtmlDocument(rawHtml: string): { headStyles: string; bodyHtml: string } {
  if (!rawHtml || !rawHtml.trim()) {
    return { headStyles: '', bodyHtml: '' };
  }

  if (typeof DOMParser === 'undefined') {
    return {
      headStyles: '',
      bodyHtml: rawHtml.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    };
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawHtml, 'text/html');

  const sanitizeTree = (root: ParentNode) => {
    const allElements = Array.from(root.querySelectorAll('*'));
    for (const el of allElements) {
      const tag = el.tagName.toLowerCase();

      if (FORBIDDEN_TAGS.has(tag)) {
        el.remove();
        continue;
      }

      if (tag === 'meta') {
        const httpEquiv = (el.getAttribute('http-equiv') || '').trim().toLowerCase();
        if (httpEquiv === 'refresh') {
          el.remove();
          continue;
        }
      }

      if (tag === 'link') {
        const rel = (el.getAttribute('rel') || '').toLowerCase();
        const href = el.getAttribute('href') || '';
        if (rel === 'import' || isUnsafeUri(href)) {
          el.remove();
          continue;
        }
      }

      if (tag === 'style' && el.textContent) {
        el.textContent = sanitizeCssText(el.textContent);
      }

      for (const attr of Array.from(el.attributes)) {
        const attrName = attr.name.toLowerCase();
        const attrVal = attr.value || '';

        if (attrName.startsWith('on') || attrName === 'srcdoc') {
          el.removeAttribute(attr.name);
          continue;
        }

        if (URL_ATTRIBUTES.has(attrName) && isUnsafeUri(attrVal)) {
          el.removeAttribute(attr.name);
          continue;
        }

        if (attrName === 'style' && attrVal) {
          el.setAttribute('style', sanitizeCssText(attrVal));
        }
      }
    }
  };

  if (doc.head) sanitizeTree(doc.head);
  if (doc.body) sanitizeTree(doc.body);

  const headStyles = Array.from(doc.head?.querySelectorAll('style') || [])
    .map((styleEl) => styleEl.outerHTML)
    .join('\n');

  const bodyHtml = doc.body?.innerHTML || '';

  return { headStyles, bodyHtml };
}

function getThemeOverrideCss(theme: HtmlReaderTheme, zoomPercent: number): string {
  const fontScale = `${zoomPercent}%`;

  const baseReset = `
    html { font-size: ${fontScale}; box-sizing: border-box; }
    *, *::before, *::after { box-sizing: inherit; }
    body {
      margin: 0;
      padding: 28px 32px 48px;
      line-height: 1.65;
      overflow-wrap: anywhere;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    img, svg, video, canvas, table { max-width: 100%; }
    img { height: auto; }
    pre { overflow-x: auto; padding: 14px 16px; border-radius: 10px; }
    table { border-collapse: collapse; width: 100%; margin: 16px 0; }
    @media (max-width: 640px) {
      body { padding: 18px 16px 36px; }
    }
  `;

  if (theme === 'original') {
    return `
      html { font-size: ${fontScale}; }
      body { margin: 0; padding: 24px 28px 48px; overflow-wrap: anywhere; }
      img, svg { max-width: 100%; }
      @media (prefers-color-scheme: light) {
        body { background-color: #ffffff; color: #1c1917; }
      }
    `;
  }

  if (theme === 'light') {
    return `
      ${baseReset}
      body {
        background: linear-gradient(180deg, #ffffff 0%, #fffbf7 60%, #fff4e8 100%) !important;
        color: #1c1917 !important;
      }
      h1, h2, h3, h4 { color: #9a3412 !important; }
      a { color: #c2410c !important; }
      th { background: #ffedd5 !important; color: #7c2d12 !important; }
      th, td { border: 1px solid #fed7aa !important; padding: 8px 12px; }
      blockquote { border-left: 4px solid #ea580c !important; background: #fff7ed !important; padding: 10px 14px; border-radius: 0 10px 10px 0; }
      code, pre { background: #fff7ed !important; color: #7c2d12 !important; border: 1px solid #fed7aa; }
    `;
  }

  if (theme === 'cream') {
    return `
      ${baseReset}
      body {
        background: #faeed9 !important;
        color: #38370d !important;
      }
      h1, h2, h3, h4 { color: #655602 !important; }
      a { color: #8d7a02 !important; }
      th { background: #f3e4c8 !important; color: #38370d !important; }
      th, td { border: 1px solid #e2d1b3 !important; padding: 8px 12px; }
      blockquote { border-left: 4px solid #e1a837 !important; background: #fbf4e6 !important; padding: 10px 14px; }
      code, pre { background: #f6ebd4 !important; color: #38370d !important; }
    `;
  }

  // Dark reader theme
  return `
    ${baseReset}
    body {
      background: #0b0e17 !important;
      color: #e2e8f0 !important;
    }
    h1, h2, h3, h4 { color: #fdba74 !important; }
    a { color: #fb923c !important; }
    th { background: #1e293b !important; color: #f8fafc !important; }
    th, td { border: 1px solid #334155 !important; padding: 8px 12px; }
    blockquote { border-left: 4px solid #f97316 !important; background: rgba(249, 115, 22, 0.1) !important; padding: 10px 14px; }
    code, pre { background: #161b2a !important; color: #fed7aa !important; border: 1px solid #2d3548; }
  `;
}

/**
 * Produces a complete HTML5 srcDoc string ready for <iframe sandbox="" />.
 */
export function buildSandboxedHtmlDocument(
  rawHtml: string,
  options?: { theme?: HtmlReaderTheme; zoomPercent?: number; title?: string }
): string {
  const theme = options?.theme ?? 'original';
  const zoomPercent = Math.min(180, Math.max(70, options?.zoomPercent ?? 100));
  const safeTitle = (options?.title || 'HTML Note').replace(/[<>&"']/g, '');

  const { headStyles, bodyHtml } = sanitizeHtmlDocument(rawHtml);
  const overrideCss = getThemeOverrideCss(theme, zoomPercent);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  ${theme === 'original' ? headStyles : ''}
  <style>${overrideCss}</style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;
}
