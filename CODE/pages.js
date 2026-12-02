const V = {

    // Trang đăng nhập / đăng ký / Google & Facebook
    login: () => authLoginPage(),
    register: () => authRegisterPage(),
    social: () => authSocialPage(),

    // Trang tìm kiếm việc làm
    home: () => `
        <section class="hero">
            <div class="hero-content">
                <span class="hero-eyebrow">CỔNG THÔNG TIN TUYỂN DỤNG TRỰC TUYẾN</span>
                <h2>Kết nối nhân tài với cơ hội nghề nghiệp phù hợp</h2>
                <p>Tìm kiếm hàng trăm vị trí việc làm chất lượng từ các doanh nghiệp uy tín trên toàn quốc.</p>
                <div class="hs">
                    <div class="hs-item">
                        <b>${vis().length}</b>
                        <span>Việc làm đang tuyển</span>
                    </div>
                    <div class="hs-item">
                        <b>${D.users.filter(u => u.role == 'employer').length}</b>
                        <span>Doanh nghiệp</span>
                    </div>
                    <div class="hs-item">
                        <b>${D.users.filter(u => u.role == 'seeker').length}</b>
                        <span>Ứng viên</span>
                    </div>
                </div>
            </div>
        </section>

        <form class="bar" onsubmit="event.preventDefault(); searchJobs()">
            <div class="bar-q">
                ${IC.search}
                <input
                    id="fq"
                    placeholder="Chức danh, từ khóa hoặc tên công ty..."
                    value="${esc(S.q)}"
                    oninput="setF('q',this.value)"
                >
            </div>

            ${[
                ['loc', 'Địa điểm', LOC.filter(l => l != 'Khác')],
                ['type', 'Hình thức', TYPE],
                ['sal', 'Mức lương', ['Dưới 10 triệu', '10 – 20 triệu', 'Trên 20 triệu']],
                ['ind', 'Ngành nghề', IND.filter(l => l != 'Khác')],
                ['exp', 'Kinh nghiệm', EXP]
            ].map(([k, ph, opts]) => `
                <div class="bar-f" data-k="${k}">
                    <input
                        type="text"
                        placeholder="${ph}"
                        value="${esc(S[k])}"
                        autocomplete="off"
                        oninput="onComboInput('${k}', this)"
                        onfocus="openCombo(this)"
                        onclick="openCombo(this)"
                    >
                    <button type="button" class="bar-clr" onclick="clrF('${k}', this)" aria-label="Xóa" title="Xóa">✕</button>
                    <button type="button" class="bar-chev-btn" onclick="toggleCombo(this)" tabindex="-1" aria-label="Mở danh sách ${ph}">
                        <svg class="bar-chev" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                    </button>
                    <div class="bar-dd" hidden>
                        ${opts.map(o => `<button type="button" class="bar-opt" data-v="${esc(o)}" onmousedown="event.preventDefault(); pickCombo('${k}', this)">${esc(o)}</button>`).join('')}
                    </div>
                </div>
            `).join('')}

            <button type="submit" class="b bar-btn">${IC.search} Tìm kiếm</button>
        </form>

        <div class="sec-head">
            <h2>Việc làm mới nhất</h2>
        </div>

        <div class="grid" id="list"></div>
    `,

    // Việc làm đã lưu
    saved: () => `
        <div class="sec-head">
            <h2>Việc làm đã lưu</h2>
        </div>

        <div class="grid">
            ${D.saved
                .filter(s => s.uid == S.u.id)
                .map(s => J(s.jid))
                .filter(j => j.id)
                .map(jc)
                .join('')
                || '<div class="empty-state">Bạn chưa lưu tin tuyển dụng nào.</div>'
            }
        </div>
    `,

    // Hồ sơ ứng tuyển
    apps: () => `
        <div class="sec-head">
            <h2>Hồ sơ đã ứng tuyển</h2>
            ${sbox()}
        </div>
    ` + tbl(
        ['Vị trí ứng tuyển', 'Doanh nghiệp', 'Ngày nộp', 'Trạng thái', 'Lịch phỏng vấn', 'Thao tác'],

        D.apps.filter(a => a.uid == S.u.id && hit(J(a.jid).title, J(a.jid).company))
            .map(a => `
                <tr>
                    <td><b>${esc(J(a.jid).title)}</b></td>
                    <td>${esc(J(a.jid).company)}</td>
                    <td>${a.date}</td>
                    <td>${tg(a.status)}</td>
                    <td>${a.status == 'Hẹn phỏng vấn' ? ivHtml(a.interview) : '<span class="m">—</span>'}</td>
                    <td>${a.status == 'Đã nộp' ? `<button class="bd btn-sm" onclick="withdraw(${a.id})">Rút hồ sơ</button>` : '<span class="m">—</span>'}</td>
                </tr>
            `)
    ),

    // Thông tin cá nhân
    profile: () => {
        const u = S.u;

        return `
            <div class="sec-head">
                <h2>Hồ sơ cá nhân</h2>
            </div>

            <div class="box profile-box">
                <div class="profile-top">
                    ${av(u, 72)}
                    <div>
                        <h3 style="margin:0 0 4px;font-size:20px">${esc(u.name)}</h3>
                        <p class="m" style="margin:0">${esc(u.email)}</p>
                    </div>
                </div>

                <div class="info-grid">
                    <div><span class="m">Số điện thoại</span><b>${esc(u.phone || 'Chưa cập nhật')}</b></div>
                    <div><span class="m">Ngày sinh</span><b>${esc(u.dob || 'Chưa cập nhật')}</b></div>
                    <div><span class="m">Địa chỉ</span><b>${esc(u.addr || 'Chưa cập nhật')}</b></div>
                </div>

                <div class="row" style="margin-top:20px">
                    <button class="b" onclick="editProfile()">Cập nhật thông tin</button>
                    <button class="b2" onclick="changePw()">Đổi mật khẩu</button>
                </div>

                ${socialLinksHtml(u)}
            </div>
        `;
    },

    // Quản lý CV
    cvs: () => `
        <div class="sec-head">
            <h2>Danh sách CV của tôi</h2>
            <button class="b" onclick="cvForm()">+ Tạo CV mới</button>
        </div>

        <div class="cv-list">
        ${D.cvs
            .filter(c => c.uid == S.u.id)
            .map(c => `
                <div class="box cv-item">
                    <div class="cv-item-left">
                        ${c.photo ? `<img class="cp sm" src="${esc(c.photo)}">` : `<div class="cp sm ph">${esc((c.name || 'C')[0])}</div>`}
                        <div>
                            <div class="row" style="gap:8px">
                                <h3 style="margin:0">${esc(c.title)}</h3>
                                ${c.def ? '<span class="tag ok">Mặc định</span>' : ''}
                                ${c.pub ? '<span class="tag ok">Cho phép NTD tìm</span>' : ''}
                            </div>
                            <p class="m">Mẫu: ${esc(c.tpl || 'Cơ bản')} · Cập nhật lần cuối: ${c.date}</p>
                        </div>
                    </div>

                    <div class="row">
                        <button class="b2 btn-sm" onclick="cvView(${c.id})">Xem trước</button>
                        <button class="b2 btn-sm" onclick="cvForm(${c.id})">Chỉnh sửa</button>
                        <button class="b2 btn-sm" onclick="cvFlag(${c.id},'def')">Đặt mặc định</button>
                        <button class="b2 btn-sm" onclick="cvFlag(${c.id},'pub')">${c.pub ? 'Tắt tìm kiếm' : 'Cho NTD tìm'}</button>
                        <button class="bd btn-sm" onclick="cvDel(${c.id})">Xóa</button>
                    </div>
                </div>
            `).join('') || '<div class="empty-state">Bạn chưa có CV nào. Nhấn "Tạo CV mới" để bắt đầu.</div>'
        }
        </div>
    `,

    // Thông tin công ty
    company: () => {
        const c = S.u.company;

        return `
            <div class="sec-head">
                <h2>Hồ sơ doanh nghiệp</h2>
            </div>

            <div class="box profile-box">
                <div class="profile-top">
                    ${av(S.u, 72)}
                    <div>
                        <h3 style="margin:0 0 4px;font-size:20px">${esc(c.name)}</h3>
                        <p class="m" style="margin:0">${esc(c.addr || 'Chưa cập nhật địa chỉ')} ${c.site ? '· ' + esc(c.site) : ''}</p>
                    </div>
                </div>

                <p style="margin:16px 0 20px">${esc(c.desc || 'Chưa có thông tin giới thiệu doanh nghiệp.')}</p>

                <div class="row">
                    <button class="b" onclick="editCompany()">Chỉnh sửa thông tin</button>
                    <button class="b2" onclick="changePw()">Đổi mật khẩu</button>
                </div>

                ${socialLinksHtml(S.u)}
            </div>
        `;
    },

    // Tin tuyển dụng của nhà tuyển dụng
    myjobs: () => `
        <div class="sec-head">
            <h2>Quản lý tin tuyển dụng</h2>
            <div class="row">
                ${sbox()}
                <button class="b" onclick="jobForm()">+ Đăng tin mới</button>
            </div>
        </div>
    ` + tbl(
        ['Vị trí tuyển dụng', 'Địa điểm', 'Mức lương', 'Lượt xem', 'Ứng tuyển', 'Trạng thái', 'Thao tác'],

        D.jobs.filter(j => j.eid == S.u.id && hit(j.title, j.loc, j.status)).map(j => `
                <tr>
                    <td><b>${esc(j.title)}</b></td>
                    <td>${esc(j.loc)}</td>
                    <td>${j.salary} triệu</td>
                    <td>${j.views || 0}</td>
                    <td><b>${D.apps.filter(a => a.jid == j.id).length}</b></td>
                    <td>${tg(j.status)}</td>

                    <td class="row">
                        <button class="b2 btn-sm" onclick="setJob(${j.id},'Đã đóng')">Đóng tin</button>
                        <button class="b2 btn-sm" onclick="jobForm(${j.id})">Sửa</button>
                        <button class="bd btn-sm" onclick="jobDel(${j.id})">Xóa</button>
                    </td>
                </tr>
            `)
    ),

    // Quản lý ứng viên
    cands: () => {
        const mine = D.jobs.filter(j => j.eid == S.u.id);
        const ids = mine.map(j => j.id);

        const r = D.apps.filter(a =>
            ids.includes(a.jid) && (!S.jf || a.jid == S.jf) && hit(U(a.uid).name, J(a.jid).title, J(a.jid).company, a.status)
        );

        return `
            <div class="sec-head">
                <h2>Danh sách ứng viên</h2>
                <div class="row">
                    ${sbox()}
                    <select onchange="S.jf=+this.value||'';render()" style="width:auto;min-width:200px">
                        <option value="">Tất cả vị trí</option>
                        ${mine.map(j => `
                            <option value="${j.id}" ${S.jf == j.id ? 'selected' : ''}>
                                ${esc(j.title)}
                            </option>
                        `).join('')}
                    </select>
                </div>
            </div>
        ` + tbl(
            ['Ứng viên', 'Vị trí ứng tuyển', 'Ngày nộp', 'Trạng thái', 'Lịch phỏng vấn', 'Xử lý hồ sơ'],

            r.map(a => `
                <tr>
                    <td><div class="row" style="gap:8px">${av(U(a.uid), 28)} <b>${esc(U(a.uid).name)}</b></div></td>
                    <td>${esc(J(a.jid).title)}</td>
                    <td>${a.date}</td>
                    <td>${tg(a.status)}</td>
                    <td>${a.status == 'Hẹn phỏng vấn' ? ivHtml(a.interview) : '<span class="m">—</span>'}</td>

                    <td class="row">
                        <button class="b2 btn-sm" onclick="cvView(${a.cid})">Xem CV</button>

                        <select onchange="setApp(${a.id},this.value)">
                            ${ST.map(s => `
                                <option ${s == a.status ? 'selected' : ''}>
                                    ${s}
                                </option>
                            `).join('')}
                        </select>

                        ${a.status == 'Hẹn phỏng vấn' ? `<button class="b2 btn-sm" onclick="interviewForm(${a.id})">${a.interview?.date ? 'Đổi lịch' : 'Đặt lịch'}</button>` : ''}

                        <button class="bd btn-sm" onclick="appDel(${a.id})">Xóa</button>
                    </td>
                </tr>
            `)
        );
    },

    // Quản lý người dùng
    users: () => `
        <div class="sec-head">
            <h2>Quản lý ứng viên</h2>
            ${sbox()}
        </div>
    ` + userTbl('seeker'),

    // Quản lý nhà tuyển dụng
    emps: () => `
        <div class="sec-head">
            <h2>Quản lý nhà tuyển dụng</h2>
            ${sbox()}
        </div>
    ` + userTbl('employer'),

    // Kiểm duyệt tin tuyển dụng
    jobs: () => `
        <div class="sec-head">
            <h2>Kiểm duyệt tin tuyển dụng</h2>
            ${sbox()}
        </div>
    ` + tbl(
        ['Vị trí tuyển dụng', 'Doanh nghiệp', 'Trạng thái', 'Thao tác'],

        D.jobs.filter(j => hit(j.title, j.company, j.loc)).map(j => `
            <tr>
                <td><b>${esc(j.title)}</b></td>
                <td>${esc(j.company)}</td>
                <td>${tg(j.status)}</td>

                <td class="row">
                    <button class="b2 btn-sm" onclick="detail(${j.id})">Xem</button>
                    <button class="b btn-sm" onclick="setJob(${j.id},'Đã duyệt')">Duyệt</button>
                    <button class="b2 btn-sm" onclick="setJob(${j.id},'${j.status == 'Ẩn' ? 'Đã duyệt' : 'Ẩn'}')">${j.status == 'Ẩn' ? 'Hiện' : 'Ẩn'}</button>
                    <button class="b2 btn-sm" onclick="setJob(${j.id},'Từ chối')">Từ chối</button>
                    <button class="bd btn-sm" onclick="jobDel(${j.id})">Xóa</button>
                </td>
            </tr>
        `)
    ),

    // Thùng rác
    trash: () => {
        const admin = S.u.role == 'admin';
        const r = myTrash().filter(t => hit(t.label, TRASH_TYPE[t.type])).reverse();

        return `
            <div class="sec-head">
                <div>
                    <h2>Thùng rác</h2>
                    <p class="m" style="margin:2px 0 0">Dữ liệu đã xóa được lưu tạm tại đây để khôi phục khi cần.</p>
                </div>
                <div class="row">
                    ${sbox()}
                    ${myTrash().length ? '<button class="bd" onclick="trashEmpty()">Dọn sạch thùng rác</button>' : ''}
                </div>
            </div>
        ` + tbl(
            admin
                ? ['Phân loại', 'Nội dung', 'Người xóa', 'Ngày xóa', 'Thao tác']
                : ['Phân loại', 'Nội dung', 'Ngày xóa', 'Thao tác'],

            r.map(t => `
                <tr>
                    <td><span class="tag">${TRASH_TYPE[t.type]}</span></td>
                    <td><b>${esc(t.label)}</b></td>
                    ${admin ? `<td>${esc(U(t.by).name || '—')}</td>` : ''}
                    <td>${t.date}</td>

                    <td class="row">
                        <button class="b btn-sm" onclick="trashRestore(${t.id})">Khôi phục</button>
                        <button class="bd btn-sm" onclick="trashPurge(${t.id})">Xóa vĩnh viễn</button>
                    </td>
                </tr>
            `)
        );
    },

    // Thống kê hệ thống
    stats: () => {
        if (S.sv) return statDetailView();

        return `
            <div class="sec-head">
                <div>
                    <h2>Báo cáo &amp; Thống kê</h2>
                    <p class="m" style="margin:2px 0 0">Tổng quan hoạt động tuyển dụng và các chỉ số phân tích chi tiết.</p>
                </div>
                <button class="b2" onclick="exportCsv()">Xuất báo cáo CSV</button>
            </div>

            ${statOverviewHtml()}

            <div class="sv-detail-sec">
                <div class="sec-head" style="margin-bottom:14px">
                    <div>
                        <h3 style="margin:0;font-size:17px">Chỉ số chi tiết</h3>
                        <p class="m" style="margin:2px 0 0">Chọn từng chỉ số bên dưới để xem biểu đồ phân tích theo thời gian.</p>
                    </div>
                </div>

                <div class="sv-groups">
                    ${SV_GROUPS.map(([title, keys]) => `
                        <section class="sv-group">
                            <h3 class="sv-group-hd">${title}</h3>
                            <div class="sv-group-list">
                                ${keys.map(k => {
                                    const [ic, l, n, , tone] = SV[k];
                                    return `
                                        <div class="sv-card" onclick="statOpen('${k}')">
                                            <div class="sv-card-top">
                                                <div class="sv-ic sv-ic-${tone}">${IC[ic]}</div>
                                                <span class="sv-more">Chi tiết →</span>
                                            </div>
                                            <div class="sv-l">${l}</div>
                                            <div class="sv-n">${n()}</div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </section>
                    `).join('')}
                </div>
            </div>
        `;
    }
};