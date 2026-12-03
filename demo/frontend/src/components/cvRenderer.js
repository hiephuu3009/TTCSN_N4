import { delegate, esc, setButtonLoading } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { AppModal } from './modal.js';
import { toast } from './toast.js';

export const CV_TEMPLATES = Object.freeze([
  { code: 't0', name: 'Cơ bản', swatch: '#1d4ed8', desc: 'Cổ điển, rõ ràng' },
  { code: 't1', name: 'Rực rỡ', swatch: '#0284c7', desc: 'Banner xanh nổi bật' },
  { code: 't2', name: 'Thiên nhiên', swatch: '#059669', desc: '2 cột thanh mát' },
  { code: 't3', name: 'Thanh lịch', swatch: '#0f172a', desc: 'Tối giản, tinh tế' },
]);

export function getTemplateLabel(code) {
  return CV_TEMPLATES.find((t) => t.code === code)?.name || 'Cơ bản';
}

function escapeMultiline(text) {
  if (!text || !String(text).trim()) return '';
  return esc(String(text).trim()).replace(/\r?\n/g, '<br />');
}

function renderContactItems(content, stacked = false) {
  const items = [];
  if (content?.email) {
    items.push(`<span class="cv-sheet-contact-item">${icon('mail', 'icon-sm')}<span>${esc(content.email)}</span></span>`);
  }
  if (content?.phone) {
    items.push(`<span class="cv-sheet-contact-item">${icon('phone', 'icon-sm')}<span>${esc(content.phone)}</span></span>`);
  }
  if (content?.address) {
    items.push(`<span class="cv-sheet-contact-item">${icon('mapPin', 'icon-sm')}<span>${esc(content.address)}</span></span>`);
  }
  if (items.length === 0) return '';
  return `<div class="${stacked ? 'cv-aside-contact' : 'cv-sheet-contact'}">${items.join('')}</div>`;
}

function renderSkillsList(skills, singleColumn = false) {
  const list = Array.isArray(skills) ? skills.filter((s) => s && s.name) : [];
  if (list.length === 0) return '';
  const itemsHtml = list
    .map((skill) => {
      const pct = Math.max(0, Math.min(100, Number(skill.level) || 0));
      return `
        <div class="cv-skill-item">
          <div class="cv-skill-label">
            <span>${esc(skill.name)}</span>
            <span>${esc(pct)}%</span>
          </div>
          <div class="cv-skill-track">
            <div class="cv-skill-bar" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  return singleColumn
    ? `<div class="flex-col gap-3">${itemsHtml}</div>`
    : `<div class="cv-skills-grid">${itemsHtml}</div>`;
}

function renderExperienceSection(experience) {
  const list = Array.isArray(experience) ? experience.filter((e) => e && (e.company || e.role)) : [];
  if (list.length === 0) return '';
  return `
    <section class="cv-sec">
      <h3 class="cv-sec-title">Kinh nghiệm làm việc</h3>
      ${list
        .map(
          (item) => `
        <div class="cv-entry">
          <div class="cv-entry-head">
            <div class="cv-entry-title">${esc(item.role || item.company)}</div>
            ${item.period ? `<span class="cv-entry-period">${esc(item.period)}</span>` : ''}
          </div>
          ${item.company && item.role ? `<div class="cv-entry-sub">${esc(item.company)}</div>` : ''}
          ${item.summary ? `<div class="cv-entry-desc">${escapeMultiline(item.summary)}</div>` : ''}
        </div>
      `
        )
        .join('')}
    </section>
  `;
}

function renderEducationSection(education) {
  const list = Array.isArray(education) ? education.filter((e) => e && e.school) : [];
  if (list.length === 0) return '';
  return `
    <section class="cv-sec">
      <h3 class="cv-sec-title">Học vấn</h3>
      ${list
        .map(
          (item) => `
        <div class="cv-entry">
          <div class="cv-entry-head">
            <div class="cv-entry-title">${esc(item.school)}</div>
            ${item.period ? `<span class="cv-entry-period">${esc(item.period)}</span>` : ''}
          </div>
          ${item.major ? `<div class="cv-entry-sub">${esc(item.major)}</div>` : ''}
        </div>
      `
        )
        .join('')}
    </section>
  `;
}

function renderObjectiveSection(objective) {
  if (!objective || !String(objective).trim()) return '';
  return `
    <section class="cv-sec">
      <h3 class="cv-sec-title">Mục tiêu nghề nghiệp</h3>
      <div class="cv-entry-desc">${escapeMultiline(objective)}</div>
    </section>
  `;
}

/**
 * Render an A4 CV sheet HTML string for templates t0..t3.
 * @param {object} content
 * @param {string} [templateCode='t0']
 * @returns {string}
 */
export function renderCvSheetHtml(content = {}, templateCode = 't0') {
  const safeCode = CV_TEMPLATES.some((t) => t.code === templateCode) ? templateCode : 't0';
  const fullName = content?.fullName || 'Chưa cập nhật họ tên';
  const headline = content?.headline || '';
  const skills = Array.isArray(content?.skills) ? content.skills : [];

  if (safeCode === 't2') {
    return `
      <article class="cv-sheet cv-tpl-t2">
        <aside class="cv-aside">
          <div>
            <h2 class="cv-name">${esc(fullName)}</h2>
            ${headline ? `<div class="cv-headline">${esc(headline)}</div>` : ''}
          </div>
          <div>
            <div class="cv-aside-title">Liên hệ</div>
            ${renderContactItems(content, true) || '<div class="text-xs">Chưa cập nhật</div>'}
          </div>
          ${
            skills.length > 0
              ? `<div>
                  <div class="cv-aside-title">Kỹ năng</div>
                  ${renderSkillsList(skills, true)}
                </div>`
              : ''
          }
        </aside>
        <div class="cv-main-col">
          ${renderObjectiveSection(content?.objective)}
          ${renderExperienceSection(content?.experience)}
          ${renderEducationSection(content?.education)}
        </div>
      </article>
    `;
  }

  return `
    <article class="cv-sheet cv-tpl-${esc(safeCode)}">
      <header class="cv-sheet-header">
        <h2 class="cv-name">${esc(fullName)}</h2>
        ${headline ? `<div class="cv-headline">${esc(headline)}</div>` : ''}
        ${renderContactItems(content, false)}
      </header>
      <div class="cv-sheet-body">
        ${renderObjectiveSection(content?.objective)}
        ${renderExperienceSection(content?.experience)}
        ${renderEducationSection(content?.education)}
        ${
          skills.length > 0
            ? `<section class="cv-sec">
                <h3 class="cv-sec-title">Kỹ năng chuyên môn</h3>
                ${renderSkillsList(skills, false)}
              </section>`
            : ''
        }
      </div>
    </article>
  `;
}

/**
 * Open full-width A4 CV preview modal with live 4-template switcher and Print / Export PDF button.
 * @param {object} cv
 * @param {{ onSaveTemplate?: (templateCode: string) => Promise<void> }} [options]
 */
export function openCvPreviewModal(cv, { onSaveTemplate } = {}) {
  let activeCode = cv?.templateCode || 't0';
  let savedCode = activeCode;
  let unbind = null;

  const renderTemplatePills = () =>
    CV_TEMPLATES.map(
      (tpl) => `
      <button
        type="button"
        class="cv-template-pill ${tpl.code === activeCode ? 'is-active' : ''}"
        data-cv-tpl="${esc(tpl.code)}"
      >
        <span class="cv-swatch" style="background-color: ${esc(tpl.swatch)}"></span>
        <span>${esc(tpl.name)}</span>
      </button>
    `
    ).join('');

  const modal = new AppModal({
    title: `Xem trước CV — ${cv?.title || 'CV trực tuyến'}`,
    size: 'xl',
    content: `
      <div class="cv-preview-toolbar no-print">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-xs font-semibold text-muted">Chọn mẫu hiển thị:</span>
          <div class="cv-template-pills" data-cv-tpl-bar>
            ${renderTemplatePills()}
          </div>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          ${
            typeof onSaveTemplate === 'function'
              ? `<button type="button" class="btn btn-soft btn-sm" data-cv-preview-action="save-tpl" hidden>
                  ${icon('save', 'icon-sm')}
                  <span>Lưu mẫu này</span>
                </button>`
              : ''
          }
          <button type="button" class="btn btn-primary btn-sm" data-cv-preview-action="print">
            ${icon('printer', 'icon-sm')}
            <span>In / Xuất PDF (A4)</span>
          </button>
        </div>
      </div>
      <div class="cv-preview-stage" data-cv-stage>
        ${renderCvSheetHtml(cv?.content || {}, activeCode)}
      </div>
    `,
    footer: `
      <button type="button" class="btn btn-primary" data-cv-preview-action="print">
        ${icon('printer', 'icon-sm')}
        <span>In / Xuất PDF</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `,
    onClose: () => {
      if (unbind) unbind();
    },
  }).open();

  const tplBar = modal.dialogEl?.querySelector('[data-cv-tpl-bar]');
  const stageEl = modal.dialogEl?.querySelector('[data-cv-stage]');
  const saveTplBtn = modal.dialogEl?.querySelector('[data-cv-preview-action="save-tpl"]');

  const syncPreview = () => {
    if (tplBar) tplBar.innerHTML = renderTemplatePills();
    if (stageEl) stageEl.innerHTML = renderCvSheetHtml(cv?.content || {}, activeCode);
    if (saveTplBtn instanceof HTMLElement) {
      saveTplBtn.hidden = activeCode === savedCode;
    }
  };

  if (modal.dialogEl) {
    unbind = delegate(modal.dialogEl, 'click', '[data-cv-tpl], [data-cv-preview-action]', async (_, target) => {
      const tpl = target.getAttribute('data-cv-tpl');
      if (tpl) {
        activeCode = tpl;
        syncPreview();
        return;
      }

      const action = target.getAttribute('data-cv-preview-action');
      if (action === 'print') {
        document.body.classList.add('is-printing-cv');
        const cleanupPrint = () => {
          document.body.classList.remove('is-printing-cv');
          window.removeEventListener('afterprint', cleanupPrint);
        };
        window.addEventListener('afterprint', cleanupPrint);
        try {
          window.print();
        } finally {
          setTimeout(cleanupPrint, 300);
        }
        return;
      }

      if (action === 'save-tpl' && typeof onSaveTemplate === 'function') {
        const btn = target instanceof HTMLButtonElement ? target : null;
        setButtonLoading(btn, true, 'Đang lưu...');
        try {
          await onSaveTemplate(activeCode);
          savedCode = activeCode;
          syncPreview();
          toast.success(`Đã áp dụng mẫu "${getTemplateLabel(activeCode)}" cho CV.`);
        } catch (err) {
          toast.error(err?.message || 'Không thể lưu mẫu CV.');
        } finally {
          setButtonLoading(btn, false);
        }
      }
    });
  }

  return modal;
}
