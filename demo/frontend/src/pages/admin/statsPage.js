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
import { renderDonutChart, renderMonthlyBarChart } from '../../components/charts.js';
import { toast } from '../../components/toast.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

export function renderAdminStatsPage({ appRoot, navigate }) {
  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.ADMIN,
    pageTitle: 'Thống kê Hệ thống',
    activePath: '/admin/stats',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Thống kê &amp; Phân tích Hệ thống</h1>
          <p class="page-header-subtitle">
            Theo dõi KPI tổng quan, tỷ lệ tiếp nhận &amp; phỏng vấn, xu hướng 12 tháng và xuất báo cáo CSV / PDF.
          </p>
        </div>
        <div class="flex items-center gap-2 flex-wrap no-print">
          <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
            ${icon('printer', 'icon-sm')}
            <span>In PDF</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
            ${icon('download', 'icon-sm')}
            <span>Xuất CSV (Excel)</span>
          </button>
        </div>
      </section>

      <div class="card mb-5 no-print">
        <div class="card-body">
          <form id="stats-filter-form" class="stats-filter-grid" novalidate>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-period">Kỳ thống kê nhanh</label>
              <select id="stats-period" name="period" class="form-select">
                <option value="7D">7 ngày gần nhất</option>
                <option value="30D">30 ngày gần nhất</option>
                <option value="90D">90 ngày gần nhất</option>
                <option value="12M" selected>12 tháng gần nhất</option>
                <option value="ALL">Toàn thời gian</option>
              </select>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-from">Từ ngày (tùy chọn)</label>
              <input type="date" id="stats-from" name="fromDate" class="form-control" />
              <div class="form-error hidden" data-error-for="fromDate"></div>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-to">Đến ngày (tùy chọn)</label>
              <input type="date" id="stats-to" name="toDate" class="form-control" />
              <div class="form-error hidden" data-error-for="toDate"></div>
            </div>
            <div class="flex items-end gap-2">
              <button type="submit" class="btn btn-primary btn-sm">
                ${icon('filter', 'icon-sm')}
                <span>Áp dụng</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-stats-action="reset">
                Đặt lại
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

  const form = $('#stats-filter-form', mainEl);
  const periodSelect = $('#stats-period', mainEl);
  const fromInput = $('#stats-from', mainEl);
  const toInput = $('#stats-to', mainEl);
  const bodyEl = $('#admin-stats-body', mainEl);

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
    return params;
  };

  const renderStats = (data) => {
    if (!bodyEl || !data) return;
    const kpis = [
      {
        label: 'Tổng người dùng mới',
        value: data.totalUsers,
        sub: `${data.totalSeekers} Ứng viên · ${data.totalEmployers} NTD (${data.verifiedEmployers} xác minh)`,
        iconName: 'users',
      },
      {
        label: 'Tổng tin tuyển dụng',
        value: data.totalJobs,
        sub: `${data.approvedJobs} đang tuyển · ${data.pendingJobs} chờ duyệt`,
        iconName: 'briefcase',
      },
      {
        label: 'Tổng hồ sơ ứng tuyển',
        value: data.totalApplications,
        sub: `${data.acceptedApplications} phù hợp · ${data.interviewApplications} phỏng vấn`,
        iconName: 'send',
      },
      {
        label: 'Tỷ lệ tiếp nhận / Phỏng vấn',
        value: `${data.acceptRatePercent}% / ${data.interviewRatePercent}%`,
        sub: `Khoảng: ${data.fromDate} → ${data.toDate}`,
        iconName: 'barChart',
      },
    ];

    bodyEl.innerHTML = `
      <div class="stat-grid mb-5">
        ${kpis
          .map(
            (k) => `
          <div class="stat-card">
            <div class="stat-card-head">
              <span class="stat-card-label">${esc(k.label)}</span>
              <span class="stat-card-icon">${icon(k.iconName, 'icon-sm')}</span>
            </div>
            <div class="stat-card-value">${esc(k.value)}</div>
            <div class="text-xs text-muted mt-1">${esc(k.sub)}</div>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
            <h3 style="margin: 0; font-size: 1rem;">Xu hướng Tin tuyển dụng &amp; Hồ sơ 12 tháng</h3>
            <span class="text-xs text-muted">Đơn vị: số lượng bản ghi theo tháng</span>
          </div>
          ${renderMonthlyBarChart(data.monthlySeries)}
        </div>
      </div>

      <div class="charts-donut-grid">
        <div class="card">
          <div class="card-body">
            <h3 style="margin: 0 0 1rem; font-size: 1rem;">Cơ cấu Trạng thái Tin tuyển dụng</h3>
            ${renderDonutChart(data.jobStatusBreakdown, { centerLabel: 'Tin tuyển dụng' })}
          </div>
        </div>
        <div class="card">
          <div class="card-body">
            <h3 style="margin: 0 0 1rem; font-size: 1rem;">Cơ cấu Trạng thái Hồ sơ Ứng tuyển</h3>
            ${renderDonutChart(data.applicationStatusBreakdown, { centerLabel: 'Hồ sơ' })}
          </div>
        </div>
      </div>
    `;
  };

  const loadStats = async () => {
    clearFieldErrors(form);
    const fromVal = fromInput?.value?.trim() || '';
    const toVal = toInput?.value?.trim() || '';
    if (fromVal && toVal && fromVal > toVal) {
      showFieldErrors(form, {
        fromDate: 'Ngày bắt đầu không được lớn hơn ngày kết thúc.',
        toDate: 'Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.',
      });
      return;
    }

    if (bodyEl) bodyEl.innerHTML = renderSkeleton(6);
    try {
      const q = buildQueryParams().toString();
      const res = await apiClient.get(`/admin/stats${q ? `?${q}` : ''}`);
      renderStats(res?.data);
    } catch (err) {
      if (err instanceof ApiError && err.errors && Object.keys(err.errors).length > 0) {
        showFieldErrors(form, err.errors);
      }
      if (bodyEl) {
        bodyEl.innerHTML = renderErrorState({
          title: 'Không thể tải dữ liệu thống kê',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-stats-action="retry"',
        });
      }
    }
  };

  const exportCsv = async (btn) => {
    setButtonLoading(btn, true, 'Đang xuất...');
    try {
      const q = buildQueryParams().toString();
      const token = getAuthState().accessToken;
      const res = await fetch(`/api/v1/admin/stats/export${q ? `?${q}` : ''}`, {
        method: 'GET',
        credentials: 'include',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) {
        throw new Error('Không thể xuất tệp CSV thống kê.');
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
      toast.success('Đã tải xuống báo cáo CSV chuẩn UTF-8 cho Excel.');
    } catch (err) {
      toast.error(err?.message || 'Xuất CSV thất bại.');
    } finally {
      setButtonLoading(btn, false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    loadStats();
  };

  const onPeriodChange = () => {
    if (fromInput) fromInput.value = '';
    if (toInput) toInput.value = '';
    loadStats();
  };

  form?.addEventListener('submit', onSubmit);
  periodSelect?.addEventListener('change', onPeriodChange);

  const unbind = delegate(mainEl, 'click', '[data-stats-action]', (_, btn) => {
    const action = btn.getAttribute('data-stats-action');
    if (action === 'retry') {
      loadStats();
    } else if (action === 'reset') {
      if (periodSelect) periodSelect.value = '12M';
      if (fromInput) fromInput.value = '';
      if (toInput) toInput.value = '';
      loadStats();
    } else if (action === 'print') {
      window.print();
    } else if (action === 'export-csv') {
      exportCsv(btn instanceof HTMLButtonElement ? btn : null);
    }
  });

  loadStats();

  return () => {
    form?.removeEventListener('submit', onSubmit);
    periodSelect?.removeEventListener('change', onPeriodChange);
    unbind();
    cleanup();
  };
}
