import { apiClient } from '../../core/apiClient.js';
import { ROLES } from '../../core/authStore.js';
import {
  $,
  delegate,
  esc,
  renderErrorState,
  renderSkeleton,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { renderDataTable } from '../../components/table.js';
import { formatDateTimeVn } from '../../components/applicationHelpers.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

export function renderAdminLogsPage({ appRoot, navigate }) {
  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.ADMIN,
    pageTitle: 'Nhật ký Audit Log',
    activePath: '/admin/logs',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Nhật ký Audit Log</h1>
          <p class="page-header-subtitle">
            Tra cứu lịch sử toàn bộ thao tác quản trị (người thực hiện, hành động, đối tượng, lý do và địa chỉ IP).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-logs-action="refresh">
          ${icon('refreshCw', 'icon-sm')}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${icon('search', 'icon-sm')}</span>
              <input
                type="search"
                id="admin-logs-search"
                class="form-control"
                placeholder="Tìm theo hành động, lý do, username, IP..."
              />
            </div>
            <select id="admin-logs-target" class="form-select ats-filter-select">
              <option value="">Tất cả đối tượng</option>
              <option value="USER">USER (Người dùng)</option>
              <option value="EMPLOYER">EMPLOYER (Doanh nghiệp)</option>
              <option value="JOB">JOB (Tin tuyển dụng)</option>
              <option value="CATEGORY">CATEGORY (Danh mục)</option>
              <option value="CV">CV (Hồ sơ CV)</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-logs-table">
        ${renderSkeleton(6)}
      </div>
    `,
  });

  const searchInput = $('#admin-logs-search', mainEl);
  const targetSelect = $('#admin-logs-target', mainEl);
  const tableWrap = $('#admin-logs-table', mainEl);

  let currentPage = 0;
  const pageSize = 15;

  const loadLogs = async (page = 0) => {
    currentPage = Math.max(0, page);
    if (tableWrap) tableWrap.innerHTML = renderSkeleton(6);
    try {
      const params = new URLSearchParams({
        page: String(currentPage),
        size: String(pageSize),
      });
      const kw = searchInput?.value?.trim() || '';
      const targetType = targetSelect?.value || '';
      if (kw) params.set('keyword', kw);
      if (targetType) params.set('targetType', targetType);

      const res = await apiClient.get(`/admin/logs?${params.toString()}`);
      const items = Array.isArray(res?.data) ? res.data : [];
      const meta = res?.meta || null;

      if (!tableWrap) return;
      renderDataTable(tableWrap, {
        columns: [
          {
            key: 'createdAt',
            label: 'Thời gian',
            render: (row) => `<span class="text-xs text-muted">${esc(formatDateTimeVn(row.createdAt))}</span>`,
          },
          {
            key: 'actor',
            label: 'Người thực hiện',
            render: (row) => `
              <div>
                <div class="font-semibold text-sm">@${esc(row.actorUsername || 'system')}</div>
                <div class="text-xs text-muted">${esc(row.ipAddress || '—')}</div>
              </div>
            `,
          },
          {
            key: 'action',
            label: 'Hành động',
            render: (row) => `<span class="badge badge-blue">${esc(row.action)}</span>`,
          },
          {
            key: 'target',
            label: 'Đối tượng',
            render: (row) => `
              <span class="badge badge-slate">${esc(row.targetType)}${row.targetId ? ` #${esc(row.targetId)}` : ''}</span>
            `,
          },
          {
            key: 'reason',
            label: 'Lý do / Chi tiết',
            render: (row) => `<span class="text-sm">${esc(row.reason || '—')}</span>`,
          },
        ],
        rows: items,
        pagination: meta
          ? {
              page: meta.page,
              size: meta.size,
              totalElements: meta.totalElements,
              totalPages: meta.totalPages,
              onPageChange: (nextPage) => loadLogs(nextPage),
            }
          : null,
        emptyTitle: 'Chưa có nhật ký Audit Log nào',
        emptyDescription: 'Mọi thao tác quản trị (khóa tài khoản, kiểm duyệt tin, xác minh NTD, quản lý danh mục, thùng rác) sẽ tự động ghi nhận tại đây.',
      });
    } catch (err) {
      if (tableWrap) {
        tableWrap.innerHTML = renderErrorState({
          title: 'Không thể tải nhật ký Audit Log',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-logs-action="refresh"',
        });
      }
    }
  };

  let searchTimer = null;
  const onSearchInput = () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => loadLogs(0), 250);
  };

  searchInput?.addEventListener('input', onSearchInput);
  targetSelect?.addEventListener('change', () => loadLogs(0));

  const unbind = delegate(mainEl, 'click', '[data-logs-action="refresh"]', () => {
    loadLogs(currentPage);
  });

  loadLogs(0);

  return () => {
    clearTimeout(searchTimer);
    searchInput?.removeEventListener('input', onSearchInput);
    unbind();
    cleanup();
  };
}
