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
import { AppModal } from '../../components/modal.js';
import { renderDataTable } from '../../components/table.js';
import { toast } from '../../components/toast.js';
import {
  APPLICATION_STATUS_META,
  APPLICATION_STATUS_ORDER,
  formatDateTimeVn,
  openCvSnapshotViewer,
  renderApplicationStatusBadge,
  renderApplicationTimeline,
  renderInterviewBox,
  toDateTimeLocalValue,
} from '../../components/applicationHelpers.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

const EMPLOYER_TARGET_STATUSES = [
  { value: 'REVIEWING', label: 'Đang xem xét (REVIEWING)' },
  { value: 'ACCEPTED', label: 'Hồ sơ phù hợp (ACCEPTED)' },
  { value: 'INTERVIEW', label: 'Hẹn phỏng vấn (INTERVIEW)' },
  { value: 'HIRED', label: 'Đã tuyển chính thức (HIRED)' },
  { value: 'REJECTED', label: 'Từ chối hồ sơ (REJECTED)' },
];

function openProcessCandidateModal(app, { onUpdated } = {}) {
  const isWithdrawn = app.status === 'WITHDRAWN';
  const defaultTarget =
    EMPLOYER_TARGET_STATUSES.some((s) => s.value === app.status) ? app.status : 'REVIEWING';
  const snap = app.cvSnapshot || {};
  let unbind = null;

  const modal = new AppModal({
    title: `Xử lý hồ sơ — ${app.seekerName || 'Ứng viên'}`,
    size: 'lg',
    content: `
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <strong style="font-size: 1rem;">${esc(app.seekerName || 'Ứng viên')}</strong>
                  ${renderApplicationStatusBadge(app.status)}
                </div>
                <div class="text-sm text-muted mt-1">
                  Vị trí: <strong style="color: var(--tx);">${esc(app.jobTitle)}</strong>
                </div>
                <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                  ${app.seekerEmail ? `<span class="inline-flex items-center gap-1">${icon('mail', 'icon-sm')}<span>${esc(app.seekerEmail)}</span></span>` : ''}
                  ${app.seekerPhone ? `<span class="inline-flex items-center gap-1">${icon('phone', 'icon-sm')}<span>${esc(app.seekerPhone)}</span></span>` : ''}
                  <span class="inline-flex items-center gap-1">${icon('clock', 'icon-sm')}<span>Nộp lúc: ${esc(formatDateTimeVn(app.createdAt))}</span></span>
                </div>
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-ats-action="view-cv">
                ${icon(snap.cvType === 'UPLOAD' ? 'download' : 'eye', 'icon-sm')}
                <span>${snap.cvType === 'UPLOAD' ? 'Tải tệp CV snapshot' : 'Xem CV snapshot (A4)'}</span>
              </button>
            </div>

            ${
              app.coverLetter
                ? `
              <div class="mt-3 pt-3" style="border-top: 1px solid var(--bd);">
                <div class="text-xs font-semibold text-muted mb-1">Thư giới thiệu của ứng viên</div>
                <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${esc(app.coverLetter)}</p>
              </div>
            `
                : ''
            }
          </div>
        </div>

        ${renderInterviewBox(app.interviewTime, app.interviewLocation)}

        ${
          isWithdrawn
            ? `
          <div class="form-alert form-alert-warning">
            ${icon('alertTriangle', 'icon-sm')}
            <span>Ứng viên đã chủ động rút hồ sơ này. Không thể thay đổi trạng thái xử lý.</span>
          </div>
        `
            : `
          <div class="card">
            <div class="card-body">
              <h4 style="margin: 0 0 0.75rem; font-size: 0.95rem;">Cập nhật trạng thái xử lý ATS</h4>
              <div id="ats-form-alert" class="hidden"></div>
              <form id="ats-status-form" novalidate>
                <div class="form-group">
                  <label class="form-label" for="ats-status">Trạng thái mới <span class="required">*</span></label>
                  <select id="ats-status" name="status" class="form-select" required>
                    ${EMPLOYER_TARGET_STATUSES.map(
                      (opt) =>
                        `<option value="${esc(opt.value)}"${opt.value === defaultTarget ? ' selected' : ''}>${esc(opt.label)}</option>`
                    ).join('')}
                  </select>
                  <div class="form-error hidden" data-error-for="status"></div>
                </div>

                <div id="ats-interview-fields" class="form-grid-2 ${defaultTarget === 'INTERVIEW' ? '' : 'hidden'}">
                  <div class="form-group">
                    <label class="form-label" for="ats-interview-time">Thời gian phỏng vấn <span class="required">*</span></label>
                    <input
                      type="datetime-local"
                      id="ats-interview-time"
                      name="interviewTime"
                      class="form-control"
                      value="${esc(toDateTimeLocalValue(app.interviewTime))}"
                    />
                    <div class="form-error hidden" data-error-for="interviewTime"></div>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="ats-interview-location">Địa điểm / Link phỏng vấn <span class="required">*</span></label>
                    <input
                      type="text"
                      id="ats-interview-location"
                      name="interviewLocation"
                      class="form-control"
                      maxlength="255"
                      value="${esc(app.interviewLocation || '')}"
                      placeholder="VD: Phòng họp A2 hoặc link Google Meet"
                    />
                    <div class="form-error hidden" data-error-for="interviewLocation"></div>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ats-feedback">
                    Phản hồi gửi tới ứng viên
                    <span id="ats-feedback-req" class="required ${defaultTarget === 'REJECTED' ? '' : 'hidden'}">*</span>
                  </label>
                  <textarea
                    id="ats-feedback"
                    name="employerFeedback"
                    class="form-control"
                    rows="3"
                    maxlength="2000"
                    placeholder="Nhập nhận xét, hướng dẫn chuẩn bị phỏng vấn hoặc lý do từ chối..."
                  >${esc(app.employerFeedback || '')}</textarea>
                  <div class="form-error hidden" data-error-for="employerFeedback"></div>
                </div>

                <div class="flex items-center justify-end gap-2 mt-3">
                  <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Hủy</button>
                  <button type="submit" class="btn btn-primary btn-sm" data-ats-submit>
                    ${icon('save', 'icon-sm')}
                    <span>Cập nhật &amp; Thông báo ứng viên</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        `
        }

        <div class="card">
          <div class="card-body">
            <h4 style="margin: 0 0 0.75rem; font-size: 0.95rem;">Timeline tiến trình hồ sơ</h4>
            ${renderApplicationTimeline(app.histories)}
          </div>
        </div>
      </div>
    `,
    footer: isWithdrawn
      ? `<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>`
      : '',
    onClose: () => {
      if (unbind) unbind();
    },
  }).open();

  const dialog = modal.dialogEl;
  if (!dialog) return;

  unbind = delegate(dialog, 'click', '[data-ats-action="view-cv"]', () => {
    openCvSnapshotViewer(app.cvSnapshot);
  });

  const form = dialog.querySelector('#ats-status-form');
  const statusSelect = dialog.querySelector('#ats-status');
  const interviewFields = dialog.querySelector('#ats-interview-fields');
  const feedbackReq = dialog.querySelector('#ats-feedback-req');
  const alertEl = dialog.querySelector('#ats-form-alert');
  const submitBtn = dialog.querySelector('[data-ats-submit]');

  const syncConditionalFields = () => {
    const val = statusSelect?.value || '';
    interviewFields?.classList.toggle('hidden', val !== 'INTERVIEW');
    feedbackReq?.classList.toggle('hidden', val !== 'REJECTED');
  };

  statusSelect?.addEventListener('change', () => {
    clearFieldErrors(form);
    syncConditionalFields();
  });

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors(form);
    if (alertEl) {
      alertEl.className = 'hidden';
      alertEl.textContent = '';
    }

    const status = statusSelect?.value || '';
    const interviewTimeRaw = form.querySelector('#ats-interview-time')?.value?.trim() || '';
    const interviewLocation = form.querySelector('#ats-interview-location')?.value?.trim() || '';
    const employerFeedback = form.querySelector('#ats-feedback')?.value?.trim() || '';

    const errors = {};
    if (status === 'INTERVIEW') {
      if (!interviewTimeRaw) errors.interviewTime = 'Vui lòng chọn thời gian phỏng vấn.';
      if (!interviewLocation) errors.interviewLocation = 'Vui lòng nhập địa điểm hoặc link phỏng vấn.';
    }
    if (status === 'REJECTED' && !employerFeedback) {
      errors.employerFeedback = 'Vui lòng nhập lý do/phản hồi khi từ chối ứng viên.';
    }
    if (Object.keys(errors).length > 0) {
      showFieldErrors(form, errors);
      return;
    }

    const payload = {
      status,
      employerFeedback: employerFeedback || null,
      interviewTime: status === 'INTERVIEW' && interviewTimeRaw ? interviewTimeRaw : null,
      interviewLocation: status === 'INTERVIEW' ? interviewLocation : null,
    };

    setButtonLoading(submitBtn, true, 'Đang cập nhật...');
    try {
      const res = await apiClient.patch(`/employer/applications/${app.id}/status`, payload);
      toast.success('Đã cập nhật trạng thái hồ sơ và gửi thông báo cho ứng viên.');
      modal.close();
      if (typeof onUpdated === 'function') onUpdated(res?.data);
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        showFieldErrors(form, err.fieldErrors);
      } else if (alertEl) {
        alertEl.className = 'form-alert form-alert-error mb-3';
        alertEl.textContent = err?.message || 'Không thể cập nhật trạng thái hồ sơ.';
      }
    } finally {
      setButtonLoading(submitBtn, false);
    }
  });
}

export function renderEmployerCandidatesPage({ appRoot, navigate }) {
  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.EMPLOYER,
    pageTitle: 'Hồ sơ Ứng viên (ATS)',
    activePath: '/employer/candidates',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Hồ sơ Ứng viên (ATS)</h1>
          <p class="page-header-subtitle">
            Tiếp nhận, xem CV snapshot, hẹn lịch phỏng vấn và gửi phản hồi trực tiếp cho ứng viên.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-cand-action="refresh">
          ${icon('refreshCw', 'icon-sm')}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="stat-grid mb-5" id="ats-kpi-grid"></div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${icon('search', 'icon-sm')}</span>
              <input
                type="search"
                id="ats-search-input"
                class="form-control"
                placeholder="Tìm theo tên ứng viên, email, tiêu đề CV..."
              />
            </div>
            <select id="ats-job-filter" class="form-select ats-filter-select">
              <option value="">Tất cả tin tuyển dụng</option>
            </select>
            <select id="ats-status-filter" class="form-select ats-filter-select">
              <option value="">Tất cả trạng thái</option>
              ${APPLICATION_STATUS_ORDER.map(
                (st) => `<option value="${esc(st)}">${esc(APPLICATION_STATUS_META[st].label)}</option>`
              ).join('')}
            </select>
          </div>
        </div>
      </div>

      <div id="ats-table-wrap">
        ${renderSkeleton(5)}
      </div>
    `,
  });

  const kpiEl = $('#ats-kpi-grid', mainEl);
  const searchInput = $('#ats-search-input', mainEl);
  const jobSelect = $('#ats-job-filter', mainEl);
  const statusSelect = $('#ats-status-filter', mainEl);
  const tableWrap = $('#ats-table-wrap', mainEl);

  let jobs = [];
  let applications = [];
  let searchKeyword = '';
  let selectedJobId = '';
  let selectedStatus = '';

  const renderKpis = () => {
    if (!kpiEl) return;
    const total = applications.length;
    const pending = applications.filter((a) => a.status === 'SUBMITTED' || a.status === 'REVIEWING').length;
    const interview = applications.filter((a) => a.status === 'INTERVIEW').length;
    const accepted = applications.filter((a) => a.status === 'ACCEPTED').length;

    const cards = [
      { label: 'Tổng hồ sơ', value: total, iconName: 'users' },
      { label: 'Chờ xử lý / Xem xét', value: pending, iconName: 'clock' },
      { label: 'Đã hẹn phỏng vấn', value: interview, iconName: 'calendar' },
      { label: 'Đánh giá phù hợp', value: accepted, iconName: 'checkCircle' },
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
    const kw = searchKeyword.trim().toLowerCase();
    const filtered = applications.filter((a) => {
      if (!kw) return true;
      return (
        (a.seekerName || '').toLowerCase().includes(kw) ||
        (a.seekerEmail || '').toLowerCase().includes(kw) ||
        (a.cvTitle || '').toLowerCase().includes(kw) ||
        (a.jobTitle || '').toLowerCase().includes(kw)
      );
    });

    renderDataTable(tableWrap, {
      columns: [
        {
          key: 'seekerName',
          label: 'Ứng viên',
          render: (row) => `
            <div>
              <div class="font-semibold" style="color: var(--tx);">${esc(row.seekerName || 'Ứng viên')}</div>
              <div class="text-xs text-muted">${esc(row.seekerEmail || '')} ${row.seekerPhone ? `· ${esc(row.seekerPhone)}` : ''}</div>
            </div>
          `,
        },
        {
          key: 'jobTitle',
          label: 'Vị trí ứng tuyển',
          render: (row) => `
            <div>
              <div class="font-medium">${esc(row.jobTitle)}</div>
              <div class="text-xs text-muted">CV: ${esc(row.cvTitle || 'CV ứng tuyển')}</div>
            </div>
          `,
        },
        {
          key: 'createdAt',
          label: 'Ngày nộp',
          render: (row) => `<span class="text-sm text-muted">${esc(formatDateTimeVn(row.createdAt))}</span>`,
        },
        {
          key: 'status',
          label: 'Trạng thái',
          render: (row) => `
            <div class="flex-col gap-1">
              ${renderApplicationStatusBadge(row.status)}
              ${
                row.status === 'INTERVIEW' && row.interviewTime
                  ? `<span class="text-xs text-muted">${esc(formatDateTimeVn(row.interviewTime))}</span>`
                  : ''
              }
            </div>
          `,
        },
        {
          key: 'actions',
          label: 'Thao tác',
          align: 'right',
          render: (row) => `
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-soft btn-sm"
                data-cand-action="view-cv"
                data-id="${esc(row.id)}"
              >
                ${icon(row.cvType === 'UPLOAD' ? 'download' : 'eye', 'icon-sm')}
                <span>Xem CV</span>
              </button>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-cand-action="process"
                data-id="${esc(row.id)}"
              >
                ${icon('edit', 'icon-sm')}
                <span>Xử lý</span>
              </button>
            </div>
          `,
        },
      ],
      rows: filtered,
      emptyTitle: 'Chưa có hồ sơ ứng tuyển nào',
      emptyDescription:
        selectedJobId || selectedStatus || kw
          ? 'Không tìm thấy hồ sơ nào khớp bộ lọc hiện tại.'
          : 'Khi ứng viên nộp hồ sơ vào các tin tuyển dụng của bạn, danh sách sẽ hiển thị tại đây.',
    });
  };

  const loadApplications = async () => {
    if (tableWrap) tableWrap.innerHTML = renderSkeleton(5);
    try {
      const params = new URLSearchParams();
      if (selectedJobId) params.set('jobId', selectedJobId);
      if (selectedStatus) params.set('status', selectedStatus);
      const query = params.toString() ? `?${params.toString()}` : '';
      const res = await apiClient.get(`/employer/applications${query}`);
      applications = Array.isArray(res?.data) ? res.data : [];
      renderKpis();
      renderTable();
    } catch (err) {
      if (tableWrap) {
        tableWrap.innerHTML = renderErrorState({
          title: 'Không thể tải danh sách hồ sơ ứng viên',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-cand-action="refresh"',
        });
      }
    }
  };

  const loadJobsForFilter = async () => {
    try {
      const res = await apiClient.get('/employer/jobs');
      jobs = Array.isArray(res?.data) ? res.data : [];
      if (jobSelect) {
        jobSelect.innerHTML = [
          '<option value="">Tất cả tin tuyển dụng</option>',
          ...jobs.map((j) => `<option value="${esc(j.id)}">${esc(j.title)} (${esc(j.applicationCount ?? 0)})</option>`),
        ].join('');
      }
    } catch {
      // Non-blocking: filter dropdown stays at default "Tất cả tin tuyển dụng"
    }
  };

  const onSearchInput = () => {
    searchKeyword = searchInput?.value || '';
    renderTable();
  };

  const onJobChange = () => {
    selectedJobId = jobSelect?.value || '';
    loadApplications();
  };

  const onStatusChange = () => {
    selectedStatus = statusSelect?.value || '';
    loadApplications();
  };

  searchInput?.addEventListener('input', onSearchInput);
  jobSelect?.addEventListener('change', onJobChange);
  statusSelect?.addEventListener('change', onStatusChange);

  const unbind = delegate(mainEl, 'click', '[data-cand-action]', (_, btn) => {
    const action = btn.getAttribute('data-cand-action');
    if (action === 'refresh') {
      loadApplications();
      return;
    }

    const id = btn.getAttribute('data-id');
    const found = applications.find((a) => String(a.id) === String(id));
    if (!found) return;

    if (action === 'view-cv') {
      openCvSnapshotViewer(found.cvSnapshot);
      return;
    }

    if (action === 'process') {
      openProcessCandidateModal(found, {
        onUpdated: () => loadApplications(),
      });
    }
  });

  loadJobsForFilter();
  loadApplications();

  return () => {
    searchInput?.removeEventListener('input', onSearchInput);
    jobSelect?.removeEventListener('change', onJobChange);
    statusSelect?.removeEventListener('change', onStatusChange);
    unbind();
    cleanup();
  };
}
