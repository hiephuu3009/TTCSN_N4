const K = 'jobweb2';
const hp = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return 'h' + h; }; // mã hóa mật khẩu
const IND = ['Công nghệ thông tin', 'Kinh doanh', 'Marketing', 'Kế toán', 'Khác'];
const EXP = ['Không yêu cầu', 'Dưới 1 năm', '1–3 năm', 'Trên 3 năm'];

const TPL = ['Cơ bản', 'Rực rỡ', 'Thiên nhiên', 'Thanh lịch'];
const LOC = ['Hà Nội', 'TP.HCM', 'Đà Nẵng', 'Khác'];
const TYPE = ['Toàn thời gian', 'Bán thời gian', 'Thực tập', 'Remote'];
const ST = ['Đã nộp', 'Đã tiếp nhận', 'Hẹn phỏng vấn', 'Từ chối'];

const seed = () => ({
    nid: 20,

    users: [
        {
            id: 1,
            name: 'Quản trị viên',
            username: 'admin',
            email: 'admin@demo.vn',
            pw: hp('123456'),
            role: 'admin'
        },
        {
            id: 2,
            name: 'Công ty ABC',
            username: 'congtyabc',
            email: 'nt@demo.vn',
            pw: hp('123456'),
            role: 'employer',
            phone: '0911111111',
            company: {
                name: 'Công ty ABC',
                addr: 'Hà Nội',
                desc: 'Công ty phần mềm',
                site: 'abc.vn'
            }
        },
        {
            id: 3,
            name: 'Nguyễn Văn A',
            username: 'nguyenvana',
            email: 'uv@demo.vn',
            pw: hp('123456'),
            role: 'seeker',
            phone: '0900000000',
            addr: 'Hà Nội'
        }
    ],

    jobs: [
        {
            id: 10,
            eid: 2,
            title: 'Lập trình viên Java',
            company: 'Công ty ABC',
            loc: 'Hà Nội',
            type: 'Toàn thời gian',
            salary: 20,
            desc: 'Phát triển backend Java, MySQL.',
            req: '1 năm kinh nghiệm Java, SQL.',
            status: 'Đã duyệt'
        },
        {
            id: 11,
            eid: 2,
            title: 'Frontend Intern',
            company: 'Công ty ABC',
            loc: 'TP.HCM',
            type: 'Thực tập',
            salary: 5,
            desc: 'Làm giao diện HTML, CSS, JS.',
            req: 'Biết HTML/CSS/JS cơ bản.',
            status: 'Đã duyệt'
        },
        {
            id: 12,
            eid: 2,
            title: 'Nhân viên kinh doanh',
            company: 'Công ty ABC',
            loc: 'Đà Nẵng',
            type: 'Bán thời gian',
            salary: 9,
            desc: 'Tư vấn khách hàng.',
            req: 'Giao tiếp tốt.',
            status: 'Chờ duyệt'
        }
    ],

    cvs: [],
    apps: [],
    saved: []
});

let D, S = {
    u: null,
    tab: 'home',
    q: '',
    loc: '',
    type: '',
    sal: '',
    jf: '', mq: '', ind: '', exp: ''
};

try {
    D = JSON.parse(localStorage.getItem(K));
} catch (e) {}

D = D || seed();
D.notes = D.notes || [];
D.trash = D.trash || []; // thùng rác: các mục đã xóa, có thể khôi phục
const defaultDemoMeta = {
    'admin@demo.vn': { username: 'admin' },
    'nt@demo.vn': { username: 'congtyabc', phone: '0911111111' },
    'uv@demo.vn': { username: 'nguyenvana', phone: '0900000000' }
};
D.users.forEach(u => {
    const meta = defaultDemoMeta[u.email];
    if (meta) {
        if (!u.username) u.username = meta.username;
        if (meta.phone && !u.phone) u.phone = meta.phone;
    }
});
D.jobs.forEach(j => { j.ind = j.ind || IND[0]; j.exp = j.exp || EXP[0]; j.ben = j.ben || ''; j.dl = j.dl || '2027-12-31'; j.views = j.views || 0; });

try {
    const id = +localStorage.getItem(K + 'u');
    S.u = D.users.find(u => u.id == id) || null;
} catch (e) {}

const save = () => {
    try {
        localStorage.setItem(K, JSON.stringify(D));
    } catch (e) {}
};

const nid = () => D.nid++;

const U = id => D.users.find(u => u.id == id) || {};

const J = id => D.jobs.find(j => j.id == id) || {};
const expired = j => j.dl && new Date(j.dl) < new Date(new Date().toDateString());
const notify = (uid, m) => D.notes.push({ id: nid(), uid, m, date: today(), read: 0 });

// Bổ sung ngày tạo cho dữ liệu cũ chưa có (dùng cho thống kê theo tháng)
(() => {
    const t = new Date().toLocaleDateString('vi-VN');
    let ch = 0;

    [...D.users, ...D.jobs].forEach(x => { if (!x.date) { x.date = t; ch = 1; } });

    if (ch) save();
})();