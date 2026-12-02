const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));

const $ = s => document.querySelector(s);

const today = () => new Date().toLocaleDateString('vi-VN');

// Bộ SVG Icons đồng bộ thay thế Emoji
const IC = {
    pin: `<svg class="ic" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    clock: `<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    grid: `<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    award: `<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
    building: `<svg class="ic" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/><path d="M9 22v-4h6v4"/></svg>`,
    bell: `<svg class="ic" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    search: `<svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    trash: `<svg class="ic" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    check: `<svg class="ic" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
    warn: `<svg class="ic" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    logout: `<svg class="ic" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    user: `<svg class="ic" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    file: `<svg class="ic" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    send: `<svg class="ic" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    briefcase: `<svg class="ic" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    calendar: `<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    globe: `<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    gift: `<svg class="ic" viewBox="0 0 24 24"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
    dollar: `<svg class="ic" viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    upload: `<svg class="ic" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
    printer: `<svg class="ic" viewBox="0 0 24 24"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`
};

const toast = m => {
    const t = $('#T');
    t.textContent = m;
    t.hidden = 0;

    clearTimeout(t._tm);
    t._tm = setTimeout(() => t.hidden = 1, 2400);
};

const closeM = () => {
    $('#M').hidden = 1;
    closeA();
};

let _alertClose, _alertOk;

function alertCenter(o) {
    _alertClose = o.onClose || null;
    _alertOk = o.onOk || null;
    const isDanger = !!o.danger;
    const ic = isDanger ? IC.warn : IC.check;

    $('#A').innerHTML = `
        <div class="md alert-md" role="alertdialog" aria-modal="true">
            <div class="cf ${isDanger ? 'danger' : ''}">
                <div class="cf-ic">${ic}</div>
                <h3>${esc(o.t || 'Thông báo')}</h3>
                <p class="cf-m">${esc(o.m || '')}</p>
                ${o.html || ''}
                <div class="row">
                    ${o.cancel ? `<button type="button" class="b2" onclick="closeA()">${esc(o.cancel)}</button>` : ''}
                    <button type="button" class="${isDanger ? 'bd' : 'b'}" id="alertOkBtn" onclick="alertCenterOk()">${esc(o.ok || 'Đã hiểu')}</button>
                </div>
            </div>
        </div>
    `;
    $('#A').hidden = 0;
    $('#alertOkBtn')?.focus();
}

function alertCenterOk() {
    const okCb = _alertOk;
    _alertOk = null;
    if (okCb) {
        _alertClose = null;
        $('#A').hidden = 1;
        okCb();
    } else {
        closeA();
    }
}

function closeA() {
    const el = $('#A');
    if (!el || el.hidden) return;
    el.hidden = 1;
    _alertOk = null;
    const cb = _alertClose;
    _alertClose = null;
    if (cb) cb();
}

let _ask;

function ask(o, cb) {
    _ask = cb;
    const ic = o.danger ? IC.warn : IC.check;

    modal(`
        <div class="confirm-box cf ${o.danger ? 'danger' : ''}">
            <div class="cf-ic">${ic}</div>
            <h3>${o.t}</h3>
            <p class="cf-m">${o.m || ''}</p>

            <div class="row">
                <button type="button" class="b2" onclick="closeM()">Hủy</button>
                <button class="${o.danger ? 'bd' : 'b'}" onclick="askOk()">${o.ok || 'Xác nhận'}</button>
            </div>
        </div>
    `);
}

function askOk() {
    const f = _ask;
    _ask = null;
    closeM();
    if (f) f();
}

function go(t) {
    S.tab = t;
    if (t == 'stats') S.sv = '';
    S.mq = '';
    render();
}

function modal(h) {
    $('#M').innerHTML = '<div class="md">' + h + '</div>';
    $('#M').hidden = 0;
}

function form(title, fs, v, cb, ok) {
    modal(`
        <form id="f">
            <div class="md-hd">
                <h3>${title}</h3>
                <button type="button" class="md-x" onclick="closeM()" aria-label="Đóng">✕</button>
            </div>

            ${fs.map(f => {
                const freeSelect = f.o?.includes('Khác');
                const val = v[f.k] ?? (freeSelect ? f.o[0] : '');

                return `
                <label>
                    <span class="fl">${f.l}</span>

                    ${freeSelect
                        ? `<input
                            name="${f.k}"
                            list="mf-${f.k}"
                            value="${esc(val)}"
                            placeholder="Chọn hoặc nhập ${f.l.toLowerCase()}..."
                            onfocus="this.select()"
                            required
                        >
                        <datalist id="mf-${f.k}">
                            ${f.o.filter(o => o != 'Khác').map(o => `<option value="${esc(o)}">`).join('')}
                        </datalist>`

                        : f.o
                        ? `<select name="${f.k}">
                            ${f.o.map(o => `
                                <option ${o == val ? 'selected' : ''}>${o}</option>
                            `).join('')}
                        </select>`

                        : f.t == 'img' ? imgField(f, v) : f.t == 'ta'
                        ? `<textarea name="${f.k}">${esc(val)}</textarea>`

                        : `<input
                            name="${f.k}"
                            type="${f.t || 'text'}"
                            value="${esc(val)}"
                            ${f.r ? 'required' : ''}
                        >`
                    }
                </label>
            `;
            }).join('')}

            <div class="row md-ft">
                <button type="button" class="b2" onclick="closeM()">Hủy</button>
                <button type="submit" class="b">${ok || (/^Đăng|^Tiếp/.test(title) ? 'Xác nhận' : 'Lưu thay đổi')}</button>
            </div>
        </form>
    `);

    if (title.startsWith('Đăng ký') || title == 'Đăng nhập') {
        $('#f .md-ft').insertAdjacentHTML('beforebegin', socialHtml(title.startsWith('Đăng ký') ? 'Đăng ký' : 'Đăng nhập'));
    }

    $('#f').onsubmit = e => {
        e.preventDefault();
        cb(Object.fromEntries(new FormData(e.target)));
    };
}

const TABS = {
    seeker: [
        ['saved', 'Việc đã lưu'],
        ['apps', 'Hồ sơ ứng tuyển'],
        ['cvs', 'CV của tôi']
    ],

    employer: [
        ['company', 'Công ty'],
        ['myjobs', 'Tin tuyển dụng'],
        ['cands', 'Ứng viên']
    ],

    admin: [
        ['users', 'Người dùng'],
        ['emps', 'Nhà tuyển dụng'],
        ['jobs', 'Kiểm duyệt tin'],
        ['stats', 'Thống kê']
    ]
};

const ACC_MENU = {
    seeker: [
        ['profile', 'Cá nhân', 'user'],
        ['trash', 'Thùng rác', 'trash']
    ],
    employer: [
        ['company', 'Hồ sơ công ty', 'building'],
        ['trash', 'Thùng rác', 'trash']
    ],
    admin: [
        ['trash', 'Thùng rác', 'trash']
    ]
};

function toggleAccMenu(e) {
    e.stopPropagation();
    const m = $('#acc-menu');
    if (m) m.hidden = !m.hidden;
}

document.addEventListener('click', e => {
    const m = $('#acc-menu');
    if (m && !m.hidden && !e.target.closest('.navav-wrap')) {
        m.hidden = true;
    }
});

function render() {
    const u = S.u;
    const t = u ? TABS[u.role] : [];
    const am = u ? (ACC_MENU[u.role] || []) : [];
    const accActive = am.some(([k]) => k == S.tab);
    const unread = u ? D.notes.filter(n => n.uid == u.id && !n.read).length : 0;

    if (u?.role == 'admin' && S.tab == 'home') {
        S.tab = 'users';
    }

    $('#nav').innerHTML =
        `<div class="nav-links">` +
        (u?.role == 'admin'
            ? ''
            : `<button class="${S.tab == 'home' ? 'on' : ''}" onclick="go('home')">Việc làm</button>`
        )
        + t.map(([k, l]) => `
            <button class="${S.tab == k ? 'on' : ''}" onclick="go('${k}')">${l}</button>
        `).join('')
        + `</div>`
        + `<div class="nav-act">`
        + (u
            ? `<button class="icon-btn" onclick="bell()" title="Thông báo">
                    ${IC.bell}
                    ${unread ? `<span class="badge-dot">${unread}</span>` : ''}
               </button>
               <div class="navav-wrap">
                   <button type="button" class="navav ${accActive ? 'on' : ''}" onclick="toggleAccMenu(event)">
                        ${av(u, 30)}<b class="nn">${esc(u.name)}</b>
                        <svg class="ic navav-caret" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
                   </button>
                   <div class="acc-menu" id="acc-menu" hidden>
                        ${am.map(([k, l, ic]) => `
                            <button type="button" class="acc-item ${S.tab == k ? 'on' : ''}" onclick="go('${k}')">
                                ${IC[ic]} <span>${l}</span>
                            </button>
                        `).join('')}
                        <div class="acc-sep"></div>
                        <button type="button" class="acc-item acc-out" onclick="logout()">
                            ${IC.logout} <span>Đăng xuất</span>
                        </button>
                   </div>
               </div>`
            : `
                <button class="b2 btn-sm" onclick="login()">Đăng nhập</button>
                <button class="b btn-sm" onclick="reg()">Đăng ký</button>
            `
        )
        + `</div>`;

    $('#main').innerHTML = (V[S.tab] || V.home)();

    if (S.tab == 'home') list();
    if (S.tab == 'stats' && S.sv) statDraw();
    if (S.tab == 'login' || S.tab == 'register' || S.tab == 'social') authMount();

    window.scrollTo(0, 0);
}

const tbl = (h, r) => `
    <div class="tw">
        <table>
            <thead>
                <tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>
            </thead>
            <tbody>
                ${r.join('') || `
                    <tr>
                        <td colspan="${h.length}" class="empty-cell">
                            Chưa có dữ liệu hiển thị
                        </td>
                    </tr>
                `}
            </tbody>
        </table>
    </div>
`;

const tg = s => `
    <span class="tag ${
        s == 'Đã duyệt' || s == 'Đã tiếp nhận' || s == 'Hẹn phỏng vấn'
            ? 'ok'
            : s == 'Từ chối' || s == 'Ẩn' || s == 'Đã đóng'
            ? 'no'
            : ''
    }">${s}</span>
`;

const sbox = () => `
    <div class="sq-wrap">
        ${IC.search}
        <input id="mq" class="sq" placeholder="Tìm theo tên, công ty, email..." value="${esc(S.mq)}" oninput="mq(this.value)">
    </div>
`;

const hit = (...a) => a.join(' ').toLowerCase().includes((S.mq || '').toLowerCase());
const mq = v => {
    S.mq = v;
    render();
    const e = $('#mq');
    e.focus();
    e.setSelectionRange(1e4, 1e4);
};

const av = (u, s = 36) => {
    const i = u.avatar || u.company?.logo;

    if (!i && s <= 28) return '';

    return i
        ? `<img class="av" style="width:${s}px;height:${s}px" src="${esc(i)}">`
        : `<span class="av" style="width:${s}px;height:${s}px;font-size:${Math.round(s / 2.3)}px">${esc((u.name || '?')[0].toUpperCase())}</span>`;
};

const imgField = (f, v) => `
    <div class="imgf">
        <input type="file" accept="image/*" onchange="pickImg(this, ${f.w || 400})">
        <input type="hidden" name="${f.k}" value="${esc(v[f.k])}">
        <img class="pv" src="${esc(v[f.k])}" ${v[f.k] ? '' : 'hidden'}>
        <button type="button" class="b2 btn-sm" onclick="clrImg(this)">Xóa ảnh</button>
    </div>
`;

function pickImg(inp, w) {
    const file = inp.files[0];

    if (!file) return;
    if (!file.type.startsWith('image/')) return toast('Vui lòng chọn tệp hình ảnh');

    const r = new FileReader();

    r.onload = () => {
        const im = new Image();

        im.onload = () => {
            const k = Math.min(1, w / Math.max(im.width, im.height));
            const c = document.createElement('canvas');

            c.width = im.width * k;
            c.height = im.height * k;
            c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);

            const d = c.toDataURL('image/jpeg', 0.82);
            const p = inp.parentNode;

            p.querySelector('input[type=hidden]').value = d;
            p.querySelector('.pv').src = d;
            p.querySelector('.pv').hidden = 0;
        };

        im.src = r.result;
    };

    r.readAsDataURL(file);
}

function clrImg(b) {
    const p = b.parentNode;

    p.querySelector('input[type=hidden]').value = '';
    p.querySelector('input[type=file]').value = '';
    p.querySelector('.pv').hidden = 1;
}