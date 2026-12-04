import { esc } from '../core/dom.js';
import { flagIcon, icon } from '../core/icons.js';
import { getLocale, t, toggleLocale } from '../core/i18n.js';
import { getAuthState, ROLES } from '../core/authStore.js';
import {
  bindAccountMenu,
  renderAccountMenu,
  renderMobileAccountMenu,
} from '../components/accountMenu.js';
import {
  closeNotificationDrawer,
  openNotificationDrawer,
  syncNotificationBadge,
} from '../components/notificationDrawer.js';
import { performSwitchAccount } from '../pages/auth/authModals.js';

function getPortalNavItems(role) {
  const base = [{ path: '/', label: t('nav.jobs'), iconName: 'briefcase' }];

  if (role === ROLES.EMPLOYER) {
    return [
      ...base,
      { path: '/employer/jobs', label: t('nav.employerWorkspace'), iconName: 'building' },
    ];
  }

  if (role === ROLES.ADMIN) {
    return [
      ...base,
      { path: '/admin/stats', label: t('nav.adminWorkspace'), iconName: 'shield' },
    ];
  }

  return base;
}

function renderLangButton(extraClass = '') {
  const locale = getLocale();
  return `
    <button
      type="button"
      class="lang-switch-btn ${extraClass}"
      data-lang-toggle
      aria-label="${esc(t('common.switchLanguage'))}"
      title="${esc(t('common.switchLanguage'))}"
    >
      ${flagIcon(locale)}
      <span>${esc(t('common.langCode'))}</span>
    </button>
  `;
}

/**
 * Render PortalShell (Topbar layout for Guest & Seeker).
 * @param {HTMLElement} root
 * @param {{
 *   activePath: string,
 *   content: string,
 *   onOpenLogin?: () => void,
 *   onOpenRegister?: () => void,
 *   onOpenChangePassword?: () => void,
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

  root.innerHTML = `
    <div class="portal-shell">
      <header class="portal-topbar">
        <div class="portal-topbar-inner">
          <div class="flex items-center">
            <a href="#/" class="brand-link" data-nav-link="/">
              <span class="brand-mark">${icon('briefcase', 'icon-sm')}</span>
              <span>JobWeb</span>
            </a>

            <nav class="portal-nav" aria-label="${esc(t('nav.mainAria'))}">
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
                  aria-label="${esc(t('nav.notifications'))}"
                  title="${esc(t('nav.notifications'))}"
                >
                  ${icon('bell')}
                  <span class="notif-badge" data-notif-badge hidden></span>
                </button>
                ${renderAccountMenu({ user, role, activePath })}
              `
                  : `
                <button type="button" class="btn btn-ghost btn-sm" data-portal-action="login">
                  ${icon('logIn', 'icon-sm')}
                  <span>${esc(t('nav.login'))}</span>
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-portal-action="register">
                  <span>${esc(t('nav.register'))}</span>
                </button>
              `
              }
              ${renderLangButton()}
            </div>

            <button
              type="button"
              class="btn btn-ghost btn-icon portal-mobile-toggle"
              data-portal-mobile-toggle
              aria-label="${esc(t('nav.openMenu'))}"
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
          ${renderLangButton('w-full justify-center')}
          ${
            isAuthenticated
              ? renderMobileAccountMenu({ user, role, activePath })
              : `
            <button type="button" class="btn btn-secondary w-full" data-portal-action="login">
              ${icon('logIn', 'icon-sm')}
              <span>${esc(t('nav.login'))}</span>
            </button>
            <button type="button" class="btn btn-primary w-full" data-portal-action="register">
              <span>${esc(t('nav.registerAccount'))}</span>
            </button>
          `
          }
        </div>
      </div>

      <main class="portal-main" id="portal-main">${content}</main>

      <footer class="portal-footer">
        <div class="portal-footer-inner">
          <span><strong>JobWeb</strong> — ${esc(t('nav.footerTagline'))}</span>
          <span>${esc(t('nav.footerBuild'))}</span>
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

    if (target.closest('[data-lang-toggle]')) {
      setDrawerOpen(false);
      toggleLocale();
      return;
    }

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

  const unbindAccountMenu = isAuthenticated
    ? bindAccountMenu(root, {
        onNavigate,
        onOpenNotifications: () => openNotificationDrawer({ onNavigate }),
        onOpenChangePassword,
        onSwitchAccount: () => performSwitchAccount(onNavigate),
        onLogout,
        onBeforeAction: () => setDrawerOpen(false),
      })
    : () => {};

  if (isAuthenticated) {
    syncNotificationBadge();
  }

  return {
    mainEl: root.querySelector('#portal-main'),
    cleanup: () => {
      unbindAccountMenu();
      closeNotificationDrawer();
      root.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeydown);
    },
  };
}
