import sanitizeHtml from 'sanitize-html';

export const getMainApiBase = () =>
  (
    process.env.NEXT_PUBLIC_MAIN_API_URL ||
    'https://stonediscoverusaapi.onrender.com/api/frontend'
  ).replace(/\/$/, '');

export const getUploadsBase = () =>
  (
    process.env.NEXT_PUBLIC_IMAGE ||
    'https://stonediscoverusaapi.onrender.com/uploads'
  ).replace(/\/$/, '');

export const resolveMediaUrl = (img, fallback = '') => {
  if (!img || typeof img !== 'string') return fallback;
  const clean = img.trim();
  if (!clean) return fallback;
  if (clean.startsWith('http://') || clean.startsWith('https://') || clean.startsWith('/')) {
    return clean;
  }
  return `${getUploadsBase()}/${clean.replace(/^\//, '')}`;
};

const sanitizeOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat([
    'img',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'br',
    'blockquote',
    'table',
    'thead',
    'tbody',
    'tr',
    'th',
    'td',
    'span',
  ]),
  allowedAttributes: {
    a: ['href', 'name', 'target', 'rel'],
    img: ['src', 'alt', 'width', 'height'],
    '*': ['class', 'id', 'style'],
  },
  transformTags: {
    a: (tagName, attribs) => {
      const attrs = { ...attribs };
      if (attrs.target === '_blank') {
        attrs.rel = attrs.rel ? `${attrs.rel} noopener noreferrer` : 'noopener noreferrer';
      }
      return { tagName: 'a', attribs: attrs };
    },
  },
};

export const sanitizeRichHtml = (html = '') => {
  if (!html || typeof html !== 'string') return '';
  return sanitizeHtml(html, sanitizeOptions).trim();
};

export const stripHtmlToText = (html = '') =>
  String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();

export const normalizePlainText = (str = '') => stripHtmlToText(str).toLowerCase();
