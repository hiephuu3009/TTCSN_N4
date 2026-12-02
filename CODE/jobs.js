const vis = () => D.jobs.filter(j =>
    j.status == 'Đã duyệt' && !U(j.eid).locked
);

const isSaved = id => D.saved.some(s =>
    s.uid == S.u?.id && s.jid == id
);

const salOk = j => {
    const s = (S.sal || '').trim().toLowerCase();
    if (!s) return true;
    const num = x => parseFloat(x.replace(',', '.'));
    let m;
    if ((m = s.match(/^(\d+(?:[.,]\d+)?)\s*[-–~]\s*(\d+(?:[.,]\d+)?)/))) {
        return j.salary >= num(m[1]) && j.salary <= num(m[2]);
    }
    if ((m = s.match(/^(?:dưới|<)\s*(\d+(?:[.,]\d+)?)/))) return j.salary < num(m[1]);
    if ((m = s.match(/^(?:trên|>)\s*(\d+(?:[.,]\d+)?)/))) return j.salary > num(m[1]);
    if ((m = s.match(/^(?:đến|<=)\s*(\d+(?:[.,]\d+)?)/))) return j.salary <= num(m[1]);
    if ((m = s.match(/(?:từ|>=)?\s*(\d+(?:[.,]\d+)?)/))) return j.salary >= num(m[1]);
    return false;
};

const matchF = (val, filter) => {
    const f = (filter || '').trim().toLowerCase();
    return !f || String(val || '').toLowerCase().includes(f);
};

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
            <span class="jc-dl">Hạn nộp: ${esc(j.dl)}</span>
            <div class="row">
                ${S.u?.role == 'seeker' ? (
                    isSaved(j.id)
                        ? (S.tab == 'saved'
                            ? `<button class="b2 btn-sm" onclick="toggleSave(${j.id})">Bỏ lưu</button>`
                            : `<span class="b2 btn-sm saved-lbl">Đã lưu</span>`)
                        : `<button class="b2 btn-sm" onclick="toggleSave(${j.id})">Lưu tin</button>`
                ) : ''}
                <button class="b btn-sm" onclick="detail(${j.id})">Xem chi tiết</button>
            </div>
        </div>
    </div>
`;

function list() {
    const q = S.q.trim().toLowerCase();

    const r = vis().filter(j =>
        (j.title + j.company + j.desc).toLowerCase().includes(q)
        && matchF(j.loc, S.loc)
        && matchF(j.type, S.type)
        && salOk(j)
        && matchF(j.ind, S.ind)
        && matchF(j.exp, S.exp)
    );

    $('#list').innerHTML = r.length
        ? r.map(jc).join('')
        : '<div class="empty-state">Không tìm thấy vị trí tuyển dụng phù hợp với bộ lọc hiện tại.</div>';

    return r;
}

const setF = (k, v) => {
    S[k] = v;
    list();
};

function closeCombos(exceptWrap) {
    document.querySelectorAll('.bar-f.open').forEach(w => {
        if (w !== exceptWrap) {
            w.classList.remove('open');
            const dd = w.querySelector('.bar-dd');
            if (dd) dd.hidden = true;
        }
    });
}

function renderComboOpts(wrap, q = '') {
    const dd = wrap?.querySelector('.bar-dd');
    if (!dd) return;
    const key = wrap.dataset.k;
    const cur = (S[key] || '').trim().toLowerCase();
    const filter = q.trim().toLowerCase();
    let shown = 0;

    dd.querySelectorAll('.bar-opt').forEach(btn => {
        const val = (btn.dataset.v || '').toLowerCase();
        const ok = !filter || val.includes(filter);
        btn.hidden = !ok;
        btn.classList.toggle('on', !!cur && val === cur);
        if (ok) shown++;
    });

    dd.hidden = shown === 0;
    wrap.classList.toggle('open', shown > 0);
}

function openCombo(inp) {
    const wrap = inp?.closest('.bar-f');
    if (!wrap) return;
    closeCombos(wrap);
    renderComboOpts(wrap, '');
}

function toggleCombo(btn) {
    const wrap = btn?.closest('.bar-f');
    if (!wrap) return;
    const wasOpen = wrap.classList.contains('open');
    closeCombos();
    if (!wasOpen) {
        const inp = wrap.querySelector('input');
        inp?.focus();
        renderComboOpts(wrap, '');
    }
}

function onComboInput(k, inp) {
    setF(k, inp.value);
    const wrap = inp.closest('.bar-f');
    if (wrap) {
        closeCombos(wrap);
        renderComboOpts(wrap, inp.value);
    }
}

function pickCombo(k, btn) {
    const wrap = btn.closest('.bar-f');
    const val = btn.dataset.v || '';
    const inp = wrap?.querySelector('input');
    if (inp) inp.value = val;
    setF(k, val);
    closeCombos();
}

if (!window._comboBound) {
    window._comboBound = true;
    document.addEventListener('click', e => {
        if (!e.target.closest('.bar-f')) closeCombos();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeCombos();
    });
}

function clrF(k, btn) {
    S[k] = '';
    const wrap = btn.closest('.bar-f');
    const inp = wrap?.querySelector('input');
    if (inp) {
        inp.value = '';
        inp.focus();
    }
    list();
    if (wrap) renderComboOpts(wrap, '');
}

function resetFilters() {
    S.q = S.loc = S.type = S.sal = S.ind = S.exp = '';
    closeM();
    render();
}

function searchJobs() {
    closeCombos();
    S.q = ($('#fq')?.value || '').trim();
    const r = list();

    if (!r.length) {
        const hasExtra = S.loc || S.type || S.sal || S.ind || S.exp;
        modal(`
            <div class="confirm-box cf danger">
                <div class="cf-ic">${IC.warn}</div>
                <h3>Không tìm thấy kết quả</h3>
                <p class="cf-m">
                    ${S.q
                        ? `Không có công việc hoặc công ty nào phù hợp với "<b>${esc(S.q)}</b>"${hasExtra ? ' và bộ lọc đã chọn' : ''}.`
                        : 'Không có công việc hoặc công ty nào phù hợp với bộ lọc đã chọn.'}
                </p>
                <div class="row">
                    <button type="button" class="b2" onclick="resetFilters()">Xóa bộ lọc</button>
                    <button type="button" class="b" onclick="closeM()">Đóng</button>
                </div>
            </div>
        `);
        return;
    }

    $('.sec-head')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function detail(id, r) {
    const j = J(id), e = U(j.eid).company || {}, ex = expired(j);

    if (!r && S.u?.role != 'admin' && S.u?.id != j.eid) {
        j.views = (j.views || 0) + 1;
        save();
    }

    const rawSite = (e.site || '').trim();
    const siteHref = /^https?:\/\//i.test(rawSite)
        ? rawSite
        : (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(rawSite) ? 'https://' + rawSite : '');

    modal(`
        <div class="jd">
            <div class="jd-hd">
                <div class="jd-hd-main">
                    ${coBadge(j)}
                    <div class="jd-title-wrap">
                        <h3>${esc(j.title)}</h3>
                        <div class="jd-sub">
                            <span class="co">${esc(j.company)} ${U(j.eid).ok ? '<span class="v-tick" title="Nhà tuyển dụng đã xác thực">✓</span>' : ''}</span>
                            <span class="jd-dot">•</span>
                            ${ex
                                ? '<span class="tag no">Đã hết hạn</span>'
                                : '<span class="jd-live">Đang tuyển</span>'}
                        </div>
                    </div>
                </div>
                <button type="button" class="md-x" onclick="closeM()" aria-label="Đóng">✕</button>
            </div>

            <div class="jd-body">
                <div class="jd-meta-grid">
                    <div class="jd-mi jd-mi-sal">
                        <span class="jd-mi-ic">${IC.dollar}</span>
                        <div class="jd-mi-tx">
                            <span class="jd-mi-l">Mức lương</span>
                            <b>${j.salary} triệu/tháng</b>
                        </div>
                    </div>
                    <div class="jd-mi">
                        <span class="jd-mi-ic">${IC.pin}</span>
                        <div class="jd-mi-tx">
                            <span class="jd-mi-l">Địa điểm</span>
                            <b>${esc(j.loc)}</b>
                        </div>
                    </div>
                    <div class="jd-mi">
                        <span class="jd-mi-ic">${IC.award}</span>
                        <div class="jd-mi-tx">
                            <span class="jd-mi-l">Kinh nghiệm</span>
                            <b>${esc(j.exp)}</b>
                        </div>
                    </div>
                    <div class="jd-mi">
                        <span class="jd-mi-ic">${IC.clock}</span>
                        <div class="jd-mi-tx">
                            <span class="jd-mi-l">Hình thức</span>
                            <b>${esc(j.type)}</b>
                        </div>
                    </div>
                    <div class="jd-mi">
                        <span class="jd-mi-ic">${IC.grid}</span>
                        <div class="jd-mi-tx">
                            <span class="jd-mi-l">Ngành nghề</span>
                            <b>${esc(j.ind)}</b>
                        </div>
                    </div>
                    <div class="jd-mi ${ex ? 'jd-mi-exp' : ''}">
                        <span class="jd-mi-ic">${IC.calendar}</span>
                        <div class="jd-mi-tx">
                            <span class="jd-mi-l">Hạn nộp hồ sơ</span>
                            <b>${esc(j.dl)}</b>
                        </div>
                    </div>
                </div>

                <div class="jd-sec">
                    <h4 class="jd-sh">${IC.file} Mô tả công việc</h4>
                    <div class="jd-content"><pre>${esc(j.desc)}</pre></div>
                </div>

                <div class="jd-sec">
                    <h4 class="jd-sh">${IC.check} Yêu cầu ứng viên</h4>
                    <div class="jd-content"><pre>${esc(j.req)}</pre></div>
                </div>

                <div class="jd-sec">
                    <h4 class="jd-sh">${IC.gift} Quyền lợi</h4>
                    <div class="jd-content"><pre>${esc(j.ben || 'Theo thỏa thuận')}</pre></div>
                </div>

                <div class="jd-sec">
                    <h4 class="jd-sh">${IC.building} Thông tin doanh nghiệp</h4>
                    <div class="jd-co-card">
                        <div class="jd-co-desc"><pre>${esc(e.desc || 'Chưa cập nhật mô tả.')}</pre></div>
                        ${(e.addr || rawSite) ? `
                            <div class="jd-co-info">
                                ${e.addr ? `<div class="jd-co-row">${IC.pin} <span><b>Địa chỉ:</b> ${esc(e.addr)}</span></div>` : ''}
                                ${rawSite ? `<div class="jd-co-row">${IC.globe} <span><b>Website:</b> ${siteHref ? `<a href="${esc(siteHref)}" target="_blank" rel="noopener noreferrer">${esc(rawSite)}</a>` : esc(rawSite)}</span></div>` : ''}
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>

            <div class="row jd-ft">
                <button type="button" class="b2" onclick="closeM()">Đóng</button>
                ${ex ? '' : `<button type="button" class="b" onclick="apply(${id})">${IC.send} Ứng tuyển ngay</button>`}
            </div>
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
    }, 'Ứng tuyển');
}