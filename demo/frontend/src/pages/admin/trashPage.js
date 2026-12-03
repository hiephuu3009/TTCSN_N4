import { apiClient } from '../../core/apiClient.js';
import { getAuthState, ROLES } from '../../core/authStore.js';
import {
  $,
  delegate,
  esc,
  renderErrorState,
  renderSkeleton,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { confirmDialog } from '../../components/modal.js';
import { renderDataTable } from '../../components/table.js';
import { toast } from '../../components/toast.js';
import { formatDateTimeVn } from '../../components/applicationHelpers.js';
import { renderPortalLayout } from '../../layouts/portalLayout.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import {
  openChangePasswordModal,
  openLoginModal,
  openRegisterModal,
  performLogout,
  redirectAfterAuth,
} from '../auth/authModals.js';

const TYPE_META = {
  CV: { label: 'Hồ sơ CV', cls: 'badge-blue' },
  JOB: { label: 'Tin tuyển dụng', cls: 'badge-amber' },
  USER: { label: 'Tài khoản', cls: 'badge-slate' },
};

function renderTrashTypeBadge(type) {
  const meta = TYPE_META[type] || { label: type, cls: 'badge-slate' };
  return `<span class="badge ${esc(meta.cls)}">${esc(meta.label)}</span>`;
}

export function renderTrashPage({ appRoot, navigate }) {
  const { role } = getAuthState();
  const isSeeker = role === ROLES.SEEKER;
  const isAdmin = role === ROLES.ADMIN;

  const pageBody = `
    <section class="page-header">
      <div>
        <h1>Thùng rác (Lưu giữ 30 ngày)</h1>
        <p class="page-header-subtitle">
          Các dữ liệu đã xóa mềm được lưu trữ an toàn trong 30 ngày trước khi hệ thống tự động dọn dẹp vào 02:00 hàng ngày.
        </p>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-trash-action="refresh">
        ${icon('refreshCw', 'icon-sm')}
        <span>Làm mới</span>
      </button>
    </section>

    ${
      isAdmin
        ? `
      <div class="status-pill-bar mb-4" id="trash-type-pills">
        <button type="button" class="status-pill is-active" data-trash-type="">Tất cả</button>
        <button type="button" class="status-pill" data-trash-type="USER">Tài khoản</button>
        <button type="button" class="status-pill" data-trash-type="JOB">Tin tuyển dụng</button>
        <button type="button" class="status-pill" data-trash-type="CV">Hồ sơ CV</button>
      </div>
    `
        : ''
    }

    <div id="trash-table-wrap">
      ${renderSkeleton(5)}
    </div>
  `;

  const onAuthSuccess = (authedUser) => redirectAfterAuth(authedUser, navigate);
  const layout = isSeeker
    ? renderPortalLayout(appRoot, {
        activePath: '/trash',
        onNavigate: (p) => navigate(p),
        onOpenLogin: () => openLoginModal({ onSuccess: onAuthSuccess }),
        onOpenRegister: () => openRegisterModal({ onSuccess: onAuthSuccess }),
        onOpenChangePassword: () => openChangePasswordModal(),
        onLogout: () => performLogout(navigate),
        content: pageBody,
      })
    : renderWorkspaceLayout(appRoot, {
        workspaceType: isAdmin ? ROLES.ADMIN : ROLES.EMPLOYER,
        pageTitle: 'Thùng rác (30 ngày)',
        activePath: '/trash',
        onNavigate: (p) => navigate(p),
        onOpenChangePassword: () => openChangePasswordModal(),
        onLogout: () => performLogout(navigate),
        content: pageBody,
      });

  const { mainEl, cleanup } = layout;
  const tableWrap = $('#trash-table-wrap', mainEl);
  const pillsWrap = $('#trash-type-pills', mainEl);

  let items = [];
  let activeType = '';

  const renderTable = () => {
    if (!tableWrap) return;
    renderDataTable(tableWrap, {
      columns: [
        {
          key: 'type',
          label: 'Loại',
          render: (row) => renderTrashTypeBadge(row.type),
        },
        {
          key: 'title',
          label: 'Đối tượng đã xóa',
          render: (row) => `
            <div>
              <div class="font-semibold" style="color: var(--tx);">${esc(row.title)}</div>
              <div class="text-xs text-muted">${esc(row.subtitle || '')} ${isAdmin && row.ownerLabel ? `· ${esc(row.ownerLabel)}` : ''}</div>
            </div>
          `,
        },
        {
          key: 'deletedAt',
          label: 'Thời điểm xóa',
          render: (row) => `<span class="text-xs text-muted">${esc(formatDateTimeVn(row.deletedAt))}</span>`,
        },
        {
          key: 'daysRemaining',
          label: 'Thời hạn lưu giữ',
          render: (row) =>
            `<span class="badge ${row.daysRemaining <= 5 ? 'badge-red' : 'badge-slate'}">Còn ${esc(row.daysRemaining)} ngày</span>`,
        },
        {
          key: 'actions',
          label: 'Thao tác',
          align: 'right',
          render: (row) => `
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-trash-action="restore"
                data-type="${esc(row.type)}"
                data-id="${esc(row.id)}"
              >
                ${icon('rotateCcw', 'icon-sm')}
                <span>Khôi phục</span>
              </button>
              <button
                type="button"
                class="btn btn-danger btn-sm"
                data-trash-action="purge"
                data-type="${esc(row.type)}"
                data-id="${esc(row.id)}"
              >
                ${icon('trash', 'icon-sm')}
                <span>Xóa vĩnh viễn</span>
              </button>
            </div>
          `,
        },
      ],
      rows: items,
      emptyTitle: 'Thùng rác đang trống',
      emptyDescription: 'Không có bản ghi nào đã xóa mềm trong phạm vi quyền của bạn.',
    });
  };

  const loadTrash = async () => {
    if (tableWrap) tableWrap.innerHTML = renderSkeleton(5);
    try {
      const q = activeType ? `?type=${encodeURIComponent(activeType)}` : '';
      const res = await apiClient.get(`/trash${q}`);
      items = Array.isArray(res?.data) ? res.data : [];
      renderTable();
    } catch (err) {
      if (tableWrap) {
        tableWrap.innerHTML = renderErrorState({
          title: 'Không thể tải dữ liệu Thùng rác',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-trash-action="refresh"',
        });
      }
    }
  };

  const unbind = delegate(mainEl, 'click', '[data-trash-type], [data-trash-action]', async (_, target) => {
    const typePill = target.getAttribute('data-trash-type');
    if (typePill !== null) {
      activeType = typePill;
      pillsWrap?.querySelectorAll('[data-trash-type]').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-trash-type') === activeType);
      });
      loadTrash();
      return;
    }

    const action = target.getAttribute('data-trash-action');
    if (action === 'refresh') {
      loadTrash();
      return;
    }

    const type = target.getAttribute('data-type');
    const id = target.getAttribute('data-id');
    if (!type || !id) return;

    const found = items.find((i) => i.type === type && String(i.id) === String(id));

    if (action === 'restore') {
      const ok = await confirmDialog({
        title: `Khôi phục ${found?.title || ''}`,
        message: 'Hệ thống sẽ kiểm tra ràng buộc khóa ngoại & tính duy nhất trước khi khôi phục bản ghi này.',
        confirmText: 'Khôi phục ngay',
      });
      if (!ok) return;
      try {
        await apiClient.post(`/trash/${type}/${id}/restore`);
        toast.success('Đã khôi phục dữ liệu thành công.');
        loadTrash();
      } catch (err) {
        toast.error(err?.message || 'Không thể khôi phục dữ liệu.');
      }
      return;
    }

    if (action === 'purge') {
      const ok = await confirmDialog({
        title: `Xóa vĩnh viễn "${found?.title || ''}"`,
        message: 'Hành động này không thể hoàn tác và sẽ xóa cả tệp đính kèm vật lý (nếu có). Bạn chắc chắn muốn tiếp tục?',
        confirmText: 'Xóa vĩnh viễn',
        danger: true,
      });
      if (!ok) return;
      try {
        await apiClient.delete(`/trash/${type}/${id}`);
        toast.success('Đã xóa vĩnh viễn bản ghi.');
        loadTrash();
      } catch (err) {
        toast.error(err?.message || 'Không thể xóa vĩnh viễn bản ghi.');
      }
    }
  });

  loadTrash();

  return () => {
    unbind();
    cleanup();
  };
}
