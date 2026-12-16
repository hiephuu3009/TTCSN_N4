import { apiClient, ApiError } from '../../core/apiClient.js';
import {
  clearSession,
  getDefaultRouteForRole,
  ROLES,
  setSession,
} from '../../core/authStore.js';
import {
  clearFieldErrors,
  esc,
  setButtonLoading,
  showFieldErrors,
} from '../../core/dom.js';
import { icon } from '../../core/icons.js';
import { getLocale, t } from '../../core/i18n.js';
import { AppModal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';

function passwordToggleLabel(visible) {
  const isEn = getLocale() === 'en';
  if (visible) return isEn ? 'Hide password' : 'Ẩn mật khẩu';
  return isEn ? 'Show password' : 'Hiện mật khẩu';
}

function renderPasswordInput({ id, name, placeholder, autocomplete }) {
  const label = passwordToggleLabel(false);
  return `
    <div class="password-input-wrap">
      <input
        id="${esc(id)}"
        name="${esc(name)}"
        type="password"
        class="form-control"
        placeholder="${esc(placeholder)}"
        autocomplete="${esc(autocomplete)}"
        required
      />
      <button
        type="button"
        class="password-toggle-btn"
        data-toggle-password="${esc(id)}"
        aria-label="${esc(label)}"
        title="${esc(label)}"
        aria-pressed="false"
      >
        ${icon('eye', 'icon-sm')}
      </button>
    </div>
  `;
}

function bindPasswordToggles(container) {
  if (!container) return;
  container.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('[data-toggle-password]') : null;
    if (!btn) return;
    const inputId = btn.getAttribute('data-toggle-password');
    const input = inputId ? container.querySelector(`#${CSS.escape(inputId)}`) : null;
    if (!(input instanceof HTMLInputElement)) return;
    const nextVisible = input.type === 'password';
    input.type = nextVisible ? 'text' : 'password';
    const label = passwordToggleLabel(nextVisible);
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    btn.setAttribute('aria-pressed', String(nextVisible));
    btn.innerHTML = icon(nextVisible ? 'eyeOff' : 'eye', 'icon-sm');
  });
}

function setFormAlert(form, message, type = 'error') {
  const slot = form.querySelector('[data-form-alert]');
  if (!slot) return;
  if (!message) {
    slot.innerHTML = '';
    return;
  }
  const iconName = type === 'error' ? 'alertCircle' : 'info';
  slot.innerHTML = `
    <div class="form-alert form-alert-${esc(type)}" role="alert">
      ${icon(iconName, 'icon-sm')}
      <span>${esc(message)}</span>
    </div>
  `;
}

/**
 * Open Login Modal supporting Email, Phone, or Username + Remember Me checkbox.
 * @param {{ onSuccess?: (user: object) => void, onSwitchToRegister?: () => void }} [options]
 */
export function openLoginModal({ onSuccess, onSwitchToRegister } = {}) {
  const modal = new AppModal({
    title: t('auth.loginTitle'),
    size: 'sm',
    closeOnBackdrop: false,
    content: `
      <form data-login-form novalidate>
        <div data-form-alert></div>

        <div class="form-group">
          <label class="form-label" for="login-identifier">
            ${esc(t('auth.loginIdentifierLabel'))}<span class="form-required">*</span>
          </label>
          <input
            id="login-identifier"
            name="identifier"
            type="text"
            class="form-control"
            placeholder="${esc(t('auth.loginIdentifierPlaceholder'))}"
            autocomplete="username"
            required
          />
          <span class="form-error" data-error-for="identifier"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="login-password">
            ${esc(t('auth.passwordLabel'))}<span class="form-required">*</span>
          </label>
          ${renderPasswordInput({
            id: 'login-password',
            name: 'password',
            placeholder: t('auth.passwordLabel'),
            autocomplete: 'current-password',
          })}
          <span class="form-error" data-error-for="password"></span>
        </div>

        <div class="form-checkbox-row">
          <label class="form-checkbox">
            <input type="checkbox" name="rememberMe" checked />
            <span>${esc(t('auth.rememberMe'))}</span>
          </label>
        </div>

        <button type="submit" class="btn btn-primary w-full" data-login-submit>
          ${icon('logIn', 'icon-sm')}
          <span>${esc(t('auth.loginSubmit'))}</span>
        </button>

        <div class="auth-switch-hint">
          ${esc(t('auth.noAccount'))}
          <button type="button" class="auth-switch-link" data-switch-register>${esc(t('auth.registerNow'))}</button>
        </div>
      </form>
    `,
  }).open();

  const form = modal.dialogEl?.querySelector('[data-login-form]');
  const submitBtn = modal.dialogEl?.querySelector('[data-login-submit]');
  const switchBtn = modal.dialogEl?.querySelector('[data-switch-register]');
  bindPasswordToggles(form);

  switchBtn?.addEventListener('click', () => {
    modal.close();
    if (onSwitchToRegister) {
      onSwitchToRegister();
    } else {
      openRegisterModal({ onSuccess });
    }
  });

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!(form instanceof HTMLFormElement)) return;

    clearFieldErrors(form);
    setFormAlert(form, '');

    const fd = new FormData(form);
    const identifier = String(fd.get('identifier') || '').trim();
    const password = String(fd.get('password') || '');
    const rememberMe = fd.get('rememberMe') === 'on';

    const errors = {};
    if (!identifier) errors.identifier = 'Vui lòng nhập Email, SĐT hoặc Tên đăng nhập.';
    if (!password) errors.password = 'Vui lòng nhập mật khẩu.';
    if (Object.keys(errors).length > 0) {
      showFieldErrors(form, errors);
      return;
    }

    setButtonLoading(submitBtn, true, 'Đang đăng nhập...');
    try {
      const { data, message } = await apiClient.post(
        '/auth/login',
        { identifier, password, rememberMe },
        { skipAuth: true }
      );
      setSession(data.accessToken, data.user);
      toast.success(message || 'Đăng nhập thành công.');
      modal.close();
      if (onSuccess) {
        onSuccess(data.user);
      }
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        showFieldErrors(form, err.errors);
      }
      setFormAlert(form, err?.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
    } finally {
      setButtonLoading(submitBtn, false);
    }
  });

  return modal;
}

/**
 * Open Register Modal with dynamic role switcher (SEEKER / EMPLOYER).
 * Dynamically updates field labels and reveals Tax Code when EMPLOYER is selected.
 * @param {{ defaultRole?: 'SEEKER' | 'EMPLOYER', onSuccess?: (user: object) => void, onSwitchToLogin?: () => void }} [options]
 */
export function openRegisterModal({
  defaultRole = ROLES.SEEKER,
  onSuccess,
  onSwitchToLogin,
} = {}) {
  let selectedRole = defaultRole === ROLES.EMPLOYER ? ROLES.EMPLOYER : ROLES.SEEKER;

  const modal = new AppModal({
    title: 'Đăng ký tài khoản JobWeb',
    size: 'md',
    closeOnBackdrop: false,
    content: `
      <form data-register-form novalidate>
        <div data-form-alert></div>

        <div class="form-group mb-2">
          <span class="form-label">Bạn là<span class="form-required">*</span></span>
        </div>
        <div class="role-switch-grid" data-role-switch>
          <label class="role-switch-card ${selectedRole === ROLES.SEEKER ? 'is-selected' : ''}" data-role-card="SEEKER">
            <input type="radio" name="role" value="SEEKER" ${selectedRole === ROLES.SEEKER ? 'checked' : ''} />
            ${icon('user', 'icon-sm')}
            <div>
              <div class="role-switch-title">Ứng viên</div>
              <div class="role-switch-sub">Tìm việc, tạo CV &amp; ứng tuyển</div>
            </div>
          </label>
          <label class="role-switch-card ${selectedRole === ROLES.EMPLOYER ? 'is-selected' : ''}" data-role-card="EMPLOYER">
            <input type="radio" name="role" value="EMPLOYER" ${selectedRole === ROLES.EMPLOYER ? 'checked' : ''} />
            ${icon('building', 'icon-sm')}
            <div>
              <div class="role-switch-title">Nhà tuyển dụng</div>
              <div class="role-switch-sub">Đăng tin &amp; quản lý ứng viên</div>
            </div>
          </label>
        </div>

        <div class="form-group" data-employer-only style="${selectedRole === ROLES.EMPLOYER ? '' : 'display:none'}">
          <label class="form-label" for="reg-company-name">
            Tên doanh nghiệp<span class="form-required">*</span>
          </label>
          <input
            id="reg-company-name"
            name="companyName"
            type="text"
            class="form-control"
            placeholder="Ví dụ: Công ty Cổ phần Công nghệ ABC"
          />
          <span class="form-error" data-error-for="companyName"></span>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="reg-fullname" data-fullname-label>
              ${selectedRole === ROLES.EMPLOYER ? 'Người đại diện liên hệ' : 'Họ và tên<span class="form-required">*</span>'}
            </label>
            <input
              id="reg-fullname"
              name="fullName"
              type="text"
              class="form-control"
              placeholder="${selectedRole === ROLES.EMPLOYER ? 'Ví dụ: Trần Quốc Bảo' : 'Ví dụ: Nguyễn Minh Anh'}"
            />
            <span class="form-error" data-error-for="fullName"></span>
          </div>

          <div class="form-group" data-employer-only style="${selectedRole === ROLES.EMPLOYER ? '' : 'display:none'}">
            <label class="form-label" for="reg-tax-code">
              Mã số thuế<span class="form-required">*</span>
            </label>
            <input
              id="reg-tax-code"
              name="taxCode"
              type="text"
              class="form-control"
              placeholder="Ví dụ: 0109876543"
            />
            <span class="form-error" data-error-for="taxCode"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-username">
              Tên đăng nhập<span class="form-required">*</span>
            </label>
            <input
              id="reg-username"
              name="username"
              type="text"
              class="form-control"
              placeholder="3-50 ký tự (chữ, số, . _ -)"
              autocomplete="username"
              required
            />
            <span class="form-error" data-error-for="username"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-phone">
              Số điện thoại<span class="form-required">*</span>
            </label>
            <input
              id="reg-phone"
              name="phone"
              type="tel"
              class="form-control"
              placeholder="Ví dụ: 0912345678"
              autocomplete="tel"
              required
            />
            <span class="form-error" data-error-for="phone"></span>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="reg-email">
            Email<span class="form-required">*</span>
          </label>
          <input
            id="reg-email"
            name="email"
            type="email"
            class="form-control"
            placeholder="name@example.com"
            autocomplete="email"
            required
          />
          <span class="form-error" data-error-for="email"></span>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="reg-password">
              Mật khẩu<span class="form-required">*</span>
            </label>
            ${renderPasswordInput({
              id: 'reg-password',
              name: 'password',
              placeholder: 'Tối thiểu 6 ký tự',
              autocomplete: 'new-password',
            })}
            <span class="form-error" data-error-for="password"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-confirm-password">
              Xác nhận mật khẩu<span class="form-required">*</span>
            </label>
            ${renderPasswordInput({
              id: 'reg-confirm-password',
              name: 'confirmPassword',
              placeholder: 'Nhập lại mật khẩu',
              autocomplete: 'new-password',
            })}
            <span class="form-error" data-error-for="confirmPassword"></span>
          </div>
        </div>

        <button type="submit" class="btn btn-primary w-full" data-register-submit>
          <span>Tạo tài khoản</span>
        </button>

        <div class="auth-switch-hint">
          Đã có tài khoản?
          <button type="button" class="auth-switch-link" data-switch-login>Đăng nhập ngay</button>
        </div>
      </form>
    `,
  }).open();

  const form = modal.dialogEl?.querySelector('[data-register-form]');
  const submitBtn = modal.dialogEl?.querySelector('[data-register-submit]');
  const switchBtn = modal.dialogEl?.querySelector('[data-switch-login]');
  const fullNameLabel = modal.dialogEl?.querySelector('[data-fullname-label]');
  const fullNameInput = modal.dialogEl?.querySelector('#reg-fullname');
  bindPasswordToggles(form);

  const syncRoleFields = (nextRole) => {
    selectedRole = nextRole;
    modal.dialogEl?.querySelectorAll('[data-role-card]').forEach((card) => {
      card.classList.toggle('is-selected', card.getAttribute('data-role-card') === nextRole);
    });
    modal.dialogEl?.querySelectorAll('[data-employer-only]').forEach((el) => {
      if (el instanceof HTMLElement) {
        el.style.display = nextRole === ROLES.EMPLOYER ? '' : 'none';
      }
    });
    if (fullNameLabel) {
      fullNameLabel.innerHTML =
        nextRole === ROLES.EMPLOYER
          ? 'Người đại diện liên hệ'
          : 'Họ và tên<span class="form-required">*</span>';
    }
    if (fullNameInput instanceof HTMLInputElement) {
      fullNameInput.placeholder =
        nextRole === ROLES.EMPLOYER ? 'Ví dụ: Trần Quốc Bảo' : 'Ví dụ: Nguyễn Minh Anh';
    }
    if (form instanceof HTMLFormElement) {
      clearFieldErrors(form);
      setFormAlert(form, '');
    }
  };

  modal.dialogEl?.querySelector('[data-role-switch]')?.addEventListener('change', (event) => {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.name === 'role') {
      syncRoleFields(input.value === ROLES.EMPLOYER ? ROLES.EMPLOYER : ROLES.SEEKER);
    }
  });

  switchBtn?.addEventListener('click', () => {
    modal.close();
    if (onSwitchToLogin) {
      onSwitchToLogin();
    } else {
      openLoginModal({ onSuccess });
    }
  });

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!(form instanceof HTMLFormElement)) return;

    clearFieldErrors(form);
    setFormAlert(form, '');

    const fd = new FormData(form);
    const payload = {
      role: selectedRole,
      username: String(fd.get('username') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      password: String(fd.get('password') || ''),
      fullName: String(fd.get('fullName') || '').trim(),
      companyName: String(fd.get('companyName') || '').trim(),
      taxCode: String(fd.get('taxCode') || '').trim(),
    };
    const confirmPassword = String(fd.get('confirmPassword') || '');

    const errors = {};
    if (selectedRole === ROLES.SEEKER && !payload.fullName) {
      errors.fullName = 'Vui lòng nhập họ và tên.';
    }
    if (selectedRole === ROLES.EMPLOYER) {
      if (!payload.companyName) errors.companyName = 'Vui lòng nhập tên doanh nghiệp.';
      if (!payload.taxCode) {
        errors.taxCode = 'Vui lòng nhập mã số thuế doanh nghiệp.';
      } else if (!/^[0-9A-Za-z-]{10,20}$/.test(payload.taxCode)) {
        errors.taxCode = 'Mã số thuế phải từ 10 đến 20 ký tự.';
      }
    }
    if (!payload.username || payload.username.length < 3) {
      errors.username = 'Tên đăng nhập tối thiểu 3 ký tự.';
    }
    if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      errors.email = 'Địa chỉ email không hợp lệ.';
    }
    if (!/^[0-9]{9,15}$/.test(payload.phone)) {
      errors.phone = 'Số điện thoại phải gồm từ 9 đến 15 chữ số.';
    }
    if (payload.password.length < 6) {
      errors.password = 'Mật khẩu phải có ít nhất 6 ký tự.';
    }
    if (confirmPassword !== payload.password) {
      errors.confirmPassword = 'Xác nhận mật khẩu không khớp.';
    }

    if (Object.keys(errors).length > 0) {
      showFieldErrors(form, errors);
      return;
    }

    setButtonLoading(submitBtn, true, 'Đang tạo tài khoản...');
    try {
      const { data } = await apiClient.post('/auth/register', payload, { skipAuth: true });
      setSession(data.accessToken, data.user);
      toast.success(
        selectedRole === ROLES.EMPLOYER
          ? 'Đăng ký Nhà tuyển dụng thành công. Hồ sơ doanh nghiệp đang ở trạng thái Chờ xác minh.'
          : 'Đăng ký tài khoản Ứng viên thành công.'
      );
      modal.close();
      if (onSuccess) {
        onSuccess(data.user);
      }
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        showFieldErrors(form, err.errors);
      }
      setFormAlert(form, err?.message || 'Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.');
    } finally {
      setButtonLoading(submitBtn, false);
    }
  });

  return modal;
}

/**
 * Open Change Password Modal (authenticated users).
 */
export function openChangePasswordModal() {
  const modal = new AppModal({
    title: 'Đổi mật khẩu',
    size: 'sm',
    closeOnBackdrop: false,
    content: `
      <form data-password-form novalidate>
        <div data-form-alert></div>

        <div class="form-group">
          <label class="form-label" for="pwd-current">
            Mật khẩu hiện tại<span class="form-required">*</span>
          </label>
          ${renderPasswordInput({
            id: 'pwd-current',
            name: 'currentPassword',
            placeholder: 'Nhập mật khẩu hiện tại',
            autocomplete: 'current-password',
          })}
          <span class="form-error" data-error-for="currentPassword"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="pwd-new">
            Mật khẩu mới<span class="form-required">*</span>
          </label>
          ${renderPasswordInput({
            id: 'pwd-new',
            name: 'newPassword',
            placeholder: 'Tối thiểu 6 ký tự',
            autocomplete: 'new-password',
          })}
          <span class="form-error" data-error-for="newPassword"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="pwd-confirm">
            Xác nhận mật khẩu mới<span class="form-required">*</span>
          </label>
          ${renderPasswordInput({
            id: 'pwd-confirm',
            name: 'confirmPassword',
            placeholder: 'Nhập lại mật khẩu mới',
            autocomplete: 'new-password',
          })}
          <span class="form-error" data-error-for="confirmPassword"></span>
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
          <button type="submit" class="btn btn-primary" data-password-submit>
            ${icon('lock', 'icon-sm')}
            <span>Cập nhật mật khẩu</span>
          </button>
        </div>
      </form>
    `,
  }).open();

  const form = modal.dialogEl?.querySelector('[data-password-form]');
  const submitBtn = modal.dialogEl?.querySelector('[data-password-submit]');
  bindPasswordToggles(form);

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!(form instanceof HTMLFormElement)) return;

    clearFieldErrors(form);
    setFormAlert(form, '');

    const fd = new FormData(form);
    const currentPassword = String(fd.get('currentPassword') || '');
    const newPassword = String(fd.get('newPassword') || '');
    const confirmPassword = String(fd.get('confirmPassword') || '');

    const errors = {};
    if (!currentPassword) errors.currentPassword = 'Vui lòng nhập mật khẩu hiện tại.';
    if (newPassword.length < 6) errors.newPassword = 'Mật khẩu mới phải có ít nhất 6 ký tự.';
    if (confirmPassword !== newPassword) errors.confirmPassword = 'Xác nhận mật khẩu mới không khớp.';
    if (Object.keys(errors).length > 0) {
      showFieldErrors(form, errors);
      return;
    }

    setButtonLoading(submitBtn, true, 'Đang cập nhật...');
    try {
      const { message } = await apiClient.put('/auth/password', {
        currentPassword,
        newPassword,
        confirmPassword,
      });
      toast.success(message || 'Đổi mật khẩu thành công.');
      modal.close();
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        showFieldErrors(form, err.errors);
      }
      setFormAlert(form, err?.message || 'Không thể đổi mật khẩu. Vui lòng thử lại.');
    } finally {
      setButtonLoading(submitBtn, false);
    }
  });

  return modal;
}

/**
 * Call backend logout endpoint to clear HttpOnly refresh cookie, then clear local auth state.
 * @param {(path: string, opts?: object) => void} navigate
 */
export async function performLogout(navigate) {
  try {
    await apiClient.post('/auth/logout', null, { skipAuth: true });
  } catch {
    // Still clear client session even if server is unreachable
  }
  clearSession();
  toast.success(t('auth.logoutSuccess'));
  if (navigate) {
    navigate('/', { replace: true });
  }
}

/**
 * Switch account: clear current session and immediately open the Login modal.
 * @param {(path: string, opts?: object) => void} navigate
 */
export async function performSwitchAccount(navigate) {
  try {
    await apiClient.post('/auth/logout', null, { skipAuth: true });
  } catch {
    // Still clear client session even if server is unreachable
  }
  clearSession();
  if (navigate) {
    navigate('/', { replace: true });
  }
  openLoginModal({
    onSuccess: (authedUser) => redirectAfterAuth(authedUser, navigate),
  });
}

/**
 * Helper to navigate to the right Layout Shell after login/register.
 * @param {object} user
 * @param {(path: string, opts?: object) => void} navigate
 */
export function redirectAfterAuth(user, navigate) {
  const target = getDefaultRouteForRole(user?.role);
  navigate(target, { replace: true });
}
