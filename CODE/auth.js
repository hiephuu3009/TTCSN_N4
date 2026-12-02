const MAX_ATTEMPTS = 5;
const LOCK_SECONDS = 60;
const LOCK_KEY = K + '_lock';
const CRED_KEY = K + '_creds';
const RECENT_KEY = K + '_recent';
const DEVICE_ACC_KEY = K + '_dev_social';

const MAIL_ICON = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>`;

const USER_CIRCLE_ICON = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="9" r="3"/><path d="M6.5 19.2c1.4-2.5 3.4-3.7 5.5-3.7s4.1 1.2 5.5 3.7"/></svg>`;

const LOGO_MINI_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`;

const AV_COLORS = ['#4f46e5', '#0284c7', '#059669', '#d97706', '#7c3aed', '#db2777', '#2563eb'];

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
   3.5. TÀI KHOẢN GOOGLE / FACEBOOK ĐÃ LƯU SẴN TRÊN MÁY
======================================== */
function pickAvColor(seedStr) {
    let h = 0;
    const s = String(seedStr || 'a');
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return AV_COLORS[h % AV_COLORS.length];
}

function defaultDeviceAccounts(p) {
    const seeker = D.users.find(u => u.id == 3 && u.role == 'seeker') || D.users.find(u => u.role == 'seeker');
    const emp = D.users.find(u => u.id == 2 && u.role == 'employer') || D.users.find(u => u.role == 'employer');
    const list = [];

    if (p === 'google') {
        if (seeker) {
            list.push({
                name: seeker.name,
                email: seeker.links?.google || 'nguyenvana.uv@gmail.com',
                uid: seeker.id,
                role: 'seeker',
                color: '#4f46e5'
            });
        }
        if (emp) {
            list.push({
                name: emp.company?.name || emp.name,
                email: emp.links?.google || 'tuyendung.abc@gmail.com',
                uid: emp.id,
                role: 'employer',
                color: '#0284c7'
            });
        }
    } else {
        if (seeker) {
            list.push({
                name: seeker.name,
                email: seeker.links?.facebook || 'nguyenvana.fb@gmail.com',
                uid: seeker.id,
                role: 'seeker',
                color: '#1877f2'
            });
        }
        if (emp) {
            list.push({
                name: emp.company?.name || emp.name,
                email: emp.links?.facebook || 'fanpage.abc@gmail.com',
                uid: emp.id,
                role: 'employer',
                color: '#0369a1'
            });
        }
    }
    return list;
}

function readDeviceStore() {
    let store = null;
    try {
        store = JSON.parse(localStorage.getItem(DEVICE_ACC_KEY) || 'null');
    } catch (e) {
        store = null;
    }
    if (!store || typeof store !== 'object') store = {};
    let changed = false;

    for (const p of ['google', 'facebook']) {
        if (!Array.isArray(store[p])) {
            store[p] = defaultDeviceAccounts(p);
            changed = true;
        }
    }
    if (!store.removed || typeof store.removed !== 'object') {
        store.removed = { google: [], facebook: [] };
        changed = true;
    }

    if (changed) writeDeviceStore(store);
    return store;
}

function writeDeviceStore(store) {
    try {
        localStorage.setItem(DEVICE_ACC_KEY, JSON.stringify(store));
    } catch (e) {}
}

function saveDeviceAccount(p, entry) {
    if (!entry?.email) return;
    const provider = p === 'facebook' ? 'facebook' : 'google';
    const email = String(entry.email).trim();
    const emLow = email.toLowerCase();
    const store = readDeviceStore();

    const prev = store[provider].find(x => (x.email || '').toLowerCase() === emLow);
    const item = {
        name: (entry.name || prev?.name || email.split('@')[0]).trim(),
        email,
        uid: entry.uid !== undefined ? entry.uid : (prev?.uid || 0),
        role: entry.role || prev?.role || 'seeker',
        avatar: entry.avatar || prev?.avatar || '',
        color: entry.color || prev?.color || pickAvColor(email)
    };

    store[provider] = [
        item,
        ...store[provider].filter(x => (x.email || '').toLowerCase() !== emLow)
    ].slice(0, 8);

    if (Array.isArray(store.removed?.[provider])) {
        store.removed[provider] = store.removed[provider].filter(x => x !== emLow);
    }

    writeDeviceStore(store);
}

function clearDeviceAccountUid(p, uid, email = '') {
    const provider = p === 'facebook' ? 'facebook' : 'google';
    const emLow = String(email || '').toLowerCase();
    const store = readDeviceStore();
    let changed = false;

    store[provider] = store[provider].map(item => {
        if ((uid && item.uid == uid) || (emLow && (item.email || '').toLowerCase() === emLow)) {
            changed = true;
            return { ...item, uid: 0 };
        }
        return item;
    });

    if (changed) writeDeviceStore(store);
}

function findLinkedJobWebUser(p, acc) {
    const provider = p === 'facebook' ? 'facebook' : 'google';
    const emLow = String(acc?.email || '').trim().toLowerCase();
    if (!emLow) return null;

    const byLink = D.users.find(u => u.role != 'admin' && (u.links?.[provider] || '').toLowerCase() === emLow);
    if (byLink) return byLink;

    const byEmail = D.users.find(u => u.role != 'admin' && (u.email || '').toLowerCase() === emLow);
    if (byEmail) return byEmail;

    if (acc.uid) {
        const byUid = D.users.find(u => u.id == acc.uid && u.role != 'admin');
        if (byUid && (!byUid.links?.[provider] || byUid.links[provider].toLowerCase() === emLow)) {
            return byUid;
        }
    }

    return null;
}

function getDeviceSocialAccounts(p) {
    const provider = p === 'facebook' ? 'facebook' : 'google';
    const store = readDeviceStore();
    const removedSet = new Set((store.removed?.[provider] || []).map(x => String(x).toLowerCase()));
    const result = [];
    const seen = new Set();

    const pushCandidate = (raw, forceInclude = false) => {
        const email = String(raw?.email || '').trim();
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) return;
        const emLow = email.toLowerCase();
        if (seen.has(emLow)) return;
        if (!forceInclude && removedSet.has(emLow)) return;

        seen.add(emLow);
        const linked = findLinkedJobWebUser(provider, { ...raw, email });
        const displayName = linked
            ? (linked.company?.name || linked.name)
            : (raw.name || email.split('@')[0]);

        result.push({
            email,
            name: displayName,
            uid: linked ? linked.id : (raw.uid || 0),
            role: linked ? linked.role : (raw.role || 'seeker'),
            avatar: (linked && (linked.avatar || linked.company?.logo)) || raw.avatar || '',
            color: raw.color || pickAvColor(email),
            isLinked: !!linked,
            linkedUser: linked
        });
    };

    // 1. Tài khoản gần đây đang đăng nhập / đã liên kết trên máy
    for (const u of getRecentUsers()) {
        if (u.role == 'admin') continue;
        const linkedEm = u.links?.[provider];
        if (linkedEm) {
            pushCandidate({
                email: linkedEm,
                name: u.company?.name || u.name,
                uid: u.id,
                role: u.role,
                avatar: u.avatar || u.company?.logo || ''
            });
        }
    }

    // 2. Tài khoản đã lưu sẵn trên thiết bị cho Google / Facebook
    for (const item of store[provider]) {
        pushCandidate(item);
    }

    // 3. Các tài khoản JobWeb đã liên kết Google / Facebook
    for (const u of D.users) {
        if (u.role == 'admin') continue;
        const linkedEm = u.links?.[provider] || (u.via === provider ? u.email : '');
        if (linkedEm) {
            pushCandidate({
                email: linkedEm,
                name: u.company?.name || u.name,
                uid: u.id,
                role: u.role,
                avatar: u.avatar || u.company?.logo || ''
            });
        }
    }

    // 4. Các tài khoản có mật khẩu đã lưu trên máy
    for (const c of getSavedCreds(provider)) {
        pushCandidate({
            email: c.email,
            name: c.name,
            role: c.role == 'Nhà tuyển dụng' ? 'employer' : 'seeker'
        });
    }

    // 5. Tài khoản Gmail mới đăng ký bằng email trên máy
    if (provider === 'google') {
        for (const u of D.users) {
            if (u.role == 'admin') continue;
            if (/@gmail\.com$/i.test(u.email || '')) {
                pushCandidate({
                    email: u.email,
                    name: u.company?.name || u.name,
                    uid: u.id,
                    role: u.role,
                    avatar: u.avatar || u.company?.logo || ''
                });
            }
        }
    }

    return result;
}

function oauthAvatarHtml(acc, size = 36) {
    if (acc?.avatar) {
        return `<img class="oauth-av" style="width:${size}px;height:${size}px" src="${esc(acc.avatar)}" alt="">`;
    }
    const ch = esc(((acc?.name || acc?.email || '?').trim()[0] || '?').toUpperCase());
    const bg = acc?.color || pickAvColor(acc?.email || acc?.name);
    return `<span class="oauth-av" style="width:${size}px;height:${size}px;background:${bg};font-size:${Math.round(size / 2.25)}px">${ch}</span>`;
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

function reg() {
    S.oneTapDismissed = false;
    S.tab = 'register';
    closeM();
    render();
}

function social(p) {
    const provider = p === 'facebook' ? 'facebook' : 'google';
    if (S.u) return openSocialChooser(provider, 'link');
    const mode = S.tab === 'register' ? 'register' : 'login';
    openSocialChooser(provider, mode);
}

function oneTapAccount() {
    const list = getDeviceSocialAccounts('google');
    return list[0] || null;
}

function dismissOneTap() {
    S.oneTapDismissed = true;
    $('#oneTapCard')?.remove();
}

function continueOneTap() {
    const acc = oneTapAccount();
    if (!acc) return social('google');
    const mode = S.tab === 'register' ? 'register' : 'login';
    completeSocialAccount('google', acc, mode, acc.role || 'seeker');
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
                ${oauthAvatarHtml(acc, 38)}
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
    return `
        <section class="auth-page">
            <div class="auth-card">
                <div class="auth-head">
                    <h2>Đăng ký <span class="auth-brand">JobWeb</span></h2>
                    <p class="auth-sub">Tạo tài khoản miễn phí để tìm việc làm hoặc đăng tin tuyển dụng.</p>
                </div>

                <form id="f" class="auth-form" autocomplete="off">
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
                        <span class="fl">Tên đăng nhập</span>
                        <input name="reg_handle" type="text" placeholder="VD: nguyenvana (không dấu, không khoảng trắng)" required autocomplete="nope" autocorrect="off" autocapitalize="off" spellcheck="false" readonly onfocus="this.removeAttribute('readonly')" onblur="if(!this.value)this.setAttribute('readonly','readonly')">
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
                        <input name="pw" type="password" placeholder="Tối thiểu 8 ký tự, chữ hoa, thường, số, ký tự đặc biệt" required autocomplete="new-password">
                    </label>

                    <label>
                        <span class="fl">Xác nhận mật khẩu</span>
                        <input name="pw2" type="password" placeholder="Nhập lại mật khẩu" required autocomplete="new-password">
                    </label>

                    <button type="submit" class="b auth-submit">Đăng ký tài khoản</button>
                </form>

                <div class="auth-sep"><span>Hoặc đăng ký bằng</span></div>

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

                <p class="auth-switch">
                    Bạn đã có tài khoản?
                    <button type="button" class="auth-link" onclick="login()">Đăng nhập ngay</button>
                </p>
            </div>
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
                        <span class="fl">Email, số điện thoại hoặc tên đăng nhập</span>
                        <input name="email" type="text" value="${esc(preEmail)}" placeholder="Nhập email, số điện thoại hoặc tên đăng nhập" required autocomplete="username">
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
                    <button type="button" class="auth-link" onclick="reg()">Đăng ký ngay</button>
                </p>

                <div class="auth-help">
                    Quay lại <button type="button" class="auth-link" onclick="go('home')">Trang chủ việc làm</button>
                </div>
            </div>
        </section>
    `;
}

/* ========================================
   7. CỬA SỔ CHỌN TÀI KHOẢN GOOGLE / FACEBOOK ĐÃ LƯU TRÊN MÁY
======================================== */
function authSocialPage() {
    // Nếu có đường dẫn cũ trỏ vào tab 'social', giữ trang Đăng nhập/Đăng ký và mở popup chọn tài khoản
    return S.socialFrom === 'register' ? authRegisterPage() : authLoginPage();
}

function openSocialChooser(p, mode = 'login') {
    const provider = p === 'facebook' ? 'facebook' : 'google';
    const providerName = provider === 'google' ? 'Google' : 'Facebook';
    const token = Date.now() + Math.random();

    S.oauth = {
        p: provider,
        mode,
        role: 'seeker',
        view: 'scan',
        token,
        accounts: []
    };

    modal(`
        <div class="oauth-win oauth-${provider}" id="oauthWin">
            <div class="oauth-bar">
                <span class="oauth-bar-title">
                    ${SOCIAL_ICON[provider]}
                    <span>Đăng nhập bằng ${providerName}</span>
                </span>
                <button type="button" class="oauth-close" onclick="closeM()" aria-label="Đóng">✕</button>
            </div>
            <div class="oauth-body oauth-scan">
                <div class="oauth-brand">
                    <span class="oauth-logo-mark">${LOGO_MINI_ICON}</span>
                    <span>JobWeb</span>
                </div>
                <div class="oauth-spinner"></div>
                <p class="oauth-scan-text">Đang tìm tài khoản ${providerName} đã lưu sẵn trên máy...</p>
            </div>
        </div>
    `);

    clearTimeout(window._oauthScanTm);
    window._oauthScanTm = setTimeout(() => {
        if (!S.oauth || S.oauth.token !== token || $('#M').hidden) return;
        S.oauth.view = 'list';
        S.oauth.accounts = getDeviceSocialAccounts(provider);
        renderSocialChooser();
    }, 260);
}

function setOauthRole(role) {
    if (!S.oauth) return;
    S.oauth.role = role === 'employer' ? 'employer' : 'seeker';
    renderSocialChooser();
}

function renderSocialChooser() {
    const win = $('#oauthWin');
    if (!win || !S.oauth) return;

    const { p, mode, role, view } = S.oauth;
    const providerName = p === 'google' ? 'Google' : 'Facebook';
    const accounts = getDeviceSocialAccounts(p);
    S.oauth.accounts = accounts;

    const subHtml = mode === 'link' && S.u
        ? `Liên kết tới <span class="oauth-app">${esc(S.u.company?.name || S.u.name)}</span>`
        : `Tiếp tục tới <span class="oauth-app">JobWeb</span>`;

    if (view === 'other') {
        win.innerHTML = `
            <div class="oauth-bar">
                <span class="oauth-bar-title">
                    ${SOCIAL_ICON[p]}
                    <span>Đăng nhập bằng ${providerName}</span>
                </span>
                <button type="button" class="oauth-close" onclick="closeM()" aria-label="Đóng">✕</button>
            </div>
            <div class="oauth-body">
                <button type="button" class="oauth-back-btn" onclick="backToSocialList()">← Quay lại chọn tài khoản</button>
                <div class="oauth-brand">
                    <span class="oauth-logo-mark">${LOGO_MINI_ICON}</span>
                    <span>JobWeb</span>
                </div>
                <h3 class="oauth-title">Sử dụng tài khoản khác</h3>
                <p class="oauth-sub">${subHtml}</p>

                <form id="oauthOtherForm" class="oauth-other-form" onsubmit="submitSocialOther(event)">
                    <label>
                        <span class="fl">Email ${providerName}</span>
                        <input name="email" type="email" placeholder="${p === 'google' ? 'VD: tenban@gmail.com' : 'VD: tenban@gmail.com'}" required autocomplete="email">
                    </label>
                    <label>
                        <span class="fl">Tên hiển thị</span>
                        <input name="name" type="text" placeholder="Nhập họ và tên (tự nhận diện nếu đã có)">
                    </label>
                    ${mode !== 'link' ? `
                        <label>
                            <span class="fl">Vai trò trên JobWeb (nếu là tài khoản mới)</span>
                            <select name="role">
                                <option value="seeker" ${role === 'seeker' ? 'selected' : ''}>Ứng viên</option>
                                <option value="employer" ${role === 'employer' ? 'selected' : ''}>Nhà tuyển dụng</option>
                            </select>
                        </label>
                    ` : ''}
                    <p class="oauth-no-pw-note">Tài khoản sẽ được lưu trên thiết bị và liên kết trực tiếp với JobWeb mà không cần nhập mật khẩu ${providerName}.</p>
                    <div class="oauth-other-act">
                        <button type="button" class="oauth-btn-ghost" onclick="backToSocialList()">Quay lại</button>
                        <button type="submit" class="oauth-btn-primary">Tiếp tục</button>
                    </div>
                </form>
            </div>
            <div class="oauth-foot">
                <span>Tiếng Việt ▾</span>
                <div class="oauth-foot-links">
                    <button type="button" onclick="showOauthInfo('help')">Trợ giúp</button>
                    <button type="button" onclick="showOauthInfo('privacy')">Quyền riêng tư</button>
                    <button type="button" onclick="showOauthInfo('terms')">Điều khoản</button>
                </div>
            </div>
        `;
        setTimeout(() => $('#oauthOtherForm input[name=email]')?.focus(), 30);
        return;
    }

    win.innerHTML = `
        <div class="oauth-bar">
            <span class="oauth-bar-title">
                ${SOCIAL_ICON[p]}
                <span>Đăng nhập bằng ${providerName}</span>
            </span>
            <button type="button" class="oauth-close" onclick="closeM()" aria-label="Đóng">✕</button>
        </div>

        <div class="oauth-body">
            <div class="oauth-brand">
                <span class="oauth-logo-mark">${LOGO_MINI_ICON}</span>
                <span>JobWeb</span>
            </div>

            <h3 class="oauth-title">Chọn tài khoản</h3>
            <p class="oauth-sub">${subHtml}</p>

            ${mode === 'register' ? `
                <div class="oauth-role-bar" role="group" aria-label="Chọn vai trò đăng ký">
                    <span class="oauth-role-lbl">Vai trò tài khoản mới:</span>
                    <div class="oauth-role-pills">
                        <button type="button" class="oauth-role-pill ${role === 'seeker' ? 'on' : ''}" onclick="setOauthRole('seeker')">Ứng viên</button>
                        <button type="button" class="oauth-role-pill ${role === 'employer' ? 'on' : ''}" onclick="setOauthRole('employer')">Nhà tuyển dụng</button>
                    </div>
                </div>
            ` : ''}

            <div class="oauth-list">
                ${accounts.map((acc, idx) => {
                    const roleText = acc.role === 'employer' ? 'Nhà tuyển dụng' : 'Ứng viên';
                    const badge = acc.isLinked
                        ? `<span class="oauth-badge linked">Đã liên kết · ${roleText}</span>`
                        : `<span class="oauth-badge">Đã lưu trên máy</span>`;
                    const emEnc = encodeURIComponent(acc.email);
                    return `
                        <div class="oauth-row">
                            <button type="button" class="oauth-item" onclick="pickSocialAccount(${idx})">
                                ${oauthAvatarHtml(acc, 36)}
                                <span class="oauth-item-info">
                                    <span class="oauth-item-top">
                                        <b>${esc(acc.name)}</b>
                                        ${badge}
                                    </span>
                                    <span class="oauth-item-em">${esc(acc.email)}</span>
                                </span>
                            </button>
                            <button type="button" class="oauth-rm" title="Gỡ khỏi danh sách đã lưu trên máy" onclick="removeSavedDeviceAccount('${p}','${emEnc}',event)">✕</button>
                        </div>
                    `;
                }).join('') || `
                    <div class="oauth-empty">Chưa phát hiện tài khoản ${providerName} nào lưu sẵn trên thiết bị.</div>
                `}

                <button type="button" class="oauth-item oauth-other" onclick="showSocialOtherView()">
                    <span class="oauth-other-ic">${USER_CIRCLE_ICON}</span>
                    <span class="oauth-other-tx">Sử dụng một tài khoản khác</span>
                </button>
            </div>

            <p class="oauth-legal">
                Trước khi sử dụng JobWeb, bạn có thể xem
                <button type="button" class="oauth-legal-link" onclick="showOauthInfo('privacy')">Chính sách quyền riêng tư</button>
                và
                <button type="button" class="oauth-legal-link" onclick="showOauthInfo('terms')">Điều khoản dịch vụ</button>
                của ứng dụng này.
            </p>
        </div>

        <div class="oauth-foot">
            <span>Tiếng Việt ▾</span>
            <div class="oauth-foot-links">
                <button type="button" onclick="showOauthInfo('help')">Trợ giúp</button>
                <button type="button" onclick="showOauthInfo('privacy')">Quyền riêng tư</button>
                <button type="button" onclick="showOauthInfo('terms')">Điều khoản</button>
            </div>
        </div>
    `;
}

function showSocialOtherView() {
    if (!S.oauth) return;
    S.oauth.view = 'other';
    renderSocialChooser();
}

function backToSocialList() {
    if (!S.oauth) return;
    S.oauth.view = 'list';
    renderSocialChooser();
}

function removeSavedDeviceAccount(p, encEmail, ev) {
    if (ev) ev.stopPropagation();
    const provider = p === 'facebook' ? 'facebook' : 'google';
    const email = decodeURIComponent(encEmail);
    const emLow = email.toLowerCase();
    const store = readDeviceStore();

    store[provider] = store[provider].filter(x => (x.email || '').toLowerCase() !== emLow);
    store.removed = store.removed || { google: [], facebook: [] };
    if (!store.removed[provider].includes(emLow)) {
        store.removed[provider].push(emLow);
    }
    writeDeviceStore(store);

    renderSocialChooser();
    toast('Đã gỡ ' + email + ' khỏi danh sách lưu trên máy');
}

function pickSocialAccount(idx) {
    if (!S.oauth) return;
    const acc = S.oauth.accounts[idx];
    if (!acc) return;

    const { p, mode, role, token } = S.oauth;
    const providerName = p === 'google' ? 'Google' : 'Facebook';
    const win = $('#oauthWin');

    if (win) {
        const body = win.querySelector('.oauth-body');
        if (body) {
            body.className = 'oauth-body oauth-scan';
            body.innerHTML = `
                <div class="oauth-brand">
                    <span class="oauth-logo-mark">${LOGO_MINI_ICON}</span>
                    <span>JobWeb</span>
                </div>
                <div class="oauth-connecting-user">
                    ${oauthAvatarHtml(acc, 44)}
                    <div>
                        <b>${esc(acc.name)}</b>
                        <span>${esc(acc.email)}</span>
                    </div>
                </div>
                <div class="oauth-spinner"></div>
                <p class="oauth-scan-text">Đang liên kết tài khoản ${providerName} với JobWeb...</p>
            `;
        }
    }

    clearTimeout(window._oauthScanTm);
    window._oauthScanTm = setTimeout(() => {
        if (!S.oauth || S.oauth.token !== token || $('#M').hidden) return;
        completeSocialAccount(p, acc, mode, role);
    }, 220);
}

function submitSocialOther(e) {
    e.preventDefault();
    if (!S.oauth) return;

    const { p, mode } = S.oauth;
    const providerName = p === 'google' ? 'Google' : 'Facebook';
    const v = Object.fromEntries(new FormData(e.target));
    const email = (v.email || '').trim();
    const rawName = (v.name || '').trim();
    const chosenRole = v.role === 'employer' ? 'employer' : (S.oauth.role || 'seeker');

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        return alertCenter({
            t: 'Email không hợp lệ',
            m: `Vui lòng nhập đúng định dạng email tài khoản ${providerName}.`,
            ok: 'Kiểm tra lại',
            danger: 1,
            onClose: () => $('#oauthOtherForm input[name=email]')?.focus()
        });
    }

    const existing = findLinkedJobWebUser(p, { email });
    const acc = {
        email,
        name: rawName || (existing ? (existing.company?.name || existing.name) : email.split('@')[0]),
        uid: existing ? existing.id : 0,
        role: existing ? existing.role : chosenRole,
        avatar: existing ? (existing.avatar || existing.company?.logo || '') : '',
        color: pickAvColor(email)
    };

    saveDeviceAccount(p, acc);
    completeSocialAccount(p, acc, mode, chosenRole);
}

function completeSocialAccount(p, acc, mode = 'login', chosenRole = 'seeker') {
    const provider = p === 'facebook' ? 'facebook' : 'google';
    const providerName = provider === 'google' ? 'Google' : 'Facebook';
    const providerLabel = provider === 'google' ? 'Google (Gmail)' : 'Facebook';
    const email = String(acc?.email || '').trim();
    const emLow = email.toLowerCase();

    if (!email) return;

    // Trường hợp đang đăng nhập sẵn: liên kết tài khoản Google / Facebook vào tài khoản hiện tại
    if (mode === 'link' && S.u) {
        const usedByOther = D.users.find(x =>
            x.id != S.u.id && (
                (x.links?.[provider] || '').toLowerCase() === emLow
                || (x.email || '').toLowerCase() === emLow
            )
        );
        if (usedByOther) {
            renderSocialChooser();
            return alertCenter({
                t: `${providerLabel} đã thuộc tài khoản khác`,
                m: `Tài khoản ${providerLabel} (${email}) hiện đã được liên kết với một tài khoản khác trên JobWeb.`,
                ok: 'Chọn tài khoản khác',
                danger: 1
            });
        }

        S.u.links = S.u.links || {};
        S.u.links[provider] = email;
        save();

        saveDeviceAccount(provider, {
            name: S.u.company?.name || S.u.name,
            email,
            uid: S.u.id,
            role: S.u.role,
            avatar: S.u.avatar || S.u.company?.logo || ''
        });

        S.oauth = null;
        closeM();
        render();
        toast(`Đã liên kết ${providerLabel} (${email}) với tài khoản của bạn`);
        return;
    }

    // Trường hợp Đăng nhập / Đăng ký bằng tài khoản đã lưu trên máy
    let u = findLinkedJobWebUser(provider, acc);

    if (u?.locked) {
        renderSocialChooser();
        return alertCenter({
            t: 'Tài khoản bị khóa',
            m: 'Tài khoản của bạn đã bị tạm khóa. Vui lòng liên hệ quản trị viên.',
            ok: 'Đã hiểu',
            danger: 1
        });
    }

    let createdNew = false;

    if (!u) {
        const finalRole = chosenRole === 'employer'
            ? 'employer'
            : (mode !== 'register' && acc.role === 'employer' ? 'employer' : 'seeker');
        const isEmp = finalRole === 'employer';
        const fullName = (acc.name || email.split('@')[0]).trim();

        u = {
            id: nid(),
            name: fullName,
            email,
            pw: hp('OAuth@' + Date.now() + Math.random()),
            via: provider,
            links: { [provider]: email },
            date: today(),
            role: isEmp ? 'employer' : 'seeker'
        };

        if (isEmp) {
            u.company = { name: fullName, addr: '', desc: '', site: '' };
        }

        D.users.push(u);
        save();
        createdNew = true;
    } else {
        u.links = u.links || {};
        u.links[provider] = email;
        save();
    }

    saveDeviceAccount(provider, {
        name: u.company?.name || u.name,
        email,
        uid: u.id,
        role: u.role,
        avatar: u.avatar || u.company?.logo || '',
        color: acc.color
    });

    S.oauth = null;
    S.u = u;
    rememberLoggedUser(u.id);

    try {
        localStorage.setItem(K + 'u', u.id);
    } catch (e) {}

    S.tab = u.role == 'seeker' ? 'home' : u.role == 'employer' ? 'myjobs' : 'users';
    closeM();
    render();

    if (createdNew) {
        toast(`Đã đăng ký & liên kết bằng ${providerName} (${email}) thành công`);
    } else if (mode === 'register') {
        toast(`Đã liên kết tài khoản có sẵn (${email}) qua ${providerName}`);
    } else {
        toast(`Đăng nhập bằng ${providerName} (${email}) thành công`);
    }
}

function showOauthInfo(kind) {
    const map = {
        privacy: {
            t: 'Chính sách quyền riêng tư',
            m: 'JobWeb chỉ sử dụng tên hiển thị, địa chỉ email và ảnh đại diện từ tài khoản Google/Facebook đã lưu trên thiết bị để xác thực và liên kết hồ sơ của bạn.'
        },
        terms: {
            t: 'Điều khoản dịch vụ',
            m: 'Khi tiếp tục, bạn đồng ý sử dụng tài khoản đã chọn để đăng nhập và quản lý hồ sơ ứng tuyển hoặc tin tuyển dụng trên hệ thống JobWeb.'
        },
        help: {
            t: 'Trợ giúp đăng nhập nhanh',
            m: 'Chọn trực tiếp một tài khoản đã lưu trên thiết bị để đăng nhập/đăng ký ngay, hoặc chọn "Sử dụng một tài khoản khác" để thêm nhanh tài khoản mới.'
        }
    };
    const info = map[kind] || map.help;
    alertCenter({ t: info.t, m: info.m, ok: 'Đã hiểu' });
}

/* ========================================
   8. GẮN SỰ KIỆN CHO CÁC TRANG AUTH
======================================== */
function authMount() {
    clearInterval(window._lockTimer);

    if (S.tab === 'register') {
        mountRegisterForm();
    } else if (S.tab === 'login') {
        mountLoginForm();
    }
}

function findUserByLoginIdentifier(raw) {
    const id = String(raw || '').trim();
    if (!id) return null;
    const idLow = id.toLowerCase();
    const idDigits = id.replace(/[\s.-]/g, '');

    return D.users.find(x => {
        const em = (x.email || '').trim().toLowerCase();
        const un = (x.username || '').trim().toLowerCase();
        const ph = (x.phone || '').trim().replace(/[\s.-]/g, '');
        return (em && em === idLow)
            || (un && un === idLow)
            || (ph && idDigits && ph === idDigits);
    }) || null;
}

function mountRegisterForm() {
    const formEl = $('#f');
    if (!formEl) return;

    roleLabel();
    mountPwRules('#f input[name=pw]');

    const refreshLock = mountLockTimer(() => 'reg:' + (($('#f input[name=email]')?.value || '').trim().toLowerCase() || '_default'));
    $('#f input[name=email]')?.addEventListener('input', refreshLock);

    formEl.onsubmit = e => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target));
        const username = (v.reg_handle || '').trim();
        const email = (v.email || '').trim();
        const phone = (v.phone || '').trim();
        const lockKey = 'reg:' + (email.toLowerCase() || '_default');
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

        if (!/^[a-zA-Z0-9._-]{3,30}$/.test(username)) {
            return alertCenter({
                t: 'Tên đăng nhập không hợp lệ',
                m: 'Tên đăng nhập dài 3–30 ký tự, chỉ gồm chữ cái không dấu, chữ số và ký tự (., _, -), không chứa khoảng trắng.',
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => $('#f input[name=reg_handle]')?.focus()
            });
        }

        const unameLow = username.toLowerCase();
        if (D.users.some(x => (x.username || '').trim().toLowerCase() === unameLow)) {
            return alertCenter({
                t: 'Tên đăng nhập đã tồn tại',
                m: `Tên đăng nhập "${username}" đã được sử dụng. Vui lòng chọn tên đăng nhập khác.`,
                ok: 'Đổi tên đăng nhập',
                danger: 1,
                onClose: () => $('#f input[name=reg_handle]')?.focus()
            });
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return alertCenter({
                t: 'Email không hợp lệ',
                m: 'Email không đúng định dạng. Vui lòng kiểm tra lại.',
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => $('#f input[name=email]')?.focus()
            });
        }

        const emailLow = email.toLowerCase();
        if (D.users.some(x => (x.email || '').trim().toLowerCase() === emailLow)) {
            return alertCenter({
                t: 'Tài khoản đã tồn tại',
                m: `Email ${email} đã có tài khoản trong hệ thống. Bạn có muốn chuyển sang trang Đăng nhập ngay không?`,
                ok: 'Chuyển sang đăng nhập',
                cancel: 'Dùng email khác',
                onOk: () => login(email),
                onClose: () => $('#f input[name=email]')?.focus()
            });
        }

        if (!/^0\d{9}$/.test(phone)) {
            return alertCenter({
                t: 'Số điện thoại không hợp lệ',
                m: 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.',
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => $('#f input[name=phone]')?.focus()
            });
        }

        if (D.users.some(x => (x.phone || '').trim() === phone)) {
            return alertCenter({
                t: 'Số điện thoại đã tồn tại',
                m: `Số điện thoại ${phone} đã được đăng ký cho một tài khoản khác. Bạn có muốn chuyển sang trang Đăng nhập ngay không?`,
                ok: 'Chuyển sang đăng nhập',
                cancel: 'Dùng số khác',
                onOk: () => login(phone),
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
            username,
            email,
            pw: hp(v.pw),
            phone,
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

        if (/@gmail\.com$/i.test(email)) {
            saveDeviceAccount('google', {
                name: fullName,
                email,
                uid: n.id,
                role: n.role
            });
        }

        save();
        toast('Đăng ký thành công, vui lòng đăng nhập');
        login(username);
    };
}

function mountLoginForm() {
    const formEl = $('#f');
    if (!formEl) return;

    const refreshLock = mountLockTimer(() => 'login:' + (($('#f input[name=email]')?.value || '').trim().toLowerCase() || '_default'));
    $('#f input[name=email]')?.addEventListener('input', refreshLock);

    formEl.onsubmit = e => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target));
        const identifier = (v.email || '').trim();
        const lockKey = 'login:' + (identifier.toLowerCase() || '_default');
        const remLock = getLockRemaining(lockKey);

        if (remLock > 0) {
            return alertCenter({
                t: 'Tạm khóa đăng nhập',
                m: `Bạn đã nhập sai mật khẩu quá ${MAX_ATTEMPTS} lần. Vui lòng thử lại sau ${fmtSec(remLock)} (${remLock} giây).`,
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        const matchedUser = findUserByLoginIdentifier(identifier);
        const focusPw = () => {
            const pw = $('#f input[name=pw]');
            if (pw) {
                pw.value = '';
                pw.focus();
            }
        };

        if (!matchedUser) {
            const st = recordFailure(lockKey);
            refreshLock();
            const pwCheck = validatePassword(v.pw);
            return alertCenter({
                t: 'Đăng nhập thất bại',
                m: st.locked
                    ? `Thông tin đăng nhập hoặc mật khẩu không chính xác. Vui lòng thử lại sau ${fmtSec(st.remSec)} (${st.remSec} giây).`
                    : !pwCheck.ok
                    ? `Thông tin đăng nhập hoặc mật khẩu không chính xác. Lưu ý: ${pwCheck.msg} (Còn ${st.remTry} lần thử).`
                    : `Thông tin đăng nhập hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại (còn ${st.remTry} lần thử trước khi chờ ${LOCK_SECONDS} giây).`,
                ok: 'Thử lại',
                danger: 1,
                onClose: focusPw
            });
        }

        if (matchedUser.pw != hp(v.pw)) {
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

        if (matchedUser.locked) {
            return alertCenter({
                t: 'Tài khoản bị khóa',
                m: 'Tài khoản của bạn đã bị tạm khóa. Vui lòng liên hệ quản trị viên.',
                ok: 'Đã hiểu',
                danger: 1
            });
        }

        clearFailure(lockKey);
        S.authPrefill = null;
        S.u = matchedUser;
        rememberLoggedUser(matchedUser.id);

        try {
            localStorage.setItem(K + 'u', matchedUser.id);
        } catch (e) {}

        S.tab = matchedUser.role == 'seeker'
            ? 'home'
            : matchedUser.role == 'employer'
            ? 'myjobs'
            : 'users';

        render();
        toast('Đăng nhập thành công');

        promptSavePassword({
            provider: 'normal',
            email: identifier,
            pw: v.pw,
            role: matchedUser.role == 'employer' ? 'Nhà tuyển dụng' : 'Ứng viên',
            name: matchedUser.name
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
   9. HỖ TRỢ LIÊN KẾT TÀI KHOẢN GOOGLE & FACEBOOK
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
            <p class="m" style="margin:0 0 12px">Liên kết tài khoản đang đăng nhập (<b>${esc(u.email)}</b>) với Google (Gmail) và Facebook đã lưu trên máy để đăng nhập nhanh.</p>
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
    const provider = p === 'facebook' ? 'facebook' : 'google';
    if (!S.u) return social(provider);
    openSocialChooser(provider, 'link');
}

function unlinkSocial(p) {
    if (!S.u) return;
    const provider = p === 'facebook' ? 'facebook' : 'google';
    const name = provider == 'google' ? 'Google (Gmail)' : 'Facebook';
    ask({
        t: `Hủy liên kết ${name}`,
        m: `Bạn có chắc chắn muốn hủy liên kết tài khoản ${name} khỏi tài khoản đang đăng nhập?`,
        ok: 'Hủy liên kết',
        danger: 1
    }, () => {
        const oldEmail = S.u.links?.[provider] || (S.u.via == provider ? S.u.email : '');
        if (S.u.links) delete S.u.links[provider];
        if (S.u.via == provider) delete S.u.via;
        clearDeviceAccountUid(provider, S.u.id, oldEmail);
        save();
        render();
        toast(`Đã hủy liên kết ${name}`);
    });
}
