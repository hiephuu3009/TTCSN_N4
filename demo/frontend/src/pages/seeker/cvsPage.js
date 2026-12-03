import { apiClient, ApiError } from '../../core/apiClient.js';
import { getAuthState } from '../../core/authStore.js';
import {
  $,
  $$,
  clearFieldErrors,
  delegate,
  esc,
  renderEmptyState,
  renderErrorState,
  renderSkeleton,
  safeAssetUrl,
  setButtonLoading,
  showFieldErrors,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { AppModal, confirmDialog } from '../../components/modal.js';
import { toast } from '../../components/toast.js';
import {
  CV_TEMPLATES,
  getTemplateLabel,
  openCvPreviewModal,
} from '../../components/cvRenderer.js';
import { renderPortalLayout } from '../../layouts/portalLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';
import { formatDate } from '../public/jobFormatters.js';

const MAX_CV_BYTES = 5 * 1024 * 1024;
const ALLOWED_CV_MIMES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

function renderEducationRow(item = {}) {
  return `
    <div class="cv-repeater-item" data-edu-row>
      <div class="cv-repeater-head">
        <span class="text-xs font-semibold text-muted">Mục học vấn</span>
        <button type="button" class="btn btn-ghost btn-sm text-danger" data-remove-row>
          ${icon('trash', 'icon-sm')}
          <span>Xóa</span>
        </button>
      </div>
      <div class="form-grid-2">
        <div class="form-group mb-2">
          <label class="form-label">Trường / Cơ sở đào tạo<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="school" maxlength="160" value="${esc(item.school || '')}" placeholder="VD: Đại học Bách khoa Hà Nội" />
        </div>
        <div class="form-group mb-2">
          <label class="form-label">Thời gian</label>
          <input type="text" class="form-control" data-field="period" maxlength="60" value="${esc(item.period || '')}" placeholder="VD: 2018 - 2022" />
        </div>
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Chuyên ngành</label>
        <input type="text" class="form-control" data-field="major" maxlength="160" value="${esc(item.major || '')}" placeholder="VD: Kỹ thuật Phần mềm" />
      </div>
    </div>
  `;
}

function renderExperienceRow(item = {}) {
  return `
    <div class="cv-repeater-item" data-exp-row>
      <div class="cv-repeater-head">
        <span class="text-xs font-semibold text-muted">Kinh nghiệm làm việc</span>
        <button type="button" class="btn btn-ghost btn-sm text-danger" data-remove-row>
          ${icon('trash', 'icon-sm')}
          <span>Xóa</span>
        </button>
      </div>
      <div class="form-grid-2">
        <div class="form-group mb-2">
          <label class="form-label">Công ty<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="company" maxlength="160" value="${esc(item.company || '')}" placeholder="VD: TechCorp Việt Nam" />
        </div>
        <div class="form-group mb-2">
          <label class="form-label">Chức danh / Vị trí<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="role" maxlength="160" value="${esc(item.role || '')}" placeholder="VD: Java Backend Developer" />
        </div>
      </div>
      <div class="form-group mb-2">
        <label class="form-label">Thời gian</label>
        <input type="text" class="form-control" data-field="period" maxlength="60" value="${esc(item.period || '')}" placeholder="VD: 2022 - Hiện tại" />
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Mô tả công việc &amp; thành tựu</label>
        <textarea class="form-textarea" data-field="summary" maxlength="1500" placeholder="Mô tả trách nhiệm chính, dự án nổi bật...">${esc(item.summary || '')}</textarea>
      </div>
    </div>
  `;
}

function renderSkillRow(item = { name: '', level: 80 }) {
  const lvl = Number.isFinite(Number(item.level)) ? Math.max(0, Math.min(100, Number(item.level))) : 80;
  return `
    <div class="cv-repeater-item" data-skill-row>
      <div class="cv-skill-row">
        <input type="text" class="form-control" data-field="name" maxlength="100" value="${esc(item.name || '')}" placeholder="Tên kỹ năng (VD: Java / Spring Boot)" />
        <input type="number" class="form-control" data-field="level" min="0" max="100" value="${esc(lvl)}" aria-label="Mức độ thành thạo (%)" />
        <button type="button" class="btn btn-ghost btn-icon text-danger" data-remove-row aria-label="Xóa kỹ năng">
          ${icon('trash', 'icon-sm')}
        </button>
      </div>
    </div>
  `;
}

function renderCvCard(cv) {
  const isOnline = cv.cvType === 'ONLINE';
  const tplName = getTemplateLabel(cv.templateCode);

  return `
    <article class="cv-card ${cv.isDefault ? 'is-default' : ''}" data-cv-id="${esc(cv.id)}">
      <div class="cv-card-top">
        <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
          <div class="cv-card-icon ${isOnline ? '' : 'is-upload'}">
            ${icon(isOnline ? 'fileText' : 'upload')}
          </div>
          <div style="min-width: 0; flex: 1;">
            <h3 class="cv-card-title" title="${esc(cv.title)}">${esc(cv.title)}</h3>
            <div class="text-xs text-muted mt-1">
              ${
                isOnline
                  ? `Mẫu hiển thị: <strong>${esc(tplName)}</strong> · Cập nhật ${esc(formatDate(cv.updatedAt))}`
                  : `Tệp: <strong>${esc(cv.fileName || 'Tệp đính kèm')}</strong> · Cập nhật ${esc(formatDate(cv.updatedAt))}`
              }
            </div>
          </div>
        </div>
      </div>

      <div class="cv-card-badges">
        <span class="badge ${isOnline ? 'badge-blue' : 'badge-slate'}">
          ${icon(isOnline ? 'fileText' : 'upload', 'icon-sm')}
          <span>${isOnline ? 'CV trực tuyến' : 'File tải lên'}</span>
        </span>
        ${
          cv.isDefault
            ? `<span class="badge badge-green">
                ${icon('star', 'icon-sm')}
                <span>Mặc định</span>
              </span>`
            : ''
        }
        ${
          cv.isPublic
            ? `<span class="badge badge-amber">
                ${icon('eye', 'icon-sm')}
                <span>Đang tìm việc</span>
              </span>`
            : `<span class="badge badge-slate">Riêng tư</span>`
        }
        ${
          cv.activeApplicationCount > 0
            ? `<span class="badge badge-slate" title="CV đang gắn với đơn ứng tuyển đang xử lý nên tạm khóa xóa">
                ${icon('lock', 'icon-sm')}
                <span>${esc(cv.activeApplicationCount)} đơn đang xử lý</span>
              </span>`
            : ''
        }
      </div>

      <div class="cv-card-actions">
        <div class="flex items-center gap-2 flex-wrap">
          ${
            isOnline
              ? `
                <button type="button" class="btn btn-primary btn-sm" data-cv-action="preview" data-cv-id="${esc(cv.id)}">
                  ${icon('printer', 'icon-sm')}
                  <span>Xem &amp; In A4</span>
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-cv-action="edit" data-cv-id="${esc(cv.id)}">
                  ${icon('edit', 'icon-sm')}
                  <span>Chỉnh sửa</span>
                </button>
              `
              : `
                ${
                  safeAssetUrl(cv.fileUrl)
                    ? `<a href="${esc(safeAssetUrl(cv.fileUrl))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                        ${icon('download', 'icon-sm')}
                        <span>Xem / Tải tệp</span>
                      </a>`
                    : ''
                }
                <button type="button" class="btn btn-secondary btn-sm" data-cv-action="replace-file" data-cv-id="${esc(cv.id)}">
                  ${icon('upload', 'icon-sm')}
                  <span>Thay tệp</span>
                </button>
              `
          }
        </div>

        <div class="flex items-center gap-1 flex-wrap">
          ${
            !cv.isDefault
              ? `<button type="button" class="btn btn-ghost btn-sm" data-cv-action="set-default" data-cv-id="${esc(cv.id)}" title="Đặt làm CV mặc định">
                  ${icon('star', 'icon-sm')}
                  <span>Mặc định</span>
                </button>`
              : ''
          }
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-cv-action="toggle-public"
            data-cv-id="${esc(cv.id)}"
            title="Bật hoặc tắt hiển thị cho Nhà tuyển dụng tìm kiếm"
          >
            ${icon('eye', 'icon-sm')}
            <span>${cv.isPublic ? 'Tắt tìm việc' : 'Bật tìm việc'}</span>
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-sm text-danger"
            data-cv-action="delete"
            data-cv-id="${esc(cv.id)}"
            aria-label="Xóa CV"
          >
            ${icon('trash', 'icon-sm')}
            <span>Xóa</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

/**
 * Render Seeker CV Management Page (Phase 5 — FR2).
 */
export function renderSeekerCvsPage({ appRoot, navigate }) {
  let isDisposed = false;
  let cvs = [];

  const { mainEl, cleanup } = renderPortalLayout(appRoot, {
    activePath: '/seeker/cvs',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Quản lý CV cá nhân</h1>
          <p class="page-header-subtitle">
            Tạo CV trực tuyến với 4 mẫu in chuẩn A4 hoặc tải lên tệp PDF/DOC/DOCX để ứng tuyển nhanh chóng.
          </p>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" class="btn btn-secondary btn-sm" data-cvs-action="open-upload">
            ${icon('upload', 'icon-sm')}
            <span>Tải lên PDF/DOCX</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-cvs-action="open-create">
            ${icon('plus', 'icon-sm')}
            <span>Tạo CV trực tuyến</span>
          </button>
        </div>
      </section>

      <div id="seeker-cvs-body">
        ${renderSkeleton({ variant: 'cards', count: 4 })}
      </div>
    `,
  });

  const bodyEl = $('#seeker-cvs-body', mainEl);

  const renderList = () => {
    if (!bodyEl) return;
    if (cvs.length === 0) {
      bodyEl.innerHTML = renderEmptyState({
        iconName: 'fileText',
        title: 'Bạn chưa có CV nào',
        description:
          'Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.',
        ctaLabel: 'Tạo CV trực tuyến ngay',
        ctaAction: 'open-create',
      });
      return;
    }

    bodyEl.innerHTML = `<div class="cv-grid">${cvs.map(renderCvCard).join('')}</div>`;
  };

  const loadCvs = async () => {
    if (!bodyEl) return;
    bodyEl.innerHTML = renderSkeleton({ variant: 'cards', count: 4 });
    try {
      const { data } = await apiClient.get('/seeker/cvs');
      if (isDisposed) return;
      cvs = Array.isArray(data) ? data : [];
      renderList();
    } catch (err) {
      if (isDisposed) return;
      bodyEl.innerHTML = renderErrorState({
        title: 'Không thể tải danh sách CV',
        message: err?.message || 'Đã xảy ra lỗi khi tải danh sách CV của bạn.',
        retryAction: 'retry-cvs',
      });
    }
  };

  const openOnlineCvModal = (existingCv = null) => {
    const isEdit = Boolean(existingCv);
    const { user } = getAuthState();
    const content = existingCv?.content || {
      fullName: user?.fullName || '',
      headline: '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: '',
      objective: '',
      education: [{}],
      experience: [{}],
      skills: [{ name: '', level: 80 }],
    };

    const modal = new AppModal({
      title: isEdit ? 'Chỉnh sửa CV trực tuyến' : 'Tạo CV trực tuyến mới',
      size: 'lg',
      closeOnBackdrop: false,
      content: `
        <form data-online-cv-form novalidate>
          <div data-form-alert></div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-title">Tiêu đề CV<span class="form-required">*</span></label>
              <input id="cv-title" name="title" type="text" class="form-control" maxlength="180" value="${esc(existingCv?.title || '')}" placeholder="VD: CV Java Backend Developer" required />
              <span class="form-error" data-error-for="title"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-template">Mẫu hiển thị A4<span class="form-required">*</span></label>
              <select id="cv-template" name="templateCode" class="form-select">
                ${CV_TEMPLATES.map(
                  (t) => `<option value="${esc(t.code)}" ${(existingCv?.templateCode || 't0') === t.code ? 'selected' : ''}>${esc(t.name)} — ${esc(t.desc)}</option>`
                ).join('')}
              </select>
              <span class="form-error" data-error-for="templateCode"></span>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-fullname">Họ và tên<span class="form-required">*</span></label>
              <input id="cv-fullname" name="fullName" type="text" class="form-control" maxlength="120" value="${esc(content.fullName || '')}" required />
              <span class="form-error" data-error-for="fullName"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-headline">Vị trí mong muốn</label>
              <input id="cv-headline" name="headline" type="text" class="form-control" maxlength="120" value="${esc(content.headline || '')}" placeholder="VD: Full-Stack Engineer" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-email">Email liên hệ<span class="form-required">*</span></label>
              <input id="cv-email" name="email" type="email" class="form-control" maxlength="120" value="${esc(content.email || '')}" required />
              <span class="form-error" data-error-for="email"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-phone">Số điện thoại</label>
              <input id="cv-phone" name="phone" type="tel" class="form-control" maxlength="20" value="${esc(content.phone || '')}" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-address">Địa chỉ</label>
            <input id="cv-address" name="address" type="text" class="form-control" maxlength="255" value="${esc(content.address || '')}" placeholder="VD: Cầu Giấy, Hà Nội" />
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-objective">Mục tiêu nghề nghiệp</label>
            <textarea id="cv-objective" name="objective" class="form-textarea" maxlength="2000" placeholder="Tóm tắt định hướng phát triển và giá trị bạn mang lại...">${esc(content.objective || '')}</textarea>
          </div>

          <div class="form-group">
            <div class="flex items-center justify-between mb-2">
              <span class="form-label">Học vấn</span>
              <button type="button" class="btn btn-soft btn-sm" data-add-row="edu">
                ${icon('plus', 'icon-sm')}
                <span>Thêm học vấn</span>
              </button>
            </div>
            <div class="cv-repeater-list" data-edu-list>
              ${(content.education && content.education.length > 0 ? content.education : [{}]).map(renderEducationRow).join('')}
            </div>
          </div>

          <div class="form-group">
            <div class="flex items-center justify-between mb-2">
              <span class="form-label">Kinh nghiệm làm việc</span>
              <button type="button" class="btn btn-soft btn-sm" data-add-row="exp">
                ${icon('plus', 'icon-sm')}
                <span>Thêm kinh nghiệm</span>
              </button>
            </div>
            <div class="cv-repeater-list" data-exp-list>
              ${(content.experience && content.experience.length > 0 ? content.experience : [{}]).map(renderExperienceRow).join('')}
            </div>
          </div>

          <div class="form-group">
            <div class="flex items-center justify-between mb-2">
              <span class="form-label">Kỹ năng kèm mức độ (%)</span>
              <button type="button" class="btn btn-soft btn-sm" data-add-row="skill">
                ${icon('plus', 'icon-sm')}
                <span>Thêm kỹ năng</span>
              </button>
            </div>
            <div class="cv-repeater-list" data-skill-list>
              ${(content.skills && content.skills.length > 0 ? content.skills : [{ name: '', level: 80 }]).map(renderSkillRow).join('')}
            </div>
          </div>

          <div class="form-checkbox-row mt-4 mb-0">
            <label class="form-checkbox">
              <input type="checkbox" name="isDefault" ${existingCv ? (existingCv.isDefault ? 'checked' : '') : cvs.length === 0 ? 'checked' : ''} />
              <span>Đặt làm CV mặc định</span>
            </label>
            <label class="form-checkbox">
              <input type="checkbox" name="isPublic" ${existingCv?.isPublic ? 'checked' : ''} />
              <span>Bật chế độ Đang tìm việc (cho NTD tìm kiếm)</span>
            </label>
          </div>
        </form>
      `,
      footer: `
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        <button type="button" class="btn btn-primary" data-cv-submit>
          ${icon('save', 'icon-sm')}
          <span>${isEdit ? 'Lưu thay đổi' : 'Tạo CV'}</span>
        </button>
      `,
    }).open();

    const form = modal.dialogEl?.querySelector('[data-online-cv-form]');
    const alertEl = modal.dialogEl?.querySelector('[data-form-alert]');
    const submitBtn = modal.dialogEl?.querySelector('[data-cv-submit]');

    const unbindModal = delegate(modal.dialogEl, 'click', '[data-add-row], [data-remove-row]', (_, btn) => {
      const addType = btn.getAttribute('data-add-row');
      if (addType === 'edu') {
        $('[data-edu-list]', form)?.insertAdjacentHTML('beforeend', renderEducationRow());
      } else if (addType === 'exp') {
        $('[data-exp-list]', form)?.insertAdjacentHTML('beforeend', renderExperienceRow());
      } else if (addType === 'skill') {
        $('[data-skill-list]', form)?.insertAdjacentHTML('beforeend', renderSkillRow());
      } else if (btn.hasAttribute('data-remove-row')) {
        btn.closest('.cv-repeater-item')?.remove();
      }
    });

    const origClose = modal.onClose;
    modal.onClose = () => {
      unbindModal();
      if (origClose) origClose();
    };

    const handleSubmit = async () => {
      if (!(form instanceof HTMLFormElement)) return;
      clearFieldErrors(form);
      if (alertEl) alertEl.innerHTML = '';

      const fd = new FormData(form);
      const title = String(fd.get('title') || '').trim();
      const templateCode = String(fd.get('templateCode') || 't0');
      const fullName = String(fd.get('fullName') || '').trim();
      const email = String(fd.get('email') || '').trim();

      const clientErrors = {};
      if (!title) clientErrors.title = 'Vui lòng nhập tiêu đề CV.';
      if (!fullName) clientErrors.fullName = 'Vui lòng nhập họ và tên.';
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        clientErrors.email = 'Vui lòng nhập địa chỉ email hợp lệ.';
      }
      if (Object.keys(clientErrors).length > 0) {
        showFieldErrors(form, clientErrors);
        return;
      }

      const education = $$('[data-edu-row]', form)
        .map((row) => ({
          school: $('[data-field="school"]', row)?.value.trim() || '',
          major: $('[data-field="major"]', row)?.value.trim() || '',
          period: $('[data-field="period"]', row)?.value.trim() || '',
        }))
        .filter((e) => e.school);

      const experience = $$('[data-exp-row]', form)
        .map((row) => ({
          company: $('[data-field="company"]', row)?.value.trim() || '',
          role: $('[data-field="role"]', row)?.value.trim() || '',
          period: $('[data-field="period"]', row)?.value.trim() || '',
          summary: $('[data-field="summary"]', row)?.value.trim() || '',
        }))
        .filter((e) => e.company && e.role);

      const skills = $$('[data-skill-row]', form)
        .map((row) => ({
          name: $('[data-field="name"]', row)?.value.trim() || '',
          level: Math.max(0, Math.min(100, Number($('[data-field="level"]', row)?.value) || 0)),
        }))
        .filter((s) => s.name);

      const payload = {
        title,
        templateCode,
        isDefault: Boolean(fd.get('isDefault')),
        isPublic: Boolean(fd.get('isPublic')),
        content: {
          fullName,
          headline: String(fd.get('headline') || '').trim(),
          email,
          phone: String(fd.get('phone') || '').trim(),
          address: String(fd.get('address') || '').trim(),
          objective: String(fd.get('objective') || '').trim(),
          education,
          experience,
          skills,
        },
      };

      setButtonLoading(submitBtn, true, 'Đang lưu...');
      try {
        if (isEdit) {
          await apiClient.put(`/seeker/cvs/${existingCv.id}`, payload);
          toast.success('Đã cập nhật CV trực tuyến thành công.');
        } else {
          await apiClient.post('/seeker/cvs', payload);
          toast.success('Đã tạo CV trực tuyến mới.');
        }
        modal.close();
        loadCvs();
      } catch (err) {
        if (err instanceof ApiError && err.errors) {
          showFieldErrors(form, err.errors);
        }
        if (alertEl) {
          alertEl.innerHTML = `<div class="form-alert form-alert-error">${icon('alertCircle', 'icon-sm')}<span>${esc(err?.message || 'Không thể lưu CV.')}</span></div>`;
        }
      } finally {
        setButtonLoading(submitBtn, false);
      }
    };

    submitBtn?.addEventListener('click', handleSubmit);
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSubmit();
    });
  };

  const openUploadCvModal = (replaceTarget = null) => {
    const isReplace = Boolean(replaceTarget);
    const modal = new AppModal({
      title: isReplace ? 'Thay thế tệp CV đính kèm' : 'Tải lên CV (PDF / DOC / DOCX)',
      size: 'sm',
      closeOnBackdrop: false,
      content: `
        <form data-upload-cv-form novalidate>
          <div data-upload-alert></div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-title">Tiêu đề CV<span class="form-required">*</span></label>
            <input id="upload-cv-title" name="title" type="text" class="form-control" maxlength="180" value="${esc(replaceTarget?.title || '')}" placeholder="VD: CV Nguyễn Minh Anh - PDF" required />
            <span class="form-error" data-error-for="title"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-file">
              ${isReplace ? 'Chọn tệp CV mới thay thế' : 'Chọn tệp CV'}<span class="form-required">*</span>
            </label>
            <input
              id="upload-cv-file"
              name="file"
              type="file"
              class="form-control"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              required
            />
            <span class="form-hint">Chấp nhận PDF, DOC, DOCX. Dung lượng tối đa 5MB (kiểm tra chữ ký tệp).</span>
            <span class="form-error" data-error-for="file"></span>
          </div>

          ${
            !isReplace
              ? `
                <div class="flex-col gap-2 mt-2">
                  <label class="form-checkbox">
                    <input type="checkbox" name="isDefault" ${cvs.length === 0 ? 'checked' : ''} />
                    <span>Đặt làm CV mặc định</span>
                  </label>
                  <label class="form-checkbox">
                    <input type="checkbox" name="isPublic" />
                    <span>Bật chế độ Đang tìm việc (cho NTD tìm kiếm)</span>
                  </label>
                </div>
              `
              : ''
          }
        </form>
      `,
      footer: `
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        <button type="button" class="btn btn-primary" data-upload-submit>
          ${icon('upload', 'icon-sm')}
          <span>${isReplace ? 'Cập nhật tệp' : 'Tải lên CV'}</span>
        </button>
      `,
    }).open();

    const form = modal.dialogEl?.querySelector('[data-upload-cv-form]');
    const alertEl = modal.dialogEl?.querySelector('[data-upload-alert]');
    const submitBtn = modal.dialogEl?.querySelector('[data-upload-submit]');

    const handleUpload = async () => {
      if (!(form instanceof HTMLFormElement)) return;
      clearFieldErrors(form);
      if (alertEl) alertEl.innerHTML = '';

      const titleInput = form.elements.namedItem('title');
      const fileInput = form.elements.namedItem('file');
      const title = titleInput && 'value' in titleInput ? titleInput.value.trim() : '';
      const file = fileInput instanceof HTMLInputElement ? fileInput.files?.[0] : null;

      const errs = {};
      if (!title) errs.title = 'Vui lòng nhập tiêu đề CV.';
      if (!file) {
        errs.file = 'Vui lòng chọn tệp PDF, DOC hoặc DOCX.';
      } else if (file.size > MAX_CV_BYTES) {
        errs.file = 'Kích thước tệp không được vượt quá 5MB.';
      } else if (file.type && !ALLOWED_CV_MIMES.includes(file.type)) {
        errs.file = 'Chỉ chấp nhận tệp định dạng PDF, DOC hoặc DOCX.';
      }
      if (Object.keys(errs).length > 0) {
        showFieldErrors(form, errs);
        return;
      }

      const fd = new FormData();
      fd.append('title', title);
      fd.append('file', file);
      if (!isReplace) {
        const isDefEl = form.elements.namedItem('isDefault');
        const isPubEl = form.elements.namedItem('isPublic');
        fd.append('isDefault', String(Boolean(isDefEl instanceof HTMLInputElement && isDefEl.checked)));
        fd.append('isPublic', String(Boolean(isPubEl instanceof HTMLInputElement && isPubEl.checked)));
      }

      setButtonLoading(submitBtn, true, 'Đang tải lên...');
      try {
        if (isReplace) {
          await apiClient.patch(`/seeker/cvs/${replaceTarget.id}/settings`, fd);
          toast.success('Đã thay thế tệp CV mới thành công.');
        } else {
          await apiClient.post('/seeker/cvs/upload', fd);
          toast.success('Tải lên tệp CV thành công.');
        }
        modal.close();
        loadCvs();
      } catch (err) {
        if (alertEl) {
          alertEl.innerHTML = `<div class="form-alert form-alert-error">${icon('alertCircle', 'icon-sm')}<span>${esc(err?.message || 'Không thể tải lên tệp CV.')}</span></div>`;
        }
      } finally {
        setButtonLoading(submitBtn, false);
      }
    };

    submitBtn?.addEventListener('click', handleUpload);
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      handleUpload();
    });
  };

  const unbind = delegate(mainEl, 'click', '[data-cvs-action], [data-cv-action], [data-action]', async (_, target) => {
    const emptyAction = target.getAttribute('data-action');
    if (emptyAction === 'retry-cvs') {
      loadCvs();
      return;
    }
    if (emptyAction === 'open-create') {
      openOnlineCvModal(null);
      return;
    }

    const headerAction = target.getAttribute('data-cvs-action');
    if (headerAction === 'open-create') {
      openOnlineCvModal(null);
      return;
    }
    if (headerAction === 'open-upload') {
      openUploadCvModal(null);
      return;
    }

    const cvAction = target.getAttribute('data-cv-action');
    const cvId = Number(target.getAttribute('data-cv-id'));
    const cv = cvs.find((item) => item.id === cvId);
    if (!cvAction || !cv) return;

    if (cvAction === 'preview') {
      openCvPreviewModal(cv, {
        onSaveTemplate: async (templateCode) => {
          const { data } = await apiClient.patch(`/seeker/cvs/${cv.id}/settings`, { templateCode });
          const idx = cvs.findIndex((i) => i.id === cv.id);
          if (idx !== -1) cvs[idx] = data;
          renderList();
        },
      });
      return;
    }

    if (cvAction === 'edit') {
      openOnlineCvModal(cv);
      return;
    }

    if (cvAction === 'replace-file') {
      openUploadCvModal(cv);
      return;
    }

    if (cvAction === 'set-default') {
      try {
        await apiClient.patch(`/seeker/cvs/${cv.id}/settings`, { isDefault: true });
        toast.success(`Đã đặt "${cv.title}" làm CV mặc định.`);
        loadCvs();
      } catch (err) {
        toast.error(err?.message || 'Không thể đặt CV mặc định.');
      }
      return;
    }

    if (cvAction === 'toggle-public') {
      const nextPublic = !cv.isPublic;
      try {
        await apiClient.patch(`/seeker/cvs/${cv.id}/settings`, { isPublic: nextPublic });
        toast.success(
          nextPublic
            ? `Đã bật chế độ Đang tìm việc cho "${cv.title}".`
            : `Đã chuyển "${cv.title}" sang chế độ riêng tư.`
        );
        loadCvs();
      } catch (err) {
        toast.error(err?.message || 'Không thể cập nhật trạng thái hiển thị.');
      }
      return;
    }

    if (cvAction === 'delete') {
      const confirmed = await confirmDialog({
        title: 'Xóa CV vào Thùng rác',
        message: `Bạn có chắc chắn muốn chuyển "${cv.title}" vào Thùng rác? (Không thể xóa nếu CV đang gắn với đơn ứng tuyển đang xử lý.)`,
        confirmLabel: 'Xóa CV',
        variant: 'danger',
      });
      if (!confirmed) return;

      try {
        await apiClient.delete(`/seeker/cvs/${cv.id}`);
        toast.success('Đã chuyển CV vào Thùng rác.');
        loadCvs();
      } catch (err) {
        toast.error(err?.message || 'Không thể xóa CV này.');
      }
    }
  });

  loadCvs();

  return () => {
    isDisposed = true;
    unbind();
    cleanup();
  };
}
