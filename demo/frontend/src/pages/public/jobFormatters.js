import { esc } from '../../core/dom.js';

/**
 * Format salary range (VNĐ) concisely in millions, e.g. "30 - 45 triệu".
 * @param {number | string | null | undefined} min
 * @param {number | string | null | undefined} max
 * @returns {string}
 */
export function formatSalary(min, max) {
  const nMin = Number(min);
  const nMax = Number(max);
  if (!Number.isFinite(nMin) && !Number.isFinite(nMax)) return 'Thỏa thuận';

  const toMillion = (val) => {
    const m = val / 1_000_000;
    return Number.isInteger(m) ? String(m) : m.toFixed(1).replace(/\.0$/, '');
  };

  if (nMin > 0 && nMax > 0) {
    if (nMin === nMax) return `${toMillion(nMin)} triệu`;
    return `${toMillion(nMin)} – ${toMillion(nMax)} triệu`;
  }
  if (nMin > 0) return `Từ ${toMillion(nMin)} triệu`;
  if (nMax > 0) return `Đến ${toMillion(nMax)} triệu`;
  return 'Thỏa thuận';
}

/**
 * Format ISO date (YYYY-MM-DD or ISO datetime) to DD/MM/YYYY.
 * @param {string | null | undefined} iso
 * @returns {string}
 */
export function formatDate(iso) {
  if (!iso) return '—';
  const datePart = String(iso).slice(0, 10);
  const parts = datePart.split('-');
  if (parts.length !== 3) return String(iso);
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

/**
 * Derive 2-letter uppercase initials for fallback company logo.
 * @param {string | null | undefined} name
 * @returns {string}
 */
export function getCompanyInitials(name) {
  if (!name) return 'DN';
  const cleaned = String(name)
    .replace(/^(công ty|cty|tnhh|cổ phần|cp|tập đoàn)\s+/i, '')
    .trim();
  const words = (cleaned || String(name)).split(/\s+/).filter(Boolean);
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

/**
 * Render company logo image or fallback initials box.
 * @param {{ logoUrl?: string | null, companyName?: string | null, large?: boolean }} options
 * @returns {string}
 */
export function renderCompanyLogo({ logoUrl, companyName, large = false } = {}) {
  const cls = large ? 'company-logo-box is-lg' : 'company-logo-box';
  if (logoUrl) {
    return `<div class="${cls}"><img src="${esc(logoUrl)}" alt="Logo ${esc(companyName || 'Doanh nghiệp')}" loading="lazy" /></div>`;
  }
  return `<div class="${cls}" aria-hidden="true">${esc(getCompanyInitials(companyName))}</div>`;
}

/**
 * Safely render multiline plain text with XSS escaping and line breaks.
 * @param {string | null | undefined} text
 * @returns {string}
 */
export function formatMultilineHtml(text) {
  if (!text || !String(text).trim()) {
    return '<span class="text-muted">Chưa cập nhật thông tin.</span>';
  }
  return esc(String(text).trim()).replace(/\r?\n/g, '<br />');
}

/**
 * Allow only http:// or https:// URLs for external links to prevent javascript: XSS.
 * @param {string | null | undefined} url
 * @returns {string | null}
 */
export function safeHttpUrl(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return null;
}

/**
 * Copy text to clipboard with safe fallback for non-HTTPS contexts.
 * @param {string} text
 * @returns {Promise<boolean>}
 */
export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}
