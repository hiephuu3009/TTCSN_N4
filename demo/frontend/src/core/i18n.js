import { VI_MESSAGES } from '../locales/vi.js';
import { EN_MESSAGES } from '../locales/en.js';

const LANG_COOKIE = 'jobweb_lang';
const SUPPORTED_LOCALES = Object.freeze(['vi', 'en']);

const DICTIONARIES = Object.freeze({
  vi: VI_MESSAGES,
  en: EN_MESSAGES,
});

/**
 * Dynamic category & preset value translation map (VI DB value -> EN UI label).
 * Keeps original DB values intact for API filtering while displaying localized labels.
 */
const CATEGORY_EN_MAP = Object.freeze({
  'công nghệ thông tin': 'Information Technology',
  'tài chính - ngân hàng': 'Finance & Banking',
  'thiết kế & sản phẩm': 'Design & Product',
  'marketing & truyền thông': 'Marketing & Communications',
  'hà nội': 'Hanoi',
  'tp. hồ chí minh': 'Ho Chi Minh City',
  'đà nẵng': 'Da Nang',
  'làm việc từ xa': 'Remote',
  'toàn thời gian': 'Full-time',
  'bán thời gian': 'Part-time',
  'hybrid': 'Hybrid',
  'thực tập': 'Internship',
  'thực tập sinh': 'Intern',
  'nhân viên (junior)': 'Junior',
  'chuyên viên (middle)': 'Middle',
  'trưởng nhóm (senior)': 'Senior',
  'không yêu cầu': 'No experience required',
  'chưa yêu cầu': 'No experience required',
  'dưới 1 năm': 'Under 1 year',
  '1-2 năm': '1-2 years',
  '2 năm': '2 years',
  '2-3 năm': '2-3 years',
  '3-5 năm': '3-5 years',
  'trên 5 năm': 'Over 5 years',
  'dưới 10 triệu': 'Under 10M VND',
  '10 - 20 triệu': '10M - 20M VND',
  '20 - 30 triệu': '20M - 30M VND',
  '30 - 50 triệu': '30M - 50M VND',
  'trên 50 triệu': 'Over 50M VND',
});

function readCookieLocale() {
  if (typeof document === 'undefined' || !document.cookie) return 'vi';
  const match = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${LANG_COOKIE}=`));
  if (!match) return 'vi';
  const val = decodeURIComponent(match.slice(LANG_COOKIE.length + 1)).toLowerCase();
  return SUPPORTED_LOCALES.includes(val) ? val : 'vi';
}

function writeCookieLocale(locale) {
  if (typeof document === 'undefined') return;
  document.cookie = `${LANG_COOKIE}=${encodeURIComponent(locale)}; path=/; max-age=31536000; SameSite=Lax`;
}

let currentLocale = readCookieLocale();
const listeners = new Set();

function syncDocumentLang() {
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = currentLocale;
  }
}

syncDocumentLang();

function lookup(dict, key) {
  if (!dict || !key) return undefined;
  const parts = String(key).split('.');
  let node = dict;
  for (const part of parts) {
    if (node && typeof node === 'object' && part in node) {
      node = node[part];
    } else {
      return undefined;
    }
  }
  return typeof node === 'string' ? node : undefined;
}

/**
 * Get active UI locale ('vi' | 'en').
 * @returns {'vi' | 'en'}
 */
export function getLocale() {
  return currentLocale;
}

/**
 * Set active UI locale, persist via SameSite=Lax first-party cookie,
 * update <html lang>, and notify subscribers to re-render cleanly.
 * @param {'vi' | 'en'} nextLocale
 */
export function setLocale(nextLocale) {
  const normalized = String(nextLocale || '').toLowerCase();
  if (!SUPPORTED_LOCALES.includes(normalized) || normalized === currentLocale) {
    return currentLocale;
  }
  currentLocale = normalized;
  writeCookieLocale(currentLocale);
  syncDocumentLang();
  listeners.forEach((fn) => {
    try {
      fn(currentLocale);
    } catch {
      // Keep other subscribers unaffected
    }
  });
  return currentLocale;
}

/**
 * Toggle between Vietnamese ('vi') and English ('en').
 * @returns {'vi' | 'en'}
 */
export function toggleLocale() {
  return setLocale(currentLocale === 'vi' ? 'en' : 'vi');
}

/**
 * Subscribe to locale change events.
 * @param {(locale: 'vi' | 'en') => void} listener
 * @returns {() => void}
 */
export function subscribeLocale(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Translate a dot-notation key with optional {placeholder} interpolation.
 * Automatically falls back to Vietnamese if a key is missing in English.
 * @param {string} key
 * @param {Record<string, string | number>} [params]
 * @returns {string}
 */
export function t(key, params = null) {
  const raw =
    lookup(DICTIONARIES[currentLocale], key) ??
    lookup(DICTIONARIES.vi, key) ??
    key;
  if (!params || typeof params !== 'object') return raw;
  return raw.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, name) =>
    params[name] !== undefined && params[name] !== null ? String(params[name]) : ''
  );
}

/**
 * Translate dynamic category / preset label while keeping underlying DB value intact.
 * @param {string | null | undefined} value
 * @returns {string}
 */
export function tCategory(value) {
  if (!value) return '';
  if (currentLocale === 'vi') return String(value);
  const key = String(value).trim().toLowerCase();
  return CATEGORY_EN_MAP[key] || String(value);
}

export function tRole(role) {
  return t(`roles.${role || 'GUEST'}`);
}

export function tJobStatus(status) {
  return t(`jobStatus.${status}`);
}

export function tAppStatus(status) {
  return t(`appStatus.${status}`);
}

export function tVerificationStatus(status) {
  return t(`verificationStatus.${status}`);
}

export function tGender(gender) {
  if (!gender) return '';
  return lookup(DICTIONARIES[currentLocale]?.gender, gender) || String(gender);
}
