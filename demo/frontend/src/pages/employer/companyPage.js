import { apiClient, ApiError } from '../../core/apiClient.js';
import { ROLES, updateUser } from '../../core/authStore.js';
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
import { toast } from '../../components/toast.js';
import { renderWorkspaceLayout } from '../../layouts/workspaceLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const COMPANY_SIZES = [
  'Dưới 25 nhân sự',
  '25-99 nhân sự',
  '100-500 nhân sự',
  '500-1000 nhân sự',
  'Trên 1000 nhân sự',
];

function renderVerificationBadge(status) {
  switch (status) {
    case 'VERIFIED':
      return `<span class="badge badge-green">${icon('checkCircle', 'icon-xs')} Đã xác minh</span>`;
    case 'REJECTED':
      return `<span class="badge badge-red">${icon('alertCircle', 'icon-xs')} Bị từ chối</span>`;
    default:
      return `<span class="badge badge-amber">${icon('clock', 'icon-xs')} Chờ duyệt</span>`;
  }
}

function renderVerificationAlert(status) {
  if (status === 'VERIFIED') return '';
  if (status === 'REJECTED') {
    return `
      <div class="form-alert form-alert-error mb-6" role="alert">
        ${icon('alertCircle', 'icon-sm')}
        <span>
          Hồ sơ doanh nghiệp đang ở trạng thái <strong>Bị từ chối</strong>.
          Vui lòng rà soát lại thông tin pháp lý và Mã số thuế để được Quản trị viên xét duyệt lại.
        </span>
      </div>
    `;
  }
  return `
    <div class="form-alert form-alert-warning mb-6" role="status">
      ${icon('alertTriangle', 'icon-sm')}
      <span>
        Hồ sơ doanh nghiệp đang ở trạng thái <strong>Chờ duyệt (PENDING)</strong>.
        Bạn chỉ có thể đăng tin tuyển dụng sau khi Quản trị viên xác minh doanh nghiệp.
      </span>
    </div>
  `;
}

export function renderEmployerCompanyPage({ appRoot, navigate }) {
  let company = null;
  let pendingLogo = null;
  let previewObjectUrl = null;
  let isDisposed = false;

  const revokePreview = () => {
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
      previewObjectUrl = null;
    }
  };

  const { mainEl, cleanup } = renderWorkspaceLayout(appRoot, {
    workspaceType: ROLES.EMPLOYER,
    pageTitle: 'Hồ sơ Doanh nghiệp',
    activePath: '/employer/company',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>Hồ sơ Doanh nghiệp</h1>
          <p class="page-header-subtitle">
            Quản lý thông tin pháp lý, logo thương hiệu và trạng thái xác minh doanh nghiệp.
          </p>
        </div>
        <div id="company-status-slot"></div>
      </section>

      <div id="employer-company-body">
        ${renderSkeleton({ variant: 'cards', count: 2 })}
      </div>
    `,
  });

  const statusSlot = $('#company-status-slot', mainEl);
  const bodyEl = $('#employer-company-body', mainEl);

  const renderForm = () => {
    if (!bodyEl || !company) return;

    if (statusSlot) {
      statusSlot.innerHTML = renderVerificationBadge(company.verificationStatus);
    }

    const logoSrc = previewObjectUrl || company.logoUrl;
    const logoMarkup = logoSrc
      ? `<img src="${esc(logoSrc)}" alt="Logo ${esc(company.companyName)}" />`
      : icon('building', 'icon-lg');

    const industries = Array.isArray(company.industries) ? company.industries : [];
    const industryOptions = industries
      .map(
        (ind) =>
          `<option value="${esc(ind.id)}" ${
            String(company.industryId || '') === String(ind.id) ? 'selected' : ''
          }>${esc(ind.name)}</option>`
      )
      .join('');

    const sizeOptions = COMPANY_SIZES.map(
      (sz) =>
        `<option value="${esc(sz)}" ${company.companySize === sz ? 'selected' : ''}>${esc(sz)}</option>`
    ).join('');

    bodyEl.innerHTML = `
      ${renderVerificationAlert(company.verificationStatus)}

      <div class="profile-layout">
        <aside class="card">
          <div class="card-body avatar-upload-box">
            <div class="avatar-preview-frame is-square" data-logo-preview>
              ${logoMarkup}
            </div>

            <div>
              <div class="font-semibold" style="color: var(--tx)">${esc(company.companyName)}</div>
              <div class="text-xs text-muted mt-1">MST: ${esc(company.taxCode)}</div>
            </div>

            ${
              pendingLogo
                ? `<div class="badge badge-blue">Logo mới đã chọn — bấm Lưu để cập nhật</div>`
                : ''
            }

            <label class="btn btn-secondary btn-sm w-full" style="cursor: pointer">
              ${icon('upload', 'icon-sm')}
              <span>Chọn logo doanh nghiệp</span>
              <input
                type="file"
                class="sr-only-input"
                data-logo-input
                accept="image/jpeg,image/png,image/webp"
              />
            </label>

            <p class="form-hint">
              Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.
            </p>
          </div>
        </aside>

        <section class="card">
          <div class="card-header">
            <h3>Thông tin Doanh nghiệp</h3>
            ${renderVerificationBadge(company.verificationStatus)}
          </div>
          <div class="card-body">
            <form data-employer-company-form novalidate>
              <div data-form-alert></div>

              <div class="form-group">
                <label class="form-label" for="ec-name">
                  Tên doanh nghiệp<span class="form-required">*</span>
                </label>
                <input
                  id="ec-name"
                  name="companyName"
                  type="text"
                  class="form-control"
                  value="${esc(company.companyName || '')}"
                  required
                />
                <span class="form-error" data-error-for="companyName"></span>
              </div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="ec-tax">
                    Mã số thuế<span class="form-required">*</span>
                  </label>
                  <input
                    id="ec-tax"
                    name="taxCode"
                    type="text"
                    class="form-control"
                    value="${esc(company.taxCode || '')}"
                    required
                  />
                  <span class="form-hint">Lưu ý: Thay đổi Mã số thuế sẽ tự động đặt lại trạng thái Chờ duyệt.</span>
                  <span class="form-error" data-error-for="taxCode"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-rep">Người đại diện</label>
                  <input
                    id="ec-rep"
                    name="representative"
                    type="text"
                    class="form-control"
                    value="${esc(company.representative || '')}"
                  />
                  <span class="form-error" data-error-for="representative"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-industry">Lĩnh vực hoạt động</label>
                  <select id="ec-industry" name="industryId" class="form-select">
                    <option value="">-- Chọn ngành nghề --</option>
                    ${industryOptions}
                  </select>
                  <span class="form-error" data-error-for="industryId"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-size">Quy mô nhân sự</label>
                  <select id="ec-size" name="companySize" class="form-select">
                    <option value="">-- Chọn quy mô --</option>
                    ${sizeOptions}
                  </select>
                  <span class="form-error" data-error-for="companySize"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-contact-email">Email liên hệ tuyển dụng</label>
                  <input
                    id="ec-contact-email"
                    name="contactEmail"
                    type="email"
                    class="form-control"
                    value="${esc(company.contactEmail || '')}"
                  />
                  <span class="form-error" data-error-for="contactEmail"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-contact-phone">Số điện thoại liên hệ</label>
                  <input
                    id="ec-contact-phone"
                    name="contactPhone"
                    type="tel"
                    class="form-control"
                    value="${esc(company.contactPhone || '')}"
                  />
                  <span class="form-error" data-error-for="contactPhone"></span>
                </div>
              </div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="ec-address">Địa chỉ trụ sở</label>
                  <input
                    id="ec-address"
                    name="address"
                    type="text"
                    class="form-control"
                    value="${esc(company.address || '')}"
                  />
                  <span class="form-error" data-error-for="address"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-website">Website</label>
                  <input
                    id="ec-website"
                    name="website"
                    type="url"
                    class="form-control"
                    placeholder="https://company.vn"
                    value="${esc(company.website || '')}"
                  />
                  <span class="form-error" data-error-for="website"></span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="ec-desc">Giới thiệu doanh nghiệp</label>
                <textarea
                  id="ec-desc"
                  name="description"
                  class="form-textarea"
                  placeholder="Mô tả về sản phẩm, văn hóa làm việc, phúc lợi nổi bật..."
                >${esc(company.description || '')}</textarea>
                <span class="form-error" data-error-for="description"></span>
              </div>

              <div class="flex items-center justify-end gap-2 mt-4">
                <button type="submit" class="btn btn-primary" data-company-submit>
                  ${icon('save', 'icon-sm')}
                  <span>Lưu hồ sơ doanh nghiệp</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    `;
  };

  const loadCompany = async () => {
    if (!bodyEl) return;
    bodyEl.innerHTML = renderSkeleton({ variant: 'cards', count: 2 });
    try {
      const { data } = await apiClient.get('/employer/company');
      if (isDisposed) return;
      company = data;
      renderForm();
    } catch (err) {
      if (isDisposed) return;
      bodyEl.innerHTML = renderErrorState({
        title: 'Không thể tải hồ sơ doanh nghiệp',
        message: err?.message || 'Đã xảy ra lỗi kết nối máy chủ.',
        retryAction: 'retry-company',
      });
    }
  };

  const handleLogoSelection = (fileInput) => {
    const file = fileInput.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error('Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP.');
      fileInput.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error('Kích thước logo không được vượt quá 3MB.');
      fileInput.value = '';
      return;
    }

    revokePreview();
    pendingLogo = file;
    previewObjectUrl = URL.createObjectURL(file);

    const previewBox = mainEl?.querySelector('[data-logo-preview]');
    if (previewBox) {
      previewBox.innerHTML = `<img src="${esc(previewObjectUrl)}" alt="Xem trước logo doanh nghiệp" />`;
    }
    toast.info('Đã xem trước logo mới. Bấm "Lưu hồ sơ doanh nghiệp" để tải lên.');
  };

  const handleSubmit = async (form) => {
    clearFieldErrors(form);
    const alertSlot = form.querySelector('[data-form-alert]');
    if (alertSlot) alertSlot.innerHTML = '';

    const fd = new FormData(form);
    const rawIndustryId = String(fd.get('industryId') || '').trim();
    const payload = {
      companyName: String(fd.get('companyName') || '').trim(),
      taxCode: String(fd.get('taxCode') || '').trim(),
      representative: String(fd.get('representative') || '').trim() || null,
      industryId: rawIndustryId ? Number(rawIndustryId) : null,
      companySize: String(fd.get('companySize') || '').trim() || null,
      contactEmail: String(fd.get('contactEmail') || '').trim() || null,
      contactPhone: String(fd.get('contactPhone') || '').trim() || null,
      address: String(fd.get('address') || '').trim() || null,
      website: String(fd.get('website') || '').trim() || null,
      description: String(fd.get('description') || '').trim() || null,
    };

    const errors = {};
    if (!payload.companyName) errors.companyName = 'Vui lòng nhập tên doanh nghiệp.';
    if (!payload.taxCode) {
      errors.taxCode = 'Vui lòng nhập mã số thuế.';
    } else if (!/^[0-9A-Za-z-]{10,20}$/.test(payload.taxCode)) {
      errors.taxCode = 'Mã số thuế phải từ 10 đến 20 ký tự.';
    }
    if (payload.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.contactEmail)) {
      errors.contactEmail = 'Email liên hệ không hợp lệ.';
    }
    if (payload.contactPhone && !/^[0-9]{9,15}$/.test(payload.contactPhone)) {
      errors.contactPhone = 'Số điện thoại liên hệ phải gồm từ 9 đến 15 chữ số.';
    }
    if (Object.keys(errors).length > 0) {
      showFieldErrors(form, errors);
      return;
    }

    const oldTaxCode = company?.taxCode;
    const submitBtn = form.querySelector('[data-company-submit]');
    setButtonLoading(submitBtn, true, 'Đang lưu...');
    try {
      const { data: updatedCompany } = await apiClient.put('/employer/company', payload);
      let latest = updatedCompany;

      if (pendingLogo) {
        const fileData = new FormData();
        fileData.append('file', pendingLogo);
        const { data: withLogo } = await apiClient.post('/employer/company/logo', fileData);
        latest = withLogo;
        pendingLogo = null;
        revokePreview();
      }

      company = latest;
      updateUser({
        companyName: latest.companyName,
        fullName: latest.representative || latest.companyName,
        verificationStatus: latest.verificationStatus,
        avatarUrl: latest.logoUrl,
      });

      if (oldTaxCode && oldTaxCode !== latest.taxCode) {
        toast.warning(
          'Đã cập nhật hồ sơ. Do Mã số thuế thay đổi, trạng thái xác minh đã chuyển về Chờ duyệt.'
        );
      } else {
        toast.success('Cập nhật hồ sơ doanh nghiệp thành công.');
      }
      renderForm();
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        showFieldErrors(form, err.errors);
      }
      if (alertSlot) {
        alertSlot.innerHTML = `
          <div class="form-alert form-alert-error" role="alert">
            ${icon('alertCircle', 'icon-sm')}
            <span>${esc(err?.message || 'Cập nhật hồ sơ doanh nghiệp thất bại.')}</span>
          </div>
        `;
      }
    } finally {
      setButtonLoading(submitBtn, false);
    }
  };

  const unbindClick = delegate(mainEl, 'click', '[data-action="retry-company"]', () => {
    loadCompany();
  });

  const onChange = (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.hasAttribute('data-logo-input')) {
      handleLogoSelection(target);
    }
  };

  const onSubmit = (event) => {
    const form = event.target;
    if (form instanceof HTMLFormElement && form.hasAttribute('data-employer-company-form')) {
      event.preventDefault();
      handleSubmit(form);
    }
  };

  mainEl?.addEventListener('change', onChange);
  mainEl?.addEventListener('submit', onSubmit);

  loadCompany();

  return () => {
    isDisposed = true;
    revokePreview();
    unbindClick();
    mainEl?.removeEventListener('change', onChange);
    mainEl?.removeEventListener('submit', onSubmit);
    cleanup();
  };
}
