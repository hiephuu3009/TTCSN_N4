import { esc } from '../core/dom.js';
import { flagIcon, icon } from '../core/icons.js';
import { getLocale, t, toggleLocale } from '../core/i18n.js';
import { getAuthState, ROLES } from '../core/authStore.js';
import { bindAccountMenu, renderAccountMenu } from '../components/accountMenu.js';
import {
  closeNotificationDrawer,
  openNotificationDrawer,
  syncNotificationBadge,
} from '../components/notificationDrawer.js';
import { performSwitchAccount } from '../pages/auth/authModals.js';

function getEmployerMenu() {
  return [
    {
      section: t('nav.employerSectionRecruitment'),
      items: [
        { path: '/employer/jobs', label: t('nav.employerJobs'), iconName: 'briefcase' },
        { path: '/employer/candidates', label: t('nav.employerCandidates'), iconName: 'users' },
        { path: '/employer/talents', label: t('nav.employerTalents'), iconName: 'search' },
      ],
    },
    {
      section: t('nav.employerSectionCompany'),
      items: [
        { path: '/employer/company', label: t('nav.employerCompany'), iconName: 'building' },
        { path: '/trash', label: t('nav.trash30'), iconName: 'trash' },
      ],
    },
  ];
}

function getAdminMenu() {
  return [
    {
      section: t('nav.adminSectionAnalytics'),
      items: [
        { path: '/admin/stats', label: t('nav.adminStats'), iconName: 'barChart' },
        { path: '/admin/logs', label: t('nav.adminLogs'), iconName: 'activity' },
      ],
    },
    {
      section: t('nav.adminSectionGovernance'),
      items: [
        { path: '/admin/moderation', label: t('nav.adminModeration'), iconName: 'clipboardList' },
        { path: '/admin/users', label: t('nav.adminUsers'), iconName: 'users' },
        { path: '/admin/employers', label: t('nav.adminEmployers'), iconName: 'building' },
        { path: '/admin/categories', label: t('nav.adminCategories'), iconName: 'layers' },
        { path: '/trash', label: t('nav.trash30'), iconName: 'trash' },
      ],
    },
  ];
}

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
  const menuGroups = effectiveType === ROLES.ADMIN ? getAdminMenu() : getEmployerMenu();
  const roleBadge =
    effectiveType === ROLES.ADMIN ? t('roles.ADMIN') : t('roles.EMPLOYER');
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
  const locale = getLocale();

  root.innerHTML = `
    <div class="workspace-shell">
      <div class="workspace-backdrop" data-ws-backdrop></div>

      <aside class="workspace-sidebar" data-ws-sidebar aria-label="${esc(t('nav.workspaceAria'))}">
        <div class="workspace-sidebar-header">
          <a href="#/" class="brand-link" data-nav-link="/">
            <span class="brand-mark">${icon('briefcase', 'icon-sm')}</span>
            <span>JobWeb</span>
          </a>
          <button
            type="button"
            class="btn btn-ghost btn-icon workspace-sidebar-close"
            data-ws-close
            aria-label="${esc(t('nav.closeSidebar'))}"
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
            <span>${esc(t('nav.backToPortal'))}</span>
          </a>
          ${
            onOpenChangePassword
              ? `
            <button type="button" class="btn btn-ghost btn-sm w-full" data-ws-change-password>
              ${icon('key', 'icon-sm')}
              <span>${esc(t('nav.changePassword'))}</span>
            </button>
          `
              : ''
          }
          ${
            onLogout
              ? `
            <button type="button" class="btn btn-secondary btn-sm w-full" data-ws-logout>
              ${icon('logOut', 'icon-sm')}
              <span>${esc(t('nav.logout'))}</span>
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
              aria-label="${esc(t('nav.openSidebar'))}"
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
              aria-label="${esc(t('nav.notifications'))}"
              title="${esc(t('nav.notifications'))}"
            >
              ${icon('bell')}
              <span class="notif-badge" data-notif-badge hidden></span>
            </button>
            ${renderAccountMenu({ user, role: effectiveType, activePath })}
            <button
              type="button"
              class="lang-switch-btn"
              data-lang-toggle
              aria-label="${esc(t('common.switchLanguage'))}"
              title="${esc(t('common.switchLanguage'))}"
            >
              ${flagIcon(locale)}
              <span>${esc(t('common.langCode'))}</span>
            </button>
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

    if (target.closest('[data-lang-toggle]')) {
      setDrawerOpen(false);
      toggleLocale();
      return;
    }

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

  const unbindAccountMenu = bindAccountMenu(root, {
    onNavigate,
    onOpenNotifications: () => openNotificationDrawer({ onNavigate }),
    onOpenChangePassword,
    onSwitchAccount: () => performSwitchAccount(onNavigate),
    onLogout,
    onBeforeAction: () => setDrawerOpen(false),
  });

  syncNotificationBadge();

  return {
    mainEl: root.querySelector('#workspace-main'),
    cleanup: () => {
      unbindAccountMenu();
      closeNotificationDrawer();
      document.body.style.overflow = '';
      root.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeydown);
    },
  };
}
