import { apiClient } from '../../core/apiClient.js';
import { getAuthState, ROLES } from '../../core/authStore.js';
import {
  delegate,
  esc,
  renderErrorState,
  renderSkeleton,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { AppModal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';
import { openLoginModal } from '../auth/authModals.js';
import { openApplyJobModal } from '../seeker/applyJobModal.js';
import {
  copyToClipboard,
  formatDate,
  formatMultilineHtml,
  formatSalary,
  renderCompanyLogo,
  safeHttpUrl,
} from './jobFormatters.js';

const STATUS_LABELS = {
  APPROVED: { label: 'Đang tuyển', cls: 'badge-green' },
  PENDING: { label: 'Chờ duyệt', cls: 'badge-amber' },
  DRAFT: { label: 'Bản nháp', cls: 'badge-slate' },
  REJECTED: { label: 'Bị từ chối', cls: 'badge-red' },
  HIDDEN: { label: 'Đang ẩn', cls: 'badge-slate' },
  CLOSED: { label: 'Đã đóng', cls: 'badge-slate' },
};

/**
 * Open Job Detail modal showing full job description, requirements, benefits,
 * deadline (with "Đã hết hạn" badge if expired), company summary, Save/Unsave toggle,
 * Apply action, and Share link button.
 *
 * @param {number | string} jobId
 * @param {{
 *   onOpenCompany?: (companyId: number) => void,
 *   onLoaded?: (job: any) => void,
 *   onSavedChange?: (jobId: number, saved: boolean) => void,
 *   onApplied?: (jobId: number) => void,
 *   onNavigate?: (path: string) => void
 * }} [options]
 */
export function openJobDetailModal(
  jobId,
  { onOpenCompany, onLoaded, onSavedChange, onApplied, onNavigate, autoApply = false } = {}
) {
  let isDisposed = false;
  let currentJob = null;
  let isSaving = false;
  let unbind = null;
  let pendingAutoApply = Boolean(autoApply);

  const modal = new AppModal({
    title: 'Chi tiết Tin tuyển dụng',
    size: 'lg',
    content: `<div data-job-detail-body>${renderSkeleton({ variant: 'lines', count: 7 })}</div>`,
    footer: `
      <div class="job-detail-footer-actions" data-job-detail-footer>
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${icon('share2', 'icon-sm')}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      </div>
    `,
    onClose: () => {
      isDisposed = true;
      if (unbind) unbind();
    },
  }).open();

  const bodyEl = modal.dialogEl?.querySelector('[data-job-detail-body]');
  const titleEl = modal.dialogEl?.querySelector('.modal-title');
  const footerEl = modal.dialogEl?.querySelector('[data-job-detail-footer]');

  const renderFooter = () => {
    if (!footerEl) return;
    const { role } = getAuthState();
    const canSeeSeekerActions = role === ROLES.SEEKER || role === ROLES.GUEST;

    if (!currentJob || !canSeeSeekerActions) {
      footerEl.innerHTML = `
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${icon('share2', 'icon-sm')}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      `;
      return;
    }

    const isSaved = Boolean(currentJob.saved);
    const isExpired = Boolean(currentJob.expired);
    const isFilled = Boolean(currentJob.filled);
    const isApproved = currentJob.status === 'APPROVED';
    const isApplied = Boolean(currentJob.alreadyApplied);
    const applyDisabled = isExpired || isFilled || !isApproved || isApplied;

    let applyLabel = 'Ứng tuyển ngay';
    let applyIcon = 'send';
    if (isApplied) {
      applyLabel = 'Đã ứng tuyển';
      applyIcon = 'checkCircle';
    } else if (isFilled) {
      applyLabel = 'Đã tuyển đủ';
      applyIcon = 'lock';
    } else if (isExpired) {
      applyLabel = 'Đã hết hạn';
      applyIcon = 'clock';
    } else if (!isApproved) {
      applyLabel = 'Ngừng tuyển';
      applyIcon = 'lock';
    }

    footerEl.innerHTML = `
      <button type="button" class="btn btn-soft" data-job-action="share">
        ${icon('share2', 'icon-sm')}
        <span>Chia sẻ</span>
      </button>
      <button
        type="button"
        class="btn ${isSaved ? 'btn-saved-active' : 'btn-secondary'}"
        data-job-action="toggle-save"
        ${isSaving ? 'disabled' : ''}
      >
        ${icon('bookmark', 'icon-sm')}
        <span>${isSaved ? 'Đã lưu' : 'Lưu việc làm'}</span>
      </button>
      <button
        type="button"
        class="btn ${applyDisabled ? 'btn-secondary' : 'btn-primary'}"
        data-job-action="apply"
        ${applyDisabled ? 'disabled' : ''}
      >
        ${icon(applyIcon, 'icon-sm')}
        <span>${esc(applyLabel)}</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `;
  };

  const renderDetail = (job) => {
    if (!bodyEl) return;
    currentJob = job;
    if (titleEl) {
      titleEl.textContent = job.title || 'Chi tiết Tin tuyển dụng';
    }

    const company = job.company;
    const websiteUrl = safeHttpUrl(company?.website);
    const statusInfo = STATUS_LABELS[job.status] || { label: job.status, cls: 'badge-slate' };

    bodyEl.innerHTML = `
      <div class="detail-header-row">
        ${renderCompanyLogo({
          logoUrl: company?.logoUrl,
          companyName: company?.companyName,
          large: true,
        })}
        <div style="flex: 1; min-width: 0;">
          <h3 style="line-height: 1.3;">${esc(job.title)}</h3>
          ${
            company
              ? `
                <button
                  type="button"
                  class="job-card-company-btn mt-2"
                  style="font-size: 0.875rem;"
                  data-job-action="open-company"
                  data-company-id="${esc(company.id)}"
                >
                  <span>${esc(company.companyName)}</span>
                  ${
                    company.verified
                      ? `<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${icon('checkCircle', 'icon-sm')}</span>`
                      : ''
                  }
                </button>
              `
              : ''
          }
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${
              job.expired
                ? `<span class="badge badge-red">
                    ${icon('clock', 'icon-sm')}
                    <span>Đã hết hạn</span>
                  </span>`
                : job.filled
                  ? `<span class="badge badge-amber">
                      ${icon('lock', 'icon-sm')}
                      <span>Đã tuyển đủ (${esc(job.hiredCount)}/${esc(job.quantity)})</span>
                    </span>`
                  : `<span class="badge ${esc(statusInfo.cls)}">
                      ${icon('checkCircle', 'icon-sm')}
                      <span>${esc(statusInfo.label)}</span>
                    </span>`
            }
            ${
              job.industryName
                ? `<span class="badge badge-blue">${esc(job.industryName)}</span>`
                : ''
            }
            <span class="badge badge-slate">
              ${icon('calendar', 'icon-sm')}
              <span>Hạn nộp: ${esc(formatDate(job.deadline))}</span>
            </span>
            <span class="badge badge-slate">
              ${icon('eye', 'icon-sm')}
              <span>${esc(job.viewCount)} lượt xem</span>
            </span>
          </div>
        </div>
      </div>

      ${
        job.expired
          ? `
            <div class="form-alert form-alert-warning mb-4">
              ${icon('alertTriangle', 'icon-sm')}
              <span>Tin tuyển dụng này đã quá hạn nộp hồ sơ (${esc(formatDate(job.deadline))}).</span>
            </div>
          `
          : job.filled
            ? `
              <div class="form-alert form-alert-warning mb-4">
                ${icon('lock', 'icon-sm')}
                <span>Tin tuyển dụng này đã tuyển đủ số lượng (${esc(job.hiredCount)}/${esc(job.quantity)}) và đã khóa nhận hồ sơ mới.</span>
              </div>
            `
            : ''
      }

      <div class="detail-meta-grid">
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${icon('dollarSign', 'icon-sm')}<span>Mức lương</span></div>
          <div class="detail-meta-value" style="color: var(--pr);">
            ${esc(formatSalary(job.salaryMin, job.salaryMax))}
          </div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${icon('mapPin', 'icon-sm')}<span>Địa điểm</span></div>
          <div class="detail-meta-value">${esc(job.location)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${icon('briefcase', 'icon-sm')}<span>Hình thức</span></div>
          <div class="detail-meta-value">${esc(job.workType)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${icon('award', 'icon-sm')}<span>Cấp bậc</span></div>
          <div class="detail-meta-value">${esc(job.level)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${icon('clock', 'icon-sm')}<span>Kinh nghiệm</span></div>
          <div class="detail-meta-value">${esc(job.experienceReq || 'Không yêu cầu')}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${icon('users', 'icon-sm')}<span>Số lượng tuyển</span></div>
          <div class="detail-meta-value">
            ${
              job.filled
                ? `Đã tuyển đủ (${esc(job.hiredCount)}/${esc(job.quantity)})`
                : job.hiredCount > 0
                  ? `Còn ${esc(job.remainingQuantity)}/${esc(job.quantity)} vị trí`
                  : `${esc(job.quantity)} ứng viên`
            }
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Mô tả công việc</h4>
        <div class="detail-richtext">${formatMultilineHtml(job.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Yêu cầu ứng viên</h4>
        <div class="detail-richtext">${formatMultilineHtml(job.requirements)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Quyền lợi được hưởng</h4>
        <div class="detail-richtext">${formatMultilineHtml(job.benefits)}</div>
      </div>

      ${
        company
          ? `
            <div class="detail-section">
              <h4 class="detail-section-title">Thông tin doanh nghiệp</h4>
              <div class="company-mini-card">
                <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
                  ${renderCompanyLogo({
                    logoUrl: company.logoUrl,
                    companyName: company.companyName,
                  })}
                  <div style="min-width: 0;">
                    <div class="font-semibold flex items-center gap-1" style="color: var(--tx);">
                      <span class="truncate">${esc(company.companyName)}</span>
                      ${
                        company.verified
                          ? `<span class="verified-inline-icon" title="Đã xác minh">${icon('checkCircle', 'icon-sm')}</span>`
                          : ''
                      }
                    </div>
                    <div class="text-xs text-muted mt-1">
                      ${esc(
                        [company.companySize, company.address].filter(Boolean).join(' · ') ||
                          'Thông tin doanh nghiệp trên JobWeb'
                      )}
                    </div>
                    ${
                      websiteUrl
                        ? `<a href="${esc(websiteUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs flex items-center gap-1 mt-1">
                            <span>${esc(websiteUrl)}</span>
                            ${icon('externalLink', 'icon-sm')}
                          </a>`
                        : ''
                    }
                  </div>
                </div>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-job-action="open-company"
                  data-company-id="${esc(company.id)}"
                >
                  ${icon('building', 'icon-sm')}
                  <span>Xem hồ sơ công ty</span>
                </button>
              </div>
            </div>
          `
          : ''
      }
    `;
    renderFooter();
  };

  const toggleSave = async () => {
    if (!currentJob || isSaving) return;
    const { role } = getAuthState();
    if (role === ROLES.GUEST) {
      toast.info('Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm.');
      openLoginModal({
        onSuccess: () => {
          if (!isDisposed) loadDetail();
        },
      });
      return;
    }
    if (role !== ROLES.SEEKER) {
      toast.warning('Chỉ tài khoản Ứng viên mới có thể lưu việc làm.');
      return;
    }

    isSaving = true;
    renderFooter();
    try {
      if (currentJob.saved) {
        await apiClient.delete(`/seeker/saved-jobs/${encodeURIComponent(currentJob.id)}`);
        if (isDisposed) return;
        currentJob = { ...currentJob, saved: false };
        toast.success('Đã bỏ lưu việc làm.');
      } else {
        await apiClient.post(`/seeker/saved-jobs/${encodeURIComponent(currentJob.id)}`);
        if (isDisposed) return;
        currentJob = { ...currentJob, saved: true };
        toast.success('Đã lưu việc làm vào danh sách của bạn.');
      }
      if (typeof onSavedChange === 'function') {
        onSavedChange(currentJob.id, currentJob.saved);
      }
    } catch (err) {
      if (!isDisposed) {
        toast.error(err?.message || 'Không thể cập nhật trạng thái lưu việc làm.');
      }
    } finally {
      isSaving = false;
      if (!isDisposed) renderFooter();
    }
  };

  const openApply = () => {
    if (!currentJob || currentJob.expired || currentJob.filled || currentJob.status !== 'APPROVED' || currentJob.alreadyApplied) {
      return;
    }
    const { role } = getAuthState();
    if (role === ROLES.GUEST) {
      toast.info('Vui lòng đăng nhập bằng tài khoản Ứng viên để nộp hồ sơ ứng tuyển.');
      openLoginModal({
        onSuccess: () => {
          if (!isDisposed) loadDetail();
        },
      });
      return;
    }
    if (role !== ROLES.SEEKER) {
      toast.warning('Chỉ tài khoản Ứng viên mới có thể ứng tuyển.');
      return;
    }

    openApplyJobModal(currentJob, {
      onSuccess: () => {
        if (isDisposed || !currentJob) return;
        currentJob = { ...currentJob, alreadyApplied: true };
        renderFooter();
        if (typeof onApplied === 'function') {
          onApplied(currentJob.id);
        }
      },
      onGoToCvs: (targetJobId) => {
        modal.close();
        const returnId = targetJobId || currentJob?.id || jobId;
        if (typeof onNavigate === 'function') {
          onNavigate(`/seeker/cvs?action=create&returnApplyJobId=${encodeURIComponent(returnId)}`);
        }
      },
    });
  };

  const loadDetail = async () => {
    if (!bodyEl) return;
    bodyEl.innerHTML = renderSkeleton({ variant: 'lines', count: 7 });
    try {
      const { data } = await apiClient.get(`/jobs/${encodeURIComponent(jobId)}`);
      if (isDisposed) return;
      renderDetail(data);
      if (typeof onLoaded === 'function') {
        onLoaded(data);
      }
      if (pendingAutoApply) {
        pendingAutoApply = false;
        openApply();
      }
    } catch (err) {
      if (isDisposed) return;
      bodyEl.innerHTML = renderErrorState({
        title: 'Không thể tải chi tiết việc làm',
        message: err?.message || 'Tin tuyển dụng không tồn tại hoặc đã ngừng hiển thị.',
        retryAction: 'retry-job-detail',
      });
    }
  };

  if (modal.dialogEl) {
    unbind = delegate(modal.dialogEl, 'click', '[data-job-action], [data-action]', async (_, target) => {
      const retryAction = target.getAttribute('data-action');
      if (retryAction === 'retry-job-detail') {
        loadDetail();
        return;
      }

      const action = target.getAttribute('data-job-action');
      if (action === 'share') {
        const shareId = currentJob?.id || jobId;
        const shareUrl = `${window.location.origin}${window.location.pathname}#/?job=${encodeURIComponent(shareId)}`;
        const copied = await copyToClipboard(shareUrl);
        if (copied) {
          toast.success('Đã sao chép đường dẫn tin tuyển dụng vào clipboard!');
        } else {
          toast.info(`Đường dẫn chia sẻ: ${shareUrl}`);
        }
        return;
      }

      if (action === 'toggle-save') {
        await toggleSave();
        return;
      }

      if (action === 'apply') {
        openApply();
        return;
      }

      if (action === 'open-company') {
        const compId = Number(target.getAttribute('data-company-id') || currentJob?.company?.id);
        if (Number.isFinite(compId)) {
          modal.close();
          if (typeof onOpenCompany === 'function') {
            onOpenCompany(compId);
          }
        }
      }
    });
  }

  loadDetail();
  return modal;
}
