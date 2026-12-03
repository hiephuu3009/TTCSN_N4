import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { getAuthState, ROLES } from '../core/authStore.js';
import {
  closeNotificationDrawer,
  openNotificationDrawer,
  syncNotificationBadge,
} from '../components/notificationDrawer.js';

function getPortalNavItems(role) {
  const base = [{ path: '/', label: 'Việc làm', iconName: 'briefcase' }];

  if (role === ROLES.SEEKER) {
    return [
      ...base,
      { path: '/seeker/cvs', label: 'Quản lý CV', iconName: 'fileText' },
      { path: '/seeker/saved', label: 'Việc đã lưu', iconName: 'bookmark' },
      { path: '/seeker/applications', label: 'Đã ứng tuyển', iconName: 'send' },
      { path: '/seeker/profile', label: 'Hồ sơ', iconName: 'user' },
      { path: '/trash', label: 'Thùng rác', iconName: 'trash' },
    ];
  }

  if (role === ROLES.EMPLOYER) {
    return [
      ...base,
      { path: '/employer/jobs', label: 'Không gian NTD', iconName: 'building' },
    ];
  }

  if (role === ROLES.ADMIN) {
    return [
      ...base,
      { path: '/admin/stats', label: 'Quản trị hệ thống', iconName: 'shield' },
    ];
  }

  return base;
}

function getInitials(name) {
  if (!name) return 'U';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

/**
 * Render PortalShell (Topbar layout for Guest & Seeker).
 * @param {HTMLElement} root
 * @param {{
 *   activePath: string,
 *   content: string,
 *   onOpenLogin?: () => void,
 *   onOpenRegister?: () => void,
 *   onLogout?: () => void,
 *   onNavigate?: (path: string) => void
 * }} options
 * @returns {{ mainEl: HTMLElement | null, cleanup: () => void }}
 */
export function renderPortalLayout(
  root,
  {
    activePath = '/',
    content = '',
    onOpenLogin,
    onOpenRegister,
    onOpenChangePassword,
    onLogout,
    onNavigate,
  } = {}
) {
  const { user, role, isAuthenticated } = getAuthState();
  const navItems = getPortalNavItems(role);
  const displayName = user?.fullName || user?.username || 'Ứng viên';

  root.innerHTML = `
    <div class="portal-shell">
      <header class="portal-topbar">
        <div class="portal-topbar-inner">
          <div class="flex items-center">
            <a href="#/" class="brand-link" data-nav-link="/">
              <span class="brand-mark">${icon('briefcase', 'icon-sm')}</span>
              <span>JobWeb</span>
            </a>

            <nav class="portal-nav" aria-label="Điều hướng chính">
              ${navItems
                .map(
                  (item) => `
                <a
                  href="#${esc(item.path)}"
                  class="portal-nav-link ${activePath === item.path ? 'is-active' : ''}"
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

          <div class="portal-actions">
            <div class="portal-actions-desktop flex items-center gap-2">
              ${
                isAuthenticated
                  ? `
                <button
                  type="button"
                  class="btn btn-ghost btn-icon notif-bell-btn"
                  data-portal-action="notifications"
                  aria-label="Thông báo"
                  title="Thông báo"
                >
                  ${icon('bell')}
                  <span class="notif-badge" data-notif-badge hidden></span>
                </button>
                <div class="user-chip">
                  <span class="user-avatar">${esc(getInitials(displayName))}</span>
                  <span class="user-chip-name">${esc(displayName)}</span>
                </div>
                <button
                  type="button"
                  class="btn btn-ghost btn-icon"
                  data-portal-action="change-password"
                  aria-label="Đổi mật khẩu"
                  title="Đổi mật khẩu"
                >
                  ${icon('key', 'icon-sm')}
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-portal-action="logout">
                  ${icon('logOut', 'icon-sm')}
                  <span>Đăng xuất</span>
                </button>
              `
                  : `
                <button type="button" class="btn btn-ghost btn-sm" data-portal-action="login">
                  ${icon('logIn', 'icon-sm')}
                  <span>Đăng nhập</span>
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-portal-action="register">
                  <span>Đăng ký</span>
                </button>
              `
              }
            </div>

            <button
              type="button"
              class="btn btn-ghost btn-icon portal-mobile-toggle"
              data-portal-mobile-toggle
              aria-label="Mở menu điều hướng"
              aria-expanded="false"
            >
              ${icon('menu')}
            </button>
          </div>
        </div>
      </header>

      <div class="portal-mobile-drawer" data-portal-drawer aria-hidden="true">
        <div class="flex-col gap-1">
          ${navItems
            .map(
              (item) => `
            <a
              href="#${esc(item.path)}"
              class="portal-nav-link ${activePath === item.path ? 'is-active' : ''}"
              data-nav-link="${esc(item.path)}"
            >
              ${icon(item.iconName, 'icon-sm')}
              <span>${esc(item.label)}</span>
            </a>
          `
            )
            .join('')}
        </div>
        <div class="mt-4 flex-col gap-2">
          ${
            isAuthenticated
              ? `
            <button type="button" class="btn btn-secondary w-full" data-portal-action="notifications">
              ${icon('bell', 'icon-sm')}
              <span>Thông báo</span>
            </button>
            <button type="button" class="btn btn-secondary w-full" data-portal-action="change-password">
              ${icon('key', 'icon-sm')}
              <span>Đổi mật khẩu</span>
            </button>
            <button type="button" class="btn btn-secondary w-full" data-portal-action="logout">
              ${icon('logOut', 'icon-sm')}
              <span>Đăng xuất (${esc(displayName)})</span>
            </button>
          `
              : `
            <button type="button" class="btn btn-secondary w-full" data-portal-action="login">
              ${icon('logIn', 'icon-sm')}
              <span>Đăng nhập</span>
            </button>
            <button type="button" class="btn btn-primary w-full" data-portal-action="register">
              <span>Đăng ký tài khoản</span>
            </button>
          `
          }
        </div>
      </div>

      <main class="portal-main" id="portal-main">${content}</main>

      <footer class="portal-footer">
        <div class="portal-footer-inner">
          <span><strong>JobWeb</strong> — Nền tảng kết nối tuyển dụng & tìm kiếm việc làm</span>
          <span>Slate & Corporate Blue Design System · Production Build</span>
        </div>
      </footer>
    </div>
  `;

  const toggleBtn = root.querySelector('[data-portal-mobile-toggle]');
  const drawer = root.querySelector('[data-portal-drawer]');

  const setDrawerOpen = (open) => {
    if (!drawer || !toggleBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.innerHTML = open ? icon('x') : icon('menu');
  };

  const onClick = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('[data-portal-mobile-toggle]')) {
      const isOpen = drawer?.classList.contains('is-open');
      setDrawerOpen(!isOpen);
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

    const actionBtn = target.closest('[data-portal-action]');
    if (!actionBtn) return;
    const action = actionBtn.getAttribute('data-portal-action');
    setDrawerOpen(false);

    if (action === 'notifications') {
      openNotificationDrawer({ onNavigate });
      return;
    }
    if (action === 'login' && onOpenLogin) onOpenLogin();
    if (action === 'register' && onOpenRegister) onOpenRegister();
    if (action === 'change-password' && onOpenChangePassword) onOpenChangePassword();
    if (action === 'logout' && onLogout) onLogout();
  };

  const onKeydown = (event) => {
    if (event.key === 'Escape' && drawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  };

  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);

  if (isAuthenticated) {
    syncNotificationBadge();
  }

  return {
    mainEl: root.querySelector('#portal-main'),
    cleanup: () => {
      closeNotificationDrawer();
      root.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeydown);
    },
  };
}
