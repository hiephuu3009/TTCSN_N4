const vis = () => D.jobs.filter(j =>
    j.status == 'Đã duyệt' && !U(j.eid).locked
);

const isSaved = id => D.saved.some(s =>
    s.uid == S.u?.id && s.jid == id
);

const salOk = j => !S.sal || (
    S.sal == 'lt'
        ? j.salary < 10
        : S.sal == 'mid'
        ? j.salary >= 10 && j.salary <= 20
        : j.salary > 20
);

const chips = j => `
    <div class="chips">
        <span class="chip">${IC.pin} ${esc(j.loc)}</span>
        <span class="chip">${IC.clock} ${esc(j.type)}</span>
        <span class="chip">${IC.grid} ${esc(j.ind)}</span>
        <span class="chip">${IC.award} ${esc(j.exp)}</span>
    </div>
`;

const coBadge = j => {
    const emp = U(j.eid);
    const logo = emp.company?.logo || emp.avatar;
    const ini = esc((j.company || 'C')[0].toUpperCase());
    return logo
        ? `<img class="co-logo" src="${esc(logo)}" alt="">`
        : `<span class="co-logo ph">${ini}</span>`;
};

const jc = j => `
    <div class="card job-card">
        <div class="jc-top">
            ${coBadge(j)}
            <div class="jc-meta">
                <h3 onclick="detail(${j.id})">${esc(j.title)}</h3>
                <p class="co">${esc(j.company)} ${U(j.eid).ok ? '<span class="v-tick" title="Nhà tuyển dụng đã xác thực">✓</span>' : ''}</p>
            </div>
            <span class="sal">${j.salary} triệu</span>
        </div>

        ${chips(j)}

        <div class="jc-ft">
            <span class="m">Hạn nộp: ${esc(j.dl)}</span>
            <div class="row">
                ${S.u?.role == 'seeker' ? `
                    <button class="b2 btn-sm" onclick="toggleSave(${j.id})">
                        ${isSaved(j.id) ? 'Đã lưu' : 'Lưu tin'}
                    </button>
                ` : ''}
                <button class="b btn-sm" onclick="detail(${j.id})">Xem chi tiết</button>
            </div>
        </div>
    </div>
`;

function list() {
    const q = S.q.toLowerCase();

    const r = vis().filter(j =>
        (j.title + j.company + j.desc).toLowerCase().includes(q)
        && (!S.loc || j.loc == S.loc)
        && (!S.type || j.type == S.type)
        && salOk(j) && (!S.ind || j.ind == S.ind) && (!S.exp || j.exp == S.exp)
    );

    $('#list').innerHTML = r.length
        ? r.map(jc).join('')
        : '<div class="empty-state">Không tìm thấy vị trí tuyển dụng phù hợp với bộ lọc hiện tại.</div>';
}

const setF = (k, v) => {
    S[k] = v;
    list();
};

function detail(id, r) {
    const j = J(id), e = U(j.eid).company || {}, ex = expired(j);

    if (!r && S.u?.role != 'admin' && S.u?.id != j.eid) {
        j.views = (j.views || 0) + 1;
        save();
    }

    modal(`
        <div class="md-hd">
            <div>
                <h3 style="margin:0">${esc(j.title)}</h3>
                <p class="co" style="margin:4px 0 0">${esc(j.company)} ${U(j.eid).ok ? '<span class="v-tick">✓</span>' : ''}</p>
            </div>
            <button type="button" class="md-x" onclick="closeM()" aria-label="Đóng">✕</button>
        </div>

        <div class="jd-summary">
            <span class="sal">${j.salary} triệu/tháng</span>
            <span class="m">Hạn nộp: <b>${esc(j.dl)}</b> ${ex ? '<span class="tag no">Đã hết hạn</span>' : ''}</span>
        </div>

        ${chips(j)}

        <div class="jd-sec">
            <h4 class="sh">Mô tả công việc</h4>
            <pre>${esc(j.desc)}</pre>
        </div>
        <div class="jd-sec">
            <h4 class="sh">Yêu cầu ứng viên</h4>
            <pre>${esc(j.req)}</pre>
        </div>
        <div class="jd-sec">
            <h4 class="sh">Quyền lợi</h4>
            <pre>${esc(j.ben || 'Theo thỏa thuận')}</pre>
        </div>
        <div class="jd-sec">
            <h4 class="sh">Thông tin doanh nghiệp</h4>
            <pre>${esc(e.desc || 'Chưa cập nhật mô tả.')}${e.addr ? '\nĐịa chỉ: ' + esc(e.addr) : ''}${e.site ? '\nWebsite: ' + esc(e.site) : ''}</pre>
        </div>

        <div class="row md-ft">
            <button class="b2" onclick="closeM()">Đóng</button>
            ${S.u?.role == 'seeker' ? `<button class="b2" onclick="toggleSave(${id});detail(${id},1)">${isSaved(id) ? 'Bỏ lưu' : 'Lưu việc làm'}</button>` : ''}
            ${ex ? '' : `<button class="b" onclick="apply(${id})">Ứng tuyển ngay</button>`}
        </div>
    `);
}

function toggleSave(id) {
    if (!S.u) return login();

    if (S.u.role != 'seeker') {
        return toast('Chức năng chỉ dành cho ứng viên');
    }

    const i = D.saved.findIndex(s =>
        s.uid == S.u.id && s.jid == id
    );

    if (i < 0) {
        D.saved.push({ uid: S.u.id, jid: id });
        toast('Đã lưu việc làm');
    } else {
        D.saved.splice(i, 1);
        toast('Đã bỏ lưu việc làm');
    }

    save();

    S.tab == 'home' ? list() : render();
}

function apply(id) {
    if (!S.u) return login();
    if (S.u.role != 'seeker') return toast('Chỉ ứng viên mới có thể ứng tuyển');
    if (expired(J(id))) return toast('Tin tuyển dụng đã hết hạn');
    if (D.apps.some(a => a.uid == S.u.id && a.jid == id)) return toast('Bạn đã ứng tuyển vị trí này');

    const cv = D.cvs.filter(c => c.uid == S.u.id).sort((a, b) => !!b.def - !!a.def);

    if (!cv.length) {
        closeM();
        go('cvs');
        return toast('Vui lòng tạo CV trước khi ứng tuyển');
    }

    form('Nộp hồ sơ ứng tuyển', [
        { k: 'cv', l: 'Chọn CV ứng tuyển', o: cv.map(c => c.id + ' – ' + c.title) },
        { k: 'note', l: 'Thư giới thiệu ngắn gọn', t: 'ta' }
    ], {}, v => {
        D.apps.push({ id: nid(), jid: id, uid: S.u.id, cid: parseInt(v.cv), note: v.note, status: 'Đã nộp', date: today() });
        notify(J(id).eid, S.u.name + ' đã ứng tuyển vị trí "' + J(id).title + '"');
        save();
        closeM();
        toast('Nộp hồ sơ thành công');
    });
}