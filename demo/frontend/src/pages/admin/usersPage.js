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
import { getLocale, t, tGender, tRole } from '../../core/i18n.js';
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
  const label = ROLE_META[role] ? tRole(role) : meta.label;
  return `<span class="badge ${esc(meta.cls)}">${esc(label)}</span>`;
}

function renderAccountStatusBadge(status) {
  return status === 'LOCKED'
    ? `<span class="badge badge-red">${esc(t('adminUsers.statusLocked'))}</span>`
    : `<span class="badge badge-green">${esc(t('adminUsers.statusActive'))}</span>`;
}

function formatDateOnly(value) {
  if (!value) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value));
  if (!match) return String(value);
  const [, yyyy, mm, dd] = match;
  return getLocale() === 'en' ? `${mm}/${dd}/${yyyy}` : `${dd}/${mm}/${yyyy}`;
}

function openEditUserModal(user, { onSaved } = {}) {
  const isEmployer = user.role === 'EMPLOYER';
  const isSeeker = user.role === 'SEEKER';
  const todayStr = new Date().toLocaleDateString('en-CA');
  const genderValue = user.gender || '';
  const dobValue = user.dob ? String(user.dob).slice(0, 10) : '';

  const modal = new AppModal({
    title: t('adminUsers.editModalTitle', { username: user.username }),
    size: 'md',
    content: `
      <div id="admin-edit-user-alert" class="hidden"></div>
      <form id="admin-edit-user-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="au-email">${esc(t('adminUsers.emailLabel'))} <span class="required">*</span></label>
            <input type="email" id="au-email" name="email" class="form-control" value="${esc(user.email || '')}" required />
            <div class="form-error hidden" data-error-for="email"></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="au-phone">${esc(t('adminUsers.phoneLabel'))} <span class="required">*</span></label>
            <input type="text" id="au-phone" name="phone" class="form-control" value="${esc(user.phone || '')}" required />
            <div class="form-error hidden" data-error-for="phone"></div>
          </div>
        </div>

        ${
          isSeeker
            ? `
          <div class="form-group">
            <label class="form-label" for="au-fullname">${esc(t('adminUsers.fullNameLabel'))}</label>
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
              <label class="form-label" for="au-company">${esc(t('adminUsers.companyNameLabel'))}</label>
              <input type="text" id="au-company" name="companyName" class="form-control" value="${esc(user.companyName || '')}" />
              <div class="form-error hidden" data-error-for="companyName"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-rep">${esc(t('adminUsers.representativeLabel'))}</label>
              <input type="text" id="au-rep" name="representative" class="form-control" value="${esc(user.representative || '')}" />
              <div class="form-error hidden" data-error-for="representative"></div>
            </div>
          </div>
        `
            : ''
        }

        ${
          isEmployer
            ? `
          <div class="form-group">
            <label class="form-label" for="au-dob">${esc(t('adminUsers.dobLabel'))}</label>
            <input type="date" id="au-dob" name="dob" class="form-control" max="${esc(todayStr)}" value="${esc(dobValue)}" />
            <div class="form-error hidden" data-error-for="dob"></div>
          </div>
        `
            : `
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="au-gender">${esc(t('adminUsers.genderLabel'))}</label>
              <select id="au-gender" name="gender" class="form-select">
                <option value="">${esc(t('adminUsers.genderPlaceholder'))}</option>
                <option value="Nam" ${genderValue === 'Nam' ? 'selected' : ''}>${esc(tGender('Nam'))}</option>
                <option value="Nữ" ${genderValue === 'Nữ' ? 'selected' : ''}>${esc(tGender('Nữ'))}</option>
                <option value="Khác" ${genderValue === 'Khác' ? 'selected' : ''}>${esc(tGender('Khác'))}</option>
              </select>
              <div class="form-error hidden" data-error-for="gender"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-dob">${esc(t('adminUsers.dobLabel'))}</label>
              <input type="date" id="au-dob" name="dob" class="form-control" max="${esc(todayStr)}" value="${esc(dobValue)}" />
              <div class="form-error hidden" data-error-for="dob"></div>
            </div>
          </div>
        `
        }

        <div class="form-group">
          <label class="form-label" for="au-address">${esc(t('adminUsers.addressLabel'))}</label>
          <input type="text" id="au-address" name="address" class="form-control" value="${esc(user.address || '')}" />
          <div class="form-error hidden" data-error-for="address"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="au-reason">${esc(t('adminUsers.reasonLabel'))}</label>
          <input type="text" id="au-reason" name="reason" class="form-control" placeholder="${esc(t('adminUsers.reasonPlaceholder'))}" />
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary btn-sm" data-modal-close>${esc(t('common.cancel'))}</button>
          <button type="submit" class="btn btn-primary btn-sm" data-au-submit>
            ${icon('save', 'icon-sm')}
            <span>${esc(t('common.saveChanges'))}</span>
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
    const gender = form.querySelector('#au-gender')?.value?.trim() || '';
    const dob = form.querySelector('#au-dob')?.value?.trim() || '';

    const errors = {};
    if (!email) errors.email = t('adminUsers.emailRequired');
    if (!phone) errors.phone = t('adminUsers.phoneRequired');
    if (dob && dob >= todayStr) errors.dob = t('adminUsers.dobPastError');
    if (Object.keys(errors).length > 0) {
      showFieldErrors(form, errors);
      return;
    }

    const payload = {
      email,
      phone,
      dob: dob || null,
      gender: isEmployer ? null : gender || null,
      fullName: form.querySelector('#au-fullname')?.value?.trim() ?? null,
      companyName: form.querySelector('#au-company')?.value?.trim() ?? null,
      representative: form.querySelector('#au-rep')?.value?.trim() ?? null,
      address: form.querySelector('#au-address')?.value?.trim() ?? null,
      reason: form.querySelector('#au-reason')?.value?.trim() || null,
    };

    setButtonLoading(submitBtn, true, t('common.saving'));
    try {
      await apiClient.put(`/admin/users/${user.id}`, payload);
      toast.success(t('adminUsers.updateSuccess'));
      modal.close();
      if (typeof onSaved === 'function') onSaved();
    } catch (err) {
      if (err instanceof ApiError && err.errors && Object.keys(err.errors).length > 0) {
        showFieldErrors(form, err.errors);
      } else if (alertEl) {
        alertEl.className = 'form-alert form-alert-error mb-3';
        alertEl.textContent = err?.message || t('adminUsers.updateError');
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
    pageTitle: t('adminUsers.pageTitle'),
    activePath: '/admin/users',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>${esc(t('adminUsers.pageTitle'))}</h1>
          <p class="page-header-subtitle">
            ${esc(t('adminUsers.subtitle'))}
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-users-action="refresh">
          ${icon('refreshCw', 'icon-sm')}
          <span>${esc(t('common.refresh'))}</span>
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
                placeholder="${esc(t('adminUsers.searchPlaceholder'))}"
              />
            </div>
            <select id="admin-users-role" class="form-select ats-filter-select">
              <option value="">${esc(t('adminUsers.allRoles'))}</option>
              <option value="SEEKER">${esc(tRole('SEEKER'))} (SEEKER)</option>
              <option value="EMPLOYER">${esc(tRole('EMPLOYER'))} (EMPLOYER)</option>
              <option value="ADMIN">${esc(tRole('ADMIN'))} (ADMIN)</option>
            </select>
            <select id="admin-users-status" class="form-select ats-filter-select">
              <option value="">${esc(t('adminUsers.allStatuses'))}</option>
              <option value="ACTIVE">${esc(t('adminUsers.statusActive'))}</option>
              <option value="LOCKED">${esc(t('adminUsers.statusLocked'))}</option>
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
          label: t('adminUsers.colAccount'),
          render: (row) => {
            const metaParts = [];
            if (row.role !== 'EMPLOYER' && row.gender) metaParts.push(`${t('adminUsers.genderLabel')}: ${tGender(row.gender)}`);
            if (row.dob) metaParts.push(`${t('adminUsers.dobLabel')}: ${formatDateOnly(row.dob)}`);
            return `
            <div>
              <div class="font-semibold" style="color: var(--tx);">
                ${esc(row.fullName || row.companyName || row.username)}
              </div>
              <div class="text-xs text-muted">@${esc(row.username)} · ${esc(row.email)} · ${esc(row.phone)}</div>
              ${
                metaParts.length > 0
                  ? `<div class="text-xs text-muted">${esc(metaParts.join(' · '))}</div>`
                  : ''
              }
            </div>
          `;
          },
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
