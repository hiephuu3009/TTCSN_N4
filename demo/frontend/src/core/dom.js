import { icon } from './icons.js';
import { t } from './i18n.js';

const ESC_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Escape HTML special characters to prevent XSS.
 * @param {unknown} value
 * @returns {string}
 */
export function esc(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
}

/**
 * Validate uploaded asset or external document URLs to prevent javascript:/data: XSS.
 * Permits relative "/uploads/..." paths as well as http:// and https:// URLs.
 * @param {unknown} rawUrl
 * @returns {string}
 */
export function safeAssetUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/uploads/') && !trimmed.includes('..')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed, window.location.origin);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch {
    return '';
  }
  return '';
}

/**
 * Query single DOM element.
 * @param {string} selector
 * @param {ParentNode} [root=document]
 * @returns {Element | null}
 */
export function $(selector, root = document) {
  return root.querySelector(selector);
}

/**
 * Query multiple DOM elements as an Array.
 * @param {string} selector
 * @param {ParentNode} [root=document]
 * @returns {Element[]}
 */
export function $$(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

/**
 * Event Delegation helper. Returns an unsubscribe function.
 * @param {EventTarget} root
 * @param {string} eventType
 * @param {string} selector
 * @param {(event: Event, target: Element) => void} handler
 * @returns {() => void}
 */
export function delegate(root, eventType, selector, handler) {
  const listener = (event) => {
    const rawTarget = event.target;
    if (!(rawTarget instanceof Element)) return;
    const matched = rawTarget.closest(selector);
    if (!matched) return;
    if (root instanceof Node && !root.contains(matched)) return;
    handler(event, matched);
  };
  root.addEventListener(eventType, listener);
  return () => root.removeEventListener(eventType, listener);
}

/**
 * Render Loading Skeleton markup.
 * Accepts either a numeric count (shorthand for 'lines' variant) or an options object.
 * @param {number | { variant?: 'cards' | 'table' | 'lines', count?: number }} [options]
 * @returns {string}
 */
export function renderSkeleton(options = {}) {
  const normalized =
    typeof options === 'number'
      ? { variant: 'lines', count: options }
      : options || {};
  const { variant = 'cards', count = 3 } = normalized;
  const items = Array.from({ length: Math.max(1, Number(count) || 3) });

  if (variant === 'table') {
    return `
      <div class="table-card" aria-busy="true" aria-label="Đang tải dữ liệu">
        <div class="card-body flex-col gap-3">
          ${items
            .map(
              () => `
            <div class="flex items-center gap-4">
              <div class="skeleton skeleton-line" style="flex: 2"></div>
              <div class="skeleton skeleton-line" style="flex: 1"></div>
              <div class="skeleton skeleton-line" style="flex: 1"></div>
              <div class="skeleton skeleton-line" style="width: 84px"></div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  if (variant === 'lines') {
    return `
      <div class="flex-col gap-2" aria-busy="true" aria-label="Đang tải dữ liệu">
        ${items
          .map(
            (_, idx) =>
              `<div class="skeleton ${idx === 0 ? 'skeleton-title' : 'skeleton-line'}"></div>`
          )
          .join('')}
      </div>
    `;
  }

  return `
    <div class="grid-3" aria-busy="true" aria-label="Đang tải dữ liệu">
      ${items
        .map(
          () => `
        <div class="skeleton-card">
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line-sm"></div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

/**
 * Render Empty State block with optional CTA button.
 * @param {{ iconName?: string, title: string, description?: string, ctaLabel?: string, ctaAction?: string }} options
 * @returns {string}
 */
export function renderEmptyState({
  iconName = 'inbox',
  title = t('common.noData'),
  description = '',
  ctaLabel = '',
  ctaAction = '',
} = {}) {
  return `
    <div class="state-box" role="status">
      <div class="state-icon">${icon(iconName, 'icon-lg')}</div>
      <div class="state-title">${esc(title)}</div>
      ${description ? `<p class="state-description">${esc(description)}</p>` : ''}
      ${
        ctaLabel
          ? `<div class="state-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="${esc(ctaAction)}">
                ${esc(ctaLabel)}
              </button>
            </div>`
          : ''
      }
    </div>
  `;
}

/**
 * Render Error State block with retry button.
 * @param {{ title?: string, message?: string, retryAction?: string, retryAttr?: string, retryLabel?: string }} [options]
 * @returns {string}
 */
export function renderErrorState({
  title = t('common.loadErrorTitle'),
  message = t('common.loadErrorMsg'),
  retryAction = 'retry',
  retryAttr = '',
  retryLabel = t('common.retry'),
} = {}) {
  const trimmedAttr = typeof retryAttr === 'string' ? retryAttr.trim() : '';
  const safeAttr = /^data-[a-z0-9-]+="[a-z0-9_-]+"$/i.test(trimmedAttr)
    ? trimmedAttr
    : `data-action="${esc(retryAction)}"`;
  return `
    <div class="state-box state-box-error" role="alert">
      <div class="state-icon">${icon('alertCircle', 'icon-lg')}</div>
      <div class="state-title">${esc(title)}</div>
      <p class="state-description">${esc(message)}</p>
      <div class="state-actions">
        <button type="button" class="btn btn-secondary btn-sm" ${safeAttr}>
          ${icon('refreshCw', 'icon-sm')}
          <span>${esc(retryLabel)}</span>
        </button>
      </div>
    </div>
  `;
}

/**
 * Toggle submit button loading state safely without losing original label.
 * @param {HTMLButtonElement | null} btn
 * @param {boolean} isLoading
 * @param {string} [loadingText]
 */
export function setButtonLoading(btn, isLoading, loadingText = t('common.processing')) {
  if (!btn) return;
  if (isLoading) {
    if (!btn.dataset.originalHtml) {
      btn.dataset.originalHtml = btn.innerHTML;
    }
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${esc(loadingText)}</span>`;
  } else {
    btn.disabled = false;
    btn.removeAttribute('aria-busy');
    if (btn.dataset.originalHtml) {
      btn.innerHTML = btn.dataset.originalHtml;
      delete btn.dataset.originalHtml;
    }
  }
}

/**
 * Clear inline validation errors inside a form.
 * @param {HTMLFormElement} form
 */
export function clearFieldErrors(form) {
  $$('.is-invalid', form).forEach((el) => el.classList.remove('is-invalid'));
  $$('.form-error', form).forEach((el) => {
    el.textContent = '';
  });
}

/**
 * Render inline validation errors keyed by input `name`.
 * @param {HTMLFormElement} form
 * @param {Record<string, string>} errors
 */
export function showFieldErrors(form, errors) {
  clearFieldErrors(form);
  Object.entries(errors || {}).forEach(([field, msg]) => {
    const input = form.querySelector(`[name="${CSS.escape(field)}"]`);
    if (input) {
      input.classList.add('is-invalid');
    }
    const errEl = form.querySelector(`[data-error-for="${CSS.escape(field)}"]`);
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    }
  });
}
