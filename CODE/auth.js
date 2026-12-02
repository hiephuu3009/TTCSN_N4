const MAX_ATTEMPTS = 5;
const LOCK_SECONDS = 60;
const LOCK_KEY = K + '_lock';
const CRED_KEY = K + '_creds';
const RECENT_KEY = K + '_recent';

const MAIL_ICON = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>`;

const SOCIAL_ICON = {
    google: `<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"/><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/><path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.9z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.9C3.5 21 7.4 24 12 24z"/></svg>`,
    facebook: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/></svg>`
};

/* ========================================
   1. KIỂM TRA MẬT KHẨU MẠNH
======================================== */
function validatePassword(pw) {
    const s = String(pw || '');
    const rules = [
        { k: 'len', ok: s.length >= 8, l: 'Tối thiểu 8 ký tự' },
        { k: 'low', ok: /[a-z]/.test(s), l: 'Chữ thường (a-z)' },
        { k: 'up', ok: /[A-Z]/.test(s), l: 'Chữ in hoa (A-Z)' },
        { k: 'num', ok: /\d/.test(s), l: 'Chữ số (0-9)' },
        { k: 'sp', ok: /[^A-Za-z0-9\s]/.test(s), l: 'Ký tự đặc biệt (!@#$...)' }
    ];
    const missing = rules.filter(r => !r.ok).map(r => r.l.toLowerCase());
    return {
        ok: missing.length === 0,
        rules,
        missing,
        msg: missing.length
            ? `Mật khẩu chưa đạt yêu cầu (thiếu: ${missing.join(', ')}). Vui lòng nhập lại mật khẩu.`
            : ''
    };
}

function mountPwRules(inputSel) {
    const inp = $(inputSel);
    if (!inp) return;
    const label = inp.closest('label');
    if (!label || label.querySelector('.pw-rules')) return;

    const box = document.createElement('div');
    box.className = 'pw-rules';
    label.appendChild(box);

    const upd = () => {
        const res = validatePassword(inp.value);
        box.innerHTML = res.rules.map(r => `
            <span class="pw-rule ${r.ok ? 'ok' : ''}">${r.ok ? '✓' : '•'} ${r.l}</span>
        `).join('');
    };

    inp.addEventListener('input', upd);
    upd();
}

/* ========================================
   2. GIỚI HẠN THỬ LẠI & ĐẾM NGƯỢC THỜI GIAN
======================================== */
function readLocks() {
    if (S._locks) return S._locks;
    try {
        S._locks = JSON.parse(localStorage.getItem(LOCK_KEY) || '{}') || {};
    } catch (e) {
        S._locks = {};
    }
    return S._locks;
}

function writeLocks(locks) {
    S._locks = locks;
    try {
        localStorage.setItem(LOCK_KEY, JSON.stringify(locks));
    } catch (e) {}
}

function getLockState(key) {
    const locks = readLocks();
    const st = locks[key];
    if (!st) return { count: 0, until: 0 };
    if (st.until && Date.now() >= st.until) {
        delete locks[key];
        writeLocks(locks);
        return { count: 0, until: 0 };
    }
    return st;
}

function getLockRemaining(key) {
    const st = getLockState(key);
    if (!st.until) return 0;
    return Math.max(0, Math.ceil((st.until - Date.now()) / 1000));
}

function recordFailure(key) {
    const locks = readLocks();
    const cur = getLockState(key);
    const count = (cur.count || 0) + 1;
    if (count >= MAX_ATTEMPTS) {
        locks[key] = { count, until: Date.now() + LOCK_SECONDS * 1000 };
        writeLocks(locks);
        return { count, locked: true, remSec: LOCK_SECONDS, remTry: 0 };
    }
    locks[key] = { count, until: 0 };
    writeLocks(locks);
    return { count, locked: false, remSec: 0, remTry: MAX_ATTEMPTS - count };
}

function clearFailure(key) {
    const locks = readLocks();
    if (locks[key]) {
        delete locks[key];
        writeLocks(locks);
    }
}

function fmtSec(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function mountLockTimer(getKeyFn) {
    clearInterval(window._lockTimer);

    const formEl = $('#f');
    if (!formEl) return () => {};

    let banner = $('#lockBanner');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'lockBanner';
        banner.className = 'lock-banner';
        banner.hidden = 1;
        const hd = formEl.querySelector('.md-hd');
        if (hd) hd.insertAdjacentElement('afterend', banner);
        else formEl.prepend(banner);
    }

    const submitBtn = formEl.querySelector('button[type=submit]');
    const origText = submitBtn ? (submitBtn.dataset.origText || submitBtn.textContent.trim()) : 'Xác nhận';
    if (submitBtn) submitBtn.dataset.origText = origText;

    const tick = () => {
        const curForm = $('#f');
        if (!curForm || (curForm.closest('#M') && $('#M').hidden)) {
            clearInterval(window._lockTimer);
            return;
        }
        const key = getKeyFn();
        const rem = getLockRemaining(key);
        const st = getLockState(key);

        if (rem > 0) {
            banner.className = 'lock-banner danger';
            banner.innerHTML = `Bạn đã nhập sai mật khẩu quá ${MAX_ATTEMPTS} lần. Vui lòng thử lại sau <b>${fmtSec(rem)}</b> (${rem} giây).`;
            banner.hidden = 0;
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = `Thử lại sau ${fmtSec(rem)}`;
            }
        } else {
            if (st.count > 0) {
                banner.className = 'lock-banner warn';
                banner.innerHTML = `Đã nhập sai <b>${st.count}/${MAX_ATTEMPTS}</b> lần. Nếu sai quá ${MAX_ATTEMPTS} lần sẽ tạm khóa <b>${LOCK_SECONDS} giây</b>.`;
                banner.hidden = 0;
            } else {
                banner.hidden = 1;
            }
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = origText;
            }
        }
    };

    tick();
    window._lockTimer = setInterval(tick, 1000);
    return tick;
}

/* ========================================
   3. LƯU MẬT KHẨU & TÀI KHOẢN GẦN ĐÂY
======================================== */
const encPw = s => {
    try { return btoa(unescape(encodeURIComponent(String(s || '')))); } catch (e) { return ''; }
};

const decPw = s => {
    try { return decodeURIComponent(escape(atob(String(s || '')))); } catch (e) { return ''; }
};

function getSavedCreds(provider) {
    let list = [];
    try {
        list = JSON.parse(localStorage.getItem(CRED_KEY) || '[]') || [];
    } catch (e) {
        list = [];
    }
    return provider ? list.filter(x => x.provider === provider) : list;
}

function saveCred(entry) {
    const list = getSavedCreds();
    const idx = list.findIndex(x => x.provider === entry.provider && x.email === entry.email);
    const item = {
        provider: entry.provider,
        email: entry.email,
        pw: encPw(entry.pw),
        role: entry.role || '',
        name: entry.name || '',
        savedAt: today()
    };
    if (idx >= 0) list[idx] = item;
    else list.unshift(item);
    try {
        localStorage.setItem(CRED_KEY, JSON.stringify(list.slice(0, 10)));
    } catch (e) {}
}

function isCredSaved(provider, email, pw) {
    return getSavedCreds(provider).some(x => x.email === email && decPw(x.pw) === pw);
}

function removeSavedCred(provider, encEmail) {
    const email = decodeURIComponent(encEmail);
    const list = getSavedCreds().filter(x => !(x.provider === provider && x.email === email));
    try {
        localStorage.setItem(CRED_KEY, JSON.stringify(list));
    } catch (e) {}
    const wrap = $('#savedCredsBox');
    if (wrap) {
        const html = savedCredsHtml(provider);
        if (html) wrap.outerHTML = html;
        else wrap.remove();
    }
    toast('Đã xóa mật khẩu đã lưu');
}

function fillSavedCred(provider, encEmail) {
    const email = decodeURIComponent(encEmail);
    const item = getSavedCreds(provider).find(x => x.email === email);
    if (!item) return;

    const f = $('#f');
    if (!f) return;

    const roleSel = f.querySelector('select[name=role]');
    const nameInp = f.querySelector('input[name=name]');
    const emailInp = f.querySelector('input[name=email]');
    const pwInp = f.querySelector('input[name=pw]');

    if (roleSel && item.role) {
        roleSel.value = item.role;
        roleSel.dispatchEvent(new Event('change'));
    }
    if (nameInp && item.name) nameInp.value = item.name;
    if (emailInp) {
        emailInp.value = item.email;
        emailInp.dispatchEvent(new Event('input'));
    }
    if (pwInp) {
        pwInp.value = decPw(item.pw);
        pwInp.dispatchEvent(new Event('input'));
    }
    toast('Đã điền mật khẩu đã lưu cho ' + item.email);
}

function savedCredsHtml(provider) {
    const items = getSavedCreds(provider);
    if (!items.length) return '';
    return `
        <div class="saved-creds" id="savedCredsBox">
            <div class="saved-creds-hd">Mật khẩu đã lưu</div>
            <div class="saved-creds-list">
                ${items.map(x => {
                    const em = encodeURIComponent(x.email);
                    return `
                    <div class="cred-chip">
                        <button type="button" class="cred-fill" onclick="fillSavedCred('${provider}','${em}')">
                            <span class="cred-em">${esc(x.email)}</span>
                            <span class="cred-tag">Điền nhanh</span>
                        </button>
                        <button type="button" class="cred-del" title="Xóa mật khẩu đã lưu" onclick="removeSavedCred('${provider}','${em}')">✕</button>
                    </div>
                `;
                }).join('')}
            </div>
        </div>
    `;
}

function promptSavePassword(entry) {
    if (!entry?.email || !entry?.pw) return;
    if (isCredSaved(entry.provider, entry.email, entry.pw)) return;

    const viaLabel = entry.provider === 'google'
        ? 'Google (Gmail)'
        : entry.provider === 'facebook'
        ? 'Facebook'
        : 'JobWeb';

    alertCenter({
        t: 'Lưu mật khẩu đăng nhập?',
        m: `Đăng nhập ${viaLabel} thành công với ${entry.email}. Bạn có muốn lưu mật khẩu để tự động điền cho những lần đăng nhập sau không?`,
        ok: 'Lưu mật khẩu',
        cancel: 'Không lưu',
        onOk: () => {
            saveCred(entry);
            toast('Đã lưu mật khẩu cho ' + entry.email);
        }
    });
}

function rememberLoggedUser(uid) {
    let ids = [];
    try {
        ids = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]') || [];
    } catch (e) {
        ids = [];
    }
    ids = [uid, ...ids.filter(id => id != uid)].slice(0, 8);
    try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(ids));
    } catch (e) {}
}

function getRecentUsers() {
    let ids = [];
    try {
        ids = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]') || [];
    } catch (e) {
        ids = [];
    }
    if (S.u && !ids.includes(S.u.id)) ids.unshift(S.u.id);
    return ids.map(id => D.users.find(u => u.id == id)).filter(Boolean);
}

function roleLabel() {
    const sel = $('#f select[name=role]');
    const inp = $('#f input[name=name]');
    if (!sel || !inp) return;
    const lb = inp.closest('label')?.querySelector('.fl');
    if (!lb) return;

    const upd = () => {
        const isEmp = sel.value == 'Nhà tuyển dụng';
        lb.textContent = isEmp ? 'Tên nhà tuyển dụng' : 'Họ và tên';
        inp.placeholder = isEmp ? 'Nhập tên nhà tuyển dụng' : 'Nhập họ và tên';
    };

    sel.onchange = upd;
    upd();
}

/* ========================================
   4. ĐIỀU HƯỚNG TRANG ĐĂNG NHẬP / ĐĂNG KÝ / SOCIAL
======================================== */
function login(prefillEmail = '') {
    S.authPrefill = { email: typeof prefillEmail === 'string' ? prefillEmail : '' };
    S.oneTapDismissed = false;
    S.tab = 'login';
    closeM();
    render();
}

function reg(mode = 'choose') {
    S.regMode = mode === 'email' ? 'email' : 'choose';
    S.oneTapDismissed = false;
    S.tab = 'register';
    closeM();
    render();
}

function social(p, prefill = null) {
    if (S.u) return linkSocial(p);

    S.socialProvider = p === 'facebook' ? 'facebook' : 'google';
    S.socialFrom = S.tab == 'register' ? 'register' : 'login';
    S.socialPrefill = prefill || null;
    S.socialOtp = null;
    S.tab = 'social';
    closeM();
    render();
}

function oneTapAccount() {
    const recent = getRecentUsers()[0];
    if (recent) {
        return {
            uid: recent.id,
            name: recent.company?.name || recent.name,
            email: recent.links?.google || recent.email,
            role: recent.role == 'employer' ? 'Nhà tuyển dụng' : 'Ứng viên',
            u: recent
        };
    }
    const savedG = getSavedCreds('google')[0];
    if (savedG) {
        return {
            uid: 0,
            name: savedG.name || savedG.email.split('@')[0],
            email: savedG.email,
            role: savedG.role || 'Ứng viên',
            u: { name: savedG.name || savedG.email }
        };
    }
    const def = D.users.find(u => u.role == 'seeker') || D.users[0];
    return def ? {
        uid: def.id,
        name: def.name,
        email: def.links?.google || def.email,
        role: def.role == 'employer' ? 'Nhà tuyển dụng' : 'Ứng viên',
        u: def
    } : null;
}

function dismissOneTap() {
    S.oneTapDismissed = true;
    $('#oneTapCard')?.remove();
}

function continueOneTap() {
    const acc = oneTapAccount();
    if (!acc) return social('google');
    social('google', {
        email: acc.email,
        name: acc.name,
        role: acc.role,
        linkUid: acc.uid
    });
}

function oneTapHtml() {
    if (S.oneTapDismissed) return '';
    const acc = oneTapAccount();
    if (!acc) return '';

    return `
        <aside class="onetap-card" id="oneTapCard" aria-label="Đăng nhập nhanh với Google">
            <div class="onetap-hd">
                <span class="onetap-title">${SOCIAL_ICON.google}<span>Đăng nhập vào JobWeb bằng Google</span></span>
                <button type="button" class="onetap-x" onclick="dismissOneTap()" aria-label="Đóng">✕</button>
            </div>
            <div class="onetap-user">
                ${av(acc.u, 38)}
                <div class="onetap-meta">
                    <b>${esc(acc.name)}</b>
                    <span>${esc(acc.email)}</span>
                </div>
            </div>
            <button type="button" class="onetap-cta" onclick="continueOneTap()">Tiếp tục với ${esc(acc.name)}</button>
            <p class="onetap-note">Để tiếp tục, Google sẽ chia sẻ tên, địa chỉ email và ảnh đại diện của bạn với JobWeb.</p>
        </aside>
    `;
}

/* ========================================
   5. GIAO DIỆN TRANG ĐĂNG KÝ (THEO MẪU)
======================================== */
function authRegisterPage() {
    if (S.regMode === 'email') {
        return `
            <section class="auth-page">
                <div class="auth-card">
                    <button type="button" class="auth-back" onclick="reg('choose')">← Chọn phương thức đăng ký khác</button>

                    <div class="auth-head">
                        <h2>Đăng ký <span class="auth-brand">JobWeb</span></h2>
                        <p class="auth-sub">Tạo tài khoản bằng Email để tìm việc làm hoặc đăng tin tuyển dụng.</p>
                    </div>

                    <form id="f" class="auth-form">
                        <label>
                            <span class="fl">Vai trò tham gia</span>
                            <select name="role">
                                <option>Ứng viên</option>
                                <option>Nhà tuyển dụng</option>
                            </select>
                        </label>

                        <label>
                            <span class="fl">Họ và tên</span>
                            <input name="name" type="text" placeholder="Nhập họ và tên" required>
                        </label>

                        <label>
                            <span class="fl">Email</span>
                            <input name="email" type="email" placeholder="Nhập địa chỉ email" required>
                        </label>

                        <label>
                            <span class="fl">Số điện thoại</span>
                            <input name="phone" type="text" placeholder="VD: 0912345678" required>
                        </label>

                        <label>
                            <span class="fl">Mật khẩu</span>
                            <input name="pw" type="password" placeholder="Tối thiểu 8 ký tự, chữ hoa, thường, số, ký tự đặc biệt" required>
                        </label>

                        <label>
                            <span class="fl">Xác nhận mật khẩu</span>
                            <input name="pw2" type="password" placeholder="Nhập lại mật khẩu" required>
                        </label>

                        <button type="submit" class="b auth-submit">Đăng ký tài khoản</button>
                    </form>

                    <div class="auth-sep"><span>Hoặc đăng ký nhanh với</span></div>
                    <div class="auth-social-pair">
                        <button type="button" class="auth-pill-btn" onclick="social('google')">
                            ${SOCIAL_ICON.google}
                            <span>Google (Gmail)</span>
                        </button>
                        <button type="button" class="auth-pill-btn" onclick="social('facebook')">
                            ${SOCIAL_ICON.facebook}
                            <span>Facebook</span>
                        </button>
                    </div>

                    <p class="auth-switch">
                        Bạn đã có tài khoản?
                        <button type="button" class="auth-link" onclick="login()">Đăng nhập ngay</button>
                    </p>
                </div>

                ${oneTapHtml()}
            </section>
        `;
    }

    return `
        <section class="auth-page">
            <div class="auth-card auth-card-choice">
                <div class="auth-head">
                    <h2>Đăng ký <span class="auth-brand">JobWeb</span></h2>
                    <p class="auth-sub">Tạo tài khoản miễn phí, tìm kiếm hàng ngàn cơ hội việc làm hấp dẫn.</p>
                </div>

                <div class="auth-method-stack">
                    <button type="button" class="auth-pill-btn auth-pill-full" onclick="social('google')">
                        ${SOCIAL_ICON.google}
                        <span>Đăng ký bằng Google (Gmail)</span>
                    </button>

                    <button type="button" class="auth-pill-btn auth-pill-full" onclick="social('facebook')">
                        ${SOCIAL_ICON.facebook}
                        <span>Đăng ký bằng Facebook</span>
                    </button>
                </div>

                <div class="auth-sep"><span>Hoặc</span></div>

                <button type="button" class="auth-pill-btn auth-pill-full" onclick="reg('email')">
                    ${MAIL_ICON}
                    <span>Đăng ký bằng Email</span>
                </button>

                <p class="auth-switch">
                    Bạn đã có tài khoản?
                    <button type="button" class="auth-link" onclick="login()">Đăng nhập ngay</button>
                </p>

                <div class="auth-help">
                    Bạn gặp khó khăn khi tạo tài khoản? Vui lòng liên hệ hỗ trợ <b>JobWeb</b> (giờ hành chính).
                </div>
            </div>

            ${oneTapHtml()}
        </section>
    `;
}

/* ========================================
   6. GIAO DIỆN TRANG ĐĂNG NHẬP
======================================== */
function authLoginPage() {
    const preEmail = S.authPrefill?.email || '';

    return `
        <section class="auth-page">
            <div class="auth-card">
                <div class="auth-head">
                    <h2>Đăng nhập <span class="auth-brand">JobWeb</span></h2>
                    <p class="auth-sub">Chào mừng bạn quay trở lại. Đăng nhập để tiếp tục tìm việc và quản lý hồ sơ.</p>
                </div>

                ${savedCredsHtml('normal')}

                <form id="f" class="auth-form">
                    <label>
                        <span class="fl">Email</span>
                        <input name="email" type="email" value="${esc(preEmail)}" placeholder="Nhập địa chỉ email" required>
                    </label>

                    <label>
                        <span class="fl">Mật khẩu</span>
                        <input name="pw" type="password" placeholder="Nhập mật khẩu" required>
                    </label>

                    <button type="submit" class="b auth-submit">Đăng nhập</button>
                </form>

                <div class="auth-sep"><span>Hoặc đăng nhập bằng</span></div>

                <div class="auth-method-stack">
                    <button type="button" class="auth-pill-btn auth-pill-full" onclick="social('google')">
                        ${SOCIAL_ICON.google}
                        <span>Đăng nhập bằng Google (Gmail)</span>
                    </button>
                    <button type="button" class="auth-pill-btn auth-pill-full" onclick="social('facebook')">
                        ${SOCIAL_ICON.facebook}
                        <span>Đăng nhập bằng Facebook</span>
                    </button>
                </div>

                <p class="auth-switch">
                    Bạn chưa có tài khoản?
                    <button type="button" class="auth-link" onclick="reg('choose')">Đăng ký ngay</button>
                </p>

                <div class="auth-help">
                    Quay lại <button type="button" class="auth-link" onclick="go('home')">Trang chủ việc làm</button>
                </div>
            </div>

            ${oneTapHtml()}
        </section>
    `;
}

/* ========================================
   7. GIAO DIỆN TRANG ĐĂNG NHẬP / ĐĂNG KÝ GOOGLE & FACEBOOK
======================================== */
function authSocialPage() {
    const p = S.socialProvider === 'facebook' ? 'facebook' : 'google';
    const name = p == 'google' ? 'Google' : 'Facebook';
    const isFromReg = S.socialFrom === 'register';
    const pre = S.socialPrefill || {};

    const recentUsers = getRecentUsers();
    const linkableUsers = recentUsers.length ? recentUsers : D.users.filter(x => x.role != 'admin');

    return `
        <section class="auth-page">
            <div class="auth-card">
                <button type="button" class="auth-back" onclick="${isFromReg ? "reg('choose')" : 'login()'}">
                    ← Quay lại ${isFromReg ? 'trang Đăng ký' : 'trang Đăng nhập'}
                </button>

                <div class="auth-head">
                    <h2 class="social-hd" style="justify-content:center">
                        ${SOCIAL_ICON[p]}
                        <span>${isFromReg ? 'Đăng ký' : 'Đăng nhập'} với ${name}</span>
                    </h2>
                    <p class="auth-sub">Nhập thông tin tài khoản ${name} và mã xác nhận gửi đến ${name} để tiếp tục.</p>
                </div>

                ${savedCredsHtml(p)}

                <form id="f" class="auth-form">
                    <label>
                        <span class="fl">Vai trò</span>
                        <select name="role">
                            <option ${pre.role == 'Ứng viên' ? 'selected' : ''}>Ứng viên</option>
                            <option ${pre.role == 'Nhà tuyển dụng' ? 'selected' : ''}>Nhà tuyển dụng</option>
                        </select>
                    </label>

                    <label>
                        <span class="fl">Họ và tên</span>
                        <input name="name" type="text" value="${esc(pre.name || '')}" placeholder="Nhập họ và tên">
                    </label>

                    <label>
                        <span class="fl">Email ${name}</span>
                        <input name="email" type="email" value="${esc(pre.email || '')}" placeholder="Nhập email tài khoản ${name}" required>
                    </label>

                    <label>
                        <span class="fl">Mật khẩu ${name}</span>
                        <input name="pw" type="password" placeholder="Nhập mật khẩu tài khoản ${name}" required>
                    </label>

                    <label>
                        <span class="fl">Mã xác nhận gửi đến ${name}</span>
                        <div class="otp-row">
                            <input name="code" type="text" inputmode="numeric" maxlength="6" placeholder="Nhập mã 6 số" required>
                            <button type="button" class="b2 otp-btn" id="otpBtn" onclick="sendSocialCode('${p}')">Gửi mã</button>
                        </div>
                        <div class="otp-hint" id="otpHint" hidden></div>
                    </label>

                    ${linkableUsers.length ? `
                        <label>
                            <span class="fl">Liên kết với tài khoản có sẵn / đã đăng nhập (tùy chọn)</span>
                            <select name="linkUid" data-provider="${p}" onchange="applyLinkTarget(this)">
                                <option value="">— Không liên kết (tự nhận diện theo Email) —</option>
                                ${linkableUsers.map(u => `
                                    <option value="${u.id}" ${pre.linkUid == u.id ? 'selected' : ''}>
                                        ${esc(u.name)} (${esc(u.email)})${u.links?.[p] ? ' · Đã liên kết ' + esc(u.links[p]) : ''}
                                    </option>
                                `).join('')}
                            </select>
                        </label>
                    ` : ''}

                    <button type="submit" class="b auth-submit">Xác nhận</button>
                </form>

                <p class="auth-switch">
                    ${isFromReg
                        ? `Bạn đã có tài khoản? <button type="button" class="auth-link" onclick="login()">Đăng nhập ngay</button>`
                        : `Bạn chưa có tài khoản? <button type="button" class="auth-link" onclick="reg('choose')">Đăng ký ngay</button>`}
                </p>
            </div>
        </section>
    `;
}

/* ========================================
   8. GẮN SỰ KIỆN CHO CÁC TRANG AUTH
======================================== */
function authMount() {
    clearInterval(window._lockTimer);

    if (S.tab === 'register' && S.regMode === 'email') {
        mountRegisterForm();
    } else if (S.tab === 'login') {
        mountLoginForm();
    } else if (S.tab === 'social') {
        mountSocialForm();
    }
}

function mountRegisterForm() {
    const formEl = $('#f');
    if (!formEl) return;

    roleLabel();
    mountPwRules('#f input[name=pw]');

    const refreshLock = mountLockTimer(() => 'reg:' + (($('#f input[name=email]')?.value || '').trim() || '_default'));
    $('#f input[name=email]')?.addEventListener('input', refreshLock);

    formEl.onsubmit = e => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target));
        const email = (v.email || '').trim();
        const lockKey = 'reg:' + (email || '_default');
        const remLock = getLockRemaining(lockKey);

        if (remLock > 0) {
            return alertCenter({
                t: 'Tạm khóa thử lại mật khẩu',
                m: `Bạn đã nhập sai yêu cầu mật khẩu quá ${MAX_ATTEMPTS} lần. Vui lòng thử lại sau ${fmtSec(remLock)} (${remLock} giây).`,
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        const clearRegPw = () => {
            const p1 = $('#f input[name=pw]');
            const p2 = $('#f input[name=pw2]');
            if (p1) {
                p1.value = '';
                p1.dispatchEvent(new Event('input'));
                p1.focus();
            }
            if (p2) p2.value = '';
        };

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return alertCenter({
                t: 'Email không hợp lệ',
                m: 'Email không đúng định dạng. Vui lòng kiểm tra lại.',
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => $('#f input[name=email]')?.focus()
            });
        }

        if (D.users.some(x => x.email == email)) {
            return alertCenter({
                t: 'Tài khoản đã tồn tại',
                m: `Email ${email} đã có tài khoản trong hệ thống. Bạn có muốn chuyển sang trang Đăng nhập ngay không?`,
                ok: 'Chuyển sang đăng nhập',
                cancel: 'Dùng email khác',
                onOk: () => login(email),
                onClose: () => $('#f input[name=email]')?.focus()
            });
        }

        if (!/^0\d{9}$/.test((v.phone || '').trim())) {
            return alertCenter({
                t: 'Số điện thoại không hợp lệ',
                m: 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.',
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => $('#f input[name=phone]')?.focus()
            });
        }

        const pwCheck = validatePassword(v.pw);
        if (!pwCheck.ok) {
            const st = recordFailure(lockKey);
            refreshLock();
            return alertCenter({
                t: 'Mật khẩu chưa đạt yêu cầu',
                m: st.locked
                    ? `${pwCheck.msg} Bạn đã nhập sai quá ${MAX_ATTEMPTS} lần, vui lòng thử lại sau ${fmtSec(st.remSec)} (${st.remSec} giây).`
                    : `${pwCheck.msg} (Còn ${st.remTry} lần thử trước khi chờ ${LOCK_SECONDS} giây).`,
                ok: 'Nhập lại',
                danger: 1,
                onClose: clearRegPw
            });
        }

        if (v.pw != v.pw2) {
            const st = recordFailure(lockKey);
            refreshLock();
            return alertCenter({
                t: 'Mật khẩu xác nhận không khớp',
                m: st.locked
                    ? `Mật khẩu xác nhận không khớp. Bạn đã nhập sai quá ${MAX_ATTEMPTS} lần, vui lòng thử lại sau ${fmtSec(st.remSec)} (${st.remSec} giây).`
                    : `Mật khẩu xác nhận không khớp. Vui lòng nhập lại (còn ${st.remTry} lần thử trước khi chờ ${LOCK_SECONDS} giây).`,
                ok: 'Nhập lại',
                danger: 1,
                onClose: clearRegPw
            });
        }

        const emp = v.role == 'Nhà tuyển dụng';
        const fullName = (v.name || '').trim();

        const n = {
            id: nid(),
            name: fullName,
            email,
            pw: hp(v.pw),
            phone: (v.phone || '').trim(),
            date: today(),
            role: emp ? 'employer' : 'seeker',
            links: {}
        };

        if (emp) {
            n.company = {
                name: fullName,
                addr: '',
                desc: '',
                site: ''
            };
        }

        clearFailure(lockKey);
        D.users.push(n);

        save();
        toast('Đăng ký thành công, vui lòng đăng nhập');
        login(email);
    };
}

function mountLoginForm() {
    const formEl = $('#f');
    if (!formEl) return;

    const refreshLock = mountLockTimer(() => 'login:' + (($('#f input[name=email]')?.value || '').trim() || '_default'));
    $('#f input[name=email]')?.addEventListener('input', refreshLock);

    formEl.onsubmit = e => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target));
        const email = (v.email || '').trim();
        const lockKey = 'login:' + (email || '_default');
        const remLock = getLockRemaining(lockKey);

        if (remLock > 0) {
            return alertCenter({
                t: 'Tạm khóa đăng nhập',
                m: `Bạn đã nhập sai mật khẩu quá ${MAX_ATTEMPTS} lần. Vui lòng thử lại sau ${fmtSec(remLock)} (${remLock} giây).`,
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        const byEmail = D.users.find(x => x.email == email);
        const focusPw = () => {
            const pw = $('#f input[name=pw]');
            if (pw) {
                pw.value = '';
                pw.focus();
            }
        };

        if (!byEmail) {
            const st = recordFailure(lockKey);
            refreshLock();
            const pwCheck = validatePassword(v.pw);
            return alertCenter({
                t: 'Đăng nhập thất bại',
                m: st.locked
                    ? `Email hoặc mật khẩu không chính xác. Vui lòng thử lại sau ${fmtSec(st.remSec)} (${st.remSec} giây).`
                    : !pwCheck.ok
                    ? `Email hoặc mật khẩu không chính xác. Lưu ý: ${pwCheck.msg} (Còn ${st.remTry} lần thử).`
                    : `Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại (còn ${st.remTry} lần thử trước khi chờ ${LOCK_SECONDS} giây).`,
                ok: 'Thử lại',
                danger: 1,
                onClose: focusPw
            });
        }

        if (byEmail.pw != hp(v.pw)) {
            const st = recordFailure(lockKey);
            refreshLock();
            const pwCheck = validatePassword(v.pw);
            return alertCenter({
                t: 'Sai mật khẩu',
                m: st.locked
                    ? `Bạn đã nhập sai mật khẩu quá ${MAX_ATTEMPTS} lần. Vui lòng thử lại sau ${fmtSec(st.remSec)} (${st.remSec} giây).`
                    : !pwCheck.ok
                    ? `Mật khẩu không chính xác và chưa đạt yêu cầu (tối thiểu 8 ký tự, gồm chữ thường, chữ in hoa, số và ký tự đặc biệt). Vui lòng nhập lại (còn ${st.remTry} lần thử).`
                    : `Mật khẩu bạn nhập không chính xác. Vui lòng nhập lại (còn ${st.remTry} lần thử trước khi chờ ${LOCK_SECONDS} giây).`,
                ok: 'Nhập lại',
                danger: 1,
                onClose: focusPw
            });
        }

        if (byEmail.locked) {
            return alertCenter({
                t: 'Tài khoản bị khóa',
                m: 'Tài khoản của bạn đã bị tạm khóa. Vui lòng liên hệ quản trị viên.',
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        clearFailure(lockKey);
        S.authPrefill = null;
        S.u = byEmail;
        rememberLoggedUser(byEmail.id);

        try {
            localStorage.setItem(K + 'u', byEmail.id);
        } catch (e) {}

        S.tab = byEmail.role == 'seeker'
            ? 'home'
            : byEmail.role == 'employer'
            ? 'myjobs'
            : 'users';

        render();
        toast('Đăng nhập thành công');

        promptSavePassword({
            provider: 'normal',
            email,
            pw: v.pw,
            role: byEmail.role == 'employer' ? 'Nhà tuyển dụng' : 'Ứng viên',
            name: byEmail.name
        });
    };
}

function mountSocialForm() {
    const formEl = $('#f');
    if (!formEl) return;

    const p = S.socialProvider === 'facebook' ? 'facebook' : 'google';
    const name = p == 'google' ? 'Google' : 'Facebook';
    const providerLabel = p == 'google' ? 'Gmail / Google' : 'Facebook';

    roleLabel();
    mountPwRules('#f input[name=pw]');

    const refreshLock = mountLockTimer(() => `social:${p}:` + (($('#f input[name=email]')?.value || '').trim() || '_default'));
    $('#f input[name=email]')?.addEventListener('input', refreshLock);

    formEl.onsubmit = e => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target));
        const email = (v.email || '').trim();
        const code = (v.code || '').trim();
        const fullName = (v.name || '').trim();
        const linkUid = +(v.linkUid || 0);
        const lockKey = `social:${p}:` + (email || '_default');
        const remLock = getLockRemaining(lockKey);

        if (remLock > 0) {
            return alertCenter({
                t: 'Tạm khóa đăng nhập',
                m: `Bạn đã nhập sai mật khẩu quá ${MAX_ATTEMPTS} lần. Vui lòng thử lại sau ${fmtSec(remLock)} (${remLock} giây).`,
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return alertCenter({
                t: 'Email không hợp lệ',
                m: `Vui lòng nhập đúng định dạng Email ${name}.`,
                ok: 'Kiểm tra lại',
                danger: 1,
                onClose: () => $('#f input[name=email]')?.focus()
            });
        }

        const targetLinked = linkUid ? D.users.find(x => x.id == linkUid) : null;
        let u = targetLinked || D.users.find(x => x.email == email || x.links?.[p] == email);

        const focusPw = () => {
            const pw = $('#f input[name=pw]');
            if (pw) {
                pw.value = '';
                pw.dispatchEvent(new Event('input'));
                pw.focus();
            }
        };

        if (u?.locked) {
            return alertCenter({
                t: 'Tài khoản bị khóa',
                m: 'Tài khoản của bạn đã bị tạm khóa. Vui lòng liên hệ quản trị viên.',
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        const pwCheck = validatePassword(v.pw);

        if (u) {
            if (u.pw != hp(v.pw)) {
                const st = recordFailure(lockKey);
                refreshLock();
                return alertCenter({
                    t: 'Sai mật khẩu',
                    m: st.locked
                        ? `Bạn đã nhập sai mật khẩu quá ${MAX_ATTEMPTS} lần. Vui lòng thử lại sau ${fmtSec(st.remSec)} (${st.remSec} giây).`
                        : !pwCheck.ok
                        ? `Mật khẩu ${name} không chính xác và chưa đạt yêu cầu (tối thiểu 8 ký tự, gồm chữ thường, chữ in hoa, số và ký tự đặc biệt). Vui lòng nhập lại (còn ${st.remTry} lần thử).`
                        : `Mật khẩu ${name} không chính xác. Vui lòng nhập lại (còn ${st.remTry} lần thử trước khi chờ ${LOCK_SECONDS} giây).`,
                    ok: 'Nhập lại',
                    danger: 1,
                    onClose: focusPw
                });
            }
        } else if (!pwCheck.ok) {
            const st = recordFailure(lockKey);
            refreshLock();
            return alertCenter({
                t: 'Mật khẩu chưa đạt yêu cầu',
                m: st.locked
                    ? `${pwCheck.msg} Bạn đã nhập sai quá ${MAX_ATTEMPTS} lần, vui lòng thử lại sau ${fmtSec(st.remSec)} (${st.remSec} giây).`
                    : `${pwCheck.msg} (Còn ${st.remTry} lần thử trước khi chờ ${LOCK_SECONDS} giây).`,
                ok: 'Nhập lại',
                danger: 1,
                onClose: focusPw
            });
        }

        if (!S.socialOtp || S.socialOtp.p !== p || S.socialOtp.email !== email) {
            return alertCenter({
                t: 'Chưa có mã xác nhận',
                m: `Vui lòng nhấn nút "Gửi mã" để nhận mã xác nhận gửi đến ${name} (${email}).`,
                ok: 'Đã hiểu',
                danger: 1,
                onClose: () => $('#otpBtn')?.focus()
            });
        }

        if (Date.now() > S.socialOtp.exp) {
            return alertCenter({
                t: 'Mã xác nhận đã hết hạn',
                m: `Mã xác nhận gửi đến ${name} đã hết hạn. Vui lòng nhấn "Gửi lại mã".`,
                ok: 'Gửi lại',
                danger: 1,
                onClose: () => $('#otpBtn')?.focus()
            });
        }

        if (code !== S.socialOtp.code) {
            return alertCenter({
                t: 'Sai mã xác nhận',
                m: `Mã xác nhận gửi đến ${name} không chính xác. Vui lòng kiểm tra và nhập lại.`,
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => {
                    const inp = $('#f input[name=code]');
                    if (inp) {
                        inp.select();
                        inp.focus();
                    }
                }
            });
        }

        if (!u && !fullName) {
            const labelName = v.role == 'Nhà tuyển dụng' ? 'tên nhà tuyển dụng' : 'họ và tên';
            return alertCenter({
                t: 'Thiếu thông tin',
                m: `Vui lòng nhập ${labelName} để tạo tài khoản mới.`,
                ok: 'Bổ sung',
                danger: 1,
                onClose: () => $('#f input[name=name]')?.focus()
            });
        }

        const otherOwner = D.users.find(x => x.id != u?.id && x.links?.[p] == email);
        if (otherOwner) {
            return alertCenter({
                t: `${providerLabel} đã được liên kết`,
                m: `Tài khoản ${providerLabel} (${email}) hiện đã được liên kết với một tài khoản khác.`,
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        if (!u) {
            const emp = v.role == 'Nhà tuyển dụng';

            u = {
                id: nid(),
                name: fullName,
                email,
                pw: hp(v.pw),
                via: p,
                links: { [p]: email },
                date: today(),
                role: emp ? 'employer' : 'seeker'
            };

            if (emp) u.company = { name: fullName, addr: '', desc: '', site: '' };

            D.users.push(u);
            save();
        } else {
            u.links = u.links || {};
            u.links[p] = email;
            save();
        }

        clearFailure(lockKey);
        S.socialOtp = null;
        S.socialPrefill = null;
        S.u = u;
        rememberLoggedUser(u.id);

        try { localStorage.setItem(K + 'u', u.id); } catch (e) {}

        S.tab = u.role == 'seeker' ? 'home' : u.role == 'employer' ? 'myjobs' : 'users';
        render();
        toast('Đăng nhập qua ' + name + ' thành công');

        promptSavePassword({
            provider: p,
            email,
            pw: v.pw,
            role: u.role == 'employer' ? 'Nhà tuyển dụng' : 'Ứng viên',
            name: u.company?.name || u.name
        });
    };
}

function logout() {
    ask({
        t: 'Đăng xuất tài khoản',
        m: 'Bạn có chắc chắn muốn kết thúc phiên làm việc hiện tại?',
        ok: 'Đăng xuất',
        danger: 1
    }, confirmLogout);
}

function confirmLogout() {
    S.u = null;

    try {
        localStorage.removeItem(K + 'u');
    } catch (e) {}

    S.tab = 'home';

    closeM();
    render();

    toast('Đã đăng xuất');
}

/* ========================================
   9. HỖ TRỢ MÃ XÁC NHẬN & LIÊN KẾT TÀI KHOẢN
======================================== */
const socialHtml = t => `
    <div class="auth-sep"><span>Hoặc ${t.toLowerCase()} với</span></div>
    <div class="social-grid">
        <button type="button" class="b2 social-btn" onclick="social('google')">
            ${SOCIAL_ICON.google}
            Google
        </button>
        <button type="button" class="b2 social-btn" onclick="social('facebook')">
            ${SOCIAL_ICON.facebook}
            Facebook
        </button>
    </div>
`;

function sendSocialCode(p) {
    const name = p == 'google' ? 'Google' : 'Facebook';
    const emailInp = $('#f input[name=email]');
    const email = (emailInp?.value || '').trim();

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        return alertCenter({
            t: 'Chưa nhập Email ' + name,
            m: `Vui lòng nhập đúng địa chỉ Email ${name} trước khi yêu cầu gửi mã xác nhận.`,
            ok: 'Đã hiểu',
            danger: 1,
            onClose: () => emailInp?.focus()
        });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    S.socialOtp = {
        p,
        email,
        code: otp,
        exp: Date.now() + 5 * 60 * 1000
    };

    const hint = $('#otpHint');
    if (hint) {
        hint.innerHTML = `Đã gửi mã xác nhận đến <b>${name}</b> (${esc(email)}). Mã xác nhận: <b class="otp-inline">${otp}</b>`;
        hint.hidden = 0;
    }

    const btn = $('#otpBtn');
    if (btn) btn.textContent = 'Gửi lại mã';

    alertCenter({
        t: `Đã gửi mã xác nhận đến ${name}`,
        m: `Mã xác nhận 6 chữ số đã được gửi tới tài khoản ${name} (${email}). Vui lòng nhập mã này để xác thực.`,
        html: `<div class="otp-code-pill"><span>Mã xác nhận từ ${name}</span><b>${otp}</b></div>`,
        ok: 'Nhập mã ngay',
        onClose: () => $('#f input[name=code]')?.focus()
    });
}

function applyLinkTarget(sel) {
    const uid = +sel.value;
    if (!uid) return;
    const u = D.users.find(x => x.id == uid);
    if (!u) return;

    const roleSel = $('#f select[name=role]');
    const nameInp = $('#f input[name=name]');
    const emailInp = $('#f input[name=email]');

    if (roleSel && u.role != 'admin') {
        roleSel.value = u.role == 'employer' ? 'Nhà tuyển dụng' : 'Ứng viên';
        roleSel.dispatchEvent(new Event('change'));
    }
    if (nameInp) nameInp.value = u.company?.name || u.name || '';
    if (emailInp && !emailInp.value.trim()) {
        emailInp.value = u.links?.[sel.dataset.provider] || u.email || '';
        emailInp.dispatchEvent(new Event('input'));
    }
}

function socialLinksHtml(u) {
    if (!u) return '';
    const links = u.links || {};
    const rows = [
        { p: 'google', label: 'Google (Gmail)', email: links.google || (u.via == 'google' ? u.email : '') },
        { p: 'facebook', label: 'Facebook', email: links.facebook || (u.via == 'facebook' ? u.email : '') }
    ];

    return `
        <div class="link-box">
            <h4 class="sh">Liên kết tài khoản Gmail & Facebook</h4>
            <p class="m" style="margin:0 0 12px">Liên kết tài khoản đang đăng nhập (<b>${esc(u.email)}</b>) với Google (Gmail) và Facebook để đăng nhập nhanh.</p>
            <div class="link-list">
                ${rows.map(r => `
                    <div class="link-row">
                        <div class="link-info">
                            ${SOCIAL_ICON[r.p]}
                            <div>
                                <b>${r.label}</b>
                                <div class="m" style="margin:0">
                                    ${r.email
                                        ? `<span class="tag ok">Đã liên kết</span> ${esc(r.email)}`
                                        : 'Chưa liên kết với tài khoản này'}
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            ${r.email
                                ? `<button type="button" class="b2 btn-sm" onclick="linkSocial('${r.p}')">Đổi liên kết</button>
                                   <button type="button" class="bd btn-sm" onclick="unlinkSocial('${r.p}')">Hủy liên kết</button>`
                                : `<button type="button" class="b btn-sm" onclick="linkSocial('${r.p}')">Liên kết ${r.p == 'google' ? 'Gmail' : 'Facebook'}</button>`}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function linkSocial(p) {
    if (!S.u) return social(p);

    const name = p == 'google' ? 'Google' : 'Facebook';
    const providerLabel = p == 'google' ? 'Gmail / Google' : 'Facebook';
    const u = S.u;
    const isEmp = u.role == 'employer';
    S.socialOtp = null;

    modal(`
        <form id="f">
            <div class="md-hd">
                <h3 class="social-hd">${SOCIAL_ICON[p] || ''}<span>Liên kết ${providerLabel}</span></h3>
                <button type="button" class="md-x" onclick="closeM()" aria-label="Đóng">✕</button>
            </div>

            <div class="link-current">
                Đang liên kết với tài khoản: <b>${esc(u.company?.name || u.name)}</b> (${esc(u.email)})
            </div>

            <label>
                <span class="fl">Vai trò</span>
                <input type="text" value="${isEmp ? 'Nhà tuyển dụng' : 'Ứng viên'}" disabled>
            </label>

            <label>
                <span class="fl">${isEmp ? 'Tên nhà tuyển dụng' : 'Họ và tên'}</span>
                <input type="text" value="${esc(u.company?.name || u.name)}" disabled>
            </label>

            <label>
                <span class="fl">Email ${name} cần liên kết</span>
                <input name="email" type="email" value="${esc(u.links?.[p] || '')}" placeholder="Nhập email tài khoản ${name}" required>
            </label>

            <label>
                <span class="fl">Mật khẩu xác nhận</span>
                <input name="pw" type="password" placeholder="Nhập mật khẩu tài khoản hiện tại" required>
            </label>

            <label>
                <span class="fl">Mã xác nhận gửi đến ${name}</span>
                <div class="otp-row">
                    <input name="code" type="text" inputmode="numeric" maxlength="6" placeholder="Nhập mã 6 số" required>
                    <button type="button" class="b2 otp-btn" id="otpBtn" onclick="sendSocialCode('${p}')">Gửi mã</button>
                </div>
                <div class="otp-hint" id="otpHint" hidden></div>
            </label>

            <div class="row md-ft">
                <button type="button" class="b2" onclick="closeM()">Hủy</button>
                <button type="submit" class="b">Xác nhận liên kết</button>
            </div>
        </form>
    `);

    const refreshLock = mountLockTimer(() => `link:${p}:` + u.email);

    $('#f').onsubmit = e => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target));
        const email = (v.email || '').trim();
        const code = (v.code || '').trim();
        const lockKey = `link:${p}:` + u.email;
        const remLock = getLockRemaining(lockKey);

        if (remLock > 0) {
            return alertCenter({
                t: 'Tạm khóa xác thực',
                m: `Bạn đã nhập sai mật khẩu quá ${MAX_ATTEMPTS} lần. Vui lòng thử lại sau ${fmtSec(remLock)} (${remLock} giây).`,
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return alertCenter({
                t: 'Email không hợp lệ',
                m: `Vui lòng nhập đúng định dạng Email ${name}.`,
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => $('#f input[name=email]')?.focus()
            });
        }

        if (u.pw != hp(v.pw)) {
            const st = recordFailure(lockKey);
            refreshLock();
            return alertCenter({
                t: 'Sai mật khẩu',
                m: st.locked
                    ? `Bạn đã nhập sai mật khẩu quá ${MAX_ATTEMPTS} lần. Vui lòng thử lại sau ${fmtSec(st.remSec)} (${st.remSec} giây).`
                    : `Mật khẩu tài khoản không chính xác. Vui lòng nhập lại (còn ${st.remTry} lần thử trước khi chờ ${LOCK_SECONDS} giây).`,
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => {
                    const pw = $('#f input[name=pw]');
                    if (pw) { pw.value = ''; pw.focus(); }
                }
            });
        }

        if (!S.socialOtp || S.socialOtp.p !== p || S.socialOtp.email !== email) {
            return alertCenter({
                t: 'Chưa có mã xác nhận',
                m: `Vui lòng nhấn "Gửi mã" để nhận mã xác nhận gửi đến ${name} (${email}).`,
                ok: 'Đã hiểu',
                danger: 1,
                onClose: () => $('#otpBtn')?.focus()
            });
        }

        if (Date.now() > S.socialOtp.exp) {
            return alertCenter({
                t: 'Mã xác nhận đã hết hạn',
                m: `Mã xác nhận gửi đến ${name} đã hết hạn. Vui lòng nhấn "Gửi lại mã".`,
                ok: 'Gửi lại',
                danger: 1,
                onClose: () => $('#otpBtn')?.focus()
            });
        }

        if (code !== S.socialOtp.code) {
            return alertCenter({
                t: 'Sai mã xác nhận',
                m: `Mã xác nhận gửi đến ${name} không chính xác. Vui lòng kiểm tra và nhập lại.`,
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => {
                    const inp = $('#f input[name=code]');
                    if (inp) { inp.select(); inp.focus(); }
                }
            });
        }

        const usedByOther = D.users.find(x => x.id != u.id && (x.links?.[p] == email || x.email == email));
        if (usedByOther) {
            return alertCenter({
                t: 'Email đã thuộc tài khoản khác',
                m: `Email ${email} đã được sử dụng bởi tài khoản khác trong hệ thống.`,
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        clearFailure(lockKey);
        S.socialOtp = null;
        u.links = u.links || {};
        u.links[p] = email;
        save();
        closeM();
        render();
        toast(`Đã liên kết ${providerLabel} (${email}) với tài khoản của bạn`);

        promptSavePassword({
            provider: p,
            email,
            pw: v.pw,
            role: isEmp ? 'Nhà tuyển dụng' : 'Ứng viên',
            name: u.company?.name || u.name
        });
    };
}

function unlinkSocial(p) {
    if (!S.u) return;
    const name = p == 'google' ? 'Google (Gmail)' : 'Facebook';
    ask({
        t: `Hủy liên kết ${name}`,
        m: `Bạn có chắc chắn muốn hủy liên kết tài khoản ${name} khỏi tài khoản đang đăng nhập?`,
        ok: 'Hủy liên kết',
        danger: 1
    }, () => {
        if (S.u.links) delete S.u.links[p];
        if (S.u.via == p) delete S.u.via;
        save();
        render();
        toast(`Đã hủy liên kết ${name}`);
    });
}
