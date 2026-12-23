import { apiClient, ApiError } from '../../core/apiClient.js';
import { getAuthState, ROLES } from '../../core/authStore.js';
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
import { getLocale, t } from '../../core/i18n.js';
import { renderDonutChart, renderMultiBarChart } from '../../components/charts.js';
import { toast } from '../../components/toast.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

const TAB_KEYS = ['users', 'jobs', 'applications', 'conversion'];

const DAYS_PER_CHART = 10;
const DAILY_PERIODS = ['TODAY', '7D', '30D', '90D', 'THIS_MONTH', 'THIS_QUARTER'];

function displayDate(date) {
  return date.split('-').reverse().join('/');
}

function renderDailyTable(days, mode) {
  const users = [['kpiUsers', 'totalUsers'], ['seriesSeekers', 'seekers'], ['seriesEmployers', 'employers']];
  const jobs = [['seriesJobsPosted', 'totalJobs'], ['seriesJobsApproved', 'approvedJobs']];
  const applications = [['seriesAppsSubmitted', 'totalApplications'], ['seriesAppsAccepted', 'acceptedApplications'],
    ['seriesAppsInterview', 'interviewApplications']];
  const conversion = [...applications, ['acceptPct', 'acceptPct'], ['interviewPct', 'interviewPct']];
  const columns = { users, jobs, applications, conversion }[mode] || [...users, ...jobs, ...applications];
  return `
    <section class="sv-panel mt-4">
      <h3 class="sv-panel-title">${esc(t('adminStats.dailyDetails'))}</h3>
      <p class="text-sm text-muted mb-3">${esc(t('adminStats.dailyNote'))}</p>
      <div class="table-wrap stats-daily-table">
        <table class="data-table">
          <thead><tr><th scope="col">${esc(t('adminStats.day'))}</th>
            ${columns.map(([key]) => `<th scope="col">${esc(t('adminStats.' + key))}</th>`).join('')}
          </tr></thead>
          <tbody>${[...days].reverse().map((day) => {
            const percent = (count) => day.totalApplications ? Math.round(count * 1000 / day.totalApplications) / 10 : 0;
            const values = { ...day, acceptPct: percent(day.acceptedApplications + day.interviewApplications),
              interviewPct: percent(day.interviewApplications) };
            return `<tr><th scope="row">${esc(displayDate(day.date))}</th>
              ${columns.map(([, field]) => `<td>${esc(values[field])}</td>`).join('')}</tr>`;
          }).join('')}</tbody>
        </table>
      </div>
    </section>`;
}

function getTabMeta(tabKey) {
  const map = {
    users: {
      key: 'users',
      label: t('adminStats.kpiUsers'),
      catLabel: t('adminStats.catUsers'),
      iconName: 'users',
      iconCls: 'sv-ic-u',
    },
    jobs: {
      key: 'jobs',
      label: t('adminStats.kpiJobs'),
      catLabel: t('adminStats.catJobs'),
      iconName: 'briefcase',
      iconCls: 'sv-ic-j',
    },
    applications: {
      key: 'applications',
      label: t('adminStats.kpiApps'),
      catLabel: t('adminStats.catApplications'),
      iconName: 'send',
      iconCls: 'sv-ic-a',
    },
    conversion: {
      key: 'conversion',
      label: t('adminStats.kpiRates'),
      catLabel: t('adminStats.catConversion'),
      iconName: 'barChart',
      iconCls: 'sv-ic-i',
    },
  };
  return map[tabKey] || map.users;
}

export function renderAdminStatsPage({ appRoot, query, navigate }) {
  const initialTab = query?.get('tab') || '';
  const activeTab = TAB_KEYS.includes(initialTab) ? initialTab : '';
  let activeCategory = activeTab || 'all';
  let lastStats = null;
  let chartOffset = 0;
  let requestId = 0;
  let appliedParams = new URLSearchParams();

  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.ADMIN,
    pageTitle: t('adminStats.pageTitle'),
    activePath: '/admin/stats',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <div id="stats-page-header"></div>

      <div class="card mb-5 no-print">
        <div class="card-body">
          <form id="stats-filter-form" class="stats-filter-grid" novalidate>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-period">${esc(t('adminStats.periodLabel'))}</label>
              <select id="stats-period" name="period" class="form-select">
                <option value="TODAY">${esc(t('adminStats.periodToday'))}</option>
                <option value="THIS_MONTH">${esc(t('adminStats.periodThisMonth'))}</option>
                <option value="THIS_QUARTER">${esc(t('adminStats.periodThisQuarter'))}</option>
                <option value="THIS_YEAR">${esc(t('adminStats.periodThisYear'))}</option>
                <option value="LAST_YEAR">${esc(t('adminStats.periodLastYear'))}</option>
                <option value="7D">${esc(t('adminStats.period7D'))}</option>
                <option value="30D">${esc(t('adminStats.period30D'))}</option>
                <option value="90D">${esc(t('adminStats.period90D'))}</option>
                <option value="12M" selected>${esc(t('adminStats.period12M'))}</option>
                <option value="ALL">${esc(t('adminStats.periodAll'))}</option>
              </select>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-from">${esc(t('adminStats.fromDateLabel'))}</label>
              <input type="date" id="stats-from" name="fromDate" class="form-control" />
              <div class="form-error hidden" data-error-for="fromDate"></div>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-to">${esc(t('adminStats.toDateLabel'))}</label>
              <input type="date" id="stats-to" name="toDate" class="form-control" />
              <div class="form-error hidden" data-error-for="toDate"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="stats-group">${esc(t('adminStats.groupBy'))}</label>
              <select id="stats-group" name="granularity" class="form-select">
                <option value="AUTO">${esc(t('adminStats.auto'))}</option>
                <option value="DAY">${esc(t('adminStats.day'))}</option>
                <option value="MONTH">${esc(t('adminStats.month'))}</option>
              </select>
            </div>
            <div class="form-group ${activeTab ? '' : 'hidden'}" id="stats-category-wrap" style="margin: 0;">
              <label class="form-label" for="stats-category">${esc(t('adminStats.dataCategoryLabel'))}</label>
              <select id="stats-category" name="category" class="form-select">
                <option value="all">${esc(t('adminStats.catAll'))}</option>
                <option value="users">${esc(t('adminStats.catUsers'))}</option>
                <option value="jobs">${esc(t('adminStats.catJobs'))}</option>
                <option value="applications">${esc(t('adminStats.catApplications'))}</option>
                <option value="conversion">${esc(t('adminStats.catConversion'))}</option>
              </select>
            </div>
            <div class="flex items-end gap-2 flex-wrap">
              <button type="submit" class="btn btn-primary btn-sm">
                ${icon('filter', 'icon-sm')}
                <span>${esc(t('common.apply'))}</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-stats-action="reset">
                ${esc(t('common.reset'))}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div id="admin-stats-body">
        ${renderSkeleton(6)}
      </div>
    `,
  });

  const headerWrap = $('#stats-page-header', mainEl);
  const form = $('#stats-filter-form', mainEl);
  const periodSelect = $('#stats-period', mainEl);
  const fromInput = $('#stats-from', mainEl);
  const toInput = $('#stats-to', mainEl);
  const catWrap = $('#stats-category-wrap', mainEl);
  const catSelect = $('#stats-category', mainEl);
  const bodyEl = $('#admin-stats-body', mainEl);

  const groupSelect = $('#stats-group', mainEl);
  for (const input of [periodSelect, fromInput, toInput, groupSelect]) {
    const value = query?.get(input.name);
    if (value && (input.type === 'date' || [...input.options].some((option) => option.value === value))) {
      input.value = value;
    }
  }

  const renderPageHeader = () => {
    if (!headerWrap) return;
    if (activeTab) {
      const meta = getTabMeta(activeTab);
      headerWrap.innerHTML = `
        <section class="page-header">
          <div>
            <h1>${esc(t('adminStats.detailHeading'))}</h1>
            <p class="page-header-subtitle">
              ${esc(t('adminStats.detailSub', { metric: meta.label }))}
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap no-print">
            <button type="button" class="sv-back" data-stats-action="back-overview">
              ${icon('arrowLeft', 'icon-sm')}
              <span>${esc(t('adminStats.backToOverview'))}</span>
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
              ${icon('printer', 'icon-sm')}
              <span>${esc(t('adminStats.printPdf'))}</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
              ${icon('download', 'icon-sm')}
              <span>${esc(t('adminStats.exportCsv'))}</span>
            </button>
          </div>
        </section>

        <div class="sv-tab-pills no-print">
          ${TAB_KEYS.map((key) => {
            const tab = getTabMeta(key);
            return `
              <button
                type="button"
                class="sv-tab-pill ${key === activeTab ? 'is-active' : ''}"
                data-stats-tab="${esc(key)}"
              >
                ${icon(tab.iconName, 'icon-sm')}
                <span>${esc(tab.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else {
      headerWrap.innerHTML = `
        <section class="page-header">
          <div>
            <h1>${esc(t('adminStats.heading'))}</h1>
            <p class="page-header-subtitle">
              ${esc(t('adminStats.subtitle'))}
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap no-print">
            <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
              ${icon('printer', 'icon-sm')}
              <span>${esc(t('adminStats.printPdf'))}</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
              ${icon('download', 'icon-sm')}
              <span>${esc(t('adminStats.exportCsv'))}</span>
            </button>
          </div>
        </section>
      `;
    }
  };

  const syncFilterVisibility = () => {
    if (catWrap) {
      catWrap.classList.toggle('hidden', !activeTab);
    }
    if (catSelect) {
      catSelect.value = activeTab ? activeCategory : 'all';
    }
  };

  const buildQueryParams = () => {
    const params = new URLSearchParams();
    const fromDate = fromInput?.value?.trim() || '';
    const toDate = toInput?.value?.trim() || '';
    if (fromDate || toDate) {
      if (fromDate) params.set('fromDate', fromDate);
      if (toDate) params.set('toDate', toDate);
    } else if (periodSelect?.value) {
      params.set('period', periodSelect.value);
    }
    const autoDaily = fromDate || toDate || DAILY_PERIODS.includes(periodSelect.value);
    if (groupSelect.value === 'DAY' || (groupSelect.value === 'AUTO' && autoDaily)) {
      params.set('granularity', 'DAY');
    } else if (groupSelect.value === 'MONTH') {
      params.set('granularity', 'MONTH');
    }
    return params;
  };

  const renderTrend = (title, labels, series, daily) => {
    const end = labels.length - chartOffset;
    const start = daily ? Math.max(0, end - DAYS_PER_CHART) : 0;
    const visible = series.map((item) => ({ ...item, values: item.values.slice(start, end) }));
    return `
      <h3 class="sv-panel-title">${esc(title)}</h3>
      ${daily && labels.length > DAYS_PER_CHART ? `
        <div class="flex items-center gap-2 flex-wrap mb-3">
          <button type="button" class="btn btn-secondary btn-sm no-print" data-stats-action="earlier" ${start === 0 ? 'disabled' : ''}>${esc(t('adminStats.earlier'))}</button>
          <span class="text-sm">${esc(labels[start])} → ${esc(labels[end - 1])}</span>
          <button type="button" class="btn btn-secondary btn-sm no-print" data-stats-action="later" ${chartOffset === 0 ? 'disabled' : ''}>${esc(t('adminStats.later'))}</button>
        </div>` : ''}
      ${renderMultiBarChart(labels.slice(start, end), visible, { ariaLabel: title })}`;
  };

  const renderOverviewMode = (data, detailed, labels, daily) => {
    const overviewSeries = [
      { label: t('adminStats.seriesJobsPosted'), color: '#059669', values: detailed.map((d) => d.totalJobs) },
      { label: t('adminStats.seriesAppsSubmitted'), color: '#1d4ed8', values: detailed.map((d) => d.totalApplications) },
      { label: t('adminStats.seriesAppsInterview'), color: '#7c3aed', values: detailed.map((d) => d.interviewApplications) },
    ];

    const activeJobPct = Math.min(100, Math.max(0, Number(data.activeJobRatePercent) || 0));
    const interviewPct = Math.min(100, Math.max(0, Number(data.interviewRatePercent) || 0));
    const avgAppVal = Number(data.avgApplicationsPerJob) || 0;
    const avgAppBarPct = Math.min(100, Math.round(avgAppVal * 20));

    const kpiCards = [
      {
        tab: 'users',
        label: t('adminStats.kpiUsers'),
        value: data.totalUsers,
        sub: t('adminStats.kpiUsersSub', {
          seekers: data.totalSeekers,
          employers: data.totalEmployers,
          verified: data.verifiedEmployers,
        }),
        iconName: 'users',
        iconCls: 'sv-ic-u',
      },
      {
        tab: 'jobs',
        label: t('adminStats.kpiJobs'),
        value: data.totalJobs,
        sub: t('adminStats.kpiJobsSub', {
          approved: data.approvedJobs,
          pending: data.pendingJobs,
        }),
        iconName: 'briefcase',
        iconCls: 'sv-ic-j',
      },
      {
        tab: 'applications',
        label: t('adminStats.kpiApps'),
        value: data.totalApplications,
        sub: t('adminStats.kpiAppsSub', {
          accepted: data.acceptedApplications,
          interview: data.interviewApplications,
        }),
        iconName: 'send',
        iconCls: 'sv-ic-a',
      },
      {
        tab: 'conversion',
        label: t('adminStats.kpiRates'),
        value: `${data.acceptRatePercent}% / ${data.interviewRatePercent}%`,
        sub: t('adminStats.kpiRatesSub', { from: data.fromDate, to: data.toDate }),
        iconName: 'barChart',
        iconCls: 'sv-ic-i',
      },
    ];

    return `
      <section class="sv-ov-sec">
        <div class="sv-sec-head">
          <div>
            <h2 class="sv-sec-title">${esc(t('adminStats.overviewTitle'))}</h2>
            <p class="sv-sec-sub">${esc(t('adminStats.overviewSub', { from: data.fromDate, to: data.toDate }))}</p>
          </div>
        </div>

        <div class="sv-kpi-strip">
          <div class="sv-kpi">
            <span class="sv-kpi-l">${esc(t('adminStats.activeJobRateLabel'))}</span>
            <div class="sv-kpi-v">
              <b>${esc(activeJobPct)}%</b>
              <span class="text-xs text-muted">${esc(t('adminStats.activeJobRateSub', { active: data.activeOpenJobs ?? data.approvedJobs, total: data.totalJobs }))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${activeJobPct}%;background:#059669"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${esc(t('adminStats.interviewRateLabel'))}</span>
            <div class="sv-kpi-v">
              <b>${esc(interviewPct)}%</b>
              <span class="text-xs text-muted">${esc(t('adminStats.interviewRateSub', { interview: data.interviewApplications, total: data.totalApplications }))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${interviewPct}%;background:#7c3aed"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${esc(t('adminStats.avgAppsLabel'))}</span>
            <div class="sv-kpi-v">
              <b>${esc(avgAppVal)}</b>
              <span class="text-xs text-muted">${esc(t('adminStats.avgAppsSub'))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${avgAppBarPct}%;background:#1d4ed8"></i></div>
          </div>
        </div>

        <div class="sv-res">
          <div class="sv-panel">
            ${renderTrend(t(daily ? 'adminStats.dailyActivityTitle' : 'adminStats.monthlyActivityTitle'), labels, overviewSeries, daily)}
          </div>

          <div class="sv-panel">
            <h3 class="sv-panel-title">${esc(t('adminStats.appBreakdownTitle'))}</h3>
            ${renderDonutChart(data.applicationStatusBreakdown, { centerLabel: t('adminStats.appBreakdownCenter') })}
          </div>
        </div>
      </section>

      <section class="sv-detail-sec">
        <div class="sv-sec-head">
          <div>
            <h2 class="sv-sec-title">${esc(t('adminStats.detailSectionTitle'))}</h2>
            <p class="sv-sec-sub">${esc(t('adminStats.detailSectionSub'))}</p>
          </div>
        </div>

        <div class="sv-grid-4">
          ${kpiCards
            .map(
              (card) => `
            <div
              class="sv-card"
              role="button"
              tabindex="0"
              data-open-stat-tab="${esc(card.tab)}"
            >
              <div class="sv-card-top">
                <span class="sv-ic ${esc(card.iconCls)}">${icon(card.iconName, 'icon-sm')}</span>
                <span class="sv-more">${esc(t('adminStats.viewDetailHint'))}</span>
              </div>
              <div class="sv-l">${esc(card.label)}</div>
              <div class="sv-n">${esc(card.value)}</div>
              <div class="sv-sub">${esc(card.sub)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `;
  };

  const renderDetailMode = (data, detailed, labels, daily, mode) => {
    let barTitle = '';
    let barSeries = [];
    let pieTitle = '';
    let pieSlices = [];
    let pieCenter = '';

    if (mode === 'jobs') {
      barTitle = t(daily ? 'adminStats.dailyJobs' : 'adminStats.tabJobsBarTitle');
      barSeries = [
        { label: t('adminStats.seriesJobsPosted'), color: '#1d4ed8', values: detailed.map((d) => d.totalJobs) },
        { label: t('adminStats.seriesJobsApproved'), color: '#059669', values: detailed.map((d) => d.approvedJobs) },
      ];
      pieTitle = t('adminStats.tabJobsPieTitle');
      pieSlices = data.jobStatusBreakdown || [];
      pieCenter = t('adminStats.jobBreakdownCenter');
    } else if (mode === 'applications') {
      barTitle = t(daily ? 'adminStats.dailyApplications' : 'adminStats.tabAppsBarTitle');
      barSeries = [
        { label: t('adminStats.seriesAppsSubmitted'), color: '#1d4ed8', values: detailed.map((d) => d.totalApplications) },
        { label: t('adminStats.seriesAppsAccepted'), color: '#059669', values: detailed.map((d) => d.acceptedApplications) },
        { label: t('adminStats.seriesAppsInterview'), color: '#7c3aed', values: detailed.map((d) => d.interviewApplications) },
      ];
      pieTitle = t('adminStats.tabAppsPieTitle');
      pieSlices = data.applicationStatusBreakdown || [];
      pieCenter = t('adminStats.appBreakdownCenter');
    } else if (mode === 'conversion') {
      barTitle = t(daily ? 'adminStats.dailyConversion' : 'adminStats.tabConvBarTitle');
      barSeries = [
        { label: t('adminStats.seriesAppsSubmitted'), color: '#64748b', values: detailed.map((d) => d.totalApplications) },
        { label: t('adminStats.seriesAppsAccepted'), color: '#059669', values: detailed.map((d) => d.acceptedApplications) },
        { label: t('adminStats.seriesAppsInterview'), color: '#7c3aed', values: detailed.map((d) => d.interviewApplications) },
      ];
      pieTitle = t('adminStats.tabConvPieTitle');
      pieSlices = data.applicationStatusBreakdown || [];
      pieCenter = `${data.acceptRatePercent}%`;
    } else {
      barTitle = t(daily ? 'adminStats.dailyUsers' : 'adminStats.tabUsersBarTitle');
      barSeries = [
        { label: t('adminStats.seriesSeekers'), color: '#1d4ed8', values: detailed.map((d) => d.seekers) },
        { label: t('adminStats.seriesEmployers'), color: '#0f766e', values: detailed.map((d) => d.employers) },
      ];
      pieTitle = t('adminStats.tabUsersPieTitle');
      pieSlices = data.userRoleBreakdown || [];
      pieCenter = t('adminStats.tabUsersPieCenter');
    }

    return `
      <div class="sv-res">
        <div class="sv-panel">
          ${renderTrend(`${barTitle} (${data.fromDate} → ${data.toDate})`, labels, barSeries, daily)}
        </div>

        <div class="sv-panel">
          <h3 class="sv-panel-title">${esc(pieTitle)}</h3>
          ${renderDonutChart(pieSlices, { centerLabel: pieCenter })}
        </div>
      </div>
    `;
  };

  const renderStats = (data) => {
    if (!bodyEl || !data) return;
    lastStats = data;
    const daily = Boolean(data.detailedDailySeries?.length);
    const detailed = daily ? data.detailedDailySeries : data.detailedMonthlySeries;
    const labels = detailed.map((point) => daily ? displayDate(point.date) : point.month);
    const mode = activeCategory === 'all' ? activeTab : activeCategory;
    const render = activeTab ? renderDetailMode : renderOverviewMode;
    bodyEl.innerHTML = render(data, detailed, labels, daily, mode) + (daily ? renderDailyTable(detailed, mode) : '');
  };

  const openTab = (tabKey) => {
    const params = new URLSearchParams(appliedParams);
    if (TAB_KEYS.includes(tabKey)) params.set('tab', tabKey);
    navigate(`/admin/stats?${params}`);
  };

  const loadStats = async () => {
    clearFieldErrors(form);
    const fromVal = fromInput?.value?.trim() || '';
    const toVal = toInput?.value?.trim() || '';
    if (fromVal && toVal && fromVal > toVal) {
      showFieldErrors(form, {
        fromDate: t('adminStats.invalidFromDate'),
        toDate: t('adminStats.invalidToDate'),
      });
      return;
    }

    const id = ++requestId;
    lastStats = null;
    if (bodyEl) bodyEl.innerHTML = renderSkeleton(6);
    try {
      const params = buildQueryParams();
      const automatic = groupSelect.value === 'AUTO';
      const q = params.toString();
      const res = await apiClient.get(`/admin/stats${q ? `?${q}` : ''}`);
      if (id !== requestId) return;
      appliedParams = new URLSearchParams(params);
      if (automatic) appliedParams.delete('granularity');
      const routeParams = new URLSearchParams(appliedParams);
      if (activeTab) routeParams.set('tab', activeTab);
      if (window.location.hash.split('?')[0] === '#/admin/stats') {
        window.history.replaceState(window.history.state, '', `#/admin/stats?${routeParams}`);
      }
      chartOffset = 0;
      renderStats(res?.data);
    } catch (err) {
      if (id !== requestId) return;
      if (err instanceof ApiError && err.errors && Object.keys(err.errors).length > 0) {
        showFieldErrors(form, err.errors);
      }
      if (bodyEl) {
        bodyEl.innerHTML = renderErrorState({
          title: t('adminStats.loadErrorTitle'),
          message: err?.message || t('common.loadErrorMsg'),
          retryAttr: 'data-stats-action="retry"',
        });
      }
    }
  };

  const exportCsv = async (btn) => {
    setButtonLoading(btn, true, t('common.exporting'));
    try {
      const q = buildQueryParams().toString();
      const token = getAuthState().accessToken;
      const headers = { 'Accept-Language': getLocale() };
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch(`/api/v1/admin/stats/export${q ? `?${q}` : ''}`, {
        method: 'GET',
        credentials: 'include',
        headers,
      });
      if (!res.ok) {
        throw new Error(t('adminStats.exportError'));
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jobweb-stats-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success(t('adminStats.exportSuccess'));
    } catch (err) {
      toast.error(err?.message || t('adminStats.exportError'));
    } finally {
      setButtonLoading(btn, false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (catSelect) activeCategory = catSelect.value || 'all';
    loadStats();
  };

  const onPeriodChange = () => {
    if (fromInput) fromInput.value = '';
    if (toInput) toInput.value = '';
    loadStats();
  };

  const onCategoryChange = () => {
    activeCategory = catSelect?.value || 'all';
    if (lastStats && activeTab) {
      renderStats(lastStats);
    }
  };

  const onCardKeyDown = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target instanceof Element ? e.target.closest('[data-open-stat-tab]') : null;
    if (!card) return;
    e.preventDefault();
    openTab(card.getAttribute('data-open-stat-tab') || '');
  };

  renderPageHeader();
  syncFilterVisibility();

  form?.addEventListener('submit', onSubmit);
  groupSelect.addEventListener('change', loadStats);
  periodSelect?.addEventListener('change', onPeriodChange);
  catSelect?.addEventListener('change', onCategoryChange);
  mainEl.addEventListener('keydown', onCardKeyDown);

  const unbindActions = delegate(mainEl, 'click', '[data-stats-action]', (_, btn) => {
    const action = btn.getAttribute('data-stats-action');
    if (action === 'earlier' || action === 'later') {
      chartOffset += action === 'earlier' ? DAYS_PER_CHART : -DAYS_PER_CHART;
      renderStats(lastStats);
    } else if (action === 'retry') {
      loadStats();
    } else if (action === 'reset') {
      groupSelect.value = 'AUTO';
      if (periodSelect) periodSelect.value = '12M';
      if (fromInput) fromInput.value = '';
      if (toInput) toInput.value = '';
      activeCategory = activeTab || 'all';
      if (catSelect) catSelect.value = activeCategory;
      loadStats();
    } else if (action === 'print') {
      window.print();
    } else if (action === 'export-csv') {
      exportCsv(btn instanceof HTMLButtonElement ? btn : null);
    } else if (action === 'back-overview') {
      openTab('');
    }
  });

  const unbindCardClick = delegate(mainEl, 'click', '[data-open-stat-tab]', (_, el) => {
    openTab(el.getAttribute('data-open-stat-tab') || '');
  });

  const unbindTabPill = delegate(mainEl, 'click', '[data-stats-tab]', (_, el) => {
    openTab(el.getAttribute('data-stats-tab') || '');
  });

  loadStats();

  return () => {
    requestId++;
    form?.removeEventListener('submit', onSubmit);
    groupSelect.removeEventListener('change', loadStats);
    periodSelect?.removeEventListener('change', onPeriodChange);
    catSelect?.removeEventListener('change', onCategoryChange);
    mainEl.removeEventListener('keydown', onCardKeyDown);
    unbindActions();
    unbindCardClick();
    unbindTabPill();
    cleanup();
  };
}
