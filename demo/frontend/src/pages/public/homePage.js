import { apiClient } from '../../core/apiClient.js';
import { getAuthState, ROLES } from '../../core/authStore.js';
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
import { bindTablePagination, renderPagination } from '../../components/table.js';
import { renderPortalLayout } from '../../layouts/portalLayout.js';
import {
  openChangePasswordModal,
  openLoginModal,
  openRegisterModal,
  performLogout,
  redirectAfterAuth,
} from '../auth/authModals.js';
import { formatDate, formatSalary, renderCompanyLogo } from './jobFormatters.js';
import { openJobDetailModal } from './jobDetailModal.js';
import { openCompanyModal } from './companyModal.js';

const DEFAULT_PAGE_SIZE = 12;

function createInitialFilters() {
  return {
    keyword: '',
    location: '',
    industryId: '',
    workType: '',
    experienceReq: '',
    salaryRange: '',
    level: '',
    sort: 'newest',
    page: 0,
  };
}

function countActiveFilters(filters) {
  let count = 0;
  if (filters.keyword.trim()) count += 1;
  if (filters.location) count += 1;
  if (filters.industryId) count += 1;
  if (filters.workType) count += 1;
  if (filters.experienceReq) count += 1;
  if (filters.salaryRange) count += 1;
  if (filters.level) count += 1;
  return count;
}

function renderSelectOptions(items, { valueKey = 'name', labelKey = 'name', selected = '', placeholder = 'Tất cả' } = {}) {
  const opts = [`<option value="">${esc(placeholder)}</option>`];
  (items || []).forEach((item) => {
    const val = typeof item === 'string' ? item : String(item[valueKey] ?? '');
    const lbl = typeof item === 'string' ? item : String(item[labelKey] ?? '');
    const isSel = String(selected) === val ? ' selected' : '';
    opts.push(`<option value="${esc(val)}"${isSel}>${esc(lbl)}</option>`);
  });
  return opts.join('');
}

function renderJobCard(job, { isSaved = false, isSaving = false, showSaveBtn = true } = {}) {
  return `
    <article class="job-card" data-job-card-id="${esc(job.id)}">
      <div class="job-card-top">
        ${renderCompanyLogo({
          logoUrl: job.companyLogoUrl,
          companyName: job.companyName,
        })}
        <div class="job-card-head">
          <button
            type="button"
            class="job-card-title-btn"
            data-home-action="open-job"
            data-job-id="${esc(job.id)}"
          >
            ${esc(job.title)}
          </button>
          <button
            type="button"
            class="job-card-company-btn"
            data-home-action="open-company"
            data-company-id="${esc(job.companyId)}"
          >
            <span class="truncate">${esc(job.companyName || 'Doanh nghiệp')}</span>
            ${
              job.companyVerified
                ? `<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${icon('checkCircle', 'icon-sm')}</span>`
                : ''
            }
          </button>
        </div>
        <span class="job-salary-tag">
          ${esc(formatSalary(job.salaryMin, job.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${icon('mapPin', 'icon-sm')}
          <span>${esc(job.location)}</span>
        </span>
        <span class="job-meta-pill">
          ${icon('briefcase', 'icon-sm')}
          <span>${esc(job.workType)}</span>
        </span>
        <span class="job-meta-pill">
          ${icon('award', 'icon-sm')}
          <span>${esc(job.level)}</span>
        </span>
        ${
          job.experienceReq
            ? `<span class="job-meta-pill">
                ${icon('clock', 'icon-sm')}
                <span>${esc(job.experienceReq)}</span>
              </span>`
            : ''
        }
        ${
          job.industryName
            ? `<span class="job-meta-pill">${esc(job.industryName)}</span>`
            : ''
        }
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          ${
            job.expired
              ? `<span class="badge badge-red">${icon('clock', 'icon-sm')}<span>Đã hết hạn</span></span>`
              : `<span class="job-card-meta-item">
                  ${icon('calendar', 'icon-sm')}
                  <span>Hạn nộp: ${esc(formatDate(job.deadline))}</span>
                </span>`
          }
          <span class="job-card-meta-item" data-job-views="${esc(job.id)}">
            ${icon('eye', 'icon-sm')}
            <span>${esc(job.viewCount)} lượt xem</span>
          </span>
        </div>

        <div class="flex items-center gap-2">
          ${
            showSaveBtn
              ? `<button
                  type="button"
                  class="btn ${isSaved ? 'btn-saved-active' : 'btn-secondary'} btn-sm"
                  data-home-action="toggle-save"
                  data-job-id="${esc(job.id)}"
                  aria-pressed="${isSaved ? 'true' : 'false'}"
                  title="${isSaved ? 'Bỏ lưu việc làm' : 'Lưu việc làm'}"
                  ${isSaving ? 'disabled' : ''}
                >
                  ${icon('bookmark', 'icon-sm')}
                  <span>${isSaved ? 'Đã lưu' : 'Lưu'}</span>
                </button>`
              : ''
          }
          <button
            type="button"
            class="btn btn-soft btn-sm"
            data-home-action="open-job"
            data-job-id="${esc(job.id)}"
          >
            Xem chi tiết
          </button>
        </div>
      </div>
    </article>
  `;
}

/**
 * Render Public Job Portal Home Page (Phase 4 — FR3).
 */
export function renderHomePage({ appRoot, query, navigate }) {
  let isDisposed = false;
  let filters = createInitialFilters();
  let categories = null;
  let jobs = [];
  let pageMeta = null;
  let requestSeq = 0;
  const savedJobIds = new Set();
  const savingJobIds = new Set();

  const onAuthSuccess = (authedUser) => redirectAfterAuth(authedUser, navigate);
  const canShowSaveBtn = () => {
    const { role } = getAuthState();
    return role === ROLES.SEEKER || role === ROLES.GUEST;
  };

  const { mainEl, cleanup } = renderPortalLayout(appRoot, {
    activePath: '/',
    onNavigate: (p) => navigate(p),
    onOpenLogin: () => openLoginModal({ onSuccess: onAuthSuccess }),
    onOpenRegister: () => openRegisterModal({ onSuccess: onAuthSuccess }),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="portal-hero" aria-label="Tổng quan Cổng Việc làm">
        <div class="portal-hero-head">
          <div>
            <span class="portal-hero-eyebrow">
              ${icon('briefcase', 'icon-sm')}
              <span>JobWeb · Cổng Tuyển dụng Chuẩn Production</span>
            </span>
            <h1>Tìm kiếm cơ hội nghề nghiệp phù hợp với bạn</h1>
            <p class="portal-hero-sub">
              Khám phá các vị trí tuyển dụng đã qua kiểm duyệt từ những doanh nghiệp uy tín trên toàn quốc.
            </p>
          </div>
        </div>

        <div class="hero-stats-grid" id="portal-hero-stats">
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">Việc làm đang tuyển</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">Doanh nghiệp đang tuyển</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">Tin mới trong 7 ngày</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">Nhóm ngành nghề</div>
          </div>
        </div>
      </section>

      <section class="search-panel" aria-label="Tìm kiếm và lọc việc làm">
        <form id="job-search-form" novalidate>
          <div class="search-bar-row">
            <div class="search-input-wrap">
              <span class="search-input-icon">${icon('search', 'icon-sm')}</span>
              <input
                type="search"
                id="filter-keyword"
                name="keyword"
                class="form-control"
                maxlength="100"
                placeholder="Tìm theo chức danh, kỹ năng, mô tả công việc hoặc tên công ty..."
                aria-label="Từ khóa tìm kiếm việc làm"
              />
            </div>
            <button type="submit" class="btn btn-primary btn-lg">
              ${icon('search', 'icon-sm')}
              <span>Tìm kiếm</span>
            </button>
          </div>

          <div class="filter-grid-6">
            <div class="filter-field">
              <label for="filter-location">Địa điểm</label>
              <select id="filter-location" name="location" class="form-select">
                <option value="">Tất cả địa điểm</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-industry">Ngành nghề</label>
              <select id="filter-industry" name="industryId" class="form-select">
                <option value="">Tất cả ngành nghề</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-work-type">Hình thức làm việc</label>
              <select id="filter-work-type" name="workType" class="form-select">
                <option value="">Tất cả hình thức</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-experience">Kinh nghiệm</label>
              <select id="filter-experience" name="experienceReq" class="form-select">
                <option value="">Tất cả kinh nghiệm</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-salary">Mức lương</label>
              <select id="filter-salary" name="salaryRange" class="form-select">
                <option value="">Tất cả mức lương</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-level">Cấp bậc</label>
              <select id="filter-level" name="level" class="form-select">
                <option value="">Tất cả cấp bậc</option>
              </select>
            </div>
          </div>

          <div class="search-toolbar">
            <div class="flex items-center gap-2 flex-wrap" id="search-summary">
              <span class="text-sm text-muted">Đang tải danh sách việc làm...</span>
            </div>

            <div class="search-toolbar-right">
              <label for="filter-sort" class="text-xs text-muted font-semibold">Sắp xếp:</label>
              <select id="filter-sort" name="sort" class="form-select sort-select" aria-label="Sắp xếp kết quả">
                <option value="newest">Mới nhất</option>
                <option value="salary_desc">Lương cao đến thấp</option>
                <option value="salary_asc">Lương thấp đến cao</option>
                <option value="deadline">Hạn nộp gần nhất</option>
              </select>

              <button
                type="button"
                class="btn btn-secondary btn-sm"
                data-action="reset-filters"
                id="btn-reset-filters"
                disabled
              >
                ${icon('rotateCcw', 'icon-sm')}
                <span>Đặt lại bộ lọc</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      <section id="job-results-section" aria-live="polite">
        <div id="job-results-body">${renderSkeleton({ variant: 'cards', count: 6 })}</div>
        <div id="job-results-pagination"></div>
      </section>
    `,
  });

  const statsEl = $('#portal-hero-stats', mainEl);
  const searchForm = $('#job-search-form', mainEl);
  const summaryEl = $('#search-summary', mainEl);
  const resetBtn = $('#btn-reset-filters', mainEl);
  const resultsBodyEl = $('#job-results-body', mainEl);
  const paginationEl = $('#job-results-pagination', mainEl);
  const resultsSectionEl = $('#job-results-section', mainEl);

  const renderJobCards = () => {
    if (!resultsBodyEl || jobs.length === 0) return;
    const showSaveBtn = canShowSaveBtn();
    resultsBodyEl.innerHTML = `<div class="job-grid">${jobs
      .map((job) =>
        renderJobCard(job, {
          isSaved: savedJobIds.has(job.id),
          isSaving: savingJobIds.has(job.id),
          showSaveBtn,
        })
      )
      .join('')}</div>`;
  };

  const loadSavedIds = async () => {
    const { role } = getAuthState();
    if (role !== ROLES.SEEKER) return;
    try {
      const { data } = await apiClient.get('/seeker/saved-jobs');
      if (isDisposed || !Array.isArray(data)) return;
      savedJobIds.clear();
      data.forEach((item) => {
        if (item?.jobId != null) savedJobIds.add(item.jobId);
      });
      renderJobCards();
    } catch {
      // Non-blocking: home page still works if saved list fails silently
    }
  };

  const toggleSaveJob = async (jobId) => {
    if (savingJobIds.has(jobId)) return;
    const { role } = getAuthState();
    if (role === ROLES.GUEST) {
      toast.info('Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm.');
      openLoginModal({ onSuccess: onAuthSuccess });
      return;
    }
    if (role !== ROLES.SEEKER) {
      toast.warning('Chỉ tài khoản Ứng viên mới có thể lưu việc làm.');
      return;
    }

    const wasSaved = savedJobIds.has(jobId);
    savingJobIds.add(jobId);
    renderJobCards();
    try {
      if (wasSaved) {
        await apiClient.delete(`/seeker/saved-jobs/${encodeURIComponent(jobId)}`);
        if (isDisposed) return;
        savedJobIds.delete(jobId);
        toast.success('Đã bỏ lưu việc làm.');
      } else {
        await apiClient.post(`/seeker/saved-jobs/${encodeURIComponent(jobId)}`);
        if (isDisposed) return;
        savedJobIds.add(jobId);
        toast.success('Đã lưu việc làm vào danh sách của bạn.');
      }
    } catch (err) {
      if (!isDisposed) {
        toast.error(err?.message || 'Không thể cập nhật trạng thái lưu việc làm.');
      }
    } finally {
      savingJobIds.delete(jobId);
      if (!isDisposed) renderJobCards();
    }
  };

  const openJob = (jobId) => {
    openJobDetailModal(jobId, {
      onOpenCompany: (companyId) => openCompany(companyId),
      onNavigate: (p) => navigate(p),
      onSavedChange: (changedJobId, isSaved) => {
        if (isDisposed) return;
        if (isSaved) {
          savedJobIds.add(changedJobId);
        } else {
          savedJobIds.delete(changedJobId);
        }
        renderJobCards();
      },
      onLoaded: (detail) => {
        if (isDisposed || !detail) return;
        const viewEl = mainEl?.querySelector(`[data-job-views="${CSS.escape(String(detail.id))}"]`);
        if (viewEl) {
          viewEl.innerHTML = `${icon('eye', 'icon-sm')}<span>${esc(detail.viewCount)} lượt xem</span>`;
        }
      },
    });
  };

  const openCompany = (companyId) => {
    openCompanyModal(companyId, {
      onOpenJob: (jobId) => openJob(jobId),
    });
  };

  const syncFormInputs = () => {
    if (!searchForm) return;
    const setVal = (name, val) => {
      const el = searchForm.elements.namedItem(name);
      if (el && 'value' in el) el.value = val ?? '';
    };
    setVal('keyword', filters.keyword);
    setVal('location', filters.location);
    setVal('industryId', filters.industryId);
    setVal('workType', filters.workType);
    setVal('experienceReq', filters.experienceReq);
    setVal('salaryRange', filters.salaryRange);
    setVal('level', filters.level);
    setVal('sort', filters.sort);

    if (resetBtn) {
      resetBtn.disabled = countActiveFilters(filters) === 0 && filters.sort === 'newest';
    }
  };

  const populateFilterDropdowns = () => {
    if (!searchForm || !categories) return;
    const setOptions = (selector, items, opts) => {
      const el = $(selector, searchForm);
      if (el) el.innerHTML = renderSelectOptions(items, opts);
    };

    setOptions('#filter-location', categories.locations, {
      valueKey: 'name',
      labelKey: 'name',
      selected: filters.location,
      placeholder: 'Tất cả địa điểm',
    });
    setOptions('#filter-industry', categories.industries, {
      valueKey: 'id',
      labelKey: 'name',
      selected: filters.industryId,
      placeholder: 'Tất cả ngành nghề',
    });
    setOptions('#filter-work-type', categories.workTypes, {
      valueKey: 'name',
      labelKey: 'name',
      selected: filters.workType,
      placeholder: 'Tất cả hình thức',
    });
    setOptions('#filter-experience', categories.experiences, {
      selected: filters.experienceReq,
      placeholder: 'Tất cả kinh nghiệm',
    });
    setOptions('#filter-salary', categories.salaryRanges, {
      valueKey: 'code',
      labelKey: 'label',
      selected: filters.salaryRange,
      placeholder: 'Tất cả mức lương',
    });
    setOptions('#filter-level', categories.levels, {
      valueKey: 'name',
      labelKey: 'name',
      selected: filters.level,
      placeholder: 'Tất cả cấp bậc',
    });
  };

  const renderSummary = () => {
    if (!summaryEl) return;
    const activeCount = countActiveFilters(filters);
    const total = pageMeta?.totalElements ?? jobs.length;
    summaryEl.innerHTML = `
      <span class="text-sm text-secondary">
        Tìm thấy <strong>${esc(total)}</strong> việc làm đang tuyển
      </span>
      ${
        activeCount > 0
          ? `<span class="badge badge-blue">
              ${icon('filter', 'icon-sm')}
              <span>${esc(activeCount)} bộ lọc đang áp dụng</span>
            </span>`
          : ''
      }
    `;
    if (resetBtn) {
      resetBtn.disabled = activeCount === 0 && filters.sort === 'newest';
    }
  };

  const loadStats = async () => {
    try {
      const { data } = await apiClient.get('/jobs/stats');
      if (isDisposed || !statsEl || !data) return;
      statsEl.innerHTML = `
        <div class="hero-stat-item">
          <div class="hero-stat-value">${esc(data.openJobs)}</div>
          <div class="hero-stat-label">Việc làm đang tuyển</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${esc(data.hiringCompanies)}</div>
          <div class="hero-stat-label">Doanh nghiệp đang tuyển</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${esc(data.newJobsLast7Days)}</div>
          <div class="hero-stat-label">Tin mới trong 7 ngày</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${esc(data.activeIndustries)}</div>
          <div class="hero-stat-label">Nhóm ngành nghề</div>
        </div>
      `;
    } catch {
      // Keep fallback placeholders if stats request fails silently
    }
  };

  const loadCategories = async () => {
    try {
      const { data } = await apiClient.get('/categories');
      if (isDisposed) return;
      categories = data;
      populateFilterDropdowns();
    } catch {
      // Dropdowns remain usable with default empty options
    }
  };

  const loadJobs = async () => {
    if (!resultsBodyEl || !paginationEl) return;
    const seq = ++requestSeq;
    resultsBodyEl.innerHTML = renderSkeleton({ variant: 'cards', count: 6 });
    paginationEl.innerHTML = '';

    try {
      const { data, meta } = await apiClient.get('/jobs', {
        keyword: filters.keyword.trim() || undefined,
        location: filters.location || undefined,
        industryId: filters.industryId || undefined,
        workType: filters.workType || undefined,
        experienceReq: filters.experienceReq || undefined,
        salaryRange: filters.salaryRange || undefined,
        level: filters.level || undefined,
        sort: filters.sort || 'newest',
        page: filters.page,
        size: DEFAULT_PAGE_SIZE,
      });

      if (isDisposed || seq !== requestSeq) return;

      jobs = Array.isArray(data) ? data : [];
      pageMeta = meta || {
        page: filters.page,
        size: DEFAULT_PAGE_SIZE,
        totalElements: jobs.length,
        totalPages: 1,
      };
      renderSummary();

      if (jobs.length === 0) {
        const hasFilter = countActiveFilters(filters) > 0;
        resultsBodyEl.innerHTML = renderEmptyState({
          iconName: 'search',
          title: 'Không tìm thấy việc làm phù hợp',
          description: hasFilter
            ? 'Không có tin tuyển dụng nào khớp với bộ lọc hiện tại. Hãy thử từ khóa khác hoặc đặt lại bộ lọc.'
            : 'Hiện chưa có tin tuyển dụng nào đang mở. Vui lòng quay lại sau.',
          ctaLabel: hasFilter ? 'Đặt lại bộ lọc' : '',
          ctaAction: hasFilter ? 'reset-filters' : '',
        });
        paginationEl.innerHTML = '';
        return;
      }

      renderJobCards();
      const paginationHtml = renderPagination(pageMeta);
      paginationEl.innerHTML = paginationHtml
        ? `<div class="portal-pagination-card">${paginationHtml}</div>`
        : '';
    } catch (err) {
      if (isDisposed || seq !== requestSeq) return;
      jobs = [];
      pageMeta = null;
      if (summaryEl) {
        summaryEl.innerHTML = `<span class="text-sm text-danger">Không thể tải dữ liệu việc làm</span>`;
      }
      resultsBodyEl.innerHTML = renderErrorState({
        title: 'Không thể tải danh sách việc làm',
        message: err?.message || 'Đã xảy ra lỗi khi kết nối máy chủ. Vui lòng thử lại.',
        retryAction: 'retry-jobs',
      });
      paginationEl.innerHTML = '';
    }
  };

  const resetFilters = () => {
    filters = createInitialFilters();
    syncFormInputs();
    loadJobs();
  };

  const onFormSubmit = (event) => {
    event.preventDefault();
    if (!searchForm) return;
    const kwInput = searchForm.elements.namedItem('keyword');
    filters.keyword = kwInput && 'value' in kwInput ? kwInput.value : '';
    filters.page = 0;
    loadJobs();
  };

  const onFilterChange = (event) => {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) return;
    const name = target.name;
    if (name in filters) {
      filters[name] = target.value;
      filters.page = 0;
      loadJobs();
    }
  };

  searchForm?.addEventListener('submit', onFormSubmit);
  searchForm?.addEventListener('change', onFilterChange);

  const unbindClicks = delegate(
    mainEl,
    'click',
    '[data-action], [data-home-action]',
    (_, target) => {
      const action = target.getAttribute('data-action');
      if (action === 'reset-filters') {
        resetFilters();
        return;
      }
      if (action === 'retry-jobs') {
        loadJobs();
        return;
      }

      const homeAction = target.getAttribute('data-home-action');
      if (homeAction === 'toggle-save') {
        const jobId = Number(target.getAttribute('data-job-id'));
        if (Number.isFinite(jobId)) toggleSaveJob(jobId);
        return;
      }
      if (homeAction === 'open-job') {
        const jobId = Number(target.getAttribute('data-job-id'));
        if (Number.isFinite(jobId)) openJob(jobId);
        return;
      }
      if (homeAction === 'open-company') {
        const companyId = Number(target.getAttribute('data-company-id'));
        if (Number.isFinite(companyId)) openCompany(companyId);
      }
    }
  );

  const unbindPagination = paginationEl
    ? bindTablePagination(paginationEl, (nextPage) => {
        filters.page = nextPage;
        loadJobs();
        resultsSectionEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      })
    : () => {};

  // Initial parallel fetch
  loadStats();
  loadCategories();
  loadSavedIds();
  loadJobs();

  // Deep link support: #/?job=123 or #/?company=2
  const deepJobId = Number(query?.get('job'));
  const deepCompanyId = Number(query?.get('company'));
  if (Number.isInteger(deepJobId) && deepJobId > 0) {
    openJob(deepJobId);
  } else if (Number.isInteger(deepCompanyId) && deepCompanyId > 0) {
    openCompany(deepCompanyId);
  }

  return () => {
    isDisposed = true;
    searchForm?.removeEventListener('submit', onFormSubmit);
    searchForm?.removeEventListener('change', onFilterChange);
    unbindClicks();
    unbindPagination();
    cleanup();
  };
}
