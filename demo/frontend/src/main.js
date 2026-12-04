import './styles/tokens.css';
import './styles/base.css';
import './styles/layouts.css';
import './styles/components.css';
import './styles/cv-templates.css';
import './styles/chatbot.css';

import { $, delegate, esc, renderEmptyState } from './core/dom.js';
import { icon } from './core/icons.js';
import { subscribeLocale, t } from './core/i18n.js';
import { bootstrapAuth, getAuthState, ROLES } from './core/authStore.js';
import { createRouter } from './core/router.js';
import { toast } from './components/toast.js';
import { renderPortalLayout } from './layouts/portalLayout.js';
import { renderWorkspaceLayout } from './layouts/workspaceLayout.js';
import {
  openChangePasswordModal,
  openLoginModal,
  openRegisterModal,
  performLogout,
  redirectAfterAuth,
} from './pages/auth/authModals.js';
import { renderSeekerProfilePage } from './pages/seeker/profilePage.js';
import { renderSeekerCvsPage } from './pages/seeker/cvsPage.js';
import { renderSavedJobsPage } from './pages/seeker/savedPage.js';
import { renderSeekerAppsPage } from './pages/seeker/appsPage.js';
import { renderEmployerCompanyPage } from './pages/employer/companyPage.js';
import { renderEmployerJobsPage } from './pages/employer/myJobsPage.js';
import { renderEmployerCandidatesPage } from './pages/employer/candidatesPage.js';
import { renderEmployerTalentsPage } from './pages/employer/talentsPage.js';
import { renderAdminUsersPage } from './pages/admin/usersPage.js';
import { renderAdminEmployersPage } from './pages/admin/employersPage.js';
import { renderAdminModerationPage } from './pages/admin/moderationPage.js';
import { renderAdminCategoriesPage } from './pages/admin/categoriesPage.js';
import { renderAdminStatsPage } from './pages/admin/statsPage.js';
import { renderAdminLogsPage } from './pages/admin/logsPage.js';
import { renderTrashPage } from './pages/admin/trashPage.js';
import { renderHomePage } from './pages/public/homePage.js';
import { openJobDetailModal } from './pages/public/jobDetailModal.js';
import { openCompanyModal } from './pages/public/companyModal.js';
import { mountChatbotWidget } from './components/chatbotWidget.js';

const appRoot = $('#app');

function renderPortalPage({ path, navigate }) {
  const { user, role, isAuthenticated } = getAuthState();

  const onAuthSuccess = (authedUser) => redirectAfterAuth(authedUser, navigate);

  const sectionLabels = {
    '/': 'Cổng Việc làm JobWeb',
    '/seeker/cvs': 'Quản lý CV cá nhân',
    '/seeker/saved': 'Việc làm đã lưu',
    '/seeker/applications': 'Hồ sơ đã ứng tuyển',
    '/seeker/profile': 'Hồ sơ cá nhân',
  };
  const pageTitle = sectionLabels[path] || 'Cổng Việc làm JobWeb';

  const accountBanner = isAuthenticated
    ? `
      <div class="card mb-6">
        <div class="card-body flex items-center justify-between flex-wrap gap-4">
          <div class="flex items-center gap-3">
            <span class="stat-card-icon">${icon('checkCircle')}</span>
            <div>
              <div class="font-semibold" style="color: var(--tx)">
                Xin chào, ${esc(user?.fullName || user?.username)}
                <span class="badge badge-blue" style="margin-left: 0.4rem">${esc(role)}</span>
              </div>
              <div class="text-xs text-muted mt-1">
                ${esc(user?.email)} · ${esc(user?.phone || '')}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            ${
              role === ROLES.EMPLOYER
                ? `<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/employer/jobs">
                    ${icon('building', 'icon-sm')}
                    <span>Vào Không gian NTD</span>
                  </button>`
                : ''
            }
            ${
              role === ROLES.ADMIN
                ? `<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/admin/stats">
                    ${icon('shield', 'icon-sm')}
                    <span>Vào Quản trị Hệ thống</span>
                  </button>`
                : ''
            }
            <button type="button" class="btn btn-secondary btn-sm" data-auth-action="password">
              ${icon('key', 'icon-sm')}
              <span>Đổi mật khẩu</span>
            </button>
          </div>
        </div>
      </div>
    `
    : `
      <div class="card mb-6">
        <div class="card-body flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3>Kết nối cơ hội nghề nghiệp chuẩn Production</h3>
            <p class="text-sm text-muted mt-2">
              Đăng nhập bằng Email, Số điện thoại hoặc Tên đăng nhập (tài khoản demo:
              <code>uv@demo.vn</code>, <code>nt@demo.vn</code>, <code>admin@demo.vn</code> — mật khẩu <code>123456</code>).
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" class="btn btn-secondary btn-sm" data-auth-action="login">
              ${icon('logIn', 'icon-sm')}
              <span>Đăng nhập</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-auth-action="register">
              <span>Đăng ký tài khoản</span>
            </button>
          </div>
        </div>
      </div>
    `;

  const { mainEl, cleanup } = renderPortalLayout(appRoot, {
    activePath: path,
    onNavigate: (p) => navigate(p),
    onOpenLogin: () => openLoginModal({ onSuccess: onAuthSuccess }),
    onOpenRegister: () => openRegisterModal({ onSuccess: onAuthSuccess }),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>${esc(pageTitle)}</h1>
          <p class="page-header-subtitle">
            Phase 2 — Hệ thống Xác thực JWT, RBAC &amp; Chống Brute-force (FR1.1 – FR1.2).
          </p>
        </div>
      </section>

      ${accountBanner}

      ${renderEmptyState({
        iconName: 'briefcase',
        title: path === '/' ? 'Cổng Tìm kiếm Việc làm sẽ được kích hoạt tại Phase 4' : `${pageTitle} sẽ được hoàn thiện ở Phase kế tiếp`,
        description:
          'Xác thực JWT (Access Token 15 phút + Refresh Cookie 7 ngày), phân quyền RBAC và Đổi mật khẩu đã hoạt động hoàn chỉnh.',
      })}
    `,
  });

  const unbind = delegate(mainEl, 'click', '[data-auth-action], [data-portal-nav]', (_, btn) => {
    const navTarget = btn.getAttribute('data-portal-nav');
    if (navTarget) {
      navigate(navTarget);
      return;
    }
    const action = btn.getAttribute('data-auth-action');
    if (action === 'login') openLoginModal({ onSuccess: onAuthSuccess });
    if (action === 'register') openRegisterModal({ onSuccess: onAuthSuccess });
    if (action === 'password') openChangePasswordModal();
  });

  return () => {
    unbind();
    cleanup();
  };
}

function renderWorkspacePage({ workspaceType, activePath, navigate }) {
  const { user } = getAuthState();
  const isAdmin = workspaceType === ROLES.ADMIN;

  const titles = {
    '/employer/jobs': 'Quản lý Tin tuyển dụng',
    '/employer/candidates': 'Hồ sơ Ứng viên',
    '/employer/talents': 'Kho CV Công khai',
    '/employer/company': 'Hồ sơ Doanh nghiệp',
    '/admin/stats': 'Thống kê Hệ thống',
    '/admin/logs': 'Nhật ký Audit Log',
    '/admin/moderation': 'Kiểm duyệt Tin tuyển dụng',
    '/admin/users': 'Quản lý Người dùng',
    '/admin/employers': 'Quản lý Doanh nghiệp',
    '/admin/categories': 'Quản lý Danh mục động',
    '/trash': 'Thùng rác (30 ngày)',
  };
  const pageTitle = titles[activePath] || (isAdmin ? 'Quản trị Hệ thống' : 'Không gian Nhà tuyển dụng');

  const verificationBanner =
    !isAdmin && user?.verificationStatus && user.verificationStatus !== 'VERIFIED'
      ? `
        <div class="form-alert form-alert-info mb-6">
          ${icon('info', 'icon-sm')}
          <span>
            Hồ sơ doanh nghiệp <strong>${esc(user.companyName || '')}</strong> đang ở trạng thái
            <strong>${esc(user.verificationStatus)}</strong>. Tài khoản cần được Quản trị viên xác minh trước khi đăng tin tuyển dụng.
          </span>
        </div>
      `
      : '';

  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType,
    pageTitle,
    activePath,
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>${esc(pageTitle)}</h1>
          <p class="page-header-subtitle">
            Phiên làm việc đã được xác thực JWT (${esc(user?.email || '')}).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-ws-password>
          ${icon('key', 'icon-sm')}
          <span>Đổi mật khẩu</span>
        </button>
      </section>

      ${verificationBanner}

      ${renderEmptyState({
        iconName: isAdmin ? 'shield' : 'building',
        title: `Đã điều hướng đúng ${isAdmin ? 'Workspace Quản trị viên' : 'Workspace Nhà tuyển dụng'}`,
        description:
          'Nội dung nghiệp vụ chi tiết của màn hình này sẽ được nối API ở các Phase tiếp theo theo đúng lộ trình Blueprint.',
      })}
    `,
  });

  const unbind = delegate(mainEl, 'click', '[data-ws-password]', () => {
    openChangePasswordModal();
  });

  return () => {
    unbind();
    cleanup();
  };
}

const router = createRouter({
  routes: [
    {
      path: '/',
      roles: [ROLES.GUEST, ROLES.SEEKER, ROLES.EMPLOYER, ROLES.ADMIN],
      render: (ctx) => renderHomePage({ appRoot, ...ctx }),
    },
    {
      path: '/seeker/profile',
      roles: [ROLES.SEEKER],
      render: (ctx) => renderSeekerProfilePage({ appRoot, ...ctx }),
    },
    {
      path: '/seeker/cvs',
      roles: [ROLES.SEEKER],
      render: (ctx) => renderSeekerCvsPage({ appRoot, ...ctx }),
    },
    {
      path: '/seeker/saved',
      roles: [ROLES.SEEKER],
      render: (ctx) => renderSavedJobsPage({ appRoot, ...ctx }),
    },
    {
      path: '/seeker/applications',
      roles: [ROLES.SEEKER],
      render: (ctx) => renderSeekerAppsPage({ appRoot, ...ctx }),
    },
    {
      path: '/seeker/:section',
      roles: [ROLES.SEEKER],
      render: (ctx) => renderPortalPage(ctx),
    },
    {
      path: '/employer/company',
      roles: [ROLES.EMPLOYER],
      render: (ctx) => renderEmployerCompanyPage({ appRoot, ...ctx }),
    },
    {
      path: '/employer/jobs',
      roles: [ROLES.EMPLOYER],
      render: (ctx) => renderEmployerJobsPage({ appRoot, ...ctx }),
    },
    {
      path: '/employer/candidates',
      roles: [ROLES.EMPLOYER],
      render: (ctx) => renderEmployerCandidatesPage({ appRoot, ...ctx }),
    },
    {
      path: '/employer/talents',
      roles: [ROLES.EMPLOYER],
      render: (ctx) => renderEmployerTalentsPage({ appRoot, ...ctx }),
    },
    {
      path: '/employer/:section',
      roles: [ROLES.EMPLOYER],
      render: (ctx) =>
        renderWorkspacePage({
          ...ctx,
          workspaceType: ROLES.EMPLOYER,
          activePath: ctx.path,
        }),
    },
    {
      path: '/admin/stats',
      roles: [ROLES.ADMIN],
      render: (ctx) => renderAdminStatsPage({ appRoot, ...ctx }),
    },
    {
      path: '/admin/logs',
      roles: [ROLES.ADMIN],
      render: (ctx) => renderAdminLogsPage({ appRoot, ...ctx }),
    },
    {
      path: '/admin/users',
      roles: [ROLES.ADMIN],
      render: (ctx) => renderAdminUsersPage({ appRoot, ...ctx }),
    },
    {
      path: '/admin/employers',
      roles: [ROLES.ADMIN],
      render: (ctx) => renderAdminEmployersPage({ appRoot, ...ctx }),
    },
    {
      path: '/admin/moderation',
      roles: [ROLES.ADMIN],
      render: (ctx) => renderAdminModerationPage({ appRoot, ...ctx }),
    },
    {
      path: '/admin/categories',
      roles: [ROLES.ADMIN],
      render: (ctx) => renderAdminCategoriesPage({ appRoot, ...ctx }),
    },
    {
      path: '/admin/:section',
      roles: [ROLES.ADMIN],
      render: (ctx) =>
        renderWorkspacePage({
          ...ctx,
          workspaceType: ROLES.ADMIN,
          activePath: ctx.path,
        }),
    },
    {
      path: '/trash',
      roles: [ROLES.SEEKER, ROLES.EMPLOYER, ROLES.ADMIN],
      render: (ctx) => renderTrashPage({ appRoot, ...ctx }),
    },
  ],
  onForbidden: ({ role, navigate }) => {
    if (role === ROLES.GUEST) {
      toast.warning(t('nav.forbiddenGuest'));
      openLoginModal({ onSuccess: (user) => redirectAfterAuth(user, navigate) });
    } else {
      toast.warning(t('nav.forbiddenRole'));
    }
  },
  onNotFound: ({ navigate }) => {
    navigate('/', { replace: true });
  },
});

subscribeLocale(() => {
  router.resolve();
});

(async function initApp() {
  await bootstrapAuth();
  router.start();
  mountChatbotWidget({
    onNavigate: (targetPath) => router.navigate(targetPath),
    onOpenJobDetail: (jobId) =>
      openJobDetailModal(jobId, {
        onNavigate: (targetPath) => router.navigate(targetPath),
        onOpenCompany: (companyId) =>
          openCompanyModal(companyId, {
            onOpenJob: (nextJobId) =>
              openJobDetailModal(nextJobId, {
                onNavigate: (targetPath) => router.navigate(targetPath),
              }),
          }),
      }),
  });
})();
