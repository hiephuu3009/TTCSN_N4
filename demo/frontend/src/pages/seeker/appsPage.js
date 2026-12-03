import { apiClient } from '../../core/apiClient.js';
import {
  $,
  delegate,
  esc,
  renderEmptyState,
  renderErrorState,
  renderSkeleton,
  setButtonLoading,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { AppModal, confirmDialog } from '../../components/modal.js';
import { toast } from '../../components/toast.js';
import {
  APPLICATION_STATUS_META,
  APPLICATION_STATUS_ORDER,
  formatDateTimeVn,
  openCvSnapshotViewer,
  renderApplicationStatusBadge,
  renderApplicationTimeline,
  renderInterviewBox,
} from '../../components/applicationHelpers.js';
import { renderPortalLayout } from '../../layouts/portalLayout.js';
import {
  openChangePasswordModal,
  openLoginModal,
  openRegisterModal,
  performLogout,
  redirectAfterAuth,
} from '../auth/authModals.js';
import { formatSalary, renderCompanyLogo } from '../public/jobFormatters.js';

function openSeekerApplicationDetailModal(applicationId, { onWithdrawn } = {}) {
  let detail = null;
  let unbind = null;

  const modal = new AppModal({
    title: 'Chi tiết hồ sơ ứng tuyển',
    size: 'lg',
    content: `<div data-app-detail-body>${renderSkeleton(4)}</div>`,
    footer: `<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>`,
    onClose: () => {
      if (unbind) unbind();
    },
  }).open();

  const bodyEl = modal.dialogEl?.querySelector('[data-app-detail-body]');

  const renderDetail = () => {
    if (!bodyEl || !detail) return;
    const snap = detail.cvSnapshot || {};
    const canWithdraw = detail.status === 'SUBMITTED';
    const jobClosedOrDeleted = detail.jobDeleted || detail.jobStatus === 'CLOSED' || detail.jobStatus === 'HIDDEN';

    bodyEl.innerHTML = `
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div class="flex items-start gap-3">
                ${renderCompanyLogo({ logoUrl: detail.companyLogoUrl, companyName: detail.companyName })}
                <div>
                  <h3 style="margin: 0; font-size: 1.05rem;">${esc(detail.jobTitle)}</h3>
                  <div class="text-sm text-muted mt-1">${esc(detail.companyName || 'Doanh nghiệp')}</div>
                  <div class="flex items-center gap-2 flex-wrap mt-2">
                    ${renderApplicationStatusBadge(detail.status)}
                    ${
                      detail.location
                        ? `<span class="job-meta-pill">${icon('mapPin', 'icon-sm')}<span>${esc(detail.location)}</span></span>`
                        : ''
                    }
                    ${
                      detail.salaryMin || detail.salaryMax
                        ? `<span class="job-meta-pill">${esc(formatSalary(detail.salaryMin, detail.salaryMax))}</span>`
                        : ''
                    }
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-detail-action="view-cv">
                  ${icon(snap.cvType === 'UPLOAD' ? 'download' : 'eye', 'icon-sm')}
                  <span>${snap.cvType === 'UPLOAD' ? 'Tải tệp CV đã nộp' : 'Xem CV snapshot'}</span>
                </button>
                ${
                  canWithdraw
                    ? `<button type="button" class="btn btn-danger btn-sm" data-detail-action="withdraw">
                        ${icon('rotateCcw', 'icon-sm')}
                        <span>Rút hồ sơ</span>
                      </button>`
                    : ''
                }
              </div>
            </div>

            ${
              jobClosedOrDeleted
                ? `
              <div class="form-alert form-alert-info mt-3">
                ${icon('info', 'icon-sm')}
                <span>
                  Tin tuyển dụng gốc hiện đã <strong>${detail.jobDeleted ? 'được gỡ bỏ' : 'đóng tuyển'}</strong>.
                  Hồ sơ ứng tuyển và bản chụp CV của bạn vẫn được lưu giữ nguyên vẹn để tra cứu.
                </span>
              </div>
            `
                : ''
            }
          </div>
        </div>

        ${renderInterviewBox(detail.interviewTime, detail.interviewLocation)}

        ${
          detail.employerFeedback
            ? `
          <div class="feedback-box ${detail.status === 'REJECTED' ? 'is-rejected' : ''}">
            <div class="feedback-box-title">
              ${icon(detail.status === 'REJECTED' ? 'alertCircle' : 'info', 'icon-sm')}
              <span>Phản hồi từ Nhà tuyển dụng</span>
            </div>
            <p class="feedback-box-text">${esc(detail.employerFeedback)}</p>
          </div>
        `
            : ''
        }

        ${
          detail.coverLetter
            ? `
          <div class="card">
            <div class="card-body">
              <div class="text-xs font-semibold text-muted mb-2">Thư giới thiệu đã gửi</div>
              <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${esc(detail.coverLetter)}</p>
            </div>
          </div>
        `
            : ''
        }

        <div class="card">
          <div class="card-body">
            <div class="flex items-center justify-between mb-3">
              <h4 style="margin: 0; font-size: 0.95rem;">Timeline tiến trình hồ sơ</h4>
              <span class="text-xs text-muted">Nộp lúc: ${esc(formatDateTimeVn(detail.createdAt))}</span>
            </div>
            ${renderApplicationTimeline(detail.histories)}
          </div>
        </div>
      </div>
    `;
  };

  const loadDetail = async () => {
    if (bodyEl) bodyEl.innerHTML = renderSkeleton(4);
    try {
      const res = await apiClient.get(`/seeker/applications/${applicationId}`);
      detail = res?.data;
      renderDetail();
    } catch (err) {
      if (bodyEl) {
        bodyEl.innerHTML = renderErrorState({
          title: 'Không thể tải chi tiết hồ sơ ứng tuyển',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-detail-action="retry"',
        });
      }
    }
  };

  if (modal.dialogEl) {
    unbind = delegate(modal.dialogEl, 'click', '[data-detail-action]', async (_, btn) => {
      const action = btn.getAttribute('data-detail-action');
      if (action === 'retry') {
        loadDetail();
        return;
      }
      if (action === 'view-cv') {
        openCvSnapshotViewer(detail?.cvSnapshot);
        return;
      }
      if (action === 'withdraw') {
        const confirmed = await confirmDialog({
          title: 'Xác nhận rút hồ sơ ứng tuyển',
          message: `Bạn có chắc muốn rút hồ sơ khỏi vị trí "${detail?.jobTitle || ''}"? Sau khi rút, bạn có thể nộp lại nếu tin còn hạn.`,
          confirmText: 'Rút hồ sơ',
          danger: true,
        });
        if (!confirmed) return;

        const buttonEl = btn instanceof HTMLButtonElement ? btn : null;
        setButtonLoading(buttonEl, true, 'Đang rút...');
        try {
          const res = await apiClient.patch(`/seeker/applications/${applicationId}/withdraw`);
          detail = res?.data;
          toast.success('Đã rút hồ sơ ứng tuyển thành công.');
          renderDetail();
          if (typeof onWithdrawn === 'function') onWithdrawn(detail);
        } catch (err) {
          toast.error(err?.message || 'Không thể rút hồ sơ ứng tuyển.');
        } finally {
          setButtonLoading(buttonEl, false);
        }
      }
    });
  }

  loadDetail();
}

export function renderSeekerAppsPage({ appRoot, navigate }) {
  const onAuthSuccess = (authedUser) => redirectAfterAuth(authedUser, navigate);

  const { mainEl, cleanup } = renderPortalLayout(appRoot, {
    activePath: '/seeker/applications',
    onNavigate: (p) => navigate(p),
    onOpenLogin: () => openLoginModal({ onSuccess: onAuthSuccess }),
    onOpenRegister: () => openRegisterModal({ onSuccess: onAuthSuccess }),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Hồ sơ đã ứng tuyển</h1>
          <p class="page-header-subtitle">
            Theo dõi trạng thái xử lý hồ sơ, lịch phỏng vấn, phản hồi từ Nhà tuyển dụng và Timeline tiến trình.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-apps-nav="/">
          ${icon('search', 'icon-sm')}
          <span>Tìm thêm việc làm</span>
        </button>
      </section>

      <div class="status-pill-bar mb-5" data-apps-pills></div>

      <div id="seeker-apps-list">
        ${renderSkeleton(4)}
      </div>
    `,
  });

  const pillsEl = mainEl?.querySelector('[data-apps-pills]');
  const listEl = $('#seeker-apps-list', mainEl);

  let allItems = [];
  let activeStatus = 'ALL';

  const renderPills = () => {
    if (!pillsEl) return;
    const counts = { ALL: allItems.length };
    APPLICATION_STATUS_ORDER.forEach((st) => {
      counts[st] = allItems.filter((i) => i.status === st).length;
    });

    const pillDefs = [
      { key: 'ALL', label: 'Tất cả' },
      ...APPLICATION_STATUS_ORDER.map((st) => ({
        key: st,
        label: APPLICATION_STATUS_META[st].label,
      })),
    ];

    pillsEl.innerHTML = pillDefs
      .map(
        (p) => `
        <button
          type="button"
          class="status-pill ${activeStatus === p.key ? 'is-active' : ''}"
          data-status-pill="${esc(p.key)}"
        >
          <span>${esc(p.label)}</span>
          <span class="status-pill-count">${esc(counts[p.key] ?? 0)}</span>
        </button>
      `
      )
      .join('');
  };

  const renderList = () => {
    if (!listEl) return;
    const filtered =
      activeStatus === 'ALL' ? allItems : allItems.filter((item) => item.status === activeStatus);

    if (filtered.length === 0) {
      listEl.innerHTML = renderEmptyState({
        iconName: 'send',
        title: activeStatus === 'ALL' ? 'Bạn chưa ứng tuyển công việc nào' : 'Không có hồ sơ ở trạng thái này',
        description:
          activeStatus === 'ALL'
            ? 'Khám phá hàng trăm cơ hội việc làm phù hợp và nộp CV ngay hôm nay.'
            : 'Hãy chọn trạng thái khác để xem các hồ sơ ứng tuyển của bạn.',
        ctaHtml:
          activeStatus === 'ALL'
            ? `<button type="button" class="btn btn-primary btn-sm" data-apps-nav="/">Khám phá việc làm</button>`
            : `<button type="button" class="btn btn-secondary btn-sm" data-status-pill="ALL">Xem tất cả hồ sơ</button>`,
      });
      return;
    }

    listEl.innerHTML = `
      <div class="flex-col gap-3">
        ${filtered
          .map((item) => {
            const canWithdraw = item.status === 'SUBMITTED';
            const jobArchived = item.jobDeleted || item.jobStatus === 'CLOSED' || item.jobStatus === 'HIDDEN';
            return `
              <article class="card app-card" data-app-id="${esc(item.id)}">
                <div class="card-body">
                  <div class="app-card-row">
                    <div class="app-card-main">
                      ${renderCompanyLogo({ logoUrl: item.companyLogoUrl, companyName: item.companyName })}
                      <div class="app-card-info">
                        <div class="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            class="job-card-title-btn"
                            data-app-action="detail"
                            data-id="${esc(item.id)}"
                          >
                            ${esc(item.jobTitle)}
                          </button>
                          ${renderApplicationStatusBadge(item.status)}
                          ${
                            jobArchived
                              ? `<span class="badge badge-slate">Tin đã ${item.jobDeleted ? 'xóa' : 'đóng'}</span>`
                              : ''
                          }
                        </div>
                        <div class="text-sm text-muted mt-1">${esc(item.companyName || 'Doanh nghiệp')}</div>
                        <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                          ${
                            item.location
                              ? `<span class="inline-flex items-center gap-1">${icon('mapPin', 'icon-sm')}<span>${esc(item.location)}</span></span>`
                              : ''
                          }
                          ${
                            item.salaryMin || item.salaryMax
                              ? `<span class="inline-flex items-center gap-1">${icon('dollarSign', 'icon-sm')}<span>${esc(formatSalary(item.salaryMin, item.salaryMax))}</span></span>`
                              : ''
                          }
                          <span class="inline-flex items-center gap-1">
                            ${icon('fileText', 'icon-sm')}
                            <span>CV: ${esc(item.cvTitle || 'CV ứng tuyển')}</span>
                          </span>
                          <span class="inline-flex items-center gap-1">
                            ${icon('clock', 'icon-sm')}
                            <span>Nộp lúc: ${esc(formatDateTimeVn(item.createdAt))}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div class="app-card-actions">
                      <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-app-action="detail"
                        data-id="${esc(item.id)}"
                      >
                        ${icon('eye', 'icon-sm')}
                        <span>Chi tiết &amp; Timeline</span>
                      </button>
                      ${
                        canWithdraw
                          ? `<button
                              type="button"
                              class="btn btn-secondary btn-sm"
                              data-app-action="withdraw"
                              data-id="${esc(item.id)}"
                            >
                              ${icon('rotateCcw', 'icon-sm')}
                              <span>Rút hồ sơ</span>
                            </button>`
                          : ''
                      }
                    </div>
                  </div>

                  ${
                    item.interviewTime || item.interviewLocation
                      ? `<div class="mt-3">${renderInterviewBox(item.interviewTime, item.interviewLocation)}</div>`
                      : ''
                  }

                  ${
                    item.employerFeedback
                      ? `
                    <div class="feedback-box mt-3 ${item.status === 'REJECTED' ? 'is-rejected' : ''}">
                      <div class="feedback-box-title">
                        ${icon('info', 'icon-sm')}
                        <span>Phản hồi từ Nhà tuyển dụng</span>
                      </div>
                      <p class="feedback-box-text">${esc(item.employerFeedback)}</p>
                    </div>
                  `
                      : ''
                  }
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  };

  const loadApplications = async () => {
    if (listEl) listEl.innerHTML = renderSkeleton(4);
    try {
      const res = await apiClient.get('/seeker/applications');
      allItems = Array.isArray(res?.data) ? res.data : [];
      renderPills();
      renderList();
    } catch (err) {
      if (listEl) {
        listEl.innerHTML = renderErrorState({
          title: 'Không thể tải danh sách hồ sơ đã ứng tuyển',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-app-action="retry"',
        });
      }
    }
  };

  const unbind = delegate(
    mainEl,
    'click',
    '[data-status-pill], [data-app-action], [data-apps-nav]',
    async (_, target) => {
      const navPath = target.getAttribute('data-apps-nav');
      if (navPath) {
        navigate(navPath);
        return;
      }

      const pill = target.getAttribute('data-status-pill');
      if (pill) {
        activeStatus = pill;
        renderPills();
        renderList();
        return;
      }

      const action = target.getAttribute('data-app-action');
      if (action === 'retry') {
        loadApplications();
        return;
      }

      const id = target.getAttribute('data-id');
      if (!id) return;

      if (action === 'detail') {
        openSeekerApplicationDetailModal(id, {
          onWithdrawn: () => loadApplications(),
        });
        return;
      }

      if (action === 'withdraw') {
        const found = allItems.find((i) => String(i.id) === String(id));
        const confirmed = await confirmDialog({
          title: 'Xác nhận rút hồ sơ ứng tuyển',
          message: `Bạn có chắc muốn rút hồ sơ khỏi vị trí "${found?.jobTitle || ''}"?`,
          confirmText: 'Rút hồ sơ',
          danger: true,
        });
        if (!confirmed) return;

        const btn = target instanceof HTMLButtonElement ? target : null;
        setButtonLoading(btn, true, 'Đang rút...');
        try {
          await apiClient.patch(`/seeker/applications/${id}/withdraw`);
          toast.success('Đã rút hồ sơ ứng tuyển thành công.');
          await loadApplications();
        } catch (err) {
          toast.error(err?.message || 'Không thể rút hồ sơ.');
        } finally {
          setButtonLoading(btn, false);
        }
      }
    }
  );

  loadApplications();

  return () => {
    unbind();
    cleanup();
  };
}
