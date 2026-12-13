import { apiClient } from '../../core/apiClient.js';
import { delegate, esc, renderSkeleton } from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { AppModal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';
import { formatDate, formatSalary } from '../public/jobFormatters.js';

const MAX_CV_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;

/**
 * Open the Job Application Modal (Phase 6 — FR5.1).
 * Allows a SEEKER to select an existing CV (default prioritized first) or upload a new PDF/DOC/DOCX file,
 * add an optional cover letter, and submit to POST /api/v1/applications.
 *
 * @param {{ id?: number, jobId?: number, title: string, companyName?: string, company?: { companyName?: string }, salaryMin?: number, salaryMax?: number, deadline?: string }} job
 * @param {{ onSuccess?: (application: any) => void, onGoToCvs?: () => void }} [options]
 */
export function openApplyJobModal(job, { onSuccess, onGoToCvs } = {}) {
  const jobId = job.jobId ?? job.id;
  const companyName = job.companyName || job.company?.companyName || 'Doanh nghiệp';

  let isDisposed = false;
  let isSubmitting = false;
  let mode = 'existing'; // 'existing' | 'upload'
  let cvs = [];
  let selectedCvId = null;
  let selectedFile = null;
  let unbindClicks = null;
  let unbindChanges = null;

  const modal = new AppModal({
    title: 'Nộp hồ sơ ứng tuyển',
    size: 'md',
    content: `
      <div class="apply-job-banner mb-4">
        <div class="font-semibold" style="color: var(--tx); line-height: 1.35;">${esc(job.title)}</div>
        <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
          <span>${esc(companyName)}</span>
          ${
            job.salaryMin != null || job.salaryMax != null
              ? `<span>·</span><span style="color: var(--pr); font-weight: 600;">${esc(formatSalary(job.salaryMin, job.salaryMax))}</span>`
              : ''
          }
          ${job.deadline ? `<span>·</span><span>Hạn nộp: ${esc(formatDate(job.deadline))}</span>` : ''}
        </div>
      </div>

      <div id="apply-form-alert" class="hidden"></div>

      <form id="apply-job-form" novalidate>
        <div class="form-group">
          <label class="form-label">Chọn phương thức nộp CV <span class="required">*</span></label>
          <div class="role-switch-grid" data-apply-mode-group>
            <label class="role-switch-card is-selected" data-apply-mode-card="existing">
              <input type="radio" name="applyMode" value="existing" checked />
              ${icon('fileText', 'icon-sm')}
              <div>
                <div class="role-switch-title">CV có sẵn</div>
                <div class="role-switch-sub">Ưu tiên CV mặc định</div>
              </div>
            </label>
            <label class="role-switch-card" data-apply-mode-card="upload">
              <input type="radio" name="applyMode" value="upload" />
              ${icon('upload', 'icon-sm')}
              <div>
                <div class="role-switch-title">Tải lên CV mới</div>
                <div class="role-switch-sub">PDF, DOC, DOCX ≤ 5MB</div>
              </div>
            </label>
          </div>
        </div>

        <div id="apply-existing-section" class="form-group">
          <label class="form-label">Chọn CV của bạn <span class="required">*</span></label>
          <div id="apply-cv-list">${renderSkeleton({ variant: 'lines', count: 3 })}</div>
          <div class="form-error hidden" id="apply-cv-error"></div>
        </div>

        <div id="apply-upload-section" class="hidden">
          <div class="form-group">
            <label class="form-label" for="apply-cv-title">Tiêu đề CV (tùy chọn)</label>
            <input
              type="text"
              id="apply-cv-title"
              name="cvTitle"
              class="form-control"
              maxlength="180"
              placeholder="VD: CV Backend Developer - 2026 (để trống sẽ lấy theo tên tệp)"
            />
          </div>
          <div class="form-group">
            <label class="form-label" for="apply-cv-file">Tệp CV đính kèm <span class="required">*</span></label>
            <input
              type="file"
              id="apply-cv-file"
              name="file"
              class="form-control"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            />
            <div class="form-hint" id="apply-file-hint">
              Chấp nhận định dạng PDF, DOC, DOCX với dung lượng tối đa 5MB.
            </div>
            <div class="form-error hidden" id="apply-file-error"></div>
          </div>
        </div>

        <div class="form-group">
          <div class="flex items-center justify-between">
            <label class="form-label" for="apply-cover-letter">Thư giới thiệu (tùy chọn)</label>
            <span class="text-xs text-muted" id="apply-cover-counter">0 / 3000</span>
          </div>
          <textarea
            id="apply-cover-letter"
            name="coverLetter"
            class="form-textarea"
            rows="4"
            maxlength="3000"
            placeholder="Giới thiệu ngắn gọn về kinh nghiệm, thế mạnh và lý do bạn phù hợp với vị trí này..."
          ></textarea>
          <div class="form-error hidden" id="apply-cover-error"></div>
        </div>

        <div class="form-alert form-alert-info" style="margin-bottom: 0;">
          ${icon('info', 'icon-sm')}
          <span>
            Hệ thống sẽ tự động chụp bản sao cố định (Snapshot) của CV tại thời điểm nộp. Việc chỉnh sửa CV sau này sẽ không làm thay đổi hồ sơ đã gửi cho Nhà tuyển dụng.
          </span>
        </div>
      </form>
    `,
    footer: `
      <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
      <button type="submit" form="apply-job-form" class="btn btn-primary" id="apply-submit-btn">
        ${icon('send', 'icon-sm')}
        <span>Xác nhận ứng tuyển</span>
      </button>
    `,
    onClose: () => {
      isDisposed = true;
      if (unbindClicks) unbindClicks();
      if (unbindChanges) unbindChanges();
    },
  }).open();

  const dialog = modal.dialogEl;
  const form = dialog?.querySelector('#apply-job-form');
  const alertEl = dialog?.querySelector('#apply-form-alert');
  const existingSection = dialog?.querySelector('#apply-existing-section');
  const uploadSection = dialog?.querySelector('#apply-upload-section');
  const cvListEl = dialog?.querySelector('#apply-cv-list');
  const cvErrorEl = dialog?.querySelector('#apply-cv-error');
  const fileInput = dialog?.querySelector('#apply-cv-file');
  const fileHintEl = dialog?.querySelector('#apply-file-hint');
  const fileErrorEl = dialog?.querySelector('#apply-file-error');
  const coverInput = dialog?.querySelector('#apply-cover-letter');
  const coverCounterEl = dialog?.querySelector('#apply-cover-counter');
  const coverErrorEl = dialog?.querySelector('#apply-cover-error');
  const submitBtn = dialog?.querySelector('#apply-submit-btn');

  const clearErrors = () => {
    if (alertEl) {
      alertEl.className = 'hidden';
      alertEl.innerHTML = '';
    }
    [cvErrorEl, fileErrorEl, coverErrorEl].forEach((el) => {
      if (el) {
        el.textContent = '';
        el.classList.add('hidden');
      }
    });
  };

  const showAlert = (message) => {
    if (!alertEl) return;
    alertEl.className = 'form-alert form-alert-error';
    alertEl.innerHTML = `${icon('alertCircle', 'icon-sm')}<span>${esc(message)}</span>`;
  };

  const showFieldError = (el, message) => {
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
  };

  const setMode = (nextMode) => {
    mode = nextMode;
    clearErrors();
    dialog?.querySelectorAll('[data-apply-mode-card]').forEach((card) => {
      const cardMode = card.getAttribute('data-apply-mode-card');
      const isSelected = cardMode === mode;
      card.classList.toggle('is-selected', isSelected);
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = isSelected;
    });
    existingSection?.classList.toggle('hidden', mode !== 'existing');
    uploadSection?.classList.toggle('hidden', mode !== 'upload');
  };

  const renderCvOptions = () => {
    if (!cvListEl) return;
    if (!cvs.length) {
      cvListEl.innerHTML = `
        <div class="apply-empty-cv">
          <div class="text-sm font-semibold" style="color: var(--tx);">Bạn chưa có CV nào trong hệ thống</div>
          <div class="text-xs text-muted mt-1">
            Bạn có thể chuyển sang tab <strong>Tải lên CV mới</strong> ngay tại đây để ứng tuyển nhanh.
          </div>
          <div class="flex items-center gap-2 mt-3 flex-wrap">
            <button type="button" class="btn btn-primary btn-sm" data-apply-action="switch-upload">
              ${icon('upload', 'icon-sm')}
              <span>Tải lên CV ngay</span>
            </button>
            ${
              typeof onGoToCvs === 'function'
                ? `<button type="button" class="btn btn-secondary btn-sm" data-apply-action="go-cvs">
                    ${icon('fileText', 'icon-sm')}
                    <span>Tạo CV trực tuyến</span>
                  </button>`
                : ''
            }
          </div>
        </div>
      `;
      return;
    }

    // Prioritize default CV first (API already returns isDefault DESC, updatedAt DESC)
    const sorted = [...cvs].sort((a, b) => Number(Boolean(b.isDefault)) - Number(Boolean(a.isDefault)));
    if (!selectedCvId || !sorted.some((c) => c.id === selectedCvId)) {
      selectedCvId = sorted[0].id;
    }

    cvListEl.innerHTML = `
      <div class="apply-cv-list">
        ${sorted
          .map((cv) => {
            const isSel = cv.id === selectedCvId;
            const isOnline = cv.cvType === 'ONLINE';
            return `
              <label class="apply-cv-option ${isSel ? 'is-selected' : ''}" data-apply-cv-option="${esc(cv.id)}">
                <input
                  type="radio"
                  name="selectedCvId"
                  value="${esc(cv.id)}"
                  ${isSel ? 'checked' : ''}
                />
                <div class="apply-cv-option-body">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-semibold text-sm" style="color: var(--tx);">${esc(cv.title)}</span>
                    ${
                      cv.isDefault
                        ? `<span class="badge badge-blue">${icon('star', 'icon-sm')}<span>Mặc định</span></span>`
                        : ''
                    }
                    <span class="badge ${isOnline ? 'badge-green' : 'badge-slate'}">
                      ${esc(isOnline ? 'CV trực tuyến' : 'File tải lên')}
                    </span>
                  </div>
                  <div class="text-xs text-muted mt-1">
                    ${
                      isOnline
                        ? `Mẫu ${esc(cv.templateCode || 't0').toUpperCase()} · Cập nhật ${esc(formatDate(cv.updatedAt))}`
                        : `${esc(cv.fileName || 'Tệp đính kèm')} · Cập nhật ${esc(formatDate(cv.updatedAt))}`
                    }
                  </div>
                </div>
              </label>
            `;
          })
          .join('')}
      </div>
    `;
  };

  const loadMyCvs = async () => {
    if (!cvListEl) return;
    cvListEl.innerHTML = renderSkeleton({ variant: 'lines', count: 3 });
    try {
      const { data } = await apiClient.get('/seeker/cvs');
      if (isDisposed) return;
      cvs = Array.isArray(data) ? data : [];
      if (cvs.length === 0 && typeof onGoToCvs === 'function') {
        toast.info('Bạn chưa có CV nào. Hệ thống chuyển sang trang tạo CV và sẽ tự quay lại ứng tuyển sau khi tạo xong.');
        modal.close();
        onGoToCvs(jobId);
        return;
      }
      renderCvOptions();
    } catch (err) {
      if (isDisposed) return;
      cvListEl.innerHTML = `
        <div class="form-alert form-alert-error" style="margin-bottom: 0;">
          ${icon('alertCircle', 'icon-sm')}
          <span>${esc(err?.message || 'Không thể tải danh sách CV. Bạn có thể thử tải lại hoặc tải lên CV mới.')}</span>
        </div>
      `;
    }
  };

  const setSubmitting = (loading) => {
    isSubmitting = loading;
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.innerHTML = loading
      ? `<span>Đang gửi hồ sơ...</span>`
      : `${icon('send', 'icon-sm')}<span>Xác nhận ứng tuyển</span>`;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    clearErrors();

    const coverLetter = (coverInput?.value || '').trim();
    if (coverLetter.length > 3000) {
      showFieldError(coverErrorEl, 'Thư giới thiệu tối đa 3000 ký tự.');
      return;
    }

    if (mode === 'existing') {
      if (!selectedCvId) {
        showFieldError(cvErrorEl, 'Vui lòng chọn một CV để ứng tuyển hoặc chuyển sang Tải lên CV mới.');
        return;
      }
    } else {
      if (!selectedFile) {
        showFieldError(fileErrorEl, 'Vui lòng chọn tệp CV định dạng PDF, DOC hoặc DOCX.');
        return;
      }
      if (!ALLOWED_EXT.test(selectedFile.name)) {
        showFieldError(fileErrorEl, 'Chỉ chấp nhận tệp định dạng .pdf, .doc hoặc .docx.');
        return;
      }
      if (selectedFile.size > MAX_CV_BYTES) {
        showFieldError(fileErrorEl, 'Dung lượng tệp CV vượt quá giới hạn tối đa 5MB.');
        return;
      }
    }

    setSubmitting(true);
    try {
      let result;
      if (mode === 'existing') {
        result = await apiClient.post('/applications', {
          jobId,
          cvId: selectedCvId,
          coverLetter: coverLetter || null,
        });
      } else {
        const fd = new FormData();
        fd.append('jobId', String(jobId));
        fd.append('file', selectedFile);
        const cvTitleVal = (dialog?.querySelector('#apply-cv-title')?.value || '').trim();
        if (cvTitleVal) fd.append('cvTitle', cvTitleVal);
        if (coverLetter) fd.append('coverLetter', coverLetter);
        result = await apiClient.post('/applications', fd);
      }

      if (isDisposed) return;
      toast.success(result?.message || 'Nộp hồ sơ ứng tuyển thành công!');
      modal.close();
      if (typeof onSuccess === 'function') {
        onSuccess(result?.data);
      }
    } catch (err) {
      if (isDisposed) return;
      setSubmitting(false);
      showAlert(err?.message || 'Không thể nộp hồ sơ ứng tuyển. Vui lòng thử lại.');
      toast.error(err?.message || 'Nộp hồ sơ ứng tuyển thất bại.');
    }
  };

  form?.addEventListener('submit', onSubmit);

  coverInput?.addEventListener('input', () => {
    if (coverCounterEl) {
      coverCounterEl.textContent = `${coverInput.value.length} / 3000`;
    }
  });

  if (dialog) {
    unbindClicks = delegate(dialog, 'click', '[data-apply-action]', (_, target) => {
      const action = target.getAttribute('data-apply-action');
      if (action === 'switch-upload') {
        setMode('upload');
        return;
      }
      if (action === 'go-cvs') {
        modal.close();
        if (typeof onGoToCvs === 'function') onGoToCvs(jobId);
      }
    });

    unbindChanges = delegate(dialog, 'change', 'input[name="applyMode"], input[name="selectedCvId"], #apply-cv-file', (_, target) => {
      if (target.name === 'applyMode') {
        setMode(target.value);
        return;
      }
      if (target.name === 'selectedCvId') {
        selectedCvId = Number(target.value);
        dialog.querySelectorAll('[data-apply-cv-option]').forEach((opt) => {
          opt.classList.toggle('is-selected', Number(opt.getAttribute('data-apply-cv-option')) === selectedCvId);
        });
        return;
      }
      if (target.id === 'apply-cv-file' && target instanceof HTMLInputElement) {
        selectedFile = target.files?.[0] || null;
        if (fileHintEl) {
          fileHintEl.textContent = selectedFile
            ? `Đã chọn: ${selectedFile.name} (${(selectedFile.size / 1024 / 1024).toFixed(2)} MB)`
            : 'Chấp nhận định dạng PDF, DOC, DOCX với dung lượng tối đa 5MB.';
        }
        if (fileErrorEl) {
          fileErrorEl.textContent = '';
          fileErrorEl.classList.add('hidden');
        }
      }
    });
  }

  loadMyCvs();
  return modal;
}
