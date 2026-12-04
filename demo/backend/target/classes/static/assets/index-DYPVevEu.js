(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const m of l.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&o(m)}).observe(document,{childList:!0,subtree:!0});function n(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(s){if(s.ep)return;s.ep=!0;const l=n(s);fetch(s.href,l)}})();const At={briefcase:'<rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>',search:'<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',menu:'<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>',x:'<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="6" x2="9.01" y2="6"></line><line x1="15" y1="6" x2="15.01" y2="6"></line><line x1="9" y1="10" x2="9.01" y2="10"></line><line x1="15" y1="10" x2="15.01" y2="10"></line><line x1="9" y1="14" x2="9.01" y2="14"></line><line x1="15" y1="14" x2="15.01" y2="14"></line><path d="M9 22v-4h6v4"></path>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>',bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>',send:'<line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',barChart:'<line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',trash:'<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>',clipboardList:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="13" y2="16"></line>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',alertCircle:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',info:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',logIn:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line>',plus:'<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',chevronLeft:'<polyline points="15 18 9 12 15 6"></polyline>',chevronRight:'<polyline points="9 18 15 12 9 6"></polyline>',refreshCw:'<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',clock:'<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',activity:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',key:'<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline>',share2:'<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',globe:'<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',award:'<circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>',dollarSign:'<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>',rotateCcw:'<polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>',printer:'<polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',chevronDown:'<polyline points="6 9 12 15 18 9"></polyline>',userPlus:'<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line>'};function g(e,a=""){const n=At[e]||At.info;return`<svg class="${a?`icon ${a}`:"icon"}" viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`}function Yt(e){return e==="en"?`<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="16" rx="2" fill="#ffffff"></rect>
      <rect y="0" width="24" height="1.23" fill="#b91c1c"></rect>
      <rect y="2.46" width="24" height="1.23" fill="#b91c1c"></rect>
      <rect y="4.92" width="24" height="1.23" fill="#b91c1c"></rect>
      <rect y="7.38" width="24" height="1.23" fill="#b91c1c"></rect>
      <rect y="9.84" width="24" height="1.23" fill="#b91c1c"></rect>
      <rect y="12.3" width="24" height="1.23" fill="#b91c1c"></rect>
      <rect y="14.77" width="24" height="1.23" fill="#b91c1c"></rect>
      <rect width="10.5" height="8.6" rx="1" fill="#1e3a8a"></rect>
      <circle cx="2.5" cy="2.3" r="0.65" fill="#ffffff"></circle>
      <circle cx="5.2" cy="2.3" r="0.65" fill="#ffffff"></circle>
      <circle cx="7.9" cy="2.3" r="0.65" fill="#ffffff"></circle>
      <circle cx="3.8" cy="4.3" r="0.65" fill="#ffffff"></circle>
      <circle cx="6.6" cy="4.3" r="0.65" fill="#ffffff"></circle>
      <circle cx="2.5" cy="6.3" r="0.65" fill="#ffffff"></circle>
      <circle cx="5.2" cy="6.3" r="0.65" fill="#ffffff"></circle>
      <circle cx="7.9" cy="6.3" r="0.65" fill="#ffffff"></circle>
    </svg>`:`<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true">
    <rect width="24" height="16" rx="2" fill="#da251d"></rect>
    <polygon points="12,3.4 13.15,6.9 16.85,6.9 13.85,9.05 15,12.55 12,10.4 9,12.55 10.15,9.05 7.15,6.9 10.85,6.9" fill="#facc15"></polygon>
  </svg>`}const Na={common:{loading:"Đang tải dữ liệu...",processing:"Đang xử lý...",saving:"Đang lưu...",uploading:"Đang tải lên...",exporting:"Đang xuất...",cancel:"Hủy",close:"Đóng",confirm:"Xác nhận",saveChanges:"Lưu thay đổi",retry:"Thử lại",refresh:"Làm mới",reset:"Đặt lại",apply:"Áp dụng",search:"Tìm kiếm",edit:"Sửa",delete:"Xóa",view:"Xem",all:"Tất cả",noData:"Chưa có dữ liệu",notUpdated:"Chưa cập nhật thông tin.",loadErrorTitle:"Không thể tải dữ liệu",loadErrorMsg:"Đã xảy ra lỗi kết nối máy chủ. Vui lòng thử lại.",networkError:"Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại.",unknownError:"Đã xảy ra lỗi không xác định.",sessionExpired:"Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",forbidden:"Bạn không có quyền thực hiện thao tác này.",notFound:"Không tìm thấy tài nguyên yêu cầu.",accountLocked:"Tài khoản tạm thời bị khóa do nhập sai mật khẩu quá nhiều lần.",serverError:"Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.",closeDialog:"Đóng hộp thoại",confirmTitle:"Xác nhận thao tác",confirmMessage:"Bạn có chắc chắn muốn tiếp tục?",reasonTitle:"Nhập lý do thực hiện",reasonDescription:"Vui lòng cung cấp lý do rõ ràng. Thông tin này sẽ được lưu vào nhật ký hệ thống.",reasonLabel:"Lý do",reasonPlaceholder:"Nhập lý do chi tiết...",reasonRequired:"Vui lòng nhập lý do trước khi xác nhận.",reasonMinLength:"Lý do cần tối thiểu {min} ký tự.",totalRecords:"Tổng cộng {total} bản ghi",showingRecords:"Hiển thị {start}–{end} trên {total} bản ghi",paginationAria:"Phân trang",prevPage:"Trang trước",nextPage:"Trang tiếp",emptyTableTitle:"Không có dữ liệu phù hợp",emptyTableDesc:"Thử thay đổi bộ lọc hoặc thêm mới dữ liệu.",switchLanguage:"Chuyển sang Tiếng Anh (EN)",langCode:"VI",byActor:"bởi",actions:"Thao tác",status:"Trạng thái",createdAt:"Ngày tạo",updatedAt:"Cập nhật",negotiable:"Thỏa thuận",millionUnit:"triệu",salaryFrom:"Từ {min} triệu",salaryTo:"Đến {max} triệu",salaryRange:"{min} – {max} triệu",salarySingle:"{val} triệu",clearFilter:"Xóa lựa chọn",openOptions:"Mở danh sách gợi ý",noMatchingOptions:"Không có gợi ý khớp — nhấn Tìm kiếm để lọc tự do"},roles:{SEEKER:"Ứng viên",EMPLOYER:"Nhà tuyển dụng",ADMIN:"Quản trị viên",GUEST:"Khách"},gender:{Nam:"Nam",Nữ:"Nữ",Khác:"Khác"},jobStatus:{DRAFT:"Bản nháp",PENDING:"Chờ duyệt",APPROVED:"Đang tuyển",REJECTED:"Bị từ chối",HIDDEN:"Đang ẩn",CLOSED:"Đã đóng"},appStatus:{SUBMITTED:"Đã nộp",REVIEWING:"Đang xem xét",ACCEPTED:"Phù hợp",INTERVIEW:"Phỏng vấn",REJECTED:"Từ chối",WITHDRAWN:"Đã rút hồ sơ"},verificationStatus:{PENDING:"Chờ xác minh",VERIFIED:"Đã xác minh",REJECTED:"Bị từ chối"},nav:{mainAria:"Điều hướng chính",workspaceAria:"Điều hướng không gian làm việc",openMenu:"Mở menu điều hướng",openSidebar:"Mở thanh điều hướng",closeSidebar:"Đóng thanh điều hướng",jobs:"Việc làm",myCvs:"Quản lý CV",savedJobs:"Việc đã lưu",myApplications:"Đã ứng tuyển",profile:"Hồ sơ",trash:"Thùng rác",trash30:"Thùng rác (30 ngày)",employerWorkspace:"Không gian NTD",adminWorkspace:"Quản trị hệ thống",backToPortal:"Về cổng việc làm",notifications:"Thông báo",changePassword:"Đổi mật khẩu",logout:"Đăng xuất",login:"Đăng nhập",register:"Đăng ký",registerAccount:"Đăng ký tài khoản",employerSectionRecruitment:"Tuyển dụng",employerJobs:"Tin tuyển dụng",employerCandidates:"Hồ sơ ứng viên",employerTalents:"Kho CV công khai",employerSectionCompany:"Doanh nghiệp",employerCompany:"Hồ sơ công ty",adminSectionAnalytics:"Tổng quan & Phân tích",adminStats:"Thống kê hệ thống",adminLogs:"Nhật ký Audit Log",adminSectionGovernance:"Quản trị & Kiểm duyệt",adminModeration:"Kiểm duyệt tin",adminUsers:"Người dùng",adminEmployers:"Doanh nghiệp",adminCategories:"Danh mục động",footerTagline:"Nền tảng kết nối tuyển dụng & tìm kiếm việc làm",footerBuild:"Slate & Corporate Blue Design System · Production Build",forbiddenGuest:"Vui lòng đăng nhập để truy cập khu vực này.",forbiddenRole:"Bạn không có quyền truy cập khu vực này."},accountMenu:{menuAria:"Menu tài khoản",seekerProfileGroup:"Hồ sơ & CV JobWeb",myProfile:"Hồ sơ của tôi",manageCvs:"Quản lý CV cá nhân",createCv:"Tạo CV",seekerJobsGroup:"Quản lý việc làm",jobsForYou:"Việc làm dành cho bạn",newBadge:"Mới",appliedJobs:"Việc làm đã ứng tuyển",savedJobs:"Việc làm đã lưu",personalTrash:"Thùng rác cá nhân",empRecruitGroup:"Quản lý tuyển dụng",empCompanyGroup:"Hồ sơ doanh nghiệp",notificationsSupport:"Hỗ trợ và thông báo",accountSecurity:"Quản lý tài khoản",switchAccount:"Chuyển tài khoản"},notifications:{drawerAria:"Hộp thông báo",title:"Thông báo",unreadCount:"{count} chưa đọc",unreadLabel:"Chưa đọc",markAllRead:"Đánh dấu đã đọc tất cả",closeAria:"Đóng hộp thông báo",emptyTitle:"Chưa có thông báo nào",emptyDesc:"Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây.",loadError:"Không thể tải danh sách thông báo",markAllSuccess:"Đã đánh dấu tất cả thông báo là đã đọc.",markAllError:"Không thể cập nhật trạng thái thông báo."},auth:{loginTitle:"Đăng nhập JobWeb",loginIdentifierLabel:"Email, Số điện thoại hoặc Tên đăng nhập",loginIdentifierPlaceholder:"VD: uv@demo.vn hoặc 0900000003",passwordLabel:"Mật khẩu",rememberMe:"Ghi nhớ đăng nhập (7 ngày)",loginSubmit:"Đăng nhập",loggingIn:"Đang đăng nhập...",noAccount:"Chưa có tài khoản?",registerNow:"Đăng ký ngay",registerTitle:"Đăng ký tài khoản JobWeb",roleLabel:"Bạn là",roleSeeker:"Ứng viên tìm việc",roleEmployer:"Nhà tuyển dụng",usernameLabel:"Tên đăng nhập",fullNameLabel:"Họ và tên",companyNameLabel:"Tên doanh nghiệp",taxCodeLabel:"Mã số thuế",emailLabel:"Email",phoneLabel:"Số điện thoại",confirmPasswordLabel:"Nhập lại mật khẩu",registerSubmit:"Tạo tài khoản",registering:"Đang tạo tài khoản...",hasAccount:"Đã có tài khoản?",loginNow:"Đăng nhập ngay",changePasswordTitle:"Đổi mật khẩu",currentPasswordLabel:"Mật khẩu hiện tại",newPasswordLabel:"Mật khẩu mới",confirmNewPasswordLabel:"Xác nhận mật khẩu mới",changePasswordSubmit:"Cập nhật mật khẩu",logoutSuccess:"Đã đăng xuất khỏi hệ thống."},home:{heroEyebrow:"JobWeb · Cổng Tuyển dụng Chuẩn Production",heroTitle:"Tìm kiếm cơ hội nghề nghiệp phù hợp với bạn",heroSub:"Khám phá các vị trí tuyển dụng đã qua kiểm duyệt từ những doanh nghiệp uy tín trên toàn quốc.",statOpenJobs:"Việc làm đang tuyển",statCompanies:"Doanh nghiệp đang tuyển",statNew7Days:"Tin mới trong 7 ngày",statIndustries:"Nhóm ngành nghề",searchAria:"Tìm kiếm và lọc việc làm",keywordPlaceholder:"Tìm theo chức danh, kỹ năng, mô tả công việc hoặc tên công ty...",keywordAria:"Từ khóa tìm kiếm việc làm",locationLabel:"Địa điểm",allLocations:"Tất cả địa điểm",industryLabel:"Ngành nghề",allIndustries:"Tất cả ngành nghề",workTypeLabel:"Hình thức làm việc",allWorkTypes:"Tất cả hình thức",experienceLabel:"Kinh nghiệm",allExperiences:"Tất cả kinh nghiệm",salaryLabel:"Mức lương",allSalaries:"Tất cả mức lương",levelLabel:"Cấp bậc",allLevels:"Tất cả cấp bậc",sortLabel:"Sắp xếp:",sortAria:"Sắp xếp kết quả",sortNewest:"Mới nhất",sortSalaryDesc:"Lương cao đến thấp",sortSalaryAsc:"Lương thấp đến cao",sortDeadline:"Hạn nộp gần nhất",resetFilters:"Đặt lại bộ lọc",loadingJobs:"Đang tải danh sách việc làm...",foundJobs:"Tìm thấy {total} việc làm đang tuyển",activeFilters:"{count} bộ lọc đang áp dụng",emptyTitle:"Không tìm thấy việc làm phù hợp",emptyDescFiltered:"Không có tin tuyển dụng nào khớp với bộ lọc hiện tại. Hãy thử từ khóa khác hoặc đặt lại bộ lọc.",emptyDescDefault:"Hiện chưa có tin tuyển dụng nào đang mở. Vui lòng quay lại sau.",loadErrorSummary:"Không thể tải dữ liệu việc làm",loadErrorTitle:"Không thể tải danh sách việc làm",expiredBadge:"Đã hết hạn",deadlinePrefix:"Hạn nộp:",viewsSuffix:"lượt xem",savedBtn:"Đã lưu",saveBtn:"Lưu",unsaveTitle:"Bỏ lưu việc làm",saveTitle:"Lưu việc làm",viewDetail:"Xem chi tiết",verifiedCompanyTitle:"Doanh nghiệp đã xác minh",companyFallback:"Doanh nghiệp",loginToSave:"Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm.",seekerOnlySave:"Chỉ tài khoản Ứng viên mới có thể lưu việc làm.",unsaveSuccess:"Đã bỏ lưu việc làm.",saveSuccess:"Đã lưu việc làm vào danh sách của bạn.",saveError:"Không thể cập nhật trạng thái lưu việc làm."},cv:{pageTitle:"Quản lý CV cá nhân",pageSubtitle:"Tạo CV trực tuyến với 4 mẫu in chuẩn A4 hoặc tải lên tệp PDF/DOC/DOCX để ứng tuyển nhanh chóng.",uploadBtn:"Tải lên PDF/DOCX",createBtn:"Tạo CV trực tuyến",emptyTitle:"Bạn chưa có CV nào",emptyDesc:"Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.",emptyCta:"Tạo CV trực tuyến ngay",loadErrorTitle:"Không thể tải danh sách CV",onlineBadge:"CV trực tuyến",uploadBadge:"File tải lên",defaultBadge:"Mặc định",publicBadge:"Đang tìm việc",privateBadge:"Riêng tư",activeAppsBadge:"{count} đơn đang xử lý",previewAndPrint:"Xem & In A4",editBtn:"Chỉnh sửa",viewDownloadFile:"Xem / Tải tệp",replaceFile:"Thay tệp",setDefault:"Mặc định",turnOffPublic:"Tắt tìm việc",turnOnPublic:"Bật tìm việc",tplBasic:"Cơ bản",tplBasicDesc:"Cổ điển, rõ ràng",tplVibrant:"Rực rỡ",tplVibrantDesc:"Banner xanh nổi bật",tplNature:"Thiên nhiên",tplNatureDesc:"2 cột thanh mát",tplElegant:"Thanh lịch",tplElegantDesc:"Tối giản, tinh tế",previewTitle:"Xem trước CV — {title}",chooseTemplate:"Chọn mẫu hiển thị:",saveTemplate:"Lưu mẫu này",printPdfA4:"In / Xuất PDF (A4)",printPdf:"In / Xuất PDF",secObjective:"Mục tiêu nghề nghiệp",secExperience:"Kinh nghiệm làm việc",secEducation:"Học vấn",secSkills:"Kỹ năng chuyên môn",secSkillsShort:"Kỹ năng",secContact:"Liên hệ",snapshotSuffix:"(Bản chụp ứng tuyển)",snapshotMissing:"Không có dữ liệu CV snapshot.",snapshotFileUnavailable:"Tệp CV đính kèm không còn khả dụng.",avatarLabel:"Ảnh chân dung CV",chooseAvatar:"Chọn ảnh đại diện",removeAvatar:"Gỡ ảnh",avatarHint:"Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.",avatarTypeError:"Chỉ chấp nhận tệp ảnh JPG, PNG hoặc WebP.",avatarSizeError:"Dung lượng ảnh tối đa 3MB.",avatarPending:"Ảnh mới sẽ được tải lên khi bấm Lưu",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",dobLabel:"Ngày tháng năm sinh",dobPastError:"Ngày sinh trên CV phải là ngày trong quá khứ."},applications:{interviewBoxTitle:"Lịch phỏng vấn",interviewTime:"Thời gian",interviewLocation:"Địa điểm / Link",timelineEmpty:"Chưa có lịch sử cập nhật tiến trình."},adminStats:{pageTitle:"Thống kê Hệ thống",heading:"Thống kê & Phân tích Hệ thống",subtitle:"Theo dõi KPI tổng quan, tỷ lệ tiếp nhận & phỏng vấn, xu hướng 12 tháng và xuất báo cáo CSV / PDF.",printPdf:"In PDF",exportCsv:"Xuất CSV (Excel)",periodLabel:"Kỳ thống kê nhanh",period7D:"7 ngày gần nhất",period30D:"30 ngày gần nhất",period90D:"90 ngày gần nhất",period12M:"12 tháng gần nhất",periodThisMonth:"Tháng này",periodThisQuarter:"Quý này",periodThisYear:"Năm nay",periodLastYear:"Năm ngoái",periodAll:"Toàn thời gian",fromDateLabel:"Từ ngày (tùy chọn)",toDateLabel:"Đến ngày (tùy chọn)",overviewTitle:"Thống kê tổng quát",overviewSub:"Tổng hợp hoạt động tuyển dụng và hiệu quả xử lý hồ sơ ({from} → {to}).",activeJobRateLabel:"Tỷ lệ tin đang hoạt động",activeJobRateSub:"{active}/{total} tin",interviewRateLabel:"Tỷ lệ hồ sơ hẹn phỏng vấn",interviewRateSub:"{interview}/{total} hồ sơ",avgAppsLabel:"Trung bình hồ sơ / tin tuyển dụng",avgAppsSub:"hồ sơ / tin",monthlyActivityTitle:"Hoạt động tuyển dụng theo tháng",seriesJobsPosted:"Tin đăng",seriesJobsApproved:"Tin đã duyệt",seriesAppsSubmitted:"Hồ sơ nộp",seriesAppsAccepted:"Đã tiếp nhận",seriesAppsInterview:"Hẹn phỏng vấn",seriesSeekers:"Ứng viên",seriesEmployers:"Nhà tuyển dụng",detailSectionTitle:"Chỉ số chi tiết theo phân hệ",detailSectionSub:"Bấm vào từng thẻ chỉ số bên dưới để mở tab phân tích chuyên sâu.",viewDetailHint:"Chi tiết →",backToOverview:"Quay lại tổng quan",detailHeading:"Chi tiết thống kê",detailSub:"Phân tích chuyên sâu theo chỉ số: {metric}",dataCategoryLabel:"Phân loại dữ liệu",catAll:"Tất cả",catUsers:"Người dùng",catJobs:"Tin tuyển dụng",catApplications:"Hồ sơ ứng tuyển",catConversion:"Tỷ lệ tiếp nhận / Phỏng vấn",tabUsersBarTitle:"Tăng trưởng người dùng theo tháng",tabUsersPieTitle:"Tỷ lệ phân bố tài khoản",tabUsersPieCenter:"Tài khoản",tabJobsBarTitle:"Số tin tuyển dụng theo tháng",tabJobsPieTitle:"Cơ cấu trạng thái tin tuyển dụng",tabAppsBarTitle:"Số hồ sơ ứng tuyển & hẹn phỏng vấn theo tháng",tabAppsPieTitle:"Cơ cấu trạng thái hồ sơ ứng tuyển",tabConvBarTitle:"Phễu chuyển đổi hồ sơ theo tháng",tabConvPieTitle:"Tỷ lệ tiếp nhận & phỏng vấn",kpiUsers:"Tổng người dùng mới",kpiUsersSub:"{seekers} Ứng viên · {employers} NTD ({verified} xác minh)",kpiJobs:"Tổng tin tuyển dụng",kpiJobsSub:"{approved} đang tuyển · {pending} chờ duyệt",kpiApps:"Tổng hồ sơ ứng tuyển",kpiAppsSub:"{accepted} phù hợp · {interview} phỏng vấn",kpiRates:"Tỷ lệ tiếp nhận / Phỏng vấn",kpiRatesSub:"Khoảng: {from} → {to}",trendTitle:"Xu hướng Tin tuyển dụng & Hồ sơ 12 tháng",trendUnit:"Đơn vị: số lượng bản ghi theo tháng",jobBreakdownTitle:"Cơ cấu Trạng thái Tin tuyển dụng",jobBreakdownCenter:"Tin tuyển dụng",appBreakdownTitle:"Cơ cấu Trạng thái Hồ sơ Ứng tuyển",appBreakdownCenter:"Hồ sơ",invalidFromDate:"Ngày bắt đầu không được lớn hơn ngày kết thúc.",invalidToDate:"Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.",loadErrorTitle:"Không thể tải dữ liệu thống kê",exportSuccess:"Đã tải xuống báo cáo CSV chuẩn UTF-8 cho Excel.",exportError:"Không thể xuất tệp CSV thống kê."},adminUsers:{pageTitle:"Quản lý Người dùng",subtitle:"Tra cứu, chỉnh sửa, khóa/mở khóa và xóa mềm tài khoản người dùng toàn hệ thống (ghi nhận tự động Audit Log).",searchPlaceholder:"Tìm theo username, email, SĐT, họ tên, tên công ty...",allRoles:"Tất cả vai trò",allStatuses:"Tất cả trạng thái",statusActive:"Hoạt động",statusLocked:"Đã khóa",colAccount:"Tài khoản",colRole:"Vai trò",colStatus:"Trạng thái",colCreatedAt:"Ngày tạo",currentLoginBadge:"Đang đăng nhập",lockBtn:"Khóa",unlockBtn:"Mở khóa",softDeleteTitle:"Xóa mềm vào Thùng rác",emptyTitle:"Không tìm thấy tài khoản nào",emptyDesc:"Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái.",loadErrorTitle:"Không thể tải danh sách người dùng",editModalTitle:"Chỉnh sửa tài khoản — {username}",emailLabel:"Email",phoneLabel:"Số điện thoại",fullNameLabel:"Họ và tên",companyNameLabel:"Tên doanh nghiệp",representativeLabel:"Người đại diện",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",dobLabel:"Ngày tháng năm sinh",addressLabel:"Địa chỉ",reasonLabel:"Ghi chú / Lý do cập nhật (Audit Log)",reasonPlaceholder:"VD: Hỗ trợ người dùng cập nhật thông tin liên hệ",emailRequired:"Email không được để trống.",phoneRequired:"Số điện thoại không được để trống.",dobPastError:"Ngày sinh phải là ngày trong quá khứ.",updateSuccess:"Đã cập nhật thông tin tài khoản.",updateError:"Không thể cập nhật tài khoản."},profile:{pageTitle:"Hồ sơ cá nhân",pageSubtitle:"Cập nhật thông tin liên hệ, ảnh đại diện và tóm tắt học vấn, kinh nghiệm của bạn.",personalInfo:"Thông tin cá nhân",chooseAvatar:"Chọn ảnh đại diện",avatarHint:"Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.",avatarPendingBadge:"Ảnh mới đã chọn — bấm Lưu để cập nhật",dobLabel:"Ngày sinh",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",addressLabel:"Địa chỉ",educationSummary:"Tóm tắt học vấn",experienceSummary:"Tóm tắt kinh nghiệm làm việc",updateSuccess:"Cập nhật hồ sơ cá nhân thành công."},pages:{savedTitle:"Việc làm đã lưu",appsTitle:"Hồ sơ đã ứng tuyển",companyTitle:"Hồ sơ Doanh nghiệp",employerJobsTitle:"Quản lý Tin tuyển dụng",candidatesTitle:"Hồ sơ Ứng viên",talentsTitle:"Kho CV Công khai",moderationTitle:"Kiểm duyệt Tin tuyển dụng",employersTitle:"Quản lý Doanh nghiệp",categoriesTitle:"Quản lý Danh mục động",logsTitle:"Nhật ký Audit Log",trashTitle:"Thùng rác (30 ngày)"}},Ma={common:{loading:"Loading data...",processing:"Processing...",saving:"Saving...",uploading:"Uploading...",exporting:"Exporting...",cancel:"Cancel",close:"Close",confirm:"Confirm",saveChanges:"Save Changes",retry:"Try Again",refresh:"Refresh",reset:"Reset",apply:"Apply",search:"Search",edit:"Edit",delete:"Delete",view:"View",all:"All",noData:"No data available",notUpdated:"Not updated yet.",loadErrorTitle:"Unable to load data",loadErrorMsg:"A server connection error occurred. Please try again.",networkError:"Unable to connect to the server. Please check your network and try again.",unknownError:"An unexpected error occurred.",sessionExpired:"Your session has expired. Please sign in again.",forbidden:"You do not have permission to perform this action.",notFound:"The requested resource was not found.",accountLocked:"Account temporarily locked due to too many failed login attempts.",serverError:"A system error occurred. Please try again later.",closeDialog:"Close dialog",confirmTitle:"Confirm Action",confirmMessage:"Are you sure you want to continue?",reasonTitle:"Provide a Reason",reasonDescription:"Please provide a clear reason. This will be recorded in the system audit log.",reasonLabel:"Reason",reasonPlaceholder:"Enter detailed reason...",reasonRequired:"Please enter a reason before confirming.",reasonMinLength:"Reason must be at least {min} characters.",totalRecords:"Total {total} records",showingRecords:"Showing {start}–{end} of {total} records",paginationAria:"Pagination",prevPage:"Previous page",nextPage:"Next page",emptyTableTitle:"No matching records found",emptyTableDesc:"Try adjusting your filters or adding new data.",switchLanguage:"Switch to Vietnamese (VI)",langCode:"EN",byActor:"by",actions:"Actions",status:"Status",createdAt:"Created",updatedAt:"Updated",negotiable:"Negotiable",millionUnit:"M VND",salaryFrom:"From {min}M VND",salaryTo:"Up to {max}M VND",salaryRange:"{min} – {max}M VND",salarySingle:"{val}M VND",clearFilter:"Clear filter",openOptions:"Toggle suggestions",noMatchingOptions:"No preset match — press Search to filter freely"},roles:{SEEKER:"Job Seeker",EMPLOYER:"Employer",ADMIN:"Administrator",GUEST:"Guest"},gender:{Nam:"Male",Nữ:"Female",Khác:"Other"},jobStatus:{DRAFT:"Draft",PENDING:"Pending Review",APPROVED:"Open",REJECTED:"Rejected",HIDDEN:"Hidden",CLOSED:"Closed"},appStatus:{SUBMITTED:"Submitted",REVIEWING:"Reviewing",ACCEPTED:"Shortlisted",INTERVIEW:"Interview",REJECTED:"Rejected",WITHDRAWN:"Withdrawn"},verificationStatus:{PENDING:"Pending Verification",VERIFIED:"Verified",REJECTED:"Rejected"},nav:{mainAria:"Main navigation",workspaceAria:"Workspace navigation",openMenu:"Open navigation menu",openSidebar:"Open navigation sidebar",closeSidebar:"Close navigation sidebar",jobs:"Jobs",myCvs:"My CVs",savedJobs:"Saved Jobs",myApplications:"Applications",profile:"Profile",trash:"Trash",trash30:"Trash (30 days)",employerWorkspace:"Employer Portal",adminWorkspace:"Admin Console",backToPortal:"Back to Job Portal",notifications:"Notifications",changePassword:"Change Password",logout:"Sign Out",login:"Sign In",register:"Sign Up",registerAccount:"Create Account",employerSectionRecruitment:"Recruitment",employerJobs:"Job Postings",employerCandidates:"Candidates",employerTalents:"Talent Pool",employerSectionCompany:"Company",employerCompany:"Company Profile",adminSectionAnalytics:"Overview & Analytics",adminStats:"System Analytics",adminLogs:"Audit Logs",adminSectionGovernance:"Governance & Moderation",adminModeration:"Job Moderation",adminUsers:"Users",adminEmployers:"Employers",adminCategories:"Categories",footerTagline:"Production-Ready Job Search & Recruitment Platform",footerBuild:"Slate & Corporate Blue Design System · Production Build",forbiddenGuest:"Please sign in to access this area.",forbiddenRole:"You do not have permission to access this area."},accountMenu:{menuAria:"Account menu",seekerProfileGroup:"Profile & JobWeb CV",myProfile:"My Profile",manageCvs:"Manage My CVs",createCv:"Create CV",seekerJobsGroup:"Job Management",jobsForYou:"Jobs for You",newBadge:"New",appliedJobs:"Applied Jobs",savedJobs:"Saved Jobs",personalTrash:"Personal Trash",empRecruitGroup:"Recruitment",empCompanyGroup:"Company Profile",notificationsSupport:"Support & Notifications",accountSecurity:"Account & Security",switchAccount:"Switch Account"},notifications:{drawerAria:"Notifications drawer",title:"Notifications",unreadCount:"{count} unread",unreadLabel:"Unread",markAllRead:"Mark all as read",closeAria:"Close notifications drawer",emptyTitle:"No notifications yet",emptyDesc:"All updates on applications, interview schedules, and moderation will appear here.",loadError:"Unable to load notifications",markAllSuccess:"All notifications marked as read.",markAllError:"Unable to update notification status."},auth:{loginTitle:"Sign In to JobWeb",loginIdentifierLabel:"Email, Phone Number, or Username",loginIdentifierPlaceholder:"e.g. uv@demo.vn or 0900000003",passwordLabel:"Password",rememberMe:"Remember me (7 days)",loginSubmit:"Sign In",loggingIn:"Signing in...",noAccount:"Don't have an account?",registerNow:"Sign up now",registerTitle:"Create a JobWeb Account",roleLabel:"Account Type",roleSeeker:"Job Seeker",roleEmployer:"Employer",usernameLabel:"Username",fullNameLabel:"Full Name",companyNameLabel:"Company Name",taxCodeLabel:"Tax Code",emailLabel:"Email",phoneLabel:"Phone Number",confirmPasswordLabel:"Confirm Password",registerSubmit:"Create Account",registering:"Creating account...",hasAccount:"Already have an account?",loginNow:"Sign in now",changePasswordTitle:"Change Password",currentPasswordLabel:"Current Password",newPasswordLabel:"New Password",confirmNewPasswordLabel:"Confirm New Password",changePasswordSubmit:"Update Password",logoutSuccess:"You have been signed out."},home:{heroEyebrow:"JobWeb · Production Recruitment Portal",heroTitle:"Find career opportunities tailored to you",heroSub:"Discover moderated job openings from verified employers nationwide.",statOpenJobs:"Open Positions",statCompanies:"Hiring Companies",statNew7Days:"New in Last 7 Days",statIndustries:"Active Industries",searchAria:"Search and filter jobs",keywordPlaceholder:"Search by job title, skill, description, or company name...",keywordAria:"Job search keyword",locationLabel:"Location",allLocations:"All locations",industryLabel:"Industry",allIndustries:"All industries",workTypeLabel:"Work Type",allWorkTypes:"All work types",experienceLabel:"Experience",allExperiences:"All experience levels",salaryLabel:"Salary Range",allSalaries:"All salaries",levelLabel:"Job Level",allLevels:"All levels",sortLabel:"Sort by:",sortAria:"Sort results",sortNewest:"Newest",sortSalaryDesc:"Salary: High to Low",sortSalaryAsc:"Salary: Low to High",sortDeadline:"Closing Soon",resetFilters:"Reset Filters",loadingJobs:"Loading job listings...",foundJobs:"Found {total} open jobs",activeFilters:"{count} active filters",emptyTitle:"No matching jobs found",emptyDescFiltered:"No job postings match your current filters. Try a different keyword or reset filters.",emptyDescDefault:"There are currently no open job postings. Please check back later.",loadErrorSummary:"Failed to load job listings",loadErrorTitle:"Unable to load job listings",expiredBadge:"Expired",deadlinePrefix:"Deadline:",viewsSuffix:"views",savedBtn:"Saved",saveBtn:"Save",unsaveTitle:"Remove from saved jobs",saveTitle:"Save job",viewDetail:"View Details",verifiedCompanyTitle:"Verified employer",companyFallback:"Employer",loginToSave:"Please sign in with a Job Seeker account to save jobs.",seekerOnlySave:"Only Job Seeker accounts can save jobs.",unsaveSuccess:"Removed from saved jobs.",saveSuccess:"Job saved to your list.",saveError:"Unable to update saved status."},cv:{pageTitle:"My CVs",pageSubtitle:"Create online CVs with 4 print-ready A4 templates or upload PDF/DOC/DOCX files for quick applications.",uploadBtn:"Upload PDF/DOCX",createBtn:"Create Online CV",emptyTitle:"You have no CVs yet",emptyDesc:"Create a professional online CV with 4 A4 templates or upload an existing PDF/DOCX resume.",emptyCta:"Create Online CV Now",loadErrorTitle:"Unable to load your CVs",onlineBadge:"Online CV",uploadBadge:"Uploaded File",defaultBadge:"Default",publicBadge:"Open to Work",privateBadge:"Private",activeAppsBadge:"{count} active applications",previewAndPrint:"Preview & Print A4",editBtn:"Edit",viewDownloadFile:"View / Download",replaceFile:"Replace File",setDefault:"Set Default",turnOffPublic:"Set Private",turnOnPublic:"Open to Work",tplBasic:"Classic",tplBasicDesc:"Clean and structured",tplVibrant:"Vibrant",tplVibrantDesc:"Bold blue header",tplNature:"Nature",tplNatureDesc:"Fresh two-column",tplElegant:"Elegant",tplElegantDesc:"Minimalist & refined",previewTitle:"CV Preview — {title}",chooseTemplate:"Template:",saveTemplate:"Save Template",printPdfA4:"Print / Export PDF (A4)",printPdf:"Print / Export PDF",secObjective:"Career Objective",secExperience:"Work Experience",secEducation:"Education",secSkills:"Professional Skills",secSkillsShort:"Skills",secContact:"Contact",snapshotSuffix:"(Application Snapshot)",snapshotMissing:"CV snapshot data is unavailable.",snapshotFileUnavailable:"Attached CV file is no longer available.",avatarLabel:"CV Portrait Photo",chooseAvatar:"Choose Photo",removeAvatar:"Remove Photo",avatarHint:"JPG, PNG, or WebP format. Maximum 3MB.",avatarTypeError:"Only JPG, PNG, or WebP images are allowed.",avatarSizeError:"Image size must not exceed 3MB.",avatarPending:"New photo will be uploaded on save",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",dobLabel:"Date of Birth",dobPastError:"Date of birth must be in the past."},applications:{interviewBoxTitle:"Interview Schedule",interviewTime:"Date & Time",interviewLocation:"Location / Link",timelineEmpty:"No status history recorded yet."},adminStats:{pageTitle:"System Analytics",heading:"System Analytics & Reports",subtitle:"Monitor platform KPIs, acceptance & interview rates, 12-month trends, and export CSV / PDF reports.",printPdf:"Print PDF",exportCsv:"Export CSV (Excel)",periodLabel:"Quick Period",period7D:"Last 7 days",period30D:"Last 30 days",period90D:"Last 90 days",period12M:"Last 12 months",periodThisMonth:"This month",periodThisQuarter:"This quarter",periodThisYear:"This year",periodLastYear:"Last year",periodAll:"All time",fromDateLabel:"From date (optional)",toDateLabel:"To date (optional)",overviewTitle:"System Overview",overviewSub:"Recruitment activity & application processing summary ({from} → {to}).",activeJobRateLabel:"Active Job Posting Rate",activeJobRateSub:"{active}/{total} jobs",interviewRateLabel:"Interview Invitation Rate",interviewRateSub:"{interview}/{total} apps",avgAppsLabel:"Avg. Applications per Job",avgAppsSub:"apps / job",monthlyActivityTitle:"Monthly Recruitment Activity",seriesJobsPosted:"Jobs Posted",seriesJobsApproved:"Approved Jobs",seriesAppsSubmitted:"Applications",seriesAppsAccepted:"Shortlisted",seriesAppsInterview:"Interviews",seriesSeekers:"Job Seekers",seriesEmployers:"Employers",detailSectionTitle:"Interactive Metric Breakdown",detailSectionSub:"Click any KPI card below to open its dedicated analytics tab.",viewDetailHint:"Details →",backToOverview:"Back to overview",detailHeading:"Detailed Analytics",detailSub:"Deep-dive analysis for: {metric}",dataCategoryLabel:"Data Category",catAll:"All",catUsers:"Users",catJobs:"Job Postings",catApplications:"Applications",catConversion:"Acceptance / Interview Rate",tabUsersBarTitle:"Monthly User Growth",tabUsersPieTitle:"Account Role Distribution",tabUsersPieCenter:"Accounts",tabJobsBarTitle:"Monthly Job Postings",tabJobsPieTitle:"Job Status Breakdown",tabAppsBarTitle:"Monthly Applications & Interviews",tabAppsPieTitle:"Application Status Breakdown",tabConvBarTitle:"Monthly Application Conversion Funnel",tabConvPieTitle:"Acceptance & Interview Breakdown",kpiUsers:"Total New Users",kpiUsersSub:"{seekers} Seekers · {employers} Employers ({verified} verified)",kpiJobs:"Total Job Postings",kpiJobsSub:"{approved} open · {pending} pending",kpiApps:"Total Applications",kpiAppsSub:"{accepted} shortlisted · {interview} interviews",kpiRates:"Acceptance / Interview Rate",kpiRatesSub:"Range: {from} → {to}",trendTitle:"12-Month Jobs & Applications Trend",trendUnit:"Unit: monthly record count",jobBreakdownTitle:"Job Status Breakdown",jobBreakdownCenter:"Jobs",appBreakdownTitle:"Application Status Breakdown",appBreakdownCenter:"Applications",invalidFromDate:"Start date cannot be later than end date.",invalidToDate:"End date must be on or after start date.",loadErrorTitle:"Unable to load analytics data",exportSuccess:"Downloaded UTF-8 CSV report for Excel.",exportError:"Unable to export CSV statistics."},adminUsers:{pageTitle:"User Management",subtitle:"Search, edit, lock/unlock, and soft-delete user accounts across the platform (automatically logged).",searchPlaceholder:"Search by username, email, phone, full name, company...",allRoles:"All roles",allStatuses:"All statuses",statusActive:"Active",statusLocked:"Locked",colAccount:"Account",colRole:"Role",colStatus:"Status",colCreatedAt:"Created At",currentLoginBadge:"Current Session",lockBtn:"Lock",unlockBtn:"Unlock",softDeleteTitle:"Move to Trash (30 days)",emptyTitle:"No matching accounts found",emptyDesc:"Try adjusting your keyword or role/status filters.",loadErrorTitle:"Unable to load user list",editModalTitle:"Edit Account — {username}",emailLabel:"Email",phoneLabel:"Phone Number",fullNameLabel:"Full Name",companyNameLabel:"Company Name",representativeLabel:"Representative",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",dobLabel:"Date of Birth",addressLabel:"Address",reasonLabel:"Note / Update Reason (Audit Log)",reasonPlaceholder:"e.g. Assisted user in updating contact details",emailRequired:"Email is required.",phoneRequired:"Phone number is required.",dobPastError:"Date of birth must be in the past.",updateSuccess:"Account details updated.",updateError:"Unable to update account."},profile:{pageTitle:"My Profile",pageSubtitle:"Update your contact details, profile photo, and education/experience summary.",personalInfo:"Personal Information",chooseAvatar:"Choose Avatar",avatarHint:"JPG, PNG, or WebP format. Maximum 3MB.",avatarPendingBadge:"New photo selected — click Save Changes to upload",dobLabel:"Date of Birth",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",addressLabel:"Address",educationSummary:"Education Summary",experienceSummary:"Experience Summary",updateSuccess:"Profile updated successfully."},pages:{savedTitle:"Saved Jobs",appsTitle:"My Applications",companyTitle:"Company Profile",employerJobsTitle:"Job Postings",candidatesTitle:"Candidate Applications",talentsTitle:"Public Talent Pool",moderationTitle:"Job Moderation",employersTitle:"Employer Management",categoriesTitle:"Dynamic Categories",logsTitle:"Audit Logs",trashTitle:"Trash (30 days)"}},ht="jobweb_lang",Qt=Object.freeze(["vi","en"]),vt=Object.freeze({vi:Na,en:Ma}),Da=Object.freeze({"công nghệ thông tin":"Information Technology","tài chính - ngân hàng":"Finance & Banking","thiết kế & sản phẩm":"Design & Product","marketing & truyền thông":"Marketing & Communications","hà nội":"Hanoi","tp. hồ chí minh":"Ho Chi Minh City","đà nẵng":"Da Nang","làm việc từ xa":"Remote","toàn thời gian":"Full-time","bán thời gian":"Part-time",hybrid:"Hybrid","thực tập":"Internship","thực tập sinh":"Intern","nhân viên (junior)":"Junior","chuyên viên (middle)":"Middle","trưởng nhóm (senior)":"Senior","không yêu cầu":"No experience required","chưa yêu cầu":"No experience required","dưới 1 năm":"Under 1 year","1-2 năm":"1-2 years","2 năm":"2 years","2-3 năm":"2-3 years","3-5 năm":"3-5 years","trên 5 năm":"Over 5 years","dưới 10 triệu":"Under 10M VND","10 - 20 triệu":"10M - 20M VND","20 - 30 triệu":"20M - 30M VND","30 - 50 triệu":"30M - 50M VND","trên 50 triệu":"Over 50M VND"});function Pa(){if(typeof document>"u"||!document.cookie)return"vi";const e=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(`${ht}=`));if(!e)return"vi";const a=decodeURIComponent(e.slice(ht.length+1)).toLowerCase();return Qt.includes(a)?a:"vi"}function Ra(e){typeof document>"u"||(document.cookie=`${ht}=${encodeURIComponent(e)}; path=/; max-age=31536000; SameSite=Lax`)}let ye=Pa();const gt=new Set;function Zt(){typeof document<"u"&&document.documentElement&&(document.documentElement.lang=ye)}Zt();function bt(e,a){if(!e||!a)return;const n=String(a).split(".");let o=e;for(const s of n)if(o&&typeof o=="object"&&s in o)o=o[s];else return;return typeof o=="string"?o:void 0}function Le(){return ye}function Va(e){const a=String(e).toLowerCase();return!Qt.includes(a)||a===ye||(ye=a,Ra(ye),Zt(),gt.forEach(n=>{try{n(ye)}catch{}})),ye}function ea(){return Va(ye==="vi"?"en":"vi")}function Ia(e){return gt.add(e),()=>gt.delete(e)}function i(e,a=null){const n=bt(vt[ye],e)??bt(vt.vi,e)??e;return!a||typeof a!="object"?n:n.replace(/\{([a-zA-Z0-9_]+)\}/g,(o,s)=>a[s]!==void 0&&a[s]!==null?String(a[s]):"")}function Ne(e){if(!e)return"";if(ye==="vi")return String(e);const a=String(e).trim().toLowerCase();return Da[a]||String(e)}function Ve(e){return i(`roles.${e||"GUEST"}`)}function ta(e){return i(`appStatus.${e}`)}function Me(e){var a;return e?bt((a=vt[ye])==null?void 0:a.gender,e)||String(e):""}const Ha={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function t(e){return e==null?"":String(e).replace(/[&<>"']/g,a=>Ha[a])}function Ee(e){if(!e||typeof e!="string")return"";const a=e.trim();if(!a)return"";if(a.startsWith("/uploads/")&&!a.includes(".."))return a;try{const n=new URL(a,window.location.origin);if(n.protocol==="http:"||n.protocol==="https:")return n.href}catch{return""}return""}function j(e,a=document){return a.querySelector(e)}function Xe(e,a=document){return Array.from(a.querySelectorAll(e))}function Z(e,a,n,o){const s=l=>{const m=l.target;if(!(m instanceof Element))return;const r=m.closest(n);r&&(e instanceof Node&&!e.contains(r)||o(l,r))};return e.addEventListener(a,s),()=>e.removeEventListener(a,s)}function _(e={}){const a=typeof e=="number"?{variant:"lines",count:e}:e||{},{variant:n="cards",count:o=3}=a,s=Array.from({length:Math.max(1,Number(o)||3)});return n==="table"?`
      <div class="table-card" aria-busy="true" aria-label="Đang tải dữ liệu">
        <div class="card-body flex-col gap-3">
          ${s.map(()=>`
            <div class="flex items-center gap-4">
              <div class="skeleton skeleton-line" style="flex: 2"></div>
              <div class="skeleton skeleton-line" style="flex: 1"></div>
              <div class="skeleton skeleton-line" style="flex: 1"></div>
              <div class="skeleton skeleton-line" style="width: 84px"></div>
            </div>
          `).join("")}
        </div>
      </div>
    `:n==="lines"?`
      <div class="flex-col gap-2" aria-busy="true" aria-label="Đang tải dữ liệu">
        ${s.map((l,m)=>`<div class="skeleton ${m===0?"skeleton-title":"skeleton-line"}"></div>`).join("")}
      </div>
    `:`
    <div class="grid-3" aria-busy="true" aria-label="Đang tải dữ liệu">
      ${s.map(()=>`
        <div class="skeleton-card">
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line-sm"></div>
        </div>
      `).join("")}
    </div>
  `}function ke({iconName:e="inbox",title:a=i("common.noData"),description:n="",ctaLabel:o="",ctaAction:s=""}={}){return`
    <div class="state-box" role="status">
      <div class="state-icon">${g(e,"icon-lg")}</div>
      <div class="state-title">${t(a)}</div>
      ${n?`<p class="state-description">${t(n)}</p>`:""}
      ${o?`<div class="state-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="${t(s)}">
                ${t(o)}
              </button>
            </div>`:""}
    </div>
  `}function ie({title:e=i("common.loadErrorTitle"),message:a=i("common.loadErrorMsg"),retryAction:n="retry",retryAttr:o="",retryLabel:s=i("common.retry")}={}){const l=typeof o=="string"?o.trim():"",m=/^data-[a-z0-9-]+="[a-z0-9_-]+"$/i.test(l)?l:`data-action="${t(n)}"`;return`
    <div class="state-box state-box-error" role="alert">
      <div class="state-icon">${g("alertCircle","icon-lg")}</div>
      <div class="state-title">${t(e)}</div>
      <p class="state-description">${t(a)}</p>
      <div class="state-actions">
        <button type="button" class="btn btn-secondary btn-sm" ${m}>
          ${g("refreshCw","icon-sm")}
          <span>${t(s)}</span>
        </button>
      </div>
    </div>
  `}function Q(e,a,n=i("common.processing")){e&&(a?(e.dataset.originalHtml||(e.dataset.originalHtml=e.innerHTML),e.disabled=!0,e.setAttribute("aria-busy","true"),e.innerHTML=`<span class="btn-spinner" aria-hidden="true"></span><span>${t(n)}</span>`):(e.disabled=!1,e.removeAttribute("aria-busy"),e.dataset.originalHtml&&(e.innerHTML=e.dataset.originalHtml,delete e.dataset.originalHtml)))}function ue(e){Xe(".is-invalid",e).forEach(a=>a.classList.remove("is-invalid")),Xe(".form-error",e).forEach(a=>{a.textContent=""})}function ae(e,a){ue(e),Object.entries(a||{}).forEach(([n,o])=>{const s=e.querySelector(`[name="${CSS.escape(n)}"]`);s&&s.classList.add("is-invalid");const l=e.querySelector(`[data-error-for="${CSS.escape(n)}"]`);l&&(l.textContent=o,l.classList.remove("hidden"))})}const aa="/api/v1";class be extends Error{constructor(a,n,o=null,s=null){super(n||i("common.unknownError")),this.name="ApiError",this.status=a,this.errors=o,this.payload=s}}let na=()=>null,sa=()=>{},ia=()=>{},Ge=null;function qa({getToken:e,setToken:a,onUnauthorized:n}){na=e,sa=a,ia=n}async function oa(){return Ge||(Ge=(async()=>{try{const e=await fetch(`${aa}/auth/refresh`,{method:"POST",credentials:"include",headers:{Accept:"application/json"}});if(!e.ok)return null;const a=await ra(e),n=(a==null?void 0:a.data)||null,o=(n==null?void 0:n.accessToken)||null;return o&&sa(o,(n==null?void 0:n.user)||null),o}catch{return null}finally{Ge=null}})(),Ge)}async function ra(e){if(!(e.headers.get("content-type")||"").includes("application/json"))return null;try{return await e.json()}catch{return null}}function Oa(e,a){const n=e.startsWith("http")?e:`${aa}${e.startsWith("/")?e:`/${e}`}`;if(!a||typeof a!="object")return n;const o=new URLSearchParams;Object.entries(a).forEach(([l,m])=>{m!=null&&m!==""&&o.append(l,String(m))});const s=o.toString();return s?`${n}${n.includes("?")?"&":"?"}${s}`:n}async function Fe(e,a={}){const{method:n="GET",body:o,params:s,headers:l={},skipAuth:m=!1,_retried:r=!1}=a,E=Oa(e,s),k={Accept:"application/json","Accept-Language":Le(),...l};if(!m){const v=na();v&&(k.Authorization=`Bearer ${v}`)}let $;o!=null&&(o instanceof FormData?$=o:(k["Content-Type"]="application/json",$=JSON.stringify(o)));let b;try{b=await fetch(E,{method:n,headers:k,body:$,credentials:"include"})}catch{throw new be(0,i("common.networkError"))}if(b.status===401&&!r&&!m&&!e.includes("/auth/login")&&!e.includes("/auth/refresh")){if(await oa())return Fe(e,{...a,_retried:!0});ia()}const T=await ra(b);if(!b.ok){const v=(T==null?void 0:T.message)||(b.status===401?i("common.sessionExpired"):b.status===403?i("common.forbidden"):b.status===404?i("common.notFound"):b.status===423?i("common.accountLocked"):i("common.serverError"));throw new be(b.status,v,(T==null?void 0:T.errors)||null,T)}return{data:T&&"data"in T?T.data:T,meta:(T==null?void 0:T.meta)||null,message:(T==null?void 0:T.message)||""}}const I={get:(e,a,n={})=>Fe(e,{...n,method:"GET",params:a}),post:(e,a,n={})=>Fe(e,{...n,method:"POST",body:a}),put:(e,a,n={})=>Fe(e,{...n,method:"PUT",body:a}),patch:(e,a,n={})=>Fe(e,{...n,method:"PATCH",body:a}),delete:(e,a={})=>Fe(e,{...a,method:"DELETE"})},M=Object.freeze({GUEST:"GUEST",SEEKER:"SEEKER",EMPLOYER:"EMPLOYER",ADMIN:"ADMIN"}),se={user:null,accessToken:null,initialized:!1},Ba=new Set;function rt(){const e=oe();Ba.forEach(a=>{try{a(e)}catch{}})}function oe(){var e;return{user:se.user,accessToken:se.accessToken,role:((e=se.user)==null?void 0:e.role)||M.GUEST,isAuthenticated:!!(se.user&&se.accessToken),initialized:se.initialized}}function Ua(){var e;return((e=se.user)==null?void 0:e.role)||M.GUEST}function $t(e,a=se.user){se.accessToken=e||null,se.user=a||null,se.initialized=!0,rt()}function la(e){se.user&&(se.user={...se.user,...e},rt())}function xt(){se.accessToken=null,se.user=null,se.initialized=!0,rt()}async function ja(){return se.initialized||(await oa(),se.initialized=!0,rt()),oe()}function ca(e){switch(e){case M.ADMIN:return"/admin/stats";case M.EMPLOYER:return"/employer/jobs";case M.SEEKER:return"/";default:return"/"}}qa({getToken:()=>se.accessToken,setToken:(e,a)=>$t(e,a||se.user),onUnauthorized:()=>xt()});function Fa(e){const a=[],n=e.replace(/\/+$/,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/:([a-zA-Z0-9_]+)/g,(s,l)=>(a.push(l),"([^/]+)"));return{regex:new RegExp(`^${n||"/"}$`),paramNames:a}}function Ja(e){const a=(e||"#/").replace(/^#/,""),[n="/",o=""]=a.split("?"),s=n.startsWith("/")?n:`/${n}`;return{path:s.length>1?s.replace(/\/+$/,""):s,query:new URLSearchParams(o)}}function Ka({routes:e=[],onNotFound:a,onForbidden:n}={}){const o=e.map(b=>({...b,...Fa(b.path)}));let s=null,l="/";function m(b){for(const T of o){const v=T.regex.exec(b);if(v){const u={};return T.paramNames.forEach((c,f)=>{u[c]=decodeURIComponent(v[f+1])}),{route:T,params:u}}}return null}function r(b,{replace:T=!1}={}){const v=String(b||"/").replace(/^#/,""),u=`#${v.startsWith("/")?v:`/${v}`}`;if(window.location.hash===u){E();return}T?window.location.replace(u):window.location.hash=u}function E(){if(typeof s=="function"){try{s()}catch{}s=null}const{path:b,query:T}=Ja(window.location.hash);l=b;const v=m(b);if(!v){a?s=a({path:b,query:T,navigate:r})||null:r("/",{replace:!0});return}const{route:u,params:c}=v,f=Ua();if(!(u.roles||[M.GUEST,M.SEEKER,M.EMPLOYER,M.ADMIN]).includes(f)){n&&n({route:u,role:f,path:b,navigate:r});const h=ca(f);h!==b&&r(h,{replace:!0});return}const p=u.render({path:b,params:c,query:T,role:f,route:u,navigate:r});typeof p=="function"&&(s=p)}function k(){window.addEventListener("hashchange",E),window.location.hash||window.location.replace("#/"),E()}function $(){window.removeEventListener("hashchange",E)}return{start:k,stop:$,navigate:r,resolve:E,getCurrentPath:()=>l}}const Nt={success:{iconName:"checkCircle",defaultTitle:"Thành công"},error:{iconName:"alertCircle",defaultTitle:"Có lỗi xảy ra"},warning:{iconName:"alertTriangle",defaultTitle:"Lưu ý"},info:{iconName:"info",defaultTitle:"Thông báo"}};function Ga(){let e=document.getElementById("toast-root");return e||(e=document.createElement("div"),e.id="toast-root",e.className="toast-container",e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),document.body.appendChild(e)),e}function Ze({type:e="info",title:a,message:n,duration:o=4e3}={}){const s=Ga(),l=Nt[e]||Nt.info,m=document.createElement("div");m.className=`toast toast-${e}`,m.setAttribute("role",e==="error"?"alert":"status"),m.innerHTML=`
    <span class="toast-icon">${g(l.iconName)}</span>
    <div class="toast-body">
      <div class="toast-title">${t(a||l.defaultTitle)}</div>
      ${n?`<div class="toast-message">${t(n)}</div>`:""}
    </div>
    <button type="button" class="toast-close" aria-label="Đóng thông báo">
      ${g("x","icon-sm")}
    </button>
  `;let r=null;const E=()=>{r&&clearTimeout(r),m.remove()},k=m.querySelector(".toast-close");return k&&k.addEventListener("click",E),s.appendChild(m),o>0&&(r=setTimeout(E,o)),E}const P={success:(e,a)=>Ze({type:"success",title:a,message:e}),error:(e,a)=>Ze({type:"error",title:a,message:e}),warning:(e,a)=>Ze({type:"warning",title:a,message:e}),info:(e,a)=>Ze({type:"info",title:a,message:e})};function Wa(e){return e?e.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"U"}function da(e,a="U"){const n=Ee(e==null?void 0:e.avatarUrl);return n?`<span class="user-avatar has-img"><img src="${t(n)}" alt="${t(a)}" /></span>`:`<span class="user-avatar">${t(Wa(a))}</span>`}function za(e){return e===M.EMPLOYER?[{type:"group",id:"emp-recruit",iconName:"briefcase",label:i("accountMenu.empRecruitGroup"),expanded:!0,children:[{path:"/employer/jobs",label:i("nav.employerJobs")},{path:"/employer/candidates",label:i("nav.employerCandidates")},{path:"/employer/talents",label:i("nav.employerTalents")}]},{type:"group",id:"emp-company",iconName:"building",label:i("accountMenu.empCompanyGroup"),expanded:!0,children:[{path:"/employer/company",label:i("nav.employerCompany")},{path:"/trash",label:i("nav.trash30")}]}]:e===M.ADMIN?[{type:"group",id:"admin-analytics",iconName:"barChart",label:i("nav.adminSectionAnalytics"),expanded:!0,children:[{path:"/admin/stats",label:i("nav.adminStats")},{path:"/admin/logs",label:i("nav.adminLogs")}]},{type:"group",id:"admin-gov",iconName:"shield",label:i("nav.adminSectionGovernance"),expanded:!0,children:[{path:"/admin/moderation",label:i("nav.adminModeration")},{path:"/admin/users",label:i("nav.adminUsers")},{path:"/admin/employers",label:i("nav.adminEmployers")},{path:"/admin/categories",label:i("nav.adminCategories")},{path:"/trash",label:i("nav.trash30")}]}]:[{type:"group",id:"seeker-profile",iconName:"fileText",label:i("accountMenu.seekerProfileGroup"),expanded:!0,children:[{path:"/seeker/profile",label:i("accountMenu.myProfile")},{path:"/seeker/cvs",label:i("accountMenu.manageCvs")}]},{type:"link",path:"/seeker/cvs?action=create",iconName:"edit",label:i("accountMenu.createCv")},{type:"group",id:"seeker-jobs",iconName:"briefcase",label:i("accountMenu.seekerJobsGroup"),expanded:!0,children:[{path:"/",label:i("accountMenu.jobsForYou"),badge:i("accountMenu.newBadge")},{path:"/seeker/applications",label:i("accountMenu.appliedJobs")},{path:"/seeker/saved",label:i("accountMenu.savedJobs")},{path:"/trash",label:i("accountMenu.personalTrash")}]}]}function pa(e,a,{prefix:n="dt"}={}){const s=za(e).map(m=>{if(m.type==="link"){const $=a===m.path.split("?")[0]&&m.path.indexOf("?")===-1;return`
          <a
            href="#${t(m.path)}"
            class="acc-item acc-item-top ${$?"is-active":""}"
            data-acc-nav="${t(m.path)}"
          >
            <span class="acc-item-ic">${g(m.iconName,"icon-sm")}</span>
            <span class="acc-item-tx">${t(m.label)}</span>
          </a>
        `}const r=`${n}-acc-grp-${m.id}`,E=m.children.some($=>$.path===a),k=m.expanded||E;return`
        <div class="acc-group ${k?"is-open":""}" data-acc-group="${t(r)}">
          <button
            type="button"
            class="acc-group-btn"
            data-acc-group-toggle="${t(r)}"
            aria-expanded="${k?"true":"false"}"
            aria-controls="${t(r)}"
          >
            <span class="acc-item-ic">${g(m.iconName,"icon-sm")}</span>
            <span class="acc-item-tx">${t(m.label)}</span>
            <span class="acc-group-caret">${g("chevronDown","icon-sm")}</span>
          </button>
          <ul class="acc-sublist" id="${t(r)}" ${k?"":"hidden"}>
            ${m.children.map($=>`
              <li>
                <a
                  href="#${t($.path)}"
                  class="acc-subitem ${a===$.path?"is-active":""}"
                  data-acc-nav="${t($.path)}"
                >
                  <span class="acc-dot" aria-hidden="true"></span>
                  <span>${t($.label)}</span>
                  ${$.badge?`<span class="acc-new-badge">${t($.badge)}</span>`:""}
                </a>
              </li>
            `).join("")}
          </ul>
        </div>
      `}).join(""),l=`
    <div class="acc-divider"></div>
    <button type="button" class="acc-item acc-item-top" data-acc-action="notifications">
      <span class="acc-item-ic">${g("bell","icon-sm")}</span>
      <span class="acc-item-tx">${t(i("accountMenu.notificationsSupport"))}</span>
      <span class="acc-unread-pill" data-notif-badge hidden></span>
    </button>
    <button type="button" class="acc-item acc-item-top" data-acc-action="change-password">
      <span class="acc-item-ic">${g("key","icon-sm")}</span>
      <span class="acc-item-tx">${t(i("accountMenu.accountSecurity"))}</span>
    </button>
    <button type="button" class="acc-item acc-item-top" data-acc-action="switch-account">
      <span class="acc-item-ic">${g("userPlus","icon-sm")}</span>
      <span class="acc-item-tx">${t(i("accountMenu.switchAccount"))}</span>
    </button>
    <button type="button" class="acc-item acc-item-top acc-item-danger" data-acc-action="logout">
      <span class="acc-item-ic">${g("logOut","icon-sm")}</span>
      <span class="acc-item-tx">${t(i("nav.logout"))}</span>
    </button>
  `;return`${s}${l}`}function ua({user:e,role:a,activePath:n="/"}={}){const o=(e==null?void 0:e.fullName)||(e==null?void 0:e.username)||Ve(a);return`
    <div class="acc-menu-wrap" data-acc-wrap>
      <button
        type="button"
        class="acc-trigger"
        data-acc-toggle
        aria-haspopup="true"
        aria-expanded="false"
        aria-label="${t(i("accountMenu.menuAria"))}"
      >
        ${da(e,o)}
        <span class="acc-trigger-name">${t(o)}</span>
        <span class="acc-trigger-caret">${g("chevronDown","icon-sm")}</span>
      </button>

      <div class="acc-popover" data-acc-popover role="menu" hidden>
        <div class="acc-popover-arrow" aria-hidden="true"></div>
        <div class="acc-popover-scroll">
          ${pa(a,n,{prefix:"dt"})}
        </div>
      </div>
    </div>
  `}function _a({user:e,role:a,activePath:n="/"}={}){const o=(e==null?void 0:e.fullName)||(e==null?void 0:e.username)||Ve(a);return`
    <div class="acc-mobile-card">
      <div class="acc-mobile-user">
        ${da(e,o)}
        <div class="min-w-0">
          <div class="font-semibold truncate" style="color: var(--tx);">${t(o)}</div>
          <div class="text-xs text-muted truncate">${t(Ve(a))}${e!=null&&e.email?` · ${t(e.email)}`:""}</div>
        </div>
      </div>
      <div class="acc-mobile-tree">
        ${pa(a,n,{prefix:"mb"})}
      </div>
    </div>
  `}function ma(e,{onNavigate:a,onOpenNotifications:n,onOpenChangePassword:o,onSwitchAccount:s,onLogout:l,onBeforeAction:m}={}){if(!e)return()=>{};const r=()=>{e.querySelectorAll("[data-acc-popover]").forEach(b=>{b.hidden=!0}),e.querySelectorAll("[data-acc-toggle]").forEach(b=>{b.setAttribute("aria-expanded","false"),b.classList.remove("is-open")})},E=b=>{const T=b.target instanceof Element?b.target:null;if(!T)return;const v=T.closest("[data-acc-toggle]");if(v&&e.contains(v)){b.stopPropagation();const d=v.closest("[data-acc-wrap]"),p=d==null?void 0:d.querySelector("[data-acc-popover]");if(!p)return;const h=p.hidden;r(),p.hidden=!h,v.setAttribute("aria-expanded",String(h)),v.classList.toggle("is-open",h);return}const u=T.closest("[data-acc-group-toggle]");if(u&&e.contains(u)){b.stopPropagation();const d=u.getAttribute("data-acc-group-toggle"),p=d?e.querySelector(`#${CSS.escape(d)}`):null,h=u.closest(".acc-group");if(p){const w=p.hidden;p.hidden=!w,u.setAttribute("aria-expanded",String(w)),h==null||h.classList.toggle("is-open",w)}return}const c=T.closest("[data-acc-nav]");if(c&&e.contains(c)){b.preventDefault();const d=c.getAttribute("data-acc-nav");r(),typeof m=="function"&&m(),d&&typeof a=="function"&&a(d);return}const f=T.closest("[data-acc-action]");if(f&&e.contains(f)){const d=f.getAttribute("data-acc-action");r(),typeof m=="function"&&m(),d==="notifications"&&n&&n(),d==="change-password"&&o&&o(),d==="switch-account"&&s&&s(),d==="logout"&&l&&l()}},k=b=>{const T=b.target instanceof Element?b.target:null;(!T||!T.closest("[data-acc-wrap]"))&&r()},$=b=>{b.key==="Escape"&&r()};return e.addEventListener("click",E),document.addEventListener("click",k),document.addEventListener("keydown",$),()=>{e.removeEventListener("click",E),document.removeEventListener("click",k),document.removeEventListener("keydown",$)}}let _e=0,nt=null;function Xa(e){if(!e)return"";const a=new Date(e);return Number.isNaN(a.getTime())?String(e):new Intl.DateTimeFormat(Le()==="en"?"en-US":"vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function Ya(e){return e?e.includes("INTERVIEW")?"calendar":e.includes("REJECTED")?"alertCircle":e.includes("ACCEPTED")||e.includes("VERIFIED")?"checkCircle":e.includes("APPLICATION")?"send":e.includes("JOB")?"briefcase":"bell":"bell"}function ft(e){_e=Math.max(0,Number(e)||0),document.querySelectorAll("[data-notif-badge]").forEach(n=>{_e>0?(n.textContent=_e>99?"99+":String(_e),n.hidden=!1):(n.textContent="",n.hidden=!0)})}async function ha(){var a;const{isAuthenticated:e}=oe();if(!e)return ft(0),0;try{const n=await I.get("/notifications"),o=((a=n==null?void 0:n.data)==null?void 0:a.unreadCount)??0;return ft(o),o}catch{return _e}}function Re(){typeof nt=="function"&&(nt(),nt=null)}function it({onNavigate:e}={}){Re();const a=document.createElement("div");a.className="notif-drawer-backdrop",a.setAttribute("data-notif-overlay","true"),a.innerHTML=`
    <aside class="notif-drawer" role="dialog" aria-modal="true" aria-label="${t(i("notifications.drawerAria"))}">
      <div class="notif-drawer-header">
        <div class="flex items-center gap-2">
          ${g("bell","icon-sm")}
          <h3>${t(i("notifications.title"))}</h3>
          <span class="badge badge-blue" data-notif-drawer-count hidden>0</span>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-notif-action="read-all"
            hidden
          >
            ${t(i("notifications.markAllRead"))}
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-icon"
            data-notif-action="close"
            aria-label="${t(i("notifications.closeAria"))}"
          >
            ${g("x")}
          </button>
        </div>
      </div>
      <div class="notif-drawer-body" data-notif-body>
        ${_(4)}
      </div>
    </aside>
  `,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("is-open"));const n=a.querySelector("[data-notif-body]"),o=a.querySelector("[data-notif-drawer-count]"),s=a.querySelector('[data-notif-action="read-all"]');let l=[],m=0;const r=()=>{if(ft(m),o instanceof HTMLElement&&(o.textContent=`${m} chưa đọc`,o.hidden=m===0),s instanceof HTMLElement&&(s.hidden=m===0),!!n){if(l.length===0){n.innerHTML=ke({iconName:"bell",title:"Chưa có thông báo nào",description:"Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây."});return}n.innerHTML=`
      <div class="notif-list">
        ${l.map(T=>`
          <button
            type="button"
            class="notif-item ${T.read?"":"is-unread"}"
            data-notif-item-id="${t(T.id)}"
            data-notif-url="${t(T.referenceUrl||"")}"
          >
            <span class="notif-item-icon">${g(Ya(T.type),"icon-sm")}</span>
            <span class="notif-item-body">
              <span class="notif-item-title">${t(T.title)}</span>
              <span class="notif-item-content">${t(T.content)}</span>
              <span class="notif-item-time">${t(Xa(T.createdAt))}</span>
            </span>
            ${T.read?"":'<span class="notif-unread-dot" aria-label="Chưa đọc"></span>'}
          </button>
        `).join("")}
      </div>
    `}},E=async()=>{var T,v;n&&(n.innerHTML=_(4));try{const u=await I.get("/notifications");l=((T=u==null?void 0:u.data)==null?void 0:T.items)||[],m=((v=u==null?void 0:u.data)==null?void 0:v.unreadCount)??0,r()}catch(u){n&&(n.innerHTML=ie({title:"Không thể tải danh sách thông báo",message:(u==null?void 0:u.message)||"Vui lòng thử lại sau.",retryAttr:'data-notif-action="retry"'}))}},k=T=>{T.target===a&&Re()},$=T=>{T.key==="Escape"&&Re()},b=Z(a,"click","[data-notif-action], [data-notif-item-id]",async(T,v)=>{const u=v.getAttribute("data-notif-action");if(u==="close"){Re();return}if(u==="retry"){E();return}if(u==="read-all"){const f=v instanceof HTMLButtonElement?v:null;Q(f,!0,"Đang xử lý...");try{await I.patch("/notifications/read-all"),l=l.map(d=>({...d,read:!0})),m=0,r(),P.success("Đã đánh dấu tất cả thông báo là đã đọc.")}catch(d){P.error((d==null?void 0:d.message)||"Không thể cập nhật trạng thái thông báo.")}finally{Q(f,!1)}return}const c=v.getAttribute("data-notif-item-id");if(c){const f=l.find(p=>String(p.id)===String(c));f&&!f.read&&(f.read=!0,m=Math.max(0,m-1),r(),I.patch(`/notifications/${c}/read`).catch(()=>{}));const d=v.getAttribute("data-notif-url");if(Re(),d&&typeof e=="function"){const p=d.replace(/^#/,"").split("?")[0];e(p||"/")}}});a.addEventListener("click",k),document.addEventListener("keydown",$),nt=()=>{b(),a.removeEventListener("click",k),document.removeEventListener("keydown",$),a.remove()},E()}const Je=[];function Qa(){let e=document.getElementById("modal-root");return e||(e=document.createElement("div"),e.id="modal-root",document.body.appendChild(e)),e}function Mt(){document.body.style.overflow=Je.length>0?"hidden":""}function Za(e){if(e.key!=="Escape")return;const a=Je[Je.length-1];a&&a.closeOnEsc&&(e.preventDefault(),a.close())}document.addEventListener("keydown",Za);class pe{constructor({title:a="",content:n="",footer:o="",size:s="md",closeOnBackdrop:l=!0,closeOnEsc:m=!0,onClose:r=null}={}){this.title=a,this.content=n,this.footer=o,this.size=s,this.closeOnBackdrop=l,this.closeOnEsc=m,this.onClose=r,this.backdropEl=null,this.dialogEl=null,this.isClosed=!1}open(){var m;const a=Qa(),n=document.createElement("div");n.className="modal-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true");const o=this.size&&this.size!=="md"?`modal-${this.size}`:"";n.innerHTML=`
      <div class="modal-dialog ${o}">
        <div class="modal-header">
          <h3 class="modal-title">${t(this.title)}</h3>
          <button type="button" class="btn btn-ghost btn-icon" data-modal-close aria-label="${t(i("common.closeDialog"))}">
            ${g("x")}
          </button>
        </div>
        <div class="modal-body">${this.content}</div>
        ${this.footer?`<div class="modal-footer">${this.footer}</div>`:""}
      </div>
    `,this.backdropEl=n,this.dialogEl=n.querySelector(".modal-dialog");let s=!1;n.addEventListener("mousedown",r=>{s=r.target===n}),n.addEventListener("click",r=>{if(this.closeOnBackdrop&&s&&r.target===n){this.close();return}(r.target instanceof Element?r.target.closest("[data-modal-close]"):null)&&this.close()}),a.appendChild(n),Je.push(this),Mt();const l=(m=this.dialogEl)==null?void 0:m.querySelector('input:not([type="hidden"]), select, textarea, button:not([data-modal-close])');return l instanceof HTMLElement&&l.focus(),this}close(){if(this.isClosed)return;this.isClosed=!0;const a=Je.indexOf(this);a!==-1&&Je.splice(a,1),this.backdropEl&&(this.backdropEl.remove(),this.backdropEl=null),Mt(),typeof this.onClose=="function"&&this.onClose()}}function fe({title:e=i("common.confirmTitle"),message:a=i("common.confirmMessage"),confirmLabel:n=i("common.confirm"),cancelLabel:o=i("common.cancel"),variant:s="primary"}={}){return new Promise(l=>{var $,b,T,v;let m=!1;const r=u=>{m||(m=!0,l(u))},E=s==="danger"?"btn-danger":"btn-primary",k=new pe({title:e,size:"sm",content:`<p class="text-secondary">${t(a)}</p>`,footer:`
        <button type="button" class="btn btn-secondary" data-confirm-cancel>${t(o)}</button>
        <button type="button" class="btn ${E}" data-confirm-ok>${t(n)}</button>
      `,onClose:()=>r(!1)}).open();(b=($=k.dialogEl)==null?void 0:$.querySelector("[data-confirm-cancel]"))==null||b.addEventListener("click",()=>{r(!1),k.close()}),(v=(T=k.dialogEl)==null?void 0:T.querySelector("[data-confirm-ok]"))==null||v.addEventListener("click",()=>{r(!0),k.close()})})}function ot({title:e=i("common.reasonTitle"),description:a=i("common.reasonDescription"),label:n=i("common.reasonLabel"),placeholder:o=i("common.reasonPlaceholder"),confirmLabel:s=i("common.confirm"),minLength:l=5,variant:m="danger"}={}){return new Promise(r=>{var d,p,h,w;let E=!1;const k=S=>{E||(E=!0,r(S))},$=m==="danger"?"btn-danger":"btn-primary",b=new pe({title:e,size:"sm",content:`
        <form data-reason-form novalidate>
          ${a?`<p class="text-sm text-muted mb-4">${t(a)}</p>`:""}
          <div class="form-group mb-2">
            <label class="form-label" for="reason-modal-input">
              ${t(n)}<span class="form-required">*</span>
            </label>
            <textarea
              id="reason-modal-input"
              name="reason"
              class="form-textarea"
              placeholder="${t(o)}"
              required
            ></textarea>
            <span class="form-error" data-error-for="reason"></span>
          </div>
        </form>
      `,footer:`
        <button type="button" class="btn btn-secondary" data-reason-cancel>${t(i("common.cancel"))}</button>
        <button type="button" class="btn ${$}" data-reason-submit>${t(s)}</button>
      `,onClose:()=>k(null)}).open(),T=(d=b.dialogEl)==null?void 0:d.querySelector("[data-reason-form]"),v=(p=b.dialogEl)==null?void 0:p.querySelector("[data-reason-submit]"),u=(h=b.dialogEl)==null?void 0:h.querySelector("[data-reason-cancel]"),c=(w=b.dialogEl)==null?void 0:w.querySelector("#reason-modal-input"),f=()=>{if(!(T instanceof HTMLFormElement)||!(c instanceof HTMLTextAreaElement))return;const S=c.value.trim();if(ue(T),!S){ae(T,{reason:i("common.reasonRequired")}),c.focus();return}if(S.length<l){ae(T,{reason:i("common.reasonMinLength",{min:l})}),c.focus();return}k(S),b.close()};v==null||v.addEventListener("click",f),u==null||u.addEventListener("click",()=>{k(null),b.close()}),T==null||T.addEventListener("submit",S=>{S.preventDefault(),f()})})}function Ie(e,a,n="error"){const o=e.querySelector("[data-form-alert]");if(!o)return;if(!a){o.innerHTML="";return}const s=n==="error"?"alertCircle":"info";o.innerHTML=`
    <div class="form-alert form-alert-${t(n)}" role="alert">
      ${g(s,"icon-sm")}
      <span>${t(a)}</span>
    </div>
  `}function $e({onSuccess:e,onSwitchToRegister:a}={}){var m,r,E;const n=new pe({title:i("auth.loginTitle"),size:"sm",closeOnBackdrop:!1,content:`
      <form data-login-form novalidate>
        <div data-form-alert></div>

        <div class="form-group">
          <label class="form-label" for="login-identifier">
            ${t(i("auth.loginIdentifierLabel"))}<span class="form-required">*</span>
          </label>
          <input
            id="login-identifier"
            name="identifier"
            type="text"
            class="form-control"
            placeholder="${t(i("auth.loginIdentifierPlaceholder"))}"
            autocomplete="username"
            required
          />
          <span class="form-error" data-error-for="identifier"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="login-password">
            ${t(i("auth.passwordLabel"))}<span class="form-required">*</span>
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            class="form-control"
            placeholder="${t(i("auth.passwordLabel"))}"
            autocomplete="current-password"
            required
          />
          <span class="form-error" data-error-for="password"></span>
        </div>

        <div class="form-checkbox-row">
          <label class="form-checkbox">
            <input type="checkbox" name="rememberMe" checked />
            <span>${t(i("auth.rememberMe"))}</span>
          </label>
        </div>

        <button type="submit" class="btn btn-primary w-full" data-login-submit>
          ${g("logIn","icon-sm")}
          <span>${t(i("auth.loginSubmit"))}</span>
        </button>

        <div class="auth-switch-hint">
          ${t(i("auth.noAccount"))}
          <button type="button" class="auth-switch-link" data-switch-register>${t(i("auth.registerNow"))}</button>
        </div>
      </form>
    `}).open(),o=(m=n.dialogEl)==null?void 0:m.querySelector("[data-login-form]"),s=(r=n.dialogEl)==null?void 0:r.querySelector("[data-login-submit]"),l=(E=n.dialogEl)==null?void 0:E.querySelector("[data-switch-register]");return l==null||l.addEventListener("click",()=>{n.close(),a?a():He({onSuccess:e})}),o==null||o.addEventListener("submit",async k=>{if(k.preventDefault(),!(o instanceof HTMLFormElement))return;ue(o),Ie(o,"");const $=new FormData(o),b=String($.get("identifier")||"").trim(),T=String($.get("password")||""),v=$.get("rememberMe")==="on",u={};if(b||(u.identifier="Vui lòng nhập Email, SĐT hoặc Tên đăng nhập."),T||(u.password="Vui lòng nhập mật khẩu."),Object.keys(u).length>0){ae(o,u);return}Q(s,!0,"Đang đăng nhập...");try{const{data:c,message:f}=await I.post("/auth/login",{identifier:b,password:T,rememberMe:v},{skipAuth:!0});$t(c.accessToken,c.user),P.success(f||"Đăng nhập thành công."),n.close(),e&&e(c.user)}catch(c){c instanceof be&&c.errors&&ae(o,c.errors),Ie(o,(c==null?void 0:c.message)||"Đăng nhập thất bại. Vui lòng thử lại.")}finally{Q(s,!1)}}),n}function He({defaultRole:e=M.SEEKER,onSuccess:a,onSwitchToLogin:n}={}){var b,T,v,u,c,f,d;let o=e===M.EMPLOYER?M.EMPLOYER:M.SEEKER;const s=new pe({title:"Đăng ký tài khoản JobWeb",size:"md",closeOnBackdrop:!1,content:`
      <form data-register-form novalidate>
        <div data-form-alert></div>

        <div class="form-group mb-2">
          <span class="form-label">Bạn là<span class="form-required">*</span></span>
        </div>
        <div class="role-switch-grid" data-role-switch>
          <label class="role-switch-card ${o===M.SEEKER?"is-selected":""}" data-role-card="SEEKER">
            <input type="radio" name="role" value="SEEKER" ${o===M.SEEKER?"checked":""} />
            ${g("user","icon-sm")}
            <div>
              <div class="role-switch-title">Ứng viên</div>
              <div class="role-switch-sub">Tìm việc, tạo CV &amp; ứng tuyển</div>
            </div>
          </label>
          <label class="role-switch-card ${o===M.EMPLOYER?"is-selected":""}" data-role-card="EMPLOYER">
            <input type="radio" name="role" value="EMPLOYER" ${o===M.EMPLOYER?"checked":""} />
            ${g("building","icon-sm")}
            <div>
              <div class="role-switch-title">Nhà tuyển dụng</div>
              <div class="role-switch-sub">Đăng tin &amp; quản lý ứng viên</div>
            </div>
          </label>
        </div>

        <div class="form-group" data-employer-only style="${o===M.EMPLOYER?"":"display:none"}">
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
              ${o===M.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'}
            </label>
            <input
              id="reg-fullname"
              name="fullName"
              type="text"
              class="form-control"
              placeholder="${o===M.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"}"
            />
            <span class="form-error" data-error-for="fullName"></span>
          </div>

          <div class="form-group" data-employer-only style="${o===M.EMPLOYER?"":"display:none"}">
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
            <input
              id="reg-password"
              name="password"
              type="password"
              class="form-control"
              placeholder="Tối thiểu 6 ký tự"
              autocomplete="new-password"
              required
            />
            <span class="form-error" data-error-for="password"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-confirm-password">
              Xác nhận mật khẩu<span class="form-required">*</span>
            </label>
            <input
              id="reg-confirm-password"
              name="confirmPassword"
              type="password"
              class="form-control"
              placeholder="Nhập lại mật khẩu"
              autocomplete="new-password"
              required
            />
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
    `}).open(),l=(b=s.dialogEl)==null?void 0:b.querySelector("[data-register-form]"),m=(T=s.dialogEl)==null?void 0:T.querySelector("[data-register-submit]"),r=(v=s.dialogEl)==null?void 0:v.querySelector("[data-switch-login]"),E=(u=s.dialogEl)==null?void 0:u.querySelector("[data-fullname-label]"),k=(c=s.dialogEl)==null?void 0:c.querySelector("#reg-fullname"),$=p=>{var h,w;o=p,(h=s.dialogEl)==null||h.querySelectorAll("[data-role-card]").forEach(S=>{S.classList.toggle("is-selected",S.getAttribute("data-role-card")===p)}),(w=s.dialogEl)==null||w.querySelectorAll("[data-employer-only]").forEach(S=>{S instanceof HTMLElement&&(S.style.display=p===M.EMPLOYER?"":"none")}),E&&(E.innerHTML=p===M.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'),k instanceof HTMLInputElement&&(k.placeholder=p===M.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"),l instanceof HTMLFormElement&&(ue(l),Ie(l,""))};return(d=(f=s.dialogEl)==null?void 0:f.querySelector("[data-role-switch]"))==null||d.addEventListener("change",p=>{const h=p.target;h instanceof HTMLInputElement&&h.name==="role"&&$(h.value===M.EMPLOYER?M.EMPLOYER:M.SEEKER)}),r==null||r.addEventListener("click",()=>{s.close(),n?n():$e({onSuccess:a})}),l==null||l.addEventListener("submit",async p=>{if(p.preventDefault(),!(l instanceof HTMLFormElement))return;ue(l),Ie(l,"");const h=new FormData(l),w={role:o,username:String(h.get("username")||"").trim(),email:String(h.get("email")||"").trim(),phone:String(h.get("phone")||"").trim(),password:String(h.get("password")||""),fullName:String(h.get("fullName")||"").trim(),companyName:String(h.get("companyName")||"").trim(),taxCode:String(h.get("taxCode")||"").trim()},S=String(h.get("confirmPassword")||""),y={};if(o===M.SEEKER&&!w.fullName&&(y.fullName="Vui lòng nhập họ và tên."),o===M.EMPLOYER&&(w.companyName||(y.companyName="Vui lòng nhập tên doanh nghiệp."),w.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(w.taxCode)||(y.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):y.taxCode="Vui lòng nhập mã số thuế doanh nghiệp."),(!w.username||w.username.length<3)&&(y.username="Tên đăng nhập tối thiểu 3 ký tự."),(!w.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w.email))&&(y.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(w.phone)||(y.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),w.password.length<6&&(y.password="Mật khẩu phải có ít nhất 6 ký tự."),S!==w.password&&(y.confirmPassword="Xác nhận mật khẩu không khớp."),Object.keys(y).length>0){ae(l,y);return}Q(m,!0,"Đang tạo tài khoản...");try{const{data:x}=await I.post("/auth/register",w,{skipAuth:!0});$t(x.accessToken,x.user),P.success(o===M.EMPLOYER?"Đăng ký Nhà tuyển dụng thành công. Hồ sơ doanh nghiệp đang ở trạng thái Chờ xác minh.":"Đăng ký tài khoản Ứng viên thành công."),s.close(),a&&a(x.user)}catch(x){x instanceof be&&x.errors&&ae(l,x.errors),Ie(l,(x==null?void 0:x.message)||"Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.")}finally{Q(m,!1)}}),s}function ne(){var o,s;const e=new pe({title:"Đổi mật khẩu",size:"sm",closeOnBackdrop:!1,content:`
      <form data-password-form novalidate>
        <div data-form-alert></div>

        <div class="form-group">
          <label class="form-label" for="pwd-current">
            Mật khẩu hiện tại<span class="form-required">*</span>
          </label>
          <input
            id="pwd-current"
            name="currentPassword"
            type="password"
            class="form-control"
            placeholder="Nhập mật khẩu hiện tại"
            autocomplete="current-password"
            required
          />
          <span class="form-error" data-error-for="currentPassword"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="pwd-new">
            Mật khẩu mới<span class="form-required">*</span>
          </label>
          <input
            id="pwd-new"
            name="newPassword"
            type="password"
            class="form-control"
            placeholder="Tối thiểu 6 ký tự"
            autocomplete="new-password"
            required
          />
          <span class="form-error" data-error-for="newPassword"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="pwd-confirm">
            Xác nhận mật khẩu mới<span class="form-required">*</span>
          </label>
          <input
            id="pwd-confirm"
            name="confirmPassword"
            type="password"
            class="form-control"
            placeholder="Nhập lại mật khẩu mới"
            autocomplete="new-password"
            required
          />
          <span class="form-error" data-error-for="confirmPassword"></span>
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
          <button type="submit" class="btn btn-primary" data-password-submit>
            ${g("lock","icon-sm")}
            <span>Cập nhật mật khẩu</span>
          </button>
        </div>
      </form>
    `}).open(),a=(o=e.dialogEl)==null?void 0:o.querySelector("[data-password-form]"),n=(s=e.dialogEl)==null?void 0:s.querySelector("[data-password-submit]");return a==null||a.addEventListener("submit",async l=>{if(l.preventDefault(),!(a instanceof HTMLFormElement))return;ue(a),Ie(a,"");const m=new FormData(a),r=String(m.get("currentPassword")||""),E=String(m.get("newPassword")||""),k=String(m.get("confirmPassword")||""),$={};if(r||($.currentPassword="Vui lòng nhập mật khẩu hiện tại."),E.length<6&&($.newPassword="Mật khẩu mới phải có ít nhất 6 ký tự."),k!==E&&($.confirmPassword="Xác nhận mật khẩu mới không khớp."),Object.keys($).length>0){ae(a,$);return}Q(n,!0,"Đang cập nhật...");try{const{message:b}=await I.put("/auth/password",{currentPassword:r,newPassword:E,confirmPassword:k});P.success(b||"Đổi mật khẩu thành công."),e.close()}catch(b){b instanceof be&&b.errors&&ae(a,b.errors),Ie(a,(b==null?void 0:b.message)||"Không thể đổi mật khẩu. Vui lòng thử lại.")}finally{Q(n,!1)}}),e}async function re(e){try{await I.post("/auth/logout",null,{skipAuth:!0})}catch{}xt(),P.success(i("auth.logoutSuccess")),e&&e("/",{replace:!0})}async function va(e){try{await I.post("/auth/logout",null,{skipAuth:!0})}catch{}xt(),e&&e("/",{replace:!0}),$e({onSuccess:a=>Oe(a,e)})}function Oe(e,a){const n=ca(e==null?void 0:e.role);a(n,{replace:!0})}function en(e){const a=[{path:"/",label:i("nav.jobs"),iconName:"briefcase"}];return e===M.EMPLOYER?[...a,{path:"/employer/jobs",label:i("nav.employerWorkspace"),iconName:"building"}]:e===M.ADMIN?[...a,{path:"/admin/stats",label:i("nav.adminWorkspace"),iconName:"shield"}]:a}function Dt(e=""){const a=Le();return`
    <button
      type="button"
      class="lang-switch-btn ${e}"
      data-lang-toggle
      aria-label="${t(i("common.switchLanguage"))}"
      title="${t(i("common.switchLanguage"))}"
    >
      ${Yt(a)}
      <span>${t(i("common.langCode"))}</span>
    </button>
  `}function Be(e,{activePath:a="/",content:n="",onOpenLogin:o,onOpenRegister:s,onOpenChangePassword:l,onLogout:m,onNavigate:r}={}){const{user:E,role:k,isAuthenticated:$}=oe(),b=en(k);e.innerHTML=`
    <div class="portal-shell">
      <header class="portal-topbar">
        <div class="portal-topbar-inner">
          <div class="flex items-center">
            <a href="#/" class="brand-link" data-nav-link="/">
              <span class="brand-mark">${g("briefcase","icon-sm")}</span>
              <span>JobWeb</span>
            </a>

            <nav class="portal-nav" aria-label="${t(i("nav.mainAria"))}">
              ${b.map(p=>`
                <a
                  href="#${t(p.path)}"
                  class="portal-nav-link ${a===p.path?"is-active":""}"
                  data-nav-link="${t(p.path)}"
                >
                  ${g(p.iconName,"icon-sm")}
                  <span>${t(p.label)}</span>
                </a>
              `).join("")}
            </nav>
          </div>

          <div class="portal-actions">
            <div class="portal-actions-desktop flex items-center gap-2">
              ${$?`
                <button
                  type="button"
                  class="btn btn-ghost btn-icon notif-bell-btn"
                  data-portal-action="notifications"
                  aria-label="${t(i("nav.notifications"))}"
                  title="${t(i("nav.notifications"))}"
                >
                  ${g("bell")}
                  <span class="notif-badge" data-notif-badge hidden></span>
                </button>
                ${ua({user:E,role:k,activePath:a})}
              `:`
                <button type="button" class="btn btn-ghost btn-sm" data-portal-action="login">
                  ${g("logIn","icon-sm")}
                  <span>${t(i("nav.login"))}</span>
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-portal-action="register">
                  <span>${t(i("nav.register"))}</span>
                </button>
              `}
              ${Dt()}
            </div>

            <button
              type="button"
              class="btn btn-ghost btn-icon portal-mobile-toggle"
              data-portal-mobile-toggle
              aria-label="${t(i("nav.openMenu"))}"
              aria-expanded="false"
            >
              ${g("menu")}
            </button>
          </div>
        </div>
      </header>

      <div class="portal-mobile-drawer" data-portal-drawer aria-hidden="true">
        <div class="flex-col gap-1">
          ${b.map(p=>`
            <a
              href="#${t(p.path)}"
              class="portal-nav-link ${a===p.path?"is-active":""}"
              data-nav-link="${t(p.path)}"
            >
              ${g(p.iconName,"icon-sm")}
              <span>${t(p.label)}</span>
            </a>
          `).join("")}
        </div>
        <div class="mt-4 flex-col gap-2">
          ${Dt("w-full justify-center")}
          ${$?_a({user:E,role:k,activePath:a}):`
            <button type="button" class="btn btn-secondary w-full" data-portal-action="login">
              ${g("logIn","icon-sm")}
              <span>${t(i("nav.login"))}</span>
            </button>
            <button type="button" class="btn btn-primary w-full" data-portal-action="register">
              <span>${t(i("nav.registerAccount"))}</span>
            </button>
          `}
        </div>
      </div>

      <main class="portal-main" id="portal-main">${n}</main>

      <footer class="portal-footer">
        <div class="portal-footer-inner">
          <span><strong>JobWeb</strong> — ${t(i("nav.footerTagline"))}</span>
          <span>${t(i("nav.footerBuild"))}</span>
        </div>
      </footer>
    </div>
  `;const T=e.querySelector("[data-portal-mobile-toggle]"),v=e.querySelector("[data-portal-drawer]"),u=p=>{!v||!T||(v.classList.toggle("is-open",p),v.setAttribute("aria-hidden",String(!p)),T.setAttribute("aria-expanded",String(p)),T.innerHTML=g(p?"x":"menu"))},c=p=>{const h=p.target instanceof Element?p.target:null;if(!h)return;if(h.closest("[data-lang-toggle]")){u(!1),ea();return}if(h.closest("[data-portal-mobile-toggle]")){const x=v==null?void 0:v.classList.contains("is-open");u(!x);return}const w=h.closest("[data-nav-link]");if(w){u(!1);const x=w.getAttribute("data-nav-link");x&&r&&(p.preventDefault(),r(x));return}const S=h.closest("[data-portal-action]");if(!S)return;const y=S.getAttribute("data-portal-action");if(u(!1),y==="notifications"){it({onNavigate:r});return}y==="login"&&o&&o(),y==="register"&&s&&s(),y==="change-password"&&l&&l(),y==="logout"&&m&&m()},f=p=>{p.key==="Escape"&&(v!=null&&v.classList.contains("is-open"))&&u(!1)};e.addEventListener("click",c),document.addEventListener("keydown",f);const d=$?ma(e,{onNavigate:r,onOpenNotifications:()=>it({onNavigate:r}),onOpenChangePassword:l,onSwitchAccount:()=>va(r),onLogout:m,onBeforeAction:()=>u(!1)}):()=>{};return $&&ha(),{mainEl:e.querySelector("#portal-main"),cleanup:()=>{d(),Re(),e.removeEventListener("click",c),document.removeEventListener("keydown",f)}}}function tn(){return[{section:i("nav.employerSectionRecruitment"),items:[{path:"/employer/jobs",label:i("nav.employerJobs"),iconName:"briefcase"},{path:"/employer/candidates",label:i("nav.employerCandidates"),iconName:"users"},{path:"/employer/talents",label:i("nav.employerTalents"),iconName:"search"}]},{section:i("nav.employerSectionCompany"),items:[{path:"/employer/company",label:i("nav.employerCompany"),iconName:"building"},{path:"/trash",label:i("nav.trash30"),iconName:"trash"}]}]}function an(){return[{section:i("nav.adminSectionAnalytics"),items:[{path:"/admin/stats",label:i("nav.adminStats"),iconName:"barChart"},{path:"/admin/logs",label:i("nav.adminLogs"),iconName:"activity"}]},{section:i("nav.adminSectionGovernance"),items:[{path:"/admin/moderation",label:i("nav.adminModeration"),iconName:"clipboardList"},{path:"/admin/users",label:i("nav.adminUsers"),iconName:"users"},{path:"/admin/employers",label:i("nav.adminEmployers"),iconName:"building"},{path:"/admin/categories",label:i("nav.adminCategories"),iconName:"layers"},{path:"/trash",label:i("nav.trash30"),iconName:"trash"}]}]}function xe(e,{workspaceType:a,pageTitle:n="Bảng điều khiển",activePath:o="/",content:s="",onNavigate:l,onOpenChangePassword:m,onLogout:r}={}){const{user:E,role:k}=oe(),$=a||(k===M.ADMIN?M.ADMIN:M.EMPLOYER),b=$===M.ADMIN?an():tn(),T=$===M.ADMIN?i("roles.ADMIN"):i("roles.EMPLOYER");((E==null?void 0:E.fullName)||(E==null?void 0:E.username)||($===M.ADMIN?"Admin Demo":"HR Demo")).trim().split(/\s+/).slice(0,2).map(y=>y[0]).join("").toUpperCase();const u=Le();e.innerHTML=`
    <div class="workspace-shell">
      <div class="workspace-backdrop" data-ws-backdrop></div>

      <aside class="workspace-sidebar" data-ws-sidebar aria-label="${t(i("nav.workspaceAria"))}">
        <div class="workspace-sidebar-header">
          <a href="#/" class="brand-link" data-nav-link="/">
            <span class="brand-mark">${g("briefcase","icon-sm")}</span>
            <span>JobWeb</span>
          </a>
          <button
            type="button"
            class="btn btn-ghost btn-icon workspace-sidebar-close"
            data-ws-close
            aria-label="${t(i("nav.closeSidebar"))}"
          >
            ${g("x")}
          </button>
        </div>

        <div class="workspace-sidebar-body">
          ${b.map(y=>`
            <div>
              <div class="sidebar-section-label">${t(y.section)}</div>
              <nav class="sidebar-nav">
                ${y.items.map(x=>`
                  <a
                    href="#${t(x.path)}"
                    class="sidebar-nav-link ${o===x.path?"is-active":""}"
                    data-nav-link="${t(x.path)}"
                  >
                    ${g(x.iconName,"icon-sm")}
                    <span>${t(x.label)}</span>
                  </a>
                `).join("")}
              </nav>
            </div>
          `).join("")}
        </div>

        <div class="workspace-sidebar-footer">
          <a href="#/" class="sidebar-nav-link" data-nav-link="/">
            ${g("home","icon-sm")}
            <span>${t(i("nav.backToPortal"))}</span>
          </a>
          ${m?`
            <button type="button" class="btn btn-ghost btn-sm w-full" data-ws-change-password>
              ${g("key","icon-sm")}
              <span>${t(i("nav.changePassword"))}</span>
            </button>
          `:""}
          ${r?`
            <button type="button" class="btn btn-secondary btn-sm w-full" data-ws-logout>
              ${g("logOut","icon-sm")}
              <span>${t(i("nav.logout"))}</span>
            </button>
          `:""}
        </div>
      </aside>

      <div class="workspace-content-col">
        <header class="workspace-topbar">
          <div class="workspace-topbar-left">
            <button
              type="button"
              class="btn btn-ghost btn-icon workspace-menu-btn"
              data-ws-open
              aria-label="${t(i("nav.openSidebar"))}"
              aria-expanded="false"
            >
              ${g("menu")}
            </button>
            <span class="workspace-page-title">${t(n)}</span>
          </div>

          <div class="workspace-topbar-right">
            <span class="badge badge-blue">${t(T)}</span>
            <button
              type="button"
              class="btn btn-ghost btn-icon notif-bell-btn"
              data-ws-action="notifications"
              aria-label="${t(i("nav.notifications"))}"
              title="${t(i("nav.notifications"))}"
            >
              ${g("bell")}
              <span class="notif-badge" data-notif-badge hidden></span>
            </button>
            ${ua({user:E,role:$,activePath:o})}
            <button
              type="button"
              class="lang-switch-btn"
              data-lang-toggle
              aria-label="${t(i("common.switchLanguage"))}"
              title="${t(i("common.switchLanguage"))}"
            >
              ${Yt(u)}
              <span>${t(i("common.langCode"))}</span>
            </button>
          </div>
        </header>

        <main class="workspace-main" id="workspace-main">${s}</main>
      </div>
    </div>
  `;const c=e.querySelector("[data-ws-sidebar]"),f=e.querySelector("[data-ws-backdrop]"),d=e.querySelector("[data-ws-open]"),p=y=>{c==null||c.classList.toggle("is-open",y),f==null||f.classList.toggle("is-open",y),d==null||d.setAttribute("aria-expanded",String(y)),document.body.style.overflow=y?"hidden":""},h=y=>{const x=y.target instanceof Element?y.target:null;if(!x)return;if(x.closest("[data-lang-toggle]")){p(!1),ea();return}if(x.closest("[data-ws-open]")){p(!0);return}if(x.closest("[data-ws-close]")||x.closest("[data-ws-backdrop]")){p(!1);return}const L=x.closest("[data-nav-link]");if(L){p(!1);const H=L.getAttribute("data-nav-link");H&&l&&(y.preventDefault(),l(H));return}if(x.closest('[data-ws-action="notifications"]')){p(!1),it({onNavigate:l});return}if(x.closest("[data-ws-change-password]")&&m){p(!1),m();return}x.closest("[data-ws-logout]")&&r&&(p(!1),r())},w=y=>{y.key==="Escape"&&(c!=null&&c.classList.contains("is-open"))&&p(!1)};e.addEventListener("click",h),document.addEventListener("keydown",w);const S=ma(e,{onNavigate:l,onOpenNotifications:()=>it({onNavigate:l}),onOpenChangePassword:m,onSwitchAccount:()=>va(l),onLogout:r,onBeforeAction:()=>p(!1)});return ha(),{mainEl:e.querySelector("#workspace-main"),cleanup:()=>{S(),Re(),document.body.style.overflow="",e.removeEventListener("click",h),document.removeEventListener("keydown",w)}}}const nn=3*1024*1024,sn=["image/jpeg","image/png","image/webp"];function on(e){return e?e.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function rn({appRoot:e,navigate:a}){let n=null,o=null,s=null,l=!1;const m=()=>{s&&(URL.revokeObjectURL(s),s=null)},{mainEl:r,cleanup:E}=Be(e,{activePath:"/seeker/profile",onNavigate:d=>a(d),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>${t(i("profile.pageTitle"))}</h1>
          <p class="page-header-subtitle">
            ${t(i("profile.pageSubtitle"))}
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-profile-action="change-password">
          ${g("key","icon-sm")}
          <span>${t(i("nav.changePassword"))}</span>
        </button>
      </section>

      <div id="seeker-profile-body">
        ${_({variant:"cards",count:2})}
      </div>
    `}),k=j("#seeker-profile-body",r),$=()=>{if(!k||!n)return;const d=s||n.avatarUrl,p=d?`<img src="${t(d)}" alt="Ảnh đại diện của ${t(n.fullName)}" />`:`<span>${t(on(n.fullName||n.username))}</span>`;k.innerHTML=`
      <div class="profile-layout">
        <aside class="card">
          <div class="card-body avatar-upload-box">
            <div class="avatar-preview-frame" data-avatar-preview>
              ${p}
            </div>

            <div>
              <div class="font-semibold" style="color: var(--tx)">${t(n.fullName)}</div>
              <div class="text-xs text-muted mt-1">@${t(n.username)}</div>
            </div>

            ${o?'<div class="badge badge-blue">Ảnh mới đã chọn — bấm Lưu để cập nhật</div>':""}

            <label class="btn btn-secondary btn-sm w-full" style="cursor: pointer">
              ${g("upload","icon-sm")}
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
                    value="${t(n.fullName||"")}"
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
                    value="${t(n.dob||"")}"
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
                    value="${t(n.email||"")}"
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
                    value="${t(n.phone||"")}"
                    required
                  />
                  <span class="form-error" data-error-for="phone"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-gender">Giới tính</label>
                  <select id="sp-gender" name="gender" class="form-select">
                    <option value="">-- Chọn giới tính --</option>
                    <option value="Nam" ${n.gender==="Nam"?"selected":""}>Nam</option>
                    <option value="Nữ" ${n.gender==="Nữ"?"selected":""}>Nữ</option>
                    <option value="Khác" ${n.gender==="Khác"?"selected":""}>Khác</option>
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
                    value="${t(n.address||"")}"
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
                >${t(n.educationSummary||"")}</textarea>
                <span class="form-error" data-error-for="educationSummary"></span>
              </div>

              <div class="form-group">
                <label class="form-label" for="sp-experience">Tóm tắt kinh nghiệm làm việc</label>
                <textarea
                  id="sp-experience"
                  name="experienceSummary"
                  class="form-textarea"
                  placeholder="Các vị trí đã đảm nhiệm, dự án nổi bật..."
                >${t(n.experienceSummary||"")}</textarea>
                <span class="form-error" data-error-for="experienceSummary"></span>
              </div>

              <div class="flex items-center justify-end gap-2 mt-4">
                <button type="submit" class="btn btn-primary" data-profile-submit>
                  ${g("save","icon-sm")}
                  <span>Lưu thay đổi</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    `},b=async()=>{if(k){k.innerHTML=_({variant:"cards",count:2});try{const{data:d}=await I.get("/seeker/profile");if(l)return;n=d,$()}catch(d){if(l)return;k.innerHTML=ie({title:"Không thể tải hồ sơ cá nhân",message:(d==null?void 0:d.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-profile"})}}},T=d=>{var w;const p=(w=d.files)==null?void 0:w[0];if(!p)return;if(!sn.includes(p.type)){P.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),d.value="";return}if(p.size>nn){P.error("Kích thước ảnh không được vượt quá 3MB."),d.value="";return}m(),o=p,s=URL.createObjectURL(p);const h=r==null?void 0:r.querySelector("[data-avatar-preview]");h&&(h.innerHTML=`<img src="${t(s)}" alt="Xem trước ảnh đại diện" />`),P.info('Đã xem trước ảnh đại diện. Bấm "Lưu thay đổi" để tải lên.')},v=async d=>{ue(d);const p=d.querySelector("[data-form-alert]");p&&(p.innerHTML="");const h=new FormData(d),w={fullName:String(h.get("fullName")||"").trim(),email:String(h.get("email")||"").trim(),phone:String(h.get("phone")||"").trim(),dob:String(h.get("dob")||"").trim()||null,gender:String(h.get("gender")||"").trim()||null,address:String(h.get("address")||"").trim()||null,educationSummary:String(h.get("educationSummary")||"").trim()||null,experienceSummary:String(h.get("experienceSummary")||"").trim()||null},S={};if(w.fullName||(S.fullName="Vui lòng nhập họ và tên."),(!w.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w.email))&&(S.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(w.phone)||(S.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),Object.keys(S).length>0){ae(d,S);return}const y=d.querySelector("[data-profile-submit]");Q(y,!0,"Đang lưu...");try{const{data:x}=await I.put("/seeker/profile",w);let L=x;if(o){const H=new FormData;H.append("file",o);const{data:V}=await I.post("/seeker/profile/avatar",H);L=V,o=null,m()}n=L,la({fullName:L.fullName,email:L.email,phone:L.phone,avatarUrl:L.avatarUrl}),P.success("Cập nhật hồ sơ cá nhân thành công."),$()}catch(x){x instanceof be&&x.errors&&ae(d,x.errors),p&&(p.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${g("alertCircle","icon-sm")}
            <span>${t((x==null?void 0:x.message)||"Cập nhật hồ sơ thất bại.")}</span>
          </div>
        `)}finally{Q(y,!1)}},u=Z(r,"click",'[data-profile-action="change-password"], [data-action="retry-profile"]',(d,p)=>{p.getAttribute("data-action")==="retry-profile"?b():ne()}),c=d=>{const p=d.target;p instanceof HTMLInputElement&&p.hasAttribute("data-avatar-input")&&T(p)},f=d=>{const p=d.target;p instanceof HTMLFormElement&&p.hasAttribute("data-seeker-profile-form")&&(d.preventDefault(),v(p))};return r==null||r.addEventListener("change",c),r==null||r.addEventListener("submit",f),b(),()=>{l=!0,m(),u(),r==null||r.removeEventListener("change",c),r==null||r.removeEventListener("submit",f),E()}}const Ye=Object.freeze([{code:"t0",nameKey:"cv.tplBasic",descKey:"cv.tplBasicDesc",name:"Cơ bản",swatch:"#1d4ed8",desc:"Cổ điển, rõ ràng"},{code:"t1",nameKey:"cv.tplVibrant",descKey:"cv.tplVibrantDesc",name:"Rực rỡ",swatch:"#0284c7",desc:"Banner xanh nổi bật"},{code:"t2",nameKey:"cv.tplNature",descKey:"cv.tplNatureDesc",name:"Thiên nhiên",swatch:"#059669",desc:"2 cột thanh mát"},{code:"t3",nameKey:"cv.tplElegant",descKey:"cv.tplElegantDesc",name:"Thanh lịch",swatch:"#0f172a",desc:"Tối giản, tinh tế"}]);function ga(e){const a=Ye.find(n=>n.code===e)||Ye[0];return i(a.nameKey)}function ba(e){return!e||!String(e).trim()?"":t(String(e).trim()).replace(/\r?\n/g,"<br />")}function ln(e){return e?String(e).trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"CV"}function cn(e){if(!e)return"";const a=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(e));if(!a)return String(e);const[,n,o,s]=a;return Le()==="en"?`${o}/${s}/${n}`:`${s}/${o}/${n}`}function ct(e){const a=Ee(e==null?void 0:e.avatarUrl);return a?`
      <div class="cv-avatar-frame">
        <img src="${t(a)}" alt="${t((e==null?void 0:e.fullName)||"Avatar")}" class="cv-avatar-img" />
      </div>
    `:`<div class="cv-avatar-frame" aria-hidden="true">${t(ln(e==null?void 0:e.fullName))}</div>`}function dt(e,a=!1){const n=[];return e!=null&&e.email&&n.push(`<span class="cv-sheet-contact-item">${g("mail","icon-sm")}<span>${t(e.email)}</span></span>`),e!=null&&e.phone&&n.push(`<span class="cv-sheet-contact-item">${g("phone","icon-sm")}<span>${t(e.phone)}</span></span>`),e!=null&&e.address&&n.push(`<span class="cv-sheet-contact-item">${g("mapPin","icon-sm")}<span>${t(e.address)}</span></span>`),e!=null&&e.gender&&n.push(`<span class="cv-sheet-contact-item">${g("user","icon-sm")}<span>${t(Me(e.gender))}</span></span>`),e!=null&&e.dob&&n.push(`<span class="cv-sheet-contact-item">${g("calendar","icon-sm")}<span>${t(cn(e.dob))}</span></span>`),n.length===0?"":`<div class="${a?"cv-aside-contact":"cv-sheet-contact"}">${n.join("")}</div>`}function Pt(e,a=!1){const n=Array.isArray(e)?e.filter(s=>s&&s.name):[];if(n.length===0)return"";const o=n.map(s=>{const l=Math.max(0,Math.min(100,Number(s.level)||0));return`
        <div class="cv-skill-item">
          <div class="cv-skill-label">
            <span>${t(s.name)}</span>
            <span>${t(l)}%</span>
          </div>
          <div class="cv-skill-track">
            <div class="cv-skill-bar" style="width: ${l}%"></div>
          </div>
        </div>
      `}).join("");return a?`<div class="flex-col gap-3">${o}</div>`:`<div class="cv-skills-grid">${o}</div>`}function Rt(e){const a=Array.isArray(e)?e.filter(n=>n&&(n.company||n.role)):[];return a.length===0?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${t(i("cv.secExperience"))}</h3>
      ${a.map(n=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <div class="cv-entry-title">${t(n.role||n.company)}</div>
            ${n.period?`<span class="cv-entry-period">${t(n.period)}</span>`:""}
          </div>
          ${n.company&&n.role?`<div class="cv-entry-sub">${t(n.company)}</div>`:""}
          ${n.summary?`<div class="cv-entry-desc">${ba(n.summary)}</div>`:""}
        </div>
      `).join("")}
    </section>
  `}function Vt(e){const a=Array.isArray(e)?e.filter(n=>n&&n.school):[];return a.length===0?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${t(i("cv.secEducation"))}</h3>
      ${a.map(n=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <div class="cv-entry-title">${t(n.school)}</div>
            ${n.period?`<span class="cv-entry-period">${t(n.period)}</span>`:""}
          </div>
          ${n.major?`<div class="cv-entry-sub">${t(n.major)}</div>`:""}
        </div>
      `).join("")}
    </section>
  `}function It(e){return!e||!String(e).trim()?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${t(i("cv.secObjective"))}</h3>
      <div class="cv-entry-desc">${ba(e)}</div>
    </section>
  `}function Ht(e={},a="t0"){const n=Ye.some(r=>r.code===a)?a:"t0",o=(e==null?void 0:e.fullName)||"Chưa cập nhật họ tên",s=(e==null?void 0:e.headline)||"",l=Array.isArray(e==null?void 0:e.skills)?e.skills:[];if(n==="t2")return`
      <article class="cv-sheet cv-tpl-t2">
        <aside class="cv-aside">
          <div class="cv-aside-avatar-wrap">
            ${ct(e)}
          </div>
          <div>
            <h2 class="cv-name">${t(o)}</h2>
            ${s?`<div class="cv-headline">${t(s)}</div>`:""}
          </div>
          <div>
            <div class="cv-aside-title">${t(i("cv.secContact"))}</div>
            ${dt(e,!0)||`<div class="text-xs">${t(i("common.notUpdated"))}</div>`}
          </div>
          ${l.length>0?`<div>
                  <div class="cv-aside-title">${t(i("cv.secSkillsShort"))}</div>
                  ${Pt(l,!0)}
                </div>`:""}
        </aside>
        <div class="cv-main-col">
          ${It(e==null?void 0:e.objective)}
          ${Rt(e==null?void 0:e.experience)}
          ${Vt(e==null?void 0:e.education)}
        </div>
      </article>
    `;const m=n==="t3"?`
        <header class="cv-sheet-header">
          ${ct(e)}
          <h2 class="cv-name">${t(o)}</h2>
          ${s?`<div class="cv-headline">${t(s)}</div>`:""}
          ${dt(e,!1)}
        </header>
      `:`
        <header class="cv-sheet-header">
          <div class="cv-sheet-header-row">
            ${ct(e)}
            <div class="cv-sheet-header-info">
              <h2 class="cv-name">${t(o)}</h2>
              ${s?`<div class="cv-headline">${t(s)}</div>`:""}
              ${dt(e,!1)}
            </div>
          </div>
        </header>
      `;return`
    <article class="cv-sheet cv-tpl-${t(n)}">
      ${m}
      <div class="cv-sheet-body">
        ${It(e==null?void 0:e.objective)}
        ${Rt(e==null?void 0:e.experience)}
        ${Vt(e==null?void 0:e.education)}
        ${l.length>0?`<section class="cv-sec">
                <h3 class="cv-sec-title">${t(i("cv.secSkills"))}</h3>
                ${Pt(l,!1)}
              </section>`:""}
      </div>
    </article>
  `}function Et(e,{onSaveTemplate:a}={}){var b,T,v;let n=(e==null?void 0:e.templateCode)||"t0",o=n,s=null;const l=()=>Ye.map(u=>`
      <button
        type="button"
        class="cv-template-pill ${u.code===n?"is-active":""}"
        data-cv-tpl="${t(u.code)}"
      >
        <span class="cv-swatch" style="background-color: ${t(u.swatch)}"></span>
        <span>${t(u.name)}</span>
      </button>
    `).join(""),m=new pe({title:`Xem trước CV — ${(e==null?void 0:e.title)||"CV trực tuyến"}`,size:"xl",content:`
      <div class="cv-preview-toolbar no-print">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-xs font-semibold text-muted">Chọn mẫu hiển thị:</span>
          <div class="cv-template-pills" data-cv-tpl-bar>
            ${l()}
          </div>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          ${typeof a=="function"?`<button type="button" class="btn btn-soft btn-sm" data-cv-preview-action="save-tpl" hidden>
                  ${g("save","icon-sm")}
                  <span>Lưu mẫu này</span>
                </button>`:""}
          <button type="button" class="btn btn-primary btn-sm" data-cv-preview-action="print">
            ${g("printer","icon-sm")}
            <span>In / Xuất PDF (A4)</span>
          </button>
        </div>
      </div>
      <div class="cv-preview-stage" data-cv-stage>
        ${Ht((e==null?void 0:e.content)||{},n)}
      </div>
    `,footer:`
      <button type="button" class="btn btn-primary" data-cv-preview-action="print">
        ${g("printer","icon-sm")}
        <span>In / Xuất PDF</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `,onClose:()=>{s&&s()}}).open(),r=(b=m.dialogEl)==null?void 0:b.querySelector("[data-cv-tpl-bar]"),E=(T=m.dialogEl)==null?void 0:T.querySelector("[data-cv-stage]"),k=(v=m.dialogEl)==null?void 0:v.querySelector('[data-cv-preview-action="save-tpl"]'),$=()=>{r&&(r.innerHTML=l()),E&&(E.innerHTML=Ht((e==null?void 0:e.content)||{},n)),k instanceof HTMLElement&&(k.hidden=n===o)};return m.dialogEl&&(s=Z(m.dialogEl,"click","[data-cv-tpl], [data-cv-preview-action]",async(u,c)=>{const f=c.getAttribute("data-cv-tpl");if(f){n=f,$();return}const d=c.getAttribute("data-cv-preview-action");if(d==="print"){document.body.classList.add("is-printing-cv");const p=()=>{document.body.classList.remove("is-printing-cv"),window.removeEventListener("afterprint",p)};window.addEventListener("afterprint",p);try{window.print()}finally{setTimeout(p,300)}return}if(d==="save-tpl"&&typeof a=="function"){const p=c instanceof HTMLButtonElement?c:null;Q(p,!0,"Đang lưu...");try{await a(n),o=n,$(),P.success(`Đã áp dụng mẫu "${ga(n)}" cho CV.`)}catch(h){P.error((h==null?void 0:h.message)||"Không thể lưu mẫu CV.")}finally{Q(p,!1)}}})),m}function we(e,a){const n=Number(e),o=Number(a);if(!Number.isFinite(n)&&!Number.isFinite(o))return i("common.negotiable");const s=l=>{const m=l/1e6;return Number.isInteger(m)?String(m):m.toFixed(1).replace(/\.0$/,"")};return n>0&&o>0?n===o?i("common.salarySingle",{val:s(n)}):i("common.salaryRange",{min:s(n),max:s(o)}):n>0?i("common.salaryFrom",{min:s(n)}):o>0?i("common.salaryTo",{max:s(o)}):i("common.negotiable")}function ge(e){if(!e)return"—";const n=String(e).slice(0,10).split("-");if(n.length!==3)return String(e);if(Le()==="en"){const o=new Date(Number(n[0]),Number(n[1])-1,Number(n[2]));if(!Number.isNaN(o.getTime()))return new Intl.DateTimeFormat("en-US",{month:"short",day:"2-digit",year:"numeric"}).format(o)}return`${n[2]}/${n[1]}/${n[0]}`}function dn(e){return e?(String(e).replace(/^(công ty|cty|tnhh|cổ phần|cp|tập đoàn)\s+/i,"").trim()||String(e)).split(/\s+/).filter(Boolean).slice(0,2).map(o=>o[0]).join("").toUpperCase():"DN"}function qe({logoUrl:e,companyName:a,large:n=!1}={}){const o=n?"company-logo-box is-lg":"company-logo-box";return e?`<div class="${o}"><img src="${t(e)}" alt="Logo ${t(a||"Doanh nghiệp")}" loading="lazy" /></div>`:`<div class="${o}" aria-hidden="true">${t(dn(a))}</div>`}function st(e){return!e||!String(e).trim()?'<span class="text-muted">Chưa cập nhật thông tin.</span>':t(String(e).trim()).replace(/\r?\n/g,"<br />")}function fa(e){if(!e)return null;const a=String(e).trim();return/^https?:\/\//i.test(a)?a:null}async function pn(e){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(e),!0}catch{}try{const a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const n=document.execCommand("copy");return a.remove(),n}catch{return!1}}const un=5*1024*1024,mn=3*1024*1024,hn=["image/jpeg","image/png","image/webp"],vn=["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"];function gn(e){return e?String(e).trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"CV"}function qt(e={}){return`
    <div class="cv-repeater-item" data-edu-row>
      <div class="cv-repeater-head">
        <span class="text-xs font-semibold text-muted">Mục học vấn</span>
        <button type="button" class="btn btn-ghost btn-sm text-danger" data-remove-row>
          ${g("trash","icon-sm")}
          <span>Xóa</span>
        </button>
      </div>
      <div class="form-grid-2">
        <div class="form-group mb-2">
          <label class="form-label">Trường / Cơ sở đào tạo<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="school" maxlength="160" value="${t(e.school||"")}" placeholder="VD: Đại học Bách khoa Hà Nội" />
        </div>
        <div class="form-group mb-2">
          <label class="form-label">Thời gian</label>
          <input type="text" class="form-control" data-field="period" maxlength="60" value="${t(e.period||"")}" placeholder="VD: 2018 - 2022" />
        </div>
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Chuyên ngành</label>
        <input type="text" class="form-control" data-field="major" maxlength="160" value="${t(e.major||"")}" placeholder="VD: Kỹ thuật Phần mềm" />
      </div>
    </div>
  `}function Ot(e={}){return`
    <div class="cv-repeater-item" data-exp-row>
      <div class="cv-repeater-head">
        <span class="text-xs font-semibold text-muted">Kinh nghiệm làm việc</span>
        <button type="button" class="btn btn-ghost btn-sm text-danger" data-remove-row>
          ${g("trash","icon-sm")}
          <span>Xóa</span>
        </button>
      </div>
      <div class="form-grid-2">
        <div class="form-group mb-2">
          <label class="form-label">Công ty<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="company" maxlength="160" value="${t(e.company||"")}" placeholder="VD: TechCorp Việt Nam" />
        </div>
        <div class="form-group mb-2">
          <label class="form-label">Chức danh / Vị trí<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="role" maxlength="160" value="${t(e.role||"")}" placeholder="VD: Java Backend Developer" />
        </div>
      </div>
      <div class="form-group mb-2">
        <label class="form-label">Thời gian</label>
        <input type="text" class="form-control" data-field="period" maxlength="60" value="${t(e.period||"")}" placeholder="VD: 2022 - Hiện tại" />
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Mô tả công việc &amp; thành tựu</label>
        <textarea class="form-textarea" data-field="summary" maxlength="1500" placeholder="Mô tả trách nhiệm chính, dự án nổi bật...">${t(e.summary||"")}</textarea>
      </div>
    </div>
  `}function Bt(e={name:"",level:80}){const a=Number.isFinite(Number(e.level))?Math.max(0,Math.min(100,Number(e.level))):80;return`
    <div class="cv-repeater-item" data-skill-row>
      <div class="cv-skill-row">
        <input type="text" class="form-control" data-field="name" maxlength="100" value="${t(e.name||"")}" placeholder="Tên kỹ năng (VD: Java / Spring Boot)" />
        <input type="number" class="form-control" data-field="level" min="0" max="100" value="${t(a)}" aria-label="Mức độ thành thạo (%)" />
        <button type="button" class="btn btn-ghost btn-icon text-danger" data-remove-row aria-label="Xóa kỹ năng">
          ${g("trash","icon-sm")}
        </button>
      </div>
    </div>
  `}function bn(e){var s,l;const a=e.cvType==="ONLINE",n=ga(e.templateCode),o=a?Ee((s=e.content)==null?void 0:s.avatarUrl):"";return`
    <article class="cv-card ${e.isDefault?"is-default":""}" data-cv-id="${t(e.id)}">
      <div class="cv-card-top">
        <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
          ${o?`<img src="${t(o)}" alt="${t(((l=e.content)==null?void 0:l.fullName)||e.title)}" class="cv-card-avatar-thumb" />`:`<div class="cv-card-icon ${a?"":"is-upload"}">
                  ${g(a?"fileText":"upload")}
                </div>`}
          <div style="min-width: 0; flex: 1;">
            <h3 class="cv-card-title" title="${t(e.title)}">${t(e.title)}</h3>
            <div class="text-xs text-muted mt-1">
              ${a?`Mẫu hiển thị: <strong>${t(n)}</strong> · Cập nhật ${t(ge(e.updatedAt))}`:`Tệp: <strong>${t(e.fileName||"Tệp đính kèm")}</strong> · Cập nhật ${t(ge(e.updatedAt))}`}
            </div>
          </div>
        </div>
      </div>

      <div class="cv-card-badges">
        <span class="badge ${a?"badge-blue":"badge-slate"}">
          ${g(a?"fileText":"upload","icon-sm")}
          <span>${a?"CV trực tuyến":"File tải lên"}</span>
        </span>
        ${e.isDefault?`<span class="badge badge-green">
                ${g("star","icon-sm")}
                <span>Mặc định</span>
              </span>`:""}
        ${e.isPublic?`<span class="badge badge-amber">
                ${g("eye","icon-sm")}
                <span>Đang tìm việc</span>
              </span>`:'<span class="badge badge-slate">Riêng tư</span>'}
        ${e.activeApplicationCount>0?`<span class="badge badge-slate" title="CV đang gắn với đơn ứng tuyển đang xử lý nên tạm khóa xóa">
                ${g("lock","icon-sm")}
                <span>${t(e.activeApplicationCount)} đơn đang xử lý</span>
              </span>`:""}
      </div>

      <div class="cv-card-actions">
        <div class="flex items-center gap-2 flex-wrap">
          ${a?`
                <button type="button" class="btn btn-primary btn-sm" data-cv-action="preview" data-cv-id="${t(e.id)}">
                  ${g("printer","icon-sm")}
                  <span>Xem &amp; In A4</span>
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-cv-action="edit" data-cv-id="${t(e.id)}">
                  ${g("edit","icon-sm")}
                  <span>Chỉnh sửa</span>
                </button>
              `:`
                ${Ee(e.fileUrl)?`<a href="${t(Ee(e.fileUrl))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                        ${g("download","icon-sm")}
                        <span>Xem / Tải tệp</span>
                      </a>`:""}
                <button type="button" class="btn btn-secondary btn-sm" data-cv-action="replace-file" data-cv-id="${t(e.id)}">
                  ${g("upload","icon-sm")}
                  <span>Thay tệp</span>
                </button>
              `}
        </div>

        <div class="flex items-center gap-1 flex-wrap">
          ${e.isDefault?"":`<button type="button" class="btn btn-ghost btn-sm" data-cv-action="set-default" data-cv-id="${t(e.id)}" title="Đặt làm CV mặc định">
                  ${g("star","icon-sm")}
                  <span>Mặc định</span>
                </button>`}
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-cv-action="toggle-public"
            data-cv-id="${t(e.id)}"
            title="Bật hoặc tắt hiển thị cho Nhà tuyển dụng tìm kiếm"
          >
            ${g("eye","icon-sm")}
            <span>${e.isPublic?"Tắt tìm việc":"Bật tìm việc"}</span>
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-sm text-danger"
            data-cv-action="delete"
            data-cv-id="${t(e.id)}"
            aria-label="Xóa CV"
          >
            ${g("trash","icon-sm")}
            <span>Xóa</span>
          </button>
        </div>
      </div>
    </article>
  `}function fn({appRoot:e,query:a,navigate:n}){let o=!1,s=[];const{mainEl:l,cleanup:m}=Be(e,{activePath:"/seeker/cvs",onNavigate:v=>n(v),onOpenChangePassword:()=>ne(),onLogout:()=>re(n),content:`
      <section class="page-header">
        <div>
          <h1>${t(i("cv.pageTitle"))}</h1>
          <p class="page-header-subtitle">
            ${t(i("cv.pageSubtitle"))}
          </p>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" class="btn btn-secondary btn-sm" data-cvs-action="open-upload">
            ${g("upload","icon-sm")}
            <span>${t(i("cv.uploadBtn"))}</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-cvs-action="open-create">
            ${g("plus","icon-sm")}
            <span>${t(i("cv.createBtn"))}</span>
          </button>
        </div>
      </section>

      <div id="seeker-cvs-body">
        ${_({variant:"cards",count:4})}
      </div>
    `}),r=j("#seeker-cvs-body",l),E=()=>{if(r){if(s.length===0){r.innerHTML=ke({iconName:"fileText",title:"Bạn chưa có CV nào",description:"Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.",ctaLabel:"Tạo CV trực tuyến ngay",ctaAction:"open-create"});return}r.innerHTML=`<div class="cv-grid">${s.map(bn).join("")}</div>`}},k=async()=>{if(r){r.innerHTML=_({variant:"cards",count:4});try{const{data:v}=await I.get("/seeker/cvs");if(o)return;s=Array.isArray(v)?v:[],E()}catch(v){if(o)return;r.innerHTML=ie({title:"Không thể tải danh sách CV",message:(v==null?void 0:v.message)||"Đã xảy ra lỗi khi tải danh sách CV của bạn.",retryAction:"retry-cvs"})}}},$=async(v=null)=>{var J,ee,ce,A,B,Y,de;const u=!!v,{user:c}=oe();let f=null;if(!u){try{const W=await I.get("/seeker/profile");f=(W==null?void 0:W.data)||null}catch{f=null}if(o)return}const d=(v==null?void 0:v.content)||{fullName:(f==null?void 0:f.fullName)||(c==null?void 0:c.fullName)||"",headline:"",email:(f==null?void 0:f.email)||(c==null?void 0:c.email)||"",phone:(f==null?void 0:f.phone)||(c==null?void 0:c.phone)||"",address:(f==null?void 0:f.address)||"",avatarUrl:(f==null?void 0:f.avatarUrl)||"",gender:(f==null?void 0:f.gender)||"",dob:(f==null?void 0:f.dob)||"",objective:"",education:[{}],experience:[{}],skills:[{name:"",level:80}]},p=new Date().toLocaleDateString("en-CA");let h=Ee(d.avatarUrl)||"",w=null,S=null;const y=()=>{S&&(URL.revokeObjectURL(S),S=null)},x=(W,me)=>W?`<img src="${t(W)}" alt="${t(me||"Avatar")}" />`:`<span>${t(gn(me))}</span>`,L=d.gender||"",H=d.dob?String(d.dob).slice(0,10):"",V=new pe({title:u?"Chỉnh sửa CV trực tuyến":"Tạo CV trực tuyến mới",size:"lg",closeOnBackdrop:!1,content:`
        <form data-online-cv-form novalidate>
          <div data-form-alert></div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-title">Tiêu đề CV<span class="form-required">*</span></label>
              <input id="cv-title" name="title" type="text" class="form-control" maxlength="180" value="${t((v==null?void 0:v.title)||"")}" placeholder="VD: CV Java Backend Developer" required />
              <span class="form-error" data-error-for="title"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-template">Mẫu hiển thị A4<span class="form-required">*</span></label>
              <select id="cv-template" name="templateCode" class="form-select">
                ${Ye.map(W=>`<option value="${t(W.code)}" ${((v==null?void 0:v.templateCode)||"t0")===W.code?"selected":""}>${t(W.name)} — ${t(W.desc)}</option>`).join("")}
              </select>
              <span class="form-error" data-error-for="templateCode"></span>
            </div>
          </div>

          <div class="form-group">
            <span class="form-label">${t(i("cv.avatarLabel"))}</span>
            <div class="cv-avatar-editor">
              <div class="cv-avatar-editor-preview" data-cv-avatar-preview>
                ${x(h,d.fullName)}
              </div>
              <div class="flex-col gap-2" style="min-width: 0; flex: 1;">
                <div class="flex items-center gap-2 flex-wrap">
                  <label for="cv-avatar-input" class="btn btn-secondary btn-sm">
                    ${g("upload","icon-sm")}
                    <span>${t(i("cv.chooseAvatar"))}</span>
                  </label>
                  <input id="cv-avatar-input" type="file" accept="image/jpeg,image/png,image/webp" hidden />
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm text-danger ${h?"":"hidden"}"
                    data-cv-avatar-remove
                  >
                    ${g("trash","icon-sm")}
                    <span>${t(i("cv.removeAvatar"))}</span>
                  </button>
                </div>
                <span class="form-hint" data-cv-avatar-hint>${t(i("cv.avatarHint"))}</span>
                <span class="form-error" data-error-for="avatarUrl"></span>
              </div>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-fullname">Họ và tên<span class="form-required">*</span></label>
              <input id="cv-fullname" name="fullName" type="text" class="form-control" maxlength="120" value="${t(d.fullName||"")}" required />
              <span class="form-error" data-error-for="fullName"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-headline">Vị trí mong muốn</label>
              <input id="cv-headline" name="headline" type="text" class="form-control" maxlength="120" value="${t(d.headline||"")}" placeholder="VD: Full-Stack Engineer" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-gender">${t(i("cv.genderLabel"))}</label>
              <select id="cv-gender" name="gender" class="form-select">
                <option value="">${t(i("cv.genderPlaceholder"))}</option>
                <option value="Nam" ${L==="Nam"?"selected":""}>${t(Me("Nam"))}</option>
                <option value="Nữ" ${L==="Nữ"?"selected":""}>${t(Me("Nữ"))}</option>
                <option value="Khác" ${L==="Khác"?"selected":""}>${t(Me("Khác"))}</option>
              </select>
              <span class="form-error" data-error-for="gender"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-dob">${t(i("cv.dobLabel"))}</label>
              <input id="cv-dob" name="dob" type="date" class="form-control" max="${t(p)}" value="${t(H)}" />
              <span class="form-error" data-error-for="dob"></span>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-email">Email liên hệ<span class="form-required">*</span></label>
              <input id="cv-email" name="email" type="email" class="form-control" maxlength="120" value="${t(d.email||"")}" required />
              <span class="form-error" data-error-for="email"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-phone">Số điện thoại</label>
              <input id="cv-phone" name="phone" type="tel" class="form-control" maxlength="20" value="${t(d.phone||"")}" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-address">Địa chỉ</label>
            <input id="cv-address" name="address" type="text" class="form-control" maxlength="255" value="${t(d.address||"")}" placeholder="VD: Cầu Giấy, Hà Nội" />
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-objective">Mục tiêu nghề nghiệp</label>
            <textarea id="cv-objective" name="objective" class="form-textarea" maxlength="2000" placeholder="Tóm tắt định hướng phát triển và giá trị bạn mang lại...">${t(d.objective||"")}</textarea>
          </div>

          <div class="form-group">
            <div class="flex items-center justify-between mb-2">
              <span class="form-label">Học vấn</span>
              <button type="button" class="btn btn-soft btn-sm" data-add-row="edu">
                ${g("plus","icon-sm")}
                <span>Thêm học vấn</span>
              </button>
            </div>
            <div class="cv-repeater-list" data-edu-list>
              ${(d.education&&d.education.length>0?d.education:[{}]).map(qt).join("")}
            </div>
          </div>

          <div class="form-group">
            <div class="flex items-center justify-between mb-2">
              <span class="form-label">Kinh nghiệm làm việc</span>
              <button type="button" class="btn btn-soft btn-sm" data-add-row="exp">
                ${g("plus","icon-sm")}
                <span>Thêm kinh nghiệm</span>
              </button>
            </div>
            <div class="cv-repeater-list" data-exp-list>
              ${(d.experience&&d.experience.length>0?d.experience:[{}]).map(Ot).join("")}
            </div>
          </div>

          <div class="form-group">
            <div class="flex items-center justify-between mb-2">
              <span class="form-label">Kỹ năng kèm mức độ (%)</span>
              <button type="button" class="btn btn-soft btn-sm" data-add-row="skill">
                ${g("plus","icon-sm")}
                <span>Thêm kỹ năng</span>
              </button>
            </div>
            <div class="cv-repeater-list" data-skill-list>
              ${(d.skills&&d.skills.length>0?d.skills:[{name:"",level:80}]).map(Bt).join("")}
            </div>
          </div>

          <div class="form-checkbox-row mt-4 mb-0">
            <label class="form-checkbox">
              <input type="checkbox" name="isDefault" ${v?v.isDefault?"checked":"":s.length===0?"checked":""} />
              <span>Đặt làm CV mặc định</span>
            </label>
            <label class="form-checkbox">
              <input type="checkbox" name="isPublic" ${v!=null&&v.isPublic?"checked":""} />
              <span>Bật chế độ Đang tìm việc (cho NTD tìm kiếm)</span>
            </label>
          </div>
        </form>
      `,footer:`
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        <button type="button" class="btn btn-primary" data-cv-submit>
          ${g("save","icon-sm")}
          <span>${u?"Lưu thay đổi":"Tạo CV"}</span>
        </button>
      `}).open(),D=(J=V.dialogEl)==null?void 0:J.querySelector("[data-online-cv-form]"),q=(ee=V.dialogEl)==null?void 0:ee.querySelector("[data-form-alert]"),K=(ce=V.dialogEl)==null?void 0:ce.querySelector("[data-cv-submit]"),R=(A=V.dialogEl)==null?void 0:A.querySelector("#cv-avatar-input"),N=(B=V.dialogEl)==null?void 0:B.querySelector("[data-cv-avatar-preview]"),G=(Y=V.dialogEl)==null?void 0:Y.querySelector("[data-cv-avatar-remove]"),C=(de=V.dialogEl)==null?void 0:de.querySelector("[data-cv-avatar-hint]"),O=W=>{var Ce,Ae,Se;const me=(Ae=(Ce=W.target)==null?void 0:Ce.files)==null?void 0:Ae[0];if(me){if(!hn.includes(me.type)){P.error(i("cv.avatarTypeError")),W.target.value="";return}if(me.size>mn){P.error(i("cv.avatarSizeError")),W.target.value="";return}y(),w=me,S=URL.createObjectURL(me),N&&(N.innerHTML=x(S,((Se=D==null?void 0:D.querySelector("#cv-fullname"))==null?void 0:Se.value)||d.fullName)),G==null||G.classList.remove("hidden"),C&&(C.textContent=i("cv.avatarPending"))}},z=()=>{var W;y(),w=null,h="",R&&(R.value=""),N&&(N.innerHTML=x("",((W=D==null?void 0:D.querySelector("#cv-fullname"))==null?void 0:W.value)||d.fullName)),G==null||G.classList.add("hidden"),C&&(C.textContent=i("cv.avatarHint"))};R==null||R.addEventListener("change",O),G==null||G.addEventListener("click",z);const F=Z(V.dialogEl,"click","[data-add-row], [data-remove-row]",(W,me)=>{var Ae,Se,Qe,Ue;const Ce=me.getAttribute("data-add-row");Ce==="edu"?(Ae=j("[data-edu-list]",D))==null||Ae.insertAdjacentHTML("beforeend",qt()):Ce==="exp"?(Se=j("[data-exp-list]",D))==null||Se.insertAdjacentHTML("beforeend",Ot()):Ce==="skill"?(Qe=j("[data-skill-list]",D))==null||Qe.insertAdjacentHTML("beforeend",Bt()):me.hasAttribute("data-remove-row")&&((Ue=me.closest(".cv-repeater-item"))==null||Ue.remove())}),U=V.onClose;V.onClose=()=>{y(),R==null||R.removeEventListener("change",O),G==null||G.removeEventListener("click",z),F(),U&&U()};const X=async()=>{var Lt;if(!(D instanceof HTMLFormElement))return;ue(D),q&&(q.innerHTML="");const W=new FormData(D),me=String(W.get("title")||"").trim(),Ce=String(W.get("templateCode")||"t0"),Ae=String(W.get("fullName")||"").trim(),Se=String(W.get("email")||"").trim(),Qe=String(W.get("gender")||"").trim(),Ue=String(W.get("dob")||"").trim(),je={};if(me||(je.title="Vui lòng nhập tiêu đề CV."),Ae||(je.fullName="Vui lòng nhập họ và tên."),(!Se||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Se))&&(je.email="Vui lòng nhập địa chỉ email hợp lệ."),Ue&&Ue>=p&&(je.dob=i("cv.dobPastError")),Object.keys(je).length>0){ae(D,je);return}const La=Xe("[data-edu-row]",D).map(te=>{var he,ve,Pe;return{school:((he=j('[data-field="school"]',te))==null?void 0:he.value.trim())||"",major:((ve=j('[data-field="major"]',te))==null?void 0:ve.value.trim())||"",period:((Pe=j('[data-field="period"]',te))==null?void 0:Pe.value.trim())||""}}).filter(te=>te.school),Ca=Xe("[data-exp-row]",D).map(te=>{var he,ve,Pe,Ct;return{company:((he=j('[data-field="company"]',te))==null?void 0:he.value.trim())||"",role:((ve=j('[data-field="role"]',te))==null?void 0:ve.value.trim())||"",period:((Pe=j('[data-field="period"]',te))==null?void 0:Pe.value.trim())||"",summary:((Ct=j('[data-field="summary"]',te))==null?void 0:Ct.value.trim())||""}}).filter(te=>te.company&&te.role),Aa=Xe("[data-skill-row]",D).map(te=>{var he,ve;return{name:((he=j('[data-field="name"]',te))==null?void 0:he.value.trim())||"",level:Math.max(0,Math.min(100,Number((ve=j('[data-field="level"]',te))==null?void 0:ve.value)||0))}}).filter(te=>te.name);Q(K,!0,"Đang lưu...");try{if(w){const he=new FormData;he.append("file",w);const ve=await I.post("/seeker/cvs/avatar",he);h=((Lt=ve==null?void 0:ve.data)==null?void 0:Lt.avatarUrl)||h,w=null}const te={title:me,templateCode:Ce,isDefault:!!W.get("isDefault"),isPublic:!!W.get("isPublic"),content:{fullName:Ae,headline:String(W.get("headline")||"").trim(),email:Se,phone:String(W.get("phone")||"").trim(),address:String(W.get("address")||"").trim(),avatarUrl:h||null,gender:Qe||null,dob:Ue||null,objective:String(W.get("objective")||"").trim(),education:La,experience:Ca,skills:Aa}};u?(await I.put(`/seeker/cvs/${v.id}`,te),P.success("Đã cập nhật CV trực tuyến thành công.")):(await I.post("/seeker/cvs",te),P.success("Đã tạo CV trực tuyến mới.")),V.close(),k()}catch(te){if(te instanceof be&&te.errors){const he={};Object.entries(te.errors).forEach(([ve,Pe])=>{he[ve.replace(/^content\./,"")]=Pe}),ae(D,he)}q&&(q.innerHTML=`<div class="form-alert form-alert-error">${g("alertCircle","icon-sm")}<span>${t((te==null?void 0:te.message)||"Không thể lưu CV.")}</span></div>`)}finally{Q(K,!1)}};K==null||K.addEventListener("click",X),D==null||D.addEventListener("submit",W=>{W.preventDefault(),X()})},b=(v=null)=>{var w,S,y;const u=!!v,c=new pe({title:u?"Thay thế tệp CV đính kèm":"Tải lên CV (PDF / DOC / DOCX)",size:"sm",closeOnBackdrop:!1,content:`
        <form data-upload-cv-form novalidate>
          <div data-upload-alert></div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-title">Tiêu đề CV<span class="form-required">*</span></label>
            <input id="upload-cv-title" name="title" type="text" class="form-control" maxlength="180" value="${t((v==null?void 0:v.title)||"")}" placeholder="VD: CV Nguyễn Minh Anh - PDF" required />
            <span class="form-error" data-error-for="title"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-file">
              ${u?"Chọn tệp CV mới thay thế":"Chọn tệp CV"}<span class="form-required">*</span>
            </label>
            <input
              id="upload-cv-file"
              name="file"
              type="file"
              class="form-control"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              required
            />
            <span class="form-hint">Chấp nhận PDF, DOC, DOCX. Dung lượng tối đa 5MB (kiểm tra chữ ký tệp).</span>
            <span class="form-error" data-error-for="file"></span>
          </div>

          ${u?"":`
                <div class="flex-col gap-2 mt-2">
                  <label class="form-checkbox">
                    <input type="checkbox" name="isDefault" ${s.length===0?"checked":""} />
                    <span>Đặt làm CV mặc định</span>
                  </label>
                  <label class="form-checkbox">
                    <input type="checkbox" name="isPublic" />
                    <span>Bật chế độ Đang tìm việc (cho NTD tìm kiếm)</span>
                  </label>
                </div>
              `}
        </form>
      `,footer:`
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        <button type="button" class="btn btn-primary" data-upload-submit>
          ${g("upload","icon-sm")}
          <span>${u?"Cập nhật tệp":"Tải lên CV"}</span>
        </button>
      `}).open(),f=(w=c.dialogEl)==null?void 0:w.querySelector("[data-upload-cv-form]"),d=(S=c.dialogEl)==null?void 0:S.querySelector("[data-upload-alert]"),p=(y=c.dialogEl)==null?void 0:y.querySelector("[data-upload-submit]"),h=async()=>{var K;if(!(f instanceof HTMLFormElement))return;ue(f),d&&(d.innerHTML="");const x=f.elements.namedItem("title"),L=f.elements.namedItem("file"),H=x&&"value"in x?x.value.trim():"",V=L instanceof HTMLInputElement?(K=L.files)==null?void 0:K[0]:null,D={};if(H||(D.title="Vui lòng nhập tiêu đề CV."),V?V.size>un?D.file="Kích thước tệp không được vượt quá 5MB.":V.type&&!vn.includes(V.type)&&(D.file="Chỉ chấp nhận tệp định dạng PDF, DOC hoặc DOCX."):D.file="Vui lòng chọn tệp PDF, DOC hoặc DOCX.",Object.keys(D).length>0){ae(f,D);return}const q=new FormData;if(q.append("title",H),q.append("file",V),!u){const R=f.elements.namedItem("isDefault"),N=f.elements.namedItem("isPublic");q.append("isDefault",String(!!(R instanceof HTMLInputElement&&R.checked))),q.append("isPublic",String(!!(N instanceof HTMLInputElement&&N.checked)))}Q(p,!0,"Đang tải lên...");try{u?(await I.patch(`/seeker/cvs/${v.id}/settings`,q),P.success("Đã thay thế tệp CV mới thành công.")):(await I.post("/seeker/cvs/upload",q),P.success("Tải lên tệp CV thành công.")),c.close(),k()}catch(R){d&&(d.innerHTML=`<div class="form-alert form-alert-error">${g("alertCircle","icon-sm")}<span>${t((R==null?void 0:R.message)||"Không thể tải lên tệp CV.")}</span></div>`)}finally{Q(p,!1)}};p==null||p.addEventListener("click",h),f==null||f.addEventListener("submit",x=>{x.preventDefault(),h()})},T=Z(l,"click","[data-cvs-action], [data-cv-action], [data-action]",async(v,u)=>{const c=u.getAttribute("data-action");if(c==="retry-cvs"){k();return}if(c==="open-create"){$(null);return}const f=u.getAttribute("data-cvs-action");if(f==="open-create"){$(null);return}if(f==="open-upload"){b(null);return}const d=u.getAttribute("data-cv-action"),p=Number(u.getAttribute("data-cv-id")),h=s.find(w=>w.id===p);if(!(!d||!h)){if(d==="preview"){Et(h,{onSaveTemplate:async w=>{const{data:S}=await I.patch(`/seeker/cvs/${h.id}/settings`,{templateCode:w}),y=s.findIndex(x=>x.id===h.id);y!==-1&&(s[y]=S),E()}});return}if(d==="edit"){$(h);return}if(d==="replace-file"){b(h);return}if(d==="set-default"){try{await I.patch(`/seeker/cvs/${h.id}/settings`,{isDefault:!0}),P.success(`Đã đặt "${h.title}" làm CV mặc định.`),k()}catch(w){P.error((w==null?void 0:w.message)||"Không thể đặt CV mặc định.")}return}if(d==="toggle-public"){const w=!h.isPublic;try{await I.patch(`/seeker/cvs/${h.id}/settings`,{isPublic:w}),P.success(w?`Đã bật chế độ Đang tìm việc cho "${h.title}".`:`Đã chuyển "${h.title}" sang chế độ riêng tư.`),k()}catch(S){P.error((S==null?void 0:S.message)||"Không thể cập nhật trạng thái hiển thị.")}return}if(d==="delete"){if(!await fe({title:"Xóa CV vào Thùng rác",message:`Bạn có chắc chắn muốn chuyển "${h.title}" vào Thùng rác? (Không thể xóa nếu CV đang gắn với đơn ứng tuyển đang xử lý.)`,confirmLabel:"Xóa CV",variant:"danger"}))return;try{await I.delete(`/seeker/cvs/${h.id}`),P.success("Đã chuyển CV vào Thùng rác."),k()}catch(S){P.error((S==null?void 0:S.message)||"Không thể xóa CV này.")}}}});return k().then(()=>{!o&&(a==null?void 0:a.get("action"))==="create"&&$(null)}),()=>{o=!0,T(),m()}}const yn=5*1024*1024,$n=/\.(pdf|doc|docx)$/i;function ya(e,{onSuccess:a,onGoToCvs:n}={}){var z;const o=e.jobId??e.id,s=e.companyName||((z=e.company)==null?void 0:z.companyName)||"Doanh nghiệp";let l=!1,m=!1,r="existing",E=[],k=null,$=null,b=null,T=null;const v=new pe({title:"Nộp hồ sơ ứng tuyển",size:"md",content:`
      <div class="apply-job-banner mb-4">
        <div class="font-semibold" style="color: var(--tx); line-height: 1.35;">${t(e.title)}</div>
        <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
          <span>${t(s)}</span>
          ${e.salaryMin!=null||e.salaryMax!=null?`<span>·</span><span style="color: var(--pr); font-weight: 600;">${t(we(e.salaryMin,e.salaryMax))}</span>`:""}
          ${e.deadline?`<span>·</span><span>Hạn nộp: ${t(ge(e.deadline))}</span>`:""}
        </div>
      </div>

      <div id="apply-form-alert" class="hidden"></div>

      <form id="apply-job-form" novalidate>
        <div class="form-group">
          <label class="form-label">Chọn phương thức nộp CV <span class="required">*</span></label>
          <div class="role-switch-grid" data-apply-mode-group>
            <label class="role-switch-card is-selected" data-apply-mode-card="existing">
              <input type="radio" name="applyMode" value="existing" checked />
              ${g("fileText","icon-sm")}
              <div>
                <div class="role-switch-title">CV có sẵn</div>
                <div class="role-switch-sub">Ưu tiên CV mặc định</div>
              </div>
            </label>
            <label class="role-switch-card" data-apply-mode-card="upload">
              <input type="radio" name="applyMode" value="upload" />
              ${g("upload","icon-sm")}
              <div>
                <div class="role-switch-title">Tải lên CV mới</div>
                <div class="role-switch-sub">PDF, DOC, DOCX ≤ 5MB</div>
              </div>
            </label>
          </div>
        </div>

        <div id="apply-existing-section" class="form-group">
          <label class="form-label">Chọn CV của bạn <span class="required">*</span></label>
          <div id="apply-cv-list">${_({variant:"lines",count:3})}</div>
          <div class="form-error hidden" id="apply-cv-error"></div>
        </div>

        <div id="apply-upload-section" class="hidden">
          <div class="form-group">
            <label class="form-label" for="apply-cv-title">Tiêu đề CV (tùy chọn)</label>
            <input
              type="text"
              id="apply-cv-title"
              name="cvTitle"
              class="form-control"
              maxlength="180"
              placeholder="VD: CV Backend Developer - 2026 (để trống sẽ lấy theo tên tệp)"
            />
          </div>
          <div class="form-group">
            <label class="form-label" for="apply-cv-file">Tệp CV đính kèm <span class="required">*</span></label>
            <input
              type="file"
              id="apply-cv-file"
              name="file"
              class="form-control"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            />
            <div class="form-hint" id="apply-file-hint">
              Chấp nhận định dạng PDF, DOC, DOCX với dung lượng tối đa 5MB.
            </div>
            <div class="form-error hidden" id="apply-file-error"></div>
          </div>
        </div>

        <div class="form-group">
          <div class="flex items-center justify-between">
            <label class="form-label" for="apply-cover-letter">Thư giới thiệu (tùy chọn)</label>
            <span class="text-xs text-muted" id="apply-cover-counter">0 / 3000</span>
          </div>
          <textarea
            id="apply-cover-letter"
            name="coverLetter"
            class="form-textarea"
            rows="4"
            maxlength="3000"
            placeholder="Giới thiệu ngắn gọn về kinh nghiệm, thế mạnh và lý do bạn phù hợp với vị trí này..."
          ></textarea>
          <div class="form-error hidden" id="apply-cover-error"></div>
        </div>

        <div class="form-alert form-alert-info" style="margin-bottom: 0;">
          ${g("info","icon-sm")}
          <span>
            Hệ thống sẽ tự động chụp bản sao cố định (Snapshot) của CV tại thời điểm nộp. Việc chỉnh sửa CV sau này sẽ không làm thay đổi hồ sơ đã gửi cho Nhà tuyển dụng.
          </span>
        </div>
      </form>
    `,footer:`
      <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
      <button type="submit" form="apply-job-form" class="btn btn-primary" id="apply-submit-btn">
        ${g("send","icon-sm")}
        <span>Xác nhận ứng tuyển</span>
      </button>
    `,onClose:()=>{l=!0,b&&b(),T&&T()}}).open(),u=v.dialogEl,c=u==null?void 0:u.querySelector("#apply-job-form"),f=u==null?void 0:u.querySelector("#apply-form-alert"),d=u==null?void 0:u.querySelector("#apply-existing-section"),p=u==null?void 0:u.querySelector("#apply-upload-section"),h=u==null?void 0:u.querySelector("#apply-cv-list"),w=u==null?void 0:u.querySelector("#apply-cv-error");u==null||u.querySelector("#apply-cv-file");const S=u==null?void 0:u.querySelector("#apply-file-hint"),y=u==null?void 0:u.querySelector("#apply-file-error"),x=u==null?void 0:u.querySelector("#apply-cover-letter"),L=u==null?void 0:u.querySelector("#apply-cover-counter"),H=u==null?void 0:u.querySelector("#apply-cover-error"),V=u==null?void 0:u.querySelector("#apply-submit-btn"),D=()=>{f&&(f.className="hidden",f.innerHTML=""),[w,y,H].forEach(F=>{F&&(F.textContent="",F.classList.add("hidden"))})},q=F=>{f&&(f.className="form-alert form-alert-error",f.innerHTML=`${g("alertCircle","icon-sm")}<span>${t(F)}</span>`)},K=(F,U)=>{F&&(F.textContent=U,F.classList.remove("hidden"))},R=F=>{r=F,D(),u==null||u.querySelectorAll("[data-apply-mode-card]").forEach(U=>{const J=U.getAttribute("data-apply-mode-card")===r;U.classList.toggle("is-selected",J);const ee=U.querySelector('input[type="radio"]');ee&&(ee.checked=J)}),d==null||d.classList.toggle("hidden",r!=="existing"),p==null||p.classList.toggle("hidden",r!=="upload")},N=()=>{if(!h)return;if(!E.length){h.innerHTML=`
        <div class="apply-empty-cv">
          <div class="text-sm font-semibold" style="color: var(--tx);">Bạn chưa có CV nào trong hệ thống</div>
          <div class="text-xs text-muted mt-1">
            Bạn có thể chuyển sang tab <strong>Tải lên CV mới</strong> ngay tại đây để ứng tuyển nhanh.
          </div>
          <div class="flex items-center gap-2 mt-3 flex-wrap">
            <button type="button" class="btn btn-primary btn-sm" data-apply-action="switch-upload">
              ${g("upload","icon-sm")}
              <span>Tải lên CV ngay</span>
            </button>
            ${typeof n=="function"?`<button type="button" class="btn btn-secondary btn-sm" data-apply-action="go-cvs">
                    ${g("fileText","icon-sm")}
                    <span>Tạo CV trực tuyến</span>
                  </button>`:""}
          </div>
        </div>
      `;return}const F=[...E].sort((U,X)=>+!!X.isDefault-+!!U.isDefault);(!k||!F.some(U=>U.id===k))&&(k=F[0].id),h.innerHTML=`
      <div class="apply-cv-list">
        ${F.map(U=>{const X=U.id===k,J=U.cvType==="ONLINE";return`
              <label class="apply-cv-option ${X?"is-selected":""}" data-apply-cv-option="${t(U.id)}">
                <input
                  type="radio"
                  name="selectedCvId"
                  value="${t(U.id)}"
                  ${X?"checked":""}
                />
                <div class="apply-cv-option-body">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-semibold text-sm" style="color: var(--tx);">${t(U.title)}</span>
                    ${U.isDefault?`<span class="badge badge-blue">${g("star","icon-sm")}<span>Mặc định</span></span>`:""}
                    <span class="badge ${J?"badge-green":"badge-slate"}">
                      ${t(J?"CV trực tuyến":"File tải lên")}
                    </span>
                  </div>
                  <div class="text-xs text-muted mt-1">
                    ${J?`Mẫu ${t(U.templateCode||"t0").toUpperCase()} · Cập nhật ${t(ge(U.updatedAt))}`:`${t(U.fileName||"Tệp đính kèm")} · Cập nhật ${t(ge(U.updatedAt))}`}
                  </div>
                </div>
              </label>
            `}).join("")}
      </div>
    `},G=async()=>{if(h){h.innerHTML=_({variant:"lines",count:3});try{const{data:F}=await I.get("/seeker/cvs");if(l)return;E=Array.isArray(F)?F:[],N()}catch(F){if(l)return;h.innerHTML=`
        <div class="form-alert form-alert-error" style="margin-bottom: 0;">
          ${g("alertCircle","icon-sm")}
          <span>${t((F==null?void 0:F.message)||"Không thể tải danh sách CV. Bạn có thể thử tải lại hoặc tải lên CV mới.")}</span>
        </div>
      `}}},C=F=>{m=F,V&&(V.disabled=F,V.innerHTML=F?"<span>Đang gửi hồ sơ...</span>":`${g("send","icon-sm")}<span>Xác nhận ứng tuyển</span>`)},O=async F=>{var X;if(F.preventDefault(),m)return;D();const U=((x==null?void 0:x.value)||"").trim();if(U.length>3e3){K(H,"Thư giới thiệu tối đa 3000 ký tự.");return}if(r==="existing"){if(!k){K(w,"Vui lòng chọn một CV để ứng tuyển hoặc chuyển sang Tải lên CV mới.");return}}else{if(!$){K(y,"Vui lòng chọn tệp CV định dạng PDF, DOC hoặc DOCX.");return}if(!$n.test($.name)){K(y,"Chỉ chấp nhận tệp định dạng .pdf, .doc hoặc .docx.");return}if($.size>yn){K(y,"Dung lượng tệp CV vượt quá giới hạn tối đa 5MB.");return}}C(!0);try{let J;if(r==="existing")J=await I.post("/applications",{jobId:o,cvId:k,coverLetter:U||null});else{const ee=new FormData;ee.append("jobId",String(o)),ee.append("file",$);const ce=(((X=u==null?void 0:u.querySelector("#apply-cv-title"))==null?void 0:X.value)||"").trim();ce&&ee.append("cvTitle",ce),U&&ee.append("coverLetter",U),J=await I.post("/applications",ee)}if(l)return;P.success((J==null?void 0:J.message)||"Nộp hồ sơ ứng tuyển thành công!"),v.close(),typeof a=="function"&&a(J==null?void 0:J.data)}catch(J){if(l)return;C(!1),q((J==null?void 0:J.message)||"Không thể nộp hồ sơ ứng tuyển. Vui lòng thử lại."),P.error((J==null?void 0:J.message)||"Nộp hồ sơ ứng tuyển thất bại.")}};return c==null||c.addEventListener("submit",O),x==null||x.addEventListener("input",()=>{L&&(L.textContent=`${x.value.length} / 3000`)}),u&&(b=Z(u,"click","[data-apply-action]",(F,U)=>{const X=U.getAttribute("data-apply-action");if(X==="switch-upload"){R("upload");return}X==="go-cvs"&&(v.close(),typeof n=="function"&&n())}),T=Z(u,"change",'input[name="applyMode"], input[name="selectedCvId"], #apply-cv-file',(F,U)=>{var X;if(U.name==="applyMode"){R(U.value);return}if(U.name==="selectedCvId"){k=Number(U.value),u.querySelectorAll("[data-apply-cv-option]").forEach(J=>{J.classList.toggle("is-selected",Number(J.getAttribute("data-apply-cv-option"))===k)});return}U.id==="apply-cv-file"&&U instanceof HTMLInputElement&&($=((X=U.files)==null?void 0:X[0])||null,S&&(S.textContent=$?`Đã chọn: ${$.name} (${($.size/1024/1024).toFixed(2)} MB)`:"Chấp nhận định dạng PDF, DOC, DOCX với dung lượng tối đa 5MB."),y&&(y.textContent="",y.classList.add("hidden")))})),G(),v}const xn={APPROVED:{label:"Đang tuyển",cls:"badge-green"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},DRAFT:{label:"Bản nháp",cls:"badge-slate"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}};function kt(e,{onOpenCompany:a,onLoaded:n,onSavedChange:o,onApplied:s,onNavigate:l}={}){var h,w,S;let m=!1,r=null,E=!1,k=null;const $=new pe({title:"Chi tiết Tin tuyển dụng",size:"lg",content:`<div data-job-detail-body>${_({variant:"lines",count:7})}</div>`,footer:`
      <div class="job-detail-footer-actions" data-job-detail-footer>
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${g("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      </div>
    `,onClose:()=>{m=!0,k&&k()}}).open(),b=(h=$.dialogEl)==null?void 0:h.querySelector("[data-job-detail-body]"),T=(w=$.dialogEl)==null?void 0:w.querySelector(".modal-title"),v=(S=$.dialogEl)==null?void 0:S.querySelector("[data-job-detail-footer]"),u=()=>{if(!v)return;const{role:y}=oe(),x=y===M.SEEKER||y===M.GUEST;if(!r||!x){v.innerHTML=`
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${g("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      `;return}const L=!!r.saved,H=!!r.expired,V=r.status==="APPROVED",D=!!r.alreadyApplied,q=H||!V||D;let K="Ứng tuyển ngay",R="send";D?(K="Đã ứng tuyển",R="checkCircle"):H?(K="Đã hết hạn",R="clock"):V||(K="Ngừng tuyển",R="lock"),v.innerHTML=`
      <button type="button" class="btn btn-soft" data-job-action="share">
        ${g("share2","icon-sm")}
        <span>Chia sẻ</span>
      </button>
      <button
        type="button"
        class="btn ${L?"btn-saved-active":"btn-secondary"}"
        data-job-action="toggle-save"
        ${E?"disabled":""}
      >
        ${g("bookmark","icon-sm")}
        <span>${L?"Đã lưu":"Lưu việc làm"}</span>
      </button>
      <button
        type="button"
        class="btn ${q?"btn-secondary":"btn-primary"}"
        data-job-action="apply"
        ${q?"disabled":""}
      >
        ${g(R,"icon-sm")}
        <span>${t(K)}</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `},c=y=>{if(!b)return;r=y,T&&(T.textContent=y.title||"Chi tiết Tin tuyển dụng");const x=y.company,L=fa(x==null?void 0:x.website),H=xn[y.status]||{label:y.status,cls:"badge-slate"};b.innerHTML=`
      <div class="detail-header-row">
        ${qe({logoUrl:x==null?void 0:x.logoUrl,companyName:x==null?void 0:x.companyName,large:!0})}
        <div style="flex: 1; min-width: 0;">
          <h3 style="line-height: 1.3;">${t(y.title)}</h3>
          ${x?`
                <button
                  type="button"
                  class="job-card-company-btn mt-2"
                  style="font-size: 0.875rem;"
                  data-job-action="open-company"
                  data-company-id="${t(x.id)}"
                >
                  <span>${t(x.companyName)}</span>
                  ${x.verified?`<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
                </button>
              `:""}
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${y.expired?`<span class="badge badge-red">
                    ${g("clock","icon-sm")}
                    <span>Đã hết hạn</span>
                  </span>`:`<span class="badge ${t(H.cls)}">
                    ${g("checkCircle","icon-sm")}
                    <span>${t(H.label)}</span>
                  </span>`}
            ${y.industryName?`<span class="badge badge-blue">${t(y.industryName)}</span>`:""}
            <span class="badge badge-slate">
              ${g("calendar","icon-sm")}
              <span>Hạn nộp: ${t(ge(y.deadline))}</span>
            </span>
            <span class="badge badge-slate">
              ${g("eye","icon-sm")}
              <span>${t(y.viewCount)} lượt xem</span>
            </span>
          </div>
        </div>
      </div>

      ${y.expired?`
            <div class="form-alert form-alert-warning mb-4">
              ${g("alertTriangle","icon-sm")}
              <span>Tin tuyển dụng này đã quá hạn nộp hồ sơ (${t(ge(y.deadline))}).</span>
            </div>
          `:""}

      <div class="detail-meta-grid">
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("dollarSign","icon-sm")}<span>Mức lương</span></div>
          <div class="detail-meta-value" style="color: var(--pr);">
            ${t(we(y.salaryMin,y.salaryMax))}
          </div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("mapPin","icon-sm")}<span>Địa điểm</span></div>
          <div class="detail-meta-value">${t(y.location)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("briefcase","icon-sm")}<span>Hình thức</span></div>
          <div class="detail-meta-value">${t(y.workType)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("award","icon-sm")}<span>Cấp bậc</span></div>
          <div class="detail-meta-value">${t(y.level)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("clock","icon-sm")}<span>Kinh nghiệm</span></div>
          <div class="detail-meta-value">${t(y.experienceReq||"Không yêu cầu")}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("users","icon-sm")}<span>Số lượng tuyển</span></div>
          <div class="detail-meta-value">${t(y.quantity)} ứng viên</div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Mô tả công việc</h4>
        <div class="detail-richtext">${st(y.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Yêu cầu ứng viên</h4>
        <div class="detail-richtext">${st(y.requirements)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Quyền lợi được hưởng</h4>
        <div class="detail-richtext">${st(y.benefits)}</div>
      </div>

      ${x?`
            <div class="detail-section">
              <h4 class="detail-section-title">Thông tin doanh nghiệp</h4>
              <div class="company-mini-card">
                <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
                  ${qe({logoUrl:x.logoUrl,companyName:x.companyName})}
                  <div style="min-width: 0;">
                    <div class="font-semibold flex items-center gap-1" style="color: var(--tx);">
                      <span class="truncate">${t(x.companyName)}</span>
                      ${x.verified?`<span class="verified-inline-icon" title="Đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
                    </div>
                    <div class="text-xs text-muted mt-1">
                      ${t([x.companySize,x.address].filter(Boolean).join(" · ")||"Thông tin doanh nghiệp trên JobWeb")}
                    </div>
                    ${L?`<a href="${t(L)}" target="_blank" rel="noopener noreferrer" class="text-xs flex items-center gap-1 mt-1">
                            <span>${t(L)}</span>
                            ${g("externalLink","icon-sm")}
                          </a>`:""}
                  </div>
                </div>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-job-action="open-company"
                  data-company-id="${t(x.id)}"
                >
                  ${g("building","icon-sm")}
                  <span>Xem hồ sơ công ty</span>
                </button>
              </div>
            </div>
          `:""}
    `,u()},f=async()=>{if(!r||E)return;const{role:y}=oe();if(y===M.GUEST){P.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),$e({onSuccess:()=>{m||p()}});return}if(y!==M.SEEKER){P.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}E=!0,u();try{if(r.saved){if(await I.delete(`/seeker/saved-jobs/${encodeURIComponent(r.id)}`),m)return;r={...r,saved:!1},P.success("Đã bỏ lưu việc làm.")}else{if(await I.post(`/seeker/saved-jobs/${encodeURIComponent(r.id)}`),m)return;r={...r,saved:!0},P.success("Đã lưu việc làm vào danh sách của bạn.")}typeof o=="function"&&o(r.id,r.saved)}catch(x){m||P.error((x==null?void 0:x.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{E=!1,m||u()}},d=()=>{if(!r||r.expired||r.status!=="APPROVED"||r.alreadyApplied)return;const{role:y}=oe();if(y===M.GUEST){P.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để nộp hồ sơ ứng tuyển."),$e({onSuccess:()=>{m||p()}});return}if(y!==M.SEEKER){P.warning("Chỉ tài khoản Ứng viên mới có thể ứng tuyển.");return}ya(r,{onSuccess:()=>{m||!r||(r={...r,alreadyApplied:!0},u(),typeof s=="function"&&s(r.id))},onGoToCvs:()=>{$.close(),typeof l=="function"&&l("/seeker/cvs")}})},p=async()=>{if(b){b.innerHTML=_({variant:"lines",count:7});try{const{data:y}=await I.get(`/jobs/${encodeURIComponent(e)}`);if(m)return;c(y),typeof n=="function"&&n(y)}catch(y){if(m)return;b.innerHTML=ie({title:"Không thể tải chi tiết việc làm",message:(y==null?void 0:y.message)||"Tin tuyển dụng không tồn tại hoặc đã ngừng hiển thị.",retryAction:"retry-job-detail"})}}};return $.dialogEl&&(k=Z($.dialogEl,"click","[data-job-action], [data-action]",async(y,x)=>{var V;if(x.getAttribute("data-action")==="retry-job-detail"){p();return}const H=x.getAttribute("data-job-action");if(H==="share"){const D=(r==null?void 0:r.id)||e,q=`${window.location.origin}${window.location.pathname}#/?job=${encodeURIComponent(D)}`;await pn(q)?P.success("Đã sao chép đường dẫn tin tuyển dụng vào clipboard!"):P.info(`Đường dẫn chia sẻ: ${q}`);return}if(H==="toggle-save"){await f();return}if(H==="apply"){d();return}if(H==="open-company"){const D=Number(x.getAttribute("data-company-id")||((V=r==null?void 0:r.company)==null?void 0:V.id));Number.isFinite(D)&&($.close(),typeof a=="function"&&a(D))}})),p(),$}function $a(e,{onOpenJob:a}={}){var k,$;let n=!1,o=null;const s=new pe({title:"Hồ sơ Doanh nghiệp",size:"lg",content:`<div data-company-modal-body>${_({variant:"lines",count:6})}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{n=!0,o&&o()}}).open(),l=(k=s.dialogEl)==null?void 0:k.querySelector("[data-company-modal-body]"),m=($=s.dialogEl)==null?void 0:$.querySelector(".modal-title"),r=b=>{if(!l)return;m&&(m.textContent=b.companyName||"Hồ sơ Doanh nghiệp");const T=fa(b.website),v=Array.isArray(b.openJobs)?b.openJobs:[];l.innerHTML=`
      <div class="detail-header-row">
        ${qe({logoUrl:b.logoUrl,companyName:b.companyName,large:!0})}
        <div style="flex: 1; min-width: 0;">
          <div class="flex items-center gap-2 flex-wrap">
            <h3>${t(b.companyName)}</h3>
            ${b.verified?`<span class="badge badge-green">
                    ${g("checkCircle","icon-sm")}
                    <span>Đã xác minh</span>
                  </span>`:'<span class="badge badge-slate">Chưa xác minh</span>'}
          </div>
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${b.industryName?`<span class="badge badge-blue">${t(b.industryName)}</span>`:""}
            ${b.companySize?`<span class="badge badge-slate">
                    ${g("users","icon-sm")}
                    <span>${t(b.companySize)}</span>
                  </span>`:""}
            <span class="badge badge-slate">
              ${g("briefcase","icon-sm")}
              <span>${t(b.openJobCount)} vị trí đang tuyển</span>
            </span>
          </div>
        </div>
      </div>

      <div class="company-info-list">
        <div class="company-info-item">
          ${g("mapPin","icon-sm")}
          <span>${t(b.address||"Chưa cập nhật địa chỉ")}</span>
        </div>
        <div class="company-info-item">
          ${g("globe","icon-sm")}
          ${T?`<a href="${t(T)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 truncate">
                  <span class="truncate">${t(T)}</span>
                  ${g("externalLink","icon-sm")}
                </a>`:'<span class="text-muted">Chưa cập nhật website</span>'}
        </div>
        ${b.contactEmail?`<div class="company-info-item">
                ${g("mail","icon-sm")}
                <span class="truncate">${t(b.contactEmail)}</span>
              </div>`:""}
        ${b.contactPhone?`<div class="company-info-item">
                ${g("phone","icon-sm")}
                <span>${t(b.contactPhone)}</span>
              </div>`:""}
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Giới thiệu doanh nghiệp</h4>
        <div class="detail-richtext">${st(b.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Vị trí đang tuyển (${t(v.length)})</h4>
        ${v.length===0?ke({iconName:"briefcase",title:"Hiện chưa có vị trí đang mở tuyển",description:"Doanh nghiệp này chưa có tin tuyển dụng nào đang hoạt động."}):`
              <div class="flex-col gap-2">
                ${v.map(u=>`
                  <div class="company-open-job-item">
                    <div style="flex: 1; min-width: 220px;">
                      <button
                        type="button"
                        class="job-card-title-btn"
                        data-company-open-job="${t(u.id)}"
                      >
                        ${t(u.title)}
                      </button>
                      <div class="job-card-meta-muted mt-2">
                        <span class="job-card-meta-item">
                          ${g("mapPin","icon-sm")}
                          <span>${t(u.location)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${g("briefcase","icon-sm")}
                          <span>${t(u.workType)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${g("calendar","icon-sm")}
                          <span>Hạn nộp: ${t(ge(u.deadline))}</span>
                        </span>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="job-salary-tag">${t(we(u.salaryMin,u.salaryMax))}</span>
                      <button
                        type="button"
                        class="btn btn-soft btn-sm"
                        data-company-open-job="${t(u.id)}"
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                `).join("")}
              </div>
            `}
      </div>
    `},E=async()=>{if(l){l.innerHTML=_({variant:"lines",count:6});try{const{data:b}=await I.get(`/companies/${encodeURIComponent(e)}`);if(n)return;r(b)}catch(b){if(n)return;l.innerHTML=ie({title:"Không thể tải hồ sơ doanh nghiệp",message:(b==null?void 0:b.message)||"Doanh nghiệp không tồn tại hoặc đã ngừng hoạt động.",retryAction:"retry-company"})}}};return s.dialogEl&&(o=Z(s.dialogEl,"click","[data-action], [data-company-open-job]",(b,T)=>{if(T.getAttribute("data-action")==="retry-company"){E();return}const u=T.getAttribute("data-company-open-job");if(u){const c=Number(u);s.close(),typeof a=="function"&&Number.isFinite(c)&&a(c)}})),E(),s}function En(e){if(!e)return"";const a=new Date(e);return Number.isNaN(a.getTime())?String(e):new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function kn(e,a){const n=a.has(e.jobId),o=!e.canApply||e.expired||e.alreadyApplied;let s="Ứng tuyển ngay",l="send";return e.alreadyApplied?(s="Đã ứng tuyển",l="checkCircle"):e.expired?(s="Đã hết hạn",l="clock"):e.canApply||(s="Ngừng tuyển",l="lock"),`
    <article class="job-card ${e.expired?"is-expired":""}" data-saved-job-id="${t(e.jobId)}">
      <div class="job-card-top">
        ${qe({logoUrl:e.companyLogoUrl,companyName:e.companyName})}
        <div class="job-card-head">
          <button
            type="button"
            class="job-card-title-btn"
            data-saved-action="open-job"
            data-job-id="${t(e.jobId)}"
          >
            ${t(e.title)}
          </button>
          <button
            type="button"
            class="job-card-company-btn"
            data-saved-action="open-company"
            data-company-id="${t(e.companyId)}"
          >
            <span class="truncate">${t(e.companyName||"Doanh nghiệp")}</span>
            ${e.companyVerified?`<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
          </button>
        </div>
        <span class="job-salary-tag">
          ${t(we(e.salaryMin,e.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${g("mapPin","icon-sm")}
          <span>${t(e.location)}</span>
        </span>
        <span class="job-meta-pill">
          ${g("briefcase","icon-sm")}
          <span>${t(e.workType)}</span>
        </span>
        <span class="job-meta-pill">
          ${g("award","icon-sm")}
          <span>${t(e.level)}</span>
        </span>
        ${e.industryName?`<span class="job-meta-pill">${t(e.industryName)}</span>`:""}
        ${e.alreadyApplied?`<span class="badge badge-green">${g("checkCircle","icon-sm")}<span>Đã ứng tuyển</span></span>`:""}
        ${e.expired?`<span class="badge badge-red">${g("clock","icon-sm")}<span>Đã hết hạn</span></span>`:""}
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          <span class="job-card-meta-item">
            ${g("calendar","icon-sm")}
            <span>Hạn nộp: ${t(ge(e.deadline))}</span>
          </span>
          <span class="job-card-meta-item">
            ${g("bookmark","icon-sm")}
            <span>Đã lưu: ${t(En(e.savedAt))}</span>
          </span>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            data-saved-action="unsave"
            data-job-id="${t(e.jobId)}"
            ${n?"disabled":""}
            title="Bỏ lưu việc làm này"
          >
            ${g("trash","icon-sm")}
            <span>${n?"Đang bỏ lưu...":"Bỏ lưu"}</span>
          </button>
          <button
            type="button"
            class="btn ${o?"btn-secondary":"btn-primary"} btn-sm"
            data-saved-action="apply"
            data-job-id="${t(e.jobId)}"
            ${o?"disabled":""}
          >
            ${g(l,"icon-sm")}
            <span>${t(s)}</span>
          </button>
        </div>
      </div>
    </article>
  `}function Tn({appRoot:e,navigate:a}){let n=!1,o=[],s="",l="ALL";const m=new Set,r=x=>Oe(x,a),{mainEl:E,cleanup:k}=Be(e,{activePath:"/seeker/saved",onNavigate:x=>a(x),onOpenLogin:()=>$e({onSuccess:r}),onOpenRegister:()=>He({onSuccess:r}),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Việc làm đã lưu</h1>
          <p class="page-header-subtitle">
            Theo dõi các cơ hội nghề nghiệp bạn quan tâm, lọc nhanh và ứng tuyển trước khi hết hạn nộp hồ sơ.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-saved-nav="/">
          ${g("search","icon-sm")}
          <span>Tìm thêm việc làm</span>
        </button>
      </section>

      <section class="card mb-6">
        <div class="card-body">
          <div class="saved-filter-bar">
            <div class="search-input-wrap" style="flex: 1; min-width: 220px;">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="saved-quick-search"
                class="form-control"
                placeholder="Lọc nhanh theo tiêu đề công việc, tên công ty, địa điểm..."
                aria-label="Lọc nhanh việc làm đã lưu"
              />
            </div>

            <div class="saved-status-pills" role="group" aria-label="Lọc theo trạng thái">
              <button type="button" class="btn btn-sm btn-primary" data-saved-status="ALL">Tất cả</button>
              <button type="button" class="btn btn-sm btn-secondary" data-saved-status="ACTIVE">Còn hạn</button>
              <button type="button" class="btn btn-sm btn-secondary" data-saved-status="EXPIRED">Đã hết hạn</button>
              <button type="button" class="btn btn-sm btn-secondary" data-saved-status="APPLIED">Đã ứng tuyển</button>
            </div>
          </div>
          <div class="text-xs text-muted mt-3" id="saved-summary-text">Đang tải danh sách việc làm đã lưu...</div>
        </div>
      </section>

      <section id="saved-jobs-container" aria-live="polite">
        ${_({variant:"cards",count:4})}
      </section>
    `}),$=j("#saved-quick-search",E),b=j("#saved-summary-text",E),T=j("#saved-jobs-container",E),v=()=>{const x=s.trim().toLowerCase();return o.filter(L=>l==="ACTIVE"&&(L.expired||L.status!=="APPROVED")||l==="EXPIRED"&&!L.expired||l==="APPLIED"&&!L.alreadyApplied?!1:x?[L.title,L.companyName,L.location,L.industryName,L.level].filter(Boolean).join(" ").toLowerCase().includes(x):!0)},u=()=>{E==null||E.querySelectorAll("[data-saved-status]").forEach(x=>{const H=x.getAttribute("data-saved-status")===l;x.classList.toggle("btn-primary",H),x.classList.toggle("btn-secondary",!H)})},c=()=>{if(!T)return;const x=v();if(b&&(b.textContent=o.length===0?"Bạn chưa lưu tin tuyển dụng nào.":`Đang hiển thị ${x.length} / ${o.length} việc làm đã lưu (sắp xếp mới lưu nhất).`),o.length===0){T.innerHTML=ke({iconName:"bookmark",title:"Chưa có việc làm đã lưu",description:"Nhấn nút Lưu trên các tin tuyển dụng để đánh dấu và quay lại ứng tuyển bất cứ lúc nào.",ctaLabel:"Khám phá việc làm ngay",ctaAction:"go-home"});return}if(x.length===0){T.innerHTML=ke({iconName:"search",title:"Không có việc làm khớp bộ lọc",description:"Thử thay đổi từ khóa hoặc chọn lại trạng thái lọc để xem toàn bộ danh sách đã lưu.",ctaLabel:"Đặt lại bộ lọc",ctaAction:"reset-saved-filter"});return}T.innerHTML=`<div class="job-grid">${x.map(L=>kn(L,m)).join("")}</div>`},f=async()=>{if(T){T.innerHTML=_({variant:"cards",count:4});try{const{data:x}=await I.get("/seeker/saved-jobs");if(n)return;o=Array.isArray(x)?x:[],c()}catch(x){if(n)return;b&&(b.textContent="Không thể tải danh sách việc làm đã lưu."),T.innerHTML=ie({title:"Không thể tải danh sách việc làm đã lưu",message:(x==null?void 0:x.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-saved"})}}},d=x=>{o=o.map(L=>L.jobId===x?{...L,alreadyApplied:!0,canApply:!1}:L),c()},p=async x=>{if(!m.has(x)){m.add(x),c();try{if(await I.delete(`/seeker/saved-jobs/${encodeURIComponent(x)}`),n)return;m.delete(x),o=o.filter(L=>L.jobId!==x),c(),P.success("Đã bỏ lưu việc làm.")}catch(L){if(n)return;m.delete(x),c(),P.error((L==null?void 0:L.message)||"Không thể bỏ lưu việc làm.")}}},h=x=>{kt(x,{onOpenCompany:L=>w(L),onNavigate:L=>a(L),onSavedChange:(L,H)=>{n||(H?f():(o=o.filter(V=>V.jobId!==L),c()))},onApplied:L=>{n||d(L)}})},w=x=>{$a(x,{onOpenJob:L=>h(L)})},S=x=>{var L;s=((L=x.target)==null?void 0:L.value)||"",c()};$==null||$.addEventListener("input",S);const y=Z(E,"click","[data-saved-action], [data-saved-status], [data-saved-nav], [data-action]",(x,L)=>{const H=L.getAttribute("data-saved-nav");if(H){a(H);return}const V=L.getAttribute("data-saved-status");if(V){l=V,u(),c();return}const D=L.getAttribute("data-action");if(D==="retry-saved"){f();return}if(D==="go-home"){a("/");return}if(D==="reset-saved-filter"){s="",l="ALL",$&&($.value=""),u(),c();return}const q=L.getAttribute("data-saved-action"),K=Number(L.getAttribute("data-job-id"));if(q==="open-job"&&Number.isFinite(K)){h(K);return}if(q==="open-company"){const R=Number(L.getAttribute("data-company-id"));Number.isFinite(R)&&w(R);return}if(q==="unsave"&&Number.isFinite(K)){p(K);return}if(q==="apply"&&Number.isFinite(K)){const R=o.find(N=>N.jobId===K);if(!R||R.expired||!R.canApply||R.alreadyApplied)return;ya(R,{onSuccess:()=>d(K),onGoToCvs:()=>a("/seeker/cvs")})}});return f(),()=>{n=!0,$==null||$.removeEventListener("input",S),y(),k()}}const Ke=Object.freeze({SUBMITTED:{label:"Đã nộp",cls:"badge-blue"},REVIEWING:{label:"Đang xem xét",cls:"badge-amber"},ACCEPTED:{label:"Phù hợp",cls:"badge-green"},INTERVIEW:{label:"Phỏng vấn",cls:"badge-blue"},REJECTED:{label:"Từ chối",cls:"badge-red"},WITHDRAWN:{label:"Đã rút hồ sơ",cls:"badge-slate"}}),yt=["SUBMITTED","REVIEWING","ACCEPTED","INTERVIEW","REJECTED","WITHDRAWN"];function lt(e){const a=Ke[e]||{label:e||"—",cls:"badge-slate"},n=Ke[e]?ta(e):a.label;return`<span class="badge ${t(a.cls)}">${t(n)}</span>`}function Te(e){if(!e)return"—";const a=new Date(e);return Number.isNaN(a.getTime())?String(e):new Intl.DateTimeFormat(Le()==="en"?"en-US":"vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function wn(e){if(!e)return"";const a=new Date(e);if(Number.isNaN(a.getTime()))return"";const n=o=>String(o).padStart(2,"0");return`${a.getFullYear()}-${n(a.getMonth()+1)}-${n(a.getDate())}T${n(a.getHours())}:${n(a.getMinutes())}`}function Tt(e,a){return!e&&!a?"":`
    <div class="interview-box">
      <div class="interview-box-head">
        ${g("calendar","icon-sm")}
        <span>${t(i("applications.interviewBoxTitle"))}</span>
      </div>
      <div class="interview-box-grid">
        ${e?`
          <div class="interview-box-row">
            <span class="text-xs text-muted">${t(i("applications.interviewTime"))}</span>
            <strong>${t(Te(e))}</strong>
          </div>
        `:""}
        ${a?`
          <div class="interview-box-row">
            <span class="text-xs text-muted">${t(i("applications.interviewLocation"))}</span>
            <strong>${t(a)}</strong>
          </div>
        `:""}
      </div>
    </div>
  `}function xa(e){const a=Array.isArray(e)?e:[];return a.length===0?`<p class="text-sm text-muted">${t(i("applications.timelineEmpty"))}</p>`:`
    <ol class="ats-timeline">
      ${a.map((n,o)=>{const s=o===a.length-1,l=Ke[n.toStatus]||{label:n.toStatus,cls:"badge-slate"},m=Ke[n.toStatus]?ta(n.toStatus):l.label;return`
            <li class="ats-timeline-item ${s?"is-latest":""}">
              <span class="ats-timeline-dot" aria-hidden="true"></span>
              <div class="ats-timeline-card">
                <div class="ats-timeline-head">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${t(l.cls)}">${t(m)}</span>
                    ${n.actorName?`<span class="text-xs text-muted">${t(i("common.byActor"))} <strong>${t(n.actorName)}</strong></span>`:""}
                  </div>
                  <span class="text-xs text-muted">${t(Te(n.createdAt))}</span>
                </div>
                ${n.note?`<p class="ats-timeline-note">${t(n.note)}</p>`:""}
              </div>
            </li>
          `}).join("")}
    </ol>
  `}function wt(e){if(!e){P.warning(i("cv.snapshotMissing"));return}if(e.cvType==="UPLOAD"){const a=Ee(e.fileUrl);a?window.open(a,"_blank","noopener,noreferrer"):P.warning(i("cv.snapshotFileUnavailable"));return}Et({title:`${e.title||"CV"} ${i("cv.snapshotSuffix")}`,templateCode:e.templateCode||"t0",content:e.content||{}})}function Sn(e,{onWithdrawn:a}={}){var E;let n=null,o=null;const s=new pe({title:"Chi tiết hồ sơ ứng tuyển",size:"lg",content:`<div data-app-detail-body>${_(4)}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{o&&o()}}).open(),l=(E=s.dialogEl)==null?void 0:E.querySelector("[data-app-detail-body]"),m=()=>{if(!l||!n)return;const k=n.cvSnapshot||{},$=n.status==="SUBMITTED",b=n.jobDeleted||n.jobStatus==="CLOSED"||n.jobStatus==="HIDDEN";l.innerHTML=`
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div class="flex items-start gap-3">
                ${qe({logoUrl:n.companyLogoUrl,companyName:n.companyName})}
                <div>
                  <h3 style="margin: 0; font-size: 1.05rem;">${t(n.jobTitle)}</h3>
                  <div class="text-sm text-muted mt-1">${t(n.companyName||"Doanh nghiệp")}</div>
                  <div class="flex items-center gap-2 flex-wrap mt-2">
                    ${lt(n.status)}
                    ${n.location?`<span class="job-meta-pill">${g("mapPin","icon-sm")}<span>${t(n.location)}</span></span>`:""}
                    ${n.salaryMin||n.salaryMax?`<span class="job-meta-pill">${t(we(n.salaryMin,n.salaryMax))}</span>`:""}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-detail-action="view-cv">
                  ${g(k.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                  <span>${k.cvType==="UPLOAD"?"Tải tệp CV đã nộp":"Xem CV snapshot"}</span>
                </button>
                ${$?`<button type="button" class="btn btn-danger btn-sm" data-detail-action="withdraw">
                        ${g("rotateCcw","icon-sm")}
                        <span>Rút hồ sơ</span>
                      </button>`:""}
              </div>
            </div>

            ${b?`
              <div class="form-alert form-alert-info mt-3">
                ${g("info","icon-sm")}
                <span>
                  Tin tuyển dụng gốc hiện đã <strong>${n.jobDeleted?"được gỡ bỏ":"đóng tuyển"}</strong>.
                  Hồ sơ ứng tuyển và bản chụp CV của bạn vẫn được lưu giữ nguyên vẹn để tra cứu.
                </span>
              </div>
            `:""}
          </div>
        </div>

        ${Tt(n.interviewTime,n.interviewLocation)}

        ${n.employerFeedback?`
          <div class="feedback-box ${n.status==="REJECTED"?"is-rejected":""}">
            <div class="feedback-box-title">
              ${g(n.status==="REJECTED"?"alertCircle":"info","icon-sm")}
              <span>Phản hồi từ Nhà tuyển dụng</span>
            </div>
            <p class="feedback-box-text">${t(n.employerFeedback)}</p>
          </div>
        `:""}

        ${n.coverLetter?`
          <div class="card">
            <div class="card-body">
              <div class="text-xs font-semibold text-muted mb-2">Thư giới thiệu đã gửi</div>
              <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${t(n.coverLetter)}</p>
            </div>
          </div>
        `:""}

        <div class="card">
          <div class="card-body">
            <div class="flex items-center justify-between mb-3">
              <h4 style="margin: 0; font-size: 0.95rem;">Timeline tiến trình hồ sơ</h4>
              <span class="text-xs text-muted">Nộp lúc: ${t(Te(n.createdAt))}</span>
            </div>
            ${xa(n.histories)}
          </div>
        </div>
      </div>
    `},r=async()=>{l&&(l.innerHTML=_(4));try{const k=await I.get(`/seeker/applications/${e}`);n=k==null?void 0:k.data,m()}catch(k){l&&(l.innerHTML=ie({title:"Không thể tải chi tiết hồ sơ ứng tuyển",message:(k==null?void 0:k.message)||"Vui lòng thử lại sau.",retryAttr:'data-detail-action="retry"'}))}};s.dialogEl&&(o=Z(s.dialogEl,"click","[data-detail-action]",async(k,$)=>{const b=$.getAttribute("data-detail-action");if(b==="retry"){r();return}if(b==="view-cv"){wt(n==null?void 0:n.cvSnapshot);return}if(b==="withdraw"){if(!await fe({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(n==null?void 0:n.jobTitle)||""}"? Sau khi rút, bạn có thể nộp lại nếu tin còn hạn.`}))return;const v=$ instanceof HTMLButtonElement?$:null;Q(v,!0,"Đang rút...");try{const u=await I.patch(`/seeker/applications/${e}/withdraw`);n=u==null?void 0:u.data,P.success("Đã rút hồ sơ ứng tuyển thành công."),m(),typeof a=="function"&&a(n)}catch(u){P.error((u==null?void 0:u.message)||"Không thể rút hồ sơ ứng tuyển.")}finally{Q(v,!1)}}})),r()}function Ln({appRoot:e,navigate:a}){const n=v=>Oe(v,a),{mainEl:o,cleanup:s}=Be(e,{activePath:"/seeker/applications",onNavigate:v=>a(v),onOpenLogin:()=>$e({onSuccess:n}),onOpenRegister:()=>He({onSuccess:n}),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Hồ sơ đã ứng tuyển</h1>
          <p class="page-header-subtitle">
            Theo dõi trạng thái xử lý hồ sơ, lịch phỏng vấn, phản hồi từ Nhà tuyển dụng và Timeline tiến trình.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-apps-nav="/">
          ${g("search","icon-sm")}
          <span>Tìm thêm việc làm</span>
        </button>
      </section>

      <div class="status-pill-bar mb-5" data-apps-pills></div>

      <div id="seeker-apps-list">
        ${_(4)}
      </div>
    `}),l=o==null?void 0:o.querySelector("[data-apps-pills]"),m=j("#seeker-apps-list",o);let r=[],E="ALL";const k=()=>{if(!l)return;const v={ALL:r.length};yt.forEach(c=>{v[c]=r.filter(f=>f.status===c).length});const u=[{key:"ALL",label:"Tất cả"},...yt.map(c=>({key:c,label:Ke[c].label}))];l.innerHTML=u.map(c=>`
        <button
          type="button"
          class="status-pill ${E===c.key?"is-active":""}"
          data-status-pill="${t(c.key)}"
        >
          <span>${t(c.label)}</span>
          <span class="status-pill-count">${t(v[c.key]??0)}</span>
        </button>
      `).join("")},$=()=>{if(!m)return;const v=E==="ALL"?r:r.filter(u=>u.status===E);if(v.length===0){m.innerHTML=ke({iconName:"send",title:E==="ALL"?"Bạn chưa ứng tuyển công việc nào":"Không có hồ sơ ở trạng thái này",description:E==="ALL"?"Khám phá hàng trăm cơ hội việc làm phù hợp và nộp CV ngay hôm nay.":"Hãy chọn trạng thái khác để xem các hồ sơ ứng tuyển của bạn."});return}m.innerHTML=`
      <div class="flex-col gap-3">
        ${v.map(u=>{const c=u.status==="SUBMITTED",f=u.jobDeleted||u.jobStatus==="CLOSED"||u.jobStatus==="HIDDEN";return`
              <article class="card app-card" data-app-id="${t(u.id)}">
                <div class="card-body">
                  <div class="app-card-row">
                    <div class="app-card-main">
                      ${qe({logoUrl:u.companyLogoUrl,companyName:u.companyName})}
                      <div class="app-card-info">
                        <div class="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            class="job-card-title-btn"
                            data-app-action="detail"
                            data-id="${t(u.id)}"
                          >
                            ${t(u.jobTitle)}
                          </button>
                          ${lt(u.status)}
                          ${f?`<span class="badge badge-slate">Tin đã ${u.jobDeleted?"xóa":"đóng"}</span>`:""}
                        </div>
                        <div class="text-sm text-muted mt-1">${t(u.companyName||"Doanh nghiệp")}</div>
                        <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                          ${u.location?`<span class="inline-flex items-center gap-1">${g("mapPin","icon-sm")}<span>${t(u.location)}</span></span>`:""}
                          ${u.salaryMin||u.salaryMax?`<span class="inline-flex items-center gap-1">${g("dollarSign","icon-sm")}<span>${t(we(u.salaryMin,u.salaryMax))}</span></span>`:""}
                          <span class="inline-flex items-center gap-1">
                            ${g("fileText","icon-sm")}
                            <span>CV: ${t(u.cvTitle||"CV ứng tuyển")}</span>
                          </span>
                          <span class="inline-flex items-center gap-1">
                            ${g("clock","icon-sm")}
                            <span>Nộp lúc: ${t(Te(u.createdAt))}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div class="app-card-actions">
                      <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-app-action="detail"
                        data-id="${t(u.id)}"
                      >
                        ${g("eye","icon-sm")}
                        <span>Chi tiết &amp; Timeline</span>
                      </button>
                      ${c?`<button
                              type="button"
                              class="btn btn-secondary btn-sm"
                              data-app-action="withdraw"
                              data-id="${t(u.id)}"
                            >
                              ${g("rotateCcw","icon-sm")}
                              <span>Rút hồ sơ</span>
                            </button>`:""}
                    </div>
                  </div>

                  ${u.interviewTime||u.interviewLocation?`<div class="mt-3">${Tt(u.interviewTime,u.interviewLocation)}</div>`:""}

                  ${u.employerFeedback?`
                    <div class="feedback-box mt-3 ${u.status==="REJECTED"?"is-rejected":""}">
                      <div class="feedback-box-title">
                        ${g("info","icon-sm")}
                        <span>Phản hồi từ Nhà tuyển dụng</span>
                      </div>
                      <p class="feedback-box-text">${t(u.employerFeedback)}</p>
                    </div>
                  `:""}
                </div>
              </article>
            `}).join("")}
      </div>
    `},b=async()=>{m&&(m.innerHTML=_(4));try{const v=await I.get("/seeker/applications");r=Array.isArray(v==null?void 0:v.data)?v.data:[],k(),$()}catch(v){m&&(m.innerHTML=ie({title:"Không thể tải danh sách hồ sơ đã ứng tuyển",message:(v==null?void 0:v.message)||"Vui lòng thử lại sau.",retryAttr:'data-app-action="retry"'}))}},T=Z(o,"click","[data-status-pill], [data-app-action], [data-apps-nav]",async(v,u)=>{const c=u.getAttribute("data-apps-nav");if(c){a(c);return}const f=u.getAttribute("data-status-pill");if(f){E=f,k(),$();return}const d=u.getAttribute("data-app-action");if(d==="retry"){b();return}const p=u.getAttribute("data-id");if(p){if(d==="detail"){Sn(p,{onWithdrawn:()=>b()});return}if(d==="withdraw"){const h=r.find(y=>String(y.id)===String(p));if(!await fe({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(h==null?void 0:h.jobTitle)||""}"?`}))return;const S=u instanceof HTMLButtonElement?u:null;Q(S,!0,"Đang rút...");try{await I.patch(`/seeker/applications/${p}/withdraw`),P.success("Đã rút hồ sơ ứng tuyển thành công."),await b()}catch(y){P.error((y==null?void 0:y.message)||"Không thể rút hồ sơ.")}finally{Q(S,!1)}}}});return b(),()=>{T(),s()}}const Cn=3*1024*1024,An=["image/jpeg","image/png","image/webp"],Nn=["Dưới 25 nhân sự","25-99 nhân sự","100-500 nhân sự","500-1000 nhân sự","Trên 1000 nhân sự"];function Ut(e){switch(e){case"VERIFIED":return`<span class="badge badge-green">${g("checkCircle","icon-xs")} Đã xác minh</span>`;case"REJECTED":return`<span class="badge badge-red">${g("alertCircle","icon-xs")} Bị từ chối</span>`;default:return`<span class="badge badge-amber">${g("clock","icon-xs")} Chờ duyệt</span>`}}function Mn(e){return e==="VERIFIED"?"":e==="REJECTED"?`
      <div class="form-alert form-alert-error mb-6" role="alert">
        ${g("alertCircle","icon-sm")}
        <span>
          Hồ sơ doanh nghiệp đang ở trạng thái <strong>Bị từ chối</strong>.
          Vui lòng rà soát lại thông tin pháp lý và Mã số thuế để được Quản trị viên xét duyệt lại.
        </span>
      </div>
    `:`
    <div class="form-alert form-alert-warning mb-6" role="status">
      ${g("alertTriangle","icon-sm")}
      <span>
        Hồ sơ doanh nghiệp đang ở trạng thái <strong>Chờ duyệt (PENDING)</strong>.
        Bạn chỉ có thể đăng tin tuyển dụng sau khi Quản trị viên xác minh doanh nghiệp.
      </span>
    </div>
  `}function Dn({appRoot:e,navigate:a}){let n=null,o=null,s=null,l=!1;const m=()=>{s&&(URL.revokeObjectURL(s),s=null)},{mainEl:r,cleanup:E}=xe(e,{workspaceType:M.EMPLOYER,pageTitle:"Hồ sơ Doanh nghiệp",activePath:"/employer/company",onNavigate:p=>a(p),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Hồ sơ Doanh nghiệp</h1>
          <p class="page-header-subtitle">
            Quản lý thông tin pháp lý, logo thương hiệu và trạng thái xác minh doanh nghiệp.
          </p>
        </div>
        <div id="company-status-slot"></div>
      </section>

      <div id="employer-company-body">
        ${_({variant:"cards",count:2})}
      </div>
    `}),k=j("#company-status-slot",r),$=j("#employer-company-body",r),b=()=>{if(!$||!n)return;k&&(k.innerHTML=Ut(n.verificationStatus));const p=s||n.logoUrl,h=p?`<img src="${t(p)}" alt="Logo ${t(n.companyName)}" />`:g("building","icon-lg"),S=(Array.isArray(n.industries)?n.industries:[]).map(x=>`<option value="${t(x.id)}" ${String(n.industryId||"")===String(x.id)?"selected":""}>${t(x.name)}</option>`).join(""),y=Nn.map(x=>`<option value="${t(x)}" ${n.companySize===x?"selected":""}>${t(x)}</option>`).join("");$.innerHTML=`
      ${Mn(n.verificationStatus)}

      <div class="profile-layout">
        <aside class="card">
          <div class="card-body avatar-upload-box">
            <div class="avatar-preview-frame is-square" data-logo-preview>
              ${h}
            </div>

            <div>
              <div class="font-semibold" style="color: var(--tx)">${t(n.companyName)}</div>
              <div class="text-xs text-muted mt-1">MST: ${t(n.taxCode)}</div>
            </div>

            ${o?'<div class="badge badge-blue">Logo mới đã chọn — bấm Lưu để cập nhật</div>':""}

            <label class="btn btn-secondary btn-sm w-full" style="cursor: pointer">
              ${g("upload","icon-sm")}
              <span>Chọn logo doanh nghiệp</span>
              <input
                type="file"
                class="sr-only-input"
                data-logo-input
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
            <h3>Thông tin Doanh nghiệp</h3>
            ${Ut(n.verificationStatus)}
          </div>
          <div class="card-body">
            <form data-employer-company-form novalidate>
              <div data-form-alert></div>

              <div class="form-group">
                <label class="form-label" for="ec-name">
                  Tên doanh nghiệp<span class="form-required">*</span>
                </label>
                <input
                  id="ec-name"
                  name="companyName"
                  type="text"
                  class="form-control"
                  value="${t(n.companyName||"")}"
                  required
                />
                <span class="form-error" data-error-for="companyName"></span>
              </div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="ec-tax">
                    Mã số thuế<span class="form-required">*</span>
                  </label>
                  <input
                    id="ec-tax"
                    name="taxCode"
                    type="text"
                    class="form-control"
                    value="${t(n.taxCode||"")}"
                    required
                  />
                  <span class="form-hint">Lưu ý: Thay đổi Mã số thuế sẽ tự động đặt lại trạng thái Chờ duyệt.</span>
                  <span class="form-error" data-error-for="taxCode"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-rep">Người đại diện</label>
                  <input
                    id="ec-rep"
                    name="representative"
                    type="text"
                    class="form-control"
                    value="${t(n.representative||"")}"
                  />
                  <span class="form-error" data-error-for="representative"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-industry">Lĩnh vực hoạt động</label>
                  <select id="ec-industry" name="industryId" class="form-select">
                    <option value="">-- Chọn ngành nghề --</option>
                    ${S}
                  </select>
                  <span class="form-error" data-error-for="industryId"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-size">Quy mô nhân sự</label>
                  <select id="ec-size" name="companySize" class="form-select">
                    <option value="">-- Chọn quy mô --</option>
                    ${y}
                  </select>
                  <span class="form-error" data-error-for="companySize"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-contact-email">Email liên hệ tuyển dụng</label>
                  <input
                    id="ec-contact-email"
                    name="contactEmail"
                    type="email"
                    class="form-control"
                    value="${t(n.contactEmail||"")}"
                  />
                  <span class="form-error" data-error-for="contactEmail"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-contact-phone">Số điện thoại liên hệ</label>
                  <input
                    id="ec-contact-phone"
                    name="contactPhone"
                    type="tel"
                    class="form-control"
                    value="${t(n.contactPhone||"")}"
                  />
                  <span class="form-error" data-error-for="contactPhone"></span>
                </div>
              </div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="ec-address">Địa chỉ trụ sở</label>
                  <input
                    id="ec-address"
                    name="address"
                    type="text"
                    class="form-control"
                    value="${t(n.address||"")}"
                  />
                  <span class="form-error" data-error-for="address"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-website">Website</label>
                  <input
                    id="ec-website"
                    name="website"
                    type="url"
                    class="form-control"
                    placeholder="https://company.vn"
                    value="${t(n.website||"")}"
                  />
                  <span class="form-error" data-error-for="website"></span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="ec-desc">Giới thiệu doanh nghiệp</label>
                <textarea
                  id="ec-desc"
                  name="description"
                  class="form-textarea"
                  placeholder="Mô tả về sản phẩm, văn hóa làm việc, phúc lợi nổi bật..."
                >${t(n.description||"")}</textarea>
                <span class="form-error" data-error-for="description"></span>
              </div>

              <div class="flex items-center justify-end gap-2 mt-4">
                <button type="submit" class="btn btn-primary" data-company-submit>
                  ${g("save","icon-sm")}
                  <span>Lưu hồ sơ doanh nghiệp</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    `},T=async()=>{if($){$.innerHTML=_({variant:"cards",count:2});try{const{data:p}=await I.get("/employer/company");if(l)return;n=p,b()}catch(p){if(l)return;$.innerHTML=ie({title:"Không thể tải hồ sơ doanh nghiệp",message:(p==null?void 0:p.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-company"})}}},v=p=>{var S;const h=(S=p.files)==null?void 0:S[0];if(!h)return;if(!An.includes(h.type)){P.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),p.value="";return}if(h.size>Cn){P.error("Kích thước logo không được vượt quá 3MB."),p.value="";return}m(),o=h,s=URL.createObjectURL(h);const w=r==null?void 0:r.querySelector("[data-logo-preview]");w&&(w.innerHTML=`<img src="${t(s)}" alt="Xem trước logo doanh nghiệp" />`),P.info('Đã xem trước logo mới. Bấm "Lưu hồ sơ doanh nghiệp" để tải lên.')},u=async p=>{ue(p);const h=p.querySelector("[data-form-alert]");h&&(h.innerHTML="");const w=new FormData(p),S=String(w.get("industryId")||"").trim(),y={companyName:String(w.get("companyName")||"").trim(),taxCode:String(w.get("taxCode")||"").trim(),representative:String(w.get("representative")||"").trim()||null,industryId:S?Number(S):null,companySize:String(w.get("companySize")||"").trim()||null,contactEmail:String(w.get("contactEmail")||"").trim()||null,contactPhone:String(w.get("contactPhone")||"").trim()||null,address:String(w.get("address")||"").trim()||null,website:String(w.get("website")||"").trim()||null,description:String(w.get("description")||"").trim()||null},x={};if(y.companyName||(x.companyName="Vui lòng nhập tên doanh nghiệp."),y.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(y.taxCode)||(x.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):x.taxCode="Vui lòng nhập mã số thuế.",y.contactEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(y.contactEmail)&&(x.contactEmail="Email liên hệ không hợp lệ."),y.contactPhone&&!/^[0-9]{9,15}$/.test(y.contactPhone)&&(x.contactPhone="Số điện thoại liên hệ phải gồm từ 9 đến 15 chữ số."),Object.keys(x).length>0){ae(p,x);return}const L=n==null?void 0:n.taxCode,H=p.querySelector("[data-company-submit]");Q(H,!0,"Đang lưu...");try{const{data:V}=await I.put("/employer/company",y);let D=V;if(o){const q=new FormData;q.append("file",o);const{data:K}=await I.post("/employer/company/logo",q);D=K,o=null,m()}n=D,la({companyName:D.companyName,fullName:D.representative||D.companyName,verificationStatus:D.verificationStatus,avatarUrl:D.logoUrl}),L&&L!==D.taxCode?P.warning("Đã cập nhật hồ sơ. Do Mã số thuế thay đổi, trạng thái xác minh đã chuyển về Chờ duyệt."):P.success("Cập nhật hồ sơ doanh nghiệp thành công."),b()}catch(V){V instanceof be&&V.errors&&ae(p,V.errors),h&&(h.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${g("alertCircle","icon-sm")}
            <span>${t((V==null?void 0:V.message)||"Cập nhật hồ sơ doanh nghiệp thất bại.")}</span>
          </div>
        `)}finally{Q(H,!1)}},c=Z(r,"click",'[data-action="retry-company"]',()=>{T()}),f=p=>{const h=p.target;h instanceof HTMLInputElement&&h.hasAttribute("data-logo-input")&&v(h)},d=p=>{const h=p.target;h instanceof HTMLFormElement&&h.hasAttribute("data-employer-company-form")&&(p.preventDefault(),u(h))};return r==null||r.addEventListener("change",f),r==null||r.addEventListener("submit",d),T(),()=>{l=!0,m(),c(),r==null||r.removeEventListener("change",f),r==null||r.removeEventListener("submit",d),E()}}function Ea(e){if(!e||e.totalPages<=1)return e&&typeof e.totalElements=="number"?`<div class="table-footer"><span class="text-sm text-muted">${t(i("common.totalRecords",{total:e.totalElements}))}</span></div>`:"";const{page:a=0,totalPages:n=1,totalElements:o=0,size:s=10}=e,l=o===0?0:a*s+1,m=Math.min((a+1)*s,o),r=[],E=5;let k=Math.max(0,a-Math.floor(E/2)),$=Math.min(n-1,k+E-1);k=Math.max(0,$-E+1);for(let b=k;b<=$;b+=1)r.push(b);return`
    <div class="table-footer">
      <span class="text-sm text-muted">
        ${t(i("common.showingRecords",{start:l,end:m,total:o}))}
      </span>
      <nav class="pagination" aria-label="${t(i("common.paginationAria"))}">
        <button
          type="button"
          class="page-btn"
          data-page="${a-1}"
          ${a<=0?"disabled":""}
          aria-label="${t(i("common.prevPage"))}"
        >
          ${g("chevronLeft","icon-sm")}
        </button>
        ${r.map(b=>`
          <button
            type="button"
            class="page-btn ${b===a?"is-active":""}"
            data-page="${b}"
            ${b===a?'aria-current="page"':""}
          >
            ${b+1}
          </button>
        `).join("")}
        <button
          type="button"
          class="page-btn"
          data-page="${a+1}"
          ${a>=n-1?"disabled":""}
          aria-label="${t(i("common.nextPage"))}"
        >
          ${g("chevronRight","icon-sm")}
        </button>
      </nav>
    </div>
  `}const pt=new WeakMap;function De(e={},a){const n=typeof Element<"u"&&e instanceof Element,o=n?e:null,s=n?a||{}:e||{},{columns:l=[],rows:m=[],loading:r=!1,error:E=null,empty:k={},emptyIconName:$="",emptyTitle:b="",emptyDescription:T="",emptyCtaLabel:v="",emptyCtaAction:u="",pagination:c=null}=s,f={iconName:k.iconName||$||"inbox",title:k.title||b||i("common.emptyTableTitle"),description:k.description||T||i("common.emptyTableDesc"),ctaLabel:k.ctaLabel||v||"",ctaAction:k.ctaAction||u||""};let d;if(r)d=_({variant:"table",count:5});else if(E)d=ie({message:E,retryAction:"table-retry"});else if(!m||m.length===0)d=ke(f);else{const p=h=>h==="right"?"table-cell-right":h==="center"?"table-cell-center":"";d=`
      <div class="table-card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                ${l.map(h=>`<th class="${p(h.align)}" scope="col">${t(h.label)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${m.map(h=>`
                <tr>
                  ${l.map(w=>{const S=typeof w.render=="function"?w.render(h):t(h[w.key]??"—");return`<td class="${p(w.align)}">${S}</td>`}).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        ${c?Ea(c):""}
      </div>
    `}if(o){const p=pt.get(o);if(typeof p=="function"&&(p(),pt.delete(o)),o.innerHTML=d,c&&typeof c.onPageChange=="function"){const h=ka(o,c.onPageChange);pt.set(o,h)}}return d}function ka(e,a){const n=o=>{const s=o.target instanceof Element?o.target.closest("[data-page]"):null;if(!s||s.hasAttribute("disabled"))return;const l=Number(s.getAttribute("data-page"));!Number.isNaN(l)&&l>=0&&a(l)};return e.addEventListener("click",n),()=>e.removeEventListener("click",n)}const Pn={DRAFT:{label:"Bản nháp",cls:"badge-slate"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}},Rn=["Không yêu cầu","Dưới 1 năm","1-2 năm","2-3 năm","3-5 năm","Trên 5 năm"];function Vn(){const e=new Date,a=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${a}-${n}-${o}`}function In(e){const a=Pn[e.status]||{label:e.status,cls:"badge-slate"};return`
    <div class="flex items-center gap-1 flex-wrap">
      <span class="badge ${t(a.cls)}">${t(a.label)}</span>
      ${e.expired&&e.status==="APPROVED"?`<span class="badge badge-red">${g("clock","icon-sm")}<span>Quá hạn</span></span>`:""}
    </div>
  `}function We(e,{valueKey:a="name",labelKey:n="name",selected:o="",placeholder:s="Chọn..."}={}){const l=[`<option value="">${t(s)}</option>`];let m=!1;return(e||[]).forEach(r=>{const E=typeof r=="string"?r:String(r[a]??""),k=typeof r=="string"?r:String(r[n]??""),$=String(o??"")===E;$&&(m=!0),l.push(`<option value="${t(E)}"${$?" selected":""}>${t(k)}</option>`)}),o&&!m&&l.push(`<option value="${t(o)}" selected>${t(o)}</option>`),l.join("")}function et({job:e=null,categories:a=null,onSaved:n}={}){const o=!!e,s=o&&e.status==="APPROVED";let l=!1,m="draft";const r=Vn(),E=(e==null?void 0:e.deadline)||r,k=new pe({title:o?"Chỉnh sửa Tin tuyển dụng":"Đăng tin tuyển dụng mới",size:"lg",content:`
      ${s?`
            <div class="form-alert form-alert-warning mb-4" role="status">
              ${g("alertTriangle","icon-sm")}
              <span>
                Tin tuyển dụng này đang ở trạng thái <strong>Đang tuyển (APPROVED)</strong>.
                Khi lưu chỉnh sửa, tin sẽ tự động chuyển về <strong>Chờ duyệt (PENDING)</strong> để Quản trị viên kiểm duyệt lại.
              </span>
            </div>
          `:""}

      ${o&&e.moderationReason&&(e.status==="REJECTED"||e.status==="HIDDEN")?`
            <div class="form-alert form-alert-error mb-4" role="alert">
              ${g("alertCircle","icon-sm")}
              <span>
                <strong>Lý do ${e.status==="REJECTED"?"từ chối":"ẩn tin"}:</strong> ${t(e.moderationReason)}
              </span>
            </div>
          `:""}

      <div id="emp-job-form-alert" class="hidden"></div>

      <form id="employer-job-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="ej-title">Tiêu đề tin tuyển dụng <span class="required">*</span></label>
          <input
            type="text"
            id="ej-title"
            name="title"
            class="form-control"
            maxlength="200"
            value="${t((e==null?void 0:e.title)||"")}"
            placeholder="VD: Senior Java Spring Boot Developer"
            required
          />
          <div class="form-error hidden" data-error-for="title"></div>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="ej-industry">Ngành nghề</label>
            <select id="ej-industry" name="industryId" class="form-select">
              ${We((a==null?void 0:a.industries)||[],{valueKey:"id",labelKey:"name",selected:(e==null?void 0:e.industryId)??"",placeholder:"-- Chọn ngành nghề --"})}
            </select>
            <div class="form-error hidden" data-error-for="industryId"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-location">Địa điểm làm việc <span class="required">*</span></label>
            <select id="ej-location" name="location" class="form-select" required>
              ${We((a==null?void 0:a.locations)||[],{valueKey:"name",labelKey:"name",selected:(e==null?void 0:e.location)||"",placeholder:"-- Chọn địa điểm --"})}
            </select>
            <div class="form-error hidden" data-error-for="location"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-work-type">Hình thức làm việc <span class="required">*</span></label>
            <select id="ej-work-type" name="workType" class="form-select" required>
              ${We((a==null?void 0:a.workTypes)||[],{valueKey:"name",labelKey:"name",selected:(e==null?void 0:e.workType)||"",placeholder:"-- Chọn hình thức --"})}
            </select>
            <div class="form-error hidden" data-error-for="workType"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-level">Cấp bậc <span class="required">*</span></label>
            <select id="ej-level" name="level" class="form-select" required>
              ${We((a==null?void 0:a.levels)||[],{valueKey:"name",labelKey:"name",selected:(e==null?void 0:e.level)||"",placeholder:"-- Chọn cấp bậc --"})}
            </select>
            <div class="form-error hidden" data-error-for="level"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-exp">Kinh nghiệm yêu cầu</label>
            <select id="ej-exp" name="experienceReq" class="form-select">
              ${We(Rn,{selected:(e==null?void 0:e.experienceReq)||"",placeholder:"-- Chọn kinh nghiệm --"})}
            </select>
            <div class="form-error hidden" data-error-for="experienceReq"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-quantity">Số lượng tuyển <span class="required">*</span></label>
            <input
              type="number"
              id="ej-quantity"
              name="quantity"
              class="form-control"
              min="1"
              step="1"
              value="${t((e==null?void 0:e.quantity)??1)}"
              required
            />
            <div class="form-error hidden" data-error-for="quantity"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-salary-min">Lương tối thiểu (VNĐ) <span class="required">*</span></label>
            <input
              type="number"
              id="ej-salary-min"
              name="salaryMin"
              class="form-control"
              min="1"
              step="500000"
              value="${t((e==null?void 0:e.salaryMin)!=null?Number(e.salaryMin):"")}"
              placeholder="VD: 15000000"
              required
            />
            <div class="form-error hidden" data-error-for="salaryMin"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-salary-max">Lương tối đa (VNĐ) <span class="required">*</span></label>
            <input
              type="number"
              id="ej-salary-max"
              name="salaryMax"
              class="form-control"
              min="1"
              step="500000"
              value="${t((e==null?void 0:e.salaryMax)!=null?Number(e.salaryMax):"")}"
              placeholder="VD: 25000000"
              required
            />
            <div class="form-error hidden" data-error-for="salaryMax"></div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ej-deadline">Hạn nộp hồ sơ <span class="required">*</span></label>
          <input
            type="date"
            id="ej-deadline"
            name="deadline"
            class="form-control"
            min="${t(r)}"
            value="${t(E)}"
            required
          />
          <div class="form-error hidden" data-error-for="deadline"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ej-description">Mô tả công việc <span class="required">*</span></label>
          <textarea
            id="ej-description"
            name="description"
            class="form-textarea"
            rows="4"
            placeholder="Mô tả trách nhiệm, công việc chính và dự án ứng viên sẽ tham gia..."
            required
          >${t((e==null?void 0:e.description)||"")}</textarea>
          <div class="form-error hidden" data-error-for="description"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ej-requirements">Yêu cầu ứng viên <span class="required">*</span></label>
          <textarea
            id="ej-requirements"
            name="requirements"
            class="form-textarea"
            rows="4"
            placeholder="Liệt kê kỹ năng chuyên môn, kinh nghiệm, bằng cấp yêu cầu..."
            required
          >${t((e==null?void 0:e.requirements)||"")}</textarea>
          <div class="form-error hidden" data-error-for="requirements"></div>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label" for="ej-benefits">Quyền lợi được hưởng</label>
          <textarea
            id="ej-benefits"
            name="benefits"
            class="form-textarea"
            rows="3"
            placeholder="Thưởng, bảo hiểm, chế độ đào tạo, làm việc linh hoạt..."
          >${t((e==null?void 0:e.benefits)||"")}</textarea>
          <div class="form-error hidden" data-error-for="benefits"></div>
        </div>
      </form>
    `,footer:`
      <div class="job-detail-footer-actions">
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        ${s?"":`<button type="button" class="btn btn-soft" data-ej-submit="draft">
                ${g("save","icon-sm")}
                <span>Lưu nháp</span>
              </button>`}
        <button type="button" class="btn btn-primary" data-ej-submit="review">
          ${g("send","icon-sm")}
          <span>${s?"Lưu & Gửi duyệt lại":"Gửi duyệt tin"}</span>
        </button>
      </div>
    `}).open(),$=k.dialogEl,b=$==null?void 0:$.querySelector("#employer-job-form"),T=$==null?void 0:$.querySelector("#emp-job-form-alert"),v=f=>{$==null||$.querySelectorAll("[data-ej-submit]").forEach(d=>{d.disabled=f})},u=f=>{T&&(T.className="form-alert form-alert-error",T.innerHTML=`${g("alertCircle","icon-sm")}<span>${t(f)}</span>`)},c=async f=>{if(!b||l)return;m=f,ue(b),T&&(T.className="hidden",T.innerHTML="");const d=new FormData(b),p=String(d.get("title")||"").trim(),h=String(d.get("industryId")||"").trim(),w=String(d.get("location")||"").trim(),S=String(d.get("workType")||"").trim(),y=String(d.get("level")||"").trim(),x=String(d.get("experienceReq")||"").trim(),L=Number(d.get("quantity")),H=Number(d.get("salaryMin")),V=Number(d.get("salaryMax")),D=String(d.get("deadline")||"").trim(),q=String(d.get("description")||"").trim(),K=String(d.get("requirements")||"").trim(),R=String(d.get("benefits")||"").trim(),N={};if(p||(N.title="Vui lòng nhập tiêu đề tin tuyển dụng."),w||(N.location="Vui lòng chọn địa điểm làm việc."),S||(N.workType="Vui lòng chọn hình thức làm việc."),y||(N.level="Vui lòng chọn cấp bậc."),(!Number.isInteger(L)||L<=0)&&(N.quantity="Số lượng tuyển phải lớn hơn 0."),(!Number.isFinite(H)||H<=0)&&(N.salaryMin="Mức lương tối thiểu phải lớn hơn 0."),!Number.isFinite(V)||V<=0?N.salaryMax="Mức lương tối đa phải lớn hơn 0.":Number.isFinite(H)&&V<H&&(N.salaryMax="Mức lương tối đa phải lớn hơn hoặc bằng mức lương tối thiểu."),D?D<r&&(N.deadline="Hạn nộp hồ sơ phải từ ngày hôm nay trở đi."):N.deadline="Vui lòng chọn hạn nộp hồ sơ.",q||(N.description="Vui lòng nhập mô tả công việc."),K||(N.requirements="Vui lòng nhập yêu cầu ứng viên."),Object.keys(N).length>0){ae(b,N);return}const G={title:p,industryId:h?Number(h):null,location:w,workType:S,level:y,experienceReq:x||null,quantity:L,salaryMin:H,salaryMax:V,description:q,requirements:K,benefits:R||null,deadline:D,submitForReview:m==="review"};l=!0,v(!0);try{const C=o?await I.put(`/employer/jobs/${encodeURIComponent(e.id)}`,G):await I.post("/employer/jobs",G);P.success((C==null?void 0:C.message)||(o?"Đã cập nhật tin tuyển dụng.":"Đã tạo tin tuyển dụng.")),k.close(),typeof n=="function"&&n(C==null?void 0:C.data)}catch(C){l=!1,v(!1),C instanceof be&&C.errors&&ae(b,C.errors),u((C==null?void 0:C.message)||"Không thể lưu tin tuyển dụng. Vui lòng thử lại.")}};$&&Z($,"click","[data-ej-submit]",(f,d)=>{const p=d.getAttribute("data-ej-submit")||"draft";c(p)})}function Hn({appRoot:e,navigate:a}){var K;let n=!1,o=[],s=null,l=((K=oe().user)==null?void 0:K.verificationStatus)||"PENDING",m="",r="ALL",E=null,k=!0;const{mainEl:$,cleanup:b}=xe(e,{workspaceType:M.EMPLOYER,pageTitle:"Quản lý Tin tuyển dụng",activePath:"/employer/jobs",onNavigate:R=>a(R),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Quản lý Tin tuyển dụng</h1>
          <p class="page-header-subtitle">
            Tạo mới, lưu nháp, gửi kiểm duyệt, chỉnh sửa hoặc đóng tin tuyển dụng của doanh nghiệp.
          </p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-create-job" data-emp-job-action="create">
          ${g("plus","icon-sm")}
          <span>Đăng tin mới</span>
        </button>
      </section>

      <div id="emp-verification-banner"></div>

      <section class="emp-kpi-grid mb-6" id="emp-jobs-kpis">
        <div class="stat-card"><div class="text-xs text-muted">Tổng tin</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Đang tuyển</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Chờ duyệt</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Bản nháp</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Tổng hồ sơ nộp</div><div class="stat-card-value">—</div></div>
      </section>

      <section class="card mb-4">
        <div class="card-body">
          <div class="saved-filter-bar">
            <div class="search-input-wrap" style="flex: 1; min-width: 220px;">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="emp-jobs-search"
                class="form-control"
                placeholder="Tìm theo tiêu đề tin, địa điểm, ngành nghề..."
                aria-label="Tìm kiếm tin tuyển dụng"
              />
            </div>

            <select id="emp-jobs-status-filter" class="form-select" style="width: auto; min-width: 190px;" aria-label="Lọc trạng thái tin">
              <option value="ALL">Tất cả trạng thái</option>
              <option value="DRAFT">Bản nháp</option>
              <option value="PENDING">Chờ duyệt</option>
              <option value="APPROVED">Đang tuyển</option>
              <option value="REJECTED">Bị từ chối</option>
              <option value="HIDDEN">Đang ẩn</option>
              <option value="CLOSED">Đã đóng</option>
            </select>
          </div>
        </div>
      </section>

      <section id="emp-jobs-table-container">
        ${_({variant:"table",count:5})}
      </section>
    `}),T=j("#emp-verification-banner",$),v=j("#emp-jobs-kpis",$),u=j("#emp-jobs-search",$),c=j("#emp-jobs-status-filter",$),f=j("#emp-jobs-table-container",$),d=j("#btn-create-job",$),p=()=>{const R=l==="VERIFIED";if(d&&(d.disabled=!R,d.title=R?"Đăng tin tuyển dụng mới":"Tài khoản doanh nghiệp cần được Quản trị viên xác minh trước khi đăng tin."),!!T){if(R){T.innerHTML="";return}T.innerHTML=`
      <div class="form-alert ${l==="REJECTED"?"form-alert-error":"form-alert-warning"} mb-6">
        ${g("alertTriangle","icon-sm")}
        <div class="flex items-center justify-between gap-3 flex-wrap" style="flex: 1;">
          <span>
            Hồ sơ doanh nghiệp hiện ở trạng thái <strong>${t(l)}</strong>.
            Bạn chỉ có thể tạo hoặc gửi duyệt tin tuyển dụng sau khi được Quản trị viên xác minh.
          </span>
          <button type="button" class="btn btn-secondary btn-sm" data-emp-job-nav="/employer/company">
            Xem hồ sơ doanh nghiệp
          </button>
        </div>
      </div>
    `}},h=()=>{if(!v)return;const R=o.length,N=o.filter(z=>z.status==="APPROVED").length,G=o.filter(z=>z.status==="PENDING").length,C=o.filter(z=>z.status==="DRAFT").length,O=o.reduce((z,F)=>z+(Number(F.applicationCount)||0),0);v.innerHTML=`
      <div class="stat-card"><div class="text-xs text-muted">Tổng tin</div><div class="stat-card-value">${t(R)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Đang tuyển</div><div class="stat-card-value" style="color: var(--green);">${t(N)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Chờ duyệt</div><div class="stat-card-value" style="color: var(--amber);">${t(G)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Bản nháp</div><div class="stat-card-value">${t(C)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Tổng hồ sơ nộp</div><div class="stat-card-value" style="color: var(--pr);">${t(O)}</div></div>
    `},w=()=>{const R=m.trim().toLowerCase();return o.filter(N=>r!=="ALL"&&N.status!==r?!1:R?[N.title,N.location,N.industryName,N.level,N.workType].filter(Boolean).join(" ").toLowerCase().includes(R):!0)},S=()=>{if(!f)return;const R=w();f.innerHTML=De({loading:k,error:E,rows:R,empty:{iconName:"briefcase",title:o.length===0?"Chưa có tin tuyển dụng nào":"Không có tin tuyển dụng khớp bộ lọc",description:o.length===0?"Tạo tin tuyển dụng đầu tiên để tiếp cận hàng nghìn ứng viên tiềm năng trên JobWeb.":"Thử thay đổi từ khóa tìm kiếm hoặc chọn trạng thái khác.",ctaLabel:o.length===0&&l==="VERIFIED"?"Đăng tin mới":"",ctaAction:o.length===0&&l==="VERIFIED"?"create-job-empty":""},columns:[{key:"title",label:"Tin tuyển dụng",render:N=>`
            <div style="min-width: 240px;">
              <button
                type="button"
                class="job-card-title-btn"
                data-emp-job-action="preview"
                data-job-id="${t(N.id)}"
              >
                ${t(N.title)}
              </button>
              <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
                <span>${t(N.location)}</span>
                <span>·</span>
                <span>${t(N.workType)}</span>
                <span>·</span>
                <span style="color: var(--pr); font-weight: 600;">${t(we(N.salaryMin,N.salaryMax))}</span>
              </div>
              ${N.moderationReason&&(N.status==="REJECTED"||N.status==="HIDDEN")?`<div class="emp-moderation-reason mt-2">
                      ${g("alertCircle","icon-sm")}
                      <span><strong>Lý do:</strong> ${t(N.moderationReason)}</span>
                    </div>`:""}
            </div>
          `},{key:"status",label:"Trạng thái",render:N=>In(N)},{key:"deadline",label:"Hạn nộp",render:N=>`<span class="text-sm">${t(ge(N.deadline))}</span>`},{key:"metrics",label:"Lượt xem / Hồ sơ",align:"center",render:N=>`
            <div class="flex items-center justify-center gap-3 text-xs">
              <span class="badge badge-slate" title="Lượt xem">
                ${g("eye","icon-sm")}
                <span>${t(N.viewCount)}</span>
              </span>
              <span class="badge badge-blue" title="Hồ sơ đã nộp">
                ${g("users","icon-sm")}
                <span>${t(N.applicationCount)}</span>
              </span>
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:N=>{const G=l==="VERIFIED"&&(N.status==="DRAFT"||N.status==="REJECTED"),C=N.status==="APPROVED"||N.status==="PENDING"||N.status==="HIDDEN";return`
              <div class="flex items-center justify-end gap-1 flex-wrap">
                ${G?`<button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-emp-job-action="submit-review"
                        data-job-id="${t(N.id)}"
                        title="Gửi Quản trị viên duyệt tin"
                      >
                        ${g("send","icon-sm")}
                        <span>Gửi duyệt</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-emp-job-action="edit"
                  data-job-id="${t(N.id)}"
                >
                  ${g("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${C?`<button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        data-emp-job-action="close"
                        data-job-id="${t(N.id)}"
                      >
                        ${g("lock","icon-sm")}
                        <span>Đóng tin</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  style="color: var(--red);"
                  data-emp-job-action="delete"
                  data-job-id="${t(N.id)}"
                  title="Xóa tin tuyển dụng"
                >
                  ${g("trash","icon-sm")}
                  <span>Xóa</span>
                </button>
              </div>
            `}}]})},y=async()=>{var R;k=!0,E=null,S();try{const[N,G,C]=await Promise.all([I.get("/employer/jobs"),s?Promise.resolve({data:s}):I.get("/categories").catch(()=>({data:null})),I.get("/employer/company").catch(()=>({data:null}))]);if(n)return;o=Array.isArray(N.data)?N.data:[],G!=null&&G.data&&(s=G.data),(R=C==null?void 0:C.data)!=null&&R.verificationStatus&&(l=C.data.verificationStatus),k=!1,p(),h(),S()}catch(N){if(n)return;k=!1,E=(N==null?void 0:N.message)||"Không thể tải danh sách tin tuyển dụng.",S()}},x=async R=>{if(R.expired){P.warning("Tin đã quá hạn nộp hồ sơ. Vui lòng cập nhật hạn nộp mới trước khi gửi duyệt."),et({job:R,categories:s,onSaved:()=>y()});return}try{const N=await I.put(`/employer/jobs/${encodeURIComponent(R.id)}`,{title:R.title,industryId:R.industryId,location:R.location,workType:R.workType,level:R.level,experienceReq:R.experienceReq,quantity:R.quantity,salaryMin:R.salaryMin,salaryMax:R.salaryMax,description:R.description,requirements:R.requirements,benefits:R.benefits,deadline:R.deadline,submitForReview:!0});P.success((N==null?void 0:N.message)||"Đã gửi tin tuyển dụng chờ kiểm duyệt."),y()}catch(N){P.error((N==null?void 0:N.message)||"Không thể gửi duyệt tin tuyển dụng.")}},L=async R=>{if(await fe({title:"Đóng tin tuyển dụng?",message:`Tin "${R.title}" sẽ chuyển sang trạng thái Đã đóng (CLOSED) và ngừng hiển thị trên cổng tìm kiếm. Bạn có chắc chắn muốn đóng?`,confirmLabel:"Đóng tin",variant:"primary"}))try{const G=await I.patch(`/employer/jobs/${encodeURIComponent(R.id)}/close`);P.success((G==null?void 0:G.message)||"Đã đóng tin tuyển dụng."),y()}catch(G){P.error((G==null?void 0:G.message)||"Không thể đóng tin tuyển dụng.")}},H=async R=>{const N=Number(R.applicationCount)>0;if(await fe({title:N?"Đóng tin có hồ sơ ứng tuyển?":"Xóa tin tuyển dụng?",message:N?`Tin "${R.title}" đã có ${R.applicationCount} hồ sơ ứng tuyển. Để bảo toàn dữ liệu ứng viên, hệ thống sẽ tự động chuyển tin sang trạng thái Đã đóng (CLOSED) thay vì xóa.`:`Tin "${R.title}" chưa có hồ sơ ứng tuyển và sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày). Bạn có chắc chắn?`,confirmLabel:N?"Chuyển sang Đã đóng":"Chuyển vào Thùng rác",variant:N?"primary":"danger"}))try{const C=await I.delete(`/employer/jobs/${encodeURIComponent(R.id)}`);P.success((C==null?void 0:C.message)||"Thao tác thành công."),y()}catch(C){P.error((C==null?void 0:C.message)||"Không thể xóa tin tuyển dụng.")}},V=R=>{var N;m=((N=R.target)==null?void 0:N.value)||"",S()},D=R=>{var N;r=((N=R.target)==null?void 0:N.value)||"ALL",S()};u==null||u.addEventListener("input",V),c==null||c.addEventListener("change",D);const q=Z($,"click","[data-emp-job-action], [data-emp-job-nav], [data-action]",(R,N)=>{const G=N.getAttribute("data-emp-job-nav");if(G){a(G);return}const C=N.getAttribute("data-action");if(C==="table-retry"){y();return}if(C==="create-job-empty"){et({categories:s,onSaved:()=>y()});return}const O=N.getAttribute("data-emp-job-action");if(O==="create"){if(l!=="VERIFIED"){P.warning("Hồ sơ doanh nghiệp chưa được xác minh. Vui lòng chờ Quản trị viên duyệt.");return}et({categories:s,onSaved:()=>y()});return}const z=Number(N.getAttribute("data-job-id")),F=o.find(U=>U.id===z);if(F){if(O==="preview"){kt(F.id);return}if(O==="edit"){et({job:F,categories:s,onSaved:()=>y()});return}if(O==="submit-review"){x(F);return}if(O==="close"){L(F);return}O==="delete"&&H(F)}});return p(),y(),()=>{n=!0,u==null||u.removeEventListener("input",V),c==null||c.removeEventListener("change",D),q(),b()}}const jt=[{value:"REVIEWING",label:"Đang xem xét (REVIEWING)"},{value:"ACCEPTED",label:"Hồ sơ phù hợp (ACCEPTED)"},{value:"INTERVIEW",label:"Hẹn phỏng vấn (INTERVIEW)"},{value:"REJECTED",label:"Từ chối hồ sơ (REJECTED)"}];function qn(e,{onUpdated:a}={}){const n=e.status==="WITHDRAWN",o=jt.some(c=>c.value===e.status)?e.status:"REVIEWING",s=e.cvSnapshot||{};let l=null;const m=new pe({title:`Xử lý hồ sơ — ${e.seekerName||"Ứng viên"}`,size:"lg",content:`
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <strong style="font-size: 1rem;">${t(e.seekerName||"Ứng viên")}</strong>
                  ${lt(e.status)}
                </div>
                <div class="text-sm text-muted mt-1">
                  Vị trí: <strong style="color: var(--tx);">${t(e.jobTitle)}</strong>
                </div>
                <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                  ${e.seekerEmail?`<span class="inline-flex items-center gap-1">${g("mail","icon-sm")}<span>${t(e.seekerEmail)}</span></span>`:""}
                  ${e.seekerPhone?`<span class="inline-flex items-center gap-1">${g("phone","icon-sm")}<span>${t(e.seekerPhone)}</span></span>`:""}
                  <span class="inline-flex items-center gap-1">${g("clock","icon-sm")}<span>Nộp lúc: ${t(Te(e.createdAt))}</span></span>
                </div>
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-ats-action="view-cv">
                ${g(s.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                <span>${s.cvType==="UPLOAD"?"Tải tệp CV snapshot":"Xem CV snapshot (A4)"}</span>
              </button>
            </div>

            ${e.coverLetter?`
              <div class="mt-3 pt-3" style="border-top: 1px solid var(--bd);">
                <div class="text-xs font-semibold text-muted mb-1">Thư giới thiệu của ứng viên</div>
                <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${t(e.coverLetter)}</p>
              </div>
            `:""}
          </div>
        </div>

        ${Tt(e.interviewTime,e.interviewLocation)}

        ${n?`
          <div class="form-alert form-alert-warning">
            ${g("alertTriangle","icon-sm")}
            <span>Ứng viên đã chủ động rút hồ sơ này. Không thể thay đổi trạng thái xử lý.</span>
          </div>
        `:`
          <div class="card">
            <div class="card-body">
              <h4 style="margin: 0 0 0.75rem; font-size: 0.95rem;">Cập nhật trạng thái xử lý ATS</h4>
              <div id="ats-form-alert" class="hidden"></div>
              <form id="ats-status-form" novalidate>
                <div class="form-group">
                  <label class="form-label" for="ats-status">Trạng thái mới <span class="required">*</span></label>
                  <select id="ats-status" name="status" class="form-select" required>
                    ${jt.map(c=>`<option value="${t(c.value)}"${c.value===o?" selected":""}>${t(c.label)}</option>`).join("")}
                  </select>
                  <div class="form-error hidden" data-error-for="status"></div>
                </div>

                <div id="ats-interview-fields" class="form-grid-2 ${o==="INTERVIEW"?"":"hidden"}">
                  <div class="form-group">
                    <label class="form-label" for="ats-interview-time">Thời gian phỏng vấn <span class="required">*</span></label>
                    <input
                      type="datetime-local"
                      id="ats-interview-time"
                      name="interviewTime"
                      class="form-control"
                      value="${t(wn(e.interviewTime))}"
                    />
                    <div class="form-error hidden" data-error-for="interviewTime"></div>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="ats-interview-location">Địa điểm / Link phỏng vấn <span class="required">*</span></label>
                    <input
                      type="text"
                      id="ats-interview-location"
                      name="interviewLocation"
                      class="form-control"
                      maxlength="255"
                      value="${t(e.interviewLocation||"")}"
                      placeholder="VD: Phòng họp A2 hoặc link Google Meet"
                    />
                    <div class="form-error hidden" data-error-for="interviewLocation"></div>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ats-feedback">
                    Phản hồi gửi tới ứng viên
                    <span id="ats-feedback-req" class="required ${o==="REJECTED"?"":"hidden"}">*</span>
                  </label>
                  <textarea
                    id="ats-feedback"
                    name="employerFeedback"
                    class="form-control"
                    rows="3"
                    maxlength="2000"
                    placeholder="Nhập nhận xét, hướng dẫn chuẩn bị phỏng vấn hoặc lý do từ chối..."
                  >${t(e.employerFeedback||"")}</textarea>
                  <div class="form-error hidden" data-error-for="employerFeedback"></div>
                </div>

                <div class="flex items-center justify-end gap-2 mt-3">
                  <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Hủy</button>
                  <button type="submit" class="btn btn-primary btn-sm" data-ats-submit>
                    ${g("save","icon-sm")}
                    <span>Cập nhật &amp; Thông báo ứng viên</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        `}

        <div class="card">
          <div class="card-body">
            <h4 style="margin: 0 0 0.75rem; font-size: 0.95rem;">Timeline tiến trình hồ sơ</h4>
            ${xa(e.histories)}
          </div>
        </div>
      </div>
    `,footer:n?'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>':"",onClose:()=>{l&&l()}}).open(),r=m.dialogEl;if(!r)return;l=Z(r,"click",'[data-ats-action="view-cv"]',()=>{wt(e.cvSnapshot)});const E=r.querySelector("#ats-status-form"),k=r.querySelector("#ats-status"),$=r.querySelector("#ats-interview-fields"),b=r.querySelector("#ats-feedback-req"),T=r.querySelector("#ats-form-alert"),v=r.querySelector("[data-ats-submit]"),u=()=>{const c=(k==null?void 0:k.value)||"";$==null||$.classList.toggle("hidden",c!=="INTERVIEW"),b==null||b.classList.toggle("hidden",c!=="REJECTED")};k==null||k.addEventListener("change",()=>{ue(E),u()}),E==null||E.addEventListener("submit",async c=>{var y,x,L,H,V,D;c.preventDefault(),ue(E),T&&(T.className="hidden",T.textContent="");const f=(k==null?void 0:k.value)||"",d=((x=(y=E.querySelector("#ats-interview-time"))==null?void 0:y.value)==null?void 0:x.trim())||"",p=((H=(L=E.querySelector("#ats-interview-location"))==null?void 0:L.value)==null?void 0:H.trim())||"",h=((D=(V=E.querySelector("#ats-feedback"))==null?void 0:V.value)==null?void 0:D.trim())||"",w={};if(f==="INTERVIEW"&&(d||(w.interviewTime="Vui lòng chọn thời gian phỏng vấn."),p||(w.interviewLocation="Vui lòng nhập địa điểm hoặc link phỏng vấn.")),f==="REJECTED"&&!h&&(w.employerFeedback="Vui lòng nhập lý do/phản hồi khi từ chối ứng viên."),Object.keys(w).length>0){ae(E,w);return}const S={status:f,employerFeedback:h||null,interviewTime:f==="INTERVIEW"&&d?d:null,interviewLocation:f==="INTERVIEW"?p:null};Q(v,!0,"Đang cập nhật...");try{const q=await I.patch(`/employer/applications/${e.id}/status`,S);P.success("Đã cập nhật trạng thái hồ sơ và gửi thông báo cho ứng viên."),m.close(),typeof a=="function"&&a(q==null?void 0:q.data)}catch(q){q instanceof be&&q.fieldErrors&&Object.keys(q.fieldErrors).length>0?ae(E,q.fieldErrors):T&&(T.className="form-alert form-alert-error mb-3",T.textContent=(q==null?void 0:q.message)||"Không thể cập nhật trạng thái hồ sơ.")}finally{Q(v,!1)}})}function On({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=xe(e,{workspaceType:M.EMPLOYER,pageTitle:"Hồ sơ Ứng viên (ATS)",activePath:"/employer/candidates",onNavigate:y=>a(y),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Hồ sơ Ứng viên (ATS)</h1>
          <p class="page-header-subtitle">
            Tiếp nhận, xem CV snapshot, hẹn lịch phỏng vấn và gửi phản hồi trực tiếp cho ứng viên.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-cand-action="refresh">
          ${g("refreshCw","icon-sm")}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="stat-grid mb-5" id="ats-kpi-grid"></div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="ats-search-input"
                class="form-control"
                placeholder="Tìm theo tên ứng viên, email, tiêu đề CV..."
              />
            </div>
            <select id="ats-job-filter" class="form-select ats-filter-select">
              <option value="">Tất cả tin tuyển dụng</option>
            </select>
            <select id="ats-status-filter" class="form-select ats-filter-select">
              <option value="">Tất cả trạng thái</option>
              ${yt.map(y=>`<option value="${t(y)}">${t(Ke[y].label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="ats-table-wrap">
        ${_(5)}
      </div>
    `}),s=j("#ats-kpi-grid",n),l=j("#ats-search-input",n),m=j("#ats-job-filter",n),r=j("#ats-status-filter",n),E=j("#ats-table-wrap",n);let k=[],$=[],b="",T="",v="";const u=()=>{if(!s)return;const y=$.length,x=$.filter(D=>D.status==="SUBMITTED"||D.status==="REVIEWING").length,L=$.filter(D=>D.status==="INTERVIEW").length,H=$.filter(D=>D.status==="ACCEPTED").length,V=[{label:"Tổng hồ sơ",value:y,iconName:"users"},{label:"Chờ xử lý / Xem xét",value:x,iconName:"clock"},{label:"Đã hẹn phỏng vấn",value:L,iconName:"calendar"},{label:"Đánh giá phù hợp",value:H,iconName:"checkCircle"}];s.innerHTML=V.map(D=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${t(D.label)}</span>
            <span class="stat-card-icon">${g(D.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${t(D.value)}</div>
        </div>
      `).join("")},c=()=>{if(!E)return;const y=b.trim().toLowerCase(),x=$.filter(L=>y?(L.seekerName||"").toLowerCase().includes(y)||(L.seekerEmail||"").toLowerCase().includes(y)||(L.cvTitle||"").toLowerCase().includes(y)||(L.jobTitle||"").toLowerCase().includes(y):!0);De(E,{columns:[{key:"seekerName",label:"Ứng viên",render:L=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${t(L.seekerName||"Ứng viên")}</div>
              <div class="text-xs text-muted">${t(L.seekerEmail||"")} ${L.seekerPhone?`· ${t(L.seekerPhone)}`:""}</div>
            </div>
          `},{key:"jobTitle",label:"Vị trí ứng tuyển",render:L=>`
            <div>
              <div class="font-medium">${t(L.jobTitle)}</div>
              <div class="text-xs text-muted">CV: ${t(L.cvTitle||"CV ứng tuyển")}</div>
            </div>
          `},{key:"createdAt",label:"Ngày nộp",render:L=>`<span class="text-sm text-muted">${t(Te(L.createdAt))}</span>`},{key:"status",label:"Trạng thái",render:L=>`
            <div class="flex-col gap-1">
              ${lt(L.status)}
              ${L.status==="INTERVIEW"&&L.interviewTime?`<span class="text-xs text-muted">${t(Te(L.interviewTime))}</span>`:""}
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:L=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-soft btn-sm"
                data-cand-action="view-cv"
                data-id="${t(L.id)}"
              >
                ${g(L.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                <span>Xem CV</span>
              </button>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-cand-action="process"
                data-id="${t(L.id)}"
              >
                ${g("edit","icon-sm")}
                <span>Xử lý</span>
              </button>
            </div>
          `}],rows:x,emptyTitle:"Chưa có hồ sơ ứng tuyển nào",emptyDescription:T||v||y?"Không tìm thấy hồ sơ nào khớp bộ lọc hiện tại.":"Khi ứng viên nộp hồ sơ vào các tin tuyển dụng của bạn, danh sách sẽ hiển thị tại đây."})},f=async()=>{E&&(E.innerHTML=_(5));try{const y=new URLSearchParams;T&&y.set("jobId",T),v&&y.set("status",v);const x=y.toString()?`?${y.toString()}`:"",L=await I.get(`/employer/applications${x}`);$=Array.isArray(L==null?void 0:L.data)?L.data:[],u(),c()}catch(y){E&&(E.innerHTML=ie({title:"Không thể tải danh sách hồ sơ ứng viên",message:(y==null?void 0:y.message)||"Vui lòng thử lại sau.",retryAttr:'data-cand-action="refresh"'}))}},d=async()=>{try{const y=await I.get("/employer/jobs");k=Array.isArray(y==null?void 0:y.data)?y.data:[],m&&(m.innerHTML=['<option value="">Tất cả tin tuyển dụng</option>',...k.map(x=>`<option value="${t(x.id)}">${t(x.title)} (${t(x.applicationCount??0)})</option>`)].join(""))}catch{}},p=()=>{b=(l==null?void 0:l.value)||"",c()},h=()=>{T=(m==null?void 0:m.value)||"",f()},w=()=>{v=(r==null?void 0:r.value)||"",f()};l==null||l.addEventListener("input",p),m==null||m.addEventListener("change",h),r==null||r.addEventListener("change",w);const S=Z(n,"click","[data-cand-action]",(y,x)=>{const L=x.getAttribute("data-cand-action");if(L==="refresh"){f();return}const H=x.getAttribute("data-id"),V=$.find(D=>String(D.id)===String(H));if(V){if(L==="view-cv"){wt(V.cvSnapshot);return}L==="process"&&qn(V,{onUpdated:()=>f()})}});return d(),f(),()=>{l==null||l.removeEventListener("input",p),m==null||m.removeEventListener("change",h),r==null||r.removeEventListener("change",w),S(),o()}}function Bn(e){return e?e.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function Un(e){var l,m,r,E;const a=Array.isArray((l=e.content)==null?void 0:l.skills)?e.content.skills.slice(0,6):[],n=((m=e.content)==null?void 0:m.headline)||e.title,o=e.cvType==="UPLOAD",s=Ee((r=e.content)==null?void 0:r.avatarUrl)||Ee(e.seekerAvatarUrl);return`
    <article class="card talent-card" data-talent-cv-id="${t(e.cvId)}">
      <div class="card-body flex-col gap-3">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3" style="min-width: 0;">
            <span class="talent-avatar">
              ${s?`<img src="${t(s)}" alt="${t(e.seekerName)}" />`:t(Bn(e.seekerName))}
            </span>
            <div style="min-width: 0;">
              <h3 style="margin: 0; font-size: 1rem;">${t(e.seekerName)}</h3>
              <div class="text-sm font-medium mt-1" style="color: var(--pr);">${t(n)}</div>
              <div class="text-xs text-muted mt-1">${t(e.title)}</div>
            </div>
          </div>
          <span class="badge ${o?"badge-slate":"badge-blue"}">
            ${o?"File tải lên":"CV trực tuyến"}
          </span>
        </div>

        ${(E=e.content)!=null&&E.objective?`<p class="text-sm text-muted talent-summary">${t(e.content.objective)}</p>`:""}

        ${a.length>0?`
          <div class="flex items-center gap-1 flex-wrap">
            ${a.map(k=>`<span class="job-meta-pill">${t(k.name)} ${Number.isFinite(Number(k.level))?`(${t(k.level)}%)`:""}</span>`).join("")}
          </div>
        `:""}

        <div class="flex items-center gap-3 flex-wrap text-xs text-muted">
          ${e.seekerEmail?`<span class="inline-flex items-center gap-1">${g("mail","icon-sm")}<span>${t(e.seekerEmail)}</span></span>`:""}
          ${e.seekerPhone?`<span class="inline-flex items-center gap-1">${g("phone","icon-sm")}<span>${t(e.seekerPhone)}</span></span>`:""}
          ${e.seekerAddress?`<span class="inline-flex items-center gap-1">${g("mapPin","icon-sm")}<span>${t(e.seekerAddress)}</span></span>`:""}
        </div>

        <div class="flex items-center justify-between flex-wrap gap-2 pt-3" style="border-top: 1px solid var(--bd);">
          <span class="text-xs text-muted">Cập nhật: ${t(Te(e.updatedAt))}</span>
          ${o?Ee(e.fileUrl)?`<a
                    href="${t(Ee(e.fileUrl))}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-primary btn-sm"
                  >
                    ${g("download","icon-sm")}
                    <span>Xem / Tải CV</span>
                  </a>`:'<span class="text-xs text-muted">Tệp CV không khả dụng</span>':`<button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-talent-action="preview"
                  data-cv-id="${t(e.cvId)}"
                >
                  ${g("eye","icon-sm")}
                  <span>Xem CV chuẩn A4</span>
                </button>`}
        </div>
      </div>
    </article>
  `}function jn({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=xe(e,{workspaceType:M.EMPLOYER,pageTitle:"Kho CV Công khai",activePath:"/employer/talents",onNavigate:u=>a(u),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Kho CV Công khai (Talent Pool)</h1>
          <p class="page-header-subtitle">
            Chủ động tìm kiếm các ứng viên đang bật trạng thái tìm việc công khai theo kỹ năng, vị trí hoặc chuyên ngành.
          </p>
        </div>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <form id="talent-search-form" class="ats-filter-bar" novalidate>
            <div class="search-input-wrap">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="talent-keyword"
                class="form-control"
                placeholder="Tìm theo kỹ năng (Java, React...), chức danh, tên ứng viên, trường học..."
              />
            </div>
            <select id="talent-type-filter" class="form-select ats-filter-select">
              <option value="">Tất cả loại CV</option>
              <option value="ONLINE">CV trực tuyến</option>
              <option value="UPLOAD">File tải lên (PDF/DOCX)</option>
            </select>
            <button type="submit" class="btn btn-primary btn-sm">
              ${g("search","icon-sm")}
              <span>Tìm kiếm</span>
            </button>
          </form>
        </div>
      </div>

      <div id="talent-grid-wrap">
        ${_(4)}
      </div>
    `}),s=j("#talent-search-form",n),l=j("#talent-keyword",n),m=j("#talent-type-filter",n),r=j("#talent-grid-wrap",n);let E=[];const k=()=>{if(r){if(E.length===0){r.innerHTML=ke({iconName:"users",title:"Chưa tìm thấy CV công khai phù hợp",description:"Hãy thử từ khóa rộng hơn hoặc đặt lại bộ lọc để xem toàn bộ ứng viên đang tìm việc."});return}r.innerHTML=`
      <div class="text-xs text-muted mb-3">Tìm thấy <strong>${t(E.length)}</strong> hồ sơ ứng viên công khai.</div>
      <div class="talent-grid">
        ${E.map(Un).join("")}
      </div>
    `}},$=async()=>{var u;r&&(r.innerHTML=_(4));try{const c=new URLSearchParams,f=((u=l==null?void 0:l.value)==null?void 0:u.trim())||"",d=(m==null?void 0:m.value)||"";f&&c.set("keyword",f),d&&c.set("cvType",d);const p=c.toString()?`?${c.toString()}`:"",h=await I.get(`/employer/talents${p}`);E=Array.isArray(h==null?void 0:h.data)?h.data:[],k()}catch(c){r&&(r.innerHTML=ie({title:"Không thể tải Kho CV công khai",message:(c==null?void 0:c.message)||"Vui lòng thử lại sau.",retryAttr:'data-talent-action="retry"'}))}},b=u=>{u.preventDefault(),$()},T=()=>$();s==null||s.addEventListener("submit",b),m==null||m.addEventListener("change",T);const v=Z(n,"click","[data-talent-action]",(u,c)=>{const f=c.getAttribute("data-talent-action");if(f==="retry"){$();return}if(f==="reset"){l&&(l.value=""),m&&(m.value=""),$();return}if(f==="preview"){const d=c.getAttribute("data-cv-id"),p=E.find(h=>String(h.cvId)===String(d));p&&Et({title:`${p.title} — ${p.seekerName}`,templateCode:p.templateCode||"t0",content:p.content||{}})}});return $(),()=>{s==null||s.removeEventListener("submit",b),m==null||m.removeEventListener("change",T),v(),o()}}const Ft={SEEKER:{label:"Ứng viên",cls:"badge-blue"},EMPLOYER:{label:"Nhà tuyển dụng",cls:"badge-amber"},ADMIN:{label:"Quản trị viên",cls:"badge-slate"}};function Fn(e){const a=Ft[e]||{label:e,cls:"badge-slate"},n=Ft[e]?Ve(e):a.label;return`<span class="badge ${t(a.cls)}">${t(n)}</span>`}function Jn(e){return e==="LOCKED"?`<span class="badge badge-red">${t(i("adminUsers.statusLocked"))}</span>`:`<span class="badge badge-green">${t(i("adminUsers.statusActive"))}</span>`}function Kn(e){if(!e)return"";const a=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(e));if(!a)return String(e);const[,n,o,s]=a;return Le()==="en"?`${o}/${s}/${n}`:`${s}/${o}/${n}`}function Gn(e,{onSaved:a}={}){var b,T,v;const n=e.role==="EMPLOYER",o=e.role==="SEEKER",s=new Date().toLocaleDateString("en-CA"),l=e.gender||"",m=e.dob?String(e.dob).slice(0,10):"",r=new pe({title:i("adminUsers.editModalTitle",{username:e.username}),size:"md",content:`
      <div id="admin-edit-user-alert" class="hidden"></div>
      <form id="admin-edit-user-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="au-email">${t(i("adminUsers.emailLabel"))} <span class="required">*</span></label>
            <input type="email" id="au-email" name="email" class="form-control" value="${t(e.email||"")}" required />
            <div class="form-error hidden" data-error-for="email"></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="au-phone">${t(i("adminUsers.phoneLabel"))} <span class="required">*</span></label>
            <input type="text" id="au-phone" name="phone" class="form-control" value="${t(e.phone||"")}" required />
            <div class="form-error hidden" data-error-for="phone"></div>
          </div>
        </div>

        ${o?`
          <div class="form-group">
            <label class="form-label" for="au-fullname">${t(i("adminUsers.fullNameLabel"))}</label>
            <input type="text" id="au-fullname" name="fullName" class="form-control" value="${t(e.fullName||"")}" />
            <div class="form-error hidden" data-error-for="fullName"></div>
          </div>
        `:""}

        ${n?`
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="au-company">${t(i("adminUsers.companyNameLabel"))}</label>
              <input type="text" id="au-company" name="companyName" class="form-control" value="${t(e.companyName||"")}" />
              <div class="form-error hidden" data-error-for="companyName"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-rep">${t(i("adminUsers.representativeLabel"))}</label>
              <input type="text" id="au-rep" name="representative" class="form-control" value="${t(e.representative||"")}" />
              <div class="form-error hidden" data-error-for="representative"></div>
            </div>
          </div>
        `:""}

        ${n?`
          <div class="form-group">
            <label class="form-label" for="au-dob">${t(i("adminUsers.dobLabel"))}</label>
            <input type="date" id="au-dob" name="dob" class="form-control" max="${t(s)}" value="${t(m)}" />
            <div class="form-error hidden" data-error-for="dob"></div>
          </div>
        `:`
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="au-gender">${t(i("adminUsers.genderLabel"))}</label>
              <select id="au-gender" name="gender" class="form-select">
                <option value="">${t(i("adminUsers.genderPlaceholder"))}</option>
                <option value="Nam" ${l==="Nam"?"selected":""}>${t(Me("Nam"))}</option>
                <option value="Nữ" ${l==="Nữ"?"selected":""}>${t(Me("Nữ"))}</option>
                <option value="Khác" ${l==="Khác"?"selected":""}>${t(Me("Khác"))}</option>
              </select>
              <div class="form-error hidden" data-error-for="gender"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-dob">${t(i("adminUsers.dobLabel"))}</label>
              <input type="date" id="au-dob" name="dob" class="form-control" max="${t(s)}" value="${t(m)}" />
              <div class="form-error hidden" data-error-for="dob"></div>
            </div>
          </div>
        `}

        <div class="form-group">
          <label class="form-label" for="au-address">${t(i("adminUsers.addressLabel"))}</label>
          <input type="text" id="au-address" name="address" class="form-control" value="${t(e.address||"")}" />
          <div class="form-error hidden" data-error-for="address"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="au-reason">${t(i("adminUsers.reasonLabel"))}</label>
          <input type="text" id="au-reason" name="reason" class="form-control" placeholder="${t(i("adminUsers.reasonPlaceholder"))}" />
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary btn-sm" data-modal-close>${t(i("common.cancel"))}</button>
          <button type="submit" class="btn btn-primary btn-sm" data-au-submit>
            ${g("save","icon-sm")}
            <span>${t(i("common.saveChanges"))}</span>
          </button>
        </div>
      </form>
    `}).open(),E=(b=r.dialogEl)==null?void 0:b.querySelector("#admin-edit-user-form"),k=(T=r.dialogEl)==null?void 0:T.querySelector("#admin-edit-user-alert"),$=(v=r.dialogEl)==null?void 0:v.querySelector("[data-au-submit]");E==null||E.addEventListener("submit",async u=>{var S,y,x,L,H,V,D,q,K,R,N,G,C,O,z,F,U,X;u.preventDefault(),ue(E),k&&(k.className="hidden",k.textContent="");const c=((y=(S=E.querySelector("#au-email"))==null?void 0:S.value)==null?void 0:y.trim())||"",f=((L=(x=E.querySelector("#au-phone"))==null?void 0:x.value)==null?void 0:L.trim())||"",d=((V=(H=E.querySelector("#au-gender"))==null?void 0:H.value)==null?void 0:V.trim())||"",p=((q=(D=E.querySelector("#au-dob"))==null?void 0:D.value)==null?void 0:q.trim())||"",h={};if(c||(h.email=i("adminUsers.emailRequired")),f||(h.phone=i("adminUsers.phoneRequired")),p&&p>=s&&(h.dob=i("adminUsers.dobPastError")),Object.keys(h).length>0){ae(E,h);return}const w={email:c,phone:f,dob:p||null,gender:n?null:d||null,fullName:((R=(K=E.querySelector("#au-fullname"))==null?void 0:K.value)==null?void 0:R.trim())??null,companyName:((G=(N=E.querySelector("#au-company"))==null?void 0:N.value)==null?void 0:G.trim())??null,representative:((O=(C=E.querySelector("#au-rep"))==null?void 0:C.value)==null?void 0:O.trim())??null,address:((F=(z=E.querySelector("#au-address"))==null?void 0:z.value)==null?void 0:F.trim())??null,reason:((X=(U=E.querySelector("#au-reason"))==null?void 0:U.value)==null?void 0:X.trim())||null};Q($,!0,i("common.saving"));try{await I.put(`/admin/users/${e.id}`,w),P.success(i("adminUsers.updateSuccess")),r.close(),typeof a=="function"&&a()}catch(J){J instanceof be&&J.errors&&Object.keys(J.errors).length>0?ae(E,J.errors):k&&(k.className="form-alert form-alert-error mb-3",k.textContent=(J==null?void 0:J.message)||i("adminUsers.updateError"))}finally{Q($,!1)}})}function Wn({appRoot:e,navigate:a}){const n=oe().user,{mainEl:o,cleanup:s}=xe(e,{workspaceType:M.ADMIN,pageTitle:i("adminUsers.pageTitle"),activePath:"/admin/users",onNavigate:c=>a(c),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>${t(i("adminUsers.pageTitle"))}</h1>
          <p class="page-header-subtitle">
            ${t(i("adminUsers.subtitle"))}
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-users-action="refresh">
          ${g("refreshCw","icon-sm")}
          <span>${t(i("common.refresh"))}</span>
        </button>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-users-search"
                class="form-control"
                placeholder="${t(i("adminUsers.searchPlaceholder"))}"
              />
            </div>
            <select id="admin-users-role" class="form-select ats-filter-select">
              <option value="">${t(i("adminUsers.allRoles"))}</option>
              <option value="SEEKER">${t(Ve("SEEKER"))} (SEEKER)</option>
              <option value="EMPLOYER">${t(Ve("EMPLOYER"))} (EMPLOYER)</option>
              <option value="ADMIN">${t(Ve("ADMIN"))} (ADMIN)</option>
            </select>
            <select id="admin-users-status" class="form-select ats-filter-select">
              <option value="">${t(i("adminUsers.allStatuses"))}</option>
              <option value="ACTIVE">${t(i("adminUsers.statusActive"))}</option>
              <option value="LOCKED">${t(i("adminUsers.statusLocked"))}</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-users-table">
        ${_(5)}
      </div>
    `}),l=j("#admin-users-search",o),m=j("#admin-users-role",o),r=j("#admin-users-status",o),E=j("#admin-users-table",o);let k=[];const $=()=>{E&&De(E,{columns:[{key:"username",label:i("adminUsers.colAccount"),render:c=>{const f=[];return c.role!=="EMPLOYER"&&c.gender&&f.push(`${i("adminUsers.genderLabel")}: ${Me(c.gender)}`),c.dob&&f.push(`${i("adminUsers.dobLabel")}: ${Kn(c.dob)}`),`
            <div>
              <div class="font-semibold" style="color: var(--tx);">
                ${t(c.fullName||c.companyName||c.username)}
              </div>
              <div class="text-xs text-muted">@${t(c.username)} · ${t(c.email)} · ${t(c.phone)}</div>
              ${f.length>0?`<div class="text-xs text-muted">${t(f.join(" · "))}</div>`:""}
            </div>
          `}},{key:"role",label:"Vai trò",render:c=>Fn(c.role)},{key:"status",label:"Trạng thái",render:c=>Jn(c.status)},{key:"createdAt",label:"Ngày tạo",render:c=>`<span class="text-sm text-muted">${t(Te(c.createdAt))}</span>`},{key:"actions",label:"Thao tác",align:"right",render:c=>{const f=n&&String(n.id)===String(c.id),d=c.status==="LOCKED";return`
              <div class="flex items-center justify-end gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-users-action="edit" data-id="${t(c.id)}">
                  ${g("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${f?'<span class="badge badge-slate">Đang đăng nhập</span>':`
                  <button
                    type="button"
                    class="btn ${d?"btn-secondary":"btn-danger"} btn-sm"
                    data-users-action="toggle-lock"
                    data-id="${t(c.id)}"
                  >
                    ${g("lock","icon-sm")}
                    <span>${d?"Mở khóa":"Khóa"}</span>
                  </button>
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm"
                    data-users-action="delete"
                    data-id="${t(c.id)}"
                    title="Xóa mềm vào Thùng rác"
                  >
                    ${g("trash","icon-sm")}
                  </button>
                `}
              </div>
            `}}],rows:k,emptyTitle:"Không tìm thấy tài khoản nào",emptyDescription:"Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái."})},b=async()=>{var c;E&&(E.innerHTML=_(5));try{const f=new URLSearchParams,d=((c=l==null?void 0:l.value)==null?void 0:c.trim())||"",p=(m==null?void 0:m.value)||"",h=(r==null?void 0:r.value)||"";d&&f.set("keyword",d),p&&f.set("role",p),h&&f.set("status",h);const w=f.toString()?`?${f.toString()}`:"",S=await I.get(`/admin/users${w}`);k=Array.isArray(S==null?void 0:S.data)?S.data:[],$()}catch(f){E&&(E.innerHTML=ie({title:"Không thể tải danh sách người dùng",message:(f==null?void 0:f.message)||"Vui lòng thử lại sau.",retryAttr:'data-users-action="refresh"'}))}};let T=null;const v=()=>{clearTimeout(T),T=setTimeout(b,250)};l==null||l.addEventListener("input",v),m==null||m.addEventListener("change",b),r==null||r.addEventListener("change",b);const u=Z(o,"click","[data-users-action]",async(c,f)=>{const d=f.getAttribute("data-users-action");if(d==="refresh"){b();return}const p=f.getAttribute("data-id"),h=k.find(w=>String(w.id)===String(p));if(h){if(d==="edit"){Gn(h,{onSaved:b});return}if(d==="toggle-lock"){const w=h.status!=="LOCKED";let S=null;if(w){if(S=await ot({title:`Khóa tài khoản @${h.username}`,description:"Tài khoản bị khóa sẽ không thể đăng nhập và tin tuyển dụng liên quan sẽ ngừng hiển thị công khai.",label:"Lý do khóa tài khoản",confirmLabel:"Khóa tài khoản",variant:"danger"}),!S)return}else if(!await fe({title:`Mở khóa tài khoản @${h.username}`,message:"Cho phép tài khoản này đăng nhập và hoạt động trở lại?"}))return;try{await I.patch(`/admin/users/${h.id}/lock`,{locked:w,reason:S}),P.success(w?"Đã khóa tài khoản.":"Đã mở khóa tài khoản."),b()}catch(y){P.error((y==null?void 0:y.message)||"Không thể thay đổi trạng thái tài khoản.")}return}if(d==="delete")try{const w=await I.get(`/admin/users/${h.id}`),S=(w==null?void 0:w.data)||h,y=[];S.relatedJobsCount>0&&y.push(`${S.relatedJobsCount} tin tuyển dụng`),S.relatedApplicationsCount>0&&y.push(`${S.relatedApplicationsCount} hồ sơ ứng tuyển`),S.relatedCvsCount>0&&y.push(`${S.relatedCvsCount} CV`);const x=y.length>0?`Cảnh báo: Tài khoản này hiện có ${y.join(", ")} liên quan.`:"Tài khoản sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày trước khi xóa vĩnh viễn).";if(!await fe({title:`Xóa mềm tài khoản @${h.username}`,message:x,confirmText:"Chuyển vào Thùng rác",danger:!0}))return;const H=await I.delete(`/admin/users/${h.id}`);P.warning((H==null?void 0:H.message)||"Đã chuyển tài khoản vào Thùng rác."),b()}catch(w){P.error((w==null?void 0:w.message)||"Không thể xóa tài khoản.")}}});return b(),()=>{clearTimeout(T),l==null||l.removeEventListener("input",v),m==null||m.removeEventListener("change",b),r==null||r.removeEventListener("change",b),u(),s()}}const zn={PENDING:{label:"Chờ xác minh",cls:"badge-amber"},VERIFIED:{label:"Đã xác minh",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"}};function _n(e){const a=zn[e]||{label:e||"Chưa rõ",cls:"badge-slate"};return`<span class="badge ${t(a.cls)}">${t(a.label)}</span>`}function Xn({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=xe(e,{workspaceType:M.ADMIN,pageTitle:"Quản lý Doanh nghiệp",activePath:"/admin/employers",onNavigate:c=>a(c),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Quản lý Doanh nghiệp &amp; Xác minh NTD</h1>
          <p class="page-header-subtitle">
            Kiểm tra mã số thuế, xác minh hoặc từ chối hồ sơ doanh nghiệp và gửi thông báo tự động cho Nhà tuyển dụng.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-emp-action="refresh">
          ${g("refreshCw","icon-sm")}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="stat-grid mb-5" id="admin-emp-kpi"></div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-emp-search"
                class="form-control"
                placeholder="Tìm theo tên doanh nghiệp, mã số thuế, email, SĐT..."
              />
            </div>
            <select id="admin-emp-verify" class="form-select ats-filter-select">
              <option value="">Tất cả trạng thái xác minh</option>
              <option value="PENDING">Chờ xác minh</option>
              <option value="VERIFIED">Đã xác minh</option>
              <option value="REJECTED">Bị từ chối</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-emp-table">
        ${_(5)}
      </div>
    `}),s=j("#admin-emp-kpi",n),l=j("#admin-emp-search",n),m=j("#admin-emp-verify",n),r=j("#admin-emp-table",n);let E=[];const k=()=>{if(!s)return;const c=[{label:"Tổng doanh nghiệp",value:E.length,iconName:"building"},{label:"Chờ xác minh",value:E.filter(f=>f.verificationStatus==="PENDING").length,iconName:"clock"},{label:"Đã xác minh",value:E.filter(f=>f.verificationStatus==="VERIFIED").length,iconName:"checkCircle"},{label:"Bị từ chối",value:E.filter(f=>f.verificationStatus==="REJECTED").length,iconName:"alertCircle"}];s.innerHTML=c.map(f=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${t(f.label)}</span>
            <span class="stat-card-icon">${g(f.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${t(f.value)}</div>
        </div>
      `).join("")},$=()=>{r&&De(r,{columns:[{key:"companyName",label:"Doanh nghiệp",render:c=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${t(c.companyName||c.username)}</div>
              <div class="text-xs text-muted">MST: <strong>${t(c.taxCode||"—")}</strong> · @${t(c.username)}</div>
            </div>
          `},{key:"contact",label:"Liên hệ & Đại diện",render:c=>`
            <div class="text-sm">
              <div>${t(c.representative||"—")}</div>
              <div class="text-xs text-muted">${t(c.email)} · ${t(c.phone)}</div>
            </div>
          `},{key:"verificationStatus",label:"Xác minh",render:c=>_n(c.verificationStatus)},{key:"status",label:"Tài khoản",render:c=>c.status==="LOCKED"?'<span class="badge badge-red">Đã khóa</span>':'<span class="badge badge-green">Hoạt động</span>'},{key:"actions",label:"Thao tác",align:"right",render:c=>`
            <div class="flex items-center justify-end gap-2 flex-wrap">
              ${c.verificationStatus!=="VERIFIED"?`<button type="button" class="btn btn-primary btn-sm" data-emp-action="verify" data-id="${t(c.id)}">
                      ${g("checkCircle","icon-sm")}
                      <span>Xác minh</span>
                    </button>`:`<button type="button" class="btn btn-secondary btn-sm" data-emp-action="unverify" data-id="${t(c.id)}">
                      ${g("rotateCcw","icon-sm")}
                      <span>Hủy xác minh</span>
                    </button>`}
              ${c.verificationStatus!=="REJECTED"?`<button type="button" class="btn btn-danger btn-sm" data-emp-action="reject" data-id="${t(c.id)}">
                      <span>Từ chối</span>
                    </button>`:""}
            </div>
          `}],rows:E,emptyTitle:"Không có doanh nghiệp nào",emptyDescription:"Không tìm thấy nhà tuyển dụng khớp với tiêu chí lọc hiện tại."})},b=async()=>{var c;r&&(r.innerHTML=_(5));try{const f=new URLSearchParams({role:"EMPLOYER"}),d=((c=l==null?void 0:l.value)==null?void 0:c.trim())||"",p=(m==null?void 0:m.value)||"";d&&f.set("keyword",d),p&&f.set("verificationStatus",p);const h=await I.get(`/admin/users?${f.toString()}`);E=Array.isArray(h==null?void 0:h.data)?h.data:[],k(),$()}catch(f){r&&(r.innerHTML=ie({title:"Không thể tải danh sách doanh nghiệp",message:(f==null?void 0:f.message)||"Vui lòng thử lại sau.",retryAttr:'data-emp-action="refresh"'}))}};let T=null;const v=()=>{clearTimeout(T),T=setTimeout(b,250)};l==null||l.addEventListener("input",v),m==null||m.addEventListener("change",b);const u=Z(n,"click","[data-emp-action]",async(c,f)=>{const d=f.getAttribute("data-emp-action");if(d==="refresh"){b();return}const p=f.getAttribute("data-id"),h=E.find(w=>String(w.id)===String(p));if(h){if(d==="verify"){if(!await fe({title:`Xác minh doanh nghiệp "${h.companyName||h.username}"`,message:`Xác nhận Mã số thuế ${h.taxCode||"—"} hợp lệ và cấp quyền đăng tin tuyển dụng?`}))return;try{await I.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"VERIFIED",reason:"Đã đối chiếu thông tin doanh nghiệp hợp lệ."}),P.success("Đã xác minh doanh nghiệp và gửi thông báo cho NTD."),b()}catch(S){P.error((S==null?void 0:S.message)||"Không thể xác minh doanh nghiệp.")}return}if(d==="unverify"){const w=await ot({title:`Hủy xác minh "${h.companyName||h.username}"`,description:"Doanh nghiệp sẽ chuyển về trạng thái Chờ xác minh và tạm ngừng quyền đăng tin mới.",label:"Lý do hủy xác minh",confirmLabel:"Hủy xác minh",variant:"danger"});if(!w)return;try{await I.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"PENDING",reason:w}),P.success("Đã đặt lại trạng thái Chờ xác minh."),b()}catch(S){P.error((S==null?void 0:S.message)||"Không thể cập nhật trạng thái xác minh.")}return}if(d==="reject"){const w=await ot({title:`Từ chối xác minh "${h.companyName||h.username}"`,description:"Vui lòng nêu rõ lý do để doanh nghiệp cập nhật lại thông tin.",label:"Lý do từ chối",confirmLabel:"Từ chối xác minh",variant:"danger"});if(!w)return;try{await I.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"REJECTED",reason:w}),P.success("Đã từ chối xác minh doanh nghiệp và gửi thông báo."),b()}catch(S){P.error((S==null?void 0:S.message)||"Không thể từ chối xác minh.")}}}});return b(),()=>{clearTimeout(T),l==null||l.removeEventListener("input",v),m==null||m.removeEventListener("change",b),u(),o()}}const Ta={PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"},DRAFT:{label:"Bản nháp",cls:"badge-slate"}},Yn=["ALL","PENDING","APPROVED","REJECTED","HIDDEN","CLOSED","DRAFT"];function wa(e){const a=Ta[e]||{label:e,cls:"badge-slate"};return`<span class="badge ${t(a.cls)}">${t(a.label)}</span>`}function Qn(e){new pe({title:`Chi tiết tin tuyển dụng — #${e.id}`,size:"lg",content:`
      <div class="flex-col gap-4">
        <div class="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h3 style="margin: 0; font-size: 1.1rem;">${t(e.title)}</h3>
            <div class="text-sm text-muted mt-1">
              ${t(e.companyName||"Doanh nghiệp")} · ${t(e.location)} · ${t(e.workType)} · ${t(e.level)}
            </div>
          </div>
          ${wa(e.status)}
        </div>

        <div class="flex items-center gap-3 flex-wrap text-sm">
          <span class="job-meta-pill">${t(we(e.salaryMin,e.salaryMax))}</span>
          ${e.industryName?`<span class="job-meta-pill">${t(e.industryName)}</span>`:""}
          <span class="job-meta-pill">Số lượng: ${t(e.quantity)}</span>
          <span class="job-meta-pill">Hạn nộp: ${t(ge(e.deadline))}</span>
        </div>

        ${e.moderationReason?`
          <div class="form-alert form-alert-error">
            ${g("alertCircle","icon-sm")}
            <span><strong>Lý do kiểm duyệt:</strong> ${t(e.moderationReason)}</span>
          </div>
        `:""}

        <div>
          <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Mô tả công việc</h4>
          <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${t(e.description||"—")}</p>
        </div>

        <div>
          <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Yêu cầu ứng viên</h4>
          <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${t(e.requirements||"—")}</p>
        </div>

        ${e.benefits?`
          <div>
            <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Quyền lợi</h4>
            <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${t(e.benefits)}</p>
          </div>
        `:""}
      </div>
    `,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>'}).open()}function Zn({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=xe(e,{workspaceType:M.ADMIN,pageTitle:"Kiểm duyệt Tin tuyển dụng",activePath:"/admin/moderation",onNavigate:v=>a(v),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Kiểm duyệt Tin tuyển dụng</h1>
          <p class="page-header-subtitle">
            Phê duyệt, từ chối, ẩn hoặc hiển thị lại tin tuyển dụng. Mọi thao tác Từ chối / Ẩn đều bắt buộc nhập lý do và ghi Audit Log.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-mod-action="refresh">
          ${g("refreshCw","icon-sm")}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="status-pill-bar mb-4" id="admin-mod-pills"></div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-mod-search"
                class="form-control"
                placeholder="Tìm theo tiêu đề tin, tên công ty, địa điểm, ngành nghề..."
              />
            </div>
          </div>
        </div>
      </div>

      <div id="admin-mod-table">
        ${_(5)}
      </div>
    `}),s=j("#admin-mod-pills",n),l=j("#admin-mod-search",n),m=j("#admin-mod-table",n);let r=[],E="ALL";const k=()=>{s&&(s.innerHTML=Yn.map(v=>{var f;const u=v==="ALL"?r.length:r.filter(d=>d.status===v).length,c=v==="ALL"?"Tất cả":((f=Ta[v])==null?void 0:f.label)||v;return`
        <button
          type="button"
          class="status-pill ${E===v?"is-active":""}"
          data-mod-pill="${t(v)}"
        >
          <span>${t(c)}</span>
          <span class="status-pill-count">${t(u)}</span>
        </button>
      `}).join(""))},$=()=>{if(!m)return;const v=((l==null?void 0:l.value)||"").trim().toLowerCase(),u=r.filter(c=>E!=="ALL"&&c.status!==E?!1:v?(c.title||"").toLowerCase().includes(v)||(c.companyName||"").toLowerCase().includes(v)||(c.location||"").toLowerCase().includes(v)||(c.industryName||"").toLowerCase().includes(v):!0);De(m,{columns:[{key:"title",label:"Tin tuyển dụng",render:c=>`
            <div>
              <button type="button" class="job-card-title-btn" data-mod-action="inspect" data-id="${t(c.id)}">
                ${t(c.title)}
              </button>
              <div class="text-xs text-muted mt-1">
                ${t(c.companyName||"Doanh nghiệp")} · ${t(c.location)} · ${t(we(c.salaryMin,c.salaryMax))}
              </div>
              ${c.moderationReason?`<div class="emp-moderation-reason mt-1">${g("alertCircle","icon-sm")}<span>${t(c.moderationReason)}</span></div>`:""}
            </div>
          `},{key:"status",label:"Trạng thái",render:c=>wa(c.status)},{key:"metrics",label:"Hạn nộp / Lượt xem",render:c=>`
            <div class="text-xs text-muted">
              <div>Hạn: <strong style="color: var(--tx);">${t(ge(c.deadline))}</strong></div>
              <div>${t(c.viewCount)} xem · ${t(c.applicationCount)} hồ sơ</div>
            </div>
          `},{key:"actions",label:"Kiểm duyệt",align:"right",render:c=>`
            <div class="flex items-center justify-end gap-2 flex-wrap">
              <button type="button" class="btn btn-ghost btn-sm" data-mod-action="inspect" data-id="${t(c.id)}" title="Xem chi tiết">
                ${g("eye","icon-sm")}
              </button>
              ${c.status==="PENDING"||c.status==="REJECTED"?`<button type="button" class="btn btn-primary btn-sm" data-mod-action="approve" data-id="${t(c.id)}">
                      ${g("checkCircle","icon-sm")}
                      <span>Duyệt</span>
                    </button>`:""}
              ${c.status==="PENDING"?`<button type="button" class="btn btn-danger btn-sm" data-mod-action="reject" data-id="${t(c.id)}">
                      <span>Từ chối</span>
                    </button>`:""}
              ${c.status==="APPROVED"?`<button type="button" class="btn btn-danger btn-sm" data-mod-action="hide" data-id="${t(c.id)}">
                      <span>Ẩn tin</span>
                    </button>`:""}
              ${c.status==="HIDDEN"?`<button type="button" class="btn btn-primary btn-sm" data-mod-action="unhide" data-id="${t(c.id)}">
                      <span>Hiện lại</span>
                    </button>`:""}
            </div>
          `}],rows:u,emptyTitle:"Không có tin tuyển dụng nào",emptyDescription:"Chưa có tin tuyển dụng nào khớp trạng thái hoặc từ khóa tìm kiếm."})},b=async()=>{m&&(m.innerHTML=_(5));try{const v=await I.get("/admin/jobs");r=Array.isArray(v==null?void 0:v.data)?v.data:[],k(),$()}catch(v){m&&(m.innerHTML=ie({title:"Không thể tải danh sách tin tuyển dụng",message:(v==null?void 0:v.message)||"Vui lòng thử lại sau.",retryAttr:'data-mod-action="refresh"'}))}};l==null||l.addEventListener("input",$);const T=Z(n,"click","[data-mod-pill], [data-mod-action]",async(v,u)=>{const c=u.getAttribute("data-mod-pill");if(c){E=c,k(),$();return}const f=u.getAttribute("data-mod-action");if(f==="refresh"){b();return}const d=u.getAttribute("data-id"),p=r.find(h=>String(h.id)===String(d));if(p){if(f==="inspect"){Qn(p);return}if(f==="approve"){if(!await fe({title:"Phê duyệt tin tuyển dụng",message:`Duyệt và cho phép hiển thị công khai tin "${p.title}"?`}))return;try{await I.patch(`/admin/jobs/${p.id}/moderate`,{action:"APPROVE"}),P.success("Đã duyệt tin tuyển dụng và thông báo cho NTD."),b()}catch(w){P.error((w==null?void 0:w.message)||"Không thể duyệt tin.")}return}if(f==="unhide"){if(!await fe({title:"Hiển thị lại tin tuyển dụng",message:`Mở hiển thị công khai trở lại cho tin "${p.title}"?`}))return;try{await I.patch(`/admin/jobs/${p.id}/moderate`,{action:"UNHIDE"}),P.success("Đã mở hiển thị lại tin tuyển dụng."),b()}catch(w){P.error((w==null?void 0:w.message)||"Không thể mở hiển thị lại tin.")}return}if(f==="reject"||f==="hide"){const h=f==="reject",w=await ot({title:h?"Từ chối tin tuyển dụng":"Ẩn tin tuyển dụng",description:`Vui lòng nhập lý do rõ ràng cho tin "${p.title}". Lý do sẽ được gửi tới Nhà tuyển dụng và lưu vào Audit Log.`,label:h?"Lý do từ chối":"Lý do ẩn tin",confirmLabel:h?"Xác nhận từ chối":"Xác nhận ẩn tin",variant:"danger"});if(!w)return;try{await I.patch(`/admin/jobs/${p.id}/moderate`,{action:h?"REJECT":"HIDE",reason:w}),P.success(h?"Đã từ chối tin tuyển dụng.":"Đã ẩn tin tuyển dụng."),b()}catch(S){P.error((S==null?void 0:S.message)||"Không thể thực hiện thao tác kiểm duyệt.")}}}});return b(),()=>{l==null||l.removeEventListener("input",$),T(),o()}}const St=[{value:"INDUSTRY",label:"Ngành nghề",cls:"badge-blue"},{value:"LOCATION",label:"Địa điểm",cls:"badge-green"},{value:"WORK_TYPE",label:"Hình thức làm việc",cls:"badge-amber"},{value:"LEVEL",label:"Cấp bậc",cls:"badge-slate"}];function es(e){const a=St.find(n=>n.value===e)||{label:e,cls:"badge-slate"};return`<span class="badge ${t(a.cls)}">${t(a.label)}</span>`}function Jt({category:e=null,onSaved:a}={}){var r,E,k;const n=!!e,o=new pe({title:n?"Chỉnh sửa Danh mục":"Thêm Danh mục mới",size:"sm",content:`
      <div id="cat-form-alert" class="hidden"></div>
      <form id="admin-cat-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="cat-type">Nhóm danh mục <span class="required">*</span></label>
          <select id="cat-type" name="type" class="form-select" required>
            ${St.map($=>`<option value="${t($.value)}"${((e==null?void 0:e.type)||"INDUSTRY")===$.value?" selected":""}>${t($.label)} (${t($.value)})</option>`).join("")}
          </select>
          <div class="form-error hidden" data-error-for="type"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="cat-name">Tên hiển thị <span class="required">*</span></label>
          <input
            type="text"
            id="cat-name"
            name="name"
            class="form-control"
            maxlength="120"
            value="${t((e==null?void 0:e.name)||"")}"
            placeholder="VD: Trí tuệ nhân tạo (AI)"
            required
          />
          <div class="form-error hidden" data-error-for="name"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="cat-slug">Slug (để trống để tự sinh)</label>
          <input
            type="text"
            id="cat-slug"
            name="slug"
            class="form-control"
            maxlength="140"
            value="${t((e==null?void 0:e.slug)||"")}"
            placeholder="VD: industry-tri-tue-nhan-tao"
          />
          <div class="form-error hidden" data-error-for="slug"></div>
        </div>

        <div class="form-group">
          <label class="inline-flex items-center gap-2 text-sm" style="cursor: pointer;">
            <input type="checkbox" id="cat-active" name="active" ${e?e.active?"checked":"":"checked"} />
            <span>Kích hoạt hiển thị trên bộ lọc công khai</span>
          </label>
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Hủy</button>
          <button type="submit" class="btn btn-primary btn-sm" data-cat-submit>
            ${g("save","icon-sm")}
            <span>${n?"Lưu thay đổi":"Thêm danh mục"}</span>
          </button>
        </div>
      </form>
    `}).open(),s=(r=o.dialogEl)==null?void 0:r.querySelector("#admin-cat-form"),l=(E=o.dialogEl)==null?void 0:E.querySelector("#cat-form-alert"),m=(k=o.dialogEl)==null?void 0:k.querySelector("[data-cat-submit]");s==null||s.addEventListener("submit",async $=>{var f,d,p,h,w,S;$.preventDefault(),ue(s),l&&(l.className="hidden",l.textContent="");const b=((f=s.querySelector("#cat-type"))==null?void 0:f.value)||"",T=((p=(d=s.querySelector("#cat-name"))==null?void 0:d.value)==null?void 0:p.trim())||"",v=((w=(h=s.querySelector("#cat-slug"))==null?void 0:h.value)==null?void 0:w.trim())||"",u=!!((S=s.querySelector("#cat-active"))!=null&&S.checked);if(!T){ae(s,{name:"Tên danh mục không được để trống."});return}const c={type:b,name:T,slug:v||null,active:u};Q(m,!0,"Đang lưu...");try{n?(await I.put(`/admin/categories/${e.id}`,c),P.success("Đã cập nhật danh mục.")):(await I.post("/admin/categories",c),P.success("Đã thêm danh mục mới.")),o.close(),typeof a=="function"&&a()}catch(y){y instanceof be&&y.fieldErrors&&Object.keys(y.fieldErrors).length>0?ae(s,y.fieldErrors):l&&(l.className="form-alert form-alert-error mb-3",l.textContent=(y==null?void 0:y.message)||"Không thể lưu danh mục.")}finally{Q(m,!1)}})}function ts({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=xe(e,{workspaceType:M.ADMIN,pageTitle:"Quản lý Danh mục động",activePath:"/admin/categories",onNavigate:v=>a(v),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Quản lý Danh mục động</h1>
          <p class="page-header-subtitle">
            Mở rộng ngành nghề, địa điểm, hình thức làm việc và cấp bậc hiển thị trên Cổng Tìm kiếm &amp; Form đăng tin.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-cat-action="create">
          ${g("plus","icon-sm")}
          <span>Thêm danh mục</span>
        </button>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-cat-search"
                class="form-control"
                placeholder="Tìm theo tên danh mục hoặc slug..."
              />
            </div>
            <select id="admin-cat-type" class="form-select ats-filter-select">
              <option value="">Tất cả nhóm danh mục</option>
              ${St.map(v=>`<option value="${t(v.value)}">${t(v.label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="admin-cat-table">
        ${_(5)}
      </div>
    `}),s=j("#admin-cat-search",n),l=j("#admin-cat-type",n),m=j("#admin-cat-table",n);let r=[];const E=()=>{m&&De(m,{columns:[{key:"type",label:"Nhóm",render:v=>es(v.type)},{key:"name",label:"Tên danh mục",render:v=>`<strong style="color: var(--tx);">${t(v.name)}</strong>`},{key:"slug",label:"Slug",render:v=>`<code class="text-xs">${t(v.slug)}</code>`},{key:"active",label:"Trạng thái",render:v=>v.active?'<span class="badge badge-green">Đang bật</span>':'<span class="badge badge-slate">Đang tắt</span>'},{key:"actions",label:"Thao tác",align:"right",render:v=>`
            <div class="flex items-center justify-end gap-2">
              <button type="button" class="btn btn-soft btn-sm" data-cat-action="edit" data-id="${t(v.id)}">
                ${g("edit","icon-sm")}
                <span>Sửa</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-cat-action="delete" data-id="${t(v.id)}" title="Xóa danh mục">
                ${g("trash","icon-sm")}
              </button>
            </div>
          `}],rows:r,emptyTitle:"Chưa có danh mục nào",emptyDescription:'Nhấn "Thêm danh mục" để bổ sung giá trị cho bộ lọc tìm kiếm.'})},k=async()=>{var v;m&&(m.innerHTML=_(5));try{const u=new URLSearchParams,c=((v=s==null?void 0:s.value)==null?void 0:v.trim())||"",f=(l==null?void 0:l.value)||"";c&&u.set("keyword",c),f&&u.set("type",f);const d=u.toString()?`?${u.toString()}`:"",p=await I.get(`/admin/categories${d}`);r=Array.isArray(p==null?void 0:p.data)?p.data:[],E()}catch(u){m&&(m.innerHTML=ie({title:"Không thể tải danh sách danh mục",message:(u==null?void 0:u.message)||"Vui lòng thử lại sau.",retryAttr:'data-cat-action="retry"'}))}};let $=null;const b=()=>{clearTimeout($),$=setTimeout(k,250)};s==null||s.addEventListener("input",b),l==null||l.addEventListener("change",k);const T=Z(n,"click","[data-cat-action]",async(v,u)=>{const c=u.getAttribute("data-cat-action");if(c==="retry"){k();return}if(c==="create"){Jt({onSaved:k});return}const f=u.getAttribute("data-id"),d=r.find(p=>String(p.id)===String(f));if(d){if(c==="edit"){Jt({category:d,onSaved:k});return}if(c==="delete"){if(!await fe({title:`Xóa danh mục "${d.name}"`,message:"Bạn có chắc muốn xóa danh mục này khỏi hệ thống?"}))return;try{await I.delete(`/admin/categories/${d.id}`),P.success("Đã xóa danh mục."),k()}catch(h){P.error((h==null?void 0:h.message)||"Không thể xóa danh mục.")}}}});return k(),()=>{clearTimeout($),s==null||s.removeEventListener("input",b),l==null||l.removeEventListener("change",k),T(),o()}}const tt=["#1d4ed8","#059669","#d97706","#dc2626","#64748b","#334155"];function Kt(e=[],a=[],{ariaLabel:n="Biểu đồ theo tháng"}={}){const o=Array.isArray(e)?e:[],s=Array.isArray(a)?a.filter(S=>S&&Array.isArray(S.values)):[];if(o.length===0||s.length===0)return`<p class="text-sm text-muted">${t(i("common.noData"))}</p>`;const l=760,m=270,r=42,E=16,k=20,$=36,b=l-r-E,T=m-k-$,v=s.flatMap(S=>S.values.map(y=>Number(y)||0)),u=Math.max(4,...v),c=Math.ceil(u/4)*4,f=b/o.length,d=Math.max(5,Math.min(15,f*.72/s.length)),p=[0,.25,.5,.75,1].map(S=>{const y=k+T*(1-S),x=Math.round(c*S);return`
        <line x1="${r}" y1="${y.toFixed(1)}" x2="${l-E}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
        <text x="${r-8}" y="${(y+4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${x}</text>
      `}).join(""),h=o.map((S,y)=>{const x=r+f*y+(f-d*s.length)/2,L=String(S||"").replace(/^(\d{2})\/\d{2}(\d{2})$/,"$1/$2")||String(S||""),H=r+f*y+f/2;return`
        <g>
          ${s.map((D,q)=>{const K=Number(D.values[y])||0,R=K/c*T,N=k+T-R,G=x+q*d;return`
            <rect
              x="${G.toFixed(1)}"
              y="${N.toFixed(1)}"
              width="${Math.max(2,d-1.5).toFixed(1)}"
              height="${Math.max(0,R).toFixed(1)}"
              rx="2.5"
              fill="${t(D.color)}"
            >
              <title>${t(D.label)} (${t(S)}): ${K}</title>
            </rect>
            ${K>0?`<text x="${(G+Math.max(2,d-1.5)/2).toFixed(1)}" y="${(N-4).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#334155">${K}</text>`:""}
          `}).join("")}
          <text x="${H.toFixed(1)}" y="${m-12}" text-anchor="middle" font-size="10.5" fill="#64748b">${t(L)}</text>
        </g>
      `}).join("");return`
    <div class="chart-wrap">
      <div class="sv-lg">${s.map(S=>{const y=S.values.reduce((x,L)=>x+(Number(L)||0),0);return`
        <span class="sv-lg-item">
          <i class="sv-dot" style="background:${t(S.color)}"></i>
          <span>${t(S.label)}:</span>
          <b>${t(y)}</b>
        </span>
      `}).join("")}</div>
      <svg class="chart-svg" viewBox="0 0 ${l} ${m}" role="img" aria-label="${t(n)}">
        ${p}
        ${h}
      </svg>
    </div>
  `}function Gt(e=[],{centerLabel:a="Tổng"}={}){const n=Array.isArray(e)?e:[],o=n.reduce(($,b)=>$+(Number(b.count)||0),0),s=58,l=20,m=2*Math.PI*s;let r=0;const E=o===0?`<circle cx="80" cy="80" r="${s}" fill="none" stroke="#e2e8f0" stroke-width="${l}" />`:n.map(($,b)=>{const T=Number($.count)||0;if(T<=0)return"";const v=T/o,u=v*m,c=-r*m;r+=v;const f=tt[b%tt.length];return`
              <circle
                cx="80"
                cy="80"
                r="${s}"
                fill="none"
                stroke="${f}"
                stroke-width="${l}"
                stroke-dasharray="${u.toFixed(2)} ${m.toFixed(2)}"
                stroke-dashoffset="${c.toFixed(2)}"
                transform="rotate(-90 80 80)"
              >
                <title>${t($.label)}: ${T} (${Math.round(v*100)}%)</title>
              </circle>
            `}).join(""),k=n.map(($,b)=>{const T=Number($.count)||0,v=o>0?Math.round(T/o*100):0;return`
        <div class="donut-legend-row">
          <span class="donut-legend-left">
            <span class="chart-dot" style="background: ${tt[b%tt.length]}"></span>
            <span>${t($.label)}</span>
          </span>
          <span class="donut-legend-val"><strong>${t(T)}</strong> <span class="text-muted">(${v}%)</span></span>
        </div>
      `}).join("");return`
    <div class="donut-layout">
      <svg class="donut-svg" viewBox="0 0 160 160" role="img" aria-label="${t(a)}">
        ${E}
        <text x="80" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">${o}</text>
        <text x="80" y="96" text-anchor="middle" font-size="11" fill="#64748b">${t(a)}</text>
      </svg>
      <div class="donut-legend">
        ${k}
      </div>
    </div>
  `}const ut=["users","jobs","applications","conversion"];function Wt(e){const a={users:{key:"users",label:i("adminStats.kpiUsers"),catLabel:i("adminStats.catUsers"),iconName:"users",iconCls:"sv-ic-u"},jobs:{key:"jobs",label:i("adminStats.kpiJobs"),catLabel:i("adminStats.catJobs"),iconName:"briefcase",iconCls:"sv-ic-j"},applications:{key:"applications",label:i("adminStats.kpiApps"),catLabel:i("adminStats.catApplications"),iconName:"send",iconCls:"sv-ic-a"},conversion:{key:"conversion",label:i("adminStats.kpiRates"),catLabel:i("adminStats.catConversion"),iconName:"barChart",iconCls:"sv-ic-i"}};return a[e]||a.users}function as({appRoot:e,query:a,navigate:n}){const o=(a==null?void 0:a.get("tab"))||"";let s=ut.includes(o)?o:"",l=s||"all",m=null;const{mainEl:r,cleanup:E}=xe(e,{workspaceType:M.ADMIN,pageTitle:i("adminStats.pageTitle"),activePath:"/admin/stats",onNavigate:C=>n(C),onOpenChangePassword:()=>ne(),onLogout:()=>re(n),content:`
      <div id="stats-page-header"></div>

      <div class="card mb-5 no-print">
        <div class="card-body">
          <form id="stats-filter-form" class="stats-filter-grid" novalidate>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-period">${t(i("adminStats.periodLabel"))}</label>
              <select id="stats-period" name="period" class="form-select">
                <option value="THIS_MONTH">${t(i("adminStats.periodThisMonth"))}</option>
                <option value="THIS_QUARTER">${t(i("adminStats.periodThisQuarter"))}</option>
                <option value="THIS_YEAR">${t(i("adminStats.periodThisYear"))}</option>
                <option value="LAST_YEAR">${t(i("adminStats.periodLastYear"))}</option>
                <option value="7D">${t(i("adminStats.period7D"))}</option>
                <option value="30D">${t(i("adminStats.period30D"))}</option>
                <option value="90D">${t(i("adminStats.period90D"))}</option>
                <option value="12M" selected>${t(i("adminStats.period12M"))}</option>
                <option value="ALL">${t(i("adminStats.periodAll"))}</option>
              </select>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-from">${t(i("adminStats.fromDateLabel"))}</label>
              <input type="date" id="stats-from" name="fromDate" class="form-control" />
              <div class="form-error hidden" data-error-for="fromDate"></div>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-to">${t(i("adminStats.toDateLabel"))}</label>
              <input type="date" id="stats-to" name="toDate" class="form-control" />
              <div class="form-error hidden" data-error-for="toDate"></div>
            </div>
            <div class="form-group ${s?"":"hidden"}" id="stats-category-wrap" style="margin: 0;">
              <label class="form-label" for="stats-category">${t(i("adminStats.dataCategoryLabel"))}</label>
              <select id="stats-category" name="category" class="form-select">
                <option value="all">${t(i("adminStats.catAll"))}</option>
                <option value="users">${t(i("adminStats.catUsers"))}</option>
                <option value="jobs">${t(i("adminStats.catJobs"))}</option>
                <option value="applications">${t(i("adminStats.catApplications"))}</option>
                <option value="conversion">${t(i("adminStats.catConversion"))}</option>
              </select>
            </div>
            <div class="flex items-end gap-2 flex-wrap">
              <button type="submit" class="btn btn-primary btn-sm">
                ${g("filter","icon-sm")}
                <span>${t(i("common.apply"))}</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-stats-action="reset">
                ${t(i("common.reset"))}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div id="admin-stats-body">
        ${_(6)}
      </div>
    `}),k=j("#stats-page-header",r),$=j("#stats-filter-form",r),b=j("#stats-period",r),T=j("#stats-from",r),v=j("#stats-to",r),u=j("#stats-category-wrap",r),c=j("#stats-category",r),f=j("#admin-stats-body",r),d=()=>{if(k)if(s){const C=Wt(s);k.innerHTML=`
        <section class="page-header">
          <div>
            <h1>${t(i("adminStats.detailHeading"))}</h1>
            <p class="page-header-subtitle">
              ${t(i("adminStats.detailSub",{metric:C.label}))}
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap no-print">
            <button type="button" class="sv-back" data-stats-action="back-overview">
              ${g("arrowLeft","icon-sm")}
              <span>${t(i("adminStats.backToOverview"))}</span>
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
              ${g("printer","icon-sm")}
              <span>${t(i("adminStats.printPdf"))}</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
              ${g("download","icon-sm")}
              <span>${t(i("adminStats.exportCsv"))}</span>
            </button>
          </div>
        </section>

        <div class="sv-tab-pills no-print">
          ${ut.map(O=>{const z=Wt(O);return`
              <button
                type="button"
                class="sv-tab-pill ${O===s?"is-active":""}"
                data-stats-tab="${t(O)}"
              >
                ${g(z.iconName,"icon-sm")}
                <span>${t(z.label)}</span>
              </button>
            `}).join("")}
        </div>
      `}else k.innerHTML=`
        <section class="page-header">
          <div>
            <h1>${t(i("adminStats.heading"))}</h1>
            <p class="page-header-subtitle">
              ${t(i("adminStats.subtitle"))}
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap no-print">
            <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
              ${g("printer","icon-sm")}
              <span>${t(i("adminStats.printPdf"))}</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
              ${g("download","icon-sm")}
              <span>${t(i("adminStats.exportCsv"))}</span>
            </button>
          </div>
        </section>
      `},p=()=>{u&&u.classList.toggle("hidden",!s),c&&(c.value=s?l:"all")},h=()=>{var F,U;const C=new URLSearchParams,O=((F=T==null?void 0:T.value)==null?void 0:F.trim())||"",z=((U=v==null?void 0:v.value)==null?void 0:U.trim())||"";return O||z?(O&&C.set("fromDate",O),z&&C.set("toDate",z)):b!=null&&b.value&&C.set("period",b.value),C},w=C=>{const O=Array.isArray(C.detailedMonthlySeries)?C.detailedMonthlySeries:[],z=O.length>0?O.map(A=>A.month):(C.monthlySeries||[]).map(A=>A.month),F=O.length>0?[{label:i("adminStats.seriesJobsPosted"),color:"#059669",values:O.map(A=>A.totalJobs)},{label:i("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:O.map(A=>A.totalApplications)},{label:i("adminStats.seriesAppsInterview"),color:"#7c3aed",values:O.map(A=>A.interviewApplications)}]:[{label:i("adminStats.seriesJobsPosted"),color:"#059669",values:(C.monthlySeries||[]).map(A=>A.jobs)},{label:i("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:(C.monthlySeries||[]).map(A=>A.applications)}],U=Math.min(100,Math.max(0,Number(C.activeJobRatePercent)||0)),X=Math.min(100,Math.max(0,Number(C.interviewRatePercent)||0)),J=Number(C.avgApplicationsPerJob)||0,ee=Math.min(100,Math.round(J*20)),ce=[{tab:"users",label:i("adminStats.kpiUsers"),value:C.totalUsers,sub:i("adminStats.kpiUsersSub",{seekers:C.totalSeekers,employers:C.totalEmployers,verified:C.verifiedEmployers}),iconName:"users",iconCls:"sv-ic-u"},{tab:"jobs",label:i("adminStats.kpiJobs"),value:C.totalJobs,sub:i("adminStats.kpiJobsSub",{approved:C.approvedJobs,pending:C.pendingJobs}),iconName:"briefcase",iconCls:"sv-ic-j"},{tab:"applications",label:i("adminStats.kpiApps"),value:C.totalApplications,sub:i("adminStats.kpiAppsSub",{accepted:C.acceptedApplications,interview:C.interviewApplications}),iconName:"send",iconCls:"sv-ic-a"},{tab:"conversion",label:i("adminStats.kpiRates"),value:`${C.acceptRatePercent}% / ${C.interviewRatePercent}%`,sub:i("adminStats.kpiRatesSub",{from:C.fromDate,to:C.toDate}),iconName:"barChart",iconCls:"sv-ic-i"}];return`
      <section class="sv-ov-sec">
        <div class="sv-sec-head">
          <div>
            <h2 class="sv-sec-title">${t(i("adminStats.overviewTitle"))}</h2>
            <p class="sv-sec-sub">${t(i("adminStats.overviewSub",{from:C.fromDate,to:C.toDate}))}</p>
          </div>
        </div>

        <div class="sv-kpi-strip">
          <div class="sv-kpi">
            <span class="sv-kpi-l">${t(i("adminStats.activeJobRateLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${t(U)}%</b>
              <span class="text-xs text-muted">${t(i("adminStats.activeJobRateSub",{active:C.activeOpenJobs??C.approvedJobs,total:C.totalJobs}))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${U}%;background:#059669"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${t(i("adminStats.interviewRateLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${t(X)}%</b>
              <span class="text-xs text-muted">${t(i("adminStats.interviewRateSub",{interview:C.interviewApplications,total:C.totalApplications}))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${X}%;background:#7c3aed"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${t(i("adminStats.avgAppsLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${t(J)}</b>
              <span class="text-xs text-muted">${t(i("adminStats.avgAppsSub"))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${ee}%;background:#1d4ed8"></i></div>
          </div>
        </div>

        <div class="sv-res">
          <div class="sv-panel">
            <h3 class="sv-panel-title">${t(i("adminStats.monthlyActivityTitle"))}</h3>
            ${Kt(z,F,{ariaLabel:i("adminStats.monthlyActivityTitle")})}
          </div>

          <div class="sv-panel">
            <h3 class="sv-panel-title">${t(i("adminStats.appBreakdownTitle"))}</h3>
            ${Gt(C.applicationStatusBreakdown,{centerLabel:i("adminStats.appBreakdownCenter")})}
          </div>
        </div>
      </section>

      <section class="sv-detail-sec">
        <div class="sv-sec-head">
          <div>
            <h2 class="sv-sec-title">${t(i("adminStats.detailSectionTitle"))}</h2>
            <p class="sv-sec-sub">${t(i("adminStats.detailSectionSub"))}</p>
          </div>
        </div>

        <div class="sv-grid-4">
          ${ce.map(A=>`
            <div
              class="sv-card"
              role="button"
              tabindex="0"
              data-open-stat-tab="${t(A.tab)}"
            >
              <div class="sv-card-top">
                <span class="sv-ic ${t(A.iconCls)}">${g(A.iconName,"icon-sm")}</span>
                <span class="sv-more">${t(i("adminStats.viewDetailHint"))}</span>
              </div>
              <div class="sv-l">${t(A.label)}</div>
              <div class="sv-n">${t(A.value)}</div>
              <div class="sv-sub">${t(A.sub)}</div>
            </div>
          `).join("")}
        </div>
      </section>
    `},S=C=>{const O=Array.isArray(C.detailedMonthlySeries)?C.detailedMonthlySeries:[],z=O.length>0?O.map(A=>A.month):(C.monthlySeries||[]).map(A=>A.month),F=l==="all"?s:l;let U="",X=[],J="",ee=[],ce="";return F==="jobs"?(U=i("adminStats.tabJobsBarTitle"),X=[{label:i("adminStats.seriesJobsPosted"),color:"#1d4ed8",values:O.map(A=>A.totalJobs)},{label:i("adminStats.seriesJobsApproved"),color:"#059669",values:O.map(A=>A.approvedJobs)}],J=i("adminStats.tabJobsPieTitle"),ee=C.jobStatusBreakdown||[],ce=i("adminStats.jobBreakdownCenter")):F==="applications"?(U=i("adminStats.tabAppsBarTitle"),X=[{label:i("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:O.map(A=>A.totalApplications)},{label:i("adminStats.seriesAppsAccepted"),color:"#059669",values:O.map(A=>A.acceptedApplications)},{label:i("adminStats.seriesAppsInterview"),color:"#7c3aed",values:O.map(A=>A.interviewApplications)}],J=i("adminStats.tabAppsPieTitle"),ee=C.applicationStatusBreakdown||[],ce=i("adminStats.appBreakdownCenter")):F==="conversion"?(U=i("adminStats.tabConvBarTitle"),X=[{label:i("adminStats.seriesAppsSubmitted"),color:"#64748b",values:O.map(A=>A.totalApplications)},{label:i("adminStats.seriesAppsAccepted"),color:"#059669",values:O.map(A=>A.acceptedApplications)},{label:i("adminStats.seriesAppsInterview"),color:"#7c3aed",values:O.map(A=>A.interviewApplications)}],J=i("adminStats.tabConvPieTitle"),ee=C.applicationStatusBreakdown||[],ce=`${C.acceptRatePercent}%`):(U=i("adminStats.tabUsersBarTitle"),X=[{label:i("adminStats.seriesSeekers"),color:"#1d4ed8",values:O.map(A=>A.seekers)},{label:i("adminStats.seriesEmployers"),color:"#0f766e",values:O.map(A=>A.employers)}],J=i("adminStats.tabUsersPieTitle"),ee=C.userRoleBreakdown||[],ce=i("adminStats.tabUsersPieCenter")),`
      <div class="sv-res">
        <div class="sv-panel">
          <h3 class="sv-panel-title">${t(U)} (${t(C.fromDate)} → ${t(C.toDate)})</h3>
          ${Kt(z,X,{ariaLabel:U})}
        </div>

        <div class="sv-panel">
          <h3 class="sv-panel-title">${t(J)}</h3>
          ${Gt(ee,{centerLabel:ce})}
        </div>
      </div>
    `},y=C=>{!f||!C||(m=C,f.innerHTML=s?S(C):w(C))},x=C=>{s=ut.includes(C)?C:"",l=s||"all",d(),p();const O=s?`/admin/stats?tab=${encodeURIComponent(s)}`:"/admin/stats";window.location.hash!==`#${O}`&&n(O),m?y(m):L()},L=async()=>{var z,F;ue($);const C=((z=T==null?void 0:T.value)==null?void 0:z.trim())||"",O=((F=v==null?void 0:v.value)==null?void 0:F.trim())||"";if(C&&O&&C>O){ae($,{fromDate:i("adminStats.invalidFromDate"),toDate:i("adminStats.invalidToDate")});return}f&&(f.innerHTML=_(6));try{const U=h().toString(),X=await I.get(`/admin/stats${U?`?${U}`:""}`);y(X==null?void 0:X.data)}catch(U){U instanceof be&&U.errors&&Object.keys(U.errors).length>0&&ae($,U.errors),f&&(f.innerHTML=ie({title:i("adminStats.loadErrorTitle"),message:(U==null?void 0:U.message)||i("common.loadErrorMsg"),retryAttr:'data-stats-action="retry"'}))}},H=async C=>{Q(C,!0,i("common.exporting"));try{const O=h().toString(),z=oe().accessToken,F={"Accept-Language":Le()};z&&(F.Authorization=`Bearer ${z}`);const U=await fetch(`/api/v1/admin/stats/export${O?`?${O}`:""}`,{method:"GET",credentials:"include",headers:F});if(!U.ok)throw new Error(i("adminStats.exportError"));const X=await U.blob(),J=URL.createObjectURL(X),ee=document.createElement("a");ee.href=J,ee.download=`jobweb-stats-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(ee),ee.click(),ee.remove(),URL.revokeObjectURL(J),P.success(i("adminStats.exportSuccess"))}catch(O){P.error((O==null?void 0:O.message)||i("adminStats.exportError"))}finally{Q(C,!1)}},V=C=>{C.preventDefault(),c&&(l=c.value||"all"),L()},D=()=>{T&&(T.value=""),v&&(v.value=""),L()},q=()=>{l=(c==null?void 0:c.value)||"all",m&&s&&y(m)},K=C=>{if(C.key!=="Enter"&&C.key!==" ")return;const O=C.target instanceof Element?C.target.closest("[data-open-stat-tab]"):null;O&&(C.preventDefault(),x(O.getAttribute("data-open-stat-tab")||""))};d(),p(),$==null||$.addEventListener("submit",V),b==null||b.addEventListener("change",D),c==null||c.addEventListener("change",q),r.addEventListener("keydown",K);const R=Z(r,"click","[data-stats-action]",(C,O)=>{const z=O.getAttribute("data-stats-action");z==="retry"?L():z==="reset"?(b&&(b.value="12M"),T&&(T.value=""),v&&(v.value=""),l=s||"all",c&&(c.value=l),L()):z==="print"?window.print():z==="export-csv"?H(O instanceof HTMLButtonElement?O:null):z==="back-overview"&&x("")}),N=Z(r,"click","[data-open-stat-tab]",(C,O)=>{x(O.getAttribute("data-open-stat-tab")||"")}),G=Z(r,"click","[data-stats-tab]",(C,O)=>{x(O.getAttribute("data-stats-tab")||"")});return L(),()=>{$==null||$.removeEventListener("submit",V),b==null||b.removeEventListener("change",D),c==null||c.removeEventListener("change",q),r.removeEventListener("keydown",K),R(),N(),G(),E()}}function ns({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=xe(e,{workspaceType:M.ADMIN,pageTitle:"Nhật ký Audit Log",activePath:"/admin/logs",onNavigate:v=>a(v),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>Nhật ký Audit Log</h1>
          <p class="page-header-subtitle">
            Tra cứu lịch sử toàn bộ thao tác quản trị (người thực hiện, hành động, đối tượng, lý do và địa chỉ IP).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-logs-action="refresh">
          ${g("refreshCw","icon-sm")}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-logs-search"
                class="form-control"
                placeholder="Tìm theo hành động, lý do, username, IP..."
              />
            </div>
            <select id="admin-logs-target" class="form-select ats-filter-select">
              <option value="">Tất cả đối tượng</option>
              <option value="USER">USER (Người dùng)</option>
              <option value="EMPLOYER">EMPLOYER (Doanh nghiệp)</option>
              <option value="JOB">JOB (Tin tuyển dụng)</option>
              <option value="CATEGORY">CATEGORY (Danh mục)</option>
              <option value="CV">CV (Hồ sơ CV)</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-logs-table">
        ${_(6)}
      </div>
    `}),s=j("#admin-logs-search",n),l=j("#admin-logs-target",n),m=j("#admin-logs-table",n);let r=0;const E=15,k=async(v=0)=>{var u;r=Math.max(0,v),m&&(m.innerHTML=_(6));try{const c=new URLSearchParams({page:String(r),size:String(E)}),f=((u=s==null?void 0:s.value)==null?void 0:u.trim())||"",d=(l==null?void 0:l.value)||"";f&&c.set("keyword",f),d&&c.set("targetType",d);const p=await I.get(`/admin/logs?${c.toString()}`),h=Array.isArray(p==null?void 0:p.data)?p.data:[],w=(p==null?void 0:p.meta)||null;if(!m)return;De(m,{columns:[{key:"createdAt",label:"Thời gian",render:S=>`<span class="text-xs text-muted">${t(Te(S.createdAt))}</span>`},{key:"actor",label:"Người thực hiện",render:S=>`
              <div>
                <div class="font-semibold text-sm">@${t(S.actorUsername||"system")}</div>
                <div class="text-xs text-muted">${t(S.ipAddress||"—")}</div>
              </div>
            `},{key:"action",label:"Hành động",render:S=>`<span class="badge badge-blue">${t(S.action)}</span>`},{key:"target",label:"Đối tượng",render:S=>`
              <span class="badge badge-slate">${t(S.targetType)}${S.targetId?` #${t(S.targetId)}`:""}</span>
            `},{key:"reason",label:"Lý do / Chi tiết",render:S=>`<span class="text-sm">${t(S.reason||"—")}</span>`}],rows:h,pagination:w?{page:w.page,size:w.size,totalElements:w.totalElements,totalPages:w.totalPages,onPageChange:S=>k(S)}:null,emptyTitle:"Chưa có nhật ký Audit Log nào",emptyDescription:"Mọi thao tác quản trị (khóa tài khoản, kiểm duyệt tin, xác minh NTD, quản lý danh mục, thùng rác) sẽ tự động ghi nhận tại đây."})}catch(c){m&&(m.innerHTML=ie({title:"Không thể tải nhật ký Audit Log",message:(c==null?void 0:c.message)||"Vui lòng thử lại sau.",retryAttr:'data-logs-action="refresh"'}))}};let $=null;const b=()=>{clearTimeout($),$=setTimeout(()=>k(0),250)};s==null||s.addEventListener("input",b),l==null||l.addEventListener("change",()=>k(0));const T=Z(n,"click",'[data-logs-action="refresh"]',()=>{k(r)});return k(0),()=>{clearTimeout($),s==null||s.removeEventListener("input",b),T(),o()}}const ss={CV:{label:"Hồ sơ CV",cls:"badge-blue"},JOB:{label:"Tin tuyển dụng",cls:"badge-amber"},USER:{label:"Tài khoản",cls:"badge-slate"}};function is(e){const a=ss[e]||{label:e,cls:"badge-slate"};return`<span class="badge ${t(a.cls)}">${t(a.label)}</span>`}function os({appRoot:e,navigate:a}){const{role:n}=oe(),o=n===M.SEEKER,s=n===M.ADMIN,l=`
    <section class="page-header">
      <div>
        <h1>Thùng rác (Lưu giữ 30 ngày)</h1>
        <p class="page-header-subtitle">
          Các dữ liệu đã xóa mềm được lưu trữ an toàn trong 30 ngày trước khi hệ thống tự động dọn dẹp vào 02:00 hàng ngày.
        </p>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-trash-action="refresh">
        ${g("refreshCw","icon-sm")}
        <span>Làm mới</span>
      </button>
    </section>

    ${s?`
      <div class="status-pill-bar mb-4" id="trash-type-pills">
        <button type="button" class="status-pill is-active" data-trash-type="">Tất cả</button>
        <button type="button" class="status-pill" data-trash-type="USER">Tài khoản</button>
        <button type="button" class="status-pill" data-trash-type="JOB">Tin tuyển dụng</button>
        <button type="button" class="status-pill" data-trash-type="CV">Hồ sơ CV</button>
      </div>
    `:""}

    <div id="trash-table-wrap">
      ${_(5)}
    </div>
  `,m=d=>Oe(d,a),r=o?Be(e,{activePath:"/trash",onNavigate:d=>a(d),onOpenLogin:()=>$e({onSuccess:m}),onOpenRegister:()=>He({onSuccess:m}),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:l}):xe(e,{workspaceType:s?M.ADMIN:M.EMPLOYER,pageTitle:"Thùng rác (30 ngày)",activePath:"/trash",onNavigate:d=>a(d),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:l}),{mainEl:E,cleanup:k}=r,$=j("#trash-table-wrap",E),b=j("#trash-type-pills",E);let T=[],v="";const u=()=>{$&&De($,{columns:[{key:"type",label:"Loại",render:d=>is(d.type)},{key:"title",label:"Đối tượng đã xóa",render:d=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${t(d.title)}</div>
              <div class="text-xs text-muted">${t(d.subtitle||"")} ${s&&d.ownerLabel?`· ${t(d.ownerLabel)}`:""}</div>
            </div>
          `},{key:"deletedAt",label:"Thời điểm xóa",render:d=>`<span class="text-xs text-muted">${t(Te(d.deletedAt))}</span>`},{key:"daysRemaining",label:"Thời hạn lưu giữ",render:d=>`<span class="badge ${d.daysRemaining<=5?"badge-red":"badge-slate"}">Còn ${t(d.daysRemaining)} ngày</span>`},{key:"actions",label:"Thao tác",align:"right",render:d=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-trash-action="restore"
                data-type="${t(d.type)}"
                data-id="${t(d.id)}"
              >
                ${g("rotateCcw","icon-sm")}
                <span>Khôi phục</span>
              </button>
              <button
                type="button"
                class="btn btn-danger btn-sm"
                data-trash-action="purge"
                data-type="${t(d.type)}"
                data-id="${t(d.id)}"
              >
                ${g("trash","icon-sm")}
                <span>Xóa vĩnh viễn</span>
              </button>
            </div>
          `}],rows:T,emptyTitle:"Thùng rác đang trống",emptyDescription:"Không có bản ghi nào đã xóa mềm trong phạm vi quyền của bạn."})},c=async()=>{$&&($.innerHTML=_(5));try{const d=v?`?type=${encodeURIComponent(v)}`:"",p=await I.get(`/trash${d}`);T=Array.isArray(p==null?void 0:p.data)?p.data:[],u()}catch(d){$&&($.innerHTML=ie({title:"Không thể tải dữ liệu Thùng rác",message:(d==null?void 0:d.message)||"Vui lòng thử lại sau.",retryAttr:'data-trash-action="refresh"'}))}},f=Z(E,"click","[data-trash-type], [data-trash-action]",async(d,p)=>{const h=p.getAttribute("data-trash-type");if(h!==null){v=h,b==null||b.querySelectorAll("[data-trash-type]").forEach(L=>{L.classList.toggle("is-active",L.getAttribute("data-trash-type")===v)}),c();return}const w=p.getAttribute("data-trash-action");if(w==="refresh"){c();return}const S=p.getAttribute("data-type"),y=p.getAttribute("data-id");if(!S||!y)return;const x=T.find(L=>L.type===S&&String(L.id)===String(y));if(w==="restore"){if(!await fe({title:`Khôi phục ${(x==null?void 0:x.title)||""}`,message:"Hệ thống sẽ kiểm tra ràng buộc khóa ngoại & tính duy nhất trước khi khôi phục bản ghi này."}))return;try{await I.post(`/trash/${S}/${y}/restore`),P.success("Đã khôi phục dữ liệu thành công."),c()}catch(H){P.error((H==null?void 0:H.message)||"Không thể khôi phục dữ liệu.")}return}if(w==="purge"){if(!await fe({title:`Xóa vĩnh viễn "${(x==null?void 0:x.title)||""}"`,message:"Hành động này không thể hoàn tác và sẽ xóa cả tệp đính kèm vật lý (nếu có). Bạn chắc chắn muốn tiếp tục?"}))return;try{await I.delete(`/trash/${S}/${y}`),P.success("Đã xóa vĩnh viễn bản ghi."),c()}catch(H){P.error((H==null?void 0:H.message)||"Không thể xóa vĩnh viễn bản ghi.")}}});return c(),()=>{f(),k()}}function at(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function ze({id:e,name:a,label:n,placeholder:o="",value:s=""}={}){const l=!!String(s||"").trim();return`
    <div class="filter-field">
      <label for="${t(e)}">${t(n)}</label>
      <div class="combo-wrap" data-combo="${t(a)}">
        <input
          type="text"
          id="${t(e)}"
          name="${t(a)}"
          class="form-control combo-input"
          value="${t(s)}"
          placeholder="${t(o)}"
          autocomplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="false"
          aria-controls="${t(e)}-listbox"
        />
        <button
          type="button"
          class="combo-clear"
          data-combo-clear
          aria-label="${t(i("common.clearFilter"))}"
          title="${t(i("common.clearFilter"))}"
          ${l?"":"hidden"}
        >
          ${g("x","icon-sm")}
        </button>
        <button
          type="button"
          class="combo-chev-btn"
          data-combo-toggle
          tabindex="-1"
          aria-label="${t(i("common.openOptions"))}"
        >
          ${g("chevronDown","icon-sm")}
        </button>
        <div class="combo-dropdown" id="${t(e)}-listbox" role="listbox" hidden></div>
      </div>
    </div>
  `}function rs(e,{onSelect:a,onInputChange:n}={}){const o=new Map;let s=-1;const l=d=>(e==null?void 0:e.querySelector(`[data-combo="${CSS.escape(String(d))}"]`))||null,m=d=>{if(!d)return;d.classList.remove("is-open");const p=d.querySelector(".combo-input"),h=d.querySelector(".combo-dropdown");p&&p.setAttribute("aria-expanded","false"),h&&(h.hidden=!0),s=-1},r=(d=null)=>{e==null||e.querySelectorAll(".combo-wrap.is-open").forEach(p=>{p!==d&&m(p)})},E=(d,p="")=>{if(!d)return;const h=d.getAttribute("data-combo")||"",w=d.querySelector(".combo-dropdown"),S=d.querySelector(".combo-input");if(!w||!(S instanceof HTMLInputElement))return;const y=o.get(h)||[],x=at(p),L=at(S.value),H=x?y.filter(V=>at(`${V.label||""} ${V.value||""} ${V.searchText||""}`).includes(x)):y;s=-1,H.length===0?w.innerHTML=`<div class="combo-empty">${t(i("common.noMatchingOptions"))}</div>`:w.innerHTML=H.map(V=>{const D=!!L&&at(V.label)===L;return`
            <button
              type="button"
              class="combo-opt ${D?"is-selected":""}"
              role="option"
              aria-selected="${D?"true":"false"}"
              data-combo-opt
              data-value="${t(V.value)}"
              data-label="${t(V.label)}"
            >
              ${t(V.label)}
            </button>
          `}).join(""),w.hidden=!1,d.classList.add("is-open"),S.setAttribute("aria-expanded","true")},k=(d,p)=>{var w;const h=Array.from((d==null?void 0:d.querySelectorAll("[data-combo-opt]"))||[]);if(h.length===0){s=-1;return}s=(p%h.length+h.length)%h.length,h.forEach((S,y)=>{S.classList.toggle("is-highlighted",y===s)}),(w=h[s])==null||w.scrollIntoView({block:"nearest"})},$=(d,p)=>{if(!d||!p)return;const h=d.getAttribute("data-combo")||"",w=p.getAttribute("data-value")??"",S=p.getAttribute("data-label")??w,y=d.querySelector(".combo-input"),x=d.querySelector("[data-combo-clear]");y instanceof HTMLInputElement&&(y.value=S),x instanceof HTMLElement&&(x.hidden=!S.trim()),m(d),typeof a=="function"&&a(h,{value:w,label:S})},b=d=>{const p=d.target instanceof Element?d.target:null,h=p==null?void 0:p.closest(".combo-input");if(!h||!e.contains(h))return;const w=h.closest(".combo-wrap");r(w),E(w,"")},T=d=>{const p=d.target;if(!(p instanceof HTMLInputElement)||!p.classList.contains("combo-input"))return;const h=p.closest(".combo-wrap");if(!h)return;const w=h.getAttribute("data-combo")||"",S=h.querySelector("[data-combo-clear]");S instanceof HTMLElement&&(S.hidden=!p.value.trim()),r(h),E(h,p.value),typeof n=="function"&&n(w,p.value)},v=d=>{const p=d.target instanceof Element?d.target:null,h=p==null?void 0:p.closest("[data-combo-opt]");h&&e.contains(h)&&(d.preventDefault(),$(h.closest(".combo-wrap"),h))},u=d=>{const p=d.target instanceof Element?d.target:null;if(!p||!e.contains(p))return;const h=p.closest("[data-combo-clear]");if(h){const y=h.closest(".combo-wrap"),x=(y==null?void 0:y.getAttribute("data-combo"))||"",L=y==null?void 0:y.querySelector(".combo-input");L instanceof HTMLInputElement&&(L.value="",L.focus()),h instanceof HTMLElement&&(h.hidden=!0),m(y),typeof a=="function"&&a(x,null);return}const w=p.closest("[data-combo-toggle]");if(w){const y=w.closest(".combo-wrap"),x=y==null?void 0:y.classList.contains("is-open");if(r(),y&&!x){const L=y.querySelector(".combo-input");L instanceof HTMLElement&&L.focus(),E(y,"")}return}const S=p.closest(".combo-input");if(S){const y=S.closest(".combo-wrap");y&&!y.classList.contains("is-open")&&(r(y),E(y,""))}},c=d=>{const p=d.target;if(!(p instanceof HTMLInputElement)||!p.classList.contains("combo-input"))return;const h=p.closest(".combo-wrap");if(h){if(d.key==="Escape"){m(h);return}if(d.key==="ArrowDown"){d.preventDefault(),h.classList.contains("is-open")||E(h,p.value),k(h,s+1);return}if(d.key==="ArrowUp"){d.preventDefault(),h.classList.contains("is-open")||E(h,p.value),k(h,s<=0?-1:s-1);return}if(d.key==="Enter"&&h.classList.contains("is-open")){const w=h.querySelectorAll("[data-combo-opt]");s>=0&&w[s]?(d.preventDefault(),$(h,w[s])):m(h)}}},f=d=>{const p=d.target instanceof Element?d.target:null;(!p||!p.closest(".combo-wrap"))&&r()};return e==null||e.addEventListener("focusin",b),e==null||e.addEventListener("input",T),e==null||e.addEventListener("mousedown",v),e==null||e.addEventListener("click",u),e==null||e.addEventListener("keydown",c),document.addEventListener("click",f),{setOptions:(d,p)=>{o.set(d,Array.isArray(p)?p:[])},syncValue:(d,p)=>{const h=l(d);if(!h)return;const w=h.querySelector(".combo-input"),S=h.querySelector("[data-combo-clear]");w instanceof HTMLInputElement&&(w.value=p||""),S instanceof HTMLElement&&(S.hidden=!String(p||"").trim())},cleanup:()=>{e==null||e.removeEventListener("focusin",b),e==null||e.removeEventListener("input",T),e==null||e.removeEventListener("mousedown",v),e==null||e.removeEventListener("click",u),e==null||e.removeEventListener("keydown",c),document.removeEventListener("click",f)}}}const zt=12;function _t(){return{keyword:"",location:"",industryId:"",industry:"",workType:"",experienceReq:"",salaryRange:"",salaryText:"",sort:"newest",page:0}}function mt(e){let a=0;return e.keyword.trim()&&(a+=1),e.location.trim()&&(a+=1),(e.industryId||e.industry.trim())&&(a+=1),e.workType.trim()&&(a+=1),e.experienceReq.trim()&&(a+=1),(e.salaryRange||e.salaryText.trim())&&(a+=1),a}function ls(e,{isSaved:a=!1,isSaving:n=!1,showSaveBtn:o=!0}={}){return`
    <article class="job-card" data-job-card-id="${t(e.id)}">
      <div class="job-card-top">
        ${qe({logoUrl:e.companyLogoUrl,companyName:e.companyName})}
        <div class="job-card-head">
          <button
            type="button"
            class="job-card-title-btn"
            data-home-action="open-job"
            data-job-id="${t(e.id)}"
          >
            ${t(e.title)}
          </button>
          <button
            type="button"
            class="job-card-company-btn"
            data-home-action="open-company"
            data-company-id="${t(e.companyId)}"
          >
            <span class="truncate">${t(e.companyName||i("home.companyFallback"))}</span>
            ${e.companyVerified?`<span class="verified-inline-icon" title="${t(i("home.verifiedCompanyTitle"))}">${g("checkCircle","icon-sm")}</span>`:""}
          </button>
        </div>
        <span class="job-salary-tag">
          ${t(we(e.salaryMin,e.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${g("mapPin","icon-sm")}
          <span>${t(Ne(e.location))}</span>
        </span>
        <span class="job-meta-pill">
          ${g("briefcase","icon-sm")}
          <span>${t(Ne(e.workType))}</span>
        </span>
        <span class="job-meta-pill">
          ${g("award","icon-sm")}
          <span>${t(Ne(e.level))}</span>
        </span>
        ${e.experienceReq?`<span class="job-meta-pill">
                ${g("clock","icon-sm")}
                <span>${t(Ne(e.experienceReq))}</span>
              </span>`:""}
        ${e.industryName?`<span class="job-meta-pill">${t(Ne(e.industryName))}</span>`:""}
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          ${e.expired?`<span class="badge badge-red">${g("clock","icon-sm")}<span>${t(i("home.expiredBadge"))}</span></span>`:`<span class="job-card-meta-item">
                  ${g("calendar","icon-sm")}
                  <span>${t(i("home.deadlinePrefix"))} ${t(ge(e.deadline))}</span>
                </span>`}
          <span class="job-card-meta-item" data-job-views="${t(e.id)}">
            ${g("eye","icon-sm")}
            <span>${t(e.viewCount)} ${t(i("home.viewsSuffix"))}</span>
          </span>
        </div>

        <div class="flex items-center gap-2">
          ${o?`<button
                  type="button"
                  class="btn ${a?"btn-saved-active":"btn-secondary"} btn-sm"
                  data-home-action="toggle-save"
                  data-job-id="${t(e.id)}"
                  aria-pressed="${a?"true":"false"}"
                  title="${t(i(a?"home.unsaveTitle":"home.saveTitle"))}"
                  ${n?"disabled":""}
                >
                  ${g("bookmark","icon-sm")}
                  <span>${t(i(a?"home.savedBtn":"home.saveBtn"))}</span>
                </button>`:""}
          <button
            type="button"
            class="btn btn-soft btn-sm"
            data-home-action="open-job"
            data-job-id="${t(e.id)}"
          >
            ${t(i("home.viewDetail"))}
          </button>
        </div>
      </div>
    </article>
  `}function cs({appRoot:e,query:a,navigate:n}){let o=!1,s=_t(),l=null,m=[],r=null,E=0;const k=new Set,$=new Set,b=A=>Oe(A,n),T=()=>{const{role:A}=oe();return A===M.SEEKER||A===M.GUEST},{mainEl:v,cleanup:u}=Be(e,{activePath:"/",onNavigate:A=>n(A),onOpenLogin:()=>$e({onSuccess:b}),onOpenRegister:()=>He({onSuccess:b}),onOpenChangePassword:()=>ne(),onLogout:()=>re(n),content:`
      <section class="portal-hero" aria-label="${t(i("home.heroEyebrow"))}">
        <div class="portal-hero-head">
          <div>
            <span class="portal-hero-eyebrow">
              ${g("briefcase","icon-sm")}
              <span>${t(i("home.heroEyebrow"))}</span>
            </span>
            <h1>${t(i("home.heroTitle"))}</h1>
            <p class="portal-hero-sub">
              ${t(i("home.heroSub"))}
            </p>
          </div>
        </div>

        <div class="hero-stats-grid" id="portal-hero-stats">
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${t(i("home.statOpenJobs"))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${t(i("home.statCompanies"))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${t(i("home.statNew7Days"))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${t(i("home.statIndustries"))}</div>
          </div>
        </div>
      </section>

      <section class="search-panel" aria-label="${t(i("home.searchAria"))}">
        <form id="job-search-form" novalidate>
          <div class="search-bar-row">
            <div class="search-input-wrap">
              <span class="search-input-icon">${g("search","icon-sm")}</span>
              <input
                type="search"
                id="filter-keyword"
                name="keyword"
                class="form-control"
                maxlength="100"
                placeholder="${t(i("home.keywordPlaceholder"))}"
                aria-label="${t(i("home.keywordAria"))}"
              />
            </div>
            <button type="submit" class="btn btn-primary btn-lg">
              ${g("search","icon-sm")}
              <span>${t(i("common.search"))}</span>
            </button>
          </div>

          <div class="filter-grid-5">
            ${ze({id:"filter-location",name:"location",label:i("home.locationLabel"),placeholder:i("home.allLocations")})}
            ${ze({id:"filter-industry",name:"industry",label:i("home.industryLabel"),placeholder:i("home.allIndustries")})}
            ${ze({id:"filter-work-type",name:"workType",label:i("home.workTypeLabel"),placeholder:i("home.allWorkTypes")})}
            ${ze({id:"filter-experience",name:"experienceReq",label:i("home.experienceLabel"),placeholder:i("home.allExperiences")})}
            ${ze({id:"filter-salary",name:"salary",label:i("home.salaryLabel"),placeholder:i("home.allSalaries")})}
          </div>

          <div class="search-toolbar">
            <div class="flex items-center gap-2 flex-wrap" id="search-summary">
              <span class="text-sm text-muted">${t(i("home.loadingJobs"))}</span>
            </div>

            <div class="search-toolbar-right">
              <label for="filter-sort" class="text-xs text-muted font-semibold">${t(i("home.sortLabel"))}</label>
              <select id="filter-sort" name="sort" class="form-select sort-select" aria-label="${t(i("home.sortAria"))}">
                <option value="newest">${t(i("home.sortNewest"))}</option>
                <option value="salary_desc">${t(i("home.sortSalaryDesc"))}</option>
                <option value="salary_asc">${t(i("home.sortSalaryAsc"))}</option>
                <option value="deadline">${t(i("home.sortDeadline"))}</option>
              </select>

              <button
                type="button"
                class="btn btn-secondary btn-sm"
                data-action="reset-filters"
                id="btn-reset-filters"
                disabled
              >
                ${g("rotateCcw","icon-sm")}
                <span>${t(i("home.resetFilters"))}</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      <section id="job-results-section" aria-live="polite">
        <div id="job-results-body">${_({variant:"cards",count:6})}</div>
        <div id="job-results-pagination"></div>
      </section>
    `}),c=j("#portal-hero-stats",v),f=j("#job-search-form",v),d=j("#search-summary",v),p=j("#btn-reset-filters",v),h=j("#job-results-body",v),w=j("#job-results-pagination",v),S=j("#job-results-section",v),y=()=>{if(!h||m.length===0)return;const A=T();h.innerHTML=`<div class="job-grid">${m.map(B=>ls(B,{isSaved:k.has(B.id),isSaving:$.has(B.id),showSaveBtn:A})).join("")}</div>`},x=async()=>{const{role:A}=oe();if(A===M.SEEKER)try{const{data:B}=await I.get("/seeker/saved-jobs");if(o||!Array.isArray(B))return;k.clear(),B.forEach(Y=>{(Y==null?void 0:Y.jobId)!=null&&k.add(Y.jobId)}),y()}catch{}},L=async A=>{if($.has(A))return;const{role:B}=oe();if(B===M.GUEST){P.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),$e({onSuccess:b});return}if(B!==M.SEEKER){P.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}const Y=k.has(A);$.add(A),y();try{if(Y){if(await I.delete(`/seeker/saved-jobs/${encodeURIComponent(A)}`),o)return;k.delete(A),P.success("Đã bỏ lưu việc làm.")}else{if(await I.post(`/seeker/saved-jobs/${encodeURIComponent(A)}`),o)return;k.add(A),P.success("Đã lưu việc làm vào danh sách của bạn.")}}catch(de){o||P.error((de==null?void 0:de.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{$.delete(A),o||y()}},H=A=>{kt(A,{onOpenCompany:B=>V(B),onNavigate:B=>n(B),onSavedChange:(B,Y)=>{o||(Y?k.add(B):k.delete(B),y())},onLoaded:B=>{if(o||!B)return;const Y=v==null?void 0:v.querySelector(`[data-job-views="${CSS.escape(String(B.id))}"]`);Y&&(Y.innerHTML=`${g("eye","icon-sm")}<span>${t(B.viewCount)} lượt xem</span>`)}})},V=A=>{$a(A,{onOpenJob:B=>H(B)})};let D=null;const q=f?rs(f,{onSelect:(A,B)=>{clearTimeout(D),A==="industry"?(s.industryId=(B==null?void 0:B.value)||"",s.industry=""):A==="salary"?(s.salaryRange=(B==null?void 0:B.value)||"",s.salaryText=""):A in s&&(s[A]=(B==null?void 0:B.value)||""),s.page=0,O()},onInputChange:(A,B)=>{const Y=String(B||"").trim();A==="industry"?(s.industryId="",s.industry=Y):A==="salary"?(s.salaryRange="",s.salaryText=Y):A in s&&(s[A]=Y),s.page=0,clearTimeout(D),D=setTimeout(()=>{o||O()},260)}}):null,K=()=>{if(!f)return;const A=f.elements.namedItem("keyword");A&&"value"in A&&(A.value=s.keyword??"");const B=f.elements.namedItem("sort");B&&"value"in B&&(B.value=s.sort??"newest"),q==null||q.syncValue("location",s.location),q==null||q.syncValue("industry",s.industry),q==null||q.syncValue("workType",s.workType),q==null||q.syncValue("experienceReq",s.experienceReq),q==null||q.syncValue("salary",s.salaryText),p&&(p.disabled=mt(s)===0&&s.sort==="newest")},R=()=>{if(!q||!l)return;const A=B=>(B||[]).map(Y=>{const de=typeof Y=="string"?Y:String(Y.name??"");return{value:de,label:Ne(de),searchText:de}});q.setOptions("location",A(l.locations)),q.setOptions("industry",(l.industries||[]).map(B=>({value:String(B.id??""),label:Ne(B.name??""),searchText:String(B.name??"")}))),q.setOptions("workType",A(l.workTypes)),q.setOptions("experienceReq",A(l.experiences)),q.setOptions("salary",(l.salaryRanges||[]).map(B=>({value:String(B.code??""),label:Ne(B.label??""),searchText:String(B.label??"")})))},N=()=>{if(!d)return;const A=mt(s),B=(r==null?void 0:r.totalElements)??m.length;d.innerHTML=`
      <span class="text-sm text-secondary">
        ${t(i("home.foundJobs",{total:B}))}
      </span>
      ${A>0?`<span class="badge badge-blue">
              ${g("filter","icon-sm")}
              <span>${t(i("home.activeFilters",{count:A}))}</span>
            </span>`:""}
    `,p&&(p.disabled=A===0&&s.sort==="newest")},G=async()=>{try{const{data:A}=await I.get("/jobs/stats");if(o||!c||!A)return;c.innerHTML=`
        <div class="hero-stat-item">
          <div class="hero-stat-value">${t(A.openJobs)}</div>
          <div class="hero-stat-label">${t(i("home.statOpenJobs"))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${t(A.hiringCompanies)}</div>
          <div class="hero-stat-label">${t(i("home.statCompanies"))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${t(A.newJobsLast7Days)}</div>
          <div class="hero-stat-label">${t(i("home.statNew7Days"))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${t(A.activeIndustries)}</div>
          <div class="hero-stat-label">${t(i("home.statIndustries"))}</div>
        </div>
      `}catch{}},C=async()=>{try{const{data:A}=await I.get("/categories");if(o)return;l=A,R()}catch{}},O=async()=>{if(!h||!w)return;const A=++E;h.innerHTML=_({variant:"cards",count:6}),w.innerHTML="";try{const{data:B,meta:Y}=await I.get("/jobs",{keyword:s.keyword.trim()||void 0,location:s.location.trim()||void 0,industryId:s.industryId||void 0,industry:s.industry.trim()||void 0,workType:s.workType.trim()||void 0,experienceReq:s.experienceReq.trim()||void 0,salaryRange:s.salaryRange||void 0,salaryText:s.salaryText.trim()||void 0,sort:s.sort||"newest",page:s.page,size:zt});if(o||A!==E)return;if(m=Array.isArray(B)?B:[],r=Y||{page:s.page,size:zt,totalElements:m.length,totalPages:1},N(),m.length===0){const W=mt(s)>0;h.innerHTML=ke({iconName:"search",title:i("home.emptyTitle"),description:i(W?"home.emptyDescFiltered":"home.emptyDescDefault"),ctaLabel:W?i("home.resetFilters"):"",ctaAction:W?"reset-filters":""}),w.innerHTML="";return}y();const de=Ea(r);w.innerHTML=de?`<div class="portal-pagination-card">${de}</div>`:""}catch(B){if(o||A!==E)return;m=[],r=null,d&&(d.innerHTML=`<span class="text-sm text-danger">${t(i("home.loadErrorSummary"))}</span>`),h.innerHTML=ie({title:i("home.loadErrorTitle"),message:(B==null?void 0:B.message)||i("common.loadErrorMsg"),retryAction:"retry-jobs"}),w.innerHTML=""}},z=()=>{s=_t(),K(),O()},F=A=>{if(A.preventDefault(),!f)return;const B=f.elements.namedItem("keyword");s.keyword=B&&"value"in B?B.value:"",s.page=0,O()},U=A=>{const B=A.target;if(!(B instanceof HTMLSelectElement))return;const Y=B.name;Y in s&&(s[Y]=B.value,s.page=0,O())};f==null||f.addEventListener("submit",F),f==null||f.addEventListener("change",U);const X=Z(v,"click","[data-action], [data-home-action]",(A,B)=>{const Y=B.getAttribute("data-action");if(Y==="reset-filters"){z();return}if(Y==="retry-jobs"){O();return}const de=B.getAttribute("data-home-action");if(de==="toggle-save"){const W=Number(B.getAttribute("data-job-id"));Number.isFinite(W)&&L(W);return}if(de==="open-job"){const W=Number(B.getAttribute("data-job-id"));Number.isFinite(W)&&H(W);return}if(de==="open-company"){const W=Number(B.getAttribute("data-company-id"));Number.isFinite(W)&&V(W)}}),J=w?ka(w,A=>{s.page=A,O(),S==null||S.scrollIntoView({behavior:"smooth",block:"start"})}):()=>{};G(),C(),x(),O();const ee=Number(a==null?void 0:a.get("job")),ce=Number(a==null?void 0:a.get("company"));return Number.isInteger(ee)&&ee>0?H(ee):Number.isInteger(ce)&&ce>0&&V(ce),()=>{o=!0,clearTimeout(D),f==null||f.removeEventListener("submit",F),f==null||f.removeEventListener("change",U),q==null||q.cleanup(),X(),J(),u()}}const le=j("#app");function ds({path:e,navigate:a}){const{user:n,role:o,isAuthenticated:s}=oe(),l=T=>Oe(T,a),r={"/":"Cổng Việc làm JobWeb","/seeker/cvs":"Quản lý CV cá nhân","/seeker/saved":"Việc làm đã lưu","/seeker/applications":"Hồ sơ đã ứng tuyển","/seeker/profile":"Hồ sơ cá nhân"}[e]||"Cổng Việc làm JobWeb",E=s?`
      <div class="card mb-6">
        <div class="card-body flex items-center justify-between flex-wrap gap-4">
          <div class="flex items-center gap-3">
            <span class="stat-card-icon">${g("checkCircle")}</span>
            <div>
              <div class="font-semibold" style="color: var(--tx)">
                Xin chào, ${t((n==null?void 0:n.fullName)||(n==null?void 0:n.username))}
                <span class="badge badge-blue" style="margin-left: 0.4rem">${t(o)}</span>
              </div>
              <div class="text-xs text-muted mt-1">
                ${t(n==null?void 0:n.email)} · ${t((n==null?void 0:n.phone)||"")}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            ${o===M.EMPLOYER?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/employer/jobs">
                    ${g("building","icon-sm")}
                    <span>Vào Không gian NTD</span>
                  </button>`:""}
            ${o===M.ADMIN?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/admin/stats">
                    ${g("shield","icon-sm")}
                    <span>Vào Quản trị Hệ thống</span>
                  </button>`:""}
            <button type="button" class="btn btn-secondary btn-sm" data-auth-action="password">
              ${g("key","icon-sm")}
              <span>Đổi mật khẩu</span>
            </button>
          </div>
        </div>
      </div>
    `:`
      <div class="card mb-6">
        <div class="card-body flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3>Kết nối cơ hội nghề nghiệp chuẩn Production</h3>
            <p class="text-sm text-muted mt-2">
              Đăng nhập bằng Email, Số điện thoại hoặc Tên đăng nhập (tài khoản demo:
              <code>uv@demo.vn</code>, <code>nt@demo.vn</code>, <code>admin@demo.vn</code> — mật khẩu <code>123456</code>).
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" class="btn btn-secondary btn-sm" data-auth-action="login">
              ${g("logIn","icon-sm")}
              <span>Đăng nhập</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-auth-action="register">
              <span>Đăng ký tài khoản</span>
            </button>
          </div>
        </div>
      </div>
    `,{mainEl:k,cleanup:$}=Be(le,{activePath:e,onNavigate:T=>a(T),onOpenLogin:()=>$e({onSuccess:l}),onOpenRegister:()=>He({onSuccess:l}),onOpenChangePassword:()=>ne(),onLogout:()=>re(a),content:`
      <section class="page-header">
        <div>
          <h1>${t(r)}</h1>
          <p class="page-header-subtitle">
            Phase 2 — Hệ thống Xác thực JWT, RBAC &amp; Chống Brute-force (FR1.1 – FR1.2).
          </p>
        </div>
      </section>

      ${E}

      ${ke({iconName:"briefcase",title:e==="/"?"Cổng Tìm kiếm Việc làm sẽ được kích hoạt tại Phase 4":`${r} sẽ được hoàn thiện ở Phase kế tiếp`,description:"Xác thực JWT (Access Token 15 phút + Refresh Cookie 7 ngày), phân quyền RBAC và Đổi mật khẩu đã hoạt động hoàn chỉnh."})}
    `}),b=Z(k,"click","[data-auth-action], [data-portal-nav]",(T,v)=>{const u=v.getAttribute("data-portal-nav");if(u){a(u);return}const c=v.getAttribute("data-auth-action");c==="login"&&$e({onSuccess:l}),c==="register"&&He({onSuccess:l}),c==="password"&&ne()});return()=>{b(),$()}}function Xt({workspaceType:e,activePath:a,navigate:n}){const{user:o}=oe(),s=e===M.ADMIN,m={"/employer/jobs":"Quản lý Tin tuyển dụng","/employer/candidates":"Hồ sơ Ứng viên","/employer/talents":"Kho CV Công khai","/employer/company":"Hồ sơ Doanh nghiệp","/admin/stats":"Thống kê Hệ thống","/admin/logs":"Nhật ký Audit Log","/admin/moderation":"Kiểm duyệt Tin tuyển dụng","/admin/users":"Quản lý Người dùng","/admin/employers":"Quản lý Doanh nghiệp","/admin/categories":"Quản lý Danh mục động","/trash":"Thùng rác (30 ngày)"}[a]||(s?"Quản trị Hệ thống":"Không gian Nhà tuyển dụng"),r=!s&&(o!=null&&o.verificationStatus)&&o.verificationStatus!=="VERIFIED"?`
        <div class="form-alert form-alert-info mb-6">
          ${g("info","icon-sm")}
          <span>
            Hồ sơ doanh nghiệp <strong>${t(o.companyName||"")}</strong> đang ở trạng thái
            <strong>${t(o.verificationStatus)}</strong>. Tài khoản cần được Quản trị viên xác minh trước khi đăng tin tuyển dụng.
          </span>
        </div>
      `:"",{mainEl:E,cleanup:k}=xe(le,{workspaceType:e,pageTitle:m,activePath:a,onNavigate:b=>n(b),onOpenChangePassword:()=>ne(),onLogout:()=>re(n),content:`
      <section class="page-header">
        <div>
          <h1>${t(m)}</h1>
          <p class="page-header-subtitle">
            Phiên làm việc đã được xác thực JWT (${t((o==null?void 0:o.email)||"")}).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-ws-password>
          ${g("key","icon-sm")}
          <span>Đổi mật khẩu</span>
        </button>
      </section>

      ${r}

      ${ke({iconName:s?"shield":"building",title:`Đã điều hướng đúng ${s?"Workspace Quản trị viên":"Workspace Nhà tuyển dụng"}`,description:"Nội dung nghiệp vụ chi tiết của màn hình này sẽ được nối API ở các Phase tiếp theo theo đúng lộ trình Blueprint."})}
    `}),$=Z(E,"click","[data-ws-password]",()=>{ne()});return()=>{$(),k()}}const Sa=Ka({routes:[{path:"/",roles:[M.GUEST,M.SEEKER,M.EMPLOYER,M.ADMIN],render:e=>cs({appRoot:le,...e})},{path:"/seeker/profile",roles:[M.SEEKER],render:e=>rn({appRoot:le,...e})},{path:"/seeker/cvs",roles:[M.SEEKER],render:e=>fn({appRoot:le,...e})},{path:"/seeker/saved",roles:[M.SEEKER],render:e=>Tn({appRoot:le,...e})},{path:"/seeker/applications",roles:[M.SEEKER],render:e=>Ln({appRoot:le,...e})},{path:"/seeker/:section",roles:[M.SEEKER],render:e=>ds(e)},{path:"/employer/company",roles:[M.EMPLOYER],render:e=>Dn({appRoot:le,...e})},{path:"/employer/jobs",roles:[M.EMPLOYER],render:e=>Hn({appRoot:le,...e})},{path:"/employer/candidates",roles:[M.EMPLOYER],render:e=>On({appRoot:le,...e})},{path:"/employer/talents",roles:[M.EMPLOYER],render:e=>jn({appRoot:le,...e})},{path:"/employer/:section",roles:[M.EMPLOYER],render:e=>Xt({...e,workspaceType:M.EMPLOYER,activePath:e.path})},{path:"/admin/stats",roles:[M.ADMIN],render:e=>as({appRoot:le,...e})},{path:"/admin/logs",roles:[M.ADMIN],render:e=>ns({appRoot:le,...e})},{path:"/admin/users",roles:[M.ADMIN],render:e=>Wn({appRoot:le,...e})},{path:"/admin/employers",roles:[M.ADMIN],render:e=>Xn({appRoot:le,...e})},{path:"/admin/moderation",roles:[M.ADMIN],render:e=>Zn({appRoot:le,...e})},{path:"/admin/categories",roles:[M.ADMIN],render:e=>ts({appRoot:le,...e})},{path:"/admin/:section",roles:[M.ADMIN],render:e=>Xt({...e,workspaceType:M.ADMIN,activePath:e.path})},{path:"/trash",roles:[M.SEEKER,M.EMPLOYER,M.ADMIN],render:e=>os({appRoot:le,...e})}],onForbidden:({role:e,navigate:a})=>{e===M.GUEST?(P.warning(i("nav.forbiddenGuest")),$e({onSuccess:n=>Oe(n,a)})):P.warning(i("nav.forbiddenRole"))},onNotFound:({navigate:e})=>{e("/",{replace:!0})}});Ia(()=>{Sa.resolve()});(async function(){await ja(),Sa.start()})();
