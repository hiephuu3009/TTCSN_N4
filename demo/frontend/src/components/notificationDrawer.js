import { apiClient } from '../core/apiClient.js';
import { getAuthState } from '../core/authStore.js';
import { delegate, esc, renderEmptyState, renderErrorState, renderSkeleton, setButtonLoading } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { getLocale, t } from '../core/i18n.js';
import { toast } from './toast.js';

let latestUnreadCount = 0;
let activeDrawerCleanup = null;

function formatNotifTime(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat(getLocale() === 'en' ? 'en-US' : 'vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function getNotifIconName(type) {
  if (!type) return 'bell';
  if (type.includes('INTERVIEW')) return 'calendar';
  if (type.includes('REJECTED')) return 'alertCircle';
  if (type.includes('ACCEPTED') || type.includes('VERIFIED')) return 'checkCircle';
  if (type.includes('APPLICATION')) return 'send';
  if (type.includes('JOB')) return 'briefcase';
  return 'bell';
}

function updateBadgesOnDom(count) {
  latestUnreadCount = Math.max(0, Number(count) || 0);
  const badges = document.querySelectorAll('[data-notif-badge]');
  badges.forEach((el) => {
    if (latestUnreadCount > 0) {
      el.textContent = latestUnreadCount > 99 ? '99+' : String(latestUnreadCount);
      el.hidden = false;
    } else {
      el.textContent = '';
      el.hidden = true;
    }
  });
}

/**
 * Fetch unread count quietly and sync all bell badges in the active layout.
 */
export async function syncNotificationBadge() {
  const { isAuthenticated } = getAuthState();
  if (!isAuthenticated) {
    updateBadgesOnDom(0);
    return 0;
  }
  try {
    const res = await apiClient.get('/notifications');
    const count = res?.data?.unreadCount ?? 0;
    updateBadgesOnDom(count);
    return count;
  } catch {
    return latestUnreadCount;
  }
}

export function closeNotificationDrawer() {
  if (typeof activeDrawerCleanup === 'function') {
    activeDrawerCleanup();
    activeDrawerCleanup = null;
  }
}

/**
 * Open slide-over Notification Drawer (shared by PortalShell & WorkspaceShell).
 * @param {{ onNavigate?: (path: string) => void }} [options]
 */
export function openNotificationDrawer({ onNavigate } = {}) {
  closeNotificationDrawer();

  const overlay = document.createElement('div');
  overlay.className = 'notif-drawer-backdrop';
  overlay.setAttribute('data-notif-overlay', 'true');
  overlay.innerHTML = `
    <aside class="notif-drawer" role="dialog" aria-modal="true" aria-label="${esc(t('notifications.drawerAria'))}">
      <div class="notif-drawer-header">
        <div class="flex items-center gap-2">
          ${icon('bell', 'icon-sm')}
          <h3>${esc(t('notifications.title'))}</h3>
          <span class="badge badge-blue" data-notif-drawer-count hidden>0</span>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-notif-action="read-all"
            hidden
          >
            ${esc(t('notifications.markAllRead'))}
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-icon"
            data-notif-action="close"
            aria-label="${esc(t('notifications.closeAria'))}"
          >
            ${icon('x')}
          </button>
        </div>
      </div>
      <div class="notif-drawer-body" data-notif-body>
        ${renderSkeleton(4)}
      </div>
    </aside>
  `;

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('is-open'));

  const bodyEl = overlay.querySelector('[data-notif-body]');
  const countEl = overlay.querySelector('[data-notif-drawer-count]');
  const readAllBtn = overlay.querySelector('[data-notif-action="read-all"]');

  let items = [];
  let unreadCount = 0;

  const renderList = () => {
    updateBadgesOnDom(unreadCount);
    if (countEl instanceof HTMLElement) {
      countEl.textContent = `${unreadCount} chưa đọc`;
      countEl.hidden = unreadCount === 0;
    }
    if (readAllBtn instanceof HTMLElement) {
      readAllBtn.hidden = unreadCount === 0;
    }

    if (!bodyEl) return;
    if (items.length === 0) {
      bodyEl.innerHTML = renderEmptyState({
        iconName: 'bell',
        title: 'Chưa có thông báo nào',
        description: 'Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây.',
      });
      return;
    }

    bodyEl.innerHTML = `
      <div class="notif-list">
        ${items
          .map(
            (n) => `
          <button
            type="button"
            class="notif-item ${n.read ? '' : 'is-unread'}"
            data-notif-item-id="${esc(n.id)}"
            data-notif-url="${esc(n.referenceUrl || '')}"
          >
            <span class="notif-item-icon">${icon(getNotifIconName(n.type), 'icon-sm')}</span>
            <span class="notif-item-body">
              <span class="notif-item-title">${esc(n.title)}</span>
              <span class="notif-item-content">${esc(n.content)}</span>
              <span class="notif-item-time">${esc(formatNotifTime(n.createdAt))}</span>
            </span>
            ${n.read ? '' : '<span class="notif-unread-dot" aria-label="Chưa đọc"></span>'}
          </button>
        `
          )
          .join('')}
      </div>
    `;
  };

  const loadNotifications = async () => {
    if (bodyEl) bodyEl.innerHTML = renderSkeleton(4);
    try {
      const res = await apiClient.get('/notifications');
      items = res?.data?.items || [];
      unreadCount = res?.data?.unreadCount ?? 0;
      renderList();
    } catch (err) {
      if (bodyEl) {
        bodyEl.innerHTML = renderErrorState({
          title: 'Không thể tải danh sách thông báo',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-notif-action="retry"',
        });
      }
    }
  };

  const onOverlayClick = (event) => {
    if (event.target === overlay) {
      closeNotificationDrawer();
    }
  };

  const onKeydown = (event) => {
    if (event.key === 'Escape') {
      closeNotificationDrawer();
    }
  };

  const unbindDelegate = delegate(
    overlay,
    'click',
    '[data-notif-action], [data-notif-item-id]',
    async (_, target) => {
      const action = target.getAttribute('data-notif-action');
      if (action === 'close') {
        closeNotificationDrawer();
        return;
      }
      if (action === 'retry') {
        loadNotifications();
        return;
      }
      if (action === 'read-all') {
        const btn = target instanceof HTMLButtonElement ? target : null;
        setButtonLoading(btn, true, 'Đang xử lý...');
        try {
          await apiClient.patch('/notifications/read-all');
          items = items.map((n) => ({ ...n, read: true }));
          unreadCount = 0;
          renderList();
          toast.success('Đã đánh dấu tất cả thông báo là đã đọc.');
        } catch (err) {
          toast.error(err?.message || 'Không thể cập nhật trạng thái thông báo.');
        } finally {
          setButtonLoading(btn, false);
        }
        return;
      }

      const itemId = target.getAttribute('data-notif-item-id');
      if (itemId) {
        const found = items.find((n) => String(n.id) === String(itemId));
        if (found && !found.read) {
          found.read = true;
          unreadCount = Math.max(0, unreadCount - 1);
          renderList();
          apiClient.patch(`/notifications/${itemId}/read`).catch(() => {});
        }
        const refUrl = target.getAttribute('data-notif-url');
        closeNotificationDrawer();
        if (refUrl && typeof onNavigate === 'function') {
          const cleanPath = refUrl.replace(/^#/, '').split('?')[0];
          onNavigate(cleanPath || '/');
        }
      }
    }
  );

  overlay.addEventListener('click', onOverlayClick);
  document.addEventListener('keydown', onKeydown);

  activeDrawerCleanup = () => {
    unbindDelegate();
    overlay.removeEventListener('click', onOverlayClick);
    document.removeEventListener('keydown', onKeydown);
    overlay.remove();
  };

  loadNotifications();
}
