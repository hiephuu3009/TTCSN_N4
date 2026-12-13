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
import { t, tCategory } from '../../core/i18n.js';
import { bindComboboxes, renderCombobox } from '../../components/combobox.js';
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
    industry: '',
    workType: '',
    experienceReq: '',
    salaryRange: '',
    salaryText: '',
    sort: 'newest',
    page: 0,
  };
}

function countActiveFilters(filters) {
  let count = 0;
  if (filters.keyword.trim()) count += 1;
  if (filters.location.trim()) count += 1;
  if (filters.industryId || filters.industry.trim()) count += 1;
  if (filters.workType.trim()) count += 1;
  if (filters.experienceReq.trim()) count += 1;
  if (filters.salaryRange || filters.salaryText.trim()) count += 1;
  return count;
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
            <span class="truncate">${esc(job.companyName || t('home.companyFallback'))}</span>
            ${
              job.companyVerified
                ? `<span class="verified-inline-icon" title="${esc(t('home.verifiedCompanyTitle'))}">${icon('checkCircle', 'icon-sm')}</span>`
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
          <span>${esc(tCategory(job.location))}</span>
        </span>
        <span class="job-meta-pill">
          ${icon('briefcase', 'icon-sm')}
          <span>${esc(tCategory(job.workType))}</span>
        </span>
        <span class="job-meta-pill">
          ${icon('award', 'icon-sm')}
          <span>${esc(tCategory(job.level))}</span>
        </span>
        ${
          job.experienceReq
            ? `<span class="job-meta-pill">
                ${icon('clock', 'icon-sm')}
                <span>${esc(tCategory(job.experienceReq))}</span>
              </span>`
            : ''
        }
        ${
          job.industryName
            ? `<span class="job-meta-pill">${esc(tCategory(job.industryName))}</span>`
            : ''
        }
        ${
          job.filled
            ? `<span class="badge badge-amber">${icon('lock', 'icon-sm')}<span>Đã tuyển đủ</span></span>`
            : job.hiredCount > 0
              ? `<span class="job-meta-pill">${icon('users', 'icon-sm')}<span>Còn ${esc(job.remainingQuantity)}/${esc(job.quantity)} vị trí</span></span>`
              : ''
        }
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          ${
            job.expired
              ? `<span class="badge badge-red">${icon('clock', 'icon-sm')}<span>${esc(t('home.expiredBadge'))}</span></span>`
              : `<span class="job-card-meta-item">
                  ${icon('calendar', 'icon-sm')}
                  <span>${esc(t('home.deadlinePrefix'))} ${esc(formatDate(job.deadline))}</span>
                </span>`
          }
          <span class="job-card-meta-item" data-job-views="${esc(job.id)}">
            ${icon('eye', 'icon-sm')}
            <span>${esc(job.viewCount)} ${esc(t('home.viewsSuffix'))}</span>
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
                  title="${esc(isSaved ? t('home.unsaveTitle') : t('home.saveTitle'))}"
                  ${isSaving ? 'disabled' : ''}
                >
                  ${icon('bookmark', 'icon-sm')}
                  <span>${esc(isSaved ? t('home.savedBtn') : t('home.saveBtn'))}</span>
                </button>`
              : ''
          }
          <button
            type="button"
            class="btn btn-soft btn-sm"
            data-home-action="open-job"
            data-job-id="${esc(job.id)}"
          >
            ${esc(t('home.viewDetail'))}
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
  if (query) {
    const qKeyword = query.get('keyword');
    const qLocation = query.get('location');
    const qIndustry = query.get('industry');
    const qWorkType = query.get('workType');
    const qExperience = query.get('experienceReq');
    const qSalaryText = query.get('salaryText');
    const qSort = query.get('sort');
    if (qKeyword) filters.keyword = qKeyword;
    if (qLocation) filters.location = qLocation;
    if (qIndustry) filters.industry = qIndustry;
    if (qWorkType) filters.workType = qWorkType;
    if (qExperience) filters.experienceReq = qExperience;
    if (qSalaryText) filters.salaryText = qSalaryText;
    if (qSort && ['newest', 'salary_desc', 'salary_asc', 'deadline'].includes(qSort)) {
      filters.sort = qSort;
    }
  }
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
      <section class="portal-hero" aria-label="${esc(t('home.heroEyebrow'))}">
        <div class="portal-hero-head">
          <div>
            <span class="portal-hero-eyebrow">
              ${icon('briefcase', 'icon-sm')}
              <span>${esc(t('home.heroEyebrow'))}</span>
            </span>
            <h1>${esc(t('home.heroTitle'))}</h1>
            <p class="portal-hero-sub">
              ${esc(t('home.heroSub'))}
            </p>
          </div>
        </div>

        <div class="hero-stats-grid" id="portal-hero-stats">
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${esc(t('home.statOpenJobs'))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${esc(t('home.statCompanies'))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${esc(t('home.statNew7Days'))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${esc(t('home.statIndustries'))}</div>
          </div>
        </div>
      </section>

      <section class="search-panel" aria-label="${esc(t('home.searchAria'))}">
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
                placeholder="${esc(t('home.keywordPlaceholder'))}"
                aria-label="${esc(t('home.keywordAria'))}"
              />
            </div>
            <button type="submit" class="btn btn-primary btn-lg">
              ${icon('search', 'icon-sm')}
              <span>${esc(t('common.search'))}</span>
            </button>
          </div>

          <div class="filter-grid-5">
            ${renderCombobox({
              id: 'filter-location',
              name: 'location',
              label: t('home.locationLabel'),
              placeholder: t('home.allLocations'),
            })}
            ${renderCombobox({
              id: 'filter-industry',
              name: 'industry',
              label: t('home.industryLabel'),
              placeholder: t('home.allIndustries'),
            })}
            ${renderCombobox({
              id: 'filter-work-type',
              name: 'workType',
              label: t('home.workTypeLabel'),
              placeholder: t('home.allWorkTypes'),
            })}
            ${renderCombobox({
              id: 'filter-experience',
              name: 'experienceReq',
              label: t('home.experienceLabel'),
              placeholder: t('home.allExperiences'),
            })}
            ${renderCombobox({
              id: 'filter-salary',
              name: 'salary',
              label: t('home.salaryLabel'),
              placeholder: t('home.allSalaries'),
            })}
          </div>

          <div class="search-toolbar">
            <div class="flex items-center gap-2 flex-wrap" id="search-summary">
              <span class="text-sm text-muted">${esc(t('home.loadingJobs'))}</span>
            </div>

            <div class="search-toolbar-right">
              <label for="filter-sort" class="text-xs text-muted font-semibold">${esc(t('home.sortLabel'))}</label>
              <select id="filter-sort" name="sort" class="form-select sort-select" aria-label="${esc(t('home.sortAria'))}">
                <option value="newest">${esc(t('home.sortNewest'))}</option>
                <option value="salary_desc">${esc(t('home.sortSalaryDesc'))}</option>
                <option value="salary_asc">${esc(t('home.sortSalaryAsc'))}</option>
                <option value="deadline">${esc(t('home.sortDeadline'))}</option>
              </select>

              <button
                type="button"
                class="btn btn-secondary btn-sm"
                data-action="reset-filters"
                id="btn-reset-filters"
                disabled
              >
                ${icon('rotateCcw', 'icon-sm')}
                <span>${esc(t('home.resetFilters'))}</span>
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

  const openJob = (jobId, { autoApply = false } = {}) => {
    openJobDetailModal(jobId, {
      autoApply,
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

  let filterInputTimer = null;

  const comboApi = searchForm
    ? bindComboboxes(searchForm, {
        onSelect: (name, opt) => {
          clearTimeout(filterInputTimer);
          if (name === 'industry') {
            filters.industryId = opt?.value || '';
            filters.industry = '';
          } else if (name === 'salary') {
            filters.salaryRange = opt?.value || '';
            filters.salaryText = '';
          } else if (name in filters) {
            filters[name] = opt?.value || '';
          }
          filters.page = 0;
          loadJobs();
        },
        onInputChange: (name, rawText) => {
          const text = String(rawText || '').trim();
          if (name === 'industry') {
            filters.industryId = '';
            filters.industry = text;
          } else if (name === 'salary') {
            filters.salaryRange = '';
            filters.salaryText = text;
          } else if (name in filters) {
            filters[name] = text;
          }
          filters.page = 0;
          clearTimeout(filterInputTimer);
          filterInputTimer = setTimeout(() => {
            if (!isDisposed) loadJobs();
          }, 260);
        },
      })
    : null;

  const syncFormInputs = () => {
    if (!searchForm) return;
    const kwEl = searchForm.elements.namedItem('keyword');
    if (kwEl && 'value' in kwEl) kwEl.value = filters.keyword ?? '';
    const sortEl = searchForm.elements.namedItem('sort');
    if (sortEl && 'value' in sortEl) sortEl.value = filters.sort ?? 'newest';

    comboApi?.syncValue('location', filters.location);
    comboApi?.syncValue('industry', filters.industry);
    comboApi?.syncValue('workType', filters.workType);
    comboApi?.syncValue('experienceReq', filters.experienceReq);
    comboApi?.syncValue('salary', filters.salaryText);

    if (resetBtn) {
      resetBtn.disabled = countActiveFilters(filters) === 0 && filters.sort === 'newest';
    }
  };

  const populateFilterDropdowns = () => {
    if (!comboApi || !categories) return;

    const mapSimple = (items) =>
      (items || []).map((item) => {
        const raw = typeof item === 'string' ? item : String(item.name ?? '');
        return {
          value: raw,
          label: tCategory(raw),
          searchText: raw,
        };
      });

    comboApi.setOptions('location', mapSimple(categories.locations));
    comboApi.setOptions(
      'industry',
      (categories.industries || []).map((item) => ({
        value: String(item.id ?? ''),
        label: tCategory(item.name ?? ''),
        searchText: String(item.name ?? ''),
      }))
    );
    comboApi.setOptions('workType', mapSimple(categories.workTypes));
    comboApi.setOptions('experienceReq', mapSimple(categories.experiences));
    comboApi.setOptions(
      'salary',
      (categories.salaryRanges || []).map((item) => ({
        value: String(item.code ?? ''),
        label: tCategory(item.label ?? ''),
        searchText: String(item.label ?? ''),
      }))
    );
  };

  const renderSummary = () => {
    if (!summaryEl) return;
    const activeCount = countActiveFilters(filters);
    const total = pageMeta?.totalElements ?? jobs.length;
    summaryEl.innerHTML = `
      <span class="text-sm text-secondary">
        ${esc(t('home.foundJobs', { total }))}
      </span>
      ${
        activeCount > 0
          ? `<span class="badge badge-blue">
              ${icon('filter', 'icon-sm')}
              <span>${esc(t('home.activeFilters', { count: activeCount }))}</span>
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
          <div class="hero-stat-label">${esc(t('home.statOpenJobs'))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${esc(data.hiringCompanies)}</div>
          <div class="hero-stat-label">${esc(t('home.statCompanies'))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${esc(data.newJobsLast7Days)}</div>
          <div class="hero-stat-label">${esc(t('home.statNew7Days'))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${esc(data.activeIndustries)}</div>
          <div class="hero-stat-label">${esc(t('home.statIndustries'))}</div>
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
        location: filters.location.trim() || undefined,
        industryId: filters.industryId || undefined,
        industry: filters.industry.trim() || undefined,
        workType: filters.workType.trim() || undefined,
        experienceReq: filters.experienceReq.trim() || undefined,
        salaryRange: filters.salaryRange || undefined,
        salaryText: filters.salaryText.trim() || undefined,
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
          title: t('home.emptyTitle'),
          description: hasFilter
            ? t('home.emptyDescFiltered')
            : t('home.emptyDescDefault'),
          ctaLabel: hasFilter ? t('home.resetFilters') : '',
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
        summaryEl.innerHTML = `<span class="text-sm text-danger">${esc(t('home.loadErrorSummary'))}</span>`;
      }
      resultsBodyEl.innerHTML = renderErrorState({
        title: t('home.loadErrorTitle'),
        message: err?.message || t('common.loadErrorMsg'),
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

  // Sync initial URL query filters (e.g. from AI Chatbot) into DOM inputs before loading
  syncFormInputs();

  // Initial parallel fetch
  loadStats();
  loadCategories();
  loadSavedIds();
  loadJobs();

  // Deep link support: #/?job=123(&apply=1) or #/?company=2
  const deepJobId = Number(query?.get('job'));
  const deepAutoApply = query?.get('apply') === '1';
  const deepCompanyId = Number(query?.get('company'));
  if (Number.isInteger(deepJobId) && deepJobId > 0) {
    openJob(deepJobId, { autoApply: deepAutoApply });
  } else if (Number.isInteger(deepCompanyId) && deepCompanyId > 0) {
    openCompany(deepCompanyId);
  }

  return () => {
    isDisposed = true;
    clearTimeout(filterInputTimer);
    searchForm?.removeEventListener('submit', onFormSubmit);
    searchForm?.removeEventListener('change', onFilterChange);
    comboApi?.cleanup();
    unbindClicks();
    unbindPagination();
    cleanup();
  };
}
