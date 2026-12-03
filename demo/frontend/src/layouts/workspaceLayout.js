import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { getAuthState, ROLES } from '../core/authStore.js';
import {
  closeNotificationDrawer,
  openNotificationDrawer,
  syncNotificationBadge,
} from '../components/notificationDrawer.js';

const EMPLOYER_MENU = [
  {
    section: 'Tuyển dụng',
    items: [
      { path: '/employer/jobs', label: 'Tin tuyển dụng', iconName: 'briefcase' },
      { path: '/employer/candidates', label: 'Hồ sơ ứng viên', iconName: 'users' },
      { path: '/employer/talents', label: 'Kho CV công khai', iconName: 'search' },
    ],
  },
  {
    section: 'Doanh nghiệp',
    items: [
      { path: '/employer/company', label: 'Hồ sơ công ty', iconName: 'building' },
      { path: '/trash', label: 'Thùng rác (30 ngày)', iconName: 'trash' },
    ],
  },
];

const ADMIN_MENU = [
  {
    section: 'Tổng quan & Phân tích',
    items: [
      { path: '/admin/stats', label: 'Thống kê hệ thống', iconName: 'barChart' },
      { path: '/admin/logs', label: 'Nhật ký Audit Log', iconName: 'activity' },
    ],
  },
  {
    section: 'Quản trị & Kiểm duyệt',
    items: [
      { path: '/admin/moderation', label: 'Kiểm duyệt tin', iconName: 'clipboardList' },
      { path: '/admin/users', label: 'Người dùng', iconName: 'users' },
      { path: '/admin/employers', label: 'Doanh nghiệp', iconName: 'building' },
      { path: '/admin/categories', label: 'Danh mục động', iconName: 'layers' },
      { path: '/trash', label: 'Thùng rác (30 ngày)', iconName: 'trash' },
    ],
  },
];

/**
 * Render WorkspaceShell (Sidebar 240px + Topbar for Employer & Admin, smooth mobile Drawer at < 768px).
 * @param {HTMLElement} root
 * @param {{
 *   workspaceType?: 'EMPLOYER' | 'ADMIN',
 *   pageTitle?: string,
 *   activePath?: string,
 *   content?: string,
 *   onNavigate?: (path: string) => void,
 *   onLogout?: () => void
 * }} options
 * @returns {{ mainEl: HTMLElement | null, cleanup: () => void }}
 */
export function renderWorkspaceLayout(
  root,
  {
    workspaceType,
    pageTitle = 'Bảng điều khiển',
    activePath = '/',
    content = '',
    onNavigate,
    onOpenChangePassword,
    onLogout,
  } = {}
) {
  const { user, role } = getAuthState();
  const effectiveType =
    workspaceType || (role === ROLES.ADMIN ? ROLES.ADMIN : ROLES.EMPLOYER);
  const menuGroups = effectiveType === ROLES.ADMIN ? ADMIN_MENU : EMPLOYER_MENU;
  const roleBadge =
    effectiveType === ROLES.ADMIN ? 'Quản trị viên' : 'Nhà tuyển dụng';
  const displayName =
    user?.fullName ||
    user?.username ||
    (effectiveType === ROLES.ADMIN ? 'Admin Demo' : 'HR Demo');
  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  root.innerHTML = `
    <div class="workspace-shell">
      <div class="workspace-backdrop" data-ws-backdrop></div>

      <aside class="workspace-sidebar" data-ws-sidebar aria-label="Điều hướng không gian làm việc">
        <div class="workspace-sidebar-header">
          <a href="#/" class="brand-link" data-nav-link="/">
            <span class="brand-mark">${icon('briefcase', 'icon-sm')}</span>
            <span>JobWeb</span>
          </a>
          <button
            type="button"
            class="btn btn-ghost btn-icon workspace-sidebar-close"
            data-ws-close
            aria-label="Đóng thanh điều hướng"
          >
            ${icon('x')}
          </button>
        </div>

        <div class="workspace-sidebar-body">
          ${menuGroups
            .map(
              (group) => `
            <div>
              <div class="sidebar-section-label">${esc(group.section)}</div>
              <nav class="sidebar-nav">
                ${group.items
                  .map(
                    (item) => `
                  <a
                    href="#${esc(item.path)}"
                    class="sidebar-nav-link ${activePath === item.path ? 'is-active' : ''}"
                    data-nav-link="${esc(item.path)}"
                  >
                    ${icon(item.iconName, 'icon-sm')}
                    <span>${esc(item.label)}</span>
                  </a>
                `
                  )
                  .join('')}
              </nav>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="workspace-sidebar-footer">
          <a href="#/" class="sidebar-nav-link" data-nav-link="/">
            ${icon('home', 'icon-sm')}
            <span>Về cổng việc làm</span>
          </a>
          ${
            onOpenChangePassword
              ? `
            <button type="button" class="btn btn-ghost btn-sm w-full" data-ws-change-password>
              ${icon('key', 'icon-sm')}
              <span>Đổi mật khẩu</span>
            </button>
          `
              : ''
          }
          ${
            onLogout
              ? `
            <button type="button" class="btn btn-secondary btn-sm w-full" data-ws-logout>
              ${icon('logOut', 'icon-sm')}
              <span>Đăng xuất</span>
            </button>
          `
              : ''
          }
        </div>
      </aside>

      <div class="workspace-content-col">
        <header class="workspace-topbar">
          <div class="workspace-topbar-left">
            <button
              type="button"
              class="btn btn-ghost btn-icon workspace-menu-btn"
              data-ws-open
              aria-label="Mở thanh điều hướng"
              aria-expanded="false"
            >
              ${icon('menu')}
            </button>
            <span class="workspace-page-title">${esc(pageTitle)}</span>
          </div>

          <div class="workspace-topbar-right">
            <span class="badge badge-blue">${esc(roleBadge)}</span>
            <button
              type="button"
              class="btn btn-ghost btn-icon notif-bell-btn"
              data-ws-action="notifications"
              aria-label="Thông báo"
              title="Thông báo"
            >
              ${icon('bell')}
              <span class="notif-badge" data-notif-badge hidden></span>
            </button>
            <div class="user-chip">
              <span class="user-avatar">${esc(initials)}</span>
              <span class="user-chip-name">${esc(displayName)}</span>
            </div>
          </div>
        </header>

        <main class="workspace-main" id="workspace-main">${content}</main>
      </div>
    </div>
  `;

  const sidebar = root.querySelector('[data-ws-sidebar]');
  const backdrop = root.querySelector('[data-ws-backdrop]');
  const openBtn = root.querySelector('[data-ws-open]');

  const setDrawerOpen = (open) => {
    sidebar?.classList.toggle('is-open', open);
    backdrop?.classList.toggle('is-open', open);
    openBtn?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  const onClick = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('[data-ws-open]')) {
      setDrawerOpen(true);
      return;
    }

    if (target.closest('[data-ws-close]') || target.closest('[data-ws-backdrop]')) {
      setDrawerOpen(false);
      return;
    }

    const navLink = target.closest('[data-nav-link]');
    if (navLink) {
      setDrawerOpen(false);
      const path = navLink.getAttribute('data-nav-link');
      if (path && onNavigate) {
        event.preventDefault();
        onNavigate(path);
      }
      return;
    }

    if (target.closest('[data-ws-action="notifications"]')) {
      setDrawerOpen(false);
      openNotificationDrawer({ onNavigate });
      return;
    }

    if (target.closest('[data-ws-change-password]') && onOpenChangePassword) {
      setDrawerOpen(false);
      onOpenChangePassword();
      return;
    }

    if (target.closest('[data-ws-logout]') && onLogout) {
      setDrawerOpen(false);
      onLogout();
    }
  };

  const onKeydown = (event) => {
    if (event.key === 'Escape' && sidebar?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  };

  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);

  syncNotificationBadge();

  return {
    mainEl: root.querySelector('#workspace-main'),
    cleanup: () => {
      closeNotificationDrawer();
      document.body.style.overflow = '';
      root.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeydown);
    },
  };
}
