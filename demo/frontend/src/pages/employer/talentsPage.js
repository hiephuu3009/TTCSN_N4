import { apiClient } from '../../core/apiClient.js';
import { ROLES } from '../../core/authStore.js';
import {
  $,
  delegate,
  esc,
  renderEmptyState,
  renderErrorState,
  renderSkeleton,
  safeAssetUrl,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { openCvPreviewModal } from '../../components/cvRenderer.js';
import { formatDateTimeVn } from '../../components/applicationHelpers.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

function getInitials(name) {
  if (!name) return 'UV';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

function renderTalentCard(item) {
  const skills = Array.isArray(item.content?.skills) ? item.content.skills.slice(0, 6) : [];
  const headline = item.content?.headline || item.title;
  const isUpload = item.cvType === 'UPLOAD';
  const avatarUrl = safeAssetUrl(item.content?.avatarUrl) || safeAssetUrl(item.seekerAvatarUrl);

  return `
    <article class="card talent-card" data-talent-cv-id="${esc(item.cvId)}">
      <div class="card-body flex-col gap-3">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3" style="min-width: 0;">
            <span class="talent-avatar">
              ${
                avatarUrl
                  ? `<img src="${esc(avatarUrl)}" alt="${esc(item.seekerName)}" />`
                  : esc(getInitials(item.seekerName))
              }
            </span>
            <div style="min-width: 0;">
              <h3 style="margin: 0; font-size: 1rem;">${esc(item.seekerName)}</h3>
              <div class="text-sm font-medium mt-1" style="color: var(--pr);">${esc(headline)}</div>
              <div class="text-xs text-muted mt-1">${esc(item.title)}</div>
            </div>
          </div>
          <span class="badge ${isUpload ? 'badge-slate' : 'badge-blue'}">
            ${isUpload ? 'File tải lên' : 'CV trực tuyến'}
          </span>
        </div>

        ${
          item.content?.objective
            ? `<p class="text-sm text-muted talent-summary">${esc(item.content.objective)}</p>`
            : ''
        }

        ${
          skills.length > 0
            ? `
          <div class="flex items-center gap-1 flex-wrap">
            ${skills
              .map(
                (s) =>
                  `<span class="job-meta-pill">${esc(s.name)} ${Number.isFinite(Number(s.level)) ? `(${esc(s.level)}%)` : ''}</span>`
              )
              .join('')}
          </div>
        `
            : ''
        }

        <div class="flex items-center gap-3 flex-wrap text-xs text-muted">
          ${item.seekerEmail ? `<span class="inline-flex items-center gap-1">${icon('mail', 'icon-sm')}<span>${esc(item.seekerEmail)}</span></span>` : ''}
          ${item.seekerPhone ? `<span class="inline-flex items-center gap-1">${icon('phone', 'icon-sm')}<span>${esc(item.seekerPhone)}</span></span>` : ''}
          ${item.seekerAddress ? `<span class="inline-flex items-center gap-1">${icon('mapPin', 'icon-sm')}<span>${esc(item.seekerAddress)}</span></span>` : ''}
        </div>

        <div class="flex items-center justify-between flex-wrap gap-2 pt-3" style="border-top: 1px solid var(--bd);">
          <span class="text-xs text-muted">Cập nhật: ${esc(formatDateTimeVn(item.updatedAt))}</span>
          ${
            isUpload
              ? safeAssetUrl(item.fileUrl)
                ? `<a
                    href="${esc(safeAssetUrl(item.fileUrl))}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-primary btn-sm"
                  >
                    ${icon('download', 'icon-sm')}
                    <span>Xem / Tải CV</span>
                  </a>`
                : `<span class="text-xs text-muted">Tệp CV không khả dụng</span>`
              : `<button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-talent-action="preview"
                  data-cv-id="${esc(item.cvId)}"
                >
                  ${icon('eye', 'icon-sm')}
                  <span>Xem CV chuẩn A4</span>
                </button>`
          }
        </div>
      </div>
    </article>
  `;
}

export function renderEmployerTalentsPage({ appRoot, navigate }) {
  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.EMPLOYER,
    pageTitle: 'Kho CV Công khai',
    activePath: '/employer/talents',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Kho CV Công khai (Talent Pool)</h1>
          <p class="page-header-subtitle">
            Chủ động tìm kiếm các ứng viên đang bật trạng thái tìm việc công khai theo kỹ năng, vị trí hoặc chuyên ngành.
          </p>
        </div>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <form id="talent-search-form" class="ats-filter-bar" novalidate>
            <div class="search-input-wrap">
              <span class="search-input-icon">${icon('search', 'icon-sm')}</span>
              <input
                type="search"
                id="talent-keyword"
                class="form-control"
                placeholder="Tìm theo kỹ năng (Java, React...), chức danh, tên ứng viên, trường học..."
              />
            </div>
            <select id="talent-type-filter" class="form-select ats-filter-select">
              <option value="">Tất cả loại CV</option>
              <option value="ONLINE">CV trực tuyến</option>
              <option value="UPLOAD">File tải lên (PDF/DOCX)</option>
            </select>
            <button type="submit" class="btn btn-primary btn-sm">
              ${icon('search', 'icon-sm')}
              <span>Tìm kiếm</span>
            </button>
          </form>
        </div>
      </div>

      <div id="talent-grid-wrap">
        ${renderSkeleton(4)}
      </div>
    `,
  });

  const form = $('#talent-search-form', mainEl);
  const keywordInput = $('#talent-keyword', mainEl);
  const typeSelect = $('#talent-type-filter', mainEl);
  const gridWrap = $('#talent-grid-wrap', mainEl);

  let talents = [];

  const renderGrid = () => {
    if (!gridWrap) return;
    if (talents.length === 0) {
      gridWrap.innerHTML = renderEmptyState({
        iconName: 'users',
        title: 'Chưa tìm thấy CV công khai phù hợp',
        description: 'Hãy thử từ khóa rộng hơn hoặc đặt lại bộ lọc để xem toàn bộ ứng viên đang tìm việc.',
        ctaHtml: `<button type="button" class="btn btn-secondary btn-sm" data-talent-action="reset">Đặt lại bộ lọc</button>`,
      });
      return;
    }

    gridWrap.innerHTML = `
      <div class="text-xs text-muted mb-3">Tìm thấy <strong>${esc(talents.length)}</strong> hồ sơ ứng viên công khai.</div>
      <div class="talent-grid">
        ${talents.map(renderTalentCard).join('')}
      </div>
    `;
  };

  const loadTalents = async () => {
    if (gridWrap) gridWrap.innerHTML = renderSkeleton(4);
    try {
      const params = new URLSearchParams();
      const kw = keywordInput?.value?.trim() || '';
      const cvType = typeSelect?.value || '';
      if (kw) params.set('keyword', kw);
      if (cvType) params.set('cvType', cvType);
      const query = params.toString() ? `?${params.toString()}` : '';
      const res = await apiClient.get(`/employer/talents${query}`);
      talents = Array.isArray(res?.data) ? res.data : [];
      renderGrid();
    } catch (err) {
      if (gridWrap) {
        gridWrap.innerHTML = renderErrorState({
          title: 'Không thể tải Kho CV công khai',
          message: err?.message || 'Vui lòng thử lại sau.',
          retryAttr: 'data-talent-action="retry"',
        });
      }
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    loadTalents();
  };

  const onTypeChange = () => loadTalents();

  form?.addEventListener('submit', onSubmit);
  typeSelect?.addEventListener('change', onTypeChange);

  const unbind = delegate(mainEl, 'click', '[data-talent-action]', (_, target) => {
    const action = target.getAttribute('data-talent-action');
    if (action === 'retry') {
      loadTalents();
      return;
    }
    if (action === 'reset') {
      if (keywordInput) keywordInput.value = '';
      if (typeSelect) typeSelect.value = '';
      loadTalents();
      return;
    }
    if (action === 'preview') {
      const cvId = target.getAttribute('data-cv-id');
      const found = talents.find((t) => String(t.cvId) === String(cvId));
      if (found) {
        openCvPreviewModal({
          title: `${found.title} — ${found.seekerName}`,
          templateCode: found.templateCode || 't0',
          content: found.content || {},
        });
      }
    }
  });

  loadTalents();

  return () => {
    form?.removeEventListener('submit', onSubmit);
    typeSelect?.removeEventListener('change', onTypeChange);
    unbind();
    cleanup();
  };
}
