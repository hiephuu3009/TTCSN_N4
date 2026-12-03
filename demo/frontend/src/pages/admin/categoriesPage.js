import { apiClient, ApiError } from '../../core/apiClient.js';
import { ROLES } from '../../core/authStore.js';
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
import { AppModal, confirmDialog } from '../../components/modal.js';
import { renderDataTable } from '../../components/table.js';
import { toast } from '../../components/toast.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

const CATEGORY_TYPES = [
  { value: 'INDUSTRY', label: 'Ngành nghề', cls: 'badge-blue' },
  { value: 'LOCATION', label: 'Địa điểm', cls: 'badge-green' },
  { value: 'WORK_TYPE', label: 'Hình thức làm việc', cls: 'badge-amber' },
  { value: 'LEVEL', label: 'Cấp bậc', cls: 'badge-slate' },
];

function renderTypeBadge(type) {
  const meta = CATEGORY_TYPES.find((t) => t.value === type) || { label: type, cls: 'badge-slate' };
  return `<span class="badge ${esc(meta.cls)}">${esc(meta.label)}</span>`;
}

function openCategoryModal({ category = null, onSaved } = {}) {
  const isEdit = Boolean(category);

  const modal = new AppModal({
    title: isEdit ? 'Chỉnh sửa Danh mục' : 'Thêm Danh mục mới',
    size: 'sm',
    content: `
      <div id="cat-form-alert" class="hidden"></div>
      <form id="admin-cat-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="cat-type">Nhóm danh mục <span class="required">*</span></label>
          <select id="cat-type" name="type" class="form-select" required>
            ${CATEGORY_TYPES.map(
              (t) =>
                `<option value="${esc(t.value)}"${(category?.type || 'INDUSTRY') === t.value ? ' selected' : ''}>${esc(t.label)} (${esc(t.value)})</option>`
            ).join('')}
          </select>
          <div class="form-error hidden" data-error-for="type"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="cat-name">Tên hiển thị <span class="required">*</span></label>
          <input
            type="text"
            id="cat-name"
            name="name"
            class="form-control"
            maxlength="120"
            value="${esc(category?.name || '')}"
            placeholder="VD: Trí tuệ nhân tạo (AI)"
            required
          />
          <div class="form-error hidden" data-error-for="name"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="cat-slug">Slug (để trống để tự sinh)</label>
          <input
            type="text"
            id="cat-slug"
            name="slug"
            class="form-control"
            maxlength="140"
            value="${esc(category?.slug || '')}"
            placeholder="VD: industry-tri-tue-nhan-tao"
          />
          <div class="form-error hidden" data-error-for="slug"></div>
        </div>

        <div class="form-group">
          <label class="inline-flex items-center gap-2 text-sm" style="cursor: pointer;">
            <input type="checkbox" id="cat-active" name="active" ${category ? (category.active ? 'checked' : '') : 'checked'} />
            <span>Kích hoạt hiển thị trên bộ lọc công khai</span>
          </label>
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Hủy</button>
          <button type="submit" class="btn btn-primary btn-sm" data-cat-submit>
            ${icon('save', 'icon-sm')}
            <span>${isEdit ? 'Lưu thay đổi' : 'Thêm danh mục'}</span>
          </button>
        </div>
      </form>
    `,
  }).open();

  const form = modal.dialogEl?.querySelector('#admin-cat-form');
  const alertEl = modal.dialogEl?.querySelector('#cat-form-alert');
  const submitBtn = modal.dialogEl?.querySelector('[data-cat-submit]');

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors(form);
    if (alertEl) {
      alertEl.className = 'hidden';
      alertEl.textContent = '';
    }

    const type = form.querySelector('#cat-type')?.value || '';
    const name = form.querySelector('#cat-name')?.value?.trim() || '';
    const slug = form.querySelector('#cat-slug')?.value?.trim() || '';
    const active = Boolean(form.querySelector('#cat-active')?.checked);

    if (!name) {
      showFieldErrors(form, { name: 'Tên danh mục không được để trống.' });
      return;
    }

    const payload = { type, name, slug: slug || null, active };
    setButtonLoading(submitBtn, true, 'Đang lưu...');
    try {
      if (isEdit) {
        await apiClient.put(`/admin/categories/${category.id}`, payload);
        toast.success('Đã cập nhật danh mục.');
      } else {
        await apiClient.post('/admin/categories', payload);
        toast.success('Đã thêm danh mục mới.');
      }
      modal.close();
      if (typeof onSaved === 'function') onSaved();
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        showFieldErrors(form, err.fieldErrors);
      } else if (alertEl) {
        alertEl.className = 'form-alert form-alert-error mb-3';
        alertEl.textContent = err?.message || 'Không thể lưu danh mục.';
      }
    } finally {
      setButtonLoading(submitBtn, false);
    }
  });
}

export function renderAdminCategoriesPage({ appRoot, navigate }) {
  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.ADMIN,
    pageTitle: 'Quản lý Danh mục động',
    activePath: '/admin/categories',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Quản lý Danh mục động</h1>
          <p class="page-header-subtitle">
            Mở rộng ngành nghề, địa điểm, hình thức làm việc và cấp bậc hiển thị trên Cổng Tìm kiếm &amp; Form đăng tin.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-cat-action="create">
          ${icon('plus', 'icon-sm')}
          <span>Thêm danh mục</span>
        </button>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${icon('search', 'icon-sm')}</span>
              <input
                type="search"
                id="admin-cat-search"
                class="form-control"
                placeholder="Tìm theo tên danh mục hoặc slug..."
              />
            </div>
            <select id="admin-cat-type" class="form-select ats-filter-select">
              <option value="">Tất cả nhóm danh mục</option>
              ${CATEGORY_TYPES.map((t) => `<option value="${esc(t.value)}">${esc(t.label)}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <div id="admin-cat-table">
        ${renderSkeleton(5)}
      </div>
    `,
  });

  const searchInput = $('#admin-cat-search', mainEl);
  const typeSelect = $('#admin-cat-type', mainEl);
  const tableWrap = $('#admin-cat-table', mainEl);

  let categories = [];

  const renderTable = () => {
    if (!tableWrap) return;
    renderDataTable(tableWrap, {
      columns: [
        {
          key: 'type',
          label: 'Nhóm',
          render: (row) => renderTypeBadge(row.type),
        },
        {
          key: 'name',
          label: 'Tên danh mục',
          render: (row) => `<strong style="color: var(--tx);">${esc(row.name)}</strong>`,
        },
        {
          key: 'slug',
          label: 'Slug',
          render: (row) => `<code class="text-xs">${esc(row.slug)}</code>`,
        },
        {
          key: 'active',
          label: 'Trạng thái',
          render: (row) =>
            row.active
              ? '<span class="badge badge-green">Đang bật</span>'
              : '<span class="badge badge-slate">Đang tắt</span>',
        },
        {
          key: 'actions',
          label: 'Thao tác',
          align: 'right',
          render: (row) => `
            <div class="flex items-center justify-end gap-2">
              <button type="button" class="btn btn-soft btn-sm" data-cat-action="edit" data-id="${esc(row.id)}">
                ${icon('edit', 'icon-sm')}
                <span>Sửa</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-cat-action="delete" data-id="${esc(row.id)}" title="Xóa danh mục">
                ${icon('trash', 'icon-sm')}
              </button>
            </div>
          `,
        },
      ],
      rows: categories,
      emptyTitle: 'Chưa có danh mục nào',
      emptyDescription: 'Nhấn "Thêm danh mục" để bổ sung giá trị cho bộ lọc tìm kiếm.',
    });
  };

  const loadCategories = async () => {
    if (tableWrap) tableWrap.innerHTML = renderSkeleton(5);
    try {
      const params = new URLSearchParams();
      const kw = searchInput?.value?.trim() || '';
      const type = typeSelect?.value || '';
      if (kw) params.set('keyword', kw);
      if (type) params.set('type', type);
      const q = params.toString() ? `?${params.toString()}` : '';
      const res = await apiClient.get(`/admin/categories${q}`);
      categories = Array.isArray(res?.data) ? res.data : [];
      renderTable();
    } catch (err) {
      if (tableWrap) {
        tableWrap.innerHTML = renderErrorState({
          title: 'Không thể tải danh sách danh mục',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-cat-action="retry"',
        });
      }
    }
  };

  let searchTimer = null;
  const onSearchInput = () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadCategories, 250);
  };

  searchInput?.addEventListener('input', onSearchInput);
  typeSelect?.addEventListener('change', loadCategories);

  const unbind = delegate(mainEl, 'click', '[data-cat-action]', async (_, btn) => {
    const action = btn.getAttribute('data-cat-action');
    if (action === 'retry') {
      loadCategories();
      return;
    }
    if (action === 'create') {
      openCategoryModal({ onSaved: loadCategories });
      return;
    }

    const id = btn.getAttribute('data-id');
    const found = categories.find((c) => String(c.id) === String(id));
    if (!found) return;

    if (action === 'edit') {
      openCategoryModal({ category: found, onSaved: loadCategories });
      return;
    }

    if (action === 'delete') {
      const ok = await confirmDialog({
        title: `Xóa danh mục "${found.name}"`,
        message: 'Bạn có chắc muốn xóa danh mục này khỏi hệ thống?',
        confirmText: 'Xóa danh mục',
        danger: true,
      });
      if (!ok) return;
      try {
        await apiClient.delete(`/admin/categories/${found.id}`);
        toast.success('Đã xóa danh mục.');
        loadCategories();
      } catch (err) {
        toast.error(err?.message || 'Không thể xóa danh mục.');
      }
    }
  });

  loadCategories();

  return () => {
    clearTimeout(searchTimer);
    searchInput?.removeEventListener('input', onSearchInput);
    typeSelect?.removeEventListener('change', loadCategories);
    unbind();
    cleanup();
  };
}
