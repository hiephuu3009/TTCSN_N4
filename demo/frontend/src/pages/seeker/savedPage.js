import { apiClient } from '../../core/apiClient.js';
import {
  $,
  delegate,
  esc,
  renderEmptyState,
  renderErrorState,
  renderSkeleton,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { toast } from '../../components/toast.js';
import { renderPortalLayout } from '../../layouts/portalLayout.js';
import {
  openChangePasswordModal,
  openLoginModal,
  openRegisterModal,
  performLogout,
  redirectAfterAuth,
} from '../auth/authModals.js';
import { formatDate, formatSalary, renderCompanyLogo } from '../public/jobFormatters.js';
import { openJobDetailModal } from '../public/jobDetailModal.js';
import { openCompanyModal } from '../public/companyModal.js';
import { openApplyJobModal } from './applyJobModal.js';

function formatSavedTime(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function renderSavedJobCard(item, busyIds) {
  const isBusy = busyIds.has(item.jobId);
  const applyDisabled = !item.canApply || item.expired || item.alreadyApplied;

  let applyBtnLabel = 'Ứng tuyển ngay';
  let applyBtnIcon = 'send';
  if (item.alreadyApplied) {
    applyBtnLabel = 'Đã ứng tuyển';
    applyBtnIcon = 'checkCircle';
  } else if (item.expired) {
    applyBtnLabel = 'Đã hết hạn';
    applyBtnIcon = 'clock';
  } else if (item.filled) {
    applyBtnLabel = 'Đã tuyển đủ';
    applyBtnIcon = 'lock';
  } else if (!item.canApply) {
    applyBtnLabel = 'Ngừng tuyển';
    applyBtnIcon = 'lock';
  }

  return `
    <article class="job-card ${item.expired ? 'is-expired' : ''}" data-saved-job-id="${esc(item.jobId)}">
      <div class="job-card-top">
        ${renderCompanyLogo({
          logoUrl: item.companyLogoUrl,
          companyName: item.companyName,
        })}
        <div class="job-card-head">
          <button
            type="button"
            class="job-card-title-btn"
            data-saved-action="open-job"
            data-job-id="${esc(item.jobId)}"
          >
            ${esc(item.title)}
          </button>
          <button
            type="button"
            class="job-card-company-btn"
            data-saved-action="open-company"
            data-company-id="${esc(item.companyId)}"
          >
            <span class="truncate">${esc(item.companyName || 'Doanh nghiệp')}</span>
            ${
              item.companyVerified
                ? `<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${icon('checkCircle', 'icon-sm')}</span>`
                : ''
            }
          </button>
        </div>
        <span class="job-salary-tag">
          ${esc(formatSalary(item.salaryMin, item.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${icon('mapPin', 'icon-sm')}
          <span>${esc(item.location)}</span>
        </span>
        <span class="job-meta-pill">
          ${icon('briefcase', 'icon-sm')}
          <span>${esc(item.workType)}</span>
        </span>
        <span class="job-meta-pill">
          ${icon('award', 'icon-sm')}
          <span>${esc(item.level)}</span>
        </span>
        ${
          item.industryName
            ? `<span class="job-meta-pill">${esc(item.industryName)}</span>`
            : ''
        }
        ${
          item.alreadyApplied
            ? `<span class="badge badge-green">${icon('checkCircle', 'icon-sm')}<span>Đã ứng tuyển</span></span>`
            : ''
        }
        ${
          item.expired
            ? `<span class="badge badge-red">${icon('clock', 'icon-sm')}<span>Đã hết hạn</span></span>`
            : ''
        }
        ${
          item.filled
            ? `<span class="badge badge-amber">${icon('lock', 'icon-sm')}<span>Đã tuyển đủ</span></span>`
            : ''
        }
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          <span class="job-card-meta-item">
            ${icon('calendar', 'icon-sm')}
            <span>Hạn nộp: ${esc(formatDate(item.deadline))}</span>
          </span>
          <span class="job-card-meta-item">
            ${icon('bookmark', 'icon-sm')}
            <span>Đã lưu: ${esc(formatSavedTime(item.savedAt))}</span>
          </span>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            data-saved-action="unsave"
            data-job-id="${esc(item.jobId)}"
            ${isBusy ? 'disabled' : ''}
            title="Bỏ lưu việc làm này"
          >
            ${icon('trash', 'icon-sm')}
            <span>${isBusy ? 'Đang bỏ lưu...' : 'Bỏ lưu'}</span>
          </button>
          <button
            type="button"
            class="btn ${applyDisabled ? 'btn-secondary' : 'btn-primary'} btn-sm"
            data-saved-action="apply"
            data-job-id="${esc(item.jobId)}"
            ${applyDisabled ? 'disabled' : ''}
          >
            ${icon(applyBtnIcon, 'icon-sm')}
            <span>${esc(applyBtnLabel)}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

/**
 * Render Seeker Saved Jobs Page (Phase 6 — FR4).
 */
export function renderSavedJobsPage({ appRoot, navigate }) {
  let isDisposed = false;
  let allSaved = [];
  let filterKeyword = '';
  let filterStatus = 'ALL'; // ALL | ACTIVE | EXPIRED | APPLIED
  const busyUnsaveIds = new Set();

  const onAuthSuccess = (authedUser) => redirectAfterAuth(authedUser, navigate);

  const { mainEl, cleanup } = renderPortalLayout(appRoot, {
    activePath: '/seeker/saved',
    onNavigate: (p) => navigate(p),
    onOpenLogin: () => openLoginModal({ onSuccess: onAuthSuccess }),
    onOpenRegister: () => openRegisterModal({ onSuccess: onAuthSuccess }),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Việc làm đã lưu</h1>
          <p class="page-header-subtitle">
            Theo dõi các cơ hội nghề nghiệp bạn quan tâm, lọc nhanh và ứng tuyển trước khi hết hạn nộp hồ sơ.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-saved-nav="/">
          ${icon('search', 'icon-sm')}
          <span>Tìm thêm việc làm</span>
        </button>
      </section>

      <section class="card mb-6">
        <div class="card-body">
          <div class="saved-filter-bar">
            <div class="search-input-wrap" style="flex: 1; min-width: 220px;">
              <span class="search-input-icon">${icon('search', 'icon-sm')}</span>
              <input
                type="search"
                id="saved-quick-search"
                class="form-control"
                placeholder="Lọc nhanh theo tiêu đề công việc, tên công ty, địa điểm..."
                aria-label="Lọc nhanh việc làm đã lưu"
              />
            </div>

            <div class="saved-status-pills" role="group" aria-label="Lọc theo trạng thái">
              <button type="button" class="btn btn-sm btn-primary" data-saved-status="ALL">Tất cả</button>
              <button type="button" class="btn btn-sm btn-secondary" data-saved-status="ACTIVE">Còn hạn</button>
              <button type="button" class="btn btn-sm btn-secondary" data-saved-status="EXPIRED">Đã hết hạn</button>
              <button type="button" class="btn btn-sm btn-secondary" data-saved-status="APPLIED">Đã ứng tuyển</button>
            </div>
          </div>
          <div class="text-xs text-muted mt-3" id="saved-summary-text">Đang tải danh sách việc làm đã lưu...</div>
        </div>
      </section>

      <section id="saved-jobs-container" aria-live="polite">
        ${renderSkeleton({ variant: 'cards', count: 4 })}
      </section>
    `,
  });

  const searchInput = $('#saved-quick-search', mainEl);
  const summaryEl = $('#saved-summary-text', mainEl);
  const containerEl = $('#saved-jobs-container', mainEl);

  const getFilteredItems = () => {
    const kw = filterKeyword.trim().toLowerCase();
    return allSaved.filter((item) => {
      if (filterStatus === 'ACTIVE' && (item.expired || item.status !== 'APPROVED')) return false;
      if (filterStatus === 'EXPIRED' && !item.expired) return false;
      if (filterStatus === 'APPLIED' && !item.alreadyApplied) return false;
      if (!kw) return true;
      const haystack = [item.title, item.companyName, item.location, item.industryName, item.level]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(kw);
    });
  };

  const updateFilterButtons = () => {
    mainEl?.querySelectorAll('[data-saved-status]').forEach((btn) => {
      const status = btn.getAttribute('data-saved-status');
      const active = status === filterStatus;
      btn.classList.toggle('btn-primary', active);
      btn.classList.toggle('btn-secondary', !active);
    });
  };

  const renderList = () => {
    if (!containerEl) return;
    const filtered = getFilteredItems();

    if (summaryEl) {
      summaryEl.textContent =
        allSaved.length === 0
          ? 'Bạn chưa lưu tin tuyển dụng nào.'
          : `Đang hiển thị ${filtered.length} / ${allSaved.length} việc làm đã lưu (sắp xếp mới lưu nhất).`;
    }

    if (allSaved.length === 0) {
      containerEl.innerHTML = renderEmptyState({
        iconName: 'bookmark',
        title: 'Chưa có việc làm đã lưu',
        description:
          'Nhấn nút Lưu trên các tin tuyển dụng để đánh dấu và quay lại ứng tuyển bất cứ lúc nào.',
        ctaLabel: 'Khám phá việc làm ngay',
        ctaAction: 'go-home',
      });
      return;
    }

    if (filtered.length === 0) {
      containerEl.innerHTML = renderEmptyState({
        iconName: 'search',
        title: 'Không có việc làm khớp bộ lọc',
        description: 'Thử thay đổi từ khóa hoặc chọn lại trạng thái lọc để xem toàn bộ danh sách đã lưu.',
        ctaLabel: 'Đặt lại bộ lọc',
        ctaAction: 'reset-saved-filter',
      });
      return;
    }

    containerEl.innerHTML = `<div class="job-grid">${filtered.map((item) => renderSavedJobCard(item, busyUnsaveIds)).join('')}</div>`;
  };

  const loadSavedJobs = async () => {
    if (!containerEl) return;
    containerEl.innerHTML = renderSkeleton({ variant: 'cards', count: 4 });
    try {
      const { data } = await apiClient.get('/seeker/saved-jobs');
      if (isDisposed) return;
      allSaved = Array.isArray(data) ? data : [];
      renderList();
    } catch (err) {
      if (isDisposed) return;
      if (summaryEl) summaryEl.textContent = 'Không thể tải danh sách việc làm đã lưu.';
      containerEl.innerHTML = renderErrorState({
        title: 'Không thể tải danh sách việc làm đã lưu',
        message: err?.message || 'Đã xảy ra lỗi kết nối máy chủ.',
        retryAction: 'retry-saved',
      });
    }
  };

  const markJobApplied = (jobId) => {
    allSaved = allSaved.map((item) =>
      item.jobId === jobId ? { ...item, alreadyApplied: true, canApply: false } : item
    );
    renderList();
  };

  const handleUnsave = async (jobId) => {
    if (busyUnsaveIds.has(jobId)) return;
    busyUnsaveIds.add(jobId);
    renderList();
    try {
      await apiClient.delete(`/seeker/saved-jobs/${encodeURIComponent(jobId)}`);
      if (isDisposed) return;
      busyUnsaveIds.delete(jobId);
      allSaved = allSaved.filter((item) => item.jobId !== jobId);
      renderList();
      toast.success('Đã bỏ lưu việc làm.');
    } catch (err) {
      if (isDisposed) return;
      busyUnsaveIds.delete(jobId);
      renderList();
      toast.error(err?.message || 'Không thể bỏ lưu việc làm.');
    }
  };

  const openJob = (jobId) => {
    openJobDetailModal(jobId, {
      onOpenCompany: (companyId) => openCompany(companyId),
      onNavigate: (p) => navigate(p),
      onSavedChange: (changedJobId, isSaved) => {
        if (isDisposed) return;
        if (!isSaved) {
          allSaved = allSaved.filter((item) => item.jobId !== changedJobId);
          renderList();
        } else {
          loadSavedJobs();
        }
      },
      onApplied: (appliedJobId) => {
        if (isDisposed) return;
        markJobApplied(appliedJobId);
      },
    });
  };

  const openCompany = (companyId) => {
    openCompanyModal(companyId, {
      onOpenJob: (jobId) => openJob(jobId),
    });
  };

  const onSearchInput = (event) => {
    filterKeyword = event.target?.value || '';
    renderList();
  };

  searchInput?.addEventListener('input', onSearchInput);

  const unbindClicks = delegate(
    mainEl,
    'click',
    '[data-saved-action], [data-saved-status], [data-saved-nav], [data-action]',
    (_, target) => {
      const navPath = target.getAttribute('data-saved-nav');
      if (navPath) {
        navigate(navPath);
        return;
      }

      const statusVal = target.getAttribute('data-saved-status');
      if (statusVal) {
        filterStatus = statusVal;
        updateFilterButtons();
        renderList();
        return;
      }

      const commonAction = target.getAttribute('data-action');
      if (commonAction === 'retry-saved') {
        loadSavedJobs();
        return;
      }
      if (commonAction === 'go-home') {
        navigate('/');
        return;
      }
      if (commonAction === 'reset-saved-filter') {
        filterKeyword = '';
        filterStatus = 'ALL';
        if (searchInput) searchInput.value = '';
        updateFilterButtons();
        renderList();
        return;
      }

      const savedAction = target.getAttribute('data-saved-action');
      const jobId = Number(target.getAttribute('data-job-id'));
      if (savedAction === 'open-job' && Number.isFinite(jobId)) {
        openJob(jobId);
        return;
      }
      if (savedAction === 'open-company') {
        const companyId = Number(target.getAttribute('data-company-id'));
        if (Number.isFinite(companyId)) openCompany(companyId);
        return;
      }
      if (savedAction === 'unsave' && Number.isFinite(jobId)) {
        handleUnsave(jobId);
        return;
      }
      if (savedAction === 'apply' && Number.isFinite(jobId)) {
        const item = allSaved.find((s) => s.jobId === jobId);
        if (!item || item.expired || !item.canApply || item.alreadyApplied) return;
        openApplyJobModal(item, {
          onSuccess: () => markJobApplied(jobId),
          onGoToCvs: (targetJobId) =>
            navigate(`/seeker/cvs?action=create&returnApplyJobId=${encodeURIComponent(targetJobId || jobId)}`),
        });
      }
    }
  );

  loadSavedJobs();

  return () => {
    isDisposed = true;
    searchInput?.removeEventListener('input', onSearchInput);
    unbindClicks();
    cleanup();
  };
}
