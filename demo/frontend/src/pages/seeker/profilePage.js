import { apiClient, ApiError } from '../../core/apiClient.js';
import { updateUser } from '../../core/authStore.js';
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
import { t } from '../../core/i18n.js';
import { toast } from '../../components/toast.js';
import { renderPortalLayout } from '../../layouts/portalLayout.js';
import { openChangePasswordModal, performLogout } from '../auth/authModals.js';

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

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

export function renderSeekerProfilePage({ appRoot, navigate }) {
  let profile = null;
  let pendingFile = null;
  let previewObjectUrl = null;
  let isDisposed = false;

  const revokePreview = () => {
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
      previewObjectUrl = null;
    }
  };

  const { mainEl, cleanup } = renderPortalLayout(appRoot, {
    activePath: '/seeker/profile',
    onNavigate: (p) => navigate(p),
    onOpenChangePassword: () => openChangePasswordModal(),
    onLogout: () => performLogout(navigate),
    content: `
      <section class="page-header">
        <div>
          <h1>${esc(t('profile.pageTitle'))}</h1>
          <p class="page-header-subtitle">
            ${esc(t('profile.pageSubtitle'))}
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-profile-action="change-password">
          ${icon('key', 'icon-sm')}
          <span>${esc(t('nav.changePassword'))}</span>
        </button>
      </section>

      <div id="seeker-profile-body">
        ${renderSkeleton({ variant: 'cards', count: 2 })}
      </div>
    `,
  });

  const bodyEl = $('#seeker-profile-body', mainEl);

  const renderForm = () => {
    if (!bodyEl || !profile) return;
    const avatarSrc = previewObjectUrl || profile.avatarUrl;
    const avatarMarkup = avatarSrc
      ? `<img src="${esc(avatarSrc)}" alt="Ảnh đại diện của ${esc(profile.fullName)}" />`
      : `<span>${esc(getInitials(profile.fullName || profile.username))}</span>`;

    bodyEl.innerHTML = `
      <div class="profile-layout">
        <aside class="card">
          <div class="card-body avatar-upload-box">
            <div class="avatar-preview-frame" data-avatar-preview>
              ${avatarMarkup}
            </div>

            <div>
              <div class="font-semibold" style="color: var(--tx)">${esc(profile.fullName)}</div>
              <div class="text-xs text-muted mt-1">@${esc(profile.username)}</div>
            </div>

            ${
              pendingFile
                ? `<div class="badge badge-blue">Ảnh mới đã chọn — bấm Lưu để cập nhật</div>`
                : ''
            }

            <label class="btn btn-secondary btn-sm w-full" style="cursor: pointer">
              ${icon('upload', 'icon-sm')}
              <span>Chọn ảnh đại diện</span>
              <input
                type="file"
                class="sr-only-input"
                data-avatar-input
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
            <h3>Thông tin cá nhân</h3>
          </div>
          <div class="card-body">
            <form data-seeker-profile-form novalidate>
              <div data-form-alert></div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="sp-fullname">
                    Họ và tên<span class="form-required">*</span>
                  </label>
                  <input
                    id="sp-fullname"
                    name="fullName"
                    type="text"
                    class="form-control"
                    value="${esc(profile.fullName || '')}"
                    required
                  />
                  <span class="form-error" data-error-for="fullName"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-dob">Ngày sinh</label>
                  <input
                    id="sp-dob"
                    name="dob"
                    type="date"
                    class="form-control"
                    value="${esc(profile.dob || '')}"
                  />
                  <span class="form-error" data-error-for="dob"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-email">
                    Email<span class="form-required">*</span>
                  </label>
                  <input
                    id="sp-email"
                    name="email"
                    type="email"
                    class="form-control"
                    value="${esc(profile.email || '')}"
                    required
                  />
                  <span class="form-error" data-error-for="email"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-phone">
                    Số điện thoại<span class="form-required">*</span>
                  </label>
                  <input
                    id="sp-phone"
                    name="phone"
                    type="tel"
                    class="form-control"
                    value="${esc(profile.phone || '')}"
                    required
                  />
                  <span class="form-error" data-error-for="phone"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-gender">Giới tính</label>
                  <select id="sp-gender" name="gender" class="form-select">
                    <option value="">-- Chọn giới tính --</option>
                    <option value="Nam" ${profile.gender === 'Nam' ? 'selected' : ''}>Nam</option>
                    <option value="Nữ" ${profile.gender === 'Nữ' ? 'selected' : ''}>Nữ</option>
                    <option value="Khác" ${profile.gender === 'Khác' ? 'selected' : ''}>Khác</option>
                  </select>
                  <span class="form-error" data-error-for="gender"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-address">Địa chỉ</label>
                  <input
                    id="sp-address"
                    name="address"
                    type="text"
                    class="form-control"
                    placeholder="Quận/Huyện, Tỉnh/Thành phố"
                    value="${esc(profile.address || '')}"
                  />
                  <span class="form-error" data-error-for="address"></span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="sp-education">Tóm tắt học vấn</label>
                <textarea
                  id="sp-education"
                  name="educationSummary"
                  class="form-textarea"
                  placeholder="Trường đại học, chuyên ngành, bằng cấp..."
                >${esc(profile.educationSummary || '')}</textarea>
                <span class="form-error" data-error-for="educationSummary"></span>
              </div>

              <div class="form-group">
                <label class="form-label" for="sp-experience">Tóm tắt kinh nghiệm làm việc</label>
                <textarea
                  id="sp-experience"
                  name="experienceSummary"
                  class="form-textarea"
                  placeholder="Các vị trí đã đảm nhiệm, dự án nổi bật..."
                >${esc(profile.experienceSummary || '')}</textarea>
                <span class="form-error" data-error-for="experienceSummary"></span>
              </div>

              <div class="flex items-center justify-end gap-2 mt-4">
                <button type="submit" class="btn btn-primary" data-profile-submit>
                  ${icon('save', 'icon-sm')}
                  <span>Lưu thay đổi</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    `;
  };

  const loadProfile = async () => {
    if (!bodyEl) return;
    bodyEl.innerHTML = renderSkeleton({ variant: 'cards', count: 2 });
    try {
      const { data } = await apiClient.get('/seeker/profile');
      if (isDisposed) return;
      profile = data;
      renderForm();
    } catch (err) {
      if (isDisposed) return;
      bodyEl.innerHTML = renderErrorState({
        title: 'Không thể tải hồ sơ cá nhân',
        message: err?.message || 'Đã xảy ra lỗi kết nối máy chủ.',
        retryAction: 'retry-profile',
      });
    }
  };

  const handleAvatarSelection = (fileInput) => {
    const file = fileInput.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error('Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP.');
      fileInput.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error('Kích thước ảnh không được vượt quá 3MB.');
      fileInput.value = '';
      return;
    }

    revokePreview();
    pendingFile = file;
    previewObjectUrl = URL.createObjectURL(file);

    const previewBox = mainEl?.querySelector('[data-avatar-preview]');
    if (previewBox) {
      previewBox.innerHTML = `<img src="${esc(previewObjectUrl)}" alt="Xem trước ảnh đại diện" />`;
    }
    toast.info('Đã xem trước ảnh đại diện. Bấm "Lưu thay đổi" để tải lên.');
  };

  const handleSubmit = async (form) => {
    clearFieldErrors(form);
    const alertSlot = form.querySelector('[data-form-alert]');
    if (alertSlot) alertSlot.innerHTML = '';

    const fd = new FormData(form);
    const payload = {
      fullName: String(fd.get('fullName') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      dob: String(fd.get('dob') || '').trim() || null,
      gender: String(fd.get('gender') || '').trim() || null,
      address: String(fd.get('address') || '').trim() || null,
      educationSummary: String(fd.get('educationSummary') || '').trim() || null,
      experienceSummary: String(fd.get('experienceSummary') || '').trim() || null,
    };

    const errors = {};
    if (!payload.fullName) errors.fullName = 'Vui lòng nhập họ và tên.';
    if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      errors.email = 'Địa chỉ email không hợp lệ.';
    }
    if (!/^[0-9]{9,15}$/.test(payload.phone)) {
      errors.phone = 'Số điện thoại phải gồm từ 9 đến 15 chữ số.';
    }
    if (Object.keys(errors).length > 0) {
      showFieldErrors(form, errors);
      return;
    }

    const submitBtn = form.querySelector('[data-profile-submit]');
    setButtonLoading(submitBtn, true, 'Đang lưu...');
    try {
      const { data: updatedProfile } = await apiClient.put('/seeker/profile', payload);
      let latest = updatedProfile;

      if (pendingFile) {
        const fileData = new FormData();
        fileData.append('file', pendingFile);
        const { data: withAvatar } = await apiClient.post('/seeker/profile/avatar', fileData);
        latest = withAvatar;
        pendingFile = null;
        revokePreview();
      }

      profile = latest;
      updateUser({
        fullName: latest.fullName,
        email: latest.email,
        phone: latest.phone,
        avatarUrl: latest.avatarUrl,
      });
      toast.success('Cập nhật hồ sơ cá nhân thành công.');
      renderForm();
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        showFieldErrors(form, err.errors);
      }
      if (alertSlot) {
        alertSlot.innerHTML = `
          <div class="form-alert form-alert-error" role="alert">
            ${icon('alertCircle', 'icon-sm')}
            <span>${esc(err?.message || 'Cập nhật hồ sơ thất bại.')}</span>
          </div>
        `;
      }
    } finally {
      setButtonLoading(submitBtn, false);
    }
  };

  const unbindClick = delegate(
    mainEl,
    'click',
    '[data-profile-action="change-password"], [data-action="retry-profile"]',
    (_, btn) => {
      if (btn.getAttribute('data-action') === 'retry-profile') {
        loadProfile();
      } else {
        openChangePasswordModal();
      }
    }
  );

  const onChange = (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.hasAttribute('data-avatar-input')) {
      handleAvatarSelection(target);
    }
  };

  const onSubmit = (event) => {
    const form = event.target;
    if (form instanceof HTMLFormElement && form.hasAttribute('data-seeker-profile-form')) {
      event.preventDefault();
      handleSubmit(form);
    }
  };

  mainEl?.addEventListener('change', onChange);
  mainEl?.addEventListener('submit', onSubmit);

  loadProfile();

  return () => {
    isDisposed = true;
    revokePreview();
    unbindClick();
    mainEl?.removeEventListener('change', onChange);
    mainEl?.removeEventListener('submit', onSubmit);
    cleanup();
  };
}
