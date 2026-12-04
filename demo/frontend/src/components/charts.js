import { esc } from '../core/dom.js';
import { t } from '../core/i18n.js';

const SLATE_BLUE_PALETTE = [
  '#1d4ed8', // Corporate Blue
  '#059669', // Emerald
  '#d97706', // Amber
  '#dc2626', // Red
  '#64748b', // Slate
  '#334155', // Dark Slate
];

/**
 * Render a responsive multi-series grouped SVG Bar Chart (2 to 3 series) with summary legend.
 * @param {string[]} months
 * @param {Array<{ label: string, color: string, values: number[] }>} seriesList
 * @param {{ ariaLabel?: string }} [options]
 * @returns {string}
 */
export function renderMultiBarChart(months = [], seriesList = [], { ariaLabel = 'Biểu đồ theo tháng' } = {}) {
  const labels = Array.isArray(months) ? months : [];
  const series = Array.isArray(seriesList) ? seriesList.filter((s) => s && Array.isArray(s.values)) : [];
  if (labels.length === 0 || series.length === 0) {
    return `<p class="text-sm text-muted">${esc(t('common.noData'))}</p>`;
  }

  const width = 760;
  const height = 270;
  const padLeft = 42;
  const padRight = 16;
  const padTop = 20;
  const padBottom = 36;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allVals = series.flatMap((s) => s.values.map((v) => Number(v) || 0));
  const maxVal = Math.max(4, ...allVals);
  const niceMax = Math.ceil(maxVal / 4) * 4;
  const stepX = plotW / labels.length;
  const barW = Math.max(5, Math.min(15, (stepX * 0.72) / series.length));

  const gridLines = [0, 0.25, 0.5, 0.75, 1]
    .map((ratio) => {
      const y = padTop + plotH * (1 - ratio);
      const val = Math.round(niceMax * ratio);
      return `
        <line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - padRight}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
        <text x="${padLeft - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${val}</text>
      `;
    })
    .join('');

  const bars = labels
    .map((rawMonth, idx) => {
      const groupStart = padLeft + stepX * idx + (stepX - barW * series.length) / 2;
      const shortMonth = String(rawMonth || '').replace(/^(\d{2})\/\d{2}(\d{2})$/, '$1/$2') || String(rawMonth || '');
      const cx = padLeft + stepX * idx + stepX / 2;

      const rects = series
        .map((s, sIdx) => {
          const v = Number(s.values[idx]) || 0;
          const h = (v / niceMax) * plotH;
          const y = padTop + plotH - h;
          const x = groupStart + sIdx * barW;
          return `
            <rect
              x="${x.toFixed(1)}"
              y="${y.toFixed(1)}"
              width="${Math.max(2, barW - 1.5).toFixed(1)}"
              height="${Math.max(0, h).toFixed(1)}"
              rx="2.5"
              fill="${esc(s.color)}"
            >
              <title>${esc(s.label)} (${esc(rawMonth)}): ${v}</title>
            </rect>
            ${
              v > 0
                ? `<text x="${(x + Math.max(2, barW - 1.5) / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#334155">${v}</text>`
                : ''
            }
          `;
        })
        .join('');

      return `
        <g>
          ${rects}
          <text x="${cx.toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="10.5" fill="#64748b">${esc(shortMonth)}</text>
        </g>
      `;
    })
    .join('');

  const legendHtml = series
    .map((s) => {
      const sum = s.values.reduce((acc, v) => acc + (Number(v) || 0), 0);
      return `
        <span class="sv-lg-item">
          <i class="sv-dot" style="background:${esc(s.color)}"></i>
          <span>${esc(s.label)}:</span>
          <b>${esc(sum)}</b>
        </span>
      `;
    })
    .join('');

  return `
    <div class="chart-wrap">
      <div class="sv-lg">${legendHtml}</div>
      <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(ariaLabel)}">
        ${gridLines}
        ${bars}
      </svg>
    </div>
  `;
}

/**
 * Render a clean, responsive grouped SVG Bar Chart (Jobs vs Applications over 12 months).
 * @param {Array<{ month: string, jobs: number, applications: number, users?: number }>} series
 * @returns {string}
 */
export function renderMonthlyBarChart(series = []) {
  const list = Array.isArray(series) ? series : [];
  if (list.length === 0) {
    return '<p class="text-sm text-muted">Chưa có dữ liệu chuỗi thời gian.</p>';
  }

  const width = 760;
  const height = 260;
  const padLeft = 42;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(
    4,
    ...list.map((d) => Math.max(Number(d.jobs) || 0, Number(d.applications) || 0))
  );
  const niceMax = Math.ceil(maxVal / 4) * 4;
  const stepX = plotW / list.length;
  const barW = Math.max(6, Math.min(18, stepX * 0.32));

  const gridLines = [0, 0.25, 0.5, 0.75, 1]
    .map((ratio) => {
      const y = padTop + plotH * (1 - ratio);
      const val = Math.round(niceMax * ratio);
      return `
        <line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - padRight}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
        <text x="${padLeft - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${val}</text>
      `;
    })
    .join('');

  const bars = list
    .map((item, idx) => {
      const cx = padLeft + stepX * idx + stepX / 2;
      const jobsVal = Number(item.jobs) || 0;
      const appsVal = Number(item.applications) || 0;
      const jobsH = (jobsVal / niceMax) * plotH;
      const appsH = (appsVal / niceMax) * plotH;
      const jobsY = padTop + plotH - jobsH;
      const appsY = padTop + plotH - appsH;
      const rawMonth = String(item.month || '');
      const shortMonth = rawMonth.replace(/^(\d{2})\/\d{2}(\d{2})$/, '$1/$2') || rawMonth;

      return `
        <g>
          <rect
            x="${(cx - barW - 2).toFixed(1)}"
            y="${jobsY.toFixed(1)}"
            width="${barW.toFixed(1)}"
            height="${Math.max(0, jobsH).toFixed(1)}"
            rx="3"
            fill="#1d4ed8"
          >
            <title>${esc(item.month)} — Tin tuyển dụng: ${jobsVal}</title>
          </rect>
          <rect
            x="${(cx + 2).toFixed(1)}"
            y="${appsY.toFixed(1)}"
            width="${barW.toFixed(1)}"
            height="${Math.max(0, appsH).toFixed(1)}"
            rx="3"
            fill="#059669"
          >
            <title>${esc(item.month)} — Hồ sơ ứng tuyển: ${appsVal}</title>
          </rect>
          <text
            x="${cx.toFixed(1)}"
            y="${height - 14}"
            text-anchor="middle"
            font-size="10.5"
            fill="#64748b"
          >${esc(shortMonth)}</text>
        </g>
      `;
    })
    .join('');

  return `
    <div class="chart-wrap">
      <div class="chart-legend mb-3">
        <span class="chart-legend-item"><span class="chart-dot" style="background: #1d4ed8"></span>Tin tuyển dụng</span>
        <span class="chart-legend-item"><span class="chart-dot" style="background: #059669"></span>Hồ sơ ứng tuyển</span>
      </div>
      <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Biểu đồ 12 tháng">
        ${gridLines}
        ${bars}
      </svg>
    </div>
  `;
}

/**
 * Render an SVG Donut Chart with legend.
 * @param {Array<{ code: string, label: string, count: number }>} slices
 * @param {{ centerLabel?: string }} [options]
 * @returns {string}
 */
export function renderDonutChart(slices = [], { centerLabel = 'Tổng' } = {}) {
  const list = Array.isArray(slices) ? slices : [];
  const total = list.reduce((sum, s) => sum + (Number(s.count) || 0), 0);

  const radius = 58;
  const strokeWidth = 20;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  const segments =
    total === 0
      ? `<circle cx="80" cy="80" r="${radius}" fill="none" stroke="#e2e8f0" stroke-width="${strokeWidth}" />`
      : list
          .map((item, idx) => {
            const val = Number(item.count) || 0;
            if (val <= 0) return '';
            const pct = val / total;
            const dash = pct * circumference;
            const offset = -cumulative * circumference;
            cumulative += pct;
            const color = SLATE_BLUE_PALETTE[idx % SLATE_BLUE_PALETTE.length];
            return `
              <circle
                cx="80"
                cy="80"
                r="${radius}"
                fill="none"
                stroke="${color}"
                stroke-width="${strokeWidth}"
                stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}"
                stroke-dashoffset="${offset.toFixed(2)}"
                transform="rotate(-90 80 80)"
              >
                <title>${esc(item.label)}: ${val} (${Math.round(pct * 100)}%)</title>
              </circle>
            `;
          })
          .join('');

  const legend = list
    .map((item, idx) => {
      const val = Number(item.count) || 0;
      const pct = total > 0 ? Math.round((val / total) * 100) : 0;
      const color = SLATE_BLUE_PALETTE[idx % SLATE_BLUE_PALETTE.length];
      return `
        <div class="donut-legend-row">
          <span class="donut-legend-left">
            <span class="chart-dot" style="background: ${color}"></span>
            <span>${esc(item.label)}</span>
          </span>
          <span class="donut-legend-val"><strong>${esc(val)}</strong> <span class="text-muted">(${pct}%)</span></span>
        </div>
      `;
    })
    .join('');

  return `
    <div class="donut-layout">
      <svg class="donut-svg" viewBox="0 0 160 160" role="img" aria-label="${esc(centerLabel)}">
        ${segments}
        <text x="80" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">${total}</text>
        <text x="80" y="96" text-anchor="middle" font-size="11" fill="#64748b">${esc(centerLabel)}</text>
      </svg>
      <div class="donut-legend">
        ${legend}
      </div>
    </div>
  `;
}
