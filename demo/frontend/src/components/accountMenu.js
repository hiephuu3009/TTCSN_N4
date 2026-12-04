import { esc, safeAssetUrl } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tRole } from '../core/i18n.js';
import { ROLES } from '../core/authStore.js';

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

export function renderUserAvatarMarkup(user, fallbackName = 'U') {
  const safeAvatar = safeAssetUrl(user?.avatarUrl);
  if (safeAvatar) {
    return `<span class="user-avatar has-img"><img src="${esc(safeAvatar)}" alt="${esc(fallbackName)}" /></span>`;
  }
  return `<span class="user-avatar">${esc(getInitials(fallbackName))}</span>`;
}

function getMenuItemsForRole(role) {
  if (role === ROLES.EMPLOYER) {
    return [
      {
        type: 'group',
        id: 'emp-recruit',
        iconName: 'briefcase',
        label: t('accountMenu.empRecruitGroup'),
        expanded: true,
        children: [
          { path: '/employer/jobs', label: t('nav.employerJobs') },
          { path: '/employer/candidates', label: t('nav.employerCandidates') },
          { path: '/employer/talents', label: t('nav.employerTalents') },
        ],
      },
      {
        type: 'group',
        id: 'emp-company',
        iconName: 'building',
        label: t('accountMenu.empCompanyGroup'),
        expanded: true,
        children: [
          { path: '/employer/company', label: t('nav.employerCompany') },
          { path: '/trash', label: t('nav.trash30') },
        ],
      },
    ];
  }

  if (role === ROLES.ADMIN) {
    return [
      {
        type: 'group',
        id: 'admin-analytics',
        iconName: 'barChart',
        label: t('nav.adminSectionAnalytics'),
        expanded: true,
        children: [
          { path: '/admin/stats', label: t('nav.adminStats') },
          { path: '/admin/logs', label: t('nav.adminLogs') },
        ],
      },
      {
        type: 'group',
        id: 'admin-gov',
        iconName: 'shield',
        label: t('nav.adminSectionGovernance'),
        expanded: true,
        children: [
          { path: '/admin/moderation', label: t('nav.adminModeration') },
          { path: '/admin/users', label: t('nav.adminUsers') },
          { path: '/admin/employers', label: t('nav.adminEmployers') },
          { path: '/admin/categories', label: t('nav.adminCategories') },
          { path: '/trash', label: t('nav.trash30') },
        ],
      },
    ];
  }

  // Default: SEEKER (matching the 2-level reference menu)
  return [
    {
      type: 'group',
      id: 'seeker-profile',
      iconName: 'fileText',
      label: t('accountMenu.seekerProfileGroup'),
      expanded: true,
      children: [
        { path: '/seeker/profile', label: t('accountMenu.myProfile') },
        { path: '/seeker/cvs', label: t('accountMenu.manageCvs') },
      ],
    },
    {
      type: 'link',
      path: '/seeker/cvs?action=create',
      iconName: 'edit',
      label: t('accountMenu.createCv'),
    },
    {
      type: 'group',
      id: 'seeker-jobs',
      iconName: 'briefcase',
      label: t('accountMenu.seekerJobsGroup'),
      expanded: true,
      children: [
        { path: '/', label: t('accountMenu.jobsForYou'), badge: t('accountMenu.newBadge') },
        { path: '/seeker/applications', label: t('accountMenu.appliedJobs') },
        { path: '/seeker/saved', label: t('accountMenu.savedJobs') },
        { path: '/trash', label: t('accountMenu.personalTrash') },
      ],
    },
  ];
}

function renderMenuTreeMarkup(role, activePath, { prefix = 'dt' } = {}) {
  const entries = getMenuItemsForRole(role);

  const navMarkup = entries
    .map((entry) => {
      if (entry.type === 'link') {
        const isActive = activePath === entry.path.split('?')[0] && entry.path.indexOf('?') === -1;
        return `
          <a
            href="#${esc(entry.path)}"
            class="acc-item acc-item-top ${isActive ? 'is-active' : ''}"
            data-acc-nav="${esc(entry.path)}"
          >
            <span class="acc-item-ic">${icon(entry.iconName, 'icon-sm')}</span>
            <span class="acc-item-tx">${esc(entry.label)}</span>
          </a>
        `;
      }

      const groupId = `${prefix}-acc-grp-${entry.id}`;
      const hasActiveChild = entry.children.some((c) => c.path === activePath);
      const isExpanded = entry.expanded || hasActiveChild;

      return `
        <div class="acc-group ${isExpanded ? 'is-open' : ''}" data-acc-group="${esc(groupId)}">
          <button
            type="button"
            class="acc-group-btn"
            data-acc-group-toggle="${esc(groupId)}"
            aria-expanded="${isExpanded ? 'true' : 'false'}"
            aria-controls="${esc(groupId)}"
          >
            <span class="acc-item-ic">${icon(entry.iconName, 'icon-sm')}</span>
            <span class="acc-item-tx">${esc(entry.label)}</span>
            <span class="acc-group-caret">${icon('chevronDown', 'icon-sm')}</span>
          </button>
          <ul class="acc-sublist" id="${esc(groupId)}" ${isExpanded ? '' : 'hidden'}>
            ${entry.children
              .map(
                (child) => `
              <li>
                <a
                  href="#${esc(child.path)}"
                  class="acc-subitem ${activePath === child.path ? 'is-active' : ''}"
                  data-acc-nav="${esc(child.path)}"
                >
                  <span class="acc-dot" aria-hidden="true"></span>
                  <span>${esc(child.label)}</span>
                  ${child.badge ? `<span class="acc-new-badge">${esc(child.badge)}</span>` : ''}
                </a>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      `;
    })
    .join('');

  const actionsMarkup = `
    <div class="acc-divider"></div>
    <button type="button" class="acc-item acc-item-top" data-acc-action="notifications">
      <span class="acc-item-ic">${icon('bell', 'icon-sm')}</span>
      <span class="acc-item-tx">${esc(t('accountMenu.notificationsSupport'))}</span>
      <span class="acc-unread-pill" data-notif-badge hidden></span>
    </button>
    <button type="button" class="acc-item acc-item-top" data-acc-action="change-password">
      <span class="acc-item-ic">${icon('key', 'icon-sm')}</span>
      <span class="acc-item-tx">${esc(t('accountMenu.accountSecurity'))}</span>
    </button>
    <button type="button" class="acc-item acc-item-top" data-acc-action="switch-account">
      <span class="acc-item-ic">${icon('userPlus', 'icon-sm')}</span>
      <span class="acc-item-tx">${esc(t('accountMenu.switchAccount'))}</span>
    </button>
    <button type="button" class="acc-item acc-item-top acc-item-danger" data-acc-action="logout">
      <span class="acc-item-ic">${icon('logOut', 'icon-sm')}</span>
      <span class="acc-item-tx">${esc(t('nav.logout'))}</span>
    </button>
  `;

  return `${navMarkup}${actionsMarkup}`;
}

/**
 * Render Desktop 2-Level Account Dropdown Trigger & Popover.
 */
export function renderAccountMenu({ user, role, activePath = '/' } = {}) {
  const displayName = user?.fullName || user?.username || tRole(role);
  return `
    <div class="acc-menu-wrap" data-acc-wrap>
      <button
        type="button"
        class="acc-trigger"
        data-acc-toggle
        aria-haspopup="true"
        aria-expanded="false"
        aria-label="${esc(t('accountMenu.menuAria'))}"
      >
        ${renderUserAvatarMarkup(user, displayName)}
        <span class="acc-trigger-name">${esc(displayName)}</span>
        <span class="acc-trigger-caret">${icon('chevronDown', 'icon-sm')}</span>
      </button>

      <div class="acc-popover" data-acc-popover role="menu" hidden>
        <div class="acc-popover-arrow" aria-hidden="true"></div>
        <div class="acc-popover-scroll">
          ${renderMenuTreeMarkup(role, activePath, { prefix: 'dt' })}
        </div>
      </div>
    </div>
  `;
}

/**
 * Render Mobile Drawer 2-Level Account Tree.
 */
export function renderMobileAccountMenu({ user, role, activePath = '/' } = {}) {
  const displayName = user?.fullName || user?.username || tRole(role);
  return `
    <div class="acc-mobile-card">
      <div class="acc-mobile-user">
        ${renderUserAvatarMarkup(user, displayName)}
        <div class="min-w-0">
          <div class="font-semibold truncate" style="color: var(--tx);">${esc(displayName)}</div>
          <div class="text-xs text-muted truncate">${esc(tRole(role))}${user?.email ? ` · ${esc(user.email)}` : ''}</div>
        </div>
      </div>
      <div class="acc-mobile-tree">
        ${renderMenuTreeMarkup(role, activePath, { prefix: 'mb' })}
      </div>
    </div>
  `;
}

/**
 * Bind click and keyboard interactions for all 2-level account menus inside `root`.
 * Zero inline HTML handlers; returns cleanup function.
 */
export function bindAccountMenu(
  root,
  {
    onNavigate,
    onOpenNotifications,
    onOpenChangePassword,
    onSwitchAccount,
    onLogout,
    onBeforeAction,
  } = {}
) {
  if (!root) return () => {};

  const closeAllPopovers = () => {
    root.querySelectorAll('[data-acc-popover]').forEach((pop) => {
      pop.hidden = true;
    });
    root.querySelectorAll('[data-acc-toggle]').forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
      btn.classList.remove('is-open');
    });
  };

  const onClick = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const toggleBtn = target.closest('[data-acc-toggle]');
    if (toggleBtn && root.contains(toggleBtn)) {
      event.stopPropagation();
      const wrap = toggleBtn.closest('[data-acc-wrap]');
      const pop = wrap?.querySelector('[data-acc-popover]');
      if (!pop) return;
      const willOpen = pop.hidden;
      closeAllPopovers();
      pop.hidden = !willOpen;
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
      toggleBtn.classList.toggle('is-open', willOpen);
      return;
    }

    const groupToggle = target.closest('[data-acc-group-toggle]');
    if (groupToggle && root.contains(groupToggle)) {
      event.stopPropagation();
      const grpId = groupToggle.getAttribute('data-acc-group-toggle');
      const list = grpId ? root.querySelector(`#${CSS.escape(grpId)}`) : null;
      const groupWrap = groupToggle.closest('.acc-group');
      if (list) {
        const willExpand = list.hidden;
        list.hidden = !willExpand;
        groupToggle.setAttribute('aria-expanded', String(willExpand));
        groupWrap?.classList.toggle('is-open', willExpand);
      }
      return;
    }

    const navEl = target.closest('[data-acc-nav]');
    if (navEl && root.contains(navEl)) {
      event.preventDefault();
      const path = navEl.getAttribute('data-acc-nav');
      closeAllPopovers();
      if (typeof onBeforeAction === 'function') onBeforeAction();
      if (path && typeof onNavigate === 'function') {
        onNavigate(path);
      }
      return;
    }

    const actionEl = target.closest('[data-acc-action]');
    if (actionEl && root.contains(actionEl)) {
      const action = actionEl.getAttribute('data-acc-action');
      closeAllPopovers();
      if (typeof onBeforeAction === 'function') onBeforeAction();
      if (action === 'notifications' && onOpenNotifications) onOpenNotifications();
      if (action === 'change-password' && onOpenChangePassword) onOpenChangePassword();
      if (action === 'switch-account' && onSwitchAccount) onSwitchAccount();
      if (action === 'logout' && onLogout) onLogout();
    }
  };

  const onDocumentClick = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target || !target.closest('[data-acc-wrap]')) {
      closeAllPopovers();
    }
  };

  const onKeydown = (event) => {
    if (event.key === 'Escape') {
      closeAllPopovers();
    }
  };

  root.addEventListener('click', onClick);
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onKeydown);

  return () => {
    root.removeEventListener('click', onClick);
    document.removeEventListener('click', onDocumentClick);
    document.removeEventListener('keydown', onKeydown);
  };
}
