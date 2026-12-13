import { apiClient, ApiError } from '../../core/apiClient.js';
import { getAuthState, ROLES } from '../../core/authStore.js';
import {
  $,
  clearFieldErrors,
  delegate,
  esc,
  renderSkeleton,
  showFieldErrors,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { bindComboboxes, normalizeForSearch } from '../../components/combobox.js';
import { AppModal, confirmDialog } from '../../components/modal.js';
import { renderDataTable } from '../../components/table.js';
import { toast } from '../../components/toast.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';
import { formatDate, formatSalary } from '../public/jobFormatters.js';
import { openJobDetailModal } from '../public/jobDetailModal.js';

const JOB_STATUS_META = {
  DRAFT: { label: 'Bản nháp', cls: 'badge-slate' },
  PENDING: { label: 'Chờ duyệt', cls: 'badge-amber' },
  APPROVED: { label: 'Đang tuyển', cls: 'badge-green' },
  REJECTED: { label: 'Bị từ chối', cls: 'badge-red' },
  HIDDEN: { label: 'Đang ẩn', cls: 'badge-slate' },
  CLOSED: { label: 'Đã đóng', cls: 'badge-slate' },
};

const EXPERIENCE_PRESETS = [
  'Không yêu cầu',
  'Dưới 1 năm',
  '1-2 năm',
  '2-3 năm',
  '3-5 năm',
  'Trên 5 năm',
];

const LOCATION_EXTRA_SUGGESTIONS = [
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Đà Nẵng',
  'Hải Phòng',
  'Cần Thơ',
  'Bình Dương',
  'Đồng Nai',
  'Làm việc từ xa',
];

const WORK_TYPE_EXTRA_SUGGESTIONS = [
  'Toàn thời gian',
  'Bán thời gian',
  'Hybrid',
  'Làm việc từ xa (Remote)',
  'Thực tập',
  'Freelance / Hợp đồng',
];

const LEVEL_EXTRA_SUGGESTIONS = [
  'Thực tập sinh',
  'Fresher',
  'Nhân viên (Junior)',
  'Chuyên viên (Middle)',
  'Trưởng nhóm (Senior)',
  'Trưởng phòng (Manager)',
];

function mergeUniqueSuggestions(primaryList = [], fallbackList = []) {
  const seen = new Set();
  const result = [];
  const pushItem = (raw) => {
    const label = typeof raw === 'string' ? raw.trim() : String(raw?.name || '').trim();
    if (!label) return;
    const key = normalizeForSearch(label);
    if (!seen.has(key)) {
      seen.add(key);
      result.push({ value: label, label });
    }
  };
  (primaryList || []).forEach(pushItem);
  (fallbackList || []).forEach(pushItem);
  return result;
}

function renderFormCombobox({ id, name, placeholder = '', value = '', maxlength = 120, required = false } = {}) {
  const hasValue = Boolean(String(value || '').trim());
  return `
    <div class="combo-wrap" data-combo="${esc(name)}">
      <input
        type="text"
        id="${esc(id)}"
        name="${esc(name)}"
        class="form-control combo-input"
        value="${esc(value)}"
        placeholder="${esc(placeholder)}"
        maxlength="${esc(maxlength)}"
        autocomplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="false"
        aria-controls="${esc(id)}-listbox"
        ${required ? 'required' : ''}
      />
      <button
        type="button"
        class="combo-clear"
        data-combo-clear
        aria-label="Xóa nội dung"
        title="Xóa nội dung"
        ${hasValue ? '' : 'hidden'}
      >
        ${icon('x', 'icon-sm')}
      </button>
      <button
        type="button"
        class="combo-chev-btn"
        data-combo-toggle
        tabindex="-1"
        aria-label="Mở danh sách gợi ý"
      >
        ${icon('chevronDown', 'icon-sm')}
      </button>
      <div class="combo-dropdown" id="${esc(id)}-listbox" role="listbox" hidden></div>
    </div>
  `;
}

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function renderStatusBadge(job) {
  const meta = JOB_STATUS_META[job.status] || { label: job.status, cls: 'badge-slate' };
  return `
    <div class="flex items-center gap-1 flex-wrap">
      <span class="badge ${esc(meta.cls)}">${esc(meta.label)}</span>
      ${
        job.expired && job.status === 'APPROVED'
          ? `<span class="badge badge-red">${icon('clock', 'icon-sm')}<span>Quá hạn</span></span>`
          : ''
      }
      ${
        job.filled
          ? `<span class="badge badge-amber">${icon('lock', 'icon-sm')}<span>Đã tuyển đủ (${esc(job.hiredCount)}/${esc(job.quantity)})</span></span>`
          : job.hiredCount > 0
            ? `<span class="badge badge-blue">Đã tuyển ${esc(job.hiredCount)}/${esc(job.quantity)}</span>`
            : ''
      }
    </div>
  `;
}

function renderSelectOptions(items, { valueKey = 'name', labelKey = 'name', selected = '', placeholder = 'Chọn...' } = {}) {
  const opts = [`<option value="">${esc(placeholder)}</option>`];
  let matched = false;
  (items || []).forEach((item) => {
    const val = typeof item === 'string' ? item : String(item[valueKey] ?? '');
    const lbl = typeof item === 'string' ? item : String(item[labelKey] ?? '');
    const isSel = String(selected ?? '') === val;
    if (isSel) matched = true;
    opts.push(`<option value="${esc(val)}"${isSel ? ' selected' : ''}>${esc(lbl)}</option>`);
  });
  if (selected && !matched) {
    opts.push(`<option value="${esc(selected)}" selected>${esc(selected)}</option>`);
  }
  return opts.join('');
}

/**
 * Open Create / Edit Job Modal for Employer.
 */
function openEmployerJobModal({ job = null, categories = null, onSaved } = {}) {
  const isEdit = Boolean(job);
  const isEditingApproved = isEdit && job.status === 'APPROVED';
  let isSubmitting = false;
  let submitIntent = 'draft'; // 'draft' | 'review'

  const todayIso = getTodayIso();
  const defaultDeadline = job?.deadline || todayIso;

  const industryList = categories?.industries || [];
  const initialIndustry = industryList.find((ind) => String(ind.id) === String(job?.industryId ?? ''));
  const initialIndustryName = job?.industryName || initialIndustry?.name || '';
  let selectedIndustryId = job?.industryId != null ? String(job.industryId) : '';
  let comboApi = null;

  const modal = new AppModal({
    title: isEdit ? 'Chỉnh sửa Tin tuyển dụng' : 'Đăng tin tuyển dụng mới',
    size: 'lg',
    onClose: () => {
      comboApi?.cleanup();
      comboApi = null;
    },
    content: `
      ${
        isEditingApproved
          ? `
            <div class="form-alert form-alert-warning mb-4" role="status">
              ${icon('alertTriangle', 'icon-sm')}
              <span>
                Tin tuyển dụng này đang ở trạng thái <strong>Đang tuyển (APPROVED)</strong>.
                Khi lưu chỉnh sửa, tin sẽ tự động chuyển về <strong>Chờ duyệt (PENDING)</strong> để Quản trị viên kiểm duyệt lại.
              </span>
            </div>
          `
          : ''
      }

      ${
        isEdit && job.moderationReason && (job.status === 'REJECTED' || job.status === 'HIDDEN')
          ? `
            <div class="form-alert form-alert-error mb-4" role="alert">
              ${icon('alertCircle', 'icon-sm')}
              <span>
                <strong>Lý do ${job.status === 'REJECTED' ? 'từ chối' : 'ẩn tin'}:</strong> ${esc(job.moderationReason)}
              </span>
            </div>
          `
          : ''
      }

      <div id="emp-job-form-alert" class="hidden"></div>

      <form id="employer-job-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="ej-title">Tiêu đề tin tuyển dụng <span class="required">*</span></label>
          <input
            type="text"
            id="ej-title"
            name="title"
            class="form-control"
            maxlength="200"
            value="${esc(job?.title || '')}"
            placeholder="VD: Senior Java Spring Boot Developer"
            required
          />
          <div class="form-error hidden" data-error-for="title"></div>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="ej-industry">Ngành nghề</label>
            <input type="hidden" name="industryId" value="${esc(selectedIndustryId)}" />
            ${renderFormCombobox({
              id: 'ej-industry',
              name: 'industryText',
              value: initialIndustryName,
              placeholder: 'Nhập hoặc chọn ngành nghề (VD: Công nghệ thông tin)',
              maxlength: 120,
            })}
            <div class="form-error hidden" data-error-for="industryId"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-location">Địa điểm làm việc <span class="required">*</span></label>
            ${renderFormCombobox({
              id: 'ej-location',
              name: 'location',
              value: job?.location || '',
              placeholder: 'Nhập hoặc chọn địa điểm (VD: Hà Nội, TP. Hồ Chí Minh...)',
              maxlength: 120,
              required: true,
            })}
            <div class="form-error hidden" data-error-for="location"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-work-type">Hình thức làm việc <span class="required">*</span></label>
            ${renderFormCombobox({
              id: 'ej-work-type',
              name: 'workType',
              value: job?.workType || '',
              placeholder: 'Nhập hoặc chọn hình thức (VD: Toàn thời gian, Hybrid...)',
              maxlength: 60,
              required: true,
            })}
            <div class="form-error hidden" data-error-for="workType"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-level">Cấp bậc <span class="required">*</span></label>
            ${renderFormCombobox({
              id: 'ej-level',
              name: 'level',
              value: job?.level || '',
              placeholder: 'Nhập hoặc chọn cấp bậc (VD: Junior, Senior, Trưởng nhóm...)',
              maxlength: 60,
              required: true,
            })}
            <div class="form-error hidden" data-error-for="level"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-exp">Kinh nghiệm yêu cầu</label>
            ${renderFormCombobox({
              id: 'ej-exp',
              name: 'experienceReq',
              value: job?.experienceReq || '',
              placeholder: 'Nhập hoặc chọn kinh nghiệm (VD: Không yêu cầu, 1-2 năm...)',
              maxlength: 60,
            })}
            <div class="form-error hidden" data-error-for="experienceReq"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-quantity">Số lượng tuyển <span class="required">*</span></label>
            <input
              type="number"
              id="ej-quantity"
              name="quantity"
              class="form-control"
              min="1"
              step="1"
              value="${esc(job?.quantity ?? 1)}"
              required
            />
            <div class="form-error hidden" data-error-for="quantity"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-salary-min">Lương tối thiểu (VNĐ) <span class="required">*</span></label>
            <input
              type="number"
              id="ej-salary-min"
              name="salaryMin"
              class="form-control"
              min="1"
              step="500000"
              value="${esc(job?.salaryMin != null ? Number(job.salaryMin) : '')}"
              placeholder="VD: 15000000"
              required
            />
            <div class="form-error hidden" data-error-for="salaryMin"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-salary-max">Lương tối đa (VNĐ) <span class="required">*</span></label>
            <input
              type="number"
              id="ej-salary-max"
              name="salaryMax"
              class="form-control"
              min="1"
              step="500000"
              value="${esc(job?.salaryMax != null ? Number(job.salaryMax) : '')}"
              placeholder="VD: 25000000"
              required
            />
            <div class="form-error hidden" data-error-for="salaryMax"></div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ej-deadline">Hạn nộp hồ sơ <span class="required">*</span></label>
          <input
            type="date"
            id="ej-deadline"
            name="deadline"
            class="form-control"
            min="${esc(todayIso)}"
            value="${esc(defaultDeadline)}"
            required
          />
          <div class="form-error hidden" data-error-for="deadline"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ej-description">Mô tả công việc <span class="required">*</span></label>
          <textarea
            id="ej-description"
            name="description"
            class="form-textarea"
            rows="4"
            placeholder="Mô tả trách nhiệm, công việc chính và dự án ứng viên sẽ tham gia..."
            required
          >${esc(job?.description || '')}</textarea>
          <div class="form-error hidden" data-error-for="description"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ej-requirements">Yêu cầu ứng viên <span class="required">*</span></label>
          <textarea
            id="ej-requirements"
            name="requirements"
            class="form-textarea"
            rows="4"
            placeholder="Liệt kê kỹ năng chuyên môn, kinh nghiệm, bằng cấp yêu cầu..."
            required
          >${esc(job?.requirements || '')}</textarea>
          <div class="form-error hidden" data-error-for="requirements"></div>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label" for="ej-benefits">Quyền lợi được hưởng</label>
          <textarea
            id="ej-benefits"
            name="benefits"
            class="form-textarea"
            rows="3"
            placeholder="Thưởng, bảo hiểm, chế độ đào tạo, làm việc linh hoạt..."
          >${esc(job?.benefits || '')}</textarea>
          <div class="form-error hidden" data-error-for="benefits"></div>
        </div>
      </form>
    `,
    footer: `
      <div class="job-detail-footer-actions">
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        ${
          !isEditingApproved
            ? `<button type="button" class="btn btn-soft" data-ej-submit="draft">
                ${icon('save', 'icon-sm')}
                <span>Lưu nháp</span>
              </button>`
            : ''
        }
        <button type="button" class="btn btn-primary" data-ej-submit="review">
          ${icon('send', 'icon-sm')}
          <span>${isEditingApproved ? 'Lưu & Gửi duyệt lại' : 'Gửi duyệt tin'}</span>
        </button>
      </div>
    `,
  }).open();

  const dialog = modal.dialogEl;
  const form = dialog?.querySelector('#employer-job-form');
  const alertEl = dialog?.querySelector('#emp-job-form-alert');
  const industryIdHidden = form?.querySelector('input[name="industryId"]');

  const syncIndustryHidden = (nextId) => {
    selectedIndustryId = nextId ? String(nextId) : '';
    if (industryIdHidden instanceof HTMLInputElement) {
      industryIdHidden.value = selectedIndustryId;
    }
  };

  if (form) {
    comboApi = bindComboboxes(form, {
      onSelect: (name, opt) => {
        if (name === 'industryText') {
          syncIndustryHidden(opt?.value || '');
        }
      },
      onInputChange: (name, rawText) => {
        if (name === 'industryText') {
          const norm = normalizeForSearch(rawText);
          if (!norm) {
            syncIndustryHidden('');
          } else {
            const exact = industryList.find((ind) => normalizeForSearch(ind.name) === norm);
            syncIndustryHidden(exact ? exact.id : '');
          }
        }
      },
    });

    comboApi.setOptions(
      'industryText',
      industryList.map((ind) => ({ value: String(ind.id), label: ind.name }))
    );
    comboApi.setOptions(
      'location',
      mergeUniqueSuggestions(categories?.locations || [], LOCATION_EXTRA_SUGGESTIONS)
    );
    comboApi.setOptions(
      'workType',
      mergeUniqueSuggestions(categories?.workTypes || [], WORK_TYPE_EXTRA_SUGGESTIONS)
    );
    comboApi.setOptions(
      'level',
      mergeUniqueSuggestions(categories?.levels || [], LEVEL_EXTRA_SUGGESTIONS)
    );
    comboApi.setOptions(
      'experienceReq',
      mergeUniqueSuggestions(EXPERIENCE_PRESETS, categories?.experiences || [])
    );
  }

  const setButtonsDisabled = (disabled) => {
    dialog?.querySelectorAll('[data-ej-submit]').forEach((btn) => {
      btn.disabled = disabled;
    });
  };

  const showAlert = (msg) => {
    if (!alertEl) return;
    alertEl.className = 'form-alert form-alert-error';
    alertEl.innerHTML = `${icon('alertCircle', 'icon-sm')}<span>${esc(msg)}</span>`;
  };

  const handleSubmit = async (intent) => {
    if (!form || isSubmitting) return;
    submitIntent = intent;
    clearFieldErrors(form);
    if (alertEl) {
      alertEl.className = 'hidden';
      alertEl.innerHTML = '';
    }

    const fd = new FormData(form);
    const title = String(fd.get('title') || '').trim();
    const industryRaw = String(fd.get('industryId') || '').trim();
    const location = String(fd.get('location') || '').trim();
    const workType = String(fd.get('workType') || '').trim();
    const level = String(fd.get('level') || '').trim();
    const experienceReq = String(fd.get('experienceReq') || '').trim();
    const quantity = Number(fd.get('quantity'));
    const salaryMin = Number(fd.get('salaryMin'));
    const salaryMax = Number(fd.get('salaryMax'));
    const deadline = String(fd.get('deadline') || '').trim();
    const description = String(fd.get('description') || '').trim();
    const requirements = String(fd.get('requirements') || '').trim();
    const benefits = String(fd.get('benefits') || '').trim();

    const errors = {};
    if (!title) errors.title = 'Vui lòng nhập tiêu đề tin tuyển dụng.';
    if (!location) errors.location = 'Vui lòng chọn địa điểm làm việc.';
    if (!workType) errors.workType = 'Vui lòng chọn hình thức làm việc.';
    if (!level) errors.level = 'Vui lòng chọn cấp bậc.';
    if (!Number.isInteger(quantity) || quantity <= 0) errors.quantity = 'Số lượng tuyển phải lớn hơn 0.';
    if (!Number.isFinite(salaryMin) || salaryMin <= 0) errors.salaryMin = 'Mức lương tối thiểu phải lớn hơn 0.';
    if (!Number.isFinite(salaryMax) || salaryMax <= 0) {
      errors.salaryMax = 'Mức lương tối đa phải lớn hơn 0.';
    } else if (Number.isFinite(salaryMin) && salaryMax < salaryMin) {
      errors.salaryMax = 'Mức lương tối đa phải lớn hơn hoặc bằng mức lương tối thiểu.';
    }
    if (!deadline) {
      errors.deadline = 'Vui lòng chọn hạn nộp hồ sơ.';
    } else if (deadline < todayIso) {
      errors.deadline = 'Hạn nộp hồ sơ phải từ ngày hôm nay trở đi.';
    }
    if (!description) errors.description = 'Vui lòng nhập mô tả công việc.';
    if (!requirements) errors.requirements = 'Vui lòng nhập yêu cầu ứng viên.';

    if (Object.keys(errors).length > 0) {
      showFieldErrors(form, errors);
      return;
    }

    const payload = {
      title,
      industryId: industryRaw ? Number(industryRaw) : null,
      location,
      workType,
      level,
      experienceReq: experienceReq || null,
      quantity,
      salaryMin,
      salaryMax,
      description,
      requirements,
      benefits: benefits || null,
      deadline,
      submitForReview: submitIntent === 'review',
    };

    isSubmitting = true;
    setButtonsDisabled(true);
    try {
      const res = isEdit
        ? await apiClient.put(`/employer/jobs/${encodeURIComponent(job.id)}`, payload)
        : await apiClient.post('/employer/jobs', payload);
      toast.success(res?.message || (isEdit ? 'Đã cập nhật tin tuyển dụng.' : 'Đã tạo tin tuyển dụng.'));
      modal.close();
      if (typeof onSaved === 'function') onSaved(res?.data);
    } catch (err) {
      isSubmitting = false;
      setButtonsDisabled(false);
      if (err instanceof ApiError && err.errors) {
        showFieldErrors(form, err.errors);
      }
      showAlert(err?.message || 'Không thể lưu tin tuyển dụng. Vui lòng thử lại.');
    }
  };

  if (dialog) {
    delegate(dialog, 'click', '[data-ej-submit]', (_, btn) => {
      const intent = btn.getAttribute('data-ej-submit') || 'draft';
      handleSubmit(intent);
    });
  }
}

/**
 * Render Employer Job Lifecycle Management Page (Phase 7 — FR6.2–FR6.4).
 */
export function renderEmployerJobsPage({ appRoot, navigate }) {
  let isDisposed = false;
  let jobs = [];
  let categories = null;
  let companyVerification = getAuthState().user?.verificationStatus || 'PENDING';
  let searchKeyword = '';
  let statusFilter = 'ALL';
  let loadError = null;
  let isLoading = true;

  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.EMPLOYER,
    pageTitle: 'Quản lý Tin tuyển dụng',
    activePath: '/employer/jobs',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Quản lý Tin tuyển dụng</h1>
          <p class="page-header-subtitle">
            Tạo mới, lưu nháp, gửi kiểm duyệt, chỉnh sửa hoặc đóng tin tuyển dụng của doanh nghiệp.
          </p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-create-job" data-emp-job-action="create">
          ${icon('plus', 'icon-sm')}
          <span>Đăng tin mới</span>
        </button>
      </section>

      <div id="emp-verification-banner"></div>

      <section class="emp-kpi-grid mb-6" id="emp-jobs-kpis">
        <div class="stat-card"><div class="text-xs text-muted">Tổng tin</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Đang tuyển</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Chờ duyệt</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Bản nháp</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Tổng hồ sơ nộp</div><div class="stat-card-value">—</div></div>
      </section>

      <section class="card mb-4">
        <div class="card-body">
          <div class="saved-filter-bar">
            <div class="search-input-wrap" style="flex: 1; min-width: 220px;">
              <span class="search-input-icon">${icon('search', 'icon-sm')}</span>
              <input
                type="search"
                id="emp-jobs-search"
                class="form-control"
                placeholder="Tìm theo tiêu đề tin, địa điểm, ngành nghề..."
                aria-label="Tìm kiếm tin tuyển dụng"
              />
            </div>

            <select id="emp-jobs-status-filter" class="form-select" style="width: auto; min-width: 190px;" aria-label="Lọc trạng thái tin">
              <option value="ALL">Tất cả trạng thái</option>
              <option value="DRAFT">Bản nháp</option>
              <option value="PENDING">Chờ duyệt</option>
              <option value="APPROVED">Đang tuyển</option>
              <option value="REJECTED">Bị từ chối</option>
              <option value="HIDDEN">Đang ẩn</option>
              <option value="CLOSED">Đã đóng</option>
            </select>
          </div>
        </div>
      </section>

      <section id="emp-jobs-table-container">
        ${renderSkeleton({ variant: 'table', count: 5 })}
      </section>
    `,
  });

  const bannerEl = $('#emp-verification-banner', mainEl);
  const kpisEl = $('#emp-jobs-kpis', mainEl);
  const searchInput = $('#emp-jobs-search', mainEl);
  const statusSelect = $('#emp-jobs-status-filter', mainEl);
  const tableContainer = $('#emp-jobs-table-container', mainEl);
  const createBtn = $('#btn-create-job', mainEl);

  const renderVerificationBanner = () => {
    const isVerified = companyVerification === 'VERIFIED';
    if (createBtn) {
      createBtn.disabled = !isVerified;
      createBtn.title = isVerified
        ? 'Đăng tin tuyển dụng mới'
        : 'Tài khoản doanh nghiệp cần được Quản trị viên xác minh trước khi đăng tin.';
    }
    if (!bannerEl) return;
    if (isVerified) {
      bannerEl.innerHTML = '';
      return;
    }
    bannerEl.innerHTML = `
      <div class="form-alert ${companyVerification === 'REJECTED' ? 'form-alert-error' : 'form-alert-warning'} mb-6">
        ${icon('alertTriangle', 'icon-sm')}
        <div class="flex items-center justify-between gap-3 flex-wrap" style="flex: 1;">
          <span>
            Hồ sơ doanh nghiệp hiện ở trạng thái <strong>${esc(companyVerification)}</strong>.
            Bạn chỉ có thể tạo hoặc gửi duyệt tin tuyển dụng sau khi được Quản trị viên xác minh.
          </span>
          <button type="button" class="btn btn-secondary btn-sm" data-emp-job-nav="/employer/company">
            Xem hồ sơ doanh nghiệp
          </button>
        </div>
      </div>
    `;
  };

  const renderKpis = () => {
    if (!kpisEl) return;
    const total = jobs.length;
    const approved = jobs.filter((j) => j.status === 'APPROVED').length;
    const pending = jobs.filter((j) => j.status === 'PENDING').length;
    const draft = jobs.filter((j) => j.status === 'DRAFT').length;
    const totalApps = jobs.reduce((sum, j) => sum + (Number(j.applicationCount) || 0), 0);

    kpisEl.innerHTML = `
      <div class="stat-card"><div class="text-xs text-muted">Tổng tin</div><div class="stat-card-value">${esc(total)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Đang tuyển</div><div class="stat-card-value" style="color: var(--green);">${esc(approved)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Chờ duyệt</div><div class="stat-card-value" style="color: var(--amber);">${esc(pending)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Bản nháp</div><div class="stat-card-value">${esc(draft)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Tổng hồ sơ nộp</div><div class="stat-card-value" style="color: var(--pr);">${esc(totalApps)}</div></div>
    `;
  };

  const getFilteredJobs = () => {
    const kw = searchKeyword.trim().toLowerCase();
    return jobs.filter((job) => {
      if (statusFilter !== 'ALL' && job.status !== statusFilter) return false;
      if (!kw) return true;
      const hay = [job.title, job.location, job.industryName, job.level, job.workType]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(kw);
    });
  };

  const renderTable = () => {
    if (!tableContainer) return;
    const filtered = getFilteredJobs();

    tableContainer.innerHTML = renderDataTable({
      loading: isLoading,
      error: loadError,
      rows: filtered,
      empty: {
        iconName: 'briefcase',
        title: jobs.length === 0 ? 'Chưa có tin tuyển dụng nào' : 'Không có tin tuyển dụng khớp bộ lọc',
        description:
          jobs.length === 0
            ? 'Tạo tin tuyển dụng đầu tiên để tiếp cận hàng nghìn ứng viên tiềm năng trên JobWeb.'
            : 'Thử thay đổi từ khóa tìm kiếm hoặc chọn trạng thái khác.',
        ctaLabel: jobs.length === 0 && companyVerification === 'VERIFIED' ? 'Đăng tin mới' : '',
        ctaAction: jobs.length === 0 && companyVerification === 'VERIFIED' ? 'create-job-empty' : '',
      },
      columns: [
        {
          key: 'title',
          label: 'Tin tuyển dụng',
          render: (job) => `
            <div style="min-width: 240px;">
              <button
                type="button"
                class="job-card-title-btn"
                data-emp-job-action="preview"
                data-job-id="${esc(job.id)}"
              >
                ${esc(job.title)}
              </button>
              <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
                <span>${esc(job.location)}</span>
                <span>·</span>
                <span>${esc(job.workType)}</span>
                <span>·</span>
                <span style="color: var(--pr); font-weight: 600;">${esc(formatSalary(job.salaryMin, job.salaryMax))}</span>
              </div>
              ${
                job.moderationReason && (job.status === 'REJECTED' || job.status === 'HIDDEN')
                  ? `<div class="emp-moderation-reason mt-2">
                      ${icon('alertCircle', 'icon-sm')}
                      <span><strong>Lý do:</strong> ${esc(job.moderationReason)}</span>
                    </div>`
                  : ''
              }
            </div>
          `,
        },
        {
          key: 'status',
          label: 'Trạng thái',
          render: (job) => renderStatusBadge(job),
        },
        {
          key: 'deadline',
          label: 'Hạn nộp',
          render: (job) => `<span class="text-sm">${esc(formatDate(job.deadline))}</span>`,
        },
        {
          key: 'metrics',
          label: 'Lượt xem / Hồ sơ',
          align: 'center',
          render: (job) => `
            <div class="flex items-center justify-center gap-3 text-xs">
              <span class="badge badge-slate" title="Lượt xem">
                ${icon('eye', 'icon-sm')}
                <span>${esc(job.viewCount)}</span>
              </span>
              <span class="badge badge-blue" title="Hồ sơ đã nộp">
                ${icon('users', 'icon-sm')}
                <span>${esc(job.applicationCount)}</span>
              </span>
            </div>
          `,
        },
        {
          key: 'actions',
          label: 'Thao tác',
          align: 'right',
          render: (job) => {
            const canSubmit =
              companyVerification === 'VERIFIED' &&
              (job.status === 'DRAFT' || job.status === 'REJECTED');
            const canClose =
              job.status === 'APPROVED' || job.status === 'PENDING' || job.status === 'HIDDEN';
            return `
              <div class="flex items-center justify-end gap-1 flex-wrap">
                ${
                  canSubmit
                    ? `<button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-emp-job-action="submit-review"
                        data-job-id="${esc(job.id)}"
                        title="Gửi Quản trị viên duyệt tin"
                      >
                        ${icon('send', 'icon-sm')}
                        <span>Gửi duyệt</span>
                      </button>`
                    : ''
                }
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-emp-job-action="edit"
                  data-job-id="${esc(job.id)}"
                >
                  ${icon('edit', 'icon-sm')}
                  <span>Sửa</span>
                </button>
                ${
                  canClose
                    ? `<button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        data-emp-job-action="close"
                        data-job-id="${esc(job.id)}"
                      >
                        ${icon('lock', 'icon-sm')}
                        <span>Đóng tin</span>
                      </button>`
                    : ''
                }
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  style="color: var(--red);"
                  data-emp-job-action="delete"
                  data-job-id="${esc(job.id)}"
                  title="Xóa tin tuyển dụng"
                >
                  ${icon('trash', 'icon-sm')}
                  <span>Xóa</span>
                </button>
              </div>
            `;
          },
        },
      ],
    });
  };

  const loadData = async () => {
    isLoading = true;
    loadError = null;
    renderTable();
    try {
      const [jobsRes, catsRes, companyRes] = await Promise.all([
        apiClient.get('/employer/jobs'),
        categories ? Promise.resolve({ data: categories }) : apiClient.get('/categories').catch(() => ({ data: null })),
        apiClient.get('/employer/company').catch(() => ({ data: null })),
      ]);
      if (isDisposed) return;
      jobs = Array.isArray(jobsRes.data) ? jobsRes.data : [];
      if (catsRes?.data) categories = catsRes.data;
      if (companyRes?.data?.verificationStatus) {
        companyVerification = companyRes.data.verificationStatus;
      }
      isLoading = false;
      renderVerificationBanner();
      renderKpis();
      renderTable();
    } catch (err) {
      if (isDisposed) return;
      isLoading = false;
      loadError = err?.message || 'Không thể tải danh sách tin tuyển dụng.';
      renderTable();
    }
  };

  const handleQuickSubmitReview = async (job) => {
    if (job.expired) {
      toast.warning('Tin đã quá hạn nộp hồ sơ. Vui lòng cập nhật hạn nộp mới trước khi gửi duyệt.');
      openEmployerJobModal({ job, categories, onSaved: () => loadData() });
      return;
    }
    try {
      const res = await apiClient.put(`/employer/jobs/${encodeURIComponent(job.id)}`, {
        title: job.title,
        industryId: job.industryId,
        location: job.location,
        workType: job.workType,
        level: job.level,
        experienceReq: job.experienceReq,
        quantity: job.quantity,
        salaryMin: job.salaryMin,
        salaryMax: job.salaryMax,
        description: job.description,
        requirements: job.requirements,
        benefits: job.benefits,
        deadline: job.deadline,
        submitForReview: true,
      });
      toast.success(res?.message || 'Đã gửi tin tuyển dụng chờ kiểm duyệt.');
      loadData();
    } catch (err) {
      toast.error(err?.message || 'Không thể gửi duyệt tin tuyển dụng.');
    }
  };

  const handleCloseJob = async (job) => {
    const confirmed = await confirmDialog({
      title: 'Đóng tin tuyển dụng?',
      message: `Tin "${job.title}" sẽ chuyển sang trạng thái Đã đóng (CLOSED) và ngừng hiển thị trên cổng tìm kiếm. Bạn có chắc chắn muốn đóng?`,
      confirmLabel: 'Đóng tin',
      variant: 'primary',
    });
    if (!confirmed) return;
    try {
      const res = await apiClient.patch(`/employer/jobs/${encodeURIComponent(job.id)}/close`);
      toast.success(res?.message || 'Đã đóng tin tuyển dụng.');
      loadData();
    } catch (err) {
      toast.error(err?.message || 'Không thể đóng tin tuyển dụng.');
    }
  };

  const handleDeleteJob = async (job) => {
    const hasApps = Number(job.applicationCount) > 0;
    const confirmed = await confirmDialog({
      title: hasApps ? 'Đóng tin có hồ sơ ứng tuyển?' : 'Xóa tin tuyển dụng?',
      message: hasApps
        ? `Tin "${job.title}" đã có ${job.applicationCount} hồ sơ ứng tuyển. Để bảo toàn dữ liệu ứng viên, hệ thống sẽ tự động chuyển tin sang trạng thái Đã đóng (CLOSED) thay vì xóa.`
        : `Tin "${job.title}" chưa có hồ sơ ứng tuyển và sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày). Bạn có chắc chắn?`,
      confirmLabel: hasApps ? 'Chuyển sang Đã đóng' : 'Chuyển vào Thùng rác',
      variant: hasApps ? 'primary' : 'danger',
    });
    if (!confirmed) return;
    try {
      const res = await apiClient.delete(`/employer/jobs/${encodeURIComponent(job.id)}`);
      toast.success(res?.message || 'Thao tác thành công.');
      loadData();
    } catch (err) {
      toast.error(err?.message || 'Không thể xóa tin tuyển dụng.');
    }
  };

  const onSearchInput = (e) => {
    searchKeyword = e.target?.value || '';
    renderTable();
  };

  const onStatusChange = (e) => {
    statusFilter = e.target?.value || 'ALL';
    renderTable();
  };

  searchInput?.addEventListener('input', onSearchInput);
  statusSelect?.addEventListener('change', onStatusChange);

  const unbindClicks = delegate(
    mainEl,
    'click',
    '[data-emp-job-action], [data-emp-job-nav], [data-action]',
    (_, target) => {
      const navTarget = target.getAttribute('data-emp-job-nav');
      if (navTarget) {
        navigate(navTarget);
        return;
      }

      const commonAction = target.getAttribute('data-action');
      if (commonAction === 'table-retry') {
        loadData();
        return;
      }
      if (commonAction === 'create-job-empty') {
        openEmployerJobModal({ categories, onSaved: () => loadData() });
        return;
      }

      const action = target.getAttribute('data-emp-job-action');
      if (action === 'create') {
        if (companyVerification !== 'VERIFIED') {
          toast.warning('Hồ sơ doanh nghiệp chưa được xác minh. Vui lòng chờ Quản trị viên duyệt.');
          return;
        }
        openEmployerJobModal({ categories, onSaved: () => loadData() });
        return;
      }

      const jobId = Number(target.getAttribute('data-job-id'));
      const job = jobs.find((j) => j.id === jobId);
      if (!job) return;

      if (action === 'preview') {
        openJobDetailModal(job.id);
        return;
      }
      if (action === 'edit') {
        openEmployerJobModal({ job, categories, onSaved: () => loadData() });
        return;
      }
      if (action === 'submit-review') {
        handleQuickSubmitReview(job);
        return;
      }
      if (action === 'close') {
        handleCloseJob(job);
        return;
      }
      if (action === 'delete') {
        handleDeleteJob(job);
      }
    }
  );

  renderVerificationBanner();
  loadData();

  return () => {
    isDisposed = true;
    searchInput?.removeEventListener('input', onSearchInput);
    statusSelect?.removeEventListener('change', onStatusChange);
    unbindClicks();
    cleanup();
  };
}
