import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';

const TYPE_META = {
  success: { iconName: 'checkCircle', defaultTitle: 'Thành công' },
  error: { iconName: 'alertCircle', defaultTitle: 'Có lỗi xảy ra' },
  warning: { iconName: 'alertTriangle', defaultTitle: 'Lưu ý' },
  info: { iconName: 'info', defaultTitle: 'Thông báo' },
};

function getContainer() {
  let root = document.getElementById('toast-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'toast-root';
    root.className = 'toast-container';
    root.setAttribute('aria-live', 'polite');
    root.setAttribute('aria-atomic', 'true');
    document.body.appendChild(root);
  }
  return root;
}

/**
 * Show a toast notification.
 * @param {{ type?: 'success' | 'error' | 'warning' | 'info', title?: string, message: string, duration?: number }} options
 */
export function showToast({ type = 'info', title, message, duration = 4000 } = {}) {
  const root = getContainer();
  const meta = TYPE_META[type] || TYPE_META.info;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');

  el.innerHTML = `
    <span class="toast-icon">${icon(meta.iconName)}</span>
    <div class="toast-body">
      <div class="toast-title">${esc(title || meta.defaultTitle)}</div>
      ${message ? `<div class="toast-message">${esc(message)}</div>` : ''}
    </div>
    <button type="button" class="toast-close" aria-label="Đóng thông báo">
      ${icon('x', 'icon-sm')}
    </button>
  `;

  let timer = null;
  const dismiss = () => {
    if (timer) clearTimeout(timer);
    el.remove();
  };

  const closeBtn = el.querySelector('.toast-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', dismiss);
  }

  root.appendChild(el);

  if (duration > 0) {
    timer = setTimeout(dismiss, duration);
  }

  return dismiss;
}

export const toast = {
  success: (message, title) => showToast({ type: 'success', title, message }),
  error: (message, title) => showToast({ type: 'error', title, message }),
  warning: (message, title) => showToast({ type: 'warning', title, message }),
  info: (message, title) => showToast({ type: 'info', title, message }),
};
