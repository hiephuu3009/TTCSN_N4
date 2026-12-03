import { apiClient } from '../../core/apiClient.js';
import {
  delegate,
  esc,
  renderEmptyState,
  renderErrorState,
  renderSkeleton,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { AppModal } from '../../components/modal.js';
import {
  formatDate,
  formatMultilineHtml,
  formatSalary,
  renderCompanyLogo,
  safeHttpUrl,
} from './jobFormatters.js';

/**
 * Open public company profile modal with its currently open jobs.
 * @param {number | string} companyId
 * @param {{ onOpenJob?: (jobId: number) => void }} [options]
 */
export function openCompanyModal(companyId, { onOpenJob } = {}) {
  let isDisposed = false;
  let unbind = null;

  const modal = new AppModal({
    title: 'Hồ sơ Doanh nghiệp',
    size: 'lg',
    content: `<div data-company-modal-body>${renderSkeleton({ variant: 'lines', count: 6 })}</div>`,
    footer: `<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>`,
    onClose: () => {
      isDisposed = true;
      if (unbind) unbind();
    },
  }).open();

  const bodyEl = modal.dialogEl?.querySelector('[data-company-modal-body]');
  const titleEl = modal.dialogEl?.querySelector('.modal-title');

  const renderCompany = (company) => {
    if (!bodyEl) return;
    if (titleEl) {
      titleEl.textContent = company.companyName || 'Hồ sơ Doanh nghiệp';
    }

    const websiteUrl = safeHttpUrl(company.website);
    const openJobs = Array.isArray(company.openJobs) ? company.openJobs : [];

    bodyEl.innerHTML = `
      <div class="detail-header-row">
        ${renderCompanyLogo({
          logoUrl: company.logoUrl,
          companyName: company.companyName,
          large: true,
        })}
        <div style="flex: 1; min-width: 0;">
          <div class="flex items-center gap-2 flex-wrap">
            <h3>${esc(company.companyName)}</h3>
            ${
              company.verified
                ? `<span class="badge badge-green">
                    ${icon('checkCircle', 'icon-sm')}
                    <span>Đã xác minh</span>
                  </span>`
                : `<span class="badge badge-slate">Chưa xác minh</span>`
            }
          </div>
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${
              company.industryName
                ? `<span class="badge badge-blue">${esc(company.industryName)}</span>`
                : ''
            }
            ${
              company.companySize
                ? `<span class="badge badge-slate">
                    ${icon('users', 'icon-sm')}
                    <span>${esc(company.companySize)}</span>
                  </span>`
                : ''
            }
            <span class="badge badge-slate">
              ${icon('briefcase', 'icon-sm')}
              <span>${esc(company.openJobCount)} vị trí đang tuyển</span>
            </span>
          </div>
        </div>
      </div>

      <div class="company-info-list">
        <div class="company-info-item">
          ${icon('mapPin', 'icon-sm')}
          <span>${esc(company.address || 'Chưa cập nhật địa chỉ')}</span>
        </div>
        <div class="company-info-item">
          ${icon('globe', 'icon-sm')}
          ${
            websiteUrl
              ? `<a href="${esc(websiteUrl)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 truncate">
                  <span class="truncate">${esc(websiteUrl)}</span>
                  ${icon('externalLink', 'icon-sm')}
                </a>`
              : `<span class="text-muted">Chưa cập nhật website</span>`
          }
        </div>
        ${
          company.contactEmail
            ? `<div class="company-info-item">
                ${icon('mail', 'icon-sm')}
                <span class="truncate">${esc(company.contactEmail)}</span>
              </div>`
            : ''
        }
        ${
          company.contactPhone
            ? `<div class="company-info-item">
                ${icon('phone', 'icon-sm')}
                <span>${esc(company.contactPhone)}</span>
              </div>`
            : ''
        }
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Giới thiệu doanh nghiệp</h4>
        <div class="detail-richtext">${formatMultilineHtml(company.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Vị trí đang tuyển (${esc(openJobs.length)})</h4>
        ${
          openJobs.length === 0
            ? renderEmptyState({
                iconName: 'briefcase',
                title: 'Hiện chưa có vị trí đang mở tuyển',
                description: 'Doanh nghiệp này chưa có tin tuyển dụng nào đang hoạt động.',
              })
            : `
              <div class="flex-col gap-2">
                ${openJobs
                  .map(
                    (job) => `
                  <div class="company-open-job-item">
                    <div style="flex: 1; min-width: 220px;">
                      <button
                        type="button"
                        class="job-card-title-btn"
                        data-company-open-job="${esc(job.id)}"
                      >
                        ${esc(job.title)}
                      </button>
                      <div class="job-card-meta-muted mt-2">
                        <span class="job-card-meta-item">
                          ${icon('mapPin', 'icon-sm')}
                          <span>${esc(job.location)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${icon('briefcase', 'icon-sm')}
                          <span>${esc(job.workType)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${icon('calendar', 'icon-sm')}
                          <span>Hạn nộp: ${esc(formatDate(job.deadline))}</span>
                        </span>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="job-salary-tag">${esc(formatSalary(job.salaryMin, job.salaryMax))}</span>
                      <button
                        type="button"
                        class="btn btn-soft btn-sm"
                        data-company-open-job="${esc(job.id)}"
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
        }
      </div>
    `;
  };

  const loadCompany = async () => {
    if (!bodyEl) return;
    bodyEl.innerHTML = renderSkeleton({ variant: 'lines', count: 6 });
    try {
      const { data } = await apiClient.get(`/companies/${encodeURIComponent(companyId)}`);
      if (isDisposed) return;
      renderCompany(data);
    } catch (err) {
      if (isDisposed) return;
      bodyEl.innerHTML = renderErrorState({
        title: 'Không thể tải hồ sơ doanh nghiệp',
        message: err?.message || 'Doanh nghiệp không tồn tại hoặc đã ngừng hoạt động.',
        retryAction: 'retry-company',
      });
    }
  };

  if (modal.dialogEl) {
    unbind = delegate(modal.dialogEl, 'click', '[data-action], [data-company-open-job]', (_, target) => {
      const action = target.getAttribute('data-action');
      if (action === 'retry-company') {
        loadCompany();
        return;
      }
      const jobIdAttr = target.getAttribute('data-company-open-job');
      if (jobIdAttr) {
        const nextJobId = Number(jobIdAttr);
        modal.close();
        if (typeof onOpenJob === 'function' && Number.isFinite(nextJobId)) {
          onOpenJob(nextJobId);
        }
      }
    });
  }

  loadCompany();
  return modal;
}
