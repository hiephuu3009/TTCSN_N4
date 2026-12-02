// Quản lý danh sách người dùng
const userTbl = r => tbl(
    ['Họ tên / Doanh nghiệp', 'Email', 'Trạng thái', 'Thao tác'],

    D.users
        .filter(u => u.role == r && hit(u.name, u.email, u.company?.name))
        .map(u => `
            <tr>
                <td>
                    <div class="row" style="gap:8px">
                        ${av(u, 28)}
                        <b>${esc(u.name)}</b>
                        ${u.ok ? '<span class="v-tick" title="Đã xác thực">✓</span>' : ''}
                    </div>
                </td>
                <td>${esc(u.email)}</td>

                <td>
                    ${u.locked
                        ? '<span class="tag no">Đã khóa</span>'
                        : '<span class="tag ok">Hoạt động</span>'
                    }
                </td>

                <td class="row">
                    <button class="b2 btn-sm" onclick="lock(${u.id})">
                        ${u.locked ? 'Mở khóa' : 'Khóa'}
                    </button>

                    ${u.role == 'employer' ? `<button class="b2 btn-sm" onclick="verify(${u.id})">${u.ok ? 'Bỏ xác thực' : 'Xác thực'}</button>` : ''}
                    <button class="bd btn-sm" onclick="userDel(${u.id})">
                        Xóa
                    </button>
                </td>
            </tr>
        `)
);

const lock = id => {
    const u = U(id);
    u.locked = u.locked ? 0 : 1;
    save();
    render();
};

const userDel = id => ask({
    t: 'Xóa tài khoản',
    m: `Tài khoản <b>${esc(U(id).name)}</b> cùng toàn bộ dữ liệu liên quan sẽ được chuyển vào <b>Thùng rác</b>.`,
    ok: 'Xóa tài khoản', danger: 1
}, () => {
    const u = U(id);
    const jobs = D.jobs.filter(j => j.eid == id);
    const jids = jobs.map(j => j.id);

    const data = {
        user: u,
        jobs,
        cvs: D.cvs.filter(c => c.uid == id),
        apps: D.apps.filter(a => a.uid == id || jids.includes(a.jid)),
        saved: D.saved.filter(s => s.uid == id || jids.includes(s.jid))
    };

    trashAdd('user', u.name + ' (' + u.email + ')', data);

    D.users = D.users.filter(x => x.id != id);
    D.jobs = D.jobs.filter(j => j.eid != id);
    D.cvs = D.cvs.filter(c => c.uid != id);
    D.apps = D.apps.filter(a => !data.apps.includes(a));
    D.saved = D.saved.filter(s => !data.saved.includes(s));

    save();
    render();
    toast('Đã chuyển tài khoản vào thùng rác');
});

const setJob = (id, s) => {
    const j = J(id);

    const A = {
        'Đã duyệt': j.status == 'Ẩn'
            ? ['hiển thị lại', 'Đã hiển thị lại tin tuyển dụng']
            : ['duyệt', 'Đã duyệt tin tuyển dụng'],
        'Từ chối': ['từ chối', 'Đã từ chối tin tuyển dụng'],
        'Ẩn': ['ẩn', 'Đã ẩn tin tuyển dụng'],
        'Đã đóng': ['đóng', 'Đã đóng tin tuyển dụng']
    }[s] || ['cập nhật', 'Cập nhật thành công'];

    const bad = s == 'Từ chối' || s == 'Ẩn' || s == 'Đã đóng';

    ask({
        t: 'Xác nhận ' + A[0] + ' tin',
        m: 'Bạn có chắc muốn ' + A[0] + ' tin <b>' + esc(j.title) + '</b>?',
        ok: A[0][0].toUpperCase() + A[0].slice(1),
        danger: bad
    }, () => {
        j.status = s;
        notify(j.eid, 'Tin "' + j.title + '": ' + s);

        save();
        render();
        toast(A[1]);
    });
};

const IV_MODE = ['Trực tiếp', 'Trực tuyến (Online)'];

const todayIso = () => {
    const n = new Date();
    const pad = x => String(x).padStart(2, '0');
    return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`;
};

const fmtIso = d => {
    if (!d) return '';
    const p = String(d).split('-');
    return p.length == 3 ? `${p[2]}/${p[1]}/${p[0]}` : d;
};

const ivHtml = iv => {
    if (!iv || !iv.date) return '<span class="m">—</span>';
    const isOnline = (iv.mode || '').includes('Online');
    const place = iv.place || '';
    const isUrl = /^https?:\/\//i.test(place);
    return `
        <div class="iv-card">
            <div class="iv-card-hd">
                <span class="iv-time">${IC.calendar} <b>${esc(iv.time || '')}${iv.time ? ' · ' : ''}${esc(fmtIso(iv.date))}</b></span>
                <span class="iv-mode ${isOnline ? 'online' : ''}">${isOnline ? 'Online' : 'Trực tiếp'}</span>
            </div>
            ${place ? `<div class="iv-place">${IC.pin} ${isUrl ? `<a href="${esc(place)}" target="_blank" rel="noopener">${esc(place)}</a>` : esc(place)}</div>` : ''}
            ${iv.note ? `<div class="iv-note">${esc(iv.note)}</div>` : ''}
        </div>
    `;
};

function interviewForm(id) {
    const a = D.apps.find(x => x.id == id);
    if (!a) return;

    const job = J(a.jid);
    const cand = U(a.uid);
    const cur = a.interview || {};
    const defMode = cur.mode || IV_MODE[0];
    const defPlace = cur.place ?? S.u?.company?.addr ?? '';

    modal(`
        <form id="iv-form" class="iv-md">
            <div class="iv-md-hd">
                <div class="iv-md-title">
                    <div class="iv-md-ic">${IC.calendar}</div>
                    <div>
                        <h3>${cur.date ? 'Cập nhật lịch phỏng vấn' : 'Đặt lịch hẹn phỏng vấn'}</h3>
                        <p class="m" style="margin:2px 0 0">Chọn thời gian và hình thức để gửi thông báo đến ứng viên.</p>
                    </div>
                </div>
                <button type="button" class="md-x" onclick="closeM()" aria-label="Đóng">✕</button>
            </div>

            <div class="iv-md-body">
                <div class="iv-cand-box">
                    ${av(cand, 40)}
                    <div class="iv-cand-tx">
                        <b>${esc(cand.name)}</b>
                        <span>Ứng tuyển: ${esc(job.title)}</span>
                    </div>
                </div>

                <div class="iv-grid-2">
                    <label>
                        <span class="fl">Ngày phỏng vấn</span>
                        <input name="date" type="date" value="${esc(cur.date || todayIso())}" min="${todayIso()}" required>
                    </label>
                    <label>
                        <span class="fl">Giờ phỏng vấn</span>
                        <input name="time" type="time" value="${esc(cur.time || '09:00')}" required>
                    </label>
                </div>

                <div class="iv-field">
                    <span class="fl">Hình thức phỏng vấn</span>
                    <div class="iv-mode-grid">
                        ${IV_MODE.map(m => `
                            <label class="iv-mode-opt ${m == defMode ? 'on' : ''}">
                                <input type="radio" name="mode" value="${esc(m)}" ${m == defMode ? 'checked' : ''}>
                                <span class="iv-mode-dot"></span>
                                <span>${esc(m)}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>

                <label>
                    <span class="fl" id="iv-place-lbl">${defMode.includes('Online') ? 'Link phòng họp trực tuyến' : 'Địa điểm phỏng vấn'}</span>
                    <input
                        name="place"
                        id="iv-place-inp"
                        type="text"
                        value="${esc(defPlace)}"
                        placeholder="${defMode.includes('Online') ? 'Dán link Google Meet, Zoom, Microsoft Teams...' : 'Nhập địa chỉ văn phòng, tầng, phòng họp...'}"
                    >
                </label>

                <label style="margin-bottom:0">
                    <span class="fl">Ghi chú cho ứng viên</span>
                    <textarea name="note" rows="3" placeholder="VD: Vui lòng mang theo CV bản cứng và có mặt trước 10 phút...">${esc(cur.note || '')}</textarea>
                </label>
            </div>

            <div class="row iv-md-ft">
                <button type="button" class="b2" onclick="closeM()">Hủy</button>
                <button type="submit" class="b iv-sub-btn">${IC.calendar} ${cur.date ? 'Cập nhật lịch hẹn' : 'Xác nhận hẹn phỏng vấn'}</button>
            </div>
        </form>
    `);

    const f = $('#iv-form');
    f.querySelectorAll('input[name=mode]').forEach(r => {
        r.onchange = () => {
            f.querySelectorAll('.iv-mode-opt').forEach(el => el.classList.toggle('on', el.querySelector('input').checked));
            const online = r.value.includes('Online');
            $('#iv-place-lbl').textContent = online ? 'Link phòng họp trực tuyến' : 'Địa điểm phỏng vấn';
            $('#iv-place-inp').placeholder = online
                ? 'Dán link Google Meet, Zoom, Microsoft Teams...'
                : 'Nhập địa chỉ văn phòng, tầng, phòng họp...';
        };
    });

    f.onsubmit = e => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target));
        a.status = 'Hẹn phỏng vấn';
        a.interview = {
            date: v.date,
            time: v.time,
            mode: v.mode,
            place: (v.place || '').trim(),
            note: (v.note || '').trim()
        };

        const when = `${v.time} ngày ${fmtIso(v.date)}`;
        const where = a.interview.place ? ` (${v.mode} – ${a.interview.place})` : ` (${v.mode})`;
        notify(a.uid, `Hẹn phỏng vấn "${job.title}" lúc ${when}${where}`);

        save();
        closeM();
        toast('Đã lưu lịch hẹn phỏng vấn');
        render();
    };
}

const setApp = (id, s) => {
    const a = D.apps.find(a => a.id == id);
    if (!a) return;

    if (s == 'Hẹn phỏng vấn') {
        render();
        return interviewForm(id);
    }

    a.status = s;
    delete a.interview;
    notify(a.uid, 'Hồ sơ "' + J(a.jid).title + '": ' + s);

    save();
    toast('Đã cập nhật trạng thái hồ sơ');
    render();
};

const appDel = id => ask({
    t: 'Xóa hồ sơ ứng tuyển',
    m: 'Hồ sơ này sẽ được chuyển vào <b>Thùng rác</b>.',
    ok: 'Xóa hồ sơ', danger: 1
}, () => {
    const a = D.apps.find(x => x.id == id);

    trashAdd('app', U(a.uid).name + ' – ' + J(a.jid).title, { app: a });
    D.apps = D.apps.filter(x => x.id != id);

    save();
    render();
    toast('Đã chuyển hồ sơ vào thùng rác');
});

function editProfile() {
    form('Cập nhật thông tin cá nhân', [
        { k: 'avatar', l: 'Ảnh đại diện', t: 'img', w: 240 },
        { k: 'name', l: 'Họ và tên', r: 1 },
        { k: 'phone', l: 'Số điện thoại' },
        { k: 'dob', l: 'Ngày sinh', t: 'date' },
        { k: 'addr', l: 'Địa chỉ' }
    ], S.u, v => {
        Object.assign(S.u, v);
        save();
        closeM();
        render();
    });
}

function editCompany() {
    form('Cập nhật thông tin doanh nghiệp', [
        { k: 'logo', l: 'Logo công ty', t: 'img', w: 240 },
        { k: 'name', l: 'Tên doanh nghiệp', r: 1 },
        { k: 'addr', l: 'Địa chỉ trụ sở' },
        { k: 'site', l: 'Website' },
        { k: 'desc', l: 'Giới thiệu doanh nghiệp', t: 'ta' }
    ], S.u.company, v => {
        Object.assign(S.u.company, v);
        D.jobs
            .filter(j => j.eid == S.u.id)
            .forEach(j => j.company = v.name);
        save();
        closeM();
        render();
    });
}

function jobForm(id) {
    const j = id ? J(id) : {};

    form(id ? 'Chỉnh sửa tin tuyển dụng' : 'Đăng tin tuyển dụng mới', [
        { k: 'title', l: 'Chức danh tuyển dụng', r: 1 },
        { k: 'loc', l: 'Địa điểm làm việc', o: LOC },
        { k: 'type', l: 'Hình thức làm việc', o: TYPE },
        { k: 'salary', l: 'Mức lương (triệu/tháng)', t: 'number', r: 1 },
        { k: 'ind', l: 'Ngành nghề', o: IND },
        { k: 'exp', l: 'Kinh nghiệm yêu cầu', o: EXP },
        { k: 'dl', l: 'Hạn nộp hồ sơ', t: 'date', r: 1 },
        { k: 'desc', l: 'Mô tả công việc', t: 'ta' },
        { k: 'req', l: 'Yêu cầu ứng viên', t: 'ta' },
        { k: 'ben', l: 'Quyền lợi được hưởng', t: 'ta' }
    ], j, v => {
        v.salary = +v.salary;

        if (id) {
            Object.assign(j, v, { status: 'Chờ duyệt' });
        } else {
            D.jobs.push({
                id: nid(),
                eid: S.u.id,
                company: S.u.company.name,
                status: 'Chờ duyệt',
                date: today(),
                ...v
            });
        }

        save();
        closeM();
        toast('Đã lưu tin tuyển dụng, đang chờ duyệt');
        render();
    });
}

const jobDel = id => ask({
    t: 'Xóa tin tuyển dụng',
    m: `Tin <b>${esc(J(id).title)}</b> cùng các hồ sơ liên quan sẽ được chuyển vào <b>Thùng rác</b>.`,
    ok: 'Xóa tin', danger: 1
}, () => {
    const j = J(id);

    const data = {
        job: j,
        apps: D.apps.filter(a => a.jid == id),
        saved: D.saved.filter(s => s.jid == id)
    };

    trashAdd('job', j.title + ' – ' + j.company, data);

    D.jobs = D.jobs.filter(x => x.id != id);
    D.apps = D.apps.filter(a => a.jid != id);
    D.saved = D.saved.filter(s => s.jid != id);

    save();
    render();
    toast('Đã chuyển tin vào thùng rác');
});

function cvForm(id) {
    const c = id
        ? D.cvs.find(x => x.id == id)
        : {
            name: S.u.name,
            email: S.u.email,
            phone: S.u.phone,
            addr: S.u.addr,
            dob: S.u.dob,
            photo: S.u.avatar
        };

    form(id ? 'Chỉnh sửa CV' : 'Tạo CV mới', [
        { k: 'title', l: 'Tên gợi nhớ CV', r: 1 },
        { k: 'tpl', l: 'Giao diện mẫu CV', o: TPL },
        { k: 'photo', l: 'Ảnh chân dung', t: 'img', w: 320 },
        { k: 'name', l: 'Họ và tên', r: 1 },
        { k: 'pos', l: 'Vị trí ứng tuyển (VD: Lập trình viên Java)' },
        { k: 'email', l: 'Email liên hệ' },
        { k: 'phone', l: 'Số điện thoại' },
        { k: 'addr', l: 'Địa chỉ' },
        { k: 'dob', l: 'Ngày sinh', t: 'date' },
        { k: 'goal', l: 'Mục tiêu nghề nghiệp', t: 'ta' },
        { k: 'edu', l: 'Học vấn', t: 'ta' },
        { k: 'eduimg', l: 'Ảnh bằng cấp / chứng chỉ 1', t: 'img', w: 800 },
        { k: 'eduimg2', l: 'Ảnh bằng cấp / chứng chỉ 2', t: 'img', w: 800 },
        { k: 'exp', l: 'Kinh nghiệm làm việc', t: 'ta' },
        { k: 'expimg', l: 'Ảnh dự án / giải thưởng', t: 'img', w: 800 },
        { k: 'skill', l: 'Kỹ năng (mỗi dòng 1 kỹ năng; thêm |80 để hiển thị thanh mức độ)', t: 'ta' },
        { k: 'skillimg', l: 'Ảnh chứng chỉ kỹ năng', t: 'img', w: 800 }
    ], c, v => {
        if (id) {
            Object.assign(c, v, { date: today() });
        } else {
            D.cvs.push({
                id: nid(),
                uid: S.u.id,
                date: today(),
                ...v
            });
        }

        save();
        closeM();
        render();
    }, id ? 'Lưu thay đổi' : 'Tạo CV');
}

const cvDel = id => ask({
    t: 'Xóa CV',
    m: 'CV này và các hồ sơ ứng tuyển sử dụng CV này sẽ được chuyển vào <b>Thùng rác</b>.',
    ok: 'Xóa CV', danger: 1
}, () => {
    const c = D.cvs.find(x => x.id == id);

    trashAdd('cv', c.title, { cv: c, apps: D.apps.filter(a => a.cid == id) });

    D.cvs = D.cvs.filter(x => x.id != id);
    D.apps = D.apps.filter(a => a.cid != id);

    save();
    render();
    toast('Đã chuyển CV vào thùng rác');
});

const CUSTOM_TPL = 'Tải mẫu CV';

function cvView(id) {
    const c = D.cvs.find(x => x.id == id);

    if (!c) return toast('CV không còn tồn tại');

    const own = S.u?.id == c.uid;
    const isCustom = c.tpl == CUSTOM_TPL;
    const t = Math.max(0, TPL.indexOf(c.tpl));

    const imgs = (...arr) => {
        const list = arr.filter(Boolean);
        if (!list.length) return '';
        return `<div class="cv-imgs ${list.length > 1 ? 'multi' : 'single'}">${list.map(i => `<img class="ci" src="${esc(i)}" alt="">`).join('')}</div>`;
    };

    const sec = (h, b, extra = '') => (b || extra) ? `
        <div class="cs">
            <h4>${h}</h4>
            ${b ? `<pre>${esc(b)}</pre>` : ''}
            ${extra}
        </div>` : '';

    const skills = String(c.skill || '').split('\n').map(x => x.trim()).filter(Boolean).map(x => {
        const [n, l] = x.split('|');
        return { n: n.trim(), l: Math.min(100, parseInt(l) || 0) };
    });

    const sk = bars => skills.map(s => `
        <div class="sk"><span>${esc(s.n)}</span>${bars && s.l ? `<i class="sb"><b style="width:${s.l}%"></b></i>` : ''}</div>
    `).join('');

    const skSec = bars => (skills.length || c.skillimg)
        ? `<div class="cs"><h4>Kỹ năng</h4>${sk(bars)}${imgs(c.skillimg)}</div>` : '';

    const photo = c.photo
        ? `<img class="cp" src="${esc(c.photo)}" alt="">`
        : `<div class="cp ph">${esc((c.name || '?')[0].toUpperCase())}</div>`;

    const info = [['Email', c.email], ['SĐT', c.phone], ['Địa chỉ', c.addr], ['Ngày sinh', c.dob]]
        .filter(x => x[1])
        .map(([i, v]) => `<div class="cv-ct"><span><b>${i}:</b></span><span>${esc(v)}</span></div>`)
        .join('');

    const ct = `<div class="cs"><h4>Thông tin liên hệ</h4>${info}</div>`;
    const pos = c.pos ? `<div class="cv-pos">${esc(c.pos)}</div>` : '';

    const R = [
        () => `
            <div class="ch">
                ${photo}
                <div>
                    <h3>${esc(c.name)}</h3>
                    ${pos}
                    <p class="m">${[c.email, c.phone].filter(Boolean).map(esc).join(' · ')}</p>
                </div>
            </div>

            <div class="cb">
                ${sec('Mục tiêu nghề nghiệp', c.goal)}
                ${sec('Học vấn', c.edu, imgs(c.eduimg, c.eduimg2))}
                ${sec('Kinh nghiệm làm việc', c.exp, imgs(c.expimg))}
                ${skSec(0)}
            </div>`,

        () => `
            <div class="cv-m">
                <h1>${esc(c.name)}</h1>
                ${pos}
                <div class="cv-wave"></div>
                ${sec('Giới thiệu', c.goal)}
                ${sec('Kinh nghiệm làm việc', c.exp, imgs(c.expimg))}
                ${sec('Học vấn', c.edu, imgs(c.eduimg, c.eduimg2))}
            </div>

            <aside class="cv-s">
                <div class="cv-top">${photo}</div>
                <div class="cv-sb">
                    ${ct}
                    ${skSec(1)}
                </div>
            </aside>`,

        () => `
            <div class="cv-in">
                <div class="cv-hd">
                    <h1>${esc(c.name)}</h1>
                    ${pos}
                </div>

                <div class="cv-g">
                    <div>
                        ${photo}
                        ${ct}
                        ${sec('Học vấn', c.edu, imgs(c.eduimg, c.eduimg2))}
                        ${skSec(0)}
                    </div>

                    <div>
                        ${sec('Giới thiệu', c.goal)}
                        ${sec('Kinh nghiệm làm việc', c.exp, imgs(c.expimg))}
                    </div>
                </div>
            </div>`,

        () => `
            <aside class="cv-s">
                ${photo}
                ${ct}
                ${skSec(1)}
            </aside>

            <div class="cv-m">
                <div class="cv-m-hd">
                    <h1>${esc(c.name)}</h1>
                    ${pos}
                </div>
                ${sec('Giới thiệu', c.goal)}
                ${sec('Kinh nghiệm làm việc', c.exp, imgs(c.expimg))}
                ${sec('Học vấn', c.edu, imgs(c.eduimg, c.eduimg2))}
            </div>`
    ];

    const customBody = () => {
        const f = c.customFile;
        if (!f) {
            return `
                <div class="cv-up-empty">
                    <div class="cv-up-ic">${IC.upload}</div>
                    <h4>Tải lên mẫu CV của bạn</h4>
                    <p>Hỗ trợ tệp hình ảnh (PNG, JPG, WebP) hoặc tài liệu PDF để hiển thị trực tiếp làm mẫu CV.</p>
                    ${own ? `<button type="button" class="b" onclick="$('#cv-tpl-up').click()">${IC.upload} Chọn tệp mẫu CV</button>` : ''}
                </div>
            `;
        }
        if (f.type == 'pdf') {
            return `
                <div class="cv-custom-wrap">
                    <iframe class="cv-pdf" src="${esc(f.data)}" title="${esc(f.name)}"></iframe>
                </div>
            `;
        }
        return `
            <div class="cv-custom-wrap">
                <img class="cv-custom-img" src="${esc(f.data)}" alt="${esc(f.name)}">
            </div>
        `;
    };

    modal(`
        <div class="cvm">
            <div class="cvm-hd">
                <div class="cvm-title">
                    <h3>Xem trước CV</h3>
                    <span class="cvm-sub">${esc(c.title || c.name)}</span>
                </div>
                <button type="button" class="md-x" onclick="closeM()" aria-label="Đóng">✕</button>
            </div>

            ${own ? `
                <div class="cvm-bar">
                    <div class="cvm-sel-wrap">
                        <span class="cvm-lbl">Mẫu thiết kế</span>
                        <select class="cvm-sel" onchange="setTpl(${id}, this.value)">
                            ${TPL.map(x => `<option value="${esc(x)}" ${!isCustom && x == TPL[t] ? 'selected' : ''}>${x}</option>`).join('')}
                            <option value="${CUSTOM_TPL}" ${isCustom ? 'selected' : ''}>${CUSTOM_TPL}</option>
                        </select>
                    </div>
                    <input type="file" id="cv-tpl-up" accept="image/*,application/pdf" hidden onchange="uploadCvTpl(${id}, this)">
                    ${isCustom ? `
                        <div class="cvm-up-act">
                            ${c.customFile ? `<span class="cvm-fname" title="${esc(c.customFile.name)}">${IC.file} ${esc(c.customFile.name)}</span>` : ''}
                            <button type="button" class="b2 btn-sm" onclick="$('#cv-tpl-up').click()">${IC.upload} ${c.customFile ? 'Đổi tệp' : 'Tải tệp lên'}</button>
                            ${c.customFile ? `<button type="button" class="bd btn-sm" onclick="clearCvTpl(${id})">Xóa mẫu</button>` : ''}
                        </div>
                    ` : ''}
                </div>
            ` : ''}

            <div class="cvm-stage">
                <div class="cv ${isCustom ? 't-custom' : 't' + t}">${isCustom ? customBody() : R[t]()}</div>
            </div>

            <div class="row cvm-ft">
                <button type="button" class="b2" onclick="closeM()">Đóng</button>
                <button type="button" class="b" onclick="window.print()">${IC.printer} In / Xuất PDF</button>
            </div>
        </div>
    `);
}

const setTpl = (id, t) => {
    const c = D.cvs.find(x => x.id == id);
    if (!c) return;
    c.tpl = t;
    save();
    cvView(id);
    if (S.tab == 'cvs') render();
    if (t == CUSTOM_TPL && !c.customFile) {
        $('#cv-tpl-up')?.click();
    }
};

function uploadCvTpl(id, inp) {
    const file = inp.files[0];
    if (!file) return;

    const c = D.cvs.find(x => x.id == id);
    if (!c) return;

    const isImg = file.type.startsWith('image/');
    const isPdf = file.type == 'application/pdf' || /\.pdf$/i.test(file.name);

    if (!isImg && !isPdf) {
        inp.value = '';
        return toast('Vui lòng chọn tệp hình ảnh (PNG, JPG) hoặc PDF');
    }

    if (isPdf) {
        if (file.size > 2.5 * 1024 * 1024) {
            inp.value = '';
            return toast('Tệp PDF tối đa 2.5MB');
        }
        const r = new FileReader();
        r.onload = () => {
            c.customFile = { type: 'pdf', name: file.name, data: r.result };
            c.tpl = CUSTOM_TPL;
            save();
            cvView(id);
            if (S.tab == 'cvs') render();
            toast('Đã tải lên mẫu CV');
        };
        r.readAsDataURL(file);
        return;
    }

    const r = new FileReader();
    r.onload = () => {
        const im = new Image();
        im.onload = () => {
            const k = Math.min(1, 1200 / Math.max(im.width, im.height));
            const cv = document.createElement('canvas');
            cv.width = Math.round(im.width * k);
            cv.height = Math.round(im.height * k);
            cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
            c.customFile = { type: 'image', name: file.name, data: cv.toDataURL('image/jpeg', 0.85) };
            c.tpl = CUSTOM_TPL;
            save();
            cvView(id);
            if (S.tab == 'cvs') render();
            toast('Đã tải lên mẫu CV');
        };
        im.src = r.result;
    };
    r.readAsDataURL(file);
}

function clearCvTpl(id) {
    const c = D.cvs.find(x => x.id == id);
    if (!c) return;
    delete c.customFile;
    save();
    cvView(id);
    toast('Đã xóa tệp mẫu CV');
}

const cvFlag = (id, k) => {
    const c = D.cvs.find(x => x.id == id);
    if (k == 'def') D.cvs.filter(x => x.uid == c.uid).forEach(x => x.def = 0);
    c[k] = k == 'def' ? 1 : (c[k] ? 0 : 1);
    save(); render();
};

const withdraw = id => ask({
    t: 'Rút hồ sơ ứng tuyển',
    m: 'Hồ sơ sẽ được chuyển vào <b>Thùng rác</b>, bạn có thể khôi phục sau.',
    ok: 'Rút hồ sơ', danger: 1
}, () => {
    const a = D.apps.find(x => x.id == id);

    trashAdd('app', J(a.jid).title + ' – ' + J(a.jid).company, { app: a });
    D.apps = D.apps.filter(x => x.id != id);

    save();
    render();
    toast('Đã rút hồ sơ');
});

function changePw() {
    form('Đổi mật khẩu', [
        { k: 'o', l: 'Mật khẩu hiện tại', t: 'password', r: 1 },
        { k: 'n', l: 'Mật khẩu mới (tối thiểu 8 ký tự, chữ hoa, chữ thường, số, ký tự đặc biệt)', t: 'password', r: 1 }
    ], {}, v => {
        if (S.u.pw != hp(v.o)) {
            return alertCenter({
                t: 'Sai mật khẩu hiện tại',
                m: 'Mật khẩu hiện tại không chính xác. Vui lòng nhập lại.',
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => {
                    const inp = $('#f input[name=o]');
                    if (inp) { inp.value = ''; inp.focus(); }
                }
            });
        }
        const pwCheck = validatePassword(v.n);
        if (!pwCheck.ok) {
            return alertCenter({
                t: 'Mật khẩu mới chưa đạt yêu cầu',
                m: pwCheck.msg,
                ok: 'Nhập lại',
                danger: 1,
                onClose: () => {
                    const inp = $('#f input[name=n]');
                    if (inp) { inp.value = ''; inp.focus(); }
                }
            });
        }
        S.u.pw = hp(v.n);
        save();
        closeM();
        toast('Đổi mật khẩu thành công');
    });

    mountPwRules('#f input[name=n]');
}

const verify = id => { U(id).ok = U(id).ok ? 0 : 1; save(); render(); };

function bell() {
    const n = D.notes.filter(x => x.uid == S.u.id).reverse();
    modal(`
        <div class="md-hd">
            <h3 style="margin:0">Thông báo</h3>
            <button type="button" class="md-x" onclick="closeM()" aria-label="Đóng">✕</button>
        </div>
        <div class="note-list">
            ${n.map(x => `<div class="note-item ${x.read ? '' : 'unread'}"><p style="margin:0">${esc(x.m)}</p><span class="m">${x.date}</span></div>`).join('') || '<p class="m">Chưa có thông báo nào.</p>'}
        </div>
        <div class="row md-ft"><button class="b2" onclick="closeM()">Đóng</button></div>
    `);
    n.forEach(x => x.read = 1);
    save(); render();
}

function exportCsv() {
    const rows = [['Chỉ số', 'Giá trị'],
        ['Tổng tài khoản', D.users.length],
        ['Ứng viên tìm việc', D.users.filter(u => u.role == 'seeker').length],
        ['Nhà tuyển dụng', D.users.filter(u => u.role == 'employer').length],
        ['Tổng tin tuyển dụng', D.jobs.length],
        ['Tin đang hoạt động', vis().filter(j => !expired(j)).length],
        ['Tin chờ duyệt', D.jobs.filter(j => j.status == 'Chờ duyệt').length],
        ['Tin đã đóng', D.jobs.filter(j => j.status == 'Đã đóng').length],
        ['Tổng hồ sơ ứng tuyển', D.apps.length],
        ['Hẹn phỏng vấn', D.apps.filter(a => a.status == 'Hẹn phỏng vấn').length]];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.join('\n')], { type: 'text/csv' }));
    a.download = 'bao-cao.csv';
    a.click();
}

// ===== Thống kê hệ thống =====
const SV = {
    seekers:    ['user',      'Ứng viên tìm việc',  () => D.users.filter(u => u.role == 'seeker').length,           'Người dùng',      'u'],
    employers:  ['building',  'Nhà tuyển dụng',     () => D.users.filter(u => u.role == 'employer').length,         'Người dùng',      'u'],
    jobs:       ['file',      'Tin tuyển dụng',     () => D.jobs.length,                                            'Tin tuyển dụng',  'j'],
    active:     ['briefcase', 'Tin đang hoạt động', () => vis().filter(j => !expired(j)).length,                    'Tin tuyển dụng',  'j'],
    apps:       ['send',      'Hồ sơ ứng tuyển',    () => D.apps.length,                                            'Hồ sơ ứng tuyển', 'a'],
    interviews: ['calendar',  'Hẹn phỏng vấn',      () => D.apps.filter(a => a.status == 'Hẹn phỏng vấn').length,   'Hồ sơ ứng tuyển', 'i']
};

const SV_GROUPS = [
    ['Người dùng',      ['seekers', 'employers']],
    ['Tin tuyển dụng',  ['jobs', 'active']],
    ['Hồ sơ & Phỏng vấn', ['apps', 'interviews']]
];

const SV_RANGE = ['Tháng này', 'Quý này', 'Năm nay', 'Năm ngoái', 'Tất cả'];
const SV_TYPE = ['Tất cả', 'Người dùng', 'Tin tuyển dụng', 'Hồ sơ ứng tuyển'];

const SV_COLOR = {
    'Đã nộp': '#d97706', 'Đã tiếp nhận': '#059669', 'Hẹn phỏng vấn': '#7c3aed', 'Từ chối': '#dc2626',
    'Đã duyệt': '#059669', 'Chờ duyệt': '#d97706', 'Ẩn': '#94a3b8', 'Đã đóng': '#64748b',
    'Người tìm việc': '#2563eb', 'Nhà tuyển dụng': '#0f766e'
};

function statOpen(k) {
    S.sv = k;
    S.st = SV[k][3];
    S.sr = 'Năm nay';
    render();
}

function statExit() {
    S.sv = '';
    render();
}

function statDetailView() {
    const opt = (l, v) => l.map(x => `<option ${x == v ? 'selected' : ''}>${x}</option>`).join('');

    return `
        <div class="sec-head">
            <div>
                <h2>Chi tiết thống kê</h2>
                <p class="m" style="margin:2px 0 0">Phân tích theo chỉ số: <b>${SV[S.sv][1]}</b></p>
            </div>
            <button type="button" class="sv-back" onclick="statExit()">
                <svg class="ic" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                <span>Quay lại tổng quan</span>
            </button>
        </div>

        <div class="box">
            <div class="sv-bar">
                <label>Khoảng thời gian
                    <select id="sr">${opt(SV_RANGE, S.sr || 'Năm nay')}</select>
                </label>

                <label>Phân loại dữ liệu
                    <select id="st">${opt(SV_TYPE, S.st || 'Tất cả')}</select>
                </label>

                <button class="b" onclick="statDraw()">Áp dụng bộ lọc</button>
            </div>

            <div id="sres"></div>
        </div>
    `;
}

const pd = s => {
    const p = String(s || '').split('/').map(Number);
    return p.length == 3 && p[0] && p[1] >= 1 && p[1] <= 12 && p[2] ? { d: p[0], m: p[1], y: p[2] } : null;
};

const inRange = (s, r) => {
    if (r == 'Tất cả') return true;
    const x = pd(s), n = new Date(), y = n.getFullYear(), m = n.getMonth() + 1;
    if (!x) return false;

    return r == 'Tháng này' ? x.y == y && x.m == m
        : r == 'Quý này' ? x.y == y && Math.ceil(x.m / 3) == Math.ceil(m / 3)
        : r == 'Năm ngoái' ? x.y == y - 1
        : x.y == y;
};

const monthly = (list, yr, f) => {
    const a = Array(12).fill(0);
    list.forEach(x => {
        const p = pd(x.date);
        if (p && p.y == yr && f(x)) a[p.m - 1]++;
    });
    return a;
};

function barSvg(series) {
    const W = 620, H = 300, L = 40, R = 10, T = 14, B = 30;
    const pw = W - L - R, ph = H - T - B;

    const mx = Math.max(1, ...series.flatMap(s => s.v));
    const raw = mx / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    const step = Math.max(1, (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p);
    const top = Math.ceil(mx / step) * step;
    const y = v => T + ph - v / top * ph;

    let g = '';

    for (let v = 0; v <= top; v += step) {
        g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
              <text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#64748b">${v}</text>`;
    }

    const gw = pw / 12, bw = Math.min(16, gw / (series.length + 1));
    let bars = '';

    for (let i = 0; i < 12; i++) {
        const x0 = L + i * gw + (gw - bw * series.length) / 2;

        series.forEach((s, k) => {
            const v = s.v[i], x = x0 + k * bw;

            bars += `<rect x="${x}" y="${y(v)}" width="${bw - 1}" height="${v / top * ph}" rx="3" fill="${s.c}">
                        <title>${esc(s.n)} – T${i + 1}: ${v}</title></rect>`;

            if (v) bars += `<text x="${x + (bw - 1) / 2}" y="${y(v) - 4}" text-anchor="middle" font-size="10" fill="#334155">${v}</text>`;
        });

        bars += `<text x="${L + i * gw + gw / 2}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#64748b">T${i + 1}</text>`;
    }

    return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img">${g}${bars}</svg>`;
}

function pieSvg(items) {
    const tot = items.reduce((s, i) => s + i[1], 0);
    if (!tot) return '<p class="m">Chưa có dữ liệu</p>';

    const live = items.filter(i => i[1] > 0);
    let a = -Math.PI / 2, sl = '';

    live.forEach(([n, v, c]) => {
        if (live.length == 1) {
            sl += `<circle cx="100" cy="100" r="90" fill="${c}"><title>${esc(n)}: ${v}</title></circle>`;
            return;
        }

        const b = a + v / tot * 2 * Math.PI;
        const P = (t, k) => (100 + 90 * (k ? Math.sin(t) : Math.cos(t))).toFixed(2);

        sl += `<path d="M100 100 L${P(a)} ${P(a, 1)} A90 90 0 ${b - a > Math.PI ? 1 : 0} 1 ${P(b)} ${P(b, 1)} Z"
                    fill="${c}" stroke="#fff" stroke-width="2"><title>${esc(n)}: ${v}</title></path>`;
        a = b;
    });

    const leg = items.map(([n, v, c]) => `
        <div class="sv-li">
            <i class="sv-dot" style="background:${c}"></i>
            <span>${esc(n)}</span>
            <b>${Math.round(v / tot * 100)}%</b>
            <span class="m">(${v})</span>
        </div>
    `).join('');

    return `
        <svg viewBox="0 0 200 200" class="sv-pie">${sl}</svg>
        <div class="sv-leg">${leg}<div class="sv-li m" style="border-top:1px solid var(--bd);padding-top:6px;margin-top:2px">Tổng cộng: <b style="color:var(--tx)">${tot}</b></div></div>
    `;
}

function statDraw() {
    const sr = $('#sr'), st = $('#st');

    if (sr) S.sr = sr.value;
    if (st) S.st = st.value;

    const r = S.sr || 'Năm nay', t = S.st || 'Tất cả';
    const yr = new Date().getFullYear() - (r == 'Năm ngoái' ? 1 : 0);

    const us = D.users.filter(u => inRange(u.date, r));
    const js = D.jobs.filter(j => inRange(j.date, r));
    const as = D.apps.filter(a => inRange(a.date, r));

    const cnt = (l, k, names) => names.map(n => [n, l.filter(x => x[k] == n).length, SV_COLOR[n]]);

    const seeker = us.filter(u => u.role == 'seeker'), emp = us.filter(u => u.role == 'employer');
    const JST = ['Đã duyệt', 'Chờ duyệt', 'Từ chối', 'Ẩn', 'Đã đóng'];

    let bt, series, pt, pie;

    if (t == 'Tin tuyển dụng') {
        bt = 'Số tin tuyển dụng theo tháng';
        series = [
            { n: 'Tin đăng', c: '#2563eb', v: monthly(js, yr, () => true) },
            { n: 'Tin đã duyệt', c: '#059669', v: monthly(js, yr, j => j.status == 'Đã duyệt') }
        ];
        pt = 'Cơ cấu trạng thái tin tuyển dụng';
        pie = cnt(js, 'status', JST);
    } else if (t == 'Hồ sơ ứng tuyển') {
        bt = 'Số hồ sơ ứng tuyển & hẹn phỏng vấn theo tháng';
        series = [
            { n: 'Hồ sơ nộp', c: '#2563eb', v: monthly(as, yr, () => true) },
            { n: 'Đã tiếp nhận', c: '#059669', v: monthly(as, yr, a => a.status == 'Đã tiếp nhận') },
            { n: 'Hẹn phỏng vấn', c: '#7c3aed', v: monthly(as, yr, a => a.status == 'Hẹn phỏng vấn') }
        ];
        pt = 'Cơ cấu trạng thái hồ sơ';
        pie = cnt(as, 'status', ST);
    } else {
        bt = 'Tăng trưởng người dùng theo tháng';
        series = [
            { n: 'Người tìm việc', c: '#2563eb', v: monthly(seeker, yr, () => true) },
            { n: 'Nhà tuyển dụng', c: '#0f766e', v: monthly(emp, yr, () => true) }
        ];

        if (t == 'Người dùng') {
            pt = 'Tỷ lệ phân bố tài khoản';
            pie = [['Người tìm việc', seeker.length, SV_COLOR['Người tìm việc']], ['Nhà tuyển dụng', emp.length, SV_COLOR['Nhà tuyển dụng']]];
        } else {
            pt = 'Tỷ lệ hồ sơ ứng tuyển';
            pie = cnt(as, 'status', ST);
        }
    }

    const lg = series.map(s => `
        <span><i class="sv-dot" style="background:${s.c}"></i>${esc(s.n)}: <b>${s.v.reduce((a, b) => a + b, 0)}</b></span>
    `).join('');

    $('#sres').innerHTML = `
        <div class="sv-res">
            <div class="sv-panel">
                <h4>${bt} (Năm ${yr})</h4>
                <div class="sv-lg">${lg}</div>
                ${barSvg(series)}
            </div>

            <div class="sv-panel">
                <h4>${pt}</h4>
                ${pieSvg(pie)}
            </div>
        </div>
    `;
}

function statOverviewHtml() {
    const yr = new Date().getFullYear();
    const totalJobs = D.jobs.length;
    const activeJobs = vis().filter(j => !expired(j)).length;
    const totalApps = D.apps.length;
    const ivApps = D.apps.filter(a => a.status == 'Hẹn phỏng vấn').length;

    const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
    const avgApp = totalJobs ? (totalApps / totalJobs).toFixed(1) : '0';

    const series = [
        { n: 'Tin đăng', c: '#059669', v: monthly(D.jobs, yr, () => true) },
        { n: 'Hồ sơ nộp', c: '#2563eb', v: monthly(D.apps, yr, () => true) },
        { n: 'Hẹn phỏng vấn', c: '#7c3aed', v: monthly(D.apps, yr, a => a.status == 'Hẹn phỏng vấn') }
    ];

    const lg = series.map(s => `
        <span><i class="sv-dot" style="background:${s.c}"></i>${esc(s.n)}: <b>${s.v.reduce((a, b) => a + b, 0)}</b></span>
    `).join('');

    const pie = ST.map(n => [n, D.apps.filter(a => a.status == n).length, SV_COLOR[n]]);

    return `
        <div class="sv-ov-sec">
            <div class="sec-head" style="margin-bottom:14px">
                <div>
                    <h3 style="margin:0;font-size:17px">Thống kê tổng quan</h3>
                    <p class="m" style="margin:2px 0 0">Tổng hợp hoạt động tuyển dụng và hiệu quả xử lý hồ sơ trong năm ${yr}.</p>
                </div>
            </div>

            <div class="sv-kpi-strip">
                <div class="sv-kpi">
                    <span class="sv-kpi-l">Tỷ lệ tin đang hoạt động</span>
                    <div class="sv-kpi-v"><b>${pct(activeJobs, totalJobs)}%</b><span class="m">${activeJobs}/${totalJobs} tin</span></div>
                    <div class="sv-kpi-bar"><i style="width:${pct(activeJobs, totalJobs)}%;background:#059669"></i></div>
                </div>
                <div class="sv-kpi">
                    <span class="sv-kpi-l">Tỷ lệ hồ sơ hẹn phỏng vấn</span>
                    <div class="sv-kpi-v"><b>${pct(ivApps, totalApps)}%</b><span class="m">${ivApps}/${totalApps} hồ sơ</span></div>
                    <div class="sv-kpi-bar"><i style="width:${pct(ivApps, totalApps)}%;background:#7c3aed"></i></div>
                </div>
                <div class="sv-kpi">
                    <span class="sv-kpi-l">Trung bình hồ sơ / tin tuyển dụng</span>
                    <div class="sv-kpi-v"><b>${avgApp}</b><span class="m">hồ sơ / tin</span></div>
                    <div class="sv-kpi-bar"><i style="width:${Math.min(100, Math.round((totalApps / Math.max(1, totalJobs)) * 25))}%;background:#2563eb"></i></div>
                </div>
            </div>

            <div class="sv-res">
                <div class="sv-panel">
                    <h4>Hoạt động tuyển dụng theo tháng (Năm ${yr})</h4>
                    <div class="sv-lg">${lg}</div>
                    ${barSvg(series)}
                </div>

                <div class="sv-panel">
                    <h4>Cơ cấu trạng thái hồ sơ</h4>
                    ${pieSvg(pie)}
                </div>
            </div>
        </div>
    `;
}

// ===== Thùng rác =====
const TRASH_TYPE = { user: 'Tài khoản', job: 'Tin tuyển dụng', cv: 'CV', app: 'Hồ sơ ứng tuyển' };

const myTrash = () => D.trash.filter(t => S.u.role == 'admin' || t.by == S.u.id);

function trashAdd(type, label, data) {
    D.trash.push({ id: nid(), type, label, data, by: S.u.id, date: today() });
}

const appOk = a =>
    D.users.some(u => u.id == a.uid) &&
    D.jobs.some(j => j.id == a.jid) &&
    D.cvs.some(c => c.id == a.cid) &&
    !D.apps.some(x => x.id == a.id || (x.uid == a.uid && x.jid == a.jid));

function trashRestore(id) {
    const t = D.trash.find(x => x.id == id);
    if (!t) return;

    const d = t.data;
    let err = '';

    if (t.type == 'user') {
        if (D.users.some(u => u.email == d.user.email)) {
            err = 'Email này đã được sử dụng bởi tài khoản khác';
        } else {
            D.users.push(d.user);
            D.jobs.push(...d.jobs);
            D.cvs.push(...d.cvs);
            D.saved.push(...d.saved.filter(s => D.users.some(u => u.id == s.uid) && D.jobs.some(j => j.id == s.jid)));
            D.apps.push(...d.apps.filter(appOk));
        }
    } else if (t.type == 'job') {
        if (!D.users.some(u => u.id == d.job.eid)) {
            err = 'Chủ tin đã bị xóa, vui lòng khôi phục tài khoản trước';
        } else {
            D.jobs.push(d.job);
            D.saved.push(...d.saved.filter(s => D.users.some(u => u.id == s.uid)));
            D.apps.push(...d.apps.filter(appOk));
        }
    } else if (t.type == 'cv') {
        if (!D.users.some(u => u.id == d.cv.uid)) {
            err = 'Chủ CV đã bị xóa, vui lòng khôi phục tài khoản trước';
        } else {
            D.cvs.push(d.cv);
            D.apps.push(...d.apps.filter(appOk));
        }
    } else if (t.type == 'app') {
        if (!appOk(d.app)) {
            err = 'Không thể khôi phục do dữ liệu liên quan không còn hoặc bị trùng';
        } else {
            D.apps.push(d.app);
        }
    }

    if (err) return toast(err);

    D.trash = D.trash.filter(x => x.id != id);

    save();
    render();
    toast('Khôi phục dữ liệu thành công');
}

const trashPurge = id => ask({
    t: 'Xóa vĩnh viễn',
    m: 'Dữ liệu này sẽ bị xóa hoàn toàn và <b>không thể khôi phục</b>.',
    ok: 'Xóa vĩnh viễn', danger: 1
}, () => {
    D.trash = D.trash.filter(x => x.id != id);
    save();
    render();
    toast('Đã xóa vĩnh viễn');
});

const trashEmpty = () => ask({
    t: 'Dọn sạch thùng rác',
    m: 'Toàn bộ dữ liệu trong thùng rác sẽ bị xóa hoàn toàn và <b>không thể khôi phục</b>.',
    ok: 'Dọn sạch', danger: 1
}, () => {
    const ids = myTrash().map(t => t.id);
    D.trash = D.trash.filter(t => !ids.includes(t.id));
    save();
    render();
    toast('Đã dọn sạch thùng rác');
});