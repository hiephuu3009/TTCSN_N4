import { apiClient, ApiError } from '../../core/apiClient.js';
import { getAuthState, ROLES } from '../../core/authStore.js';
import {
  $,
  clearFieldErrors,
  delegate,
  esc,
  renderErrorState,
  renderSkeleton,
  setButtonLoading,
  showFieldErrors,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { AppModal, confirmDialog, reasonModal } from '../../components/modal.js';
import { renderDataTable } from '../../components/table.js';
import { toast } from '../../components/toast.js';
import { formatDateTimeVn } from '../../components/applicationHelpers.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

const ROLE_META = {
  SEEKER: { label: 'Ứng viên', cls: 'badge-blue' },
  EMPLOYER: { label: 'Nhà tuyển dụng', cls: 'badge-amber' },
  ADMIN: { label: 'Quản trị viên', cls: 'badge-slate' },
};

function renderRoleBadge(role) {
  const meta = ROLE_META[role] || { label: role, cls: 'badge-slate' };
  return `<span class="badge ${esc(meta.cls)}">${esc(meta.label)}</span>`;
}

function renderAccountStatusBadge(status) {
  return status === 'LOCKED'
    ? `<span class="badge badge-red">Đã khóa</span>`
    : `<span class="badge badge-green">Hoạt động</span>`;
}

function openEditUserModal(user, { onSaved } = {}) {
  const isEmployer = user.role === 'EMPLOYER';
  const isSeeker = user.role === 'SEEKER';

  const modal = new AppModal({
    title: `Chỉnh sửa tài khoản — ${user.username}`,
    size: 'md',
    content: `
      <div id="admin-edit-user-alert" class="hidden"></div>
      <form id="admin-edit-user-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="au-email">Email <span class="required">*</span></label>
            <input type="email" id="au-email" name="email" class="form-control" value="${esc(user.email || '')}" required />
            <div class="form-error hidden" data-error-for="email"></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="au-phone">Số điện thoại <span class="required">*</span></label>
            <input type="text" id="au-phone" name="phone" class="form-control" value="${esc(user.phone || '')}" required />
            <div class="form-error hidden" data-error-for="phone"></div>
          </div>
        </div>

        ${
          isSeeker
            ? `
          <div class="form-group">
            <label class="form-label" for="au-fullname">Họ và tên</label>
            <input type="text" id="au-fullname" name="fullName" class="form-control" value="${esc(user.fullName || '')}" />
            <div class="form-error hidden" data-error-for="fullName"></div>
          </div>
        `
            : ''
        }

        ${
          isEmployer
            ? `
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="au-company">Tên doanh nghiệp</label>
              <input type="text" id="au-company" name="companyName" class="form-control" value="${esc(user.companyName || '')}" />
              <div class="form-error hidden" data-error-for="companyName"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-rep">Người đại diện</label>
              <input type="text" id="au-rep" name="representative" class="form-control" value="${esc(user.representative || '')}" />
              <div class="form-error hidden" data-error-for="representative"></div>
            </div>
          </div>
        `
            : ''
        }

        <div class="form-group">
          <label class="form-label" for="au-address">Địa chỉ</label>
          <input type="text" id="au-address" name="address" class="form-control" value="${esc(user.address || '')}" />
          <div class="form-error hidden" data-error-for="address"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="au-reason">Ghi chú / Lý do cập nhật (Audit Log)</label>
          <input type="text" id="au-reason" name="reason" class="form-control" placeholder="VD: Hỗ trợ người dùng cập nhật email liên hệ" />
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Hủy</button>
          <button type="submit" class="btn btn-primary btn-sm" data-au-submit>
            ${icon('save', 'icon-sm')}
            <span>Lưu thay đổi</span>
          </button>
        </div>
      </form>
    `,
  }).open();

  const form = modal.dialogEl?.querySelector('#admin-edit-user-form');
  const alertEl = modal.dialogEl?.querySelector('#admin-edit-user-alert');
  const submitBtn = modal.dialogEl?.querySelector('[data-au-submit]');

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors(form);
    if (alertEl) {
      alertEl.className = 'hidden';
      alertEl.textContent = '';
    }

    const email = form.querySelector('#au-email')?.value?.trim() || '';
    const phone = form.querySelector('#au-phone')?.value?.trim() || '';
    const errors = {};
    if (!email) errors.email = 'Email không được để trống.';
    if (!phone) errors.phone = 'Số điện thoại không được để trống.';
    if (Object.keys(errors).length > 0) {
      showFieldErrors(form, errors);
      return;
    }

    const payload = {
      email,
      phone,
      fullName: form.querySelector('#au-fullname')?.value?.trim() ?? null,
      companyName: form.querySelector('#au-company')?.value?.trim() ?? null,
      representative: form.querySelector('#au-rep')?.value?.trim() ?? null,
      address: form.querySelector('#au-address')?.value?.trim() ?? null,
      reason: form.querySelector('#au-reason')?.value?.trim() || null,
    };

    setButtonLoading(submitBtn, true, 'Đang lưu...');
    try {
      await apiClient.put(`/admin/users/${user.id}`, payload);
      toast.success('Đã cập nhật thông tin tài khoản.');
      modal.close();
      if (typeof onSaved === 'function') onSaved();
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        showFieldErrors(form, err.fieldErrors);
      } else if (alertEl) {
        alertEl.className = 'form-alert form-alert-error mb-3';
        alertEl.textContent = err?.message || 'Không thể cập nhật tài khoản.';
      }
    } finally {
      setButtonLoading(submitBtn, false);
    }
  });
}

export function renderAdminUsersPage({ appRoot, navigate }) {
  const currentUser = getAuthState().user;

  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.ADMIN,
    pageTitle: 'Quản lý Người dùng',
    activePath: '/admin/users',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Quản lý Người dùng</h1>
          <p class="page-header-subtitle">
            Tra cứu, chỉnh sửa, khóa/mở khóa và xóa mềm tài khoản người dùng toàn hệ thống (ghi nhận tự động Audit Log).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-users-action="refresh">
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
                id="admin-users-search"
                class="form-control"
                placeholder="Tìm theo username, email, SĐT, họ tên, tên công ty..."
              />
            </div>
            <select id="admin-users-role" class="form-select ats-filter-select">
              <option value="">Tất cả vai trò</option>
              <option value="SEEKER">Ứng viên (SEEKER)</option>
              <option value="EMPLOYER">Nhà tuyển dụng (EMPLOYER)</option>
              <option value="ADMIN">Quản trị viên (ADMIN)</option>
            </select>
            <select id="admin-users-status" class="form-select ats-filter-select">
              <option value="">Tất cả trạng thái</option>
              <option value="ACTIVE">Đang hoạt động</option>
              <option value="LOCKED">Đã khóa</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-users-table">
        ${renderSkeleton(5)}
      </div>
    `,
  });

  const searchInput = $('#admin-users-search', mainEl);
  const roleSelect = $('#admin-users-role', mainEl);
  const statusSelect = $('#admin-users-status', mainEl);
  const tableWrap = $('#admin-users-table', mainEl);

  let users = [];

  const renderTable = () => {
    if (!tableWrap) return;
    renderDataTable(tableWrap, {
      columns: [
        {
          key: 'username',
          label: 'Tài khoản',
          render: (row) => `
            <div>
              <div class="font-semibold" style="color: var(--tx);">
                ${esc(row.fullName || row.companyName || row.username)}
              </div>
              <div class="text-xs text-muted">@${esc(row.username)} · ${esc(row.email)} · ${esc(row.phone)}</div>
            </div>
          `,
        },
        {
          key: 'role',
          label: 'Vai trò',
          render: (row) => renderRoleBadge(row.role),
        },
        {
          key: 'status',
          label: 'Trạng thái',
          render: (row) => renderAccountStatusBadge(row.status),
        },
        {
          key: 'createdAt',
          label: 'Ngày tạo',
          render: (row) => `<span class="text-sm text-muted">${esc(formatDateTimeVn(row.createdAt))}</span>`,
        },
        {
          key: 'actions',
          label: 'Thao tác',
          align: 'right',
          render: (row) => {
            const isSelf = currentUser && String(currentUser.id) === String(row.id);
            const isLocked = row.status === 'LOCKED';
            return `
              <div class="flex items-center justify-end gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-users-action="edit" data-id="${esc(row.id)}">
                  ${icon('edit', 'icon-sm')}
                  <span>Sửa</span>
                </button>
                ${
                  isSelf
                    ? `<span class="badge badge-slate">Đang đăng nhập</span>`
                    : `
                  <button
                    type="button"
                    class="btn ${isLocked ? 'btn-secondary' : 'btn-danger'} btn-sm"
                    data-users-action="toggle-lock"
                    data-id="${esc(row.id)}"
                  >
                    ${icon('lock', 'icon-sm')}
                    <span>${isLocked ? 'Mở khóa' : 'Khóa'}</span>
                  </button>
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm"
                    data-users-action="delete"
                    data-id="${esc(row.id)}"
                    title="Xóa mềm vào Thùng rác"
                  >
                    ${icon('trash', 'icon-sm')}
                  </button>
                `
                }
              </div>
            `;
          },
        },
      ],
      rows: users,
      emptyTitle: 'Không tìm thấy tài khoản nào',
      emptyDescription: 'Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái.',
    });
  };

  const loadUsers = async () => {
    if (tableWrap) tableWrap.innerHTML = renderSkeleton(5);
    try {
      const params = new URLSearchParams();
      const kw = searchInput?.value?.trim() || '';
      const role = roleSelect?.value || '';
      const status = statusSelect?.value || '';
      if (kw) params.set('keyword', kw);
      if (role) params.set('role', role);
      if (status) params.set('status', status);
      const q = params.toString() ? `?${params.toString()}` : '';
      const res = await apiClient.get(`/admin/users${q}`);
      users = Array.isArray(res?.data) ? res.data : [];
      renderTable();
    } catch (err) {
      if (tableWrap) {
        tableWrap.innerHTML = renderErrorState({
          title: 'Không thể tải danh sách người dùng',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-users-action="refresh"',
        });
      }
    }
  };

  let searchTimer = null;
  const onSearchInput = () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadUsers, 250);
  };

  searchInput?.addEventListener('input', onSearchInput);
  roleSelect?.addEventListener('change', loadUsers);
  statusSelect?.addEventListener('change', loadUsers);

  const unbind = delegate(mainEl, 'click', '[data-users-action]', async (_, btn) => {
    const action = btn.getAttribute('data-users-action');
    if (action === 'refresh') {
      loadUsers();
      return;
    }

    const id = btn.getAttribute('data-id');
    const found = users.find((u) => String(u.id) === String(id));
    if (!found) return;

    if (action === 'edit') {
      openEditUserModal(found, { onSaved: loadUsers });
      return;
    }

    if (action === 'toggle-lock') {
      const willLock = found.status !== 'LOCKED';
      let reason = null;
      if (willLock) {
        reason = await reasonModal({
          title: `Khóa tài khoản @${found.username}`,
          description: 'Tài khoản bị khóa sẽ không thể đăng nhập và tin tuyển dụng liên quan sẽ ngừng hiển thị công khai.',
          label: 'Lý do khóa tài khoản',
          confirmLabel: 'Khóa tài khoản',
          variant: 'danger',
        });
        if (!reason) return;
      } else {
        const ok = await confirmDialog({
          title: `Mở khóa tài khoản @${found.username}`,
          message: 'Cho phép tài khoản này đăng nhập và hoạt động trở lại?',
          confirmText: 'Mở khóa',
        });
        if (!ok) return;
      }

      try {
        await apiClient.patch(`/admin/users/${found.id}/lock`, { locked: willLock, reason });
        toast.success(willLock ? 'Đã khóa tài khoản.' : 'Đã mở khóa tài khoản.');
        loadUsers();
      } catch (err) {
        toast.error(err?.message || 'Không thể thay đổi trạng thái tài khoản.');
      }
      return;
    }

    if (action === 'delete') {
      try {
        const detailRes = await apiClient.get(`/admin/users/${found.id}`);
        const d = detailRes?.data || found;
        const impactParts = [];
        if (d.relatedJobsCount > 0) impactParts.push(`${d.relatedJobsCount} tin tuyển dụng`);
        if (d.relatedApplicationsCount > 0) impactParts.push(`${d.relatedApplicationsCount} hồ sơ ứng tuyển`);
        if (d.relatedCvsCount > 0) impactParts.push(`${d.relatedCvsCount} CV`);
        const impactText =
          impactParts.length > 0
            ? `Cảnh báo: Tài khoản này hiện có ${impactParts.join(', ')} liên quan.`
            : 'Tài khoản sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày trước khi xóa vĩnh viễn).';

        const ok = await confirmDialog({
          title: `Xóa mềm tài khoản @${found.username}`,
          message: impactText,
          confirmText: 'Chuyển vào Thùng rác',
          danger: true,
        });
        if (!ok) return;

        const delRes = await apiClient.delete(`/admin/users/${found.id}`);
        toast.warning(delRes?.message || 'Đã chuyển tài khoản vào Thùng rác.');
        loadUsers();
      } catch (err) {
        toast.error(err?.message || 'Không thể xóa tài khoản.');
      }
    }
  });

  loadUsers();

  return () => {
    clearTimeout(searchTimer);
    searchInput?.removeEventListener('input', onSearchInput);
    roleSelect?.removeEventListener('change', loadUsers);
    statusSelect?.removeEventListener('change', loadUsers);
    unbind();
    cleanup();
  };
}
