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
import { confirmDialog, reasonModal } from '../../components/modal.js';
import { renderDataTable } from '../../components/table.js';
import { toast } from '../../components/toast.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

const VERIFY_META = {
  PENDING: { label: 'Chờ xác minh', cls: 'badge-amber' },
  VERIFIED: { label: 'Đã xác minh', cls: 'badge-green' },
  REJECTED: { label: 'Bị từ chối', cls: 'badge-red' },
};

function renderVerifyBadge(status) {
  const meta = VERIFY_META[status] || { label: status || 'Chưa rõ', cls: 'badge-slate' };
  return `<span class="badge ${esc(meta.cls)}">${esc(meta.label)}</span>`;
}

export function renderAdminEmployersPage({ appRoot, navigate }) {
  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.ADMIN,
    pageTitle: 'Quản lý Doanh nghiệp',
    activePath: '/admin/employers',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Quản lý Doanh nghiệp &amp; Xác minh NTD</h1>
          <p class="page-header-subtitle">
            Kiểm tra mã số thuế, xác minh hoặc từ chối hồ sơ doanh nghiệp và gửi thông báo tự động cho Nhà tuyển dụng.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-emp-action="refresh">
          ${icon('refreshCw', 'icon-sm')}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="stat-grid mb-5" id="admin-emp-kpi"></div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${icon('search', 'icon-sm')}</span>
              <input
                type="search"
                id="admin-emp-search"
                class="form-control"
                placeholder="Tìm theo tên doanh nghiệp, mã số thuế, email, SĐT..."
              />
            </div>
            <select id="admin-emp-verify" class="form-select ats-filter-select">
              <option value="">Tất cả trạng thái xác minh</option>
              <option value="PENDING">Chờ xác minh</option>
              <option value="VERIFIED">Đã xác minh</option>
              <option value="REJECTED">Bị từ chối</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-emp-table">
        ${renderSkeleton(5)}
      </div>
    `,
  });

  const kpiEl = $('#admin-emp-kpi', mainEl);
  const searchInput = $('#admin-emp-search', mainEl);
  const verifySelect = $('#admin-emp-verify', mainEl);
  const tableWrap = $('#admin-emp-table', mainEl);

  let employers = [];

  const renderKpis = () => {
    if (!kpiEl) return;
    const cards = [
      { label: 'Tổng doanh nghiệp', value: employers.length, iconName: 'building' },
      {
        label: 'Chờ xác minh',
        value: employers.filter((e) => e.verificationStatus === 'PENDING').length,
        iconName: 'clock',
      },
      {
        label: 'Đã xác minh',
        value: employers.filter((e) => e.verificationStatus === 'VERIFIED').length,
        iconName: 'checkCircle',
      },
      {
        label: 'Bị từ chối',
        value: employers.filter((e) => e.verificationStatus === 'REJECTED').length,
        iconName: 'alertCircle',
      },
    ];
    kpiEl.innerHTML = cards
      .map(
        (c) => `
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${esc(c.label)}</span>
            <span class="stat-card-icon">${icon(c.iconName, 'icon-sm')}</span>
          </div>
          <div class="stat-card-value">${esc(c.value)}</div>
        </div>
      `
      )
      .join('');
  };

  const renderTable = () => {
    if (!tableWrap) return;
    renderDataTable(tableWrap, {
      columns: [
        {
          key: 'companyName',
          label: 'Doanh nghiệp',
          render: (row) => `
            <div>
              <div class="font-semibold" style="color: var(--tx);">${esc(row.companyName || row.username)}</div>
              <div class="text-xs text-muted">MST: <strong>${esc(row.taxCode || '—')}</strong> · @${esc(row.username)}</div>
            </div>
          `,
        },
        {
          key: 'contact',
          label: 'Liên hệ & Đại diện',
          render: (row) => `
            <div class="text-sm">
              <div>${esc(row.representative || '—')}</div>
              <div class="text-xs text-muted">${esc(row.email)} · ${esc(row.phone)}</div>
            </div>
          `,
        },
        {
          key: 'verificationStatus',
          label: 'Xác minh',
          render: (row) => renderVerifyBadge(row.verificationStatus),
        },
        {
          key: 'status',
          label: 'Tài khoản',
          render: (row) =>
            row.status === 'LOCKED'
              ? '<span class="badge badge-red">Đã khóa</span>'
              : '<span class="badge badge-green">Hoạt động</span>',
        },
        {
          key: 'actions',
          label: 'Thao tác',
          align: 'right',
          render: (row) => `
            <div class="flex items-center justify-end gap-2 flex-wrap">
              ${
                row.verificationStatus !== 'VERIFIED'
                  ? `<button type="button" class="btn btn-primary btn-sm" data-emp-action="verify" data-id="${esc(row.id)}">
                      ${icon('checkCircle', 'icon-sm')}
                      <span>Xác minh</span>
                    </button>`
                  : `<button type="button" class="btn btn-secondary btn-sm" data-emp-action="unverify" data-id="${esc(row.id)}">
                      ${icon('rotateCcw', 'icon-sm')}
                      <span>Hủy xác minh</span>
                    </button>`
              }
              ${
                row.verificationStatus !== 'REJECTED'
                  ? `<button type="button" class="btn btn-danger btn-sm" data-emp-action="reject" data-id="${esc(row.id)}">
                      <span>Từ chối</span>
                    </button>`
                  : ''
              }
            </div>
          `,
        },
      ],
      rows: employers,
      emptyTitle: 'Không có doanh nghiệp nào',
      emptyDescription: 'Không tìm thấy nhà tuyển dụng khớp với tiêu chí lọc hiện tại.',
    });
  };

  const loadEmployers = async () => {
    if (tableWrap) tableWrap.innerHTML = renderSkeleton(5);
    try {
      const params = new URLSearchParams({ role: 'EMPLOYER' });
      const kw = searchInput?.value?.trim() || '';
      const v = verifySelect?.value || '';
      if (kw) params.set('keyword', kw);
      if (v) params.set('verificationStatus', v);
      const res = await apiClient.get(`/admin/users?${params.toString()}`);
      employers = Array.isArray(res?.data) ? res.data : [];
      renderKpis();
      renderTable();
    } catch (err) {
      if (tableWrap) {
        tableWrap.innerHTML = renderErrorState({
          title: 'Không thể tải danh sách doanh nghiệp',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-emp-action="refresh"',
        });
      }
    }
  };

  let searchTimer = null;
  const onSearchInput = () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadEmployers, 250);
  };

  searchInput?.addEventListener('input', onSearchInput);
  verifySelect?.addEventListener('change', loadEmployers);

  const unbind = delegate(mainEl, 'click', '[data-emp-action]', async (_, btn) => {
    const action = btn.getAttribute('data-emp-action');
    if (action === 'refresh') {
      loadEmployers();
      return;
    }

    const id = btn.getAttribute('data-id');
    const found = employers.find((e) => String(e.id) === String(id));
    if (!found) return;

    if (action === 'verify') {
      const ok = await confirmDialog({
        title: `Xác minh doanh nghiệp "${found.companyName || found.username}"`,
        message: `Xác nhận Mã số thuế ${found.taxCode || '—'} hợp lệ và cấp quyền đăng tin tuyển dụng?`,
        confirmText: 'Xác minh ngay',
      });
      if (!ok) return;
      try {
        await apiClient.patch(`/admin/users/${found.id}/verify`, {
          verificationStatus: 'VERIFIED',
          reason: 'Đã đối chiếu thông tin doanh nghiệp hợp lệ.',
        });
        toast.success('Đã xác minh doanh nghiệp và gửi thông báo cho NTD.');
        loadEmployers();
      } catch (err) {
        toast.error(err?.message || 'Không thể xác minh doanh nghiệp.');
      }
      return;
    }

    if (action === 'unverify') {
      const reason = await reasonModal({
        title: `Hủy xác minh "${found.companyName || found.username}"`,
        description: 'Doanh nghiệp sẽ chuyển về trạng thái Chờ xác minh và tạm ngừng quyền đăng tin mới.',
        label: 'Lý do hủy xác minh',
        confirmLabel: 'Hủy xác minh',
        variant: 'danger',
      });
      if (!reason) return;
      try {
        await apiClient.patch(`/admin/users/${found.id}/verify`, {
          verificationStatus: 'PENDING',
          reason,
        });
        toast.success('Đã đặt lại trạng thái Chờ xác minh.');
        loadEmployers();
      } catch (err) {
        toast.error(err?.message || 'Không thể cập nhật trạng thái xác minh.');
      }
      return;
    }

    if (action === 'reject') {
      const reason = await reasonModal({
        title: `Từ chối xác minh "${found.companyName || found.username}"`,
        description: 'Vui lòng nêu rõ lý do để doanh nghiệp cập nhật lại thông tin.',
        label: 'Lý do từ chối',
        confirmLabel: 'Từ chối xác minh',
        variant: 'danger',
      });
      if (!reason) return;
      try {
        await apiClient.patch(`/admin/users/${found.id}/verify`, {
          verificationStatus: 'REJECTED',
          reason,
        });
        toast.success('Đã từ chối xác minh doanh nghiệp và gửi thông báo.');
        loadEmployers();
      } catch (err) {
        toast.error(err?.message || 'Không thể từ chối xác minh.');
      }
    }
  });

  loadEmployers();

  return () => {
    clearTimeout(searchTimer);
    searchInput?.removeEventListener('input', onSearchInput);
    verifySelect?.removeEventListener('change', loadEmployers);
    unbind();
    cleanup();
  };
}
