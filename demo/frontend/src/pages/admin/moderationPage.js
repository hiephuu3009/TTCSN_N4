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
import { AppModal, confirmDialog, reasonModal } from '../../components/modal.js';
import { renderDataTable } from '../../components/table.js';
import { toast } from '../../components/toast.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';
import { formatDate, formatSalary } from '../public/jobFormatters.js';

const JOB_STATUS_META = {
  PENDING: { label: 'Chờ duyệt', cls: 'badge-amber' },
  APPROVED: { label: 'Đang tuyển', cls: 'badge-green' },
  REJECTED: { label: 'Bị từ chối', cls: 'badge-red' },
  HIDDEN: { label: 'Đang ẩn', cls: 'badge-slate' },
  CLOSED: { label: 'Đã đóng', cls: 'badge-slate' },
  DRAFT: { label: 'Bản nháp', cls: 'badge-slate' },
};

const MOD_STATUS_PILLS = ['ALL', 'PENDING', 'APPROVED', 'REJECTED', 'HIDDEN', 'CLOSED', 'DRAFT'];

function renderJobStatusBadge(status) {
  const meta = JOB_STATUS_META[status] || { label: status, cls: 'badge-slate' };
  return `<span class="badge ${esc(meta.cls)}">${esc(meta.label)}</span>`;
}

function openJobInspectModal(job) {
  new AppModal({
    title: `Chi tiết tin tuyển dụng — #${job.id}`,
    size: 'lg',
    content: `
      <div class="flex-col gap-4">
        <div class="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h3 style="margin: 0; font-size: 1.1rem;">${esc(job.title)}</h3>
            <div class="text-sm text-muted mt-1">
              ${esc(job.companyName || 'Doanh nghiệp')} · ${esc(job.location)} · ${esc(job.workType)} · ${esc(job.level)}
            </div>
          </div>
          ${renderJobStatusBadge(job.status)}
        </div>

        <div class="flex items-center gap-3 flex-wrap text-sm">
          <span class="job-meta-pill">${esc(formatSalary(job.salaryMin, job.salaryMax))}</span>
          ${job.industryName ? `<span class="job-meta-pill">${esc(job.industryName)}</span>` : ''}
          <span class="job-meta-pill">Số lượng: ${esc(job.quantity)}</span>
          <span class="job-meta-pill">Hạn nộp: ${esc(formatDate(job.deadline))}</span>
        </div>

        ${
          job.moderationReason
            ? `
          <div class="form-alert form-alert-error">
            ${icon('alertCircle', 'icon-sm')}
            <span><strong>Lý do kiểm duyệt:</strong> ${esc(job.moderationReason)}</span>
          </div>
        `
            : ''
        }

        <div>
          <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Mô tả công việc</h4>
          <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${esc(job.description || '—')}</p>
        </div>

        <div>
          <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Yêu cầu ứng viên</h4>
          <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${esc(job.requirements || '—')}</p>
        </div>

        ${
          job.benefits
            ? `
          <div>
            <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Quyền lợi</h4>
            <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${esc(job.benefits)}</p>
          </div>
        `
            : ''
        }
      </div>
    `,
    footer: `<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>`,
  }).open();
}

export function renderAdminModerationPage({ appRoot, navigate }) {
  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.ADMIN,
    pageTitle: 'Kiểm duyệt Tin tuyển dụng',
    activePath: '/admin/moderation',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Kiểm duyệt Tin tuyển dụng</h1>
          <p class="page-header-subtitle">
            Phê duyệt, từ chối, ẩn hoặc hiển thị lại tin tuyển dụng. Mọi thao tác Từ chối / Ẩn đều bắt buộc nhập lý do và ghi Audit Log.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-mod-action="refresh">
          ${icon('refreshCw', 'icon-sm')}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="status-pill-bar mb-4" id="admin-mod-pills"></div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${icon('search', 'icon-sm')}</span>
              <input
                type="search"
                id="admin-mod-search"
                class="form-control"
                placeholder="Tìm theo tiêu đề tin, tên công ty, địa điểm, ngành nghề..."
              />
            </div>
          </div>
        </div>
      </div>

      <div id="admin-mod-table">
        ${renderSkeleton(5)}
      </div>
    `,
  });

  const pillsEl = $('#admin-mod-pills', mainEl);
  const searchInput = $('#admin-mod-search', mainEl);
  const tableWrap = $('#admin-mod-table', mainEl);

  let allJobs = [];
  let activeStatus = 'ALL';

  const renderPills = () => {
    if (!pillsEl) return;
    pillsEl.innerHTML = MOD_STATUS_PILLS.map((st) => {
      const count = st === 'ALL' ? allJobs.length : allJobs.filter((j) => j.status === st).length;
      const label = st === 'ALL' ? 'Tất cả' : JOB_STATUS_META[st]?.label || st;
      return `
        <button
          type="button"
          class="status-pill ${activeStatus === st ? 'is-active' : ''}"
          data-mod-pill="${esc(st)}"
        >
          <span>${esc(label)}</span>
          <span class="status-pill-count">${esc(count)}</span>
        </button>
      `;
    }).join('');
  };

  const renderTable = () => {
    if (!tableWrap) return;
    const kw = (searchInput?.value || '').trim().toLowerCase();
    const filtered = allJobs.filter((j) => {
      if (activeStatus !== 'ALL' && j.status !== activeStatus) return false;
      if (!kw) return true;
      return (
        (j.title || '').toLowerCase().includes(kw) ||
        (j.companyName || '').toLowerCase().includes(kw) ||
        (j.location || '').toLowerCase().includes(kw) ||
        (j.industryName || '').toLowerCase().includes(kw)
      );
    });

    renderDataTable(tableWrap, {
      columns: [
        {
          key: 'title',
          label: 'Tin tuyển dụng',
          render: (row) => `
            <div>
              <button type="button" class="job-card-title-btn" data-mod-action="inspect" data-id="${esc(row.id)}">
                ${esc(row.title)}
              </button>
              <div class="text-xs text-muted mt-1">
                ${esc(row.companyName || 'Doanh nghiệp')} · ${esc(row.location)} · ${esc(formatSalary(row.salaryMin, row.salaryMax))}
              </div>
              ${
                row.moderationReason
                  ? `<div class="emp-moderation-reason mt-1">${icon('alertCircle', 'icon-sm')}<span>${esc(row.moderationReason)}</span></div>`
                  : ''
              }
            </div>
          `,
        },
        {
          key: 'status',
          label: 'Trạng thái',
          render: (row) => renderJobStatusBadge(row.status),
        },
        {
          key: 'metrics',
          label: 'Hạn nộp / Lượt xem',
          render: (row) => `
            <div class="text-xs text-muted">
              <div>Hạn: <strong style="color: var(--tx);">${esc(formatDate(row.deadline))}</strong></div>
              <div>${esc(row.viewCount)} xem · ${esc(row.applicationCount)} hồ sơ</div>
            </div>
          `,
        },
        {
          key: 'actions',
          label: 'Kiểm duyệt',
          align: 'right',
          render: (row) => `
            <div class="flex items-center justify-end gap-2 flex-wrap">
              <button type="button" class="btn btn-ghost btn-sm" data-mod-action="inspect" data-id="${esc(row.id)}" title="Xem chi tiết">
                ${icon('eye', 'icon-sm')}
              </button>
              ${
                row.status === 'PENDING' || row.status === 'REJECTED'
                  ? `<button type="button" class="btn btn-primary btn-sm" data-mod-action="approve" data-id="${esc(row.id)}">
                      ${icon('checkCircle', 'icon-sm')}
                      <span>Duyệt</span>
                    </button>`
                  : ''
              }
              ${
                row.status === 'PENDING'
                  ? `<button type="button" class="btn btn-danger btn-sm" data-mod-action="reject" data-id="${esc(row.id)}">
                      <span>Từ chối</span>
                    </button>`
                  : ''
              }
              ${
                row.status === 'APPROVED'
                  ? `<button type="button" class="btn btn-danger btn-sm" data-mod-action="hide" data-id="${esc(row.id)}">
                      <span>Ẩn tin</span>
                    </button>`
                  : ''
              }
              ${
                row.status === 'HIDDEN'
                  ? `<button type="button" class="btn btn-primary btn-sm" data-mod-action="unhide" data-id="${esc(row.id)}">
                      <span>Hiện lại</span>
                    </button>`
                  : ''
              }
              <button type="button" class="btn btn-ghost btn-sm text-danger" data-mod-action="delete" data-id="${esc(row.id)}" title="Xóa tin tuyển dụng" aria-label="Xóa tin tuyển dụng">
                ${icon('trash', 'icon-sm')}
              </button>
            </div>
          `,
        },
      ],
      rows: filtered,
      emptyTitle: 'Không có tin tuyển dụng nào',
      emptyDescription: 'Chưa có tin tuyển dụng nào khớp trạng thái hoặc từ khóa tìm kiếm.',
    });
  };

  const loadJobs = async () => {
    if (tableWrap) tableWrap.innerHTML = renderSkeleton(5);
    try {
      const res = await apiClient.get('/admin/jobs');
      allJobs = Array.isArray(res?.data) ? res.data : [];
      renderPills();
      renderTable();
    } catch (err) {
      if (tableWrap) {
        tableWrap.innerHTML = renderErrorState({
          title: 'Không thể tải danh sách tin tuyển dụng',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-mod-action="refresh"',
        });
      }
    }
  };

  searchInput?.addEventListener('input', renderTable);

  const unbind = delegate(mainEl, 'click', '[data-mod-pill], [data-mod-action]', async (_, target) => {
    const pill = target.getAttribute('data-mod-pill');
    if (pill) {
      activeStatus = pill;
      renderPills();
      renderTable();
      return;
    }

    const action = target.getAttribute('data-mod-action');
    if (action === 'refresh') {
      loadJobs();
      return;
    }

    const id = target.getAttribute('data-id');
    const job = allJobs.find((j) => String(j.id) === String(id));
    if (!job) return;

    if (action === 'inspect') {
      openJobInspectModal(job);
      return;
    }

    if (action === 'approve') {
      const ok = await confirmDialog({
        title: 'Phê duyệt tin tuyển dụng',
        message: `Duyệt và cho phép hiển thị công khai tin "${job.title}"?`,
        confirmText: 'Duyệt tin',
      });
      if (!ok) return;
      try {
        await apiClient.patch(`/admin/jobs/${job.id}/moderate`, { action: 'APPROVE' });
        toast.success('Đã duyệt tin tuyển dụng và thông báo cho NTD.');
        loadJobs();
      } catch (err) {
        toast.error(err?.message || 'Không thể duyệt tin.');
      }
      return;
    }

    if (action === 'unhide') {
      const ok = await confirmDialog({
        title: 'Hiển thị lại tin tuyển dụng',
        message: `Mở hiển thị công khai trở lại cho tin "${job.title}"?`,
        confirmText: 'Hiện lại',
      });
      if (!ok) return;
      try {
        await apiClient.patch(`/admin/jobs/${job.id}/moderate`, { action: 'UNHIDE' });
        toast.success('Đã mở hiển thị lại tin tuyển dụng.');
        loadJobs();
      } catch (err) {
        toast.error(err?.message || 'Không thể mở hiển thị lại tin.');
      }
      return;
    }

    if (action === 'reject' || action === 'hide') {
      const isReject = action === 'reject';
      const reason = await reasonModal({
        title: isReject ? 'Từ chối tin tuyển dụng' : 'Ẩn tin tuyển dụng',
        description: `Vui lòng nhập lý do rõ ràng cho tin "${job.title}". Lý do sẽ được gửi tới Nhà tuyển dụng và lưu vào Audit Log.`,
        label: isReject ? 'Lý do từ chối' : 'Lý do ẩn tin',
        confirmLabel: isReject ? 'Xác nhận từ chối' : 'Xác nhận ẩn tin',
        variant: 'danger',
      });
      if (!reason) return;
      try {
        await apiClient.patch(`/admin/jobs/${job.id}/moderate`, {
          action: isReject ? 'REJECT' : 'HIDE',
          reason,
        });
        toast.success(isReject ? 'Đã từ chối tin tuyển dụng.' : 'Đã ẩn tin tuyển dụng.');
        loadJobs();
      } catch (err) {
        toast.error(err?.message || 'Không thể thực hiện thao tác kiểm duyệt.');
      }
      return;
    }

    if (action === 'delete') {
      const appHint =
        Number(job.applicationCount) > 0
          ? ` Lưu ý: Tin này hiện có ${job.applicationCount} hồ sơ ứng tuyển.`
          : '';
      const reason = await reasonModal({
        title: 'Xóa tin tuyển dụng',
        description: `Chuyển tin "${job.title}" vào Thùng rác (lưu giữ 30 ngày).${appHint} Lý do xóa sẽ được gửi tới Nhà tuyển dụng và ghi Audit Log.`,
        label: 'Lý do xóa tin',
        confirmLabel: 'Xác nhận xóa',
        variant: 'danger',
      });
      if (!reason) return;
      try {
        await apiClient.delete(`/admin/jobs/${job.id}`, { params: { reason } });
        toast.success('Đã chuyển tin tuyển dụng vào Thùng rác (30 ngày).');
        loadJobs();
      } catch (err) {
        toast.error(err?.message || 'Không thể xóa tin tuyển dụng.');
      }
    }
  });

  loadJobs();

  return () => {
    searchInput?.removeEventListener('input', renderTable);
    unbind();
    cleanup();
  };
}
