import { esc, clearFieldErrors, showFieldErrors } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t } from '../core/i18n.js';

const activeModals = [];

function getModalRoot() {
  let root = document.getElementById('modal-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'modal-root';
    document.body.appendChild(root);
  }
  return root;
}

function syncBodyScroll() {
  document.body.style.overflow = activeModals.length > 0 ? 'hidden' : '';
}

function handleGlobalKeydown(event) {
  if (event.key !== 'Escape') return;
  const topModal = activeModals[activeModals.length - 1];
  if (topModal && topModal.closeOnEsc) {
    event.preventDefault();
    topModal.close();
  }
}

document.addEventListener('keydown', handleGlobalKeydown);

/**
 * Base reusable modal dialog with ESC support and backdrop dismissal.
 */
export class AppModal {
  /**
   * @param {{
   *   title: string,
   *   content: string,
   *   footer?: string,
   *   size?: 'sm' | 'md' | 'lg' | 'xl',
   *   closeOnBackdrop?: boolean,
   *   closeOnEsc?: boolean,
   *   onClose?: () => void
   * }} options
   */
  constructor({
    title = '',
    content = '',
    footer = '',
    size = 'md',
    closeOnBackdrop = true,
    closeOnEsc = true,
    onClose = null,
  } = {}) {
    this.title = title;
    this.content = content;
    this.footer = footer;
    this.size = size;
    this.closeOnBackdrop = closeOnBackdrop;
    this.closeOnEsc = closeOnEsc;
    this.onClose = onClose;
    this.backdropEl = null;
    this.dialogEl = null;
    this.isClosed = false;
  }

  open() {
    const root = getModalRoot();
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');

    const sizeClass = this.size && this.size !== 'md' ? `modal-${this.size}` : '';
    backdrop.innerHTML = `
      <div class="modal-dialog ${sizeClass}">
        <div class="modal-header">
          <h3 class="modal-title">${esc(this.title)}</h3>
          <button type="button" class="btn btn-ghost btn-icon" data-modal-close aria-label="${esc(t('common.closeDialog'))}">
            ${icon('x')}
          </button>
        </div>
        <div class="modal-body">${this.content}</div>
        ${this.footer ? `<div class="modal-footer">${this.footer}</div>` : ''}
      </div>
    `;

    this.backdropEl = backdrop;
    this.dialogEl = backdrop.querySelector('.modal-dialog');

    let mouseDownOnBackdrop = false;
    backdrop.addEventListener('mousedown', (event) => {
      mouseDownOnBackdrop = event.target === backdrop;
    });

    backdrop.addEventListener('click', (event) => {
      if (this.closeOnBackdrop && mouseDownOnBackdrop && event.target === backdrop) {
        this.close();
        return;
      }
      const target = event.target instanceof Element ? event.target.closest('[data-modal-close]') : null;
      if (target) {
        this.close();
      }
    });

    root.appendChild(backdrop);
    activeModals.push(this);
    syncBodyScroll();

    const firstFocusable = this.dialogEl?.querySelector(
      'input:not([type="hidden"]), select, textarea, button:not([data-modal-close])'
    );
    if (firstFocusable instanceof HTMLElement) {
      firstFocusable.focus();
    }

    return this;
  }

  close() {
    if (this.isClosed) return;
    this.isClosed = true;
    const idx = activeModals.indexOf(this);
    if (idx !== -1) {
      activeModals.splice(idx, 1);
    }
    if (this.backdropEl) {
      this.backdropEl.remove();
      this.backdropEl = null;
    }
    syncBodyScroll();
    if (typeof this.onClose === 'function') {
      this.onClose();
    }
  }
}

/**
 * Confirmation dialog returning Promise<boolean>.
 * @param {{
 *   title?: string,
 *   message: string,
 *   confirmLabel?: string,
 *   cancelLabel?: string,
 *   variant?: 'primary' | 'danger'
 * }} options
 * @returns {Promise<boolean>}
 */
export function confirmDialog({
  title = t('common.confirmTitle'),
  message = t('common.confirmMessage'),
  confirmLabel = t('common.confirm'),
  cancelLabel = t('common.cancel'),
  variant = 'primary',
} = {}) {
  return new Promise((resolve) => {
    let resolved = false;
    const finish = (value) => {
      if (resolved) return;
      resolved = true;
      resolve(value);
    };

    const btnClass = variant === 'danger' ? 'btn-danger' : 'btn-primary';
    const modal = new AppModal({
      title,
      size: 'sm',
      content: `<p class="text-secondary">${esc(message)}</p>`,
      footer: `
        <button type="button" class="btn btn-secondary" data-confirm-cancel>${esc(cancelLabel)}</button>
        <button type="button" class="btn ${btnClass}" data-confirm-ok>${esc(confirmLabel)}</button>
      `,
      onClose: () => finish(false),
    }).open();

    modal.dialogEl?.querySelector('[data-confirm-cancel]')?.addEventListener('click', () => {
      finish(false);
      modal.close();
    });

    modal.dialogEl?.querySelector('[data-confirm-ok]')?.addEventListener('click', () => {
      finish(true);
      modal.close();
    });
  });
}

/**
 * Mandatory Reason Modal (for Reject / Hide / Audit actions) returning Promise<string | null>.
 * @param {{
 *   title?: string,
 *   description?: string,
 *   label?: string,
 *   placeholder?: string,
 *   confirmLabel?: string,
 *   minLength?: number,
 *   variant?: 'primary' | 'danger'
 * }} options
 * @returns {Promise<string | null>}
 */
export function reasonModal({
  title = t('common.reasonTitle'),
  description = t('common.reasonDescription'),
  label = t('common.reasonLabel'),
  placeholder = t('common.reasonPlaceholder'),
  confirmLabel = t('common.confirm'),
  minLength = 5,
  variant = 'danger',
} = {}) {
  return new Promise((resolve) => {
    let resolved = false;
    const finish = (value) => {
      if (resolved) return;
      resolved = true;
      resolve(value);
    };

    const btnClass = variant === 'danger' ? 'btn-danger' : 'btn-primary';
    const modal = new AppModal({
      title,
      size: 'sm',
      content: `
        <form data-reason-form novalidate>
          ${description ? `<p class="text-sm text-muted mb-4">${esc(description)}</p>` : ''}
          <div class="form-group mb-2">
            <label class="form-label" for="reason-modal-input">
              ${esc(label)}<span class="form-required">*</span>
            </label>
            <textarea
              id="reason-modal-input"
              name="reason"
              class="form-textarea"
              placeholder="${esc(placeholder)}"
              required
            ></textarea>
            <span class="form-error" data-error-for="reason"></span>
          </div>
        </form>
      `,
      footer: `
        <button type="button" class="btn btn-secondary" data-reason-cancel>${esc(t('common.cancel'))}</button>
        <button type="button" class="btn ${btnClass}" data-reason-submit>${esc(confirmLabel)}</button>
      `,
      onClose: () => finish(null),
    }).open();

    const form = modal.dialogEl?.querySelector('[data-reason-form]');
    const submitBtn = modal.dialogEl?.querySelector('[data-reason-submit]');
    const cancelBtn = modal.dialogEl?.querySelector('[data-reason-cancel]');
    const textarea = modal.dialogEl?.querySelector('#reason-modal-input');

    const submitReason = () => {
      if (!(form instanceof HTMLFormElement) || !(textarea instanceof HTMLTextAreaElement)) return;
      const value = textarea.value.trim();
      clearFieldErrors(form);

      if (!value) {
        showFieldErrors(form, { reason: t('common.reasonRequired') });
        textarea.focus();
        return;
      }
      if (value.length < minLength) {
        showFieldErrors(form, { reason: t('common.reasonMinLength', { min: minLength }) });
        textarea.focus();
        return;
      }

      finish(value);
      modal.close();
    };

    submitBtn?.addEventListener('click', submitReason);
    cancelBtn?.addEventListener('click', () => {
      finish(null);
      modal.close();
    });
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      submitReason();
    });
  });
}
