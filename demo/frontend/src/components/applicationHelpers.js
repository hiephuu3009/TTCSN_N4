import { esc, safeAssetUrl } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { getLocale, t, tAppStatus } from '../core/i18n.js';
import { openCvPreviewModal } from './cvRenderer.js';
import { toast } from './toast.js';

export const APPLICATION_STATUS_META = Object.freeze({
  SUBMITTED: { label: 'Đã nộp', cls: 'badge-blue' },
  REVIEWING: { label: 'Đang xem xét', cls: 'badge-amber' },
  ACCEPTED: { label: 'Phù hợp', cls: 'badge-green' },
  INTERVIEW: { label: 'Phỏng vấn', cls: 'badge-blue' },
  HIRED: { label: 'Đã tuyển', cls: 'badge-green' },
  REJECTED: { label: 'Từ chối', cls: 'badge-red' },
  WITHDRAWN: { label: 'Đã rút hồ sơ', cls: 'badge-slate' },
});

export const APPLICATION_STATUS_ORDER = [
  'SUBMITTED',
  'REVIEWING',
  'ACCEPTED',
  'INTERVIEW',
  'HIRED',
  'REJECTED',
  'WITHDRAWN',
];

export function renderApplicationStatusBadge(status) {
  const meta = APPLICATION_STATUS_META[status] || { label: status || '—', cls: 'badge-slate' };
  const label = APPLICATION_STATUS_META[status] ? tAppStatus(status) : meta.label;
  return `<span class="badge ${esc(meta.cls)}">${esc(label)}</span>`;
}

export function formatDateTimeVn(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat(getLocale() === 'en' ? 'en-US' : 'vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function toDateTimeLocalValue(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function renderInterviewBox(interviewTime, interviewLocation) {
  if (!interviewTime && !interviewLocation) return '';
  return `
    <div class="interview-box">
      <div class="interview-box-head">
        ${icon('calendar', 'icon-sm')}
        <span>${esc(t('applications.interviewBoxTitle'))}</span>
      </div>
      <div class="interview-box-grid">
        ${
          interviewTime
            ? `
          <div class="interview-box-row">
            <span class="text-xs text-muted">${esc(t('applications.interviewTime'))}</span>
            <strong>${esc(formatDateTimeVn(interviewTime))}</strong>
          </div>
        `
            : ''
        }
        ${
          interviewLocation
            ? `
          <div class="interview-box-row">
            <span class="text-xs text-muted">${esc(t('applications.interviewLocation'))}</span>
            <strong>${esc(interviewLocation)}</strong>
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;
}

export function renderApplicationTimeline(histories) {
  const list = Array.isArray(histories) ? histories : [];
  if (list.length === 0) {
    return `<p class="text-sm text-muted">${esc(t('applications.timelineEmpty'))}</p>`;
  }

  return `
    <ol class="ats-timeline">
      ${list
        .map((item, idx) => {
          const isLast = idx === list.length - 1;
          const toMeta = APPLICATION_STATUS_META[item.toStatus] || { label: item.toStatus, cls: 'badge-slate' };
          const toLabel = APPLICATION_STATUS_META[item.toStatus] ? tAppStatus(item.toStatus) : toMeta.label;
          return `
            <li class="ats-timeline-item ${isLast ? 'is-latest' : ''}">
              <span class="ats-timeline-dot" aria-hidden="true"></span>
              <div class="ats-timeline-card">
                <div class="ats-timeline-head">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${esc(toMeta.cls)}">${esc(toLabel)}</span>
                    ${item.actorName ? `<span class="text-xs text-muted">${esc(t('common.byActor'))} <strong>${esc(item.actorName)}</strong></span>` : ''}
                  </div>
                  <span class="text-xs text-muted">${esc(formatDateTimeVn(item.createdAt))}</span>
                </div>
                ${item.note ? `<p class="ats-timeline-note">${esc(item.note)}</p>` : ''}
              </div>
            </li>
          `;
        })
        .join('')}
    </ol>
  `;
}

/**
 * Open a frozen CV Snapshot (either ONLINE A4 modal or UPLOAD file in new tab).
 * @param {object} snapshot
 */
export function openCvSnapshotViewer(snapshot) {
  if (!snapshot) {
    toast.warning(t('cv.snapshotMissing'));
    return;
  }

  if (snapshot.cvType === 'UPLOAD') {
    const safeUrl = safeAssetUrl(snapshot.fileUrl);
    if (safeUrl) {
      window.open(safeUrl, '_blank', 'noopener,noreferrer');
    } else {
      toast.warning(t('cv.snapshotFileUnavailable'));
    }
    return;
  }

  openCvPreviewModal({
    title: `${snapshot.title || 'CV'} ${t('cv.snapshotSuffix')}`,
    templateCode: snapshot.templateCode || 't0',
    content: snapshot.content || {},
  });
}
