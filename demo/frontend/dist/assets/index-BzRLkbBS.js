(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const p of r.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&o(p)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const Ve={briefcase:'<rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>',search:'<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',menu:'<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>',x:'<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="6" x2="9.01" y2="6"></line><line x1="15" y1="6" x2="15.01" y2="6"></line><line x1="9" y1="10" x2="9.01" y2="10"></line><line x1="15" y1="10" x2="15.01" y2="10"></line><line x1="9" y1="14" x2="9.01" y2="14"></line><line x1="15" y1="14" x2="15.01" y2="14"></line><path d="M9 22v-4h6v4"></path>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>',bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>',send:'<line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',barChart:'<line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',trash:'<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>',clipboardList:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="13" y2="16"></line>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',alertCircle:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',info:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',logIn:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line>',plus:'<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',chevronLeft:'<polyline points="15 18 9 12 15 6"></polyline>',chevronRight:'<polyline points="9 18 15 12 9 6"></polyline>',refreshCw:'<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',clock:'<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',activity:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',key:'<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline>',share2:'<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',globe:'<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',award:'<circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>',dollarSign:'<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>',rotateCcw:'<polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>',printer:'<polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',chevronDown:'<polyline points="6 9 12 15 18 9"></polyline>',userPlus:'<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8.01" y2="16"></line><line x1="16" y1="16" x2="16.01" y2="16"></line>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"></path>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>'};function g(t,a=""){const n=Ve[t]||Ve.info;return`<svg class="${a?`icon ${a}`:"icon"}" viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`}function na(t){return t==="en"?`<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true">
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
  </svg>`}const Ha={common:{loading:"Đang tải dữ liệu...",processing:"Đang xử lý...",saving:"Đang lưu...",uploading:"Đang tải lên...",exporting:"Đang xuất...",cancel:"Hủy",close:"Đóng",confirm:"Xác nhận",saveChanges:"Lưu thay đổi",retry:"Thử lại",refresh:"Làm mới",reset:"Đặt lại",apply:"Áp dụng",search:"Tìm kiếm",edit:"Sửa",delete:"Xóa",view:"Xem",all:"Tất cả",noData:"Chưa có dữ liệu",notUpdated:"Chưa cập nhật thông tin.",loadErrorTitle:"Không thể tải dữ liệu",loadErrorMsg:"Đã xảy ra lỗi kết nối máy chủ. Vui lòng thử lại.",networkError:"Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại.",unknownError:"Đã xảy ra lỗi không xác định.",sessionExpired:"Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",forbidden:"Bạn không có quyền thực hiện thao tác này.",notFound:"Không tìm thấy tài nguyên yêu cầu.",accountLocked:"Tài khoản tạm thời bị khóa do nhập sai mật khẩu quá nhiều lần.",serverError:"Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.",closeDialog:"Đóng hộp thoại",confirmTitle:"Xác nhận thao tác",confirmMessage:"Bạn có chắc chắn muốn tiếp tục?",reasonTitle:"Nhập lý do thực hiện",reasonDescription:"Vui lòng cung cấp lý do rõ ràng. Thông tin này sẽ được lưu vào nhật ký hệ thống.",reasonLabel:"Lý do",reasonPlaceholder:"Nhập lý do chi tiết...",reasonRequired:"Vui lòng nhập lý do trước khi xác nhận.",reasonMinLength:"Lý do cần tối thiểu {min} ký tự.",totalRecords:"Tổng cộng {total} bản ghi",showingRecords:"Hiển thị {start}–{end} trên {total} bản ghi",paginationAria:"Phân trang",prevPage:"Trang trước",nextPage:"Trang tiếp",emptyTableTitle:"Không có dữ liệu phù hợp",emptyTableDesc:"Thử thay đổi bộ lọc hoặc thêm mới dữ liệu.",switchLanguage:"Chuyển sang Tiếng Anh (EN)",langCode:"VI",byActor:"bởi",actions:"Thao tác",status:"Trạng thái",createdAt:"Ngày tạo",updatedAt:"Cập nhật",negotiable:"Thỏa thuận",millionUnit:"triệu",salaryFrom:"Từ {min} triệu",salaryTo:"Đến {max} triệu",salaryRange:"{min} – {max} triệu",salarySingle:"{val} triệu",clearFilter:"Xóa lựa chọn",openOptions:"Mở danh sách gợi ý",noMatchingOptions:"Không có gợi ý khớp — nhấn Tìm kiếm để lọc tự do"},roles:{SEEKER:"Ứng viên",EMPLOYER:"Nhà tuyển dụng",ADMIN:"Quản trị viên",GUEST:"Khách"},gender:{Nam:"Nam",Nữ:"Nữ",Khác:"Khác"},jobStatus:{DRAFT:"Bản nháp",PENDING:"Chờ duyệt",APPROVED:"Đang tuyển",REJECTED:"Bị từ chối",HIDDEN:"Đang ẩn",CLOSED:"Đã đóng"},appStatus:{SUBMITTED:"Đã nộp",REVIEWING:"Đang xem xét",ACCEPTED:"Phù hợp",INTERVIEW:"Phỏng vấn",REJECTED:"Từ chối",WITHDRAWN:"Đã rút hồ sơ"},verificationStatus:{PENDING:"Chờ xác minh",VERIFIED:"Đã xác minh",REJECTED:"Bị từ chối"},nav:{mainAria:"Điều hướng chính",workspaceAria:"Điều hướng không gian làm việc",openMenu:"Mở menu điều hướng",openSidebar:"Mở thanh điều hướng",closeSidebar:"Đóng thanh điều hướng",jobs:"Việc làm",myCvs:"Quản lý CV",savedJobs:"Việc đã lưu",myApplications:"Đã ứng tuyển",profile:"Hồ sơ",trash:"Thùng rác",trash30:"Thùng rác (30 ngày)",employerWorkspace:"Không gian NTD",adminWorkspace:"Quản trị hệ thống",backToPortal:"Về cổng việc làm",notifications:"Thông báo",changePassword:"Đổi mật khẩu",logout:"Đăng xuất",login:"Đăng nhập",register:"Đăng ký",registerAccount:"Đăng ký tài khoản",employerSectionRecruitment:"Tuyển dụng",employerJobs:"Tin tuyển dụng",employerCandidates:"Hồ sơ ứng viên",employerTalents:"Kho CV công khai",employerSectionCompany:"Doanh nghiệp",employerCompany:"Hồ sơ công ty",adminSectionAnalytics:"Tổng quan & Phân tích",adminStats:"Thống kê hệ thống",adminLogs:"Nhật ký Audit Log",adminSectionGovernance:"Quản trị & Kiểm duyệt",adminModeration:"Kiểm duyệt tin",adminUsers:"Người dùng",adminEmployers:"Doanh nghiệp",adminCategories:"Danh mục động",footerTagline:"Nền tảng kết nối tuyển dụng & tìm kiếm việc làm",footerBuild:"Slate & Corporate Blue Design System · Production Build",forbiddenGuest:"Vui lòng đăng nhập để truy cập khu vực này.",forbiddenRole:"Bạn không có quyền truy cập khu vực này."},accountMenu:{menuAria:"Menu tài khoản",seekerProfileGroup:"Hồ sơ & CV JobWeb",myProfile:"Hồ sơ của tôi",manageCvs:"Quản lý CV cá nhân",createCv:"Tạo CV",seekerJobsGroup:"Quản lý việc làm",jobsForYou:"Việc làm dành cho bạn",newBadge:"Mới",appliedJobs:"Việc làm đã ứng tuyển",savedJobs:"Việc làm đã lưu",personalTrash:"Thùng rác cá nhân",empRecruitGroup:"Quản lý tuyển dụng",empCompanyGroup:"Hồ sơ doanh nghiệp",notificationsSupport:"Hỗ trợ và thông báo",accountSecurity:"Quản lý tài khoản",switchAccount:"Chuyển tài khoản"},notifications:{drawerAria:"Hộp thông báo",title:"Thông báo",unreadCount:"{count} chưa đọc",unreadLabel:"Chưa đọc",markAllRead:"Đánh dấu đã đọc tất cả",closeAria:"Đóng hộp thông báo",emptyTitle:"Chưa có thông báo nào",emptyDesc:"Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây.",loadError:"Không thể tải danh sách thông báo",markAllSuccess:"Đã đánh dấu tất cả thông báo là đã đọc.",markAllError:"Không thể cập nhật trạng thái thông báo."},auth:{loginTitle:"Đăng nhập JobWeb",loginIdentifierLabel:"Email, Số điện thoại hoặc Tên đăng nhập",loginIdentifierPlaceholder:"VD: uv@demo.vn hoặc 0900000003",passwordLabel:"Mật khẩu",rememberMe:"Ghi nhớ đăng nhập (7 ngày)",loginSubmit:"Đăng nhập",loggingIn:"Đang đăng nhập...",noAccount:"Chưa có tài khoản?",registerNow:"Đăng ký ngay",registerTitle:"Đăng ký tài khoản JobWeb",roleLabel:"Bạn là",roleSeeker:"Ứng viên tìm việc",roleEmployer:"Nhà tuyển dụng",usernameLabel:"Tên đăng nhập",fullNameLabel:"Họ và tên",companyNameLabel:"Tên doanh nghiệp",taxCodeLabel:"Mã số thuế",emailLabel:"Email",phoneLabel:"Số điện thoại",confirmPasswordLabel:"Nhập lại mật khẩu",registerSubmit:"Tạo tài khoản",registering:"Đang tạo tài khoản...",hasAccount:"Đã có tài khoản?",loginNow:"Đăng nhập ngay",changePasswordTitle:"Đổi mật khẩu",currentPasswordLabel:"Mật khẩu hiện tại",newPasswordLabel:"Mật khẩu mới",confirmNewPasswordLabel:"Xác nhận mật khẩu mới",changePasswordSubmit:"Cập nhật mật khẩu",logoutSuccess:"Đã đăng xuất khỏi hệ thống."},home:{heroEyebrow:"JobWeb · Cổng Tuyển dụng Chuẩn Production",heroTitle:"Tìm kiếm cơ hội nghề nghiệp phù hợp với bạn",heroSub:"Khám phá các vị trí tuyển dụng đã qua kiểm duyệt từ những doanh nghiệp uy tín trên toàn quốc.",statOpenJobs:"Việc làm đang tuyển",statCompanies:"Doanh nghiệp đang tuyển",statNew7Days:"Tin mới trong 7 ngày",statIndustries:"Nhóm ngành nghề",searchAria:"Tìm kiếm và lọc việc làm",keywordPlaceholder:"Tìm theo chức danh, kỹ năng, mô tả công việc hoặc tên công ty...",keywordAria:"Từ khóa tìm kiếm việc làm",locationLabel:"Địa điểm",allLocations:"Tất cả địa điểm",industryLabel:"Ngành nghề",allIndustries:"Tất cả ngành nghề",workTypeLabel:"Hình thức làm việc",allWorkTypes:"Tất cả hình thức",experienceLabel:"Kinh nghiệm",allExperiences:"Tất cả kinh nghiệm",salaryLabel:"Mức lương",allSalaries:"Tất cả mức lương",levelLabel:"Cấp bậc",allLevels:"Tất cả cấp bậc",sortLabel:"Sắp xếp:",sortAria:"Sắp xếp kết quả",sortNewest:"Mới nhất",sortSalaryDesc:"Lương cao đến thấp",sortSalaryAsc:"Lương thấp đến cao",sortDeadline:"Hạn nộp gần nhất",resetFilters:"Đặt lại bộ lọc",loadingJobs:"Đang tải danh sách việc làm...",foundJobs:"Tìm thấy {total} việc làm đang tuyển",activeFilters:"{count} bộ lọc đang áp dụng",emptyTitle:"Không tìm thấy việc làm phù hợp",emptyDescFiltered:"Không có tin tuyển dụng nào khớp với bộ lọc hiện tại. Hãy thử từ khóa khác hoặc đặt lại bộ lọc.",emptyDescDefault:"Hiện chưa có tin tuyển dụng nào đang mở. Vui lòng quay lại sau.",loadErrorSummary:"Không thể tải dữ liệu việc làm",loadErrorTitle:"Không thể tải danh sách việc làm",expiredBadge:"Đã hết hạn",deadlinePrefix:"Hạn nộp:",viewsSuffix:"lượt xem",savedBtn:"Đã lưu",saveBtn:"Lưu",unsaveTitle:"Bỏ lưu việc làm",saveTitle:"Lưu việc làm",viewDetail:"Xem chi tiết",verifiedCompanyTitle:"Doanh nghiệp đã xác minh",companyFallback:"Doanh nghiệp",loginToSave:"Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm.",seekerOnlySave:"Chỉ tài khoản Ứng viên mới có thể lưu việc làm.",unsaveSuccess:"Đã bỏ lưu việc làm.",saveSuccess:"Đã lưu việc làm vào danh sách của bạn.",saveError:"Không thể cập nhật trạng thái lưu việc làm."},cv:{pageTitle:"Quản lý CV cá nhân",pageSubtitle:"Tạo CV trực tuyến với 4 mẫu in chuẩn A4 hoặc tải lên tệp PDF/DOC/DOCX để ứng tuyển nhanh chóng.",uploadBtn:"Tải lên PDF/DOCX",createBtn:"Tạo CV trực tuyến",emptyTitle:"Bạn chưa có CV nào",emptyDesc:"Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.",emptyCta:"Tạo CV trực tuyến ngay",loadErrorTitle:"Không thể tải danh sách CV",onlineBadge:"CV trực tuyến",uploadBadge:"File tải lên",defaultBadge:"Mặc định",publicBadge:"Đang tìm việc",privateBadge:"Riêng tư",activeAppsBadge:"{count} đơn đang xử lý",previewAndPrint:"Xem & In A4",editBtn:"Chỉnh sửa",viewDownloadFile:"Xem / Tải tệp",replaceFile:"Thay tệp",setDefault:"Mặc định",turnOffPublic:"Tắt tìm việc",turnOnPublic:"Bật tìm việc",tplBasic:"Cơ bản",tplBasicDesc:"Cổ điển, rõ ràng",tplVibrant:"Rực rỡ",tplVibrantDesc:"Banner xanh nổi bật",tplNature:"Thiên nhiên",tplNatureDesc:"2 cột thanh mát",tplElegant:"Thanh lịch",tplElegantDesc:"Tối giản, tinh tế",previewTitle:"Xem trước CV — {title}",chooseTemplate:"Chọn mẫu hiển thị:",saveTemplate:"Lưu mẫu này",printPdfA4:"In / Xuất PDF (A4)",printPdf:"In / Xuất PDF",secObjective:"Mục tiêu nghề nghiệp",secExperience:"Kinh nghiệm làm việc",secEducation:"Học vấn",secSkills:"Kỹ năng chuyên môn",secSkillsShort:"Kỹ năng",secContact:"Liên hệ",snapshotSuffix:"(Bản chụp ứng tuyển)",snapshotMissing:"Không có dữ liệu CV snapshot.",snapshotFileUnavailable:"Tệp CV đính kèm không còn khả dụng.",avatarLabel:"Ảnh chân dung CV",chooseAvatar:"Chọn ảnh đại diện",removeAvatar:"Gỡ ảnh",avatarHint:"Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.",avatarTypeError:"Chỉ chấp nhận tệp ảnh JPG, PNG hoặc WebP.",avatarSizeError:"Dung lượng ảnh tối đa 3MB.",avatarPending:"Ảnh mới sẽ được tải lên khi bấm Lưu",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",dobLabel:"Ngày tháng năm sinh",dobPastError:"Ngày sinh trên CV phải là ngày trong quá khứ."},applications:{interviewBoxTitle:"Lịch phỏng vấn",interviewTime:"Thời gian",interviewLocation:"Địa điểm / Link",timelineEmpty:"Chưa có lịch sử cập nhật tiến trình."},adminStats:{pageTitle:"Thống kê Hệ thống",heading:"Thống kê & Phân tích Hệ thống",subtitle:"Theo dõi KPI tổng quan, tỷ lệ tiếp nhận & phỏng vấn, xu hướng 12 tháng và xuất báo cáo CSV / PDF.",printPdf:"In PDF",exportCsv:"Xuất CSV (Excel)",periodLabel:"Kỳ thống kê nhanh",period7D:"7 ngày gần nhất",period30D:"30 ngày gần nhất",period90D:"90 ngày gần nhất",period12M:"12 tháng gần nhất",periodThisMonth:"Tháng này",periodThisQuarter:"Quý này",periodThisYear:"Năm nay",periodLastYear:"Năm ngoái",periodAll:"Toàn thời gian",fromDateLabel:"Từ ngày (tùy chọn)",toDateLabel:"Đến ngày (tùy chọn)",overviewTitle:"Thống kê tổng quát",overviewSub:"Tổng hợp hoạt động tuyển dụng và hiệu quả xử lý hồ sơ ({from} → {to}).",activeJobRateLabel:"Tỷ lệ tin đang hoạt động",activeJobRateSub:"{active}/{total} tin",interviewRateLabel:"Tỷ lệ hồ sơ hẹn phỏng vấn",interviewRateSub:"{interview}/{total} hồ sơ",avgAppsLabel:"Trung bình hồ sơ / tin tuyển dụng",avgAppsSub:"hồ sơ / tin",monthlyActivityTitle:"Hoạt động tuyển dụng theo tháng",seriesJobsPosted:"Tin đăng",seriesJobsApproved:"Tin đã duyệt",seriesAppsSubmitted:"Hồ sơ nộp",seriesAppsAccepted:"Đã tiếp nhận",seriesAppsInterview:"Hẹn phỏng vấn",seriesSeekers:"Ứng viên",seriesEmployers:"Nhà tuyển dụng",detailSectionTitle:"Chỉ số chi tiết theo phân hệ",detailSectionSub:"Bấm vào từng thẻ chỉ số bên dưới để mở tab phân tích chuyên sâu.",viewDetailHint:"Chi tiết →",backToOverview:"Quay lại tổng quan",detailHeading:"Chi tiết thống kê",detailSub:"Phân tích chuyên sâu theo chỉ số: {metric}",dataCategoryLabel:"Phân loại dữ liệu",catAll:"Tất cả",catUsers:"Người dùng",catJobs:"Tin tuyển dụng",catApplications:"Hồ sơ ứng tuyển",catConversion:"Tỷ lệ tiếp nhận / Phỏng vấn",tabUsersBarTitle:"Tăng trưởng người dùng theo tháng",tabUsersPieTitle:"Tỷ lệ phân bố tài khoản",tabUsersPieCenter:"Tài khoản",tabJobsBarTitle:"Số tin tuyển dụng theo tháng",tabJobsPieTitle:"Cơ cấu trạng thái tin tuyển dụng",tabAppsBarTitle:"Số hồ sơ ứng tuyển & hẹn phỏng vấn theo tháng",tabAppsPieTitle:"Cơ cấu trạng thái hồ sơ ứng tuyển",tabConvBarTitle:"Phễu chuyển đổi hồ sơ theo tháng",tabConvPieTitle:"Tỷ lệ tiếp nhận & phỏng vấn",kpiUsers:"Tổng người dùng mới",kpiUsersSub:"{seekers} Ứng viên · {employers} NTD ({verified} xác minh)",kpiJobs:"Tổng tin tuyển dụng",kpiJobsSub:"{approved} đang tuyển · {pending} chờ duyệt",kpiApps:"Tổng hồ sơ ứng tuyển",kpiAppsSub:"{accepted} phù hợp · {interview} phỏng vấn",kpiRates:"Tỷ lệ tiếp nhận / Phỏng vấn",kpiRatesSub:"Khoảng: {from} → {to}",trendTitle:"Xu hướng Tin tuyển dụng & Hồ sơ 12 tháng",trendUnit:"Đơn vị: số lượng bản ghi theo tháng",jobBreakdownTitle:"Cơ cấu Trạng thái Tin tuyển dụng",jobBreakdownCenter:"Tin tuyển dụng",appBreakdownTitle:"Cơ cấu Trạng thái Hồ sơ Ứng tuyển",appBreakdownCenter:"Hồ sơ",invalidFromDate:"Ngày bắt đầu không được lớn hơn ngày kết thúc.",invalidToDate:"Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.",loadErrorTitle:"Không thể tải dữ liệu thống kê",exportSuccess:"Đã tải xuống báo cáo CSV chuẩn UTF-8 cho Excel.",exportError:"Không thể xuất tệp CSV thống kê."},adminUsers:{pageTitle:"Quản lý Người dùng",subtitle:"Tra cứu, chỉnh sửa, khóa/mở khóa và xóa mềm tài khoản người dùng toàn hệ thống (ghi nhận tự động Audit Log).",searchPlaceholder:"Tìm theo username, email, SĐT, họ tên, tên công ty...",allRoles:"Tất cả vai trò",allStatuses:"Tất cả trạng thái",statusActive:"Hoạt động",statusLocked:"Đã khóa",colAccount:"Tài khoản",colRole:"Vai trò",colStatus:"Trạng thái",colCreatedAt:"Ngày tạo",currentLoginBadge:"Đang đăng nhập",lockBtn:"Khóa",unlockBtn:"Mở khóa",softDeleteTitle:"Xóa mềm vào Thùng rác",emptyTitle:"Không tìm thấy tài khoản nào",emptyDesc:"Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái.",loadErrorTitle:"Không thể tải danh sách người dùng",editModalTitle:"Chỉnh sửa tài khoản — {username}",emailLabel:"Email",phoneLabel:"Số điện thoại",fullNameLabel:"Họ và tên",companyNameLabel:"Tên doanh nghiệp",representativeLabel:"Người đại diện",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",dobLabel:"Ngày tháng năm sinh",addressLabel:"Địa chỉ",reasonLabel:"Ghi chú / Lý do cập nhật (Audit Log)",reasonPlaceholder:"VD: Hỗ trợ người dùng cập nhật thông tin liên hệ",emailRequired:"Email không được để trống.",phoneRequired:"Số điện thoại không được để trống.",dobPastError:"Ngày sinh phải là ngày trong quá khứ.",updateSuccess:"Đã cập nhật thông tin tài khoản.",updateError:"Không thể cập nhật tài khoản."},profile:{pageTitle:"Hồ sơ cá nhân",pageSubtitle:"Cập nhật thông tin liên hệ, ảnh đại diện và tóm tắt học vấn, kinh nghiệm của bạn.",personalInfo:"Thông tin cá nhân",chooseAvatar:"Chọn ảnh đại diện",avatarHint:"Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.",avatarPendingBadge:"Ảnh mới đã chọn — bấm Lưu để cập nhật",dobLabel:"Ngày sinh",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",addressLabel:"Địa chỉ",educationSummary:"Tóm tắt học vấn",experienceSummary:"Tóm tắt kinh nghiệm làm việc",updateSuccess:"Cập nhật hồ sơ cá nhân thành công."},pages:{savedTitle:"Việc làm đã lưu",appsTitle:"Hồ sơ đã ứng tuyển",companyTitle:"Hồ sơ Doanh nghiệp",employerJobsTitle:"Quản lý Tin tuyển dụng",candidatesTitle:"Hồ sơ Ứng viên",talentsTitle:"Kho CV Công khai",moderationTitle:"Kiểm duyệt Tin tuyển dụng",employersTitle:"Quản lý Doanh nghiệp",categoriesTitle:"Quản lý Danh mục động",logsTitle:"Nhật ký Audit Log",trashTitle:"Thùng rác (30 ngày)"},chatbot:{fabLabel:"Trợ lý tìm việc AI",title:"Trợ lý JobWeb AI",statusOnline:"Trực tuyến · Sẵn sàng hỗ trợ",statusFallback:"Chế độ tra cứu nhanh",newChat:"Cuộc trò chuyện mới",historyTitle:"Lịch sử trò chuyện",historyEmpty:"Chưa có cuộc trò chuyện nào được lưu.",historyLoading:"Đang tải lịch sử...",deleteSession:"Xóa phiên trò chuyện",close:"Đóng trợ lý",welcomeTitle:"Xin chào! Mình là Trợ lý tìm việc AI",welcomeDesc:"Hãy mô tả công việc bạn đang tìm bằng tiếng Việt hoặc tiếng Anh (vị trí, địa điểm, mức lương, hình thức làm việc...).",inputPlaceholder:"VD: Tìm việc Java ở Hà Nội lương trên 25 triệu...",sendAria:"Gửi tin nhắn",thinking:"Đang tìm kiếm việc làm phù hợp...",viewDetail:"Xem chi tiết",viewAllMatches:"Xem tất cả {count} việc làm trên cổng tìm kiếm",applyFiltersBtn:"Mở bộ lọc trên trang tìm kiếm",errorDefault:"Không thể kết nối Trợ lý AI lúc này. Vui lòng thử lại sau.",rateLimited:"Bạn đang gửi yêu cầu quá nhanh. Vui lòng đợi một lát rồi thử lại.",quickPrompts:["Tìm việc Java hoặc Backend tại Hà Nội lương trên 25 triệu","Tìm vị trí thực tập hoặc chưa yêu cầu kinh nghiệm","Việc làm Hybrid hoặc làm việc từ xa đang tuyển","Hiện có bao nhiêu tin tuyển dụng đang mở trên JobWeb?"],seekerQuickPrompts:["Gợi ý việc làm phù hợp với CV mặc định của tôi","Kiểm tra trạng thái hồ sơ ứng tuyển của tôi","Tìm việc Java hoặc Backend tại Hà Nội lương trên 25 triệu","Việc làm Hybrid hoặc làm việc từ xa đang tuyển"]}},qa={common:{loading:"Loading data...",processing:"Processing...",saving:"Saving...",uploading:"Uploading...",exporting:"Exporting...",cancel:"Cancel",close:"Close",confirm:"Confirm",saveChanges:"Save Changes",retry:"Try Again",refresh:"Refresh",reset:"Reset",apply:"Apply",search:"Search",edit:"Edit",delete:"Delete",view:"View",all:"All",noData:"No data available",notUpdated:"Not updated yet.",loadErrorTitle:"Unable to load data",loadErrorMsg:"A server connection error occurred. Please try again.",networkError:"Unable to connect to the server. Please check your network and try again.",unknownError:"An unexpected error occurred.",sessionExpired:"Your session has expired. Please sign in again.",forbidden:"You do not have permission to perform this action.",notFound:"The requested resource was not found.",accountLocked:"Account temporarily locked due to too many failed login attempts.",serverError:"A system error occurred. Please try again later.",closeDialog:"Close dialog",confirmTitle:"Confirm Action",confirmMessage:"Are you sure you want to continue?",reasonTitle:"Provide a Reason",reasonDescription:"Please provide a clear reason. This will be recorded in the system audit log.",reasonLabel:"Reason",reasonPlaceholder:"Enter detailed reason...",reasonRequired:"Please enter a reason before confirming.",reasonMinLength:"Reason must be at least {min} characters.",totalRecords:"Total {total} records",showingRecords:"Showing {start}–{end} of {total} records",paginationAria:"Pagination",prevPage:"Previous page",nextPage:"Next page",emptyTableTitle:"No matching records found",emptyTableDesc:"Try adjusting your filters or adding new data.",switchLanguage:"Switch to Vietnamese (VI)",langCode:"EN",byActor:"by",actions:"Actions",status:"Status",createdAt:"Created",updatedAt:"Updated",negotiable:"Negotiable",millionUnit:"M VND",salaryFrom:"From {min}M VND",salaryTo:"Up to {max}M VND",salaryRange:"{min} – {max}M VND",salarySingle:"{val}M VND",clearFilter:"Clear filter",openOptions:"Toggle suggestions",noMatchingOptions:"No preset match — press Search to filter freely"},roles:{SEEKER:"Job Seeker",EMPLOYER:"Employer",ADMIN:"Administrator",GUEST:"Guest"},gender:{Nam:"Male",Nữ:"Female",Khác:"Other"},jobStatus:{DRAFT:"Draft",PENDING:"Pending Review",APPROVED:"Open",REJECTED:"Rejected",HIDDEN:"Hidden",CLOSED:"Closed"},appStatus:{SUBMITTED:"Submitted",REVIEWING:"Reviewing",ACCEPTED:"Shortlisted",INTERVIEW:"Interview",REJECTED:"Rejected",WITHDRAWN:"Withdrawn"},verificationStatus:{PENDING:"Pending Verification",VERIFIED:"Verified",REJECTED:"Rejected"},nav:{mainAria:"Main navigation",workspaceAria:"Workspace navigation",openMenu:"Open navigation menu",openSidebar:"Open navigation sidebar",closeSidebar:"Close navigation sidebar",jobs:"Jobs",myCvs:"My CVs",savedJobs:"Saved Jobs",myApplications:"Applications",profile:"Profile",trash:"Trash",trash30:"Trash (30 days)",employerWorkspace:"Employer Portal",adminWorkspace:"Admin Console",backToPortal:"Back to Job Portal",notifications:"Notifications",changePassword:"Change Password",logout:"Sign Out",login:"Sign In",register:"Sign Up",registerAccount:"Create Account",employerSectionRecruitment:"Recruitment",employerJobs:"Job Postings",employerCandidates:"Candidates",employerTalents:"Talent Pool",employerSectionCompany:"Company",employerCompany:"Company Profile",adminSectionAnalytics:"Overview & Analytics",adminStats:"System Analytics",adminLogs:"Audit Logs",adminSectionGovernance:"Governance & Moderation",adminModeration:"Job Moderation",adminUsers:"Users",adminEmployers:"Employers",adminCategories:"Categories",footerTagline:"Production-Ready Job Search & Recruitment Platform",footerBuild:"Slate & Corporate Blue Design System · Production Build",forbiddenGuest:"Please sign in to access this area.",forbiddenRole:"You do not have permission to access this area."},accountMenu:{menuAria:"Account menu",seekerProfileGroup:"Profile & JobWeb CV",myProfile:"My Profile",manageCvs:"Manage My CVs",createCv:"Create CV",seekerJobsGroup:"Job Management",jobsForYou:"Jobs for You",newBadge:"New",appliedJobs:"Applied Jobs",savedJobs:"Saved Jobs",personalTrash:"Personal Trash",empRecruitGroup:"Recruitment",empCompanyGroup:"Company Profile",notificationsSupport:"Support & Notifications",accountSecurity:"Account & Security",switchAccount:"Switch Account"},notifications:{drawerAria:"Notifications drawer",title:"Notifications",unreadCount:"{count} unread",unreadLabel:"Unread",markAllRead:"Mark all as read",closeAria:"Close notifications drawer",emptyTitle:"No notifications yet",emptyDesc:"All updates on applications, interview schedules, and moderation will appear here.",loadError:"Unable to load notifications",markAllSuccess:"All notifications marked as read.",markAllError:"Unable to update notification status."},auth:{loginTitle:"Sign In to JobWeb",loginIdentifierLabel:"Email, Phone Number, or Username",loginIdentifierPlaceholder:"e.g. uv@demo.vn or 0900000003",passwordLabel:"Password",rememberMe:"Remember me (7 days)",loginSubmit:"Sign In",loggingIn:"Signing in...",noAccount:"Don't have an account?",registerNow:"Sign up now",registerTitle:"Create a JobWeb Account",roleLabel:"Account Type",roleSeeker:"Job Seeker",roleEmployer:"Employer",usernameLabel:"Username",fullNameLabel:"Full Name",companyNameLabel:"Company Name",taxCodeLabel:"Tax Code",emailLabel:"Email",phoneLabel:"Phone Number",confirmPasswordLabel:"Confirm Password",registerSubmit:"Create Account",registering:"Creating account...",hasAccount:"Already have an account?",loginNow:"Sign in now",changePasswordTitle:"Change Password",currentPasswordLabel:"Current Password",newPasswordLabel:"New Password",confirmNewPasswordLabel:"Confirm New Password",changePasswordSubmit:"Update Password",logoutSuccess:"You have been signed out."},home:{heroEyebrow:"JobWeb · Production Recruitment Portal",heroTitle:"Find career opportunities tailored to you",heroSub:"Discover moderated job openings from verified employers nationwide.",statOpenJobs:"Open Positions",statCompanies:"Hiring Companies",statNew7Days:"New in Last 7 Days",statIndustries:"Active Industries",searchAria:"Search and filter jobs",keywordPlaceholder:"Search by job title, skill, description, or company name...",keywordAria:"Job search keyword",locationLabel:"Location",allLocations:"All locations",industryLabel:"Industry",allIndustries:"All industries",workTypeLabel:"Work Type",allWorkTypes:"All work types",experienceLabel:"Experience",allExperiences:"All experience levels",salaryLabel:"Salary Range",allSalaries:"All salaries",levelLabel:"Job Level",allLevels:"All levels",sortLabel:"Sort by:",sortAria:"Sort results",sortNewest:"Newest",sortSalaryDesc:"Salary: High to Low",sortSalaryAsc:"Salary: Low to High",sortDeadline:"Closing Soon",resetFilters:"Reset Filters",loadingJobs:"Loading job listings...",foundJobs:"Found {total} open jobs",activeFilters:"{count} active filters",emptyTitle:"No matching jobs found",emptyDescFiltered:"No job postings match your current filters. Try a different keyword or reset filters.",emptyDescDefault:"There are currently no open job postings. Please check back later.",loadErrorSummary:"Failed to load job listings",loadErrorTitle:"Unable to load job listings",expiredBadge:"Expired",deadlinePrefix:"Deadline:",viewsSuffix:"views",savedBtn:"Saved",saveBtn:"Save",unsaveTitle:"Remove from saved jobs",saveTitle:"Save job",viewDetail:"View Details",verifiedCompanyTitle:"Verified employer",companyFallback:"Employer",loginToSave:"Please sign in with a Job Seeker account to save jobs.",seekerOnlySave:"Only Job Seeker accounts can save jobs.",unsaveSuccess:"Removed from saved jobs.",saveSuccess:"Job saved to your list.",saveError:"Unable to update saved status."},cv:{pageTitle:"My CVs",pageSubtitle:"Create online CVs with 4 print-ready A4 templates or upload PDF/DOC/DOCX files for quick applications.",uploadBtn:"Upload PDF/DOCX",createBtn:"Create Online CV",emptyTitle:"You have no CVs yet",emptyDesc:"Create a professional online CV with 4 A4 templates or upload an existing PDF/DOCX resume.",emptyCta:"Create Online CV Now",loadErrorTitle:"Unable to load your CVs",onlineBadge:"Online CV",uploadBadge:"Uploaded File",defaultBadge:"Default",publicBadge:"Open to Work",privateBadge:"Private",activeAppsBadge:"{count} active applications",previewAndPrint:"Preview & Print A4",editBtn:"Edit",viewDownloadFile:"View / Download",replaceFile:"Replace File",setDefault:"Set Default",turnOffPublic:"Set Private",turnOnPublic:"Open to Work",tplBasic:"Classic",tplBasicDesc:"Clean and structured",tplVibrant:"Vibrant",tplVibrantDesc:"Bold blue header",tplNature:"Nature",tplNatureDesc:"Fresh two-column",tplElegant:"Elegant",tplElegantDesc:"Minimalist & refined",previewTitle:"CV Preview — {title}",chooseTemplate:"Template:",saveTemplate:"Save Template",printPdfA4:"Print / Export PDF (A4)",printPdf:"Print / Export PDF",secObjective:"Career Objective",secExperience:"Work Experience",secEducation:"Education",secSkills:"Professional Skills",secSkillsShort:"Skills",secContact:"Contact",snapshotSuffix:"(Application Snapshot)",snapshotMissing:"CV snapshot data is unavailable.",snapshotFileUnavailable:"Attached CV file is no longer available.",avatarLabel:"CV Portrait Photo",chooseAvatar:"Choose Photo",removeAvatar:"Remove Photo",avatarHint:"JPG, PNG, or WebP format. Maximum 3MB.",avatarTypeError:"Only JPG, PNG, or WebP images are allowed.",avatarSizeError:"Image size must not exceed 3MB.",avatarPending:"New photo will be uploaded on save",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",dobLabel:"Date of Birth",dobPastError:"Date of birth must be in the past."},applications:{interviewBoxTitle:"Interview Schedule",interviewTime:"Date & Time",interviewLocation:"Location / Link",timelineEmpty:"No status history recorded yet."},adminStats:{pageTitle:"System Analytics",heading:"System Analytics & Reports",subtitle:"Monitor platform KPIs, acceptance & interview rates, 12-month trends, and export CSV / PDF reports.",printPdf:"Print PDF",exportCsv:"Export CSV (Excel)",periodLabel:"Quick Period",period7D:"Last 7 days",period30D:"Last 30 days",period90D:"Last 90 days",period12M:"Last 12 months",periodThisMonth:"This month",periodThisQuarter:"This quarter",periodThisYear:"This year",periodLastYear:"Last year",periodAll:"All time",fromDateLabel:"From date (optional)",toDateLabel:"To date (optional)",overviewTitle:"System Overview",overviewSub:"Recruitment activity & application processing summary ({from} → {to}).",activeJobRateLabel:"Active Job Posting Rate",activeJobRateSub:"{active}/{total} jobs",interviewRateLabel:"Interview Invitation Rate",interviewRateSub:"{interview}/{total} apps",avgAppsLabel:"Avg. Applications per Job",avgAppsSub:"apps / job",monthlyActivityTitle:"Monthly Recruitment Activity",seriesJobsPosted:"Jobs Posted",seriesJobsApproved:"Approved Jobs",seriesAppsSubmitted:"Applications",seriesAppsAccepted:"Shortlisted",seriesAppsInterview:"Interviews",seriesSeekers:"Job Seekers",seriesEmployers:"Employers",detailSectionTitle:"Interactive Metric Breakdown",detailSectionSub:"Click any KPI card below to open its dedicated analytics tab.",viewDetailHint:"Details →",backToOverview:"Back to overview",detailHeading:"Detailed Analytics",detailSub:"Deep-dive analysis for: {metric}",dataCategoryLabel:"Data Category",catAll:"All",catUsers:"Users",catJobs:"Job Postings",catApplications:"Applications",catConversion:"Acceptance / Interview Rate",tabUsersBarTitle:"Monthly User Growth",tabUsersPieTitle:"Account Role Distribution",tabUsersPieCenter:"Accounts",tabJobsBarTitle:"Monthly Job Postings",tabJobsPieTitle:"Job Status Breakdown",tabAppsBarTitle:"Monthly Applications & Interviews",tabAppsPieTitle:"Application Status Breakdown",tabConvBarTitle:"Monthly Application Conversion Funnel",tabConvPieTitle:"Acceptance & Interview Breakdown",kpiUsers:"Total New Users",kpiUsersSub:"{seekers} Seekers · {employers} Employers ({verified} verified)",kpiJobs:"Total Job Postings",kpiJobsSub:"{approved} open · {pending} pending",kpiApps:"Total Applications",kpiAppsSub:"{accepted} shortlisted · {interview} interviews",kpiRates:"Acceptance / Interview Rate",kpiRatesSub:"Range: {from} → {to}",trendTitle:"12-Month Jobs & Applications Trend",trendUnit:"Unit: monthly record count",jobBreakdownTitle:"Job Status Breakdown",jobBreakdownCenter:"Jobs",appBreakdownTitle:"Application Status Breakdown",appBreakdownCenter:"Applications",invalidFromDate:"Start date cannot be later than end date.",invalidToDate:"End date must be on or after start date.",loadErrorTitle:"Unable to load analytics data",exportSuccess:"Downloaded UTF-8 CSV report for Excel.",exportError:"Unable to export CSV statistics."},adminUsers:{pageTitle:"User Management",subtitle:"Search, edit, lock/unlock, and soft-delete user accounts across the platform (automatically logged).",searchPlaceholder:"Search by username, email, phone, full name, company...",allRoles:"All roles",allStatuses:"All statuses",statusActive:"Active",statusLocked:"Locked",colAccount:"Account",colRole:"Role",colStatus:"Status",colCreatedAt:"Created At",currentLoginBadge:"Current Session",lockBtn:"Lock",unlockBtn:"Unlock",softDeleteTitle:"Move to Trash (30 days)",emptyTitle:"No matching accounts found",emptyDesc:"Try adjusting your keyword or role/status filters.",loadErrorTitle:"Unable to load user list",editModalTitle:"Edit Account — {username}",emailLabel:"Email",phoneLabel:"Phone Number",fullNameLabel:"Full Name",companyNameLabel:"Company Name",representativeLabel:"Representative",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",dobLabel:"Date of Birth",addressLabel:"Address",reasonLabel:"Note / Update Reason (Audit Log)",reasonPlaceholder:"e.g. Assisted user in updating contact details",emailRequired:"Email is required.",phoneRequired:"Phone number is required.",dobPastError:"Date of birth must be in the past.",updateSuccess:"Account details updated.",updateError:"Unable to update account."},profile:{pageTitle:"My Profile",pageSubtitle:"Update your contact details, profile photo, and education/experience summary.",personalInfo:"Personal Information",chooseAvatar:"Choose Avatar",avatarHint:"JPG, PNG, or WebP format. Maximum 3MB.",avatarPendingBadge:"New photo selected — click Save Changes to upload",dobLabel:"Date of Birth",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",addressLabel:"Address",educationSummary:"Education Summary",experienceSummary:"Experience Summary",updateSuccess:"Profile updated successfully."},pages:{savedTitle:"Saved Jobs",appsTitle:"My Applications",companyTitle:"Company Profile",employerJobsTitle:"Job Postings",candidatesTitle:"Candidate Applications",talentsTitle:"Public Talent Pool",moderationTitle:"Job Moderation",employersTitle:"Employer Management",categoriesTitle:"Dynamic Categories",logsTitle:"Audit Logs",trashTitle:"Trash (30 days)"},chatbot:{fabLabel:"AI Job Assistant",title:"JobWeb AI Assistant",statusOnline:"Online · Ready to help",statusFallback:"Quick search mode",newChat:"New conversation",historyTitle:"Chat history",historyEmpty:"No saved conversations yet.",historyLoading:"Loading history...",deleteSession:"Delete conversation",close:"Close assistant",welcomeTitle:"Hi! I am your AI Job Assistant",welcomeDesc:"Describe the job you are looking for in natural language (role, city, salary range, work type...).",inputPlaceholder:"e.g. Find Java jobs in Hanoi above 25M...",sendAria:"Send message",thinking:"Searching matching open jobs...",viewDetail:"View details",viewAllMatches:"View all {count} jobs on the job portal",applyFiltersBtn:"Open filters on job portal",errorDefault:"Unable to reach AI Assistant right now. Please try again shortly.",rateLimited:"You are sending messages too quickly. Please wait a moment and try again.",quickPrompts:["Find Java or Backend jobs in Hanoi above 25M","Show internship or fresher positions","Open Hybrid or Remote jobs currently hiring","How many open jobs are currently on JobWeb?"],seekerQuickPrompts:["Suggest open jobs matching my default CV","Check my submitted application statuses and interviews","Find Java or Backend jobs in Hanoi above 25M","Open Hybrid or Remote jobs currently hiring"]}},fe="jobweb_lang",sa=Object.freeze(["vi","en"]),ye=Object.freeze({vi:Ha,en:qa}),Oa=Object.freeze({"công nghệ thông tin":"Information Technology","tài chính - ngân hàng":"Finance & Banking","thiết kế & sản phẩm":"Design & Product","marketing & truyền thông":"Marketing & Communications","hà nội":"Hanoi","tp. hồ chí minh":"Ho Chi Minh City","đà nẵng":"Da Nang","làm việc từ xa":"Remote","toàn thời gian":"Full-time","bán thời gian":"Part-time",hybrid:"Hybrid","thực tập":"Internship","thực tập sinh":"Intern","nhân viên (junior)":"Junior","chuyên viên (middle)":"Middle","trưởng nhóm (senior)":"Senior","không yêu cầu":"No experience required","chưa yêu cầu":"No experience required","dưới 1 năm":"Under 1 year","1-2 năm":"1-2 years","2 năm":"2 years","2-3 năm":"2-3 years","3-5 năm":"3-5 years","trên 5 năm":"Over 5 years","dưới 10 triệu":"Under 10M VND","10 - 20 triệu":"10M - 20M VND","20 - 30 triệu":"20M - 30M VND","30 - 50 triệu":"30M - 50M VND","trên 50 triệu":"Over 50M VND"});function Ba(){if(typeof document>"u"||!document.cookie)return"vi";const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(`${fe}=`));if(!t)return"vi";const a=decodeURIComponent(t.slice(fe.length+1)).toLowerCase();return sa.includes(a)?a:"vi"}function Ua(t){typeof document>"u"||(document.cookie=`${fe}=${encodeURIComponent(t)}; path=/; max-age=31536000; SameSite=Lax`)}let $t=Ba();const $e=new Set;function ia(){typeof document<"u"&&document.documentElement&&(document.documentElement.lang=$t)}ia();function xe(t,a){if(!t||!a)return;const n=String(a).split(".");let o=t;for(const s of n)if(o&&typeof o=="object"&&s in o)o=o[s];else return;return typeof o=="string"?o:void 0}function xt(){return $t}function ja(t){const a=String(t).toLowerCase();return!sa.includes(a)||a===$t||($t=a,Ua($t),ia(),$e.forEach(n=>{try{n($t)}catch{}})),$t}function oa(){return ja($t==="vi"?"en":"vi")}function ra(t){return $e.add(t),()=>$e.delete(t)}function i(t,a=null){const n=xe(ye[$t],t)??xe(ye.vi,t)??t;return!a||typeof a!="object"?n:n.replace(/\{([a-zA-Z0-9_]+)\}/g,(o,s)=>a[s]!==void 0&&a[s]!==null?String(a[s]):"")}function Ct(t){if(!t)return"";if($t==="vi")return String(t);const a=String(t).trim().toLowerCase();return Oa[a]||String(t)}function It(t){return i(`roles.${t||"GUEST"}`)}function la(t){return i(`appStatus.${t}`)}function Mt(t){var a;return t?xe((a=ye[$t])==null?void 0:a.gender,t)||String(t):""}const Fa={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function e(t){return t==null?"":String(t).replace(/[&<>"']/g,a=>Fa[a])}function wt(t){if(!t||typeof t!="string")return"";const a=t.trim();if(!a)return"";if(a.startsWith("/uploads/")&&!a.includes(".."))return a;try{const n=new URL(a,window.location.origin);if(n.protocol==="http:"||n.protocol==="https:")return n.href}catch{return""}return""}function G(t,a=document){return a.querySelector(t)}function Zt(t,a=document){return Array.from(a.querySelectorAll(t))}function tt(t,a,n,o){const s=r=>{const p=r.target;if(!(p instanceof Element))return;const c=p.closest(n);c&&(t instanceof Node&&!t.contains(c)||o(r,c))};return t.addEventListener(a,s),()=>t.removeEventListener(a,s)}function Y(t={}){const a=typeof t=="number"?{variant:"lines",count:t}:t||{},{variant:n="cards",count:o=3}=a,s=Array.from({length:Math.max(1,Number(o)||3)});return n==="table"?`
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
        ${s.map((r,p)=>`<div class="skeleton ${p===0?"skeleton-title":"skeleton-line"}"></div>`).join("")}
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
  `}function Et({iconName:t="inbox",title:a=i("common.noData"),description:n="",ctaLabel:o="",ctaAction:s=""}={}){return`
    <div class="state-box" role="status">
      <div class="state-icon">${g(t,"icon-lg")}</div>
      <div class="state-title">${e(a)}</div>
      ${n?`<p class="state-description">${e(n)}</p>`:""}
      ${o?`<div class="state-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="${e(s)}">
                ${e(o)}
              </button>
            </div>`:""}
    </div>
  `}function lt({title:t=i("common.loadErrorTitle"),message:a=i("common.loadErrorMsg"),retryAction:n="retry",retryAttr:o="",retryLabel:s=i("common.retry")}={}){const r=typeof o=="string"?o.trim():"",p=/^data-[a-z0-9-]+="[a-z0-9_-]+"$/i.test(r)?r:`data-action="${e(n)}"`;return`
    <div class="state-box state-box-error" role="alert">
      <div class="state-icon">${g("alertCircle","icon-lg")}</div>
      <div class="state-title">${e(t)}</div>
      <p class="state-description">${e(a)}</p>
      <div class="state-actions">
        <button type="button" class="btn btn-secondary btn-sm" ${p}>
          ${g("refreshCw","icon-sm")}
          <span>${e(s)}</span>
        </button>
      </div>
    </div>
  `}function et(t,a,n=i("common.processing")){t&&(a?(t.dataset.originalHtml||(t.dataset.originalHtml=t.innerHTML),t.disabled=!0,t.setAttribute("aria-busy","true"),t.innerHTML=`<span class="btn-spinner" aria-hidden="true"></span><span>${e(n)}</span>`):(t.disabled=!1,t.removeAttribute("aria-busy"),t.dataset.originalHtml&&(t.innerHTML=t.dataset.originalHtml,delete t.dataset.originalHtml)))}function mt(t){Zt(".is-invalid",t).forEach(a=>a.classList.remove("is-invalid")),Zt(".form-error",t).forEach(a=>{a.textContent=""})}function st(t,a){mt(t),Object.entries(a||{}).forEach(([n,o])=>{const s=t.querySelector(`[name="${CSS.escape(n)}"]`);s&&s.classList.add("is-invalid");const r=t.querySelector(`[data-error-for="${CSS.escape(n)}"]`);r&&(r.textContent=o,r.classList.remove("hidden"))})}const ca="/api/v1";class vt extends Error{constructor(a,n,o=null,s=null){super(n||i("common.unknownError")),this.name="ApiError",this.status=a,this.errors=o,this.payload=s}}let da=()=>null,pa=()=>{},ua=()=>{},zt=null;function Ja({getToken:t,setToken:a,onUnauthorized:n}){da=t,pa=a,ua=n}async function ma(){return zt||(zt=(async()=>{try{const t=await fetch(`${ca}/auth/refresh`,{method:"POST",credentials:"include",headers:{Accept:"application/json"}});if(!t.ok)return null;const a=await ha(t),n=(a==null?void 0:a.data)||null,o=(n==null?void 0:n.accessToken)||null;return o&&pa(o,(n==null?void 0:n.user)||null),o}catch{return null}finally{zt=null}})(),zt)}async function ha(t){if(!(t.headers.get("content-type")||"").includes("application/json"))return null;try{return await t.json()}catch{return null}}function Ka(t,a){const n=t.startsWith("http")?t:`${ca}${t.startsWith("/")?t:`/${t}`}`;if(!a||typeof a!="object")return n;const o=new URLSearchParams;Object.entries(a).forEach(([r,p])=>{p!=null&&p!==""&&o.append(r,String(p))});const s=o.toString();return s?`${n}${n.includes("?")?"&":"?"}${s}`:n}async function Jt(t,a={}){const{method:n="GET",body:o,params:s,headers:r={},skipAuth:p=!1,_retried:c=!1}=a,k=Ka(t,s),w={Accept:"application/json","Accept-Language":xt(),...r};if(!p){const b=da();b&&(w.Authorization=`Bearer ${b}`)}let T;o!=null&&(o instanceof FormData?T=o:(w["Content-Type"]="application/json",T=JSON.stringify(o)));let v;try{v=await fetch(k,{method:n,headers:w,body:T,credentials:"include"})}catch{throw new vt(0,i("common.networkError"))}if(v.status===401&&!c&&!p&&!t.includes("/auth/login")&&!t.includes("/auth/refresh")){if(await ma())return Jt(t,{...a,_retried:!0});ua()}const x=await ha(v);if(!v.ok){const b=(x==null?void 0:x.message)||(v.status===401?i("common.sessionExpired"):v.status===403?i("common.forbidden"):v.status===404?i("common.notFound"):v.status===423?i("common.accountLocked"):i("common.serverError"));throw new vt(v.status,b,(x==null?void 0:x.errors)||null,x)}return{data:x&&"data"in x?x.data:x,meta:(x==null?void 0:x.meta)||null,message:(x==null?void 0:x.message)||""}}const j={get:(t,a,n={})=>Jt(t,{...n,method:"GET",params:a}),post:(t,a,n={})=>Jt(t,{...n,method:"POST",body:a}),put:(t,a,n={})=>Jt(t,{...n,method:"PUT",body:a}),patch:(t,a,n={})=>Jt(t,{...n,method:"PATCH",body:a}),delete:(t,a={})=>Jt(t,{...a,method:"DELETE"})},I=Object.freeze({GUEST:"GUEST",SEEKER:"SEEKER",EMPLOYER:"EMPLOYER",ADMIN:"ADMIN"}),rt={user:null,accessToken:null,initialized:!1},ke=new Set;function pe(){const t=nt();ke.forEach(a=>{try{a(t)}catch{}})}function nt(){var t;return{user:rt.user,accessToken:rt.accessToken,role:((t=rt.user)==null?void 0:t.role)||I.GUEST,isAuthenticated:!!(rt.user&&rt.accessToken),initialized:rt.initialized}}function Ga(){var t;return((t=rt.user)==null?void 0:t.role)||I.GUEST}function Ee(t,a=rt.user){rt.accessToken=t||null,rt.user=a||null,rt.initialized=!0,pe()}function ga(t){rt.user&&(rt.user={...rt.user,...t},pe())}function Se(){rt.accessToken=null,rt.user=null,rt.initialized=!0,pe()}function Wa(t){return ke.add(t),()=>ke.delete(t)}async function za(){return rt.initialized||(await ma(),rt.initialized=!0,pe()),nt()}function ba(t){switch(t){case I.ADMIN:return"/admin/stats";case I.EMPLOYER:return"/employer/jobs";case I.SEEKER:return"/";default:return"/"}}Ja({getToken:()=>rt.accessToken,setToken:(t,a)=>Ee(t,a||rt.user),onUnauthorized:()=>Se()});function _a(t){const a=[],n=t.replace(/\/+$/,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/:([a-zA-Z0-9_]+)/g,(s,r)=>(a.push(r),"([^/]+)"));return{regex:new RegExp(`^${n||"/"}$`),paramNames:a}}function Xa(t){const a=(t||"#/").replace(/^#/,""),[n="/",o=""]=a.split("?"),s=n.startsWith("/")?n:`/${n}`;return{path:s.length>1?s.replace(/\/+$/,""):s,query:new URLSearchParams(o)}}function Ya({routes:t=[],onNotFound:a,onForbidden:n}={}){const o=t.map(v=>({...v,..._a(v.path)}));let s=null,r="/";function p(v){for(const x of o){const b=x.regex.exec(v);if(b){const m={};return x.paramNames.forEach((l,f)=>{m[l]=decodeURIComponent(b[f+1])}),{route:x,params:m}}}return null}function c(v,{replace:x=!1}={}){const b=String(v||"/").replace(/^#/,""),m=`#${b.startsWith("/")?b:`/${b}`}`;if(window.location.hash===m){k();return}x?window.location.replace(m):window.location.hash=m}function k(){if(typeof s=="function"){try{s()}catch{}s=null}const{path:v,query:x}=Xa(window.location.hash);r=v;const b=p(v);if(!b){a?s=a({path:v,query:x,navigate:c})||null:c("/",{replace:!0});return}const{route:m,params:l}=b,f=Ga();if(!(m.roles||[I.GUEST,I.SEEKER,I.EMPLOYER,I.ADMIN]).includes(f)){n&&n({route:m,role:f,path:v,navigate:c});const h=ba(f);h!==v&&c(h,{replace:!0});return}const u=m.render({path:v,params:l,query:x,role:f,route:m,navigate:c});typeof u=="function"&&(s=u)}function w(){window.addEventListener("hashchange",k),window.location.hash||window.location.replace("#/"),k()}function T(){window.removeEventListener("hashchange",k)}return{start:w,stop:T,navigate:c,resolve:k,getCurrentPath:()=>r}}const Ie={success:{iconName:"checkCircle",defaultTitle:"Thành công"},error:{iconName:"alertCircle",defaultTitle:"Có lỗi xảy ra"},warning:{iconName:"alertTriangle",defaultTitle:"Lưu ý"},info:{iconName:"info",defaultTitle:"Thông báo"}};function Qa(){let t=document.getElementById("toast-root");return t||(t=document.createElement("div"),t.id="toast-root",t.className="toast-container",t.setAttribute("aria-live","polite"),t.setAttribute("aria-atomic","true"),document.body.appendChild(t)),t}function se({type:t="info",title:a,message:n,duration:o=4e3}={}){const s=Qa(),r=Ie[t]||Ie.info,p=document.createElement("div");p.className=`toast toast-${t}`,p.setAttribute("role",t==="error"?"alert":"status"),p.innerHTML=`
    <span class="toast-icon">${g(r.iconName)}</span>
    <div class="toast-body">
      <div class="toast-title">${e(a||r.defaultTitle)}</div>
      ${n?`<div class="toast-message">${e(n)}</div>`:""}
    </div>
    <button type="button" class="toast-close" aria-label="Đóng thông báo">
      ${g("x","icon-sm")}
    </button>
  `;let c=null;const k=()=>{c&&clearTimeout(c),p.remove()},w=p.querySelector(".toast-close");return w&&w.addEventListener("click",k),s.appendChild(p),o>0&&(c=setTimeout(k,o)),k}const H={success:(t,a)=>se({type:"success",title:a,message:t}),error:(t,a)=>se({type:"error",title:a,message:t}),warning:(t,a)=>se({type:"warning",title:a,message:t}),info:(t,a)=>se({type:"info",title:a,message:t})};function Za(t){return t?t.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"U"}function va(t,a="U"){const n=wt(t==null?void 0:t.avatarUrl);return n?`<span class="user-avatar has-img"><img src="${e(n)}" alt="${e(a)}" /></span>`:`<span class="user-avatar">${e(Za(a))}</span>`}function tn(t){return t===I.EMPLOYER?[{type:"group",id:"emp-recruit",iconName:"briefcase",label:i("accountMenu.empRecruitGroup"),expanded:!0,children:[{path:"/employer/jobs",label:i("nav.employerJobs")},{path:"/employer/candidates",label:i("nav.employerCandidates")},{path:"/employer/talents",label:i("nav.employerTalents")}]},{type:"group",id:"emp-company",iconName:"building",label:i("accountMenu.empCompanyGroup"),expanded:!0,children:[{path:"/employer/company",label:i("nav.employerCompany")},{path:"/trash",label:i("nav.trash30")}]}]:t===I.ADMIN?[{type:"group",id:"admin-analytics",iconName:"barChart",label:i("nav.adminSectionAnalytics"),expanded:!0,children:[{path:"/admin/stats",label:i("nav.adminStats")},{path:"/admin/logs",label:i("nav.adminLogs")}]},{type:"group",id:"admin-gov",iconName:"shield",label:i("nav.adminSectionGovernance"),expanded:!0,children:[{path:"/admin/moderation",label:i("nav.adminModeration")},{path:"/admin/users",label:i("nav.adminUsers")},{path:"/admin/employers",label:i("nav.adminEmployers")},{path:"/admin/categories",label:i("nav.adminCategories")},{path:"/trash",label:i("nav.trash30")}]}]:[{type:"group",id:"seeker-profile",iconName:"fileText",label:i("accountMenu.seekerProfileGroup"),expanded:!0,children:[{path:"/seeker/profile",label:i("accountMenu.myProfile")},{path:"/seeker/cvs",label:i("accountMenu.manageCvs")}]},{type:"link",path:"/seeker/cvs?action=create",iconName:"edit",label:i("accountMenu.createCv")},{type:"group",id:"seeker-jobs",iconName:"briefcase",label:i("accountMenu.seekerJobsGroup"),expanded:!0,children:[{path:"/",label:i("accountMenu.jobsForYou"),badge:i("accountMenu.newBadge")},{path:"/seeker/applications",label:i("accountMenu.appliedJobs")},{path:"/seeker/saved",label:i("accountMenu.savedJobs")},{path:"/trash",label:i("accountMenu.personalTrash")}]}]}function fa(t,a,{prefix:n="dt"}={}){const s=tn(t).map(p=>{if(p.type==="link"){const T=a===p.path.split("?")[0]&&p.path.indexOf("?")===-1;return`
          <a
            href="#${e(p.path)}"
            class="acc-item acc-item-top ${T?"is-active":""}"
            data-acc-nav="${e(p.path)}"
          >
            <span class="acc-item-ic">${g(p.iconName,"icon-sm")}</span>
            <span class="acc-item-tx">${e(p.label)}</span>
          </a>
        `}const c=`${n}-acc-grp-${p.id}`,k=p.children.some(T=>T.path===a),w=p.expanded||k;return`
        <div class="acc-group ${w?"is-open":""}" data-acc-group="${e(c)}">
          <button
            type="button"
            class="acc-group-btn"
            data-acc-group-toggle="${e(c)}"
            aria-expanded="${w?"true":"false"}"
            aria-controls="${e(c)}"
          >
            <span class="acc-item-ic">${g(p.iconName,"icon-sm")}</span>
            <span class="acc-item-tx">${e(p.label)}</span>
            <span class="acc-group-caret">${g("chevronDown","icon-sm")}</span>
          </button>
          <ul class="acc-sublist" id="${e(c)}" ${w?"":"hidden"}>
            ${p.children.map(T=>`
              <li>
                <a
                  href="#${e(T.path)}"
                  class="acc-subitem ${a===T.path?"is-active":""}"
                  data-acc-nav="${e(T.path)}"
                >
                  <span class="acc-dot" aria-hidden="true"></span>
                  <span>${e(T.label)}</span>
                  ${T.badge?`<span class="acc-new-badge">${e(T.badge)}</span>`:""}
                </a>
              </li>
            `).join("")}
          </ul>
        </div>
      `}).join(""),r=`
    <div class="acc-divider"></div>
    <button type="button" class="acc-item acc-item-top" data-acc-action="notifications">
      <span class="acc-item-ic">${g("bell","icon-sm")}</span>
      <span class="acc-item-tx">${e(i("accountMenu.notificationsSupport"))}</span>
      <span class="acc-unread-pill" data-notif-badge hidden></span>
    </button>
    <button type="button" class="acc-item acc-item-top" data-acc-action="change-password">
      <span class="acc-item-ic">${g("key","icon-sm")}</span>
      <span class="acc-item-tx">${e(i("accountMenu.accountSecurity"))}</span>
    </button>
    <button type="button" class="acc-item acc-item-top" data-acc-action="switch-account">
      <span class="acc-item-ic">${g("userPlus","icon-sm")}</span>
      <span class="acc-item-tx">${e(i("accountMenu.switchAccount"))}</span>
    </button>
    <button type="button" class="acc-item acc-item-top acc-item-danger" data-acc-action="logout">
      <span class="acc-item-ic">${g("logOut","icon-sm")}</span>
      <span class="acc-item-tx">${e(i("nav.logout"))}</span>
    </button>
  `;return`${s}${r}`}function ya({user:t,role:a,activePath:n="/"}={}){const o=(t==null?void 0:t.fullName)||(t==null?void 0:t.username)||It(a);return`
    <div class="acc-menu-wrap" data-acc-wrap>
      <button
        type="button"
        class="acc-trigger"
        data-acc-toggle
        aria-haspopup="true"
        aria-expanded="false"
        aria-label="${e(i("accountMenu.menuAria"))}"
      >
        ${va(t,o)}
        <span class="acc-trigger-name">${e(o)}</span>
        <span class="acc-trigger-caret">${g("chevronDown","icon-sm")}</span>
      </button>

      <div class="acc-popover" data-acc-popover role="menu" hidden>
        <div class="acc-popover-arrow" aria-hidden="true"></div>
        <div class="acc-popover-scroll">
          ${fa(a,n,{prefix:"dt"})}
        </div>
      </div>
    </div>
  `}function en({user:t,role:a,activePath:n="/"}={}){const o=(t==null?void 0:t.fullName)||(t==null?void 0:t.username)||It(a);return`
    <div class="acc-mobile-card">
      <div class="acc-mobile-user">
        ${va(t,o)}
        <div class="min-w-0">
          <div class="font-semibold truncate" style="color: var(--tx);">${e(o)}</div>
          <div class="text-xs text-muted truncate">${e(It(a))}${t!=null&&t.email?` · ${e(t.email)}`:""}</div>
        </div>
      </div>
      <div class="acc-mobile-tree">
        ${fa(a,n,{prefix:"mb"})}
      </div>
    </div>
  `}function $a(t,{onNavigate:a,onOpenNotifications:n,onOpenChangePassword:o,onSwitchAccount:s,onLogout:r,onBeforeAction:p}={}){if(!t)return()=>{};const c=()=>{t.querySelectorAll("[data-acc-popover]").forEach(v=>{v.hidden=!0}),t.querySelectorAll("[data-acc-toggle]").forEach(v=>{v.setAttribute("aria-expanded","false"),v.classList.remove("is-open")})},k=v=>{const x=v.target instanceof Element?v.target:null;if(!x)return;const b=x.closest("[data-acc-toggle]");if(b&&t.contains(b)){v.stopPropagation();const d=b.closest("[data-acc-wrap]"),u=d==null?void 0:d.querySelector("[data-acc-popover]");if(!u)return;const h=u.hidden;c(),u.hidden=!h,b.setAttribute("aria-expanded",String(h)),b.classList.toggle("is-open",h);return}const m=x.closest("[data-acc-group-toggle]");if(m&&t.contains(m)){v.stopPropagation();const d=m.getAttribute("data-acc-group-toggle"),u=d?t.querySelector(`#${CSS.escape(d)}`):null,h=m.closest(".acc-group");if(u){const E=u.hidden;u.hidden=!E,m.setAttribute("aria-expanded",String(E)),h==null||h.classList.toggle("is-open",E)}return}const l=x.closest("[data-acc-nav]");if(l&&t.contains(l)){v.preventDefault();const d=l.getAttribute("data-acc-nav");c(),typeof p=="function"&&p(),d&&typeof a=="function"&&a(d);return}const f=x.closest("[data-acc-action]");if(f&&t.contains(f)){const d=f.getAttribute("data-acc-action");c(),typeof p=="function"&&p(),d==="notifications"&&n&&n(),d==="change-password"&&o&&o(),d==="switch-account"&&s&&s(),d==="logout"&&r&&r()}},w=v=>{const x=v.target instanceof Element?v.target:null;(!x||!x.closest("[data-acc-wrap]"))&&c()},T=v=>{v.key==="Escape"&&c()};return t.addEventListener("click",k),document.addEventListener("click",w),document.addEventListener("keydown",T),()=>{t.removeEventListener("click",k),document.removeEventListener("click",w),document.removeEventListener("keydown",T)}}let Yt=0,le=null;function an(t){if(!t)return"";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):new Intl.DateTimeFormat(xt()==="en"?"en-US":"vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function nn(t){return t?t.includes("INTERVIEW")?"calendar":t.includes("REJECTED")?"alertCircle":t.includes("ACCEPTED")||t.includes("VERIFIED")?"checkCircle":t.includes("APPLICATION")?"send":t.includes("JOB")?"briefcase":"bell":"bell"}function Te(t){Yt=Math.max(0,Number(t)||0),document.querySelectorAll("[data-notif-badge]").forEach(n=>{Yt>0?(n.textContent=Yt>99?"99+":String(Yt),n.hidden=!1):(n.textContent="",n.hidden=!0)})}async function xa(){var a;const{isAuthenticated:t}=nt();if(!t)return Te(0),0;try{const n=await j.get("/notifications"),o=((a=n==null?void 0:n.data)==null?void 0:a.unreadCount)??0;return Te(o),o}catch{return Yt}}function Rt(){typeof le=="function"&&(le(),le=null)}function de({onNavigate:t}={}){Rt();const a=document.createElement("div");a.className="notif-drawer-backdrop",a.setAttribute("data-notif-overlay","true"),a.innerHTML=`
    <aside class="notif-drawer" role="dialog" aria-modal="true" aria-label="${e(i("notifications.drawerAria"))}">
      <div class="notif-drawer-header">
        <div class="flex items-center gap-2">
          ${g("bell","icon-sm")}
          <h3>${e(i("notifications.title"))}</h3>
          <span class="badge badge-blue" data-notif-drawer-count hidden>0</span>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-notif-action="read-all"
            hidden
          >
            ${e(i("notifications.markAllRead"))}
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-icon"
            data-notif-action="close"
            aria-label="${e(i("notifications.closeAria"))}"
          >
            ${g("x")}
          </button>
        </div>
      </div>
      <div class="notif-drawer-body" data-notif-body>
        ${Y(4)}
      </div>
    </aside>
  `,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("is-open"));const n=a.querySelector("[data-notif-body]"),o=a.querySelector("[data-notif-drawer-count]"),s=a.querySelector('[data-notif-action="read-all"]');let r=[],p=0;const c=()=>{if(Te(p),o instanceof HTMLElement&&(o.textContent=`${p} chưa đọc`,o.hidden=p===0),s instanceof HTMLElement&&(s.hidden=p===0),!!n){if(r.length===0){n.innerHTML=Et({iconName:"bell",title:"Chưa có thông báo nào",description:"Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây."});return}n.innerHTML=`
      <div class="notif-list">
        ${r.map(x=>`
          <button
            type="button"
            class="notif-item ${x.read?"":"is-unread"}"
            data-notif-item-id="${e(x.id)}"
            data-notif-url="${e(x.referenceUrl||"")}"
          >
            <span class="notif-item-icon">${g(nn(x.type),"icon-sm")}</span>
            <span class="notif-item-body">
              <span class="notif-item-title">${e(x.title)}</span>
              <span class="notif-item-content">${e(x.content)}</span>
              <span class="notif-item-time">${e(an(x.createdAt))}</span>
            </span>
            ${x.read?"":'<span class="notif-unread-dot" aria-label="Chưa đọc"></span>'}
          </button>
        `).join("")}
      </div>
    `}},k=async()=>{var x,b;n&&(n.innerHTML=Y(4));try{const m=await j.get("/notifications");r=((x=m==null?void 0:m.data)==null?void 0:x.items)||[],p=((b=m==null?void 0:m.data)==null?void 0:b.unreadCount)??0,c()}catch(m){n&&(n.innerHTML=lt({title:"Không thể tải danh sách thông báo",message:(m==null?void 0:m.message)||"Vui lòng thử lại sau.",retryAttr:'data-notif-action="retry"'}))}},w=x=>{x.target===a&&Rt()},T=x=>{x.key==="Escape"&&Rt()},v=tt(a,"click","[data-notif-action], [data-notif-item-id]",async(x,b)=>{const m=b.getAttribute("data-notif-action");if(m==="close"){Rt();return}if(m==="retry"){k();return}if(m==="read-all"){const f=b instanceof HTMLButtonElement?b:null;et(f,!0,"Đang xử lý...");try{await j.patch("/notifications/read-all"),r=r.map(d=>({...d,read:!0})),p=0,c(),H.success("Đã đánh dấu tất cả thông báo là đã đọc.")}catch(d){H.error((d==null?void 0:d.message)||"Không thể cập nhật trạng thái thông báo.")}finally{et(f,!1)}return}const l=b.getAttribute("data-notif-item-id");if(l){const f=r.find(u=>String(u.id)===String(l));f&&!f.read&&(f.read=!0,p=Math.max(0,p-1),c(),j.patch(`/notifications/${l}/read`).catch(()=>{}));const d=b.getAttribute("data-notif-url");if(Rt(),d&&typeof t=="function"){const u=d.replace(/^#/,"").split("?")[0];t(u||"/")}}});a.addEventListener("click",w),document.addEventListener("keydown",T),le=()=>{v(),a.removeEventListener("click",w),document.removeEventListener("keydown",T),a.remove()},k()}const Kt=[];function sn(){let t=document.getElementById("modal-root");return t||(t=document.createElement("div"),t.id="modal-root",document.body.appendChild(t)),t}function He(){document.body.style.overflow=Kt.length>0?"hidden":""}function on(t){if(t.key!=="Escape")return;const a=Kt[Kt.length-1];a&&a.closeOnEsc&&(t.preventDefault(),a.close())}document.addEventListener("keydown",on);class ut{constructor({title:a="",content:n="",footer:o="",size:s="md",closeOnBackdrop:r=!0,closeOnEsc:p=!0,onClose:c=null}={}){this.title=a,this.content=n,this.footer=o,this.size=s,this.closeOnBackdrop=r,this.closeOnEsc=p,this.onClose=c,this.backdropEl=null,this.dialogEl=null,this.isClosed=!1}open(){var p;const a=sn(),n=document.createElement("div");n.className="modal-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true");const o=this.size&&this.size!=="md"?`modal-${this.size}`:"";n.innerHTML=`
      <div class="modal-dialog ${o}">
        <div class="modal-header">
          <h3 class="modal-title">${e(this.title)}</h3>
          <button type="button" class="btn btn-ghost btn-icon" data-modal-close aria-label="${e(i("common.closeDialog"))}">
            ${g("x")}
          </button>
        </div>
        <div class="modal-body">${this.content}</div>
        ${this.footer?`<div class="modal-footer">${this.footer}</div>`:""}
      </div>
    `,this.backdropEl=n,this.dialogEl=n.querySelector(".modal-dialog");let s=!1;n.addEventListener("mousedown",c=>{s=c.target===n}),n.addEventListener("click",c=>{if(this.closeOnBackdrop&&s&&c.target===n){this.close();return}(c.target instanceof Element?c.target.closest("[data-modal-close]"):null)&&this.close()}),a.appendChild(n),Kt.push(this),He();const r=(p=this.dialogEl)==null?void 0:p.querySelector('input:not([type="hidden"]), select, textarea, button:not([data-modal-close])');return r instanceof HTMLElement&&r.focus(),this}close(){if(this.isClosed)return;this.isClosed=!0;const a=Kt.indexOf(this);a!==-1&&Kt.splice(a,1),this.backdropEl&&(this.backdropEl.remove(),this.backdropEl=null),He(),typeof this.onClose=="function"&&this.onClose()}}function ft({title:t=i("common.confirmTitle"),message:a=i("common.confirmMessage"),confirmLabel:n=i("common.confirm"),cancelLabel:o=i("common.cancel"),variant:s="primary"}={}){return new Promise(r=>{var T,v,x,b;let p=!1;const c=m=>{p||(p=!0,r(m))},k=s==="danger"?"btn-danger":"btn-primary",w=new ut({title:t,size:"sm",content:`<p class="text-secondary">${e(a)}</p>`,footer:`
        <button type="button" class="btn btn-secondary" data-confirm-cancel>${e(o)}</button>
        <button type="button" class="btn ${k}" data-confirm-ok>${e(n)}</button>
      `,onClose:()=>c(!1)}).open();(v=(T=w.dialogEl)==null?void 0:T.querySelector("[data-confirm-cancel]"))==null||v.addEventListener("click",()=>{c(!1),w.close()}),(b=(x=w.dialogEl)==null?void 0:x.querySelector("[data-confirm-ok]"))==null||b.addEventListener("click",()=>{c(!0),w.close()})})}function te({title:t=i("common.reasonTitle"),description:a=i("common.reasonDescription"),label:n=i("common.reasonLabel"),placeholder:o=i("common.reasonPlaceholder"),confirmLabel:s=i("common.confirm"),minLength:r=5,variant:p="danger"}={}){return new Promise(c=>{var d,u,h,E;let k=!1;const w=S=>{k||(k=!0,c(S))},T=p==="danger"?"btn-danger":"btn-primary",v=new ut({title:t,size:"sm",content:`
        <form data-reason-form novalidate>
          ${a?`<p class="text-sm text-muted mb-4">${e(a)}</p>`:""}
          <div class="form-group mb-2">
            <label class="form-label" for="reason-modal-input">
              ${e(n)}<span class="form-required">*</span>
            </label>
            <textarea
              id="reason-modal-input"
              name="reason"
              class="form-textarea"
              placeholder="${e(o)}"
              required
            ></textarea>
            <span class="form-error" data-error-for="reason"></span>
          </div>
        </form>
      `,footer:`
        <button type="button" class="btn btn-secondary" data-reason-cancel>${e(i("common.cancel"))}</button>
        <button type="button" class="btn ${T}" data-reason-submit>${e(s)}</button>
      `,onClose:()=>w(null)}).open(),x=(d=v.dialogEl)==null?void 0:d.querySelector("[data-reason-form]"),b=(u=v.dialogEl)==null?void 0:u.querySelector("[data-reason-submit]"),m=(h=v.dialogEl)==null?void 0:h.querySelector("[data-reason-cancel]"),l=(E=v.dialogEl)==null?void 0:E.querySelector("#reason-modal-input"),f=()=>{if(!(x instanceof HTMLFormElement)||!(l instanceof HTMLTextAreaElement))return;const S=l.value.trim();if(mt(x),!S){st(x,{reason:i("common.reasonRequired")}),l.focus();return}if(S.length<r){st(x,{reason:i("common.reasonMinLength",{min:r})}),l.focus();return}w(S),v.close()};b==null||b.addEventListener("click",f),m==null||m.addEventListener("click",()=>{w(null),v.close()}),x==null||x.addEventListener("submit",S=>{S.preventDefault(),f()})})}function ka(t){const a=xt()==="en";return t?a?"Hide password":"Ẩn mật khẩu":a?"Show password":"Hiện mật khẩu"}function Gt({id:t,name:a,placeholder:n,autocomplete:o}){const s=ka(!1);return`
    <div class="password-input-wrap">
      <input
        id="${e(t)}"
        name="${e(a)}"
        type="password"
        class="form-control"
        placeholder="${e(n)}"
        autocomplete="${e(o)}"
        required
      />
      <button
        type="button"
        class="password-toggle-btn"
        data-toggle-password="${e(t)}"
        aria-label="${e(s)}"
        title="${e(s)}"
        aria-pressed="false"
      >
        ${g("eye","icon-sm")}
      </button>
    </div>
  `}function Le(t){t&&t.addEventListener("click",a=>{const n=a.target instanceof Element?a.target.closest("[data-toggle-password]"):null;if(!n)return;const o=n.getAttribute("data-toggle-password"),s=o?t.querySelector(`#${CSS.escape(o)}`):null;if(!(s instanceof HTMLInputElement))return;const r=s.type==="password";s.type=r?"text":"password";const p=ka(r);n.setAttribute("aria-label",p),n.setAttribute("title",p),n.setAttribute("aria-pressed",String(r)),n.innerHTML=g(r?"eyeOff":"eye","icon-sm")})}function Ht(t,a,n="error"){const o=t.querySelector("[data-form-alert]");if(!o)return;if(!a){o.innerHTML="";return}const s=n==="error"?"alertCircle":"info";o.innerHTML=`
    <div class="form-alert form-alert-${e(n)}" role="alert">
      ${g(s,"icon-sm")}
      <span>${e(a)}</span>
    </div>
  `}function kt({onSuccess:t,onSwitchToRegister:a}={}){var p,c,k;const n=new ut({title:i("auth.loginTitle"),size:"sm",closeOnBackdrop:!1,content:`
      <form data-login-form novalidate>
        <div data-form-alert></div>

        <div class="form-group">
          <label class="form-label" for="login-identifier">
            ${e(i("auth.loginIdentifierLabel"))}<span class="form-required">*</span>
          </label>
          <input
            id="login-identifier"
            name="identifier"
            type="text"
            class="form-control"
            placeholder="${e(i("auth.loginIdentifierPlaceholder"))}"
            autocomplete="username"
            required
          />
          <span class="form-error" data-error-for="identifier"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="login-password">
            ${e(i("auth.passwordLabel"))}<span class="form-required">*</span>
          </label>
          ${Gt({id:"login-password",name:"password",placeholder:i("auth.passwordLabel"),autocomplete:"current-password"})}
          <span class="form-error" data-error-for="password"></span>
        </div>

        <div class="form-checkbox-row">
          <label class="form-checkbox">
            <input type="checkbox" name="rememberMe" checked />
            <span>${e(i("auth.rememberMe"))}</span>
          </label>
        </div>

        <button type="submit" class="btn btn-primary w-full" data-login-submit>
          ${g("logIn","icon-sm")}
          <span>${e(i("auth.loginSubmit"))}</span>
        </button>

        <div class="auth-switch-hint">
          ${e(i("auth.noAccount"))}
          <button type="button" class="auth-switch-link" data-switch-register>${e(i("auth.registerNow"))}</button>
        </div>
      </form>
    `}).open(),o=(p=n.dialogEl)==null?void 0:p.querySelector("[data-login-form]"),s=(c=n.dialogEl)==null?void 0:c.querySelector("[data-login-submit]"),r=(k=n.dialogEl)==null?void 0:k.querySelector("[data-switch-register]");return Le(o),r==null||r.addEventListener("click",()=>{n.close(),a?a():qt({onSuccess:t})}),o==null||o.addEventListener("submit",async w=>{if(w.preventDefault(),!(o instanceof HTMLFormElement))return;mt(o),Ht(o,"");const T=new FormData(o),v=String(T.get("identifier")||"").trim(),x=String(T.get("password")||""),b=T.get("rememberMe")==="on",m={};if(v||(m.identifier="Vui lòng nhập Email, SĐT hoặc Tên đăng nhập."),x||(m.password="Vui lòng nhập mật khẩu."),Object.keys(m).length>0){st(o,m);return}et(s,!0,"Đang đăng nhập...");try{const{data:l,message:f}=await j.post("/auth/login",{identifier:v,password:x,rememberMe:b},{skipAuth:!0});Ee(l.accessToken,l.user),H.success(f||"Đăng nhập thành công."),n.close(),t&&t(l.user)}catch(l){l instanceof vt&&l.errors&&st(o,l.errors),Ht(o,(l==null?void 0:l.message)||"Đăng nhập thất bại. Vui lòng thử lại.")}finally{et(s,!1)}}),n}function qt({defaultRole:t=I.SEEKER,onSuccess:a,onSwitchToLogin:n}={}){var v,x,b,m,l,f,d;let o=t===I.EMPLOYER?I.EMPLOYER:I.SEEKER;const s=new ut({title:"Đăng ký tài khoản JobWeb",size:"md",closeOnBackdrop:!1,content:`
      <form data-register-form novalidate>
        <div data-form-alert></div>

        <div class="form-group mb-2">
          <span class="form-label">Bạn là<span class="form-required">*</span></span>
        </div>
        <div class="role-switch-grid" data-role-switch>
          <label class="role-switch-card ${o===I.SEEKER?"is-selected":""}" data-role-card="SEEKER">
            <input type="radio" name="role" value="SEEKER" ${o===I.SEEKER?"checked":""} />
            ${g("user","icon-sm")}
            <div>
              <div class="role-switch-title">Ứng viên</div>
              <div class="role-switch-sub">Tìm việc, tạo CV &amp; ứng tuyển</div>
            </div>
          </label>
          <label class="role-switch-card ${o===I.EMPLOYER?"is-selected":""}" data-role-card="EMPLOYER">
            <input type="radio" name="role" value="EMPLOYER" ${o===I.EMPLOYER?"checked":""} />
            ${g("building","icon-sm")}
            <div>
              <div class="role-switch-title">Nhà tuyển dụng</div>
              <div class="role-switch-sub">Đăng tin &amp; quản lý ứng viên</div>
            </div>
          </label>
        </div>

        <div class="form-group" data-employer-only style="${o===I.EMPLOYER?"":"display:none"}">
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
              ${o===I.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'}
            </label>
            <input
              id="reg-fullname"
              name="fullName"
              type="text"
              class="form-control"
              placeholder="${o===I.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"}"
            />
            <span class="form-error" data-error-for="fullName"></span>
          </div>

          <div class="form-group" data-employer-only style="${o===I.EMPLOYER?"":"display:none"}">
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
            ${Gt({id:"reg-password",name:"password",placeholder:"Tối thiểu 6 ký tự",autocomplete:"new-password"})}
            <span class="form-error" data-error-for="password"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-confirm-password">
              Xác nhận mật khẩu<span class="form-required">*</span>
            </label>
            ${Gt({id:"reg-confirm-password",name:"confirmPassword",placeholder:"Nhập lại mật khẩu",autocomplete:"new-password"})}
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
    `}).open(),r=(v=s.dialogEl)==null?void 0:v.querySelector("[data-register-form]"),p=(x=s.dialogEl)==null?void 0:x.querySelector("[data-register-submit]"),c=(b=s.dialogEl)==null?void 0:b.querySelector("[data-switch-login]"),k=(m=s.dialogEl)==null?void 0:m.querySelector("[data-fullname-label]"),w=(l=s.dialogEl)==null?void 0:l.querySelector("#reg-fullname");Le(r);const T=u=>{var h,E;o=u,(h=s.dialogEl)==null||h.querySelectorAll("[data-role-card]").forEach(S=>{S.classList.toggle("is-selected",S.getAttribute("data-role-card")===u)}),(E=s.dialogEl)==null||E.querySelectorAll("[data-employer-only]").forEach(S=>{S instanceof HTMLElement&&(S.style.display=u===I.EMPLOYER?"":"none")}),k&&(k.innerHTML=u===I.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'),w instanceof HTMLInputElement&&(w.placeholder=u===I.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"),r instanceof HTMLFormElement&&(mt(r),Ht(r,""))};return(d=(f=s.dialogEl)==null?void 0:f.querySelector("[data-role-switch]"))==null||d.addEventListener("change",u=>{const h=u.target;h instanceof HTMLInputElement&&h.name==="role"&&T(h.value===I.EMPLOYER?I.EMPLOYER:I.SEEKER)}),c==null||c.addEventListener("click",()=>{s.close(),n?n():kt({onSuccess:a})}),r==null||r.addEventListener("submit",async u=>{if(u.preventDefault(),!(r instanceof HTMLFormElement))return;mt(r),Ht(r,"");const h=new FormData(r),E={role:o,username:String(h.get("username")||"").trim(),email:String(h.get("email")||"").trim(),phone:String(h.get("phone")||"").trim(),password:String(h.get("password")||""),fullName:String(h.get("fullName")||"").trim(),companyName:String(h.get("companyName")||"").trim(),taxCode:String(h.get("taxCode")||"").trim()},S=String(h.get("confirmPassword")||""),y={};if(o===I.SEEKER&&!E.fullName&&(y.fullName="Vui lòng nhập họ và tên."),o===I.EMPLOYER&&(E.companyName||(y.companyName="Vui lòng nhập tên doanh nghiệp."),E.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(E.taxCode)||(y.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):y.taxCode="Vui lòng nhập mã số thuế doanh nghiệp."),(!E.username||E.username.length<3)&&(y.username="Tên đăng nhập tối thiểu 3 ký tự."),(!E.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(E.email))&&(y.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(E.phone)||(y.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),E.password.length<6&&(y.password="Mật khẩu phải có ít nhất 6 ký tự."),S!==E.password&&(y.confirmPassword="Xác nhận mật khẩu không khớp."),Object.keys(y).length>0){st(r,y);return}et(p,!0,"Đang tạo tài khoản...");try{const{data:$}=await j.post("/auth/register",E,{skipAuth:!0});Ee($.accessToken,$.user),H.success(o===I.EMPLOYER?"Đăng ký Nhà tuyển dụng thành công. Hồ sơ doanh nghiệp đang ở trạng thái Chờ xác minh.":"Đăng ký tài khoản Ứng viên thành công."),s.close(),a&&a($.user)}catch($){$ instanceof vt&&$.errors&&st(r,$.errors),Ht(r,($==null?void 0:$.message)||"Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.")}finally{et(p,!1)}}),s}function it(){var o,s;const t=new ut({title:"Đổi mật khẩu",size:"sm",closeOnBackdrop:!1,content:`
      <form data-password-form novalidate>
        <div data-form-alert></div>

        <div class="form-group">
          <label class="form-label" for="pwd-current">
            Mật khẩu hiện tại<span class="form-required">*</span>
          </label>
          ${Gt({id:"pwd-current",name:"currentPassword",placeholder:"Nhập mật khẩu hiện tại",autocomplete:"current-password"})}
          <span class="form-error" data-error-for="currentPassword"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="pwd-new">
            Mật khẩu mới<span class="form-required">*</span>
          </label>
          ${Gt({id:"pwd-new",name:"newPassword",placeholder:"Tối thiểu 6 ký tự",autocomplete:"new-password"})}
          <span class="form-error" data-error-for="newPassword"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="pwd-confirm">
            Xác nhận mật khẩu mới<span class="form-required">*</span>
          </label>
          ${Gt({id:"pwd-confirm",name:"confirmPassword",placeholder:"Nhập lại mật khẩu mới",autocomplete:"new-password"})}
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
    `}).open(),a=(o=t.dialogEl)==null?void 0:o.querySelector("[data-password-form]"),n=(s=t.dialogEl)==null?void 0:s.querySelector("[data-password-submit]");return Le(a),a==null||a.addEventListener("submit",async r=>{if(r.preventDefault(),!(a instanceof HTMLFormElement))return;mt(a),Ht(a,"");const p=new FormData(a),c=String(p.get("currentPassword")||""),k=String(p.get("newPassword")||""),w=String(p.get("confirmPassword")||""),T={};if(c||(T.currentPassword="Vui lòng nhập mật khẩu hiện tại."),k.length<6&&(T.newPassword="Mật khẩu mới phải có ít nhất 6 ký tự."),w!==k&&(T.confirmPassword="Xác nhận mật khẩu mới không khớp."),Object.keys(T).length>0){st(a,T);return}et(n,!0,"Đang cập nhật...");try{const{message:v}=await j.put("/auth/password",{currentPassword:c,newPassword:k,confirmPassword:w});H.success(v||"Đổi mật khẩu thành công."),t.close()}catch(v){v instanceof vt&&v.errors&&st(a,v.errors),Ht(a,(v==null?void 0:v.message)||"Không thể đổi mật khẩu. Vui lòng thử lại.")}finally{et(n,!1)}}),t}async function ct(t){try{await j.post("/auth/logout",null,{skipAuth:!0})}catch{}Se(),H.success(i("auth.logoutSuccess")),t&&t("/",{replace:!0})}async function Ta(t){try{await j.post("/auth/logout",null,{skipAuth:!0})}catch{}Se(),t&&t("/",{replace:!0}),kt({onSuccess:a=>Bt(a,t)})}function Bt(t,a){const n=ba(t==null?void 0:t.role);a(n,{replace:!0})}function rn(t){const a=[{path:"/",label:i("nav.jobs"),iconName:"briefcase"}];return t===I.EMPLOYER?[...a,{path:"/employer/jobs",label:i("nav.employerWorkspace"),iconName:"building"}]:t===I.ADMIN?[...a,{path:"/admin/stats",label:i("nav.adminWorkspace"),iconName:"shield"}]:a}function qe(t=""){const a=xt();return`
    <button
      type="button"
      class="lang-switch-btn ${t}"
      data-lang-toggle
      aria-label="${e(i("common.switchLanguage"))}"
      title="${e(i("common.switchLanguage"))}"
    >
      ${na(a)}
      <span>${e(i("common.langCode"))}</span>
    </button>
  `}function Ut(t,{activePath:a="/",content:n="",onOpenLogin:o,onOpenRegister:s,onOpenChangePassword:r,onLogout:p,onNavigate:c}={}){const{user:k,role:w,isAuthenticated:T}=nt(),v=rn(w);t.innerHTML=`
    <div class="portal-shell">
      <header class="portal-topbar">
        <div class="portal-topbar-inner">
          <div class="flex items-center">
            <a href="#/" class="brand-link" data-nav-link="/">
              <span class="brand-mark">${g("briefcase","icon-sm")}</span>
              <span>JobWeb</span>
            </a>

            <nav class="portal-nav" aria-label="${e(i("nav.mainAria"))}">
              ${v.map(u=>`
                <a
                  href="#${e(u.path)}"
                  class="portal-nav-link ${a===u.path?"is-active":""}"
                  data-nav-link="${e(u.path)}"
                >
                  ${g(u.iconName,"icon-sm")}
                  <span>${e(u.label)}</span>
                </a>
              `).join("")}
            </nav>
          </div>

          <div class="portal-actions">
            <div class="portal-actions-desktop flex items-center gap-2">
              ${T?`
                <button
                  type="button"
                  class="btn btn-ghost btn-icon notif-bell-btn"
                  data-portal-action="notifications"
                  aria-label="${e(i("nav.notifications"))}"
                  title="${e(i("nav.notifications"))}"
                >
                  ${g("bell")}
                  <span class="notif-badge" data-notif-badge hidden></span>
                </button>
                ${ya({user:k,role:w,activePath:a})}
              `:`
                <button type="button" class="btn btn-ghost btn-sm" data-portal-action="login">
                  ${g("logIn","icon-sm")}
                  <span>${e(i("nav.login"))}</span>
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-portal-action="register">
                  <span>${e(i("nav.register"))}</span>
                </button>
              `}
              ${qe()}
            </div>

            <button
              type="button"
              class="btn btn-ghost btn-icon portal-mobile-toggle"
              data-portal-mobile-toggle
              aria-label="${e(i("nav.openMenu"))}"
              aria-expanded="false"
            >
              ${g("menu")}
            </button>
          </div>
        </div>
      </header>

      <div class="portal-mobile-drawer" data-portal-drawer aria-hidden="true">
        <div class="flex-col gap-1">
          ${v.map(u=>`
            <a
              href="#${e(u.path)}"
              class="portal-nav-link ${a===u.path?"is-active":""}"
              data-nav-link="${e(u.path)}"
            >
              ${g(u.iconName,"icon-sm")}
              <span>${e(u.label)}</span>
            </a>
          `).join("")}
        </div>
        <div class="mt-4 flex-col gap-2">
          ${qe("w-full justify-center")}
          ${T?en({user:k,role:w,activePath:a}):`
            <button type="button" class="btn btn-secondary w-full" data-portal-action="login">
              ${g("logIn","icon-sm")}
              <span>${e(i("nav.login"))}</span>
            </button>
            <button type="button" class="btn btn-primary w-full" data-portal-action="register">
              <span>${e(i("nav.registerAccount"))}</span>
            </button>
          `}
        </div>
      </div>

      <main class="portal-main" id="portal-main">${n}</main>

      <footer class="portal-footer">
        <div class="portal-footer-inner">
          <span><strong>JobWeb</strong> — ${e(i("nav.footerTagline"))}</span>
          <span>${e(i("nav.footerBuild"))}</span>
        </div>
      </footer>
    </div>
  `;const x=t.querySelector("[data-portal-mobile-toggle]"),b=t.querySelector("[data-portal-drawer]"),m=u=>{!b||!x||(b.classList.toggle("is-open",u),b.setAttribute("aria-hidden",String(!u)),x.setAttribute("aria-expanded",String(u)),x.innerHTML=g(u?"x":"menu"))},l=u=>{const h=u.target instanceof Element?u.target:null;if(!h)return;if(h.closest("[data-lang-toggle]")){m(!1),oa();return}if(h.closest("[data-portal-mobile-toggle]")){const $=b==null?void 0:b.classList.contains("is-open");m(!$);return}const E=h.closest("[data-nav-link]");if(E){m(!1);const $=E.getAttribute("data-nav-link");$&&c&&(u.preventDefault(),c($));return}const S=h.closest("[data-portal-action]");if(!S)return;const y=S.getAttribute("data-portal-action");if(m(!1),y==="notifications"){de({onNavigate:c});return}y==="login"&&o&&o(),y==="register"&&s&&s(),y==="change-password"&&r&&r(),y==="logout"&&p&&p()},f=u=>{u.key==="Escape"&&(b!=null&&b.classList.contains("is-open"))&&m(!1)};t.addEventListener("click",l),document.addEventListener("keydown",f);const d=T?$a(t,{onNavigate:c,onOpenNotifications:()=>de({onNavigate:c}),onOpenChangePassword:r,onSwitchAccount:()=>Ta(c),onLogout:p,onBeforeAction:()=>m(!1)}):()=>{};return T&&xa(),{mainEl:t.querySelector("#portal-main"),cleanup:()=>{d(),Rt(),t.removeEventListener("click",l),document.removeEventListener("keydown",f)}}}function ln(){return[{section:i("nav.employerSectionRecruitment"),items:[{path:"/employer/jobs",label:i("nav.employerJobs"),iconName:"briefcase"},{path:"/employer/candidates",label:i("nav.employerCandidates"),iconName:"users"},{path:"/employer/talents",label:i("nav.employerTalents"),iconName:"search"}]},{section:i("nav.employerSectionCompany"),items:[{path:"/employer/company",label:i("nav.employerCompany"),iconName:"building"},{path:"/trash",label:i("nav.trash30"),iconName:"trash"}]}]}function cn(){return[{section:i("nav.adminSectionAnalytics"),items:[{path:"/admin/stats",label:i("nav.adminStats"),iconName:"barChart"},{path:"/admin/logs",label:i("nav.adminLogs"),iconName:"activity"}]},{section:i("nav.adminSectionGovernance"),items:[{path:"/admin/moderation",label:i("nav.adminModeration"),iconName:"clipboardList"},{path:"/admin/users",label:i("nav.adminUsers"),iconName:"users"},{path:"/admin/employers",label:i("nav.adminEmployers"),iconName:"building"},{path:"/admin/categories",label:i("nav.adminCategories"),iconName:"layers"},{path:"/trash",label:i("nav.trash30"),iconName:"trash"}]}]}function Tt(t,{workspaceType:a,pageTitle:n="Bảng điều khiển",activePath:o="/",content:s="",onNavigate:r,onOpenChangePassword:p,onLogout:c}={}){const{user:k,role:w}=nt(),T=a||(w===I.ADMIN?I.ADMIN:I.EMPLOYER),v=T===I.ADMIN?cn():ln(),x=T===I.ADMIN?i("roles.ADMIN"):i("roles.EMPLOYER");((k==null?void 0:k.fullName)||(k==null?void 0:k.username)||(T===I.ADMIN?"Admin Demo":"HR Demo")).trim().split(/\s+/).slice(0,2).map(y=>y[0]).join("").toUpperCase();const m=xt();t.innerHTML=`
    <div class="workspace-shell">
      <div class="workspace-backdrop" data-ws-backdrop></div>

      <aside class="workspace-sidebar" data-ws-sidebar aria-label="${e(i("nav.workspaceAria"))}">
        <div class="workspace-sidebar-header">
          <a href="#/" class="brand-link" data-nav-link="/">
            <span class="brand-mark">${g("briefcase","icon-sm")}</span>
            <span>JobWeb</span>
          </a>
          <button
            type="button"
            class="btn btn-ghost btn-icon workspace-sidebar-close"
            data-ws-close
            aria-label="${e(i("nav.closeSidebar"))}"
          >
            ${g("x")}
          </button>
        </div>

        <div class="workspace-sidebar-body">
          ${v.map(y=>`
            <div>
              <div class="sidebar-section-label">${e(y.section)}</div>
              <nav class="sidebar-nav">
                ${y.items.map($=>`
                  <a
                    href="#${e($.path)}"
                    class="sidebar-nav-link ${o===$.path?"is-active":""}"
                    data-nav-link="${e($.path)}"
                  >
                    ${g($.iconName,"icon-sm")}
                    <span>${e($.label)}</span>
                  </a>
                `).join("")}
              </nav>
            </div>
          `).join("")}
        </div>

        <div class="workspace-sidebar-footer">
          <a href="#/" class="sidebar-nav-link" data-nav-link="/">
            ${g("home","icon-sm")}
            <span>${e(i("nav.backToPortal"))}</span>
          </a>
          ${p?`
            <button type="button" class="btn btn-ghost btn-sm w-full" data-ws-change-password>
              ${g("key","icon-sm")}
              <span>${e(i("nav.changePassword"))}</span>
            </button>
          `:""}
          ${c?`
            <button type="button" class="btn btn-secondary btn-sm w-full" data-ws-logout>
              ${g("logOut","icon-sm")}
              <span>${e(i("nav.logout"))}</span>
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
              aria-label="${e(i("nav.openSidebar"))}"
              aria-expanded="false"
            >
              ${g("menu")}
            </button>
            <span class="workspace-page-title">${e(n)}</span>
          </div>

          <div class="workspace-topbar-right">
            <span class="badge badge-blue">${e(x)}</span>
            <button
              type="button"
              class="btn btn-ghost btn-icon notif-bell-btn"
              data-ws-action="notifications"
              aria-label="${e(i("nav.notifications"))}"
              title="${e(i("nav.notifications"))}"
            >
              ${g("bell")}
              <span class="notif-badge" data-notif-badge hidden></span>
            </button>
            ${ya({user:k,role:T,activePath:o})}
            <button
              type="button"
              class="lang-switch-btn"
              data-lang-toggle
              aria-label="${e(i("common.switchLanguage"))}"
              title="${e(i("common.switchLanguage"))}"
            >
              ${na(m)}
              <span>${e(i("common.langCode"))}</span>
            </button>
          </div>
        </header>

        <main class="workspace-main" id="workspace-main">${s}</main>
      </div>
    </div>
  `;const l=t.querySelector("[data-ws-sidebar]"),f=t.querySelector("[data-ws-backdrop]"),d=t.querySelector("[data-ws-open]"),u=y=>{l==null||l.classList.toggle("is-open",y),f==null||f.classList.toggle("is-open",y),d==null||d.setAttribute("aria-expanded",String(y)),document.body.style.overflow=y?"hidden":""},h=y=>{const $=y.target instanceof Element?y.target:null;if(!$)return;if($.closest("[data-lang-toggle]")){u(!1),oa();return}if($.closest("[data-ws-open]")){u(!0);return}if($.closest("[data-ws-close]")||$.closest("[data-ws-backdrop]")){u(!1);return}const L=$.closest("[data-nav-link]");if(L){u(!1);const J=L.getAttribute("data-nav-link");J&&r&&(y.preventDefault(),r(J));return}if($.closest('[data-ws-action="notifications"]')){u(!1),de({onNavigate:r});return}if($.closest("[data-ws-change-password]")&&p){u(!1),p();return}$.closest("[data-ws-logout]")&&c&&(u(!1),c())},E=y=>{y.key==="Escape"&&(l!=null&&l.classList.contains("is-open"))&&u(!1)};t.addEventListener("click",h),document.addEventListener("keydown",E);const S=$a(t,{onNavigate:r,onOpenNotifications:()=>de({onNavigate:r}),onOpenChangePassword:p,onSwitchAccount:()=>Ta(r),onLogout:c,onBeforeAction:()=>u(!1)});return xa(),{mainEl:t.querySelector("#workspace-main"),cleanup:()=>{S(),Rt(),document.body.style.overflow="",t.removeEventListener("click",h),document.removeEventListener("keydown",E)}}}const dn=3*1024*1024,pn=["image/jpeg","image/png","image/webp"];function un(t){return t?t.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function mn({appRoot:t,navigate:a}){let n=null,o=null,s=null,r=!1;const p=()=>{s&&(URL.revokeObjectURL(s),s=null)},{mainEl:c,cleanup:k}=Ut(t,{activePath:"/seeker/profile",onNavigate:d=>a(d),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
      <section class="page-header">
        <div>
          <h1>${e(i("profile.pageTitle"))}</h1>
          <p class="page-header-subtitle">
            ${e(i("profile.pageSubtitle"))}
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-profile-action="change-password">
          ${g("key","icon-sm")}
          <span>${e(i("nav.changePassword"))}</span>
        </button>
      </section>

      <div id="seeker-profile-body">
        ${Y({variant:"cards",count:2})}
      </div>
    `}),w=G("#seeker-profile-body",c),T=()=>{if(!w||!n)return;const d=s||n.avatarUrl,u=d?`<img src="${e(d)}" alt="Ảnh đại diện của ${e(n.fullName)}" />`:`<span>${e(un(n.fullName||n.username))}</span>`;w.innerHTML=`
      <div class="profile-layout">
        <aside class="card">
          <div class="card-body avatar-upload-box">
            <div class="avatar-preview-frame" data-avatar-preview>
              ${u}
            </div>

            <div>
              <div class="font-semibold" style="color: var(--tx)">${e(n.fullName)}</div>
              <div class="text-xs text-muted mt-1">@${e(n.username)}</div>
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
                    value="${e(n.fullName||"")}"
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
                    value="${e(n.dob||"")}"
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
                    value="${e(n.email||"")}"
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
                    value="${e(n.phone||"")}"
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
                    value="${e(n.address||"")}"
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
                >${e(n.educationSummary||"")}</textarea>
                <span class="form-error" data-error-for="educationSummary"></span>
              </div>

              <div class="form-group">
                <label class="form-label" for="sp-experience">Tóm tắt kinh nghiệm làm việc</label>
                <textarea
                  id="sp-experience"
                  name="experienceSummary"
                  class="form-textarea"
                  placeholder="Các vị trí đã đảm nhiệm, dự án nổi bật..."
                >${e(n.experienceSummary||"")}</textarea>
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
    `},v=async()=>{if(w){w.innerHTML=Y({variant:"cards",count:2});try{const{data:d}=await j.get("/seeker/profile");if(r)return;n=d,T()}catch(d){if(r)return;w.innerHTML=lt({title:"Không thể tải hồ sơ cá nhân",message:(d==null?void 0:d.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-profile"})}}},x=d=>{var E;const u=(E=d.files)==null?void 0:E[0];if(!u)return;if(!pn.includes(u.type)){H.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),d.value="";return}if(u.size>dn){H.error("Kích thước ảnh không được vượt quá 3MB."),d.value="";return}p(),o=u,s=URL.createObjectURL(u);const h=c==null?void 0:c.querySelector("[data-avatar-preview]");h&&(h.innerHTML=`<img src="${e(s)}" alt="Xem trước ảnh đại diện" />`),H.info('Đã xem trước ảnh đại diện. Bấm "Lưu thay đổi" để tải lên.')},b=async d=>{mt(d);const u=d.querySelector("[data-form-alert]");u&&(u.innerHTML="");const h=new FormData(d),E={fullName:String(h.get("fullName")||"").trim(),email:String(h.get("email")||"").trim(),phone:String(h.get("phone")||"").trim(),dob:String(h.get("dob")||"").trim()||null,gender:String(h.get("gender")||"").trim()||null,address:String(h.get("address")||"").trim()||null,educationSummary:String(h.get("educationSummary")||"").trim()||null,experienceSummary:String(h.get("experienceSummary")||"").trim()||null},S={};if(E.fullName||(S.fullName="Vui lòng nhập họ và tên."),(!E.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(E.email))&&(S.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(E.phone)||(S.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),Object.keys(S).length>0){st(d,S);return}const y=d.querySelector("[data-profile-submit]");et(y,!0,"Đang lưu...");try{const{data:$}=await j.put("/seeker/profile",E);let L=$;if(o){const J=new FormData;J.append("file",o);const{data:F}=await j.post("/seeker/profile/avatar",J);L=F,o=null,p()}n=L,ga({fullName:L.fullName,email:L.email,phone:L.phone,avatarUrl:L.avatarUrl}),H.success("Cập nhật hồ sơ cá nhân thành công."),T()}catch($){$ instanceof vt&&$.errors&&st(d,$.errors),u&&(u.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${g("alertCircle","icon-sm")}
            <span>${e(($==null?void 0:$.message)||"Cập nhật hồ sơ thất bại.")}</span>
          </div>
        `)}finally{et(y,!1)}},m=tt(c,"click",'[data-profile-action="change-password"], [data-action="retry-profile"]',(d,u)=>{u.getAttribute("data-action")==="retry-profile"?v():it()}),l=d=>{const u=d.target;u instanceof HTMLInputElement&&u.hasAttribute("data-avatar-input")&&x(u)},f=d=>{const u=d.target;u instanceof HTMLFormElement&&u.hasAttribute("data-seeker-profile-form")&&(d.preventDefault(),b(u))};return c==null||c.addEventListener("change",l),c==null||c.addEventListener("submit",f),v(),()=>{r=!0,p(),m(),c==null||c.removeEventListener("change",l),c==null||c.removeEventListener("submit",f),k()}}const ee=Object.freeze([{code:"t0",nameKey:"cv.tplBasic",descKey:"cv.tplBasicDesc",name:"Cơ bản",swatch:"#1d4ed8",desc:"Cổ điển, rõ ràng"},{code:"t1",nameKey:"cv.tplVibrant",descKey:"cv.tplVibrantDesc",name:"Rực rỡ",swatch:"#0284c7",desc:"Banner xanh nổi bật"},{code:"t2",nameKey:"cv.tplNature",descKey:"cv.tplNatureDesc",name:"Thiên nhiên",swatch:"#059669",desc:"2 cột thanh mát"},{code:"t3",nameKey:"cv.tplElegant",descKey:"cv.tplElegantDesc",name:"Thanh lịch",swatch:"#0f172a",desc:"Tối giản, tinh tế"}]);function wa(t){const a=ee.find(n=>n.code===t)||ee[0];return i(a.nameKey)}function Ea(t){return!t||!String(t).trim()?"":e(String(t).trim()).replace(/\r?\n/g,"<br />")}function hn(t){return t?String(t).trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"CV"}function gn(t){if(!t)return"";const a=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(t));if(!a)return String(t);const[,n,o,s]=a;return xt()==="en"?`${o}/${s}/${n}`:`${s}/${o}/${n}`}function me(t){const a=wt(t==null?void 0:t.avatarUrl);return a?`
      <div class="cv-avatar-frame">
        <img src="${e(a)}" alt="${e((t==null?void 0:t.fullName)||"Avatar")}" class="cv-avatar-img" />
      </div>
    `:`<div class="cv-avatar-frame" aria-hidden="true">${e(hn(t==null?void 0:t.fullName))}</div>`}function he(t,a=!1){const n=[];return t!=null&&t.email&&n.push(`<span class="cv-sheet-contact-item">${g("mail","icon-sm")}<span>${e(t.email)}</span></span>`),t!=null&&t.phone&&n.push(`<span class="cv-sheet-contact-item">${g("phone","icon-sm")}<span>${e(t.phone)}</span></span>`),t!=null&&t.address&&n.push(`<span class="cv-sheet-contact-item">${g("mapPin","icon-sm")}<span>${e(t.address)}</span></span>`),t!=null&&t.gender&&n.push(`<span class="cv-sheet-contact-item">${g("user","icon-sm")}<span>${e(Mt(t.gender))}</span></span>`),t!=null&&t.dob&&n.push(`<span class="cv-sheet-contact-item">${g("calendar","icon-sm")}<span>${e(gn(t.dob))}</span></span>`),n.length===0?"":`<div class="${a?"cv-aside-contact":"cv-sheet-contact"}">${n.join("")}</div>`}function Oe(t,a=!1){const n=Array.isArray(t)?t.filter(s=>s&&s.name):[];if(n.length===0)return"";const o=n.map(s=>{const r=Math.max(0,Math.min(100,Number(s.level)||0));return`
        <div class="cv-skill-item">
          <div class="cv-skill-label">
            <span>${e(s.name)}</span>
            <span>${e(r)}%</span>
          </div>
          <div class="cv-skill-track">
            <div class="cv-skill-bar" style="width: ${r}%"></div>
          </div>
        </div>
      `}).join("");return a?`<div class="flex-col gap-3">${o}</div>`:`<div class="cv-skills-grid">${o}</div>`}function Be(t){const a=Array.isArray(t)?t.filter(n=>n&&(n.company||n.role)):[];return a.length===0?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${e(i("cv.secExperience"))}</h3>
      ${a.map(n=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <div class="cv-entry-title">${e(n.role||n.company)}</div>
            ${n.period?`<span class="cv-entry-period">${e(n.period)}</span>`:""}
          </div>
          ${n.company&&n.role?`<div class="cv-entry-sub">${e(n.company)}</div>`:""}
          ${n.summary?`<div class="cv-entry-desc">${Ea(n.summary)}</div>`:""}
        </div>
      `).join("")}
    </section>
  `}function Ue(t){const a=Array.isArray(t)?t.filter(n=>n&&n.school):[];return a.length===0?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${e(i("cv.secEducation"))}</h3>
      ${a.map(n=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <div class="cv-entry-title">${e(n.school)}</div>
            ${n.period?`<span class="cv-entry-period">${e(n.period)}</span>`:""}
          </div>
          ${n.major?`<div class="cv-entry-sub">${e(n.major)}</div>`:""}
        </div>
      `).join("")}
    </section>
  `}function je(t){return!t||!String(t).trim()?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${e(i("cv.secObjective"))}</h3>
      <div class="cv-entry-desc">${Ea(t)}</div>
    </section>
  `}function Fe(t={},a="t0"){const n=ee.some(c=>c.code===a)?a:"t0",o=(t==null?void 0:t.fullName)||"Chưa cập nhật họ tên",s=(t==null?void 0:t.headline)||"",r=Array.isArray(t==null?void 0:t.skills)?t.skills:[];if(n==="t2")return`
      <article class="cv-sheet cv-tpl-t2">
        <aside class="cv-aside">
          <div class="cv-aside-avatar-wrap">
            ${me(t)}
          </div>
          <div>
            <h2 class="cv-name">${e(o)}</h2>
            ${s?`<div class="cv-headline">${e(s)}</div>`:""}
          </div>
          <div>
            <div class="cv-aside-title">${e(i("cv.secContact"))}</div>
            ${he(t,!0)||`<div class="text-xs">${e(i("common.notUpdated"))}</div>`}
          </div>
          ${r.length>0?`<div>
                  <div class="cv-aside-title">${e(i("cv.secSkillsShort"))}</div>
                  ${Oe(r,!0)}
                </div>`:""}
        </aside>
        <div class="cv-main-col">
          ${je(t==null?void 0:t.objective)}
          ${Be(t==null?void 0:t.experience)}
          ${Ue(t==null?void 0:t.education)}
        </div>
      </article>
    `;const p=n==="t3"?`
        <header class="cv-sheet-header">
          ${me(t)}
          <h2 class="cv-name">${e(o)}</h2>
          ${s?`<div class="cv-headline">${e(s)}</div>`:""}
          ${he(t,!1)}
        </header>
      `:`
        <header class="cv-sheet-header">
          <div class="cv-sheet-header-row">
            ${me(t)}
            <div class="cv-sheet-header-info">
              <h2 class="cv-name">${e(o)}</h2>
              ${s?`<div class="cv-headline">${e(s)}</div>`:""}
              ${he(t,!1)}
            </div>
          </div>
        </header>
      `;return`
    <article class="cv-sheet cv-tpl-${e(n)}">
      ${p}
      <div class="cv-sheet-body">
        ${je(t==null?void 0:t.objective)}
        ${Be(t==null?void 0:t.experience)}
        ${Ue(t==null?void 0:t.education)}
        ${r.length>0?`<section class="cv-sec">
                <h3 class="cv-sec-title">${e(i("cv.secSkills"))}</h3>
                ${Oe(r,!1)}
              </section>`:""}
      </div>
    </article>
  `}function Ce(t,{onSaveTemplate:a}={}){var v,x,b;let n=(t==null?void 0:t.templateCode)||"t0",o=n,s=null;const r=()=>ee.map(m=>`
      <button
        type="button"
        class="cv-template-pill ${m.code===n?"is-active":""}"
        data-cv-tpl="${e(m.code)}"
      >
        <span class="cv-swatch" style="background-color: ${e(m.swatch)}"></span>
        <span>${e(m.name)}</span>
      </button>
    `).join(""),p=new ut({title:`Xem trước CV — ${(t==null?void 0:t.title)||"CV trực tuyến"}`,size:"xl",content:`
      <div class="cv-preview-toolbar no-print">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-xs font-semibold text-muted">Chọn mẫu hiển thị:</span>
          <div class="cv-template-pills" data-cv-tpl-bar>
            ${r()}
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
        ${Fe((t==null?void 0:t.content)||{},n)}
      </div>
    `,footer:`
      <button type="button" class="btn btn-primary" data-cv-preview-action="print">
        ${g("printer","icon-sm")}
        <span>In / Xuất PDF</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `,onClose:()=>{s&&s()}}).open(),c=(v=p.dialogEl)==null?void 0:v.querySelector("[data-cv-tpl-bar]"),k=(x=p.dialogEl)==null?void 0:x.querySelector("[data-cv-stage]"),w=(b=p.dialogEl)==null?void 0:b.querySelector('[data-cv-preview-action="save-tpl"]'),T=()=>{c&&(c.innerHTML=r()),k&&(k.innerHTML=Fe((t==null?void 0:t.content)||{},n)),w instanceof HTMLElement&&(w.hidden=n===o)};return p.dialogEl&&(s=tt(p.dialogEl,"click","[data-cv-tpl], [data-cv-preview-action]",async(m,l)=>{const f=l.getAttribute("data-cv-tpl");if(f){n=f,T();return}const d=l.getAttribute("data-cv-preview-action");if(d==="print"){document.body.classList.add("is-printing-cv");const u=()=>{document.body.classList.remove("is-printing-cv"),window.removeEventListener("afterprint",u)};window.addEventListener("afterprint",u);try{window.print()}finally{setTimeout(u,300)}return}if(d==="save-tpl"&&typeof a=="function"){const u=l instanceof HTMLButtonElement?l:null;et(u,!0,"Đang lưu...");try{await a(n),o=n,T(),H.success(`Đã áp dụng mẫu "${wa(n)}" cho CV.`)}catch(h){H.error((h==null?void 0:h.message)||"Không thể lưu mẫu CV.")}finally{et(u,!1)}}})),p}function Lt(t,a){const n=Number(t),o=Number(a);if(!Number.isFinite(n)&&!Number.isFinite(o))return i("common.negotiable");const s=r=>{const p=r/1e6;return Number.isInteger(p)?String(p):p.toFixed(1).replace(/\.0$/,"")};return n>0&&o>0?n===o?i("common.salarySingle",{val:s(n)}):i("common.salaryRange",{min:s(n),max:s(o)}):n>0?i("common.salaryFrom",{min:s(n)}):o>0?i("common.salaryTo",{max:s(o)}):i("common.negotiable")}function bt(t){if(!t)return"—";const n=String(t).slice(0,10).split("-");if(n.length!==3)return String(t);if(xt()==="en"){const o=new Date(Number(n[0]),Number(n[1])-1,Number(n[2]));if(!Number.isNaN(o.getTime()))return new Intl.DateTimeFormat("en-US",{month:"short",day:"2-digit",year:"numeric"}).format(o)}return`${n[2]}/${n[1]}/${n[0]}`}function bn(t){return t?(String(t).replace(/^(công ty|cty|tnhh|cổ phần|cp|tập đoàn)\s+/i,"").trim()||String(t)).split(/\s+/).filter(Boolean).slice(0,2).map(o=>o[0]).join("").toUpperCase():"DN"}function Ot({logoUrl:t,companyName:a,large:n=!1}={}){const o=n?"company-logo-box is-lg":"company-logo-box";return t?`<div class="${o}"><img src="${e(t)}" alt="Logo ${e(a||"Doanh nghiệp")}" loading="lazy" /></div>`:`<div class="${o}" aria-hidden="true">${e(bn(a))}</div>`}function ce(t){return!t||!String(t).trim()?'<span class="text-muted">Chưa cập nhật thông tin.</span>':e(String(t).trim()).replace(/\r?\n/g,"<br />")}function Sa(t){if(!t)return null;const a=String(t).trim();return/^https?:\/\//i.test(a)?a:null}async function vn(t){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}try{const a=document.createElement("textarea");a.value=t,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const n=document.execCommand("copy");return a.remove(),n}catch{return!1}}const fn=5*1024*1024,yn=3*1024*1024,$n=["image/jpeg","image/png","image/webp"],xn=["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"];function kn(t){return t?String(t).trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"CV"}function Je(t={}){return`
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
          <input type="text" class="form-control" data-field="school" maxlength="160" value="${e(t.school||"")}" placeholder="VD: Đại học Bách khoa Hà Nội" />
        </div>
        <div class="form-group mb-2">
          <label class="form-label">Thời gian</label>
          <input type="text" class="form-control" data-field="period" maxlength="60" value="${e(t.period||"")}" placeholder="VD: 2018 - 2022" />
        </div>
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Chuyên ngành</label>
        <input type="text" class="form-control" data-field="major" maxlength="160" value="${e(t.major||"")}" placeholder="VD: Kỹ thuật Phần mềm" />
      </div>
    </div>
  `}function Ke(t={}){return`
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
          <input type="text" class="form-control" data-field="company" maxlength="160" value="${e(t.company||"")}" placeholder="VD: TechCorp Việt Nam" />
        </div>
        <div class="form-group mb-2">
          <label class="form-label">Chức danh / Vị trí<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="role" maxlength="160" value="${e(t.role||"")}" placeholder="VD: Java Backend Developer" />
        </div>
      </div>
      <div class="form-group mb-2">
        <label class="form-label">Thời gian</label>
        <input type="text" class="form-control" data-field="period" maxlength="60" value="${e(t.period||"")}" placeholder="VD: 2022 - Hiện tại" />
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Mô tả công việc &amp; thành tựu</label>
        <textarea class="form-textarea" data-field="summary" maxlength="1500" placeholder="Mô tả trách nhiệm chính, dự án nổi bật...">${e(t.summary||"")}</textarea>
      </div>
    </div>
  `}function Ge(t={name:"",level:80}){const a=Number.isFinite(Number(t.level))?Math.max(0,Math.min(100,Number(t.level))):80;return`
    <div class="cv-repeater-item" data-skill-row>
      <div class="cv-skill-row">
        <input type="text" class="form-control" data-field="name" maxlength="100" value="${e(t.name||"")}" placeholder="Tên kỹ năng (VD: Java / Spring Boot)" />
        <input type="number" class="form-control" data-field="level" min="0" max="100" value="${e(a)}" aria-label="Mức độ thành thạo (%)" />
        <button type="button" class="btn btn-ghost btn-icon text-danger" data-remove-row aria-label="Xóa kỹ năng">
          ${g("trash","icon-sm")}
        </button>
      </div>
    </div>
  `}function Tn(t){var s,r;const a=t.cvType==="ONLINE",n=wa(t.templateCode),o=a?wt((s=t.content)==null?void 0:s.avatarUrl):"";return`
    <article class="cv-card ${t.isDefault?"is-default":""}" data-cv-id="${e(t.id)}">
      <div class="cv-card-top">
        <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
          ${o?`<img src="${e(o)}" alt="${e(((r=t.content)==null?void 0:r.fullName)||t.title)}" class="cv-card-avatar-thumb" />`:`<div class="cv-card-icon ${a?"":"is-upload"}">
                  ${g(a?"fileText":"upload")}
                </div>`}
          <div style="min-width: 0; flex: 1;">
            <h3 class="cv-card-title" title="${e(t.title)}">${e(t.title)}</h3>
            <div class="text-xs text-muted mt-1">
              ${a?`Mẫu hiển thị: <strong>${e(n)}</strong> · Cập nhật ${e(bt(t.updatedAt))}`:`Tệp: <strong>${e(t.fileName||"Tệp đính kèm")}</strong> · Cập nhật ${e(bt(t.updatedAt))}`}
            </div>
          </div>
        </div>
      </div>

      <div class="cv-card-badges">
        <span class="badge ${a?"badge-blue":"badge-slate"}">
          ${g(a?"fileText":"upload","icon-sm")}
          <span>${a?"CV trực tuyến":"File tải lên"}</span>
        </span>
        ${t.isDefault?`<span class="badge badge-green">
                ${g("star","icon-sm")}
                <span>Mặc định</span>
              </span>`:""}
        ${t.isPublic?`<span class="badge badge-amber">
                ${g("eye","icon-sm")}
                <span>Đang tìm việc</span>
              </span>`:'<span class="badge badge-slate">Riêng tư</span>'}
        ${t.activeApplicationCount>0?`<span class="badge badge-slate" title="CV đang gắn với đơn ứng tuyển đang xử lý nên tạm khóa xóa">
                ${g("lock","icon-sm")}
                <span>${e(t.activeApplicationCount)} đơn đang xử lý</span>
              </span>`:""}
      </div>

      <div class="cv-card-actions">
        <div class="flex items-center gap-2 flex-wrap">
          ${a?`
                <button type="button" class="btn btn-primary btn-sm" data-cv-action="preview" data-cv-id="${e(t.id)}">
                  ${g("printer","icon-sm")}
                  <span>Xem &amp; In A4</span>
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-cv-action="edit" data-cv-id="${e(t.id)}">
                  ${g("edit","icon-sm")}
                  <span>Chỉnh sửa</span>
                </button>
              `:`
                ${wt(t.fileUrl)?`<a href="${e(wt(t.fileUrl))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                        ${g("download","icon-sm")}
                        <span>Xem / Tải tệp</span>
                      </a>`:""}
                <button type="button" class="btn btn-secondary btn-sm" data-cv-action="replace-file" data-cv-id="${e(t.id)}">
                  ${g("upload","icon-sm")}
                  <span>Thay tệp</span>
                </button>
              `}
        </div>

        <div class="flex items-center gap-1 flex-wrap">
          ${t.isDefault?"":`<button type="button" class="btn btn-ghost btn-sm" data-cv-action="set-default" data-cv-id="${e(t.id)}" title="Đặt làm CV mặc định">
                  ${g("star","icon-sm")}
                  <span>Mặc định</span>
                </button>`}
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-cv-action="toggle-public"
            data-cv-id="${e(t.id)}"
            title="Bật hoặc tắt hiển thị cho Nhà tuyển dụng tìm kiếm"
          >
            ${g("eye","icon-sm")}
            <span>${t.isPublic?"Tắt tìm việc":"Bật tìm việc"}</span>
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-sm text-danger"
            data-cv-action="delete"
            data-cv-id="${e(t.id)}"
            aria-label="Xóa CV"
          >
            ${g("trash","icon-sm")}
            <span>Xóa</span>
          </button>
        </div>
      </div>
    </article>
  `}function wn({appRoot:t,query:a,navigate:n}){let o=!1,s=[];const{mainEl:r,cleanup:p}=Ut(t,{activePath:"/seeker/cvs",onNavigate:b=>n(b),onOpenChangePassword:()=>it(),onLogout:()=>ct(n),content:`
      <section class="page-header">
        <div>
          <h1>${e(i("cv.pageTitle"))}</h1>
          <p class="page-header-subtitle">
            ${e(i("cv.pageSubtitle"))}
          </p>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" class="btn btn-secondary btn-sm" data-cvs-action="open-upload">
            ${g("upload","icon-sm")}
            <span>${e(i("cv.uploadBtn"))}</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-cvs-action="open-create">
            ${g("plus","icon-sm")}
            <span>${e(i("cv.createBtn"))}</span>
          </button>
        </div>
      </section>

      <div id="seeker-cvs-body">
        ${Y({variant:"cards",count:4})}
      </div>
    `}),c=G("#seeker-cvs-body",r),k=()=>{if(c){if(s.length===0){c.innerHTML=Et({iconName:"fileText",title:"Bạn chưa có CV nào",description:"Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.",ctaLabel:"Tạo CV trực tuyến ngay",ctaAction:"open-create"});return}c.innerHTML=`<div class="cv-grid">${s.map(Tn).join("")}</div>`}},w=async()=>{if(c){c.innerHTML=Y({variant:"cards",count:4});try{const{data:b}=await j.get("/seeker/cvs");if(o)return;s=Array.isArray(b)?b:[],k()}catch(b){if(o)return;c.innerHTML=lt({title:"Không thể tải danh sách CV",message:(b==null?void 0:b.message)||"Đã xảy ra lỗi khi tải danh sách CV của bạn.",retryAction:"retry-cvs"})}}},T=async(b=null)=>{var z,X,ot,M,U,Q,Z;const m=!!b,{user:l}=nt();let f=null;if(!m){try{const W=await j.get("/seeker/profile");f=(W==null?void 0:W.data)||null}catch{f=null}if(o)return}const d=(b==null?void 0:b.content)||{fullName:(f==null?void 0:f.fullName)||(l==null?void 0:l.fullName)||"",headline:"",email:(f==null?void 0:f.email)||(l==null?void 0:l.email)||"",phone:(f==null?void 0:f.phone)||(l==null?void 0:l.phone)||"",address:(f==null?void 0:f.address)||"",avatarUrl:(f==null?void 0:f.avatarUrl)||"",gender:(f==null?void 0:f.gender)||"",dob:(f==null?void 0:f.dob)||"",objective:"",education:[{}],experience:[{}],skills:[{name:"",level:80}]},u=new Date().toLocaleDateString("en-CA");let h=wt(d.avatarUrl)||"",E=null,S=null;const y=()=>{S&&(URL.revokeObjectURL(S),S=null)},$=(W,dt)=>W?`<img src="${e(W)}" alt="${e(dt||"Avatar")}" />`:`<span>${e(kn(dt))}</span>`,L=d.gender||"",J=d.dob?String(d.dob).slice(0,10):"",F=new ut({title:m?"Chỉnh sửa CV trực tuyến":"Tạo CV trực tuyến mới",size:"lg",closeOnBackdrop:!1,content:`
        <form data-online-cv-form novalidate>
          <div data-form-alert></div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-title">Tiêu đề CV<span class="form-required">*</span></label>
              <input id="cv-title" name="title" type="text" class="form-control" maxlength="180" value="${e((b==null?void 0:b.title)||"")}" placeholder="VD: CV Java Backend Developer" required />
              <span class="form-error" data-error-for="title"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-template">Mẫu hiển thị A4<span class="form-required">*</span></label>
              <select id="cv-template" name="templateCode" class="form-select">
                ${ee.map(W=>`<option value="${e(W.code)}" ${((b==null?void 0:b.templateCode)||"t0")===W.code?"selected":""}>${e(W.name)} — ${e(W.desc)}</option>`).join("")}
              </select>
              <span class="form-error" data-error-for="templateCode"></span>
            </div>
          </div>

          <div class="form-group">
            <span class="form-label">${e(i("cv.avatarLabel"))}</span>
            <div class="cv-avatar-editor">
              <div class="cv-avatar-editor-preview" data-cv-avatar-preview>
                ${$(h,d.fullName)}
              </div>
              <div class="flex-col gap-2" style="min-width: 0; flex: 1;">
                <div class="flex items-center gap-2 flex-wrap">
                  <label for="cv-avatar-input" class="btn btn-secondary btn-sm">
                    ${g("upload","icon-sm")}
                    <span>${e(i("cv.chooseAvatar"))}</span>
                  </label>
                  <input id="cv-avatar-input" type="file" accept="image/jpeg,image/png,image/webp" hidden />
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm text-danger ${h?"":"hidden"}"
                    data-cv-avatar-remove
                  >
                    ${g("trash","icon-sm")}
                    <span>${e(i("cv.removeAvatar"))}</span>
                  </button>
                </div>
                <span class="form-hint" data-cv-avatar-hint>${e(i("cv.avatarHint"))}</span>
                <span class="form-error" data-error-for="avatarUrl"></span>
              </div>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-fullname">Họ và tên<span class="form-required">*</span></label>
              <input id="cv-fullname" name="fullName" type="text" class="form-control" maxlength="120" value="${e(d.fullName||"")}" required />
              <span class="form-error" data-error-for="fullName"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-headline">Vị trí mong muốn</label>
              <input id="cv-headline" name="headline" type="text" class="form-control" maxlength="120" value="${e(d.headline||"")}" placeholder="VD: Full-Stack Engineer" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-gender">${e(i("cv.genderLabel"))}</label>
              <select id="cv-gender" name="gender" class="form-select">
                <option value="">${e(i("cv.genderPlaceholder"))}</option>
                <option value="Nam" ${L==="Nam"?"selected":""}>${e(Mt("Nam"))}</option>
                <option value="Nữ" ${L==="Nữ"?"selected":""}>${e(Mt("Nữ"))}</option>
                <option value="Khác" ${L==="Khác"?"selected":""}>${e(Mt("Khác"))}</option>
              </select>
              <span class="form-error" data-error-for="gender"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-dob">${e(i("cv.dobLabel"))}</label>
              <input id="cv-dob" name="dob" type="date" class="form-control" max="${e(u)}" value="${e(J)}" />
              <span class="form-error" data-error-for="dob"></span>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-email">Email liên hệ<span class="form-required">*</span></label>
              <input id="cv-email" name="email" type="email" class="form-control" maxlength="120" value="${e(d.email||"")}" required />
              <span class="form-error" data-error-for="email"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-phone">Số điện thoại</label>
              <input id="cv-phone" name="phone" type="tel" class="form-control" maxlength="20" value="${e(d.phone||"")}" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-address">Địa chỉ</label>
            <input id="cv-address" name="address" type="text" class="form-control" maxlength="255" value="${e(d.address||"")}" placeholder="VD: Cầu Giấy, Hà Nội" />
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-objective">Mục tiêu nghề nghiệp</label>
            <textarea id="cv-objective" name="objective" class="form-textarea" maxlength="2000" placeholder="Tóm tắt định hướng phát triển và giá trị bạn mang lại...">${e(d.objective||"")}</textarea>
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
              ${(d.education&&d.education.length>0?d.education:[{}]).map(Je).join("")}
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
              ${(d.experience&&d.experience.length>0?d.experience:[{}]).map(Ke).join("")}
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
              ${(d.skills&&d.skills.length>0?d.skills:[{name:"",level:80}]).map(Ge).join("")}
            </div>
          </div>

          <div class="form-checkbox-row mt-4 mb-0">
            <label class="form-checkbox">
              <input type="checkbox" name="isDefault" ${b?b.isDefault?"checked":"":s.length===0?"checked":""} />
              <span>Đặt làm CV mặc định</span>
            </label>
            <label class="form-checkbox">
              <input type="checkbox" name="isPublic" ${b!=null&&b.isPublic?"checked":""} />
              <span>Bật chế độ Đang tìm việc (cho NTD tìm kiếm)</span>
            </label>
          </div>
        </form>
      `,footer:`
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        <button type="button" class="btn btn-primary" data-cv-submit>
          ${g("save","icon-sm")}
          <span>${m?"Lưu thay đổi":"Tạo CV"}</span>
        </button>
      `}).open(),V=(z=F.dialogEl)==null?void 0:z.querySelector("[data-online-cv-form]"),K=(X=F.dialogEl)==null?void 0:X.querySelector("[data-form-alert]"),R=(ot=F.dialogEl)==null?void 0:ot.querySelector("[data-cv-submit]"),A=(M=F.dialogEl)==null?void 0:M.querySelector("#cv-avatar-input"),N=(U=F.dialogEl)==null?void 0:U.querySelector("[data-cv-avatar-preview]"),O=(Q=F.dialogEl)==null?void 0:Q.querySelector("[data-cv-avatar-remove]"),C=(Z=F.dialogEl)==null?void 0:Z.querySelector("[data-cv-avatar-hint]"),P=W=>{var yt,Nt,At;const dt=(Nt=(yt=W.target)==null?void 0:yt.files)==null?void 0:Nt[0];if(dt){if(!$n.includes(dt.type)){H.error(i("cv.avatarTypeError")),W.target.value="";return}if(dt.size>yn){H.error(i("cv.avatarSizeError")),W.target.value="";return}y(),E=dt,S=URL.createObjectURL(dt),N&&(N.innerHTML=$(S,((At=V==null?void 0:V.querySelector("#cv-fullname"))==null?void 0:At.value)||d.fullName)),O==null||O.classList.remove("hidden"),C&&(C.textContent=i("cv.avatarPending"))}},B=()=>{var W;y(),E=null,h="",A&&(A.value=""),N&&(N.innerHTML=$("",((W=V==null?void 0:V.querySelector("#cv-fullname"))==null?void 0:W.value)||d.fullName)),O==null||O.classList.add("hidden"),C&&(C.textContent=i("cv.avatarHint"))};A==null||A.addEventListener("change",P),O==null||O.addEventListener("click",B);const D=tt(F.dialogEl,"click","[data-add-row], [data-remove-row]",(W,dt)=>{var Nt,At,ne,jt;const yt=dt.getAttribute("data-add-row");yt==="edu"?(Nt=G("[data-edu-list]",V))==null||Nt.insertAdjacentHTML("beforeend",Je()):yt==="exp"?(At=G("[data-exp-list]",V))==null||At.insertAdjacentHTML("beforeend",Ke()):yt==="skill"?(ne=G("[data-skill-list]",V))==null||ne.insertAdjacentHTML("beforeend",Ge()):dt.hasAttribute("data-remove-row")&&((jt=dt.closest(".cv-repeater-item"))==null||jt.remove())}),q=F.onClose;F.onClose=()=>{y(),A==null||A.removeEventListener("change",P),O==null||O.removeEventListener("click",B),D(),q&&q()};const _=async()=>{var Pe;if(!(V instanceof HTMLFormElement))return;mt(V),K&&(K.innerHTML="");const W=new FormData(V),dt=String(W.get("title")||"").trim(),yt=String(W.get("templateCode")||"t0"),Nt=String(W.get("fullName")||"").trim(),At=String(W.get("email")||"").trim(),ne=String(W.get("gender")||"").trim(),jt=String(W.get("dob")||"").trim(),Ft={};if(dt||(Ft.title="Vui lòng nhập tiêu đề CV."),Nt||(Ft.fullName="Vui lòng nhập họ và tên."),(!At||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(At))&&(Ft.email="Vui lòng nhập địa chỉ email hợp lệ."),jt&&jt>=u&&(Ft.dob=i("cv.dobPastError")),Object.keys(Ft).length>0){st(V,Ft);return}const Ra=Zt("[data-edu-row]",V).map(at=>{var ht,gt,Pt;return{school:((ht=G('[data-field="school"]',at))==null?void 0:ht.value.trim())||"",major:((gt=G('[data-field="major"]',at))==null?void 0:gt.value.trim())||"",period:((Pt=G('[data-field="period"]',at))==null?void 0:Pt.value.trim())||""}}).filter(at=>at.school),Va=Zt("[data-exp-row]",V).map(at=>{var ht,gt,Pt,Re;return{company:((ht=G('[data-field="company"]',at))==null?void 0:ht.value.trim())||"",role:((gt=G('[data-field="role"]',at))==null?void 0:gt.value.trim())||"",period:((Pt=G('[data-field="period"]',at))==null?void 0:Pt.value.trim())||"",summary:((Re=G('[data-field="summary"]',at))==null?void 0:Re.value.trim())||""}}).filter(at=>at.company&&at.role),Ia=Zt("[data-skill-row]",V).map(at=>{var ht,gt;return{name:((ht=G('[data-field="name"]',at))==null?void 0:ht.value.trim())||"",level:Math.max(0,Math.min(100,Number((gt=G('[data-field="level"]',at))==null?void 0:gt.value)||0))}}).filter(at=>at.name);et(R,!0,"Đang lưu...");try{if(E){const ht=new FormData;ht.append("file",E);const gt=await j.post("/seeker/cvs/avatar",ht);h=((Pe=gt==null?void 0:gt.data)==null?void 0:Pe.avatarUrl)||h,E=null}const at={title:dt,templateCode:yt,isDefault:!!W.get("isDefault"),isPublic:!!W.get("isPublic"),content:{fullName:Nt,headline:String(W.get("headline")||"").trim(),email:At,phone:String(W.get("phone")||"").trim(),address:String(W.get("address")||"").trim(),avatarUrl:h||null,gender:ne||null,dob:jt||null,objective:String(W.get("objective")||"").trim(),education:Ra,experience:Va,skills:Ia}};m?(await j.put(`/seeker/cvs/${b.id}`,at),H.success("Đã cập nhật CV trực tuyến thành công.")):(await j.post("/seeker/cvs",at),H.success("Đã tạo CV trực tuyến mới.")),F.close(),w()}catch(at){if(at instanceof vt&&at.errors){const ht={};Object.entries(at.errors).forEach(([gt,Pt])=>{ht[gt.replace(/^content\./,"")]=Pt}),st(V,ht)}K&&(K.innerHTML=`<div class="form-alert form-alert-error">${g("alertCircle","icon-sm")}<span>${e((at==null?void 0:at.message)||"Không thể lưu CV.")}</span></div>`)}finally{et(R,!1)}};R==null||R.addEventListener("click",_),V==null||V.addEventListener("submit",W=>{W.preventDefault(),_()})},v=(b=null)=>{var E,S,y;const m=!!b,l=new ut({title:m?"Thay thế tệp CV đính kèm":"Tải lên CV (PDF / DOC / DOCX)",size:"sm",closeOnBackdrop:!1,content:`
        <form data-upload-cv-form novalidate>
          <div data-upload-alert></div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-title">Tiêu đề CV<span class="form-required">*</span></label>
            <input id="upload-cv-title" name="title" type="text" class="form-control" maxlength="180" value="${e((b==null?void 0:b.title)||"")}" placeholder="VD: CV Nguyễn Minh Anh - PDF" required />
            <span class="form-error" data-error-for="title"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-file">
              ${m?"Chọn tệp CV mới thay thế":"Chọn tệp CV"}<span class="form-required">*</span>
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

          ${m?"":`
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
          <span>${m?"Cập nhật tệp":"Tải lên CV"}</span>
        </button>
      `}).open(),f=(E=l.dialogEl)==null?void 0:E.querySelector("[data-upload-cv-form]"),d=(S=l.dialogEl)==null?void 0:S.querySelector("[data-upload-alert]"),u=(y=l.dialogEl)==null?void 0:y.querySelector("[data-upload-submit]"),h=async()=>{var R;if(!(f instanceof HTMLFormElement))return;mt(f),d&&(d.innerHTML="");const $=f.elements.namedItem("title"),L=f.elements.namedItem("file"),J=$&&"value"in $?$.value.trim():"",F=L instanceof HTMLInputElement?(R=L.files)==null?void 0:R[0]:null,V={};if(J||(V.title="Vui lòng nhập tiêu đề CV."),F?F.size>fn?V.file="Kích thước tệp không được vượt quá 5MB.":F.type&&!xn.includes(F.type)&&(V.file="Chỉ chấp nhận tệp định dạng PDF, DOC hoặc DOCX."):V.file="Vui lòng chọn tệp PDF, DOC hoặc DOCX.",Object.keys(V).length>0){st(f,V);return}const K=new FormData;if(K.append("title",J),K.append("file",F),!m){const A=f.elements.namedItem("isDefault"),N=f.elements.namedItem("isPublic");K.append("isDefault",String(!!(A instanceof HTMLInputElement&&A.checked))),K.append("isPublic",String(!!(N instanceof HTMLInputElement&&N.checked)))}et(u,!0,"Đang tải lên...");try{m?(await j.patch(`/seeker/cvs/${b.id}/settings`,K),H.success("Đã thay thế tệp CV mới thành công.")):(await j.post("/seeker/cvs/upload",K),H.success("Tải lên tệp CV thành công.")),l.close(),w()}catch(A){d&&(d.innerHTML=`<div class="form-alert form-alert-error">${g("alertCircle","icon-sm")}<span>${e((A==null?void 0:A.message)||"Không thể tải lên tệp CV.")}</span></div>`)}finally{et(u,!1)}};u==null||u.addEventListener("click",h),f==null||f.addEventListener("submit",$=>{$.preventDefault(),h()})},x=tt(r,"click","[data-cvs-action], [data-cv-action], [data-action]",async(b,m)=>{const l=m.getAttribute("data-action");if(l==="retry-cvs"){w();return}if(l==="open-create"){T(null);return}const f=m.getAttribute("data-cvs-action");if(f==="open-create"){T(null);return}if(f==="open-upload"){v(null);return}const d=m.getAttribute("data-cv-action"),u=Number(m.getAttribute("data-cv-id")),h=s.find(E=>E.id===u);if(!(!d||!h)){if(d==="preview"){Ce(h,{onSaveTemplate:async E=>{const{data:S}=await j.patch(`/seeker/cvs/${h.id}/settings`,{templateCode:E}),y=s.findIndex($=>$.id===h.id);y!==-1&&(s[y]=S),k()}});return}if(d==="edit"){T(h);return}if(d==="replace-file"){v(h);return}if(d==="set-default"){try{await j.patch(`/seeker/cvs/${h.id}/settings`,{isDefault:!0}),H.success(`Đã đặt "${h.title}" làm CV mặc định.`),w()}catch(E){H.error((E==null?void 0:E.message)||"Không thể đặt CV mặc định.")}return}if(d==="toggle-public"){const E=!h.isPublic;try{await j.patch(`/seeker/cvs/${h.id}/settings`,{isPublic:E}),H.success(E?`Đã bật chế độ Đang tìm việc cho "${h.title}".`:`Đã chuyển "${h.title}" sang chế độ riêng tư.`),w()}catch(S){H.error((S==null?void 0:S.message)||"Không thể cập nhật trạng thái hiển thị.")}return}if(d==="delete"){if(!await ft({title:"Xóa CV vào Thùng rác",message:`Bạn có chắc chắn muốn chuyển "${h.title}" vào Thùng rác? (Không thể xóa nếu CV đang gắn với đơn ứng tuyển đang xử lý.)`,confirmLabel:"Xóa CV",variant:"danger"}))return;try{await j.delete(`/seeker/cvs/${h.id}`),H.success("Đã chuyển CV vào Thùng rác."),w()}catch(S){H.error((S==null?void 0:S.message)||"Không thể xóa CV này.")}}}});return w().then(()=>{!o&&(a==null?void 0:a.get("action"))==="create"&&T(null)}),()=>{o=!0,x(),p()}}const En=5*1024*1024,Sn=/\.(pdf|doc|docx)$/i;function La(t,{onSuccess:a,onGoToCvs:n}={}){var B;const o=t.jobId??t.id,s=t.companyName||((B=t.company)==null?void 0:B.companyName)||"Doanh nghiệp";let r=!1,p=!1,c="existing",k=[],w=null,T=null,v=null,x=null;const b=new ut({title:"Nộp hồ sơ ứng tuyển",size:"md",content:`
      <div class="apply-job-banner mb-4">
        <div class="font-semibold" style="color: var(--tx); line-height: 1.35;">${e(t.title)}</div>
        <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
          <span>${e(s)}</span>
          ${t.salaryMin!=null||t.salaryMax!=null?`<span>·</span><span style="color: var(--pr); font-weight: 600;">${e(Lt(t.salaryMin,t.salaryMax))}</span>`:""}
          ${t.deadline?`<span>·</span><span>Hạn nộp: ${e(bt(t.deadline))}</span>`:""}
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
          <div id="apply-cv-list">${Y({variant:"lines",count:3})}</div>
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
    `,onClose:()=>{r=!0,v&&v(),x&&x()}}).open(),m=b.dialogEl,l=m==null?void 0:m.querySelector("#apply-job-form"),f=m==null?void 0:m.querySelector("#apply-form-alert"),d=m==null?void 0:m.querySelector("#apply-existing-section"),u=m==null?void 0:m.querySelector("#apply-upload-section"),h=m==null?void 0:m.querySelector("#apply-cv-list"),E=m==null?void 0:m.querySelector("#apply-cv-error");m==null||m.querySelector("#apply-cv-file");const S=m==null?void 0:m.querySelector("#apply-file-hint"),y=m==null?void 0:m.querySelector("#apply-file-error"),$=m==null?void 0:m.querySelector("#apply-cover-letter"),L=m==null?void 0:m.querySelector("#apply-cover-counter"),J=m==null?void 0:m.querySelector("#apply-cover-error"),F=m==null?void 0:m.querySelector("#apply-submit-btn"),V=()=>{f&&(f.className="hidden",f.innerHTML=""),[E,y,J].forEach(D=>{D&&(D.textContent="",D.classList.add("hidden"))})},K=D=>{f&&(f.className="form-alert form-alert-error",f.innerHTML=`${g("alertCircle","icon-sm")}<span>${e(D)}</span>`)},R=(D,q)=>{D&&(D.textContent=q,D.classList.remove("hidden"))},A=D=>{c=D,V(),m==null||m.querySelectorAll("[data-apply-mode-card]").forEach(q=>{const z=q.getAttribute("data-apply-mode-card")===c;q.classList.toggle("is-selected",z);const X=q.querySelector('input[type="radio"]');X&&(X.checked=z)}),d==null||d.classList.toggle("hidden",c!=="existing"),u==null||u.classList.toggle("hidden",c!=="upload")},N=()=>{if(!h)return;if(!k.length){h.innerHTML=`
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
      `;return}const D=[...k].sort((q,_)=>+!!_.isDefault-+!!q.isDefault);(!w||!D.some(q=>q.id===w))&&(w=D[0].id),h.innerHTML=`
      <div class="apply-cv-list">
        ${D.map(q=>{const _=q.id===w,z=q.cvType==="ONLINE";return`
              <label class="apply-cv-option ${_?"is-selected":""}" data-apply-cv-option="${e(q.id)}">
                <input
                  type="radio"
                  name="selectedCvId"
                  value="${e(q.id)}"
                  ${_?"checked":""}
                />
                <div class="apply-cv-option-body">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-semibold text-sm" style="color: var(--tx);">${e(q.title)}</span>
                    ${q.isDefault?`<span class="badge badge-blue">${g("star","icon-sm")}<span>Mặc định</span></span>`:""}
                    <span class="badge ${z?"badge-green":"badge-slate"}">
                      ${e(z?"CV trực tuyến":"File tải lên")}
                    </span>
                  </div>
                  <div class="text-xs text-muted mt-1">
                    ${z?`Mẫu ${e(q.templateCode||"t0").toUpperCase()} · Cập nhật ${e(bt(q.updatedAt))}`:`${e(q.fileName||"Tệp đính kèm")} · Cập nhật ${e(bt(q.updatedAt))}`}
                  </div>
                </div>
              </label>
            `}).join("")}
      </div>
    `},O=async()=>{if(h){h.innerHTML=Y({variant:"lines",count:3});try{const{data:D}=await j.get("/seeker/cvs");if(r)return;k=Array.isArray(D)?D:[],N()}catch(D){if(r)return;h.innerHTML=`
        <div class="form-alert form-alert-error" style="margin-bottom: 0;">
          ${g("alertCircle","icon-sm")}
          <span>${e((D==null?void 0:D.message)||"Không thể tải danh sách CV. Bạn có thể thử tải lại hoặc tải lên CV mới.")}</span>
        </div>
      `}}},C=D=>{p=D,F&&(F.disabled=D,F.innerHTML=D?"<span>Đang gửi hồ sơ...</span>":`${g("send","icon-sm")}<span>Xác nhận ứng tuyển</span>`)},P=async D=>{var _;if(D.preventDefault(),p)return;V();const q=(($==null?void 0:$.value)||"").trim();if(q.length>3e3){R(J,"Thư giới thiệu tối đa 3000 ký tự.");return}if(c==="existing"){if(!w){R(E,"Vui lòng chọn một CV để ứng tuyển hoặc chuyển sang Tải lên CV mới.");return}}else{if(!T){R(y,"Vui lòng chọn tệp CV định dạng PDF, DOC hoặc DOCX.");return}if(!Sn.test(T.name)){R(y,"Chỉ chấp nhận tệp định dạng .pdf, .doc hoặc .docx.");return}if(T.size>En){R(y,"Dung lượng tệp CV vượt quá giới hạn tối đa 5MB.");return}}C(!0);try{let z;if(c==="existing")z=await j.post("/applications",{jobId:o,cvId:w,coverLetter:q||null});else{const X=new FormData;X.append("jobId",String(o)),X.append("file",T);const ot=(((_=m==null?void 0:m.querySelector("#apply-cv-title"))==null?void 0:_.value)||"").trim();ot&&X.append("cvTitle",ot),q&&X.append("coverLetter",q),z=await j.post("/applications",X)}if(r)return;H.success((z==null?void 0:z.message)||"Nộp hồ sơ ứng tuyển thành công!"),b.close(),typeof a=="function"&&a(z==null?void 0:z.data)}catch(z){if(r)return;C(!1),K((z==null?void 0:z.message)||"Không thể nộp hồ sơ ứng tuyển. Vui lòng thử lại."),H.error((z==null?void 0:z.message)||"Nộp hồ sơ ứng tuyển thất bại.")}};return l==null||l.addEventListener("submit",P),$==null||$.addEventListener("input",()=>{L&&(L.textContent=`${$.value.length} / 3000`)}),m&&(v=tt(m,"click","[data-apply-action]",(D,q)=>{const _=q.getAttribute("data-apply-action");if(_==="switch-upload"){A("upload");return}_==="go-cvs"&&(b.close(),typeof n=="function"&&n())}),x=tt(m,"change",'input[name="applyMode"], input[name="selectedCvId"], #apply-cv-file',(D,q)=>{var _;if(q.name==="applyMode"){A(q.value);return}if(q.name==="selectedCvId"){w=Number(q.value),m.querySelectorAll("[data-apply-cv-option]").forEach(z=>{z.classList.toggle("is-selected",Number(z.getAttribute("data-apply-cv-option"))===w)});return}q.id==="apply-cv-file"&&q instanceof HTMLInputElement&&(T=((_=q.files)==null?void 0:_[0])||null,S&&(S.textContent=T?`Đã chọn: ${T.name} (${(T.size/1024/1024).toFixed(2)} MB)`:"Chấp nhận định dạng PDF, DOC, DOCX với dung lượng tối đa 5MB."),y&&(y.textContent="",y.classList.add("hidden")))})),O(),b}const Ln={APPROVED:{label:"Đang tuyển",cls:"badge-green"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},DRAFT:{label:"Bản nháp",cls:"badge-slate"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}};function ae(t,{onOpenCompany:a,onLoaded:n,onSavedChange:o,onApplied:s,onNavigate:r}={}){var h,E,S;let p=!1,c=null,k=!1,w=null;const T=new ut({title:"Chi tiết Tin tuyển dụng",size:"lg",content:`<div data-job-detail-body>${Y({variant:"lines",count:7})}</div>`,footer:`
      <div class="job-detail-footer-actions" data-job-detail-footer>
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${g("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      </div>
    `,onClose:()=>{p=!0,w&&w()}}).open(),v=(h=T.dialogEl)==null?void 0:h.querySelector("[data-job-detail-body]"),x=(E=T.dialogEl)==null?void 0:E.querySelector(".modal-title"),b=(S=T.dialogEl)==null?void 0:S.querySelector("[data-job-detail-footer]"),m=()=>{if(!b)return;const{role:y}=nt(),$=y===I.SEEKER||y===I.GUEST;if(!c||!$){b.innerHTML=`
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${g("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      `;return}const L=!!c.saved,J=!!c.expired,F=c.status==="APPROVED",V=!!c.alreadyApplied,K=J||!F||V;let R="Ứng tuyển ngay",A="send";V?(R="Đã ứng tuyển",A="checkCircle"):J?(R="Đã hết hạn",A="clock"):F||(R="Ngừng tuyển",A="lock"),b.innerHTML=`
      <button type="button" class="btn btn-soft" data-job-action="share">
        ${g("share2","icon-sm")}
        <span>Chia sẻ</span>
      </button>
      <button
        type="button"
        class="btn ${L?"btn-saved-active":"btn-secondary"}"
        data-job-action="toggle-save"
        ${k?"disabled":""}
      >
        ${g("bookmark","icon-sm")}
        <span>${L?"Đã lưu":"Lưu việc làm"}</span>
      </button>
      <button
        type="button"
        class="btn ${K?"btn-secondary":"btn-primary"}"
        data-job-action="apply"
        ${K?"disabled":""}
      >
        ${g(A,"icon-sm")}
        <span>${e(R)}</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `},l=y=>{if(!v)return;c=y,x&&(x.textContent=y.title||"Chi tiết Tin tuyển dụng");const $=y.company,L=Sa($==null?void 0:$.website),J=Ln[y.status]||{label:y.status,cls:"badge-slate"};v.innerHTML=`
      <div class="detail-header-row">
        ${Ot({logoUrl:$==null?void 0:$.logoUrl,companyName:$==null?void 0:$.companyName,large:!0})}
        <div style="flex: 1; min-width: 0;">
          <h3 style="line-height: 1.3;">${e(y.title)}</h3>
          ${$?`
                <button
                  type="button"
                  class="job-card-company-btn mt-2"
                  style="font-size: 0.875rem;"
                  data-job-action="open-company"
                  data-company-id="${e($.id)}"
                >
                  <span>${e($.companyName)}</span>
                  ${$.verified?`<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
                </button>
              `:""}
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${y.expired?`<span class="badge badge-red">
                    ${g("clock","icon-sm")}
                    <span>Đã hết hạn</span>
                  </span>`:`<span class="badge ${e(J.cls)}">
                    ${g("checkCircle","icon-sm")}
                    <span>${e(J.label)}</span>
                  </span>`}
            ${y.industryName?`<span class="badge badge-blue">${e(y.industryName)}</span>`:""}
            <span class="badge badge-slate">
              ${g("calendar","icon-sm")}
              <span>Hạn nộp: ${e(bt(y.deadline))}</span>
            </span>
            <span class="badge badge-slate">
              ${g("eye","icon-sm")}
              <span>${e(y.viewCount)} lượt xem</span>
            </span>
          </div>
        </div>
      </div>

      ${y.expired?`
            <div class="form-alert form-alert-warning mb-4">
              ${g("alertTriangle","icon-sm")}
              <span>Tin tuyển dụng này đã quá hạn nộp hồ sơ (${e(bt(y.deadline))}).</span>
            </div>
          `:""}

      <div class="detail-meta-grid">
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("dollarSign","icon-sm")}<span>Mức lương</span></div>
          <div class="detail-meta-value" style="color: var(--pr);">
            ${e(Lt(y.salaryMin,y.salaryMax))}
          </div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("mapPin","icon-sm")}<span>Địa điểm</span></div>
          <div class="detail-meta-value">${e(y.location)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("briefcase","icon-sm")}<span>Hình thức</span></div>
          <div class="detail-meta-value">${e(y.workType)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("award","icon-sm")}<span>Cấp bậc</span></div>
          <div class="detail-meta-value">${e(y.level)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("clock","icon-sm")}<span>Kinh nghiệm</span></div>
          <div class="detail-meta-value">${e(y.experienceReq||"Không yêu cầu")}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("users","icon-sm")}<span>Số lượng tuyển</span></div>
          <div class="detail-meta-value">${e(y.quantity)} ứng viên</div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Mô tả công việc</h4>
        <div class="detail-richtext">${ce(y.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Yêu cầu ứng viên</h4>
        <div class="detail-richtext">${ce(y.requirements)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Quyền lợi được hưởng</h4>
        <div class="detail-richtext">${ce(y.benefits)}</div>
      </div>

      ${$?`
            <div class="detail-section">
              <h4 class="detail-section-title">Thông tin doanh nghiệp</h4>
              <div class="company-mini-card">
                <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
                  ${Ot({logoUrl:$.logoUrl,companyName:$.companyName})}
                  <div style="min-width: 0;">
                    <div class="font-semibold flex items-center gap-1" style="color: var(--tx);">
                      <span class="truncate">${e($.companyName)}</span>
                      ${$.verified?`<span class="verified-inline-icon" title="Đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
                    </div>
                    <div class="text-xs text-muted mt-1">
                      ${e([$.companySize,$.address].filter(Boolean).join(" · ")||"Thông tin doanh nghiệp trên JobWeb")}
                    </div>
                    ${L?`<a href="${e(L)}" target="_blank" rel="noopener noreferrer" class="text-xs flex items-center gap-1 mt-1">
                            <span>${e(L)}</span>
                            ${g("externalLink","icon-sm")}
                          </a>`:""}
                  </div>
                </div>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-job-action="open-company"
                  data-company-id="${e($.id)}"
                >
                  ${g("building","icon-sm")}
                  <span>Xem hồ sơ công ty</span>
                </button>
              </div>
            </div>
          `:""}
    `,m()},f=async()=>{if(!c||k)return;const{role:y}=nt();if(y===I.GUEST){H.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),kt({onSuccess:()=>{p||u()}});return}if(y!==I.SEEKER){H.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}k=!0,m();try{if(c.saved){if(await j.delete(`/seeker/saved-jobs/${encodeURIComponent(c.id)}`),p)return;c={...c,saved:!1},H.success("Đã bỏ lưu việc làm.")}else{if(await j.post(`/seeker/saved-jobs/${encodeURIComponent(c.id)}`),p)return;c={...c,saved:!0},H.success("Đã lưu việc làm vào danh sách của bạn.")}typeof o=="function"&&o(c.id,c.saved)}catch($){p||H.error(($==null?void 0:$.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{k=!1,p||m()}},d=()=>{if(!c||c.expired||c.status!=="APPROVED"||c.alreadyApplied)return;const{role:y}=nt();if(y===I.GUEST){H.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để nộp hồ sơ ứng tuyển."),kt({onSuccess:()=>{p||u()}});return}if(y!==I.SEEKER){H.warning("Chỉ tài khoản Ứng viên mới có thể ứng tuyển.");return}La(c,{onSuccess:()=>{p||!c||(c={...c,alreadyApplied:!0},m(),typeof s=="function"&&s(c.id))},onGoToCvs:()=>{T.close(),typeof r=="function"&&r("/seeker/cvs")}})},u=async()=>{if(v){v.innerHTML=Y({variant:"lines",count:7});try{const{data:y}=await j.get(`/jobs/${encodeURIComponent(t)}`);if(p)return;l(y),typeof n=="function"&&n(y)}catch(y){if(p)return;v.innerHTML=lt({title:"Không thể tải chi tiết việc làm",message:(y==null?void 0:y.message)||"Tin tuyển dụng không tồn tại hoặc đã ngừng hiển thị.",retryAction:"retry-job-detail"})}}};return T.dialogEl&&(w=tt(T.dialogEl,"click","[data-job-action], [data-action]",async(y,$)=>{var F;if($.getAttribute("data-action")==="retry-job-detail"){u();return}const J=$.getAttribute("data-job-action");if(J==="share"){const V=(c==null?void 0:c.id)||t,K=`${window.location.origin}${window.location.pathname}#/?job=${encodeURIComponent(V)}`;await vn(K)?H.success("Đã sao chép đường dẫn tin tuyển dụng vào clipboard!"):H.info(`Đường dẫn chia sẻ: ${K}`);return}if(J==="toggle-save"){await f();return}if(J==="apply"){d();return}if(J==="open-company"){const V=Number($.getAttribute("data-company-id")||((F=c==null?void 0:c.company)==null?void 0:F.id));Number.isFinite(V)&&(T.close(),typeof a=="function"&&a(V))}})),u(),T}function Ae(t,{onOpenJob:a}={}){var w,T;let n=!1,o=null;const s=new ut({title:"Hồ sơ Doanh nghiệp",size:"lg",content:`<div data-company-modal-body>${Y({variant:"lines",count:6})}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{n=!0,o&&o()}}).open(),r=(w=s.dialogEl)==null?void 0:w.querySelector("[data-company-modal-body]"),p=(T=s.dialogEl)==null?void 0:T.querySelector(".modal-title"),c=v=>{if(!r)return;p&&(p.textContent=v.companyName||"Hồ sơ Doanh nghiệp");const x=Sa(v.website),b=Array.isArray(v.openJobs)?v.openJobs:[];r.innerHTML=`
      <div class="detail-header-row">
        ${Ot({logoUrl:v.logoUrl,companyName:v.companyName,large:!0})}
        <div style="flex: 1; min-width: 0;">
          <div class="flex items-center gap-2 flex-wrap">
            <h3>${e(v.companyName)}</h3>
            ${v.verified?`<span class="badge badge-green">
                    ${g("checkCircle","icon-sm")}
                    <span>Đã xác minh</span>
                  </span>`:'<span class="badge badge-slate">Chưa xác minh</span>'}
          </div>
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${v.industryName?`<span class="badge badge-blue">${e(v.industryName)}</span>`:""}
            ${v.companySize?`<span class="badge badge-slate">
                    ${g("users","icon-sm")}
                    <span>${e(v.companySize)}</span>
                  </span>`:""}
            <span class="badge badge-slate">
              ${g("briefcase","icon-sm")}
              <span>${e(v.openJobCount)} vị trí đang tuyển</span>
            </span>
          </div>
        </div>
      </div>

      <div class="company-info-list">
        <div class="company-info-item">
          ${g("mapPin","icon-sm")}
          <span>${e(v.address||"Chưa cập nhật địa chỉ")}</span>
        </div>
        <div class="company-info-item">
          ${g("globe","icon-sm")}
          ${x?`<a href="${e(x)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 truncate">
                  <span class="truncate">${e(x)}</span>
                  ${g("externalLink","icon-sm")}
                </a>`:'<span class="text-muted">Chưa cập nhật website</span>'}
        </div>
        ${v.contactEmail?`<div class="company-info-item">
                ${g("mail","icon-sm")}
                <span class="truncate">${e(v.contactEmail)}</span>
              </div>`:""}
        ${v.contactPhone?`<div class="company-info-item">
                ${g("phone","icon-sm")}
                <span>${e(v.contactPhone)}</span>
              </div>`:""}
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Giới thiệu doanh nghiệp</h4>
        <div class="detail-richtext">${ce(v.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Vị trí đang tuyển (${e(b.length)})</h4>
        ${b.length===0?Et({iconName:"briefcase",title:"Hiện chưa có vị trí đang mở tuyển",description:"Doanh nghiệp này chưa có tin tuyển dụng nào đang hoạt động."}):`
              <div class="flex-col gap-2">
                ${b.map(m=>`
                  <div class="company-open-job-item">
                    <div style="flex: 1; min-width: 220px;">
                      <button
                        type="button"
                        class="job-card-title-btn"
                        data-company-open-job="${e(m.id)}"
                      >
                        ${e(m.title)}
                      </button>
                      <div class="job-card-meta-muted mt-2">
                        <span class="job-card-meta-item">
                          ${g("mapPin","icon-sm")}
                          <span>${e(m.location)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${g("briefcase","icon-sm")}
                          <span>${e(m.workType)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${g("calendar","icon-sm")}
                          <span>Hạn nộp: ${e(bt(m.deadline))}</span>
                        </span>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="job-salary-tag">${e(Lt(m.salaryMin,m.salaryMax))}</span>
                      <button
                        type="button"
                        class="btn btn-soft btn-sm"
                        data-company-open-job="${e(m.id)}"
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                `).join("")}
              </div>
            `}
      </div>
    `},k=async()=>{if(r){r.innerHTML=Y({variant:"lines",count:6});try{const{data:v}=await j.get(`/companies/${encodeURIComponent(t)}`);if(n)return;c(v)}catch(v){if(n)return;r.innerHTML=lt({title:"Không thể tải hồ sơ doanh nghiệp",message:(v==null?void 0:v.message)||"Doanh nghiệp không tồn tại hoặc đã ngừng hoạt động.",retryAction:"retry-company"})}}};return s.dialogEl&&(o=tt(s.dialogEl,"click","[data-action], [data-company-open-job]",(v,x)=>{if(x.getAttribute("data-action")==="retry-company"){k();return}const m=x.getAttribute("data-company-open-job");if(m){const l=Number(m);s.close(),typeof a=="function"&&Number.isFinite(l)&&a(l)}})),k(),s}function Cn(t){if(!t)return"";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function An(t,a){const n=a.has(t.jobId),o=!t.canApply||t.expired||t.alreadyApplied;let s="Ứng tuyển ngay",r="send";return t.alreadyApplied?(s="Đã ứng tuyển",r="checkCircle"):t.expired?(s="Đã hết hạn",r="clock"):t.canApply||(s="Ngừng tuyển",r="lock"),`
    <article class="job-card ${t.expired?"is-expired":""}" data-saved-job-id="${e(t.jobId)}">
      <div class="job-card-top">
        ${Ot({logoUrl:t.companyLogoUrl,companyName:t.companyName})}
        <div class="job-card-head">
          <button
            type="button"
            class="job-card-title-btn"
            data-saved-action="open-job"
            data-job-id="${e(t.jobId)}"
          >
            ${e(t.title)}
          </button>
          <button
            type="button"
            class="job-card-company-btn"
            data-saved-action="open-company"
            data-company-id="${e(t.companyId)}"
          >
            <span class="truncate">${e(t.companyName||"Doanh nghiệp")}</span>
            ${t.companyVerified?`<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
          </button>
        </div>
        <span class="job-salary-tag">
          ${e(Lt(t.salaryMin,t.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${g("mapPin","icon-sm")}
          <span>${e(t.location)}</span>
        </span>
        <span class="job-meta-pill">
          ${g("briefcase","icon-sm")}
          <span>${e(t.workType)}</span>
        </span>
        <span class="job-meta-pill">
          ${g("award","icon-sm")}
          <span>${e(t.level)}</span>
        </span>
        ${t.industryName?`<span class="job-meta-pill">${e(t.industryName)}</span>`:""}
        ${t.alreadyApplied?`<span class="badge badge-green">${g("checkCircle","icon-sm")}<span>Đã ứng tuyển</span></span>`:""}
        ${t.expired?`<span class="badge badge-red">${g("clock","icon-sm")}<span>Đã hết hạn</span></span>`:""}
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          <span class="job-card-meta-item">
            ${g("calendar","icon-sm")}
            <span>Hạn nộp: ${e(bt(t.deadline))}</span>
          </span>
          <span class="job-card-meta-item">
            ${g("bookmark","icon-sm")}
            <span>Đã lưu: ${e(Cn(t.savedAt))}</span>
          </span>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            data-saved-action="unsave"
            data-job-id="${e(t.jobId)}"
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
            data-job-id="${e(t.jobId)}"
            ${o?"disabled":""}
          >
            ${g(r,"icon-sm")}
            <span>${e(s)}</span>
          </button>
        </div>
      </div>
    </article>
  `}function Nn({appRoot:t,navigate:a}){let n=!1,o=[],s="",r="ALL";const p=new Set,c=$=>Bt($,a),{mainEl:k,cleanup:w}=Ut(t,{activePath:"/seeker/saved",onNavigate:$=>a($),onOpenLogin:()=>kt({onSuccess:c}),onOpenRegister:()=>qt({onSuccess:c}),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
        ${Y({variant:"cards",count:4})}
      </section>
    `}),T=G("#saved-quick-search",k),v=G("#saved-summary-text",k),x=G("#saved-jobs-container",k),b=()=>{const $=s.trim().toLowerCase();return o.filter(L=>r==="ACTIVE"&&(L.expired||L.status!=="APPROVED")||r==="EXPIRED"&&!L.expired||r==="APPLIED"&&!L.alreadyApplied?!1:$?[L.title,L.companyName,L.location,L.industryName,L.level].filter(Boolean).join(" ").toLowerCase().includes($):!0)},m=()=>{k==null||k.querySelectorAll("[data-saved-status]").forEach($=>{const J=$.getAttribute("data-saved-status")===r;$.classList.toggle("btn-primary",J),$.classList.toggle("btn-secondary",!J)})},l=()=>{if(!x)return;const $=b();if(v&&(v.textContent=o.length===0?"Bạn chưa lưu tin tuyển dụng nào.":`Đang hiển thị ${$.length} / ${o.length} việc làm đã lưu (sắp xếp mới lưu nhất).`),o.length===0){x.innerHTML=Et({iconName:"bookmark",title:"Chưa có việc làm đã lưu",description:"Nhấn nút Lưu trên các tin tuyển dụng để đánh dấu và quay lại ứng tuyển bất cứ lúc nào.",ctaLabel:"Khám phá việc làm ngay",ctaAction:"go-home"});return}if($.length===0){x.innerHTML=Et({iconName:"search",title:"Không có việc làm khớp bộ lọc",description:"Thử thay đổi từ khóa hoặc chọn lại trạng thái lọc để xem toàn bộ danh sách đã lưu.",ctaLabel:"Đặt lại bộ lọc",ctaAction:"reset-saved-filter"});return}x.innerHTML=`<div class="job-grid">${$.map(L=>An(L,p)).join("")}</div>`},f=async()=>{if(x){x.innerHTML=Y({variant:"cards",count:4});try{const{data:$}=await j.get("/seeker/saved-jobs");if(n)return;o=Array.isArray($)?$:[],l()}catch($){if(n)return;v&&(v.textContent="Không thể tải danh sách việc làm đã lưu."),x.innerHTML=lt({title:"Không thể tải danh sách việc làm đã lưu",message:($==null?void 0:$.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-saved"})}}},d=$=>{o=o.map(L=>L.jobId===$?{...L,alreadyApplied:!0,canApply:!1}:L),l()},u=async $=>{if(!p.has($)){p.add($),l();try{if(await j.delete(`/seeker/saved-jobs/${encodeURIComponent($)}`),n)return;p.delete($),o=o.filter(L=>L.jobId!==$),l(),H.success("Đã bỏ lưu việc làm.")}catch(L){if(n)return;p.delete($),l(),H.error((L==null?void 0:L.message)||"Không thể bỏ lưu việc làm.")}}},h=$=>{ae($,{onOpenCompany:L=>E(L),onNavigate:L=>a(L),onSavedChange:(L,J)=>{n||(J?f():(o=o.filter(F=>F.jobId!==L),l()))},onApplied:L=>{n||d(L)}})},E=$=>{Ae($,{onOpenJob:L=>h(L)})},S=$=>{var L;s=((L=$.target)==null?void 0:L.value)||"",l()};T==null||T.addEventListener("input",S);const y=tt(k,"click","[data-saved-action], [data-saved-status], [data-saved-nav], [data-action]",($,L)=>{const J=L.getAttribute("data-saved-nav");if(J){a(J);return}const F=L.getAttribute("data-saved-status");if(F){r=F,m(),l();return}const V=L.getAttribute("data-action");if(V==="retry-saved"){f();return}if(V==="go-home"){a("/");return}if(V==="reset-saved-filter"){s="",r="ALL",T&&(T.value=""),m(),l();return}const K=L.getAttribute("data-saved-action"),R=Number(L.getAttribute("data-job-id"));if(K==="open-job"&&Number.isFinite(R)){h(R);return}if(K==="open-company"){const A=Number(L.getAttribute("data-company-id"));Number.isFinite(A)&&E(A);return}if(K==="unsave"&&Number.isFinite(R)){u(R);return}if(K==="apply"&&Number.isFinite(R)){const A=o.find(N=>N.jobId===R);if(!A||A.expired||!A.canApply||A.alreadyApplied)return;La(A,{onSuccess:()=>d(R),onGoToCvs:()=>a("/seeker/cvs")})}});return f(),()=>{n=!0,T==null||T.removeEventListener("input",S),y(),w()}}const Wt=Object.freeze({SUBMITTED:{label:"Đã nộp",cls:"badge-blue"},REVIEWING:{label:"Đang xem xét",cls:"badge-amber"},ACCEPTED:{label:"Phù hợp",cls:"badge-green"},INTERVIEW:{label:"Phỏng vấn",cls:"badge-blue"},REJECTED:{label:"Từ chối",cls:"badge-red"},WITHDRAWN:{label:"Đã rút hồ sơ",cls:"badge-slate"}}),we=["SUBMITTED","REVIEWING","ACCEPTED","INTERVIEW","REJECTED","WITHDRAWN"];function ue(t){const a=Wt[t]||{label:t||"—",cls:"badge-slate"},n=Wt[t]?la(t):a.label;return`<span class="badge ${e(a.cls)}">${e(n)}</span>`}function St(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):new Intl.DateTimeFormat(xt()==="en"?"en-US":"vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function Mn(t){if(!t)return"";const a=new Date(t);if(Number.isNaN(a.getTime()))return"";const n=o=>String(o).padStart(2,"0");return`${a.getFullYear()}-${n(a.getMonth()+1)}-${n(a.getDate())}T${n(a.getHours())}:${n(a.getMinutes())}`}function Ne(t,a){return!t&&!a?"":`
    <div class="interview-box">
      <div class="interview-box-head">
        ${g("calendar","icon-sm")}
        <span>${e(i("applications.interviewBoxTitle"))}</span>
      </div>
      <div class="interview-box-grid">
        ${t?`
          <div class="interview-box-row">
            <span class="text-xs text-muted">${e(i("applications.interviewTime"))}</span>
            <strong>${e(St(t))}</strong>
          </div>
        `:""}
        ${a?`
          <div class="interview-box-row">
            <span class="text-xs text-muted">${e(i("applications.interviewLocation"))}</span>
            <strong>${e(a)}</strong>
          </div>
        `:""}
      </div>
    </div>
  `}function Ca(t){const a=Array.isArray(t)?t:[];return a.length===0?`<p class="text-sm text-muted">${e(i("applications.timelineEmpty"))}</p>`:`
    <ol class="ats-timeline">
      ${a.map((n,o)=>{const s=o===a.length-1,r=Wt[n.toStatus]||{label:n.toStatus,cls:"badge-slate"},p=Wt[n.toStatus]?la(n.toStatus):r.label;return`
            <li class="ats-timeline-item ${s?"is-latest":""}">
              <span class="ats-timeline-dot" aria-hidden="true"></span>
              <div class="ats-timeline-card">
                <div class="ats-timeline-head">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${e(r.cls)}">${e(p)}</span>
                    ${n.actorName?`<span class="text-xs text-muted">${e(i("common.byActor"))} <strong>${e(n.actorName)}</strong></span>`:""}
                  </div>
                  <span class="text-xs text-muted">${e(St(n.createdAt))}</span>
                </div>
                ${n.note?`<p class="ats-timeline-note">${e(n.note)}</p>`:""}
              </div>
            </li>
          `}).join("")}
    </ol>
  `}function Me(t){if(!t){H.warning(i("cv.snapshotMissing"));return}if(t.cvType==="UPLOAD"){const a=wt(t.fileUrl);a?window.open(a,"_blank","noopener,noreferrer"):H.warning(i("cv.snapshotFileUnavailable"));return}Ce({title:`${t.title||"CV"} ${i("cv.snapshotSuffix")}`,templateCode:t.templateCode||"t0",content:t.content||{}})}function Dn(t,{onWithdrawn:a}={}){var k;let n=null,o=null;const s=new ut({title:"Chi tiết hồ sơ ứng tuyển",size:"lg",content:`<div data-app-detail-body>${Y(4)}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{o&&o()}}).open(),r=(k=s.dialogEl)==null?void 0:k.querySelector("[data-app-detail-body]"),p=()=>{if(!r||!n)return;const w=n.cvSnapshot||{},T=n.status==="SUBMITTED",v=n.jobDeleted||n.jobStatus==="CLOSED"||n.jobStatus==="HIDDEN";r.innerHTML=`
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div class="flex items-start gap-3">
                ${Ot({logoUrl:n.companyLogoUrl,companyName:n.companyName})}
                <div>
                  <h3 style="margin: 0; font-size: 1.05rem;">${e(n.jobTitle)}</h3>
                  <div class="text-sm text-muted mt-1">${e(n.companyName||"Doanh nghiệp")}</div>
                  <div class="flex items-center gap-2 flex-wrap mt-2">
                    ${ue(n.status)}
                    ${n.location?`<span class="job-meta-pill">${g("mapPin","icon-sm")}<span>${e(n.location)}</span></span>`:""}
                    ${n.salaryMin||n.salaryMax?`<span class="job-meta-pill">${e(Lt(n.salaryMin,n.salaryMax))}</span>`:""}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-detail-action="view-cv">
                  ${g(w.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                  <span>${w.cvType==="UPLOAD"?"Tải tệp CV đã nộp":"Xem CV snapshot"}</span>
                </button>
                ${T?`<button type="button" class="btn btn-danger btn-sm" data-detail-action="withdraw">
                        ${g("rotateCcw","icon-sm")}
                        <span>Rút hồ sơ</span>
                      </button>`:""}
              </div>
            </div>

            ${v?`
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

        ${Ne(n.interviewTime,n.interviewLocation)}

        ${n.employerFeedback?`
          <div class="feedback-box ${n.status==="REJECTED"?"is-rejected":""}">
            <div class="feedback-box-title">
              ${g(n.status==="REJECTED"?"alertCircle":"info","icon-sm")}
              <span>Phản hồi từ Nhà tuyển dụng</span>
            </div>
            <p class="feedback-box-text">${e(n.employerFeedback)}</p>
          </div>
        `:""}

        ${n.coverLetter?`
          <div class="card">
            <div class="card-body">
              <div class="text-xs font-semibold text-muted mb-2">Thư giới thiệu đã gửi</div>
              <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(n.coverLetter)}</p>
            </div>
          </div>
        `:""}

        <div class="card">
          <div class="card-body">
            <div class="flex items-center justify-between mb-3">
              <h4 style="margin: 0; font-size: 0.95rem;">Timeline tiến trình hồ sơ</h4>
              <span class="text-xs text-muted">Nộp lúc: ${e(St(n.createdAt))}</span>
            </div>
            ${Ca(n.histories)}
          </div>
        </div>
      </div>
    `},c=async()=>{r&&(r.innerHTML=Y(4));try{const w=await j.get(`/seeker/applications/${t}`);n=w==null?void 0:w.data,p()}catch(w){r&&(r.innerHTML=lt({title:"Không thể tải chi tiết hồ sơ ứng tuyển",message:(w==null?void 0:w.message)||"Vui lòng thử lại sau.",retryAttr:'data-detail-action="retry"'}))}};s.dialogEl&&(o=tt(s.dialogEl,"click","[data-detail-action]",async(w,T)=>{const v=T.getAttribute("data-detail-action");if(v==="retry"){c();return}if(v==="view-cv"){Me(n==null?void 0:n.cvSnapshot);return}if(v==="withdraw"){if(!await ft({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(n==null?void 0:n.jobTitle)||""}"? Sau khi rút, bạn có thể nộp lại nếu tin còn hạn.`}))return;const b=T instanceof HTMLButtonElement?T:null;et(b,!0,"Đang rút...");try{const m=await j.patch(`/seeker/applications/${t}/withdraw`);n=m==null?void 0:m.data,H.success("Đã rút hồ sơ ứng tuyển thành công."),p(),typeof a=="function"&&a(n)}catch(m){H.error((m==null?void 0:m.message)||"Không thể rút hồ sơ ứng tuyển.")}finally{et(b,!1)}}})),c()}function Pn({appRoot:t,navigate:a}){const n=b=>Bt(b,a),{mainEl:o,cleanup:s}=Ut(t,{activePath:"/seeker/applications",onNavigate:b=>a(b),onOpenLogin:()=>kt({onSuccess:n}),onOpenRegister:()=>qt({onSuccess:n}),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
        ${Y(4)}
      </div>
    `}),r=o==null?void 0:o.querySelector("[data-apps-pills]"),p=G("#seeker-apps-list",o);let c=[],k="ALL";const w=()=>{if(!r)return;const b={ALL:c.length};we.forEach(l=>{b[l]=c.filter(f=>f.status===l).length});const m=[{key:"ALL",label:"Tất cả"},...we.map(l=>({key:l,label:Wt[l].label}))];r.innerHTML=m.map(l=>`
        <button
          type="button"
          class="status-pill ${k===l.key?"is-active":""}"
          data-status-pill="${e(l.key)}"
        >
          <span>${e(l.label)}</span>
          <span class="status-pill-count">${e(b[l.key]??0)}</span>
        </button>
      `).join("")},T=()=>{if(!p)return;const b=k==="ALL"?c:c.filter(m=>m.status===k);if(b.length===0){p.innerHTML=Et({iconName:"send",title:k==="ALL"?"Bạn chưa ứng tuyển công việc nào":"Không có hồ sơ ở trạng thái này",description:k==="ALL"?"Khám phá hàng trăm cơ hội việc làm phù hợp và nộp CV ngay hôm nay.":"Hãy chọn trạng thái khác để xem các hồ sơ ứng tuyển của bạn."});return}p.innerHTML=`
      <div class="flex-col gap-3">
        ${b.map(m=>{const l=m.status==="SUBMITTED",f=m.jobDeleted||m.jobStatus==="CLOSED"||m.jobStatus==="HIDDEN";return`
              <article class="card app-card" data-app-id="${e(m.id)}">
                <div class="card-body">
                  <div class="app-card-row">
                    <div class="app-card-main">
                      ${Ot({logoUrl:m.companyLogoUrl,companyName:m.companyName})}
                      <div class="app-card-info">
                        <div class="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            class="job-card-title-btn"
                            data-app-action="detail"
                            data-id="${e(m.id)}"
                          >
                            ${e(m.jobTitle)}
                          </button>
                          ${ue(m.status)}
                          ${f?`<span class="badge badge-slate">Tin đã ${m.jobDeleted?"xóa":"đóng"}</span>`:""}
                        </div>
                        <div class="text-sm text-muted mt-1">${e(m.companyName||"Doanh nghiệp")}</div>
                        <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                          ${m.location?`<span class="inline-flex items-center gap-1">${g("mapPin","icon-sm")}<span>${e(m.location)}</span></span>`:""}
                          ${m.salaryMin||m.salaryMax?`<span class="inline-flex items-center gap-1">${g("dollarSign","icon-sm")}<span>${e(Lt(m.salaryMin,m.salaryMax))}</span></span>`:""}
                          <span class="inline-flex items-center gap-1">
                            ${g("fileText","icon-sm")}
                            <span>CV: ${e(m.cvTitle||"CV ứng tuyển")}</span>
                          </span>
                          <span class="inline-flex items-center gap-1">
                            ${g("clock","icon-sm")}
                            <span>Nộp lúc: ${e(St(m.createdAt))}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div class="app-card-actions">
                      <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-app-action="detail"
                        data-id="${e(m.id)}"
                      >
                        ${g("eye","icon-sm")}
                        <span>Chi tiết &amp; Timeline</span>
                      </button>
                      ${l?`<button
                              type="button"
                              class="btn btn-secondary btn-sm"
                              data-app-action="withdraw"
                              data-id="${e(m.id)}"
                            >
                              ${g("rotateCcw","icon-sm")}
                              <span>Rút hồ sơ</span>
                            </button>`:""}
                    </div>
                  </div>

                  ${m.interviewTime||m.interviewLocation?`<div class="mt-3">${Ne(m.interviewTime,m.interviewLocation)}</div>`:""}

                  ${m.employerFeedback?`
                    <div class="feedback-box mt-3 ${m.status==="REJECTED"?"is-rejected":""}">
                      <div class="feedback-box-title">
                        ${g("info","icon-sm")}
                        <span>Phản hồi từ Nhà tuyển dụng</span>
                      </div>
                      <p class="feedback-box-text">${e(m.employerFeedback)}</p>
                    </div>
                  `:""}
                </div>
              </article>
            `}).join("")}
      </div>
    `},v=async()=>{p&&(p.innerHTML=Y(4));try{const b=await j.get("/seeker/applications");c=Array.isArray(b==null?void 0:b.data)?b.data:[],w(),T()}catch(b){p&&(p.innerHTML=lt({title:"Không thể tải danh sách hồ sơ đã ứng tuyển",message:(b==null?void 0:b.message)||"Vui lòng thử lại sau.",retryAttr:'data-app-action="retry"'}))}},x=tt(o,"click","[data-status-pill], [data-app-action], [data-apps-nav]",async(b,m)=>{const l=m.getAttribute("data-apps-nav");if(l){a(l);return}const f=m.getAttribute("data-status-pill");if(f){k=f,w(),T();return}const d=m.getAttribute("data-app-action");if(d==="retry"){v();return}const u=m.getAttribute("data-id");if(u){if(d==="detail"){Dn(u,{onWithdrawn:()=>v()});return}if(d==="withdraw"){const h=c.find(y=>String(y.id)===String(u));if(!await ft({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(h==null?void 0:h.jobTitle)||""}"?`}))return;const S=m instanceof HTMLButtonElement?m:null;et(S,!0,"Đang rút...");try{await j.patch(`/seeker/applications/${u}/withdraw`),H.success("Đã rút hồ sơ ứng tuyển thành công."),await v()}catch(y){H.error((y==null?void 0:y.message)||"Không thể rút hồ sơ.")}finally{et(S,!1)}}}});return v(),()=>{x(),s()}}const Rn=3*1024*1024,Vn=["image/jpeg","image/png","image/webp"],In=["Dưới 25 nhân sự","25-99 nhân sự","100-500 nhân sự","500-1000 nhân sự","Trên 1000 nhân sự"];function We(t){switch(t){case"VERIFIED":return`<span class="badge badge-green">${g("checkCircle","icon-xs")} Đã xác minh</span>`;case"REJECTED":return`<span class="badge badge-red">${g("alertCircle","icon-xs")} Bị từ chối</span>`;default:return`<span class="badge badge-amber">${g("clock","icon-xs")} Chờ duyệt</span>`}}function Hn(t){return t==="VERIFIED"?"":t==="REJECTED"?`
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
  `}function qn({appRoot:t,navigate:a}){let n=null,o=null,s=null,r=!1;const p=()=>{s&&(URL.revokeObjectURL(s),s=null)},{mainEl:c,cleanup:k}=Tt(t,{workspaceType:I.EMPLOYER,pageTitle:"Hồ sơ Doanh nghiệp",activePath:"/employer/company",onNavigate:u=>a(u),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
        ${Y({variant:"cards",count:2})}
      </div>
    `}),w=G("#company-status-slot",c),T=G("#employer-company-body",c),v=()=>{if(!T||!n)return;w&&(w.innerHTML=We(n.verificationStatus));const u=s||n.logoUrl,h=u?`<img src="${e(u)}" alt="Logo ${e(n.companyName)}" />`:g("building","icon-lg"),S=(Array.isArray(n.industries)?n.industries:[]).map($=>`<option value="${e($.id)}" ${String(n.industryId||"")===String($.id)?"selected":""}>${e($.name)}</option>`).join(""),y=In.map($=>`<option value="${e($)}" ${n.companySize===$?"selected":""}>${e($)}</option>`).join("");T.innerHTML=`
      ${Hn(n.verificationStatus)}

      <div class="profile-layout">
        <aside class="card">
          <div class="card-body avatar-upload-box">
            <div class="avatar-preview-frame is-square" data-logo-preview>
              ${h}
            </div>

            <div>
              <div class="font-semibold" style="color: var(--tx)">${e(n.companyName)}</div>
              <div class="text-xs text-muted mt-1">MST: ${e(n.taxCode)}</div>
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
            ${We(n.verificationStatus)}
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
                  value="${e(n.companyName||"")}"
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
                    value="${e(n.taxCode||"")}"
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
                    value="${e(n.representative||"")}"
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
                    value="${e(n.contactEmail||"")}"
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
                    value="${e(n.contactPhone||"")}"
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
                    value="${e(n.address||"")}"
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
                    value="${e(n.website||"")}"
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
                >${e(n.description||"")}</textarea>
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
    `},x=async()=>{if(T){T.innerHTML=Y({variant:"cards",count:2});try{const{data:u}=await j.get("/employer/company");if(r)return;n=u,v()}catch(u){if(r)return;T.innerHTML=lt({title:"Không thể tải hồ sơ doanh nghiệp",message:(u==null?void 0:u.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-company"})}}},b=u=>{var S;const h=(S=u.files)==null?void 0:S[0];if(!h)return;if(!Vn.includes(h.type)){H.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),u.value="";return}if(h.size>Rn){H.error("Kích thước logo không được vượt quá 3MB."),u.value="";return}p(),o=h,s=URL.createObjectURL(h);const E=c==null?void 0:c.querySelector("[data-logo-preview]");E&&(E.innerHTML=`<img src="${e(s)}" alt="Xem trước logo doanh nghiệp" />`),H.info('Đã xem trước logo mới. Bấm "Lưu hồ sơ doanh nghiệp" để tải lên.')},m=async u=>{mt(u);const h=u.querySelector("[data-form-alert]");h&&(h.innerHTML="");const E=new FormData(u),S=String(E.get("industryId")||"").trim(),y={companyName:String(E.get("companyName")||"").trim(),taxCode:String(E.get("taxCode")||"").trim(),representative:String(E.get("representative")||"").trim()||null,industryId:S?Number(S):null,companySize:String(E.get("companySize")||"").trim()||null,contactEmail:String(E.get("contactEmail")||"").trim()||null,contactPhone:String(E.get("contactPhone")||"").trim()||null,address:String(E.get("address")||"").trim()||null,website:String(E.get("website")||"").trim()||null,description:String(E.get("description")||"").trim()||null},$={};if(y.companyName||($.companyName="Vui lòng nhập tên doanh nghiệp."),y.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(y.taxCode)||($.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):$.taxCode="Vui lòng nhập mã số thuế.",y.contactEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(y.contactEmail)&&($.contactEmail="Email liên hệ không hợp lệ."),y.contactPhone&&!/^[0-9]{9,15}$/.test(y.contactPhone)&&($.contactPhone="Số điện thoại liên hệ phải gồm từ 9 đến 15 chữ số."),Object.keys($).length>0){st(u,$);return}const L=n==null?void 0:n.taxCode,J=u.querySelector("[data-company-submit]");et(J,!0,"Đang lưu...");try{const{data:F}=await j.put("/employer/company",y);let V=F;if(o){const K=new FormData;K.append("file",o);const{data:R}=await j.post("/employer/company/logo",K);V=R,o=null,p()}n=V,ga({companyName:V.companyName,fullName:V.representative||V.companyName,verificationStatus:V.verificationStatus,avatarUrl:V.logoUrl}),L&&L!==V.taxCode?H.warning("Đã cập nhật hồ sơ. Do Mã số thuế thay đổi, trạng thái xác minh đã chuyển về Chờ duyệt."):H.success("Cập nhật hồ sơ doanh nghiệp thành công."),v()}catch(F){F instanceof vt&&F.errors&&st(u,F.errors),h&&(h.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${g("alertCircle","icon-sm")}
            <span>${e((F==null?void 0:F.message)||"Cập nhật hồ sơ doanh nghiệp thất bại.")}</span>
          </div>
        `)}finally{et(J,!1)}},l=tt(c,"click",'[data-action="retry-company"]',()=>{x()}),f=u=>{const h=u.target;h instanceof HTMLInputElement&&h.hasAttribute("data-logo-input")&&b(h)},d=u=>{const h=u.target;h instanceof HTMLFormElement&&h.hasAttribute("data-employer-company-form")&&(u.preventDefault(),m(h))};return c==null||c.addEventListener("change",f),c==null||c.addEventListener("submit",d),x(),()=>{r=!0,p(),l(),c==null||c.removeEventListener("change",f),c==null||c.removeEventListener("submit",d),k()}}function Vt(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function _t({id:t,name:a,label:n,placeholder:o="",value:s=""}={}){const r=!!String(s||"").trim();return`
    <div class="filter-field">
      <label for="${e(t)}">${e(n)}</label>
      <div class="combo-wrap" data-combo="${e(a)}">
        <input
          type="text"
          id="${e(t)}"
          name="${e(a)}"
          class="form-control combo-input"
          value="${e(s)}"
          placeholder="${e(o)}"
          autocomplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="false"
          aria-controls="${e(t)}-listbox"
        />
        <button
          type="button"
          class="combo-clear"
          data-combo-clear
          aria-label="${e(i("common.clearFilter"))}"
          title="${e(i("common.clearFilter"))}"
          ${r?"":"hidden"}
        >
          ${g("x","icon-sm")}
        </button>
        <button
          type="button"
          class="combo-chev-btn"
          data-combo-toggle
          tabindex="-1"
          aria-label="${e(i("common.openOptions"))}"
        >
          ${g("chevronDown","icon-sm")}
        </button>
        <div class="combo-dropdown" id="${e(t)}-listbox" role="listbox" hidden></div>
      </div>
    </div>
  `}function Aa(t,{onSelect:a,onInputChange:n}={}){const o=new Map;let s=-1;const r=d=>(t==null?void 0:t.querySelector(`[data-combo="${CSS.escape(String(d))}"]`))||null,p=d=>{if(!d)return;d.classList.remove("is-open");const u=d.querySelector(".combo-input"),h=d.querySelector(".combo-dropdown");u&&u.setAttribute("aria-expanded","false"),h&&(h.hidden=!0),s=-1},c=(d=null)=>{t==null||t.querySelectorAll(".combo-wrap.is-open").forEach(u=>{u!==d&&p(u)})},k=(d,u="")=>{if(!d)return;const h=d.getAttribute("data-combo")||"",E=d.querySelector(".combo-dropdown"),S=d.querySelector(".combo-input");if(!E||!(S instanceof HTMLInputElement))return;const y=o.get(h)||[],$=Vt(u),L=Vt(S.value),J=$?y.filter(F=>Vt(`${F.label||""} ${F.value||""} ${F.searchText||""}`).includes($)):y;s=-1,J.length===0?E.innerHTML=`<div class="combo-empty">${e(i("common.noMatchingOptions"))}</div>`:E.innerHTML=J.map(F=>{const V=!!L&&Vt(F.label)===L;return`
            <button
              type="button"
              class="combo-opt ${V?"is-selected":""}"
              role="option"
              aria-selected="${V?"true":"false"}"
              data-combo-opt
              data-value="${e(F.value)}"
              data-label="${e(F.label)}"
            >
              ${e(F.label)}
            </button>
          `}).join(""),E.hidden=!1,d.classList.add("is-open"),S.setAttribute("aria-expanded","true")},w=(d,u)=>{var E;const h=Array.from((d==null?void 0:d.querySelectorAll("[data-combo-opt]"))||[]);if(h.length===0){s=-1;return}s=(u%h.length+h.length)%h.length,h.forEach((S,y)=>{S.classList.toggle("is-highlighted",y===s)}),(E=h[s])==null||E.scrollIntoView({block:"nearest"})},T=(d,u)=>{if(!d||!u)return;const h=d.getAttribute("data-combo")||"",E=u.getAttribute("data-value")??"",S=u.getAttribute("data-label")??E,y=d.querySelector(".combo-input"),$=d.querySelector("[data-combo-clear]");y instanceof HTMLInputElement&&(y.value=S),$ instanceof HTMLElement&&($.hidden=!S.trim()),p(d),typeof a=="function"&&a(h,{value:E,label:S})},v=d=>{const u=d.target instanceof Element?d.target:null,h=u==null?void 0:u.closest(".combo-input");if(!h||!t.contains(h))return;const E=h.closest(".combo-wrap");c(E),k(E,"")},x=d=>{const u=d.target;if(!(u instanceof HTMLInputElement)||!u.classList.contains("combo-input"))return;const h=u.closest(".combo-wrap");if(!h)return;const E=h.getAttribute("data-combo")||"",S=h.querySelector("[data-combo-clear]");S instanceof HTMLElement&&(S.hidden=!u.value.trim()),c(h),k(h,u.value),typeof n=="function"&&n(E,u.value)},b=d=>{const u=d.target instanceof Element?d.target:null,h=u==null?void 0:u.closest("[data-combo-opt]");h&&t.contains(h)&&(d.preventDefault(),T(h.closest(".combo-wrap"),h))},m=d=>{const u=d.target instanceof Element?d.target:null;if(!u||!t.contains(u))return;const h=u.closest("[data-combo-clear]");if(h){const y=h.closest(".combo-wrap"),$=(y==null?void 0:y.getAttribute("data-combo"))||"",L=y==null?void 0:y.querySelector(".combo-input");L instanceof HTMLInputElement&&(L.value="",L.focus()),h instanceof HTMLElement&&(h.hidden=!0),p(y),typeof a=="function"&&a($,null);return}const E=u.closest("[data-combo-toggle]");if(E){const y=E.closest(".combo-wrap"),$=y==null?void 0:y.classList.contains("is-open");if(c(),y&&!$){const L=y.querySelector(".combo-input");L instanceof HTMLElement&&L.focus(),k(y,"")}return}const S=u.closest(".combo-input");if(S){const y=S.closest(".combo-wrap");y&&!y.classList.contains("is-open")&&(c(y),k(y,""))}},l=d=>{const u=d.target;if(!(u instanceof HTMLInputElement)||!u.classList.contains("combo-input"))return;const h=u.closest(".combo-wrap");if(h){if(d.key==="Escape"){p(h);return}if(d.key==="ArrowDown"){d.preventDefault(),h.classList.contains("is-open")||k(h,u.value),w(h,s+1);return}if(d.key==="ArrowUp"){d.preventDefault(),h.classList.contains("is-open")||k(h,u.value),w(h,s<=0?-1:s-1);return}if(d.key==="Enter"&&h.classList.contains("is-open")){const E=h.querySelectorAll("[data-combo-opt]");s>=0&&E[s]?(d.preventDefault(),T(h,E[s])):p(h)}}},f=d=>{const u=d.target instanceof Element?d.target:null;(!u||!u.closest(".combo-wrap"))&&c()};return t==null||t.addEventListener("focusin",v),t==null||t.addEventListener("input",x),t==null||t.addEventListener("mousedown",b),t==null||t.addEventListener("click",m),t==null||t.addEventListener("keydown",l),document.addEventListener("click",f),{setOptions:(d,u)=>{o.set(d,Array.isArray(u)?u:[])},syncValue:(d,u)=>{const h=r(d);if(!h)return;const E=h.querySelector(".combo-input"),S=h.querySelector("[data-combo-clear]");E instanceof HTMLInputElement&&(E.value=u||""),S instanceof HTMLElement&&(S.hidden=!String(u||"").trim())},cleanup:()=>{t==null||t.removeEventListener("focusin",v),t==null||t.removeEventListener("input",x),t==null||t.removeEventListener("mousedown",b),t==null||t.removeEventListener("click",m),t==null||t.removeEventListener("keydown",l),document.removeEventListener("click",f)}}}function Na(t){if(!t||t.totalPages<=1)return t&&typeof t.totalElements=="number"?`<div class="table-footer"><span class="text-sm text-muted">${e(i("common.totalRecords",{total:t.totalElements}))}</span></div>`:"";const{page:a=0,totalPages:n=1,totalElements:o=0,size:s=10}=t,r=o===0?0:a*s+1,p=Math.min((a+1)*s,o),c=[],k=5;let w=Math.max(0,a-Math.floor(k/2)),T=Math.min(n-1,w+k-1);w=Math.max(0,T-k+1);for(let v=w;v<=T;v+=1)c.push(v);return`
    <div class="table-footer">
      <span class="text-sm text-muted">
        ${e(i("common.showingRecords",{start:r,end:p,total:o}))}
      </span>
      <nav class="pagination" aria-label="${e(i("common.paginationAria"))}">
        <button
          type="button"
          class="page-btn"
          data-page="${a-1}"
          ${a<=0?"disabled":""}
          aria-label="${e(i("common.prevPage"))}"
        >
          ${g("chevronLeft","icon-sm")}
        </button>
        ${c.map(v=>`
          <button
            type="button"
            class="page-btn ${v===a?"is-active":""}"
            data-page="${v}"
            ${v===a?'aria-current="page"':""}
          >
            ${v+1}
          </button>
        `).join("")}
        <button
          type="button"
          class="page-btn"
          data-page="${a+1}"
          ${a>=n-1?"disabled":""}
          aria-label="${e(i("common.nextPage"))}"
        >
          ${g("chevronRight","icon-sm")}
        </button>
      </nav>
    </div>
  `}const ge=new WeakMap;function Dt(t={},a){const n=typeof Element<"u"&&t instanceof Element,o=n?t:null,s=n?a||{}:t||{},{columns:r=[],rows:p=[],loading:c=!1,error:k=null,empty:w={},emptyIconName:T="",emptyTitle:v="",emptyDescription:x="",emptyCtaLabel:b="",emptyCtaAction:m="",pagination:l=null}=s,f={iconName:w.iconName||T||"inbox",title:w.title||v||i("common.emptyTableTitle"),description:w.description||x||i("common.emptyTableDesc"),ctaLabel:w.ctaLabel||b||"",ctaAction:w.ctaAction||m||""};let d;if(c)d=Y({variant:"table",count:5});else if(k)d=lt({message:k,retryAction:"table-retry"});else if(!p||p.length===0)d=Et(f);else{const u=h=>h==="right"?"table-cell-right":h==="center"?"table-cell-center":"";d=`
      <div class="table-card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                ${r.map(h=>`<th class="${u(h.align)}" scope="col">${e(h.label)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${p.map(h=>`
                <tr>
                  ${r.map(E=>{const S=typeof E.render=="function"?E.render(h):e(h[E.key]??"—");return`<td class="${u(E.align)}">${S}</td>`}).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        ${l?Na(l):""}
      </div>
    `}if(o){const u=ge.get(o);if(typeof u=="function"&&(u(),ge.delete(o)),o.innerHTML=d,l&&typeof l.onPageChange=="function"){const h=Ma(o,l.onPageChange);ge.set(o,h)}}return d}function Ma(t,a){const n=o=>{const s=o.target instanceof Element?o.target.closest("[data-page]"):null;if(!s||s.hasAttribute("disabled"))return;const r=Number(s.getAttribute("data-page"));!Number.isNaN(r)&&r>=0&&a(r)};return t.addEventListener("click",n),()=>t.removeEventListener("click",n)}const On={DRAFT:{label:"Bản nháp",cls:"badge-slate"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}},Bn=["Không yêu cầu","Dưới 1 năm","1-2 năm","2-3 năm","3-5 năm","Trên 5 năm"],Un=["Hà Nội","TP. Hồ Chí Minh","Đà Nẵng","Hải Phòng","Cần Thơ","Bình Dương","Đồng Nai","Làm việc từ xa"],jn=["Toàn thời gian","Bán thời gian","Hybrid","Làm việc từ xa (Remote)","Thực tập","Freelance / Hợp đồng"],Fn=["Thực tập sinh","Fresher","Nhân viên (Junior)","Chuyên viên (Middle)","Trưởng nhóm (Senior)","Trưởng phòng (Manager)"];function ie(t=[],a=[]){const n=new Set,o=[],s=r=>{const p=typeof r=="string"?r.trim():String((r==null?void 0:r.name)||"").trim();if(!p)return;const c=Vt(p);n.has(c)||(n.add(c),o.push({value:p,label:p}))};return(t||[]).forEach(s),(a||[]).forEach(s),o}function Xt({id:t,name:a,placeholder:n="",value:o="",maxlength:s=120,required:r=!1}={}){const p=!!String(o||"").trim();return`
    <div class="combo-wrap" data-combo="${e(a)}">
      <input
        type="text"
        id="${e(t)}"
        name="${e(a)}"
        class="form-control combo-input"
        value="${e(o)}"
        placeholder="${e(n)}"
        maxlength="${e(s)}"
        autocomplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="false"
        aria-controls="${e(t)}-listbox"
        ${r?"required":""}
      />
      <button
        type="button"
        class="combo-clear"
        data-combo-clear
        aria-label="Xóa nội dung"
        title="Xóa nội dung"
        ${p?"":"hidden"}
      >
        ${g("x","icon-sm")}
      </button>
      <button
        type="button"
        class="combo-chev-btn"
        data-combo-toggle
        tabindex="-1"
        aria-label="Mở danh sách gợi ý"
      >
        ${g("chevronDown","icon-sm")}
      </button>
      <div class="combo-dropdown" id="${e(t)}-listbox" role="listbox" hidden></div>
    </div>
  `}function Jn(){const t=new Date,a=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return`${a}-${n}-${o}`}function Kn(t){const a=On[t.status]||{label:t.status,cls:"badge-slate"};return`
    <div class="flex items-center gap-1 flex-wrap">
      <span class="badge ${e(a.cls)}">${e(a.label)}</span>
      ${t.expired&&t.status==="APPROVED"?`<span class="badge badge-red">${g("clock","icon-sm")}<span>Quá hạn</span></span>`:""}
    </div>
  `}function oe({job:t=null,categories:a=null,onSaved:n}={}){const o=!!t,s=o&&t.status==="APPROVED";let r=!1,p="draft";const c=Jn(),k=(t==null?void 0:t.deadline)||c,w=(a==null?void 0:a.industries)||[],T=w.find($=>String($.id)===String((t==null?void 0:t.industryId)??"")),v=(t==null?void 0:t.industryName)||(T==null?void 0:T.name)||"";let x=(t==null?void 0:t.industryId)!=null?String(t.industryId):"",b=null;const m=new ut({title:o?"Chỉnh sửa Tin tuyển dụng":"Đăng tin tuyển dụng mới",size:"lg",onClose:()=>{b==null||b.cleanup(),b=null},content:`
      ${s?`
            <div class="form-alert form-alert-warning mb-4" role="status">
              ${g("alertTriangle","icon-sm")}
              <span>
                Tin tuyển dụng này đang ở trạng thái <strong>Đang tuyển (APPROVED)</strong>.
                Khi lưu chỉnh sửa, tin sẽ tự động chuyển về <strong>Chờ duyệt (PENDING)</strong> để Quản trị viên kiểm duyệt lại.
              </span>
            </div>
          `:""}

      ${o&&t.moderationReason&&(t.status==="REJECTED"||t.status==="HIDDEN")?`
            <div class="form-alert form-alert-error mb-4" role="alert">
              ${g("alertCircle","icon-sm")}
              <span>
                <strong>Lý do ${t.status==="REJECTED"?"từ chối":"ẩn tin"}:</strong> ${e(t.moderationReason)}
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
            value="${e((t==null?void 0:t.title)||"")}"
            placeholder="VD: Senior Java Spring Boot Developer"
            required
          />
          <div class="form-error hidden" data-error-for="title"></div>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="ej-industry">Ngành nghề</label>
            <input type="hidden" name="industryId" value="${e(x)}" />
            ${Xt({id:"ej-industry",name:"industryText",value:v,placeholder:"Nhập hoặc chọn ngành nghề (VD: Công nghệ thông tin)",maxlength:120})}
            <div class="form-error hidden" data-error-for="industryId"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-location">Địa điểm làm việc <span class="required">*</span></label>
            ${Xt({id:"ej-location",name:"location",value:(t==null?void 0:t.location)||"",placeholder:"Nhập hoặc chọn địa điểm (VD: Hà Nội, TP. Hồ Chí Minh...)",maxlength:120,required:!0})}
            <div class="form-error hidden" data-error-for="location"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-work-type">Hình thức làm việc <span class="required">*</span></label>
            ${Xt({id:"ej-work-type",name:"workType",value:(t==null?void 0:t.workType)||"",placeholder:"Nhập hoặc chọn hình thức (VD: Toàn thời gian, Hybrid...)",maxlength:60,required:!0})}
            <div class="form-error hidden" data-error-for="workType"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-level">Cấp bậc <span class="required">*</span></label>
            ${Xt({id:"ej-level",name:"level",value:(t==null?void 0:t.level)||"",placeholder:"Nhập hoặc chọn cấp bậc (VD: Junior, Senior, Trưởng nhóm...)",maxlength:60,required:!0})}
            <div class="form-error hidden" data-error-for="level"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-exp">Kinh nghiệm yêu cầu</label>
            ${Xt({id:"ej-exp",name:"experienceReq",value:(t==null?void 0:t.experienceReq)||"",placeholder:"Nhập hoặc chọn kinh nghiệm (VD: Không yêu cầu, 1-2 năm...)",maxlength:60})}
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
              value="${e((t==null?void 0:t.quantity)??1)}"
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
              value="${e((t==null?void 0:t.salaryMin)!=null?Number(t.salaryMin):"")}"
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
              value="${e((t==null?void 0:t.salaryMax)!=null?Number(t.salaryMax):"")}"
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
            min="${e(c)}"
            value="${e(k)}"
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
          >${e((t==null?void 0:t.description)||"")}</textarea>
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
          >${e((t==null?void 0:t.requirements)||"")}</textarea>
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
          >${e((t==null?void 0:t.benefits)||"")}</textarea>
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
    `}).open(),l=m.dialogEl,f=l==null?void 0:l.querySelector("#employer-job-form"),d=l==null?void 0:l.querySelector("#emp-job-form-alert"),u=f==null?void 0:f.querySelector('input[name="industryId"]'),h=$=>{x=$?String($):"",u instanceof HTMLInputElement&&(u.value=x)};f&&(b=Aa(f,{onSelect:($,L)=>{$==="industryText"&&h((L==null?void 0:L.value)||"")},onInputChange:($,L)=>{if($==="industryText"){const J=Vt(L);if(!J)h("");else{const F=w.find(V=>Vt(V.name)===J);h(F?F.id:"")}}}}),b.setOptions("industryText",w.map($=>({value:String($.id),label:$.name}))),b.setOptions("location",ie((a==null?void 0:a.locations)||[],Un)),b.setOptions("workType",ie((a==null?void 0:a.workTypes)||[],jn)),b.setOptions("level",ie((a==null?void 0:a.levels)||[],Fn)),b.setOptions("experienceReq",ie(Bn,(a==null?void 0:a.experiences)||[])));const E=$=>{l==null||l.querySelectorAll("[data-ej-submit]").forEach(L=>{L.disabled=$})},S=$=>{d&&(d.className="form-alert form-alert-error",d.innerHTML=`${g("alertCircle","icon-sm")}<span>${e($)}</span>`)},y=async $=>{if(!f||r)return;p=$,mt(f),d&&(d.className="hidden",d.innerHTML="");const L=new FormData(f),J=String(L.get("title")||"").trim(),F=String(L.get("industryId")||"").trim(),V=String(L.get("location")||"").trim(),K=String(L.get("workType")||"").trim(),R=String(L.get("level")||"").trim(),A=String(L.get("experienceReq")||"").trim(),N=Number(L.get("quantity")),O=Number(L.get("salaryMin")),C=Number(L.get("salaryMax")),P=String(L.get("deadline")||"").trim(),B=String(L.get("description")||"").trim(),D=String(L.get("requirements")||"").trim(),q=String(L.get("benefits")||"").trim(),_={};if(J||(_.title="Vui lòng nhập tiêu đề tin tuyển dụng."),V||(_.location="Vui lòng chọn địa điểm làm việc."),K||(_.workType="Vui lòng chọn hình thức làm việc."),R||(_.level="Vui lòng chọn cấp bậc."),(!Number.isInteger(N)||N<=0)&&(_.quantity="Số lượng tuyển phải lớn hơn 0."),(!Number.isFinite(O)||O<=0)&&(_.salaryMin="Mức lương tối thiểu phải lớn hơn 0."),!Number.isFinite(C)||C<=0?_.salaryMax="Mức lương tối đa phải lớn hơn 0.":Number.isFinite(O)&&C<O&&(_.salaryMax="Mức lương tối đa phải lớn hơn hoặc bằng mức lương tối thiểu."),P?P<c&&(_.deadline="Hạn nộp hồ sơ phải từ ngày hôm nay trở đi."):_.deadline="Vui lòng chọn hạn nộp hồ sơ.",B||(_.description="Vui lòng nhập mô tả công việc."),D||(_.requirements="Vui lòng nhập yêu cầu ứng viên."),Object.keys(_).length>0){st(f,_);return}const z={title:J,industryId:F?Number(F):null,location:V,workType:K,level:R,experienceReq:A||null,quantity:N,salaryMin:O,salaryMax:C,description:B,requirements:D,benefits:q||null,deadline:P,submitForReview:p==="review"};r=!0,E(!0);try{const X=o?await j.put(`/employer/jobs/${encodeURIComponent(t.id)}`,z):await j.post("/employer/jobs",z);H.success((X==null?void 0:X.message)||(o?"Đã cập nhật tin tuyển dụng.":"Đã tạo tin tuyển dụng.")),m.close(),typeof n=="function"&&n(X==null?void 0:X.data)}catch(X){r=!1,E(!1),X instanceof vt&&X.errors&&st(f,X.errors),S((X==null?void 0:X.message)||"Không thể lưu tin tuyển dụng. Vui lòng thử lại.")}};l&&tt(l,"click","[data-ej-submit]",($,L)=>{const J=L.getAttribute("data-ej-submit")||"draft";y(J)})}function Gn({appRoot:t,navigate:a}){var R;let n=!1,o=[],s=null,r=((R=nt().user)==null?void 0:R.verificationStatus)||"PENDING",p="",c="ALL",k=null,w=!0;const{mainEl:T,cleanup:v}=Tt(t,{workspaceType:I.EMPLOYER,pageTitle:"Quản lý Tin tuyển dụng",activePath:"/employer/jobs",onNavigate:A=>a(A),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
        ${Y({variant:"table",count:5})}
      </section>
    `}),x=G("#emp-verification-banner",T),b=G("#emp-jobs-kpis",T),m=G("#emp-jobs-search",T),l=G("#emp-jobs-status-filter",T),f=G("#emp-jobs-table-container",T),d=G("#btn-create-job",T),u=()=>{const A=r==="VERIFIED";if(d&&(d.disabled=!A,d.title=A?"Đăng tin tuyển dụng mới":"Tài khoản doanh nghiệp cần được Quản trị viên xác minh trước khi đăng tin."),!!x){if(A){x.innerHTML="";return}x.innerHTML=`
      <div class="form-alert ${r==="REJECTED"?"form-alert-error":"form-alert-warning"} mb-6">
        ${g("alertTriangle","icon-sm")}
        <div class="flex items-center justify-between gap-3 flex-wrap" style="flex: 1;">
          <span>
            Hồ sơ doanh nghiệp hiện ở trạng thái <strong>${e(r)}</strong>.
            Bạn chỉ có thể tạo hoặc gửi duyệt tin tuyển dụng sau khi được Quản trị viên xác minh.
          </span>
          <button type="button" class="btn btn-secondary btn-sm" data-emp-job-nav="/employer/company">
            Xem hồ sơ doanh nghiệp
          </button>
        </div>
      </div>
    `}},h=()=>{if(!b)return;const A=o.length,N=o.filter(B=>B.status==="APPROVED").length,O=o.filter(B=>B.status==="PENDING").length,C=o.filter(B=>B.status==="DRAFT").length,P=o.reduce((B,D)=>B+(Number(D.applicationCount)||0),0);b.innerHTML=`
      <div class="stat-card"><div class="text-xs text-muted">Tổng tin</div><div class="stat-card-value">${e(A)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Đang tuyển</div><div class="stat-card-value" style="color: var(--green);">${e(N)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Chờ duyệt</div><div class="stat-card-value" style="color: var(--amber);">${e(O)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Bản nháp</div><div class="stat-card-value">${e(C)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Tổng hồ sơ nộp</div><div class="stat-card-value" style="color: var(--pr);">${e(P)}</div></div>
    `},E=()=>{const A=p.trim().toLowerCase();return o.filter(N=>c!=="ALL"&&N.status!==c?!1:A?[N.title,N.location,N.industryName,N.level,N.workType].filter(Boolean).join(" ").toLowerCase().includes(A):!0)},S=()=>{if(!f)return;const A=E();f.innerHTML=Dt({loading:w,error:k,rows:A,empty:{iconName:"briefcase",title:o.length===0?"Chưa có tin tuyển dụng nào":"Không có tin tuyển dụng khớp bộ lọc",description:o.length===0?"Tạo tin tuyển dụng đầu tiên để tiếp cận hàng nghìn ứng viên tiềm năng trên JobWeb.":"Thử thay đổi từ khóa tìm kiếm hoặc chọn trạng thái khác.",ctaLabel:o.length===0&&r==="VERIFIED"?"Đăng tin mới":"",ctaAction:o.length===0&&r==="VERIFIED"?"create-job-empty":""},columns:[{key:"title",label:"Tin tuyển dụng",render:N=>`
            <div style="min-width: 240px;">
              <button
                type="button"
                class="job-card-title-btn"
                data-emp-job-action="preview"
                data-job-id="${e(N.id)}"
              >
                ${e(N.title)}
              </button>
              <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
                <span>${e(N.location)}</span>
                <span>·</span>
                <span>${e(N.workType)}</span>
                <span>·</span>
                <span style="color: var(--pr); font-weight: 600;">${e(Lt(N.salaryMin,N.salaryMax))}</span>
              </div>
              ${N.moderationReason&&(N.status==="REJECTED"||N.status==="HIDDEN")?`<div class="emp-moderation-reason mt-2">
                      ${g("alertCircle","icon-sm")}
                      <span><strong>Lý do:</strong> ${e(N.moderationReason)}</span>
                    </div>`:""}
            </div>
          `},{key:"status",label:"Trạng thái",render:N=>Kn(N)},{key:"deadline",label:"Hạn nộp",render:N=>`<span class="text-sm">${e(bt(N.deadline))}</span>`},{key:"metrics",label:"Lượt xem / Hồ sơ",align:"center",render:N=>`
            <div class="flex items-center justify-center gap-3 text-xs">
              <span class="badge badge-slate" title="Lượt xem">
                ${g("eye","icon-sm")}
                <span>${e(N.viewCount)}</span>
              </span>
              <span class="badge badge-blue" title="Hồ sơ đã nộp">
                ${g("users","icon-sm")}
                <span>${e(N.applicationCount)}</span>
              </span>
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:N=>{const O=r==="VERIFIED"&&(N.status==="DRAFT"||N.status==="REJECTED"),C=N.status==="APPROVED"||N.status==="PENDING"||N.status==="HIDDEN";return`
              <div class="flex items-center justify-end gap-1 flex-wrap">
                ${O?`<button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-emp-job-action="submit-review"
                        data-job-id="${e(N.id)}"
                        title="Gửi Quản trị viên duyệt tin"
                      >
                        ${g("send","icon-sm")}
                        <span>Gửi duyệt</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-emp-job-action="edit"
                  data-job-id="${e(N.id)}"
                >
                  ${g("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${C?`<button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        data-emp-job-action="close"
                        data-job-id="${e(N.id)}"
                      >
                        ${g("lock","icon-sm")}
                        <span>Đóng tin</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  style="color: var(--red);"
                  data-emp-job-action="delete"
                  data-job-id="${e(N.id)}"
                  title="Xóa tin tuyển dụng"
                >
                  ${g("trash","icon-sm")}
                  <span>Xóa</span>
                </button>
              </div>
            `}}]})},y=async()=>{var A;w=!0,k=null,S();try{const[N,O,C]=await Promise.all([j.get("/employer/jobs"),s?Promise.resolve({data:s}):j.get("/categories").catch(()=>({data:null})),j.get("/employer/company").catch(()=>({data:null}))]);if(n)return;o=Array.isArray(N.data)?N.data:[],O!=null&&O.data&&(s=O.data),(A=C==null?void 0:C.data)!=null&&A.verificationStatus&&(r=C.data.verificationStatus),w=!1,u(),h(),S()}catch(N){if(n)return;w=!1,k=(N==null?void 0:N.message)||"Không thể tải danh sách tin tuyển dụng.",S()}},$=async A=>{if(A.expired){H.warning("Tin đã quá hạn nộp hồ sơ. Vui lòng cập nhật hạn nộp mới trước khi gửi duyệt."),oe({job:A,categories:s,onSaved:()=>y()});return}try{const N=await j.put(`/employer/jobs/${encodeURIComponent(A.id)}`,{title:A.title,industryId:A.industryId,location:A.location,workType:A.workType,level:A.level,experienceReq:A.experienceReq,quantity:A.quantity,salaryMin:A.salaryMin,salaryMax:A.salaryMax,description:A.description,requirements:A.requirements,benefits:A.benefits,deadline:A.deadline,submitForReview:!0});H.success((N==null?void 0:N.message)||"Đã gửi tin tuyển dụng chờ kiểm duyệt."),y()}catch(N){H.error((N==null?void 0:N.message)||"Không thể gửi duyệt tin tuyển dụng.")}},L=async A=>{if(await ft({title:"Đóng tin tuyển dụng?",message:`Tin "${A.title}" sẽ chuyển sang trạng thái Đã đóng (CLOSED) và ngừng hiển thị trên cổng tìm kiếm. Bạn có chắc chắn muốn đóng?`,confirmLabel:"Đóng tin",variant:"primary"}))try{const O=await j.patch(`/employer/jobs/${encodeURIComponent(A.id)}/close`);H.success((O==null?void 0:O.message)||"Đã đóng tin tuyển dụng."),y()}catch(O){H.error((O==null?void 0:O.message)||"Không thể đóng tin tuyển dụng.")}},J=async A=>{const N=Number(A.applicationCount)>0;if(await ft({title:N?"Đóng tin có hồ sơ ứng tuyển?":"Xóa tin tuyển dụng?",message:N?`Tin "${A.title}" đã có ${A.applicationCount} hồ sơ ứng tuyển. Để bảo toàn dữ liệu ứng viên, hệ thống sẽ tự động chuyển tin sang trạng thái Đã đóng (CLOSED) thay vì xóa.`:`Tin "${A.title}" chưa có hồ sơ ứng tuyển và sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày). Bạn có chắc chắn?`,confirmLabel:N?"Chuyển sang Đã đóng":"Chuyển vào Thùng rác",variant:N?"primary":"danger"}))try{const C=await j.delete(`/employer/jobs/${encodeURIComponent(A.id)}`);H.success((C==null?void 0:C.message)||"Thao tác thành công."),y()}catch(C){H.error((C==null?void 0:C.message)||"Không thể xóa tin tuyển dụng.")}},F=A=>{var N;p=((N=A.target)==null?void 0:N.value)||"",S()},V=A=>{var N;c=((N=A.target)==null?void 0:N.value)||"ALL",S()};m==null||m.addEventListener("input",F),l==null||l.addEventListener("change",V);const K=tt(T,"click","[data-emp-job-action], [data-emp-job-nav], [data-action]",(A,N)=>{const O=N.getAttribute("data-emp-job-nav");if(O){a(O);return}const C=N.getAttribute("data-action");if(C==="table-retry"){y();return}if(C==="create-job-empty"){oe({categories:s,onSaved:()=>y()});return}const P=N.getAttribute("data-emp-job-action");if(P==="create"){if(r!=="VERIFIED"){H.warning("Hồ sơ doanh nghiệp chưa được xác minh. Vui lòng chờ Quản trị viên duyệt.");return}oe({categories:s,onSaved:()=>y()});return}const B=Number(N.getAttribute("data-job-id")),D=o.find(q=>q.id===B);if(D){if(P==="preview"){ae(D.id);return}if(P==="edit"){oe({job:D,categories:s,onSaved:()=>y()});return}if(P==="submit-review"){$(D);return}if(P==="close"){L(D);return}P==="delete"&&J(D)}});return u(),y(),()=>{n=!0,m==null||m.removeEventListener("input",F),l==null||l.removeEventListener("change",V),K(),v()}}const ze=[{value:"REVIEWING",label:"Đang xem xét (REVIEWING)"},{value:"ACCEPTED",label:"Hồ sơ phù hợp (ACCEPTED)"},{value:"INTERVIEW",label:"Hẹn phỏng vấn (INTERVIEW)"},{value:"REJECTED",label:"Từ chối hồ sơ (REJECTED)"}];function Wn(t,{onUpdated:a}={}){const n=t.status==="WITHDRAWN",o=ze.some(l=>l.value===t.status)?t.status:"REVIEWING",s=t.cvSnapshot||{};let r=null;const p=new ut({title:`Xử lý hồ sơ — ${t.seekerName||"Ứng viên"}`,size:"lg",content:`
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <strong style="font-size: 1rem;">${e(t.seekerName||"Ứng viên")}</strong>
                  ${ue(t.status)}
                </div>
                <div class="text-sm text-muted mt-1">
                  Vị trí: <strong style="color: var(--tx);">${e(t.jobTitle)}</strong>
                </div>
                <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                  ${t.seekerEmail?`<span class="inline-flex items-center gap-1">${g("mail","icon-sm")}<span>${e(t.seekerEmail)}</span></span>`:""}
                  ${t.seekerPhone?`<span class="inline-flex items-center gap-1">${g("phone","icon-sm")}<span>${e(t.seekerPhone)}</span></span>`:""}
                  <span class="inline-flex items-center gap-1">${g("clock","icon-sm")}<span>Nộp lúc: ${e(St(t.createdAt))}</span></span>
                </div>
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-ats-action="view-cv">
                ${g(s.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                <span>${s.cvType==="UPLOAD"?"Tải tệp CV snapshot":"Xem CV snapshot (A4)"}</span>
              </button>
            </div>

            ${t.coverLetter?`
              <div class="mt-3 pt-3" style="border-top: 1px solid var(--bd);">
                <div class="text-xs font-semibold text-muted mb-1">Thư giới thiệu của ứng viên</div>
                <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(t.coverLetter)}</p>
              </div>
            `:""}
          </div>
        </div>

        ${Ne(t.interviewTime,t.interviewLocation)}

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
                    ${ze.map(l=>`<option value="${e(l.value)}"${l.value===o?" selected":""}>${e(l.label)}</option>`).join("")}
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
                      value="${e(Mn(t.interviewTime))}"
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
                      value="${e(t.interviewLocation||"")}"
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
                  >${e(t.employerFeedback||"")}</textarea>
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
            ${Ca(t.histories)}
          </div>
        </div>
      </div>
    `,footer:n?'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>':"",onClose:()=>{r&&r()}}).open(),c=p.dialogEl;if(!c)return;r=tt(c,"click",'[data-ats-action="view-cv"]',()=>{Me(t.cvSnapshot)});const k=c.querySelector("#ats-status-form"),w=c.querySelector("#ats-status"),T=c.querySelector("#ats-interview-fields"),v=c.querySelector("#ats-feedback-req"),x=c.querySelector("#ats-form-alert"),b=c.querySelector("[data-ats-submit]"),m=()=>{const l=(w==null?void 0:w.value)||"";T==null||T.classList.toggle("hidden",l!=="INTERVIEW"),v==null||v.classList.toggle("hidden",l!=="REJECTED")};w==null||w.addEventListener("change",()=>{mt(k),m()}),k==null||k.addEventListener("submit",async l=>{var y,$,L,J,F,V;l.preventDefault(),mt(k),x&&(x.className="hidden",x.textContent="");const f=(w==null?void 0:w.value)||"",d=(($=(y=k.querySelector("#ats-interview-time"))==null?void 0:y.value)==null?void 0:$.trim())||"",u=((J=(L=k.querySelector("#ats-interview-location"))==null?void 0:L.value)==null?void 0:J.trim())||"",h=((V=(F=k.querySelector("#ats-feedback"))==null?void 0:F.value)==null?void 0:V.trim())||"",E={};if(f==="INTERVIEW"&&(d||(E.interviewTime="Vui lòng chọn thời gian phỏng vấn."),u||(E.interviewLocation="Vui lòng nhập địa điểm hoặc link phỏng vấn.")),f==="REJECTED"&&!h&&(E.employerFeedback="Vui lòng nhập lý do/phản hồi khi từ chối ứng viên."),Object.keys(E).length>0){st(k,E);return}const S={status:f,employerFeedback:h||null,interviewTime:f==="INTERVIEW"&&d?d:null,interviewLocation:f==="INTERVIEW"?u:null};et(b,!0,"Đang cập nhật...");try{const K=await j.patch(`/employer/applications/${t.id}/status`,S);H.success("Đã cập nhật trạng thái hồ sơ và gửi thông báo cho ứng viên."),p.close(),typeof a=="function"&&a(K==null?void 0:K.data)}catch(K){K instanceof vt&&K.fieldErrors&&Object.keys(K.fieldErrors).length>0?st(k,K.fieldErrors):x&&(x.className="form-alert form-alert-error mb-3",x.textContent=(K==null?void 0:K.message)||"Không thể cập nhật trạng thái hồ sơ.")}finally{et(b,!1)}})}function zn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=Tt(t,{workspaceType:I.EMPLOYER,pageTitle:"Hồ sơ Ứng viên (ATS)",activePath:"/employer/candidates",onNavigate:y=>a(y),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
              ${we.map(y=>`<option value="${e(y)}">${e(Wt[y].label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="ats-table-wrap">
        ${Y(5)}
      </div>
    `}),s=G("#ats-kpi-grid",n),r=G("#ats-search-input",n),p=G("#ats-job-filter",n),c=G("#ats-status-filter",n),k=G("#ats-table-wrap",n);let w=[],T=[],v="",x="",b="";const m=()=>{if(!s)return;const y=T.length,$=T.filter(V=>V.status==="SUBMITTED"||V.status==="REVIEWING").length,L=T.filter(V=>V.status==="INTERVIEW").length,J=T.filter(V=>V.status==="ACCEPTED").length,F=[{label:"Tổng hồ sơ",value:y,iconName:"users"},{label:"Chờ xử lý / Xem xét",value:$,iconName:"clock"},{label:"Đã hẹn phỏng vấn",value:L,iconName:"calendar"},{label:"Đánh giá phù hợp",value:J,iconName:"checkCircle"}];s.innerHTML=F.map(V=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${e(V.label)}</span>
            <span class="stat-card-icon">${g(V.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${e(V.value)}</div>
        </div>
      `).join("")},l=()=>{if(!k)return;const y=v.trim().toLowerCase(),$=T.filter(L=>y?(L.seekerName||"").toLowerCase().includes(y)||(L.seekerEmail||"").toLowerCase().includes(y)||(L.cvTitle||"").toLowerCase().includes(y)||(L.jobTitle||"").toLowerCase().includes(y):!0);Dt(k,{columns:[{key:"seekerName",label:"Ứng viên",render:L=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${e(L.seekerName||"Ứng viên")}</div>
              <div class="text-xs text-muted">${e(L.seekerEmail||"")} ${L.seekerPhone?`· ${e(L.seekerPhone)}`:""}</div>
            </div>
          `},{key:"jobTitle",label:"Vị trí ứng tuyển",render:L=>`
            <div>
              <div class="font-medium">${e(L.jobTitle)}</div>
              <div class="text-xs text-muted">CV: ${e(L.cvTitle||"CV ứng tuyển")}</div>
            </div>
          `},{key:"createdAt",label:"Ngày nộp",render:L=>`<span class="text-sm text-muted">${e(St(L.createdAt))}</span>`},{key:"status",label:"Trạng thái",render:L=>`
            <div class="flex-col gap-1">
              ${ue(L.status)}
              ${L.status==="INTERVIEW"&&L.interviewTime?`<span class="text-xs text-muted">${e(St(L.interviewTime))}</span>`:""}
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:L=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-soft btn-sm"
                data-cand-action="view-cv"
                data-id="${e(L.id)}"
              >
                ${g(L.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                <span>Xem CV</span>
              </button>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-cand-action="process"
                data-id="${e(L.id)}"
              >
                ${g("edit","icon-sm")}
                <span>Xử lý</span>
              </button>
            </div>
          `}],rows:$,emptyTitle:"Chưa có hồ sơ ứng tuyển nào",emptyDescription:x||b||y?"Không tìm thấy hồ sơ nào khớp bộ lọc hiện tại.":"Khi ứng viên nộp hồ sơ vào các tin tuyển dụng của bạn, danh sách sẽ hiển thị tại đây."})},f=async()=>{k&&(k.innerHTML=Y(5));try{const y=new URLSearchParams;x&&y.set("jobId",x),b&&y.set("status",b);const $=y.toString()?`?${y.toString()}`:"",L=await j.get(`/employer/applications${$}`);T=Array.isArray(L==null?void 0:L.data)?L.data:[],m(),l()}catch(y){k&&(k.innerHTML=lt({title:"Không thể tải danh sách hồ sơ ứng viên",message:(y==null?void 0:y.message)||"Vui lòng thử lại sau.",retryAttr:'data-cand-action="refresh"'}))}},d=async()=>{try{const y=await j.get("/employer/jobs");w=Array.isArray(y==null?void 0:y.data)?y.data:[],p&&(p.innerHTML=['<option value="">Tất cả tin tuyển dụng</option>',...w.map($=>`<option value="${e($.id)}">${e($.title)} (${e($.applicationCount??0)})</option>`)].join(""))}catch{}},u=()=>{v=(r==null?void 0:r.value)||"",l()},h=()=>{x=(p==null?void 0:p.value)||"",f()},E=()=>{b=(c==null?void 0:c.value)||"",f()};r==null||r.addEventListener("input",u),p==null||p.addEventListener("change",h),c==null||c.addEventListener("change",E);const S=tt(n,"click","[data-cand-action]",(y,$)=>{const L=$.getAttribute("data-cand-action");if(L==="refresh"){f();return}const J=$.getAttribute("data-id"),F=T.find(V=>String(V.id)===String(J));if(F){if(L==="view-cv"){Me(F.cvSnapshot);return}L==="process"&&Wn(F,{onUpdated:()=>f()})}});return d(),f(),()=>{r==null||r.removeEventListener("input",u),p==null||p.removeEventListener("change",h),c==null||c.removeEventListener("change",E),S(),o()}}function _n(t){return t?t.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function Xn(t){var r,p,c,k;const a=Array.isArray((r=t.content)==null?void 0:r.skills)?t.content.skills.slice(0,6):[],n=((p=t.content)==null?void 0:p.headline)||t.title,o=t.cvType==="UPLOAD",s=wt((c=t.content)==null?void 0:c.avatarUrl)||wt(t.seekerAvatarUrl);return`
    <article class="card talent-card" data-talent-cv-id="${e(t.cvId)}">
      <div class="card-body flex-col gap-3">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3" style="min-width: 0;">
            <span class="talent-avatar">
              ${s?`<img src="${e(s)}" alt="${e(t.seekerName)}" />`:e(_n(t.seekerName))}
            </span>
            <div style="min-width: 0;">
              <h3 style="margin: 0; font-size: 1rem;">${e(t.seekerName)}</h3>
              <div class="text-sm font-medium mt-1" style="color: var(--pr);">${e(n)}</div>
              <div class="text-xs text-muted mt-1">${e(t.title)}</div>
            </div>
          </div>
          <span class="badge ${o?"badge-slate":"badge-blue"}">
            ${o?"File tải lên":"CV trực tuyến"}
          </span>
        </div>

        ${(k=t.content)!=null&&k.objective?`<p class="text-sm text-muted talent-summary">${e(t.content.objective)}</p>`:""}

        ${a.length>0?`
          <div class="flex items-center gap-1 flex-wrap">
            ${a.map(w=>`<span class="job-meta-pill">${e(w.name)} ${Number.isFinite(Number(w.level))?`(${e(w.level)}%)`:""}</span>`).join("")}
          </div>
        `:""}

        <div class="flex items-center gap-3 flex-wrap text-xs text-muted">
          ${t.seekerEmail?`<span class="inline-flex items-center gap-1">${g("mail","icon-sm")}<span>${e(t.seekerEmail)}</span></span>`:""}
          ${t.seekerPhone?`<span class="inline-flex items-center gap-1">${g("phone","icon-sm")}<span>${e(t.seekerPhone)}</span></span>`:""}
          ${t.seekerAddress?`<span class="inline-flex items-center gap-1">${g("mapPin","icon-sm")}<span>${e(t.seekerAddress)}</span></span>`:""}
        </div>

        <div class="flex items-center justify-between flex-wrap gap-2 pt-3" style="border-top: 1px solid var(--bd);">
          <span class="text-xs text-muted">Cập nhật: ${e(St(t.updatedAt))}</span>
          ${o?wt(t.fileUrl)?`<a
                    href="${e(wt(t.fileUrl))}"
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
                  data-cv-id="${e(t.cvId)}"
                >
                  ${g("eye","icon-sm")}
                  <span>Xem CV chuẩn A4</span>
                </button>`}
        </div>
      </div>
    </article>
  `}function Yn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=Tt(t,{workspaceType:I.EMPLOYER,pageTitle:"Kho CV Công khai",activePath:"/employer/talents",onNavigate:m=>a(m),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
        ${Y(4)}
      </div>
    `}),s=G("#talent-search-form",n),r=G("#talent-keyword",n),p=G("#talent-type-filter",n),c=G("#talent-grid-wrap",n);let k=[];const w=()=>{if(c){if(k.length===0){c.innerHTML=Et({iconName:"users",title:"Chưa tìm thấy CV công khai phù hợp",description:"Hãy thử từ khóa rộng hơn hoặc đặt lại bộ lọc để xem toàn bộ ứng viên đang tìm việc."});return}c.innerHTML=`
      <div class="text-xs text-muted mb-3">Tìm thấy <strong>${e(k.length)}</strong> hồ sơ ứng viên công khai.</div>
      <div class="talent-grid">
        ${k.map(Xn).join("")}
      </div>
    `}},T=async()=>{var m;c&&(c.innerHTML=Y(4));try{const l=new URLSearchParams,f=((m=r==null?void 0:r.value)==null?void 0:m.trim())||"",d=(p==null?void 0:p.value)||"";f&&l.set("keyword",f),d&&l.set("cvType",d);const u=l.toString()?`?${l.toString()}`:"",h=await j.get(`/employer/talents${u}`);k=Array.isArray(h==null?void 0:h.data)?h.data:[],w()}catch(l){c&&(c.innerHTML=lt({title:"Không thể tải Kho CV công khai",message:(l==null?void 0:l.message)||"Vui lòng thử lại sau.",retryAttr:'data-talent-action="retry"'}))}},v=m=>{m.preventDefault(),T()},x=()=>T();s==null||s.addEventListener("submit",v),p==null||p.addEventListener("change",x);const b=tt(n,"click","[data-talent-action]",(m,l)=>{const f=l.getAttribute("data-talent-action");if(f==="retry"){T();return}if(f==="reset"){r&&(r.value=""),p&&(p.value=""),T();return}if(f==="preview"){const d=l.getAttribute("data-cv-id"),u=k.find(h=>String(h.cvId)===String(d));u&&Ce({title:`${u.title} — ${u.seekerName}`,templateCode:u.templateCode||"t0",content:u.content||{}})}});return T(),()=>{s==null||s.removeEventListener("submit",v),p==null||p.removeEventListener("change",x),b(),o()}}const _e={SEEKER:{label:"Ứng viên",cls:"badge-blue"},EMPLOYER:{label:"Nhà tuyển dụng",cls:"badge-amber"},ADMIN:{label:"Quản trị viên",cls:"badge-slate"}};function Qn(t){const a=_e[t]||{label:t,cls:"badge-slate"},n=_e[t]?It(t):a.label;return`<span class="badge ${e(a.cls)}">${e(n)}</span>`}function Zn(t){return t==="LOCKED"?`<span class="badge badge-red">${e(i("adminUsers.statusLocked"))}</span>`:`<span class="badge badge-green">${e(i("adminUsers.statusActive"))}</span>`}function ts(t){if(!t)return"";const a=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(t));if(!a)return String(t);const[,n,o,s]=a;return xt()==="en"?`${o}/${s}/${n}`:`${s}/${o}/${n}`}function es(t,{onSaved:a}={}){var v,x,b;const n=t.role==="EMPLOYER",o=t.role==="SEEKER",s=new Date().toLocaleDateString("en-CA"),r=t.gender||"",p=t.dob?String(t.dob).slice(0,10):"",c=new ut({title:i("adminUsers.editModalTitle",{username:t.username}),size:"md",content:`
      <div id="admin-edit-user-alert" class="hidden"></div>
      <form id="admin-edit-user-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="au-email">${e(i("adminUsers.emailLabel"))} <span class="required">*</span></label>
            <input type="email" id="au-email" name="email" class="form-control" value="${e(t.email||"")}" required />
            <div class="form-error hidden" data-error-for="email"></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="au-phone">${e(i("adminUsers.phoneLabel"))} <span class="required">*</span></label>
            <input type="text" id="au-phone" name="phone" class="form-control" value="${e(t.phone||"")}" required />
            <div class="form-error hidden" data-error-for="phone"></div>
          </div>
        </div>

        ${o?`
          <div class="form-group">
            <label class="form-label" for="au-fullname">${e(i("adminUsers.fullNameLabel"))}</label>
            <input type="text" id="au-fullname" name="fullName" class="form-control" value="${e(t.fullName||"")}" />
            <div class="form-error hidden" data-error-for="fullName"></div>
          </div>
        `:""}

        ${n?`
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="au-company">${e(i("adminUsers.companyNameLabel"))}</label>
              <input type="text" id="au-company" name="companyName" class="form-control" value="${e(t.companyName||"")}" />
              <div class="form-error hidden" data-error-for="companyName"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-rep">${e(i("adminUsers.representativeLabel"))}</label>
              <input type="text" id="au-rep" name="representative" class="form-control" value="${e(t.representative||"")}" />
              <div class="form-error hidden" data-error-for="representative"></div>
            </div>
          </div>
        `:""}

        ${n?"":`
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="au-gender">${e(i("adminUsers.genderLabel"))}</label>
              <select id="au-gender" name="gender" class="form-select">
                <option value="">${e(i("adminUsers.genderPlaceholder"))}</option>
                <option value="Nam" ${r==="Nam"?"selected":""}>${e(Mt("Nam"))}</option>
                <option value="Nữ" ${r==="Nữ"?"selected":""}>${e(Mt("Nữ"))}</option>
                <option value="Khác" ${r==="Khác"?"selected":""}>${e(Mt("Khác"))}</option>
              </select>
              <div class="form-error hidden" data-error-for="gender"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-dob">${e(i("adminUsers.dobLabel"))}</label>
              <input type="date" id="au-dob" name="dob" class="form-control" max="${e(s)}" value="${e(p)}" />
              <div class="form-error hidden" data-error-for="dob"></div>
            </div>
          </div>
        `}

        <div class="form-group">
          <label class="form-label" for="au-address">${e(i("adminUsers.addressLabel"))}</label>
          <input type="text" id="au-address" name="address" class="form-control" value="${e(t.address||"")}" />
          <div class="form-error hidden" data-error-for="address"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="au-reason">${e(i("adminUsers.reasonLabel"))}</label>
          <input type="text" id="au-reason" name="reason" class="form-control" placeholder="${e(i("adminUsers.reasonPlaceholder"))}" />
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary btn-sm" data-modal-close>${e(i("common.cancel"))}</button>
          <button type="submit" class="btn btn-primary btn-sm" data-au-submit>
            ${g("save","icon-sm")}
            <span>${e(i("common.saveChanges"))}</span>
          </button>
        </div>
      </form>
    `}).open(),k=(v=c.dialogEl)==null?void 0:v.querySelector("#admin-edit-user-form"),w=(x=c.dialogEl)==null?void 0:x.querySelector("#admin-edit-user-alert"),T=(b=c.dialogEl)==null?void 0:b.querySelector("[data-au-submit]");k==null||k.addEventListener("submit",async m=>{var S,y,$,L,J,F,V,K,R,A,N,O,C,P,B,D,q,_;m.preventDefault(),mt(k),w&&(w.className="hidden",w.textContent="");const l=((y=(S=k.querySelector("#au-email"))==null?void 0:S.value)==null?void 0:y.trim())||"",f=((L=($=k.querySelector("#au-phone"))==null?void 0:$.value)==null?void 0:L.trim())||"",d=((F=(J=k.querySelector("#au-gender"))==null?void 0:J.value)==null?void 0:F.trim())||"",u=((K=(V=k.querySelector("#au-dob"))==null?void 0:V.value)==null?void 0:K.trim())||"",h={};if(l||(h.email=i("adminUsers.emailRequired")),f||(h.phone=i("adminUsers.phoneRequired")),u&&u>=s&&(h.dob=i("adminUsers.dobPastError")),Object.keys(h).length>0){st(k,h);return}const E={email:l,phone:f,dob:n?null:u||null,gender:n?null:d||null,fullName:((A=(R=k.querySelector("#au-fullname"))==null?void 0:R.value)==null?void 0:A.trim())??null,companyName:((O=(N=k.querySelector("#au-company"))==null?void 0:N.value)==null?void 0:O.trim())??null,representative:((P=(C=k.querySelector("#au-rep"))==null?void 0:C.value)==null?void 0:P.trim())??null,address:((D=(B=k.querySelector("#au-address"))==null?void 0:B.value)==null?void 0:D.trim())??null,reason:((_=(q=k.querySelector("#au-reason"))==null?void 0:q.value)==null?void 0:_.trim())||null};et(T,!0,i("common.saving"));try{await j.put(`/admin/users/${t.id}`,E),H.success(i("adminUsers.updateSuccess")),c.close(),typeof a=="function"&&a()}catch(z){z instanceof vt&&z.errors&&Object.keys(z.errors).length>0?st(k,z.errors):w&&(w.className="form-alert form-alert-error mb-3",w.textContent=(z==null?void 0:z.message)||i("adminUsers.updateError"))}finally{et(T,!1)}})}function as({appRoot:t,navigate:a}){const n=nt().user,{mainEl:o,cleanup:s}=Tt(t,{workspaceType:I.ADMIN,pageTitle:i("adminUsers.pageTitle"),activePath:"/admin/users",onNavigate:l=>a(l),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
      <section class="page-header">
        <div>
          <h1>${e(i("adminUsers.pageTitle"))}</h1>
          <p class="page-header-subtitle">
            ${e(i("adminUsers.subtitle"))}
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-users-action="refresh">
          ${g("refreshCw","icon-sm")}
          <span>${e(i("common.refresh"))}</span>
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
                placeholder="${e(i("adminUsers.searchPlaceholder"))}"
              />
            </div>
            <select id="admin-users-role" class="form-select ats-filter-select">
              <option value="">${e(i("adminUsers.allRoles"))}</option>
              <option value="SEEKER">${e(It("SEEKER"))} (SEEKER)</option>
              <option value="EMPLOYER">${e(It("EMPLOYER"))} (EMPLOYER)</option>
              <option value="ADMIN">${e(It("ADMIN"))} (ADMIN)</option>
            </select>
            <select id="admin-users-status" class="form-select ats-filter-select">
              <option value="">${e(i("adminUsers.allStatuses"))}</option>
              <option value="ACTIVE">${e(i("adminUsers.statusActive"))}</option>
              <option value="LOCKED">${e(i("adminUsers.statusLocked"))}</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-users-table">
        ${Y(5)}
      </div>
    `}),r=G("#admin-users-search",o),p=G("#admin-users-role",o),c=G("#admin-users-status",o),k=G("#admin-users-table",o);let w=[];const T=()=>{k&&Dt(k,{columns:[{key:"username",label:i("adminUsers.colAccount"),render:l=>{const f=[];return l.role!=="EMPLOYER"&&l.gender&&f.push(`${i("adminUsers.genderLabel")}: ${Mt(l.gender)}`),l.dob&&f.push(`${i("adminUsers.dobLabel")}: ${ts(l.dob)}`),`
            <div>
              <div class="font-semibold" style="color: var(--tx);">
                ${e(l.fullName||l.companyName||l.username)}
              </div>
              <div class="text-xs text-muted">@${e(l.username)} · ${e(l.email)} · ${e(l.phone)}</div>
              ${f.length>0?`<div class="text-xs text-muted">${e(f.join(" · "))}</div>`:""}
            </div>
          `}},{key:"role",label:"Vai trò",render:l=>Qn(l.role)},{key:"status",label:"Trạng thái",render:l=>Zn(l.status)},{key:"createdAt",label:"Ngày tạo",render:l=>`<span class="text-sm text-muted">${e(St(l.createdAt))}</span>`},{key:"actions",label:"Thao tác",align:"right",render:l=>{const f=n&&String(n.id)===String(l.id),d=l.status==="LOCKED";return`
              <div class="flex items-center justify-end gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-users-action="edit" data-id="${e(l.id)}">
                  ${g("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${f?'<span class="badge badge-slate">Đang đăng nhập</span>':`
                  <button
                    type="button"
                    class="btn ${d?"btn-secondary":"btn-danger"} btn-sm"
                    data-users-action="toggle-lock"
                    data-id="${e(l.id)}"
                  >
                    ${g("lock","icon-sm")}
                    <span>${d?"Mở khóa":"Khóa"}</span>
                  </button>
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm"
                    data-users-action="delete"
                    data-id="${e(l.id)}"
                    title="Xóa mềm vào Thùng rác"
                  >
                    ${g("trash","icon-sm")}
                  </button>
                `}
              </div>
            `}}],rows:w,emptyTitle:"Không tìm thấy tài khoản nào",emptyDescription:"Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái."})},v=async()=>{var l;k&&(k.innerHTML=Y(5));try{const f=new URLSearchParams,d=((l=r==null?void 0:r.value)==null?void 0:l.trim())||"",u=(p==null?void 0:p.value)||"",h=(c==null?void 0:c.value)||"";d&&f.set("keyword",d),u&&f.set("role",u),h&&f.set("status",h);const E=f.toString()?`?${f.toString()}`:"",S=await j.get(`/admin/users${E}`);w=Array.isArray(S==null?void 0:S.data)?S.data:[],T()}catch(f){k&&(k.innerHTML=lt({title:"Không thể tải danh sách người dùng",message:(f==null?void 0:f.message)||"Vui lòng thử lại sau.",retryAttr:'data-users-action="refresh"'}))}};let x=null;const b=()=>{clearTimeout(x),x=setTimeout(v,250)};r==null||r.addEventListener("input",b),p==null||p.addEventListener("change",v),c==null||c.addEventListener("change",v);const m=tt(o,"click","[data-users-action]",async(l,f)=>{const d=f.getAttribute("data-users-action");if(d==="refresh"){v();return}const u=f.getAttribute("data-id"),h=w.find(E=>String(E.id)===String(u));if(h){if(d==="edit"){es(h,{onSaved:v});return}if(d==="toggle-lock"){const E=h.status!=="LOCKED";let S=null;if(E){if(S=await te({title:`Khóa tài khoản @${h.username}`,description:"Tài khoản bị khóa sẽ không thể đăng nhập và tin tuyển dụng liên quan sẽ ngừng hiển thị công khai.",label:"Lý do khóa tài khoản",confirmLabel:"Khóa tài khoản",variant:"danger"}),!S)return}else if(!await ft({title:`Mở khóa tài khoản @${h.username}`,message:"Cho phép tài khoản này đăng nhập và hoạt động trở lại?"}))return;try{await j.patch(`/admin/users/${h.id}/lock`,{locked:E,reason:S}),H.success(E?"Đã khóa tài khoản.":"Đã mở khóa tài khoản."),v()}catch(y){H.error((y==null?void 0:y.message)||"Không thể thay đổi trạng thái tài khoản.")}return}if(d==="delete")try{const E=await j.get(`/admin/users/${h.id}`),S=(E==null?void 0:E.data)||h,y=[];S.relatedJobsCount>0&&y.push(`${S.relatedJobsCount} tin tuyển dụng`),S.relatedApplicationsCount>0&&y.push(`${S.relatedApplicationsCount} hồ sơ ứng tuyển`),S.relatedCvsCount>0&&y.push(`${S.relatedCvsCount} CV`);const $=y.length>0?`Cảnh báo: Tài khoản này hiện có ${y.join(", ")} liên quan.`:"Tài khoản sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày trước khi xóa vĩnh viễn).";if(!await ft({title:`Xóa mềm tài khoản @${h.username}`,message:$,confirmText:"Chuyển vào Thùng rác",danger:!0}))return;const J=await j.delete(`/admin/users/${h.id}`);H.warning((J==null?void 0:J.message)||"Đã chuyển tài khoản vào Thùng rác."),v()}catch(E){H.error((E==null?void 0:E.message)||"Không thể xóa tài khoản.")}}});return v(),()=>{clearTimeout(x),r==null||r.removeEventListener("input",b),p==null||p.removeEventListener("change",v),c==null||c.removeEventListener("change",v),m(),s()}}const ns={PENDING:{label:"Chờ xác minh",cls:"badge-amber"},VERIFIED:{label:"Đã xác minh",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"}};function ss(t){const a=ns[t]||{label:t||"Chưa rõ",cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function is({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=Tt(t,{workspaceType:I.ADMIN,pageTitle:"Quản lý Doanh nghiệp",activePath:"/admin/employers",onNavigate:l=>a(l),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
        ${Y(5)}
      </div>
    `}),s=G("#admin-emp-kpi",n),r=G("#admin-emp-search",n),p=G("#admin-emp-verify",n),c=G("#admin-emp-table",n);let k=[];const w=()=>{if(!s)return;const l=[{label:"Tổng doanh nghiệp",value:k.length,iconName:"building"},{label:"Chờ xác minh",value:k.filter(f=>f.verificationStatus==="PENDING").length,iconName:"clock"},{label:"Đã xác minh",value:k.filter(f=>f.verificationStatus==="VERIFIED").length,iconName:"checkCircle"},{label:"Bị từ chối",value:k.filter(f=>f.verificationStatus==="REJECTED").length,iconName:"alertCircle"}];s.innerHTML=l.map(f=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${e(f.label)}</span>
            <span class="stat-card-icon">${g(f.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${e(f.value)}</div>
        </div>
      `).join("")},T=()=>{c&&Dt(c,{columns:[{key:"companyName",label:"Doanh nghiệp",render:l=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${e(l.companyName||l.username)}</div>
              <div class="text-xs text-muted">MST: <strong>${e(l.taxCode||"—")}</strong> · @${e(l.username)}</div>
            </div>
          `},{key:"contact",label:"Liên hệ & Đại diện",render:l=>`
            <div class="text-sm">
              <div>${e(l.representative||"—")}</div>
              <div class="text-xs text-muted">${e(l.email)} · ${e(l.phone)}</div>
            </div>
          `},{key:"verificationStatus",label:"Xác minh",render:l=>ss(l.verificationStatus)},{key:"status",label:"Tài khoản",render:l=>l.status==="LOCKED"?'<span class="badge badge-red">Đã khóa</span>':'<span class="badge badge-green">Hoạt động</span>'},{key:"actions",label:"Thao tác",align:"right",render:l=>`
            <div class="flex items-center justify-end gap-2 flex-wrap">
              ${l.verificationStatus!=="VERIFIED"?`<button type="button" class="btn btn-primary btn-sm" data-emp-action="verify" data-id="${e(l.id)}">
                      ${g("checkCircle","icon-sm")}
                      <span>Xác minh</span>
                    </button>`:`<button type="button" class="btn btn-secondary btn-sm" data-emp-action="unverify" data-id="${e(l.id)}">
                      ${g("rotateCcw","icon-sm")}
                      <span>Hủy xác minh</span>
                    </button>`}
              ${l.verificationStatus!=="REJECTED"?`<button type="button" class="btn btn-danger btn-sm" data-emp-action="reject" data-id="${e(l.id)}">
                      <span>Từ chối</span>
                    </button>`:""}
            </div>
          `}],rows:k,emptyTitle:"Không có doanh nghiệp nào",emptyDescription:"Không tìm thấy nhà tuyển dụng khớp với tiêu chí lọc hiện tại."})},v=async()=>{var l;c&&(c.innerHTML=Y(5));try{const f=new URLSearchParams({role:"EMPLOYER"}),d=((l=r==null?void 0:r.value)==null?void 0:l.trim())||"",u=(p==null?void 0:p.value)||"";d&&f.set("keyword",d),u&&f.set("verificationStatus",u);const h=await j.get(`/admin/users?${f.toString()}`);k=Array.isArray(h==null?void 0:h.data)?h.data:[],w(),T()}catch(f){c&&(c.innerHTML=lt({title:"Không thể tải danh sách doanh nghiệp",message:(f==null?void 0:f.message)||"Vui lòng thử lại sau.",retryAttr:'data-emp-action="refresh"'}))}};let x=null;const b=()=>{clearTimeout(x),x=setTimeout(v,250)};r==null||r.addEventListener("input",b),p==null||p.addEventListener("change",v);const m=tt(n,"click","[data-emp-action]",async(l,f)=>{const d=f.getAttribute("data-emp-action");if(d==="refresh"){v();return}const u=f.getAttribute("data-id"),h=k.find(E=>String(E.id)===String(u));if(h){if(d==="verify"){if(!await ft({title:`Xác minh doanh nghiệp "${h.companyName||h.username}"`,message:`Xác nhận Mã số thuế ${h.taxCode||"—"} hợp lệ và cấp quyền đăng tin tuyển dụng?`}))return;try{await j.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"VERIFIED",reason:"Đã đối chiếu thông tin doanh nghiệp hợp lệ."}),H.success("Đã xác minh doanh nghiệp và gửi thông báo cho NTD."),v()}catch(S){H.error((S==null?void 0:S.message)||"Không thể xác minh doanh nghiệp.")}return}if(d==="unverify"){const E=await te({title:`Hủy xác minh "${h.companyName||h.username}"`,description:"Doanh nghiệp sẽ chuyển về trạng thái Chờ xác minh và tạm ngừng quyền đăng tin mới.",label:"Lý do hủy xác minh",confirmLabel:"Hủy xác minh",variant:"danger"});if(!E)return;try{await j.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"PENDING",reason:E}),H.success("Đã đặt lại trạng thái Chờ xác minh."),v()}catch(S){H.error((S==null?void 0:S.message)||"Không thể cập nhật trạng thái xác minh.")}return}if(d==="reject"){const E=await te({title:`Từ chối xác minh "${h.companyName||h.username}"`,description:"Vui lòng nêu rõ lý do để doanh nghiệp cập nhật lại thông tin.",label:"Lý do từ chối",confirmLabel:"Từ chối xác minh",variant:"danger"});if(!E)return;try{await j.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"REJECTED",reason:E}),H.success("Đã từ chối xác minh doanh nghiệp và gửi thông báo."),v()}catch(S){H.error((S==null?void 0:S.message)||"Không thể từ chối xác minh.")}}}});return v(),()=>{clearTimeout(x),r==null||r.removeEventListener("input",b),p==null||p.removeEventListener("change",v),m(),o()}}const Da={PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"},DRAFT:{label:"Bản nháp",cls:"badge-slate"}},os=["ALL","PENDING","APPROVED","REJECTED","HIDDEN","CLOSED","DRAFT"];function Pa(t){const a=Da[t]||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function rs(t){new ut({title:`Chi tiết tin tuyển dụng — #${t.id}`,size:"lg",content:`
      <div class="flex-col gap-4">
        <div class="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h3 style="margin: 0; font-size: 1.1rem;">${e(t.title)}</h3>
            <div class="text-sm text-muted mt-1">
              ${e(t.companyName||"Doanh nghiệp")} · ${e(t.location)} · ${e(t.workType)} · ${e(t.level)}
            </div>
          </div>
          ${Pa(t.status)}
        </div>

        <div class="flex items-center gap-3 flex-wrap text-sm">
          <span class="job-meta-pill">${e(Lt(t.salaryMin,t.salaryMax))}</span>
          ${t.industryName?`<span class="job-meta-pill">${e(t.industryName)}</span>`:""}
          <span class="job-meta-pill">Số lượng: ${e(t.quantity)}</span>
          <span class="job-meta-pill">Hạn nộp: ${e(bt(t.deadline))}</span>
        </div>

        ${t.moderationReason?`
          <div class="form-alert form-alert-error">
            ${g("alertCircle","icon-sm")}
            <span><strong>Lý do kiểm duyệt:</strong> ${e(t.moderationReason)}</span>
          </div>
        `:""}

        <div>
          <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Mô tả công việc</h4>
          <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(t.description||"—")}</p>
        </div>

        <div>
          <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Yêu cầu ứng viên</h4>
          <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(t.requirements||"—")}</p>
        </div>

        ${t.benefits?`
          <div>
            <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Quyền lợi</h4>
            <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(t.benefits)}</p>
          </div>
        `:""}
      </div>
    `,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>'}).open()}function ls({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=Tt(t,{workspaceType:I.ADMIN,pageTitle:"Kiểm duyệt Tin tuyển dụng",activePath:"/admin/moderation",onNavigate:b=>a(b),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
        ${Y(5)}
      </div>
    `}),s=G("#admin-mod-pills",n),r=G("#admin-mod-search",n),p=G("#admin-mod-table",n);let c=[],k="ALL";const w=()=>{s&&(s.innerHTML=os.map(b=>{var f;const m=b==="ALL"?c.length:c.filter(d=>d.status===b).length,l=b==="ALL"?"Tất cả":((f=Da[b])==null?void 0:f.label)||b;return`
        <button
          type="button"
          class="status-pill ${k===b?"is-active":""}"
          data-mod-pill="${e(b)}"
        >
          <span>${e(l)}</span>
          <span class="status-pill-count">${e(m)}</span>
        </button>
      `}).join(""))},T=()=>{if(!p)return;const b=((r==null?void 0:r.value)||"").trim().toLowerCase(),m=c.filter(l=>k!=="ALL"&&l.status!==k?!1:b?(l.title||"").toLowerCase().includes(b)||(l.companyName||"").toLowerCase().includes(b)||(l.location||"").toLowerCase().includes(b)||(l.industryName||"").toLowerCase().includes(b):!0);Dt(p,{columns:[{key:"title",label:"Tin tuyển dụng",render:l=>`
            <div>
              <button type="button" class="job-card-title-btn" data-mod-action="inspect" data-id="${e(l.id)}">
                ${e(l.title)}
              </button>
              <div class="text-xs text-muted mt-1">
                ${e(l.companyName||"Doanh nghiệp")} · ${e(l.location)} · ${e(Lt(l.salaryMin,l.salaryMax))}
              </div>
              ${l.moderationReason?`<div class="emp-moderation-reason mt-1">${g("alertCircle","icon-sm")}<span>${e(l.moderationReason)}</span></div>`:""}
            </div>
          `},{key:"status",label:"Trạng thái",render:l=>Pa(l.status)},{key:"metrics",label:"Hạn nộp / Lượt xem",render:l=>`
            <div class="text-xs text-muted">
              <div>Hạn: <strong style="color: var(--tx);">${e(bt(l.deadline))}</strong></div>
              <div>${e(l.viewCount)} xem · ${e(l.applicationCount)} hồ sơ</div>
            </div>
          `},{key:"actions",label:"Kiểm duyệt",align:"right",render:l=>`
            <div class="flex items-center justify-end gap-2 flex-wrap">
              <button type="button" class="btn btn-ghost btn-sm" data-mod-action="inspect" data-id="${e(l.id)}" title="Xem chi tiết">
                ${g("eye","icon-sm")}
              </button>
              ${l.status==="PENDING"||l.status==="REJECTED"?`<button type="button" class="btn btn-primary btn-sm" data-mod-action="approve" data-id="${e(l.id)}">
                      ${g("checkCircle","icon-sm")}
                      <span>Duyệt</span>
                    </button>`:""}
              ${l.status==="PENDING"?`<button type="button" class="btn btn-danger btn-sm" data-mod-action="reject" data-id="${e(l.id)}">
                      <span>Từ chối</span>
                    </button>`:""}
              ${l.status==="APPROVED"?`<button type="button" class="btn btn-danger btn-sm" data-mod-action="hide" data-id="${e(l.id)}">
                      <span>Ẩn tin</span>
                    </button>`:""}
              ${l.status==="HIDDEN"?`<button type="button" class="btn btn-primary btn-sm" data-mod-action="unhide" data-id="${e(l.id)}">
                      <span>Hiện lại</span>
                    </button>`:""}
              <button type="button" class="btn btn-ghost btn-sm text-danger" data-mod-action="delete" data-id="${e(l.id)}" title="Xóa tin tuyển dụng" aria-label="Xóa tin tuyển dụng">
                ${g("trash","icon-sm")}
              </button>
            </div>
          `}],rows:m,emptyTitle:"Không có tin tuyển dụng nào",emptyDescription:"Chưa có tin tuyển dụng nào khớp trạng thái hoặc từ khóa tìm kiếm."})},v=async()=>{p&&(p.innerHTML=Y(5));try{const b=await j.get("/admin/jobs");c=Array.isArray(b==null?void 0:b.data)?b.data:[],w(),T()}catch(b){p&&(p.innerHTML=lt({title:"Không thể tải danh sách tin tuyển dụng",message:(b==null?void 0:b.message)||"Vui lòng thử lại sau.",retryAttr:'data-mod-action="refresh"'}))}};r==null||r.addEventListener("input",T);const x=tt(n,"click","[data-mod-pill], [data-mod-action]",async(b,m)=>{const l=m.getAttribute("data-mod-pill");if(l){k=l,w(),T();return}const f=m.getAttribute("data-mod-action");if(f==="refresh"){v();return}const d=m.getAttribute("data-id"),u=c.find(h=>String(h.id)===String(d));if(u){if(f==="inspect"){rs(u);return}if(f==="approve"){if(!await ft({title:"Phê duyệt tin tuyển dụng",message:`Duyệt và cho phép hiển thị công khai tin "${u.title}"?`}))return;try{await j.patch(`/admin/jobs/${u.id}/moderate`,{action:"APPROVE"}),H.success("Đã duyệt tin tuyển dụng và thông báo cho NTD."),v()}catch(E){H.error((E==null?void 0:E.message)||"Không thể duyệt tin.")}return}if(f==="unhide"){if(!await ft({title:"Hiển thị lại tin tuyển dụng",message:`Mở hiển thị công khai trở lại cho tin "${u.title}"?`}))return;try{await j.patch(`/admin/jobs/${u.id}/moderate`,{action:"UNHIDE"}),H.success("Đã mở hiển thị lại tin tuyển dụng."),v()}catch(E){H.error((E==null?void 0:E.message)||"Không thể mở hiển thị lại tin.")}return}if(f==="reject"||f==="hide"){const h=f==="reject",E=await te({title:h?"Từ chối tin tuyển dụng":"Ẩn tin tuyển dụng",description:`Vui lòng nhập lý do rõ ràng cho tin "${u.title}". Lý do sẽ được gửi tới Nhà tuyển dụng và lưu vào Audit Log.`,label:h?"Lý do từ chối":"Lý do ẩn tin",confirmLabel:h?"Xác nhận từ chối":"Xác nhận ẩn tin",variant:"danger"});if(!E)return;try{await j.patch(`/admin/jobs/${u.id}/moderate`,{action:h?"REJECT":"HIDE",reason:E}),H.success(h?"Đã từ chối tin tuyển dụng.":"Đã ẩn tin tuyển dụng."),v()}catch(S){H.error((S==null?void 0:S.message)||"Không thể thực hiện thao tác kiểm duyệt.")}return}if(f==="delete"){const h=Number(u.applicationCount)>0?` Lưu ý: Tin này hiện có ${u.applicationCount} hồ sơ ứng tuyển.`:"",E=await te({title:"Xóa tin tuyển dụng",description:`Chuyển tin "${u.title}" vào Thùng rác (lưu giữ 30 ngày).${h} Lý do xóa sẽ được gửi tới Nhà tuyển dụng và ghi Audit Log.`,label:"Lý do xóa tin",confirmLabel:"Xác nhận xóa",variant:"danger"});if(!E)return;try{await j.delete(`/admin/jobs/${u.id}`,{params:{reason:E}}),H.success("Đã chuyển tin tuyển dụng vào Thùng rác (30 ngày)."),v()}catch(S){H.error((S==null?void 0:S.message)||"Không thể xóa tin tuyển dụng.")}}}});return v(),()=>{r==null||r.removeEventListener("input",T),x(),o()}}const De=[{value:"INDUSTRY",label:"Ngành nghề",cls:"badge-blue"},{value:"LOCATION",label:"Địa điểm",cls:"badge-green"},{value:"WORK_TYPE",label:"Hình thức làm việc",cls:"badge-amber"},{value:"LEVEL",label:"Cấp bậc",cls:"badge-slate"}];function cs(t){const a=De.find(n=>n.value===t)||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function Xe({category:t=null,onSaved:a}={}){var c,k,w;const n=!!t,o=new ut({title:n?"Chỉnh sửa Danh mục":"Thêm Danh mục mới",size:"sm",content:`
      <div id="cat-form-alert" class="hidden"></div>
      <form id="admin-cat-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="cat-type">Nhóm danh mục <span class="required">*</span></label>
          <select id="cat-type" name="type" class="form-select" required>
            ${De.map(T=>`<option value="${e(T.value)}"${((t==null?void 0:t.type)||"INDUSTRY")===T.value?" selected":""}>${e(T.label)} (${e(T.value)})</option>`).join("")}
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
            value="${e((t==null?void 0:t.name)||"")}"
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
            value="${e((t==null?void 0:t.slug)||"")}"
            placeholder="VD: industry-tri-tue-nhan-tao"
          />
          <div class="form-error hidden" data-error-for="slug"></div>
        </div>

        <div class="form-group">
          <label class="inline-flex items-center gap-2 text-sm" style="cursor: pointer;">
            <input type="checkbox" id="cat-active" name="active" ${t?t.active?"checked":"":"checked"} />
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
    `}).open(),s=(c=o.dialogEl)==null?void 0:c.querySelector("#admin-cat-form"),r=(k=o.dialogEl)==null?void 0:k.querySelector("#cat-form-alert"),p=(w=o.dialogEl)==null?void 0:w.querySelector("[data-cat-submit]");s==null||s.addEventListener("submit",async T=>{var f,d,u,h,E,S;T.preventDefault(),mt(s),r&&(r.className="hidden",r.textContent="");const v=((f=s.querySelector("#cat-type"))==null?void 0:f.value)||"",x=((u=(d=s.querySelector("#cat-name"))==null?void 0:d.value)==null?void 0:u.trim())||"",b=((E=(h=s.querySelector("#cat-slug"))==null?void 0:h.value)==null?void 0:E.trim())||"",m=!!((S=s.querySelector("#cat-active"))!=null&&S.checked);if(!x){st(s,{name:"Tên danh mục không được để trống."});return}const l={type:v,name:x,slug:b||null,active:m};et(p,!0,"Đang lưu...");try{n?(await j.put(`/admin/categories/${t.id}`,l),H.success("Đã cập nhật danh mục.")):(await j.post("/admin/categories",l),H.success("Đã thêm danh mục mới.")),o.close(),typeof a=="function"&&a()}catch(y){y instanceof vt&&y.fieldErrors&&Object.keys(y.fieldErrors).length>0?st(s,y.fieldErrors):r&&(r.className="form-alert form-alert-error mb-3",r.textContent=(y==null?void 0:y.message)||"Không thể lưu danh mục.")}finally{et(p,!1)}})}function ds({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=Tt(t,{workspaceType:I.ADMIN,pageTitle:"Quản lý Danh mục động",activePath:"/admin/categories",onNavigate:b=>a(b),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
              ${De.map(b=>`<option value="${e(b.value)}">${e(b.label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="admin-cat-table">
        ${Y(5)}
      </div>
    `}),s=G("#admin-cat-search",n),r=G("#admin-cat-type",n),p=G("#admin-cat-table",n);let c=[];const k=()=>{p&&Dt(p,{columns:[{key:"type",label:"Nhóm",render:b=>cs(b.type)},{key:"name",label:"Tên danh mục",render:b=>`<strong style="color: var(--tx);">${e(b.name)}</strong>`},{key:"slug",label:"Slug",render:b=>`<code class="text-xs">${e(b.slug)}</code>`},{key:"active",label:"Trạng thái",render:b=>b.active?'<span class="badge badge-green">Đang bật</span>':'<span class="badge badge-slate">Đang tắt</span>'},{key:"actions",label:"Thao tác",align:"right",render:b=>`
            <div class="flex items-center justify-end gap-2">
              <button type="button" class="btn btn-soft btn-sm" data-cat-action="edit" data-id="${e(b.id)}">
                ${g("edit","icon-sm")}
                <span>Sửa</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-cat-action="delete" data-id="${e(b.id)}" title="Xóa danh mục">
                ${g("trash","icon-sm")}
              </button>
            </div>
          `}],rows:c,emptyTitle:"Chưa có danh mục nào",emptyDescription:'Nhấn "Thêm danh mục" để bổ sung giá trị cho bộ lọc tìm kiếm.'})},w=async()=>{var b;p&&(p.innerHTML=Y(5));try{const m=new URLSearchParams,l=((b=s==null?void 0:s.value)==null?void 0:b.trim())||"",f=(r==null?void 0:r.value)||"";l&&m.set("keyword",l),f&&m.set("type",f);const d=m.toString()?`?${m.toString()}`:"",u=await j.get(`/admin/categories${d}`);c=Array.isArray(u==null?void 0:u.data)?u.data:[],k()}catch(m){p&&(p.innerHTML=lt({title:"Không thể tải danh sách danh mục",message:(m==null?void 0:m.message)||"Vui lòng thử lại sau.",retryAttr:'data-cat-action="retry"'}))}};let T=null;const v=()=>{clearTimeout(T),T=setTimeout(w,250)};s==null||s.addEventListener("input",v),r==null||r.addEventListener("change",w);const x=tt(n,"click","[data-cat-action]",async(b,m)=>{const l=m.getAttribute("data-cat-action");if(l==="retry"){w();return}if(l==="create"){Xe({onSaved:w});return}const f=m.getAttribute("data-id"),d=c.find(u=>String(u.id)===String(f));if(d){if(l==="edit"){Xe({category:d,onSaved:w});return}if(l==="delete"){if(!await ft({title:`Xóa danh mục "${d.name}"`,message:"Bạn có chắc muốn xóa danh mục này khỏi hệ thống?"}))return;try{await j.delete(`/admin/categories/${d.id}`),H.success("Đã xóa danh mục."),w()}catch(h){H.error((h==null?void 0:h.message)||"Không thể xóa danh mục.")}}}});return w(),()=>{clearTimeout(T),s==null||s.removeEventListener("input",v),r==null||r.removeEventListener("change",w),x(),o()}}const re=["#1d4ed8","#059669","#d97706","#dc2626","#64748b","#334155"];function Ye(t=[],a=[],{ariaLabel:n="Biểu đồ theo tháng"}={}){const o=Array.isArray(t)?t:[],s=Array.isArray(a)?a.filter(S=>S&&Array.isArray(S.values)):[];if(o.length===0||s.length===0)return`<p class="text-sm text-muted">${e(i("common.noData"))}</p>`;const r=760,p=270,c=42,k=16,w=20,T=36,v=r-c-k,x=p-w-T,b=s.flatMap(S=>S.values.map(y=>Number(y)||0)),m=Math.max(4,...b),l=Math.ceil(m/4)*4,f=v/o.length,d=Math.max(5,Math.min(15,f*.72/s.length)),u=[0,.25,.5,.75,1].map(S=>{const y=w+x*(1-S),$=Math.round(l*S);return`
        <line x1="${c}" y1="${y.toFixed(1)}" x2="${r-k}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
        <text x="${c-8}" y="${(y+4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${$}</text>
      `}).join(""),h=o.map((S,y)=>{const $=c+f*y+(f-d*s.length)/2,L=String(S||"").replace(/^(\d{2})\/\d{2}(\d{2})$/,"$1/$2")||String(S||""),J=c+f*y+f/2;return`
        <g>
          ${s.map((V,K)=>{const R=Number(V.values[y])||0,A=R/l*x,N=w+x-A,O=$+K*d;return`
            <rect
              x="${O.toFixed(1)}"
              y="${N.toFixed(1)}"
              width="${Math.max(2,d-1.5).toFixed(1)}"
              height="${Math.max(0,A).toFixed(1)}"
              rx="2.5"
              fill="${e(V.color)}"
            >
              <title>${e(V.label)} (${e(S)}): ${R}</title>
            </rect>
            ${R>0?`<text x="${(O+Math.max(2,d-1.5)/2).toFixed(1)}" y="${(N-4).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#334155">${R}</text>`:""}
          `}).join("")}
          <text x="${J.toFixed(1)}" y="${p-12}" text-anchor="middle" font-size="10.5" fill="#64748b">${e(L)}</text>
        </g>
      `}).join("");return`
    <div class="chart-wrap">
      <div class="sv-lg">${s.map(S=>{const y=S.values.reduce(($,L)=>$+(Number(L)||0),0);return`
        <span class="sv-lg-item">
          <i class="sv-dot" style="background:${e(S.color)}"></i>
          <span>${e(S.label)}:</span>
          <b>${e(y)}</b>
        </span>
      `}).join("")}</div>
      <svg class="chart-svg" viewBox="0 0 ${r} ${p}" role="img" aria-label="${e(n)}">
        ${u}
        ${h}
      </svg>
    </div>
  `}function Qe(t=[],{centerLabel:a="Tổng"}={}){const n=Array.isArray(t)?t:[],o=n.reduce((T,v)=>T+(Number(v.count)||0),0),s=58,r=20,p=2*Math.PI*s;let c=0;const k=o===0?`<circle cx="80" cy="80" r="${s}" fill="none" stroke="#e2e8f0" stroke-width="${r}" />`:n.map((T,v)=>{const x=Number(T.count)||0;if(x<=0)return"";const b=x/o,m=b*p,l=-c*p;c+=b;const f=re[v%re.length];return`
              <circle
                cx="80"
                cy="80"
                r="${s}"
                fill="none"
                stroke="${f}"
                stroke-width="${r}"
                stroke-dasharray="${m.toFixed(2)} ${p.toFixed(2)}"
                stroke-dashoffset="${l.toFixed(2)}"
                transform="rotate(-90 80 80)"
              >
                <title>${e(T.label)}: ${x} (${Math.round(b*100)}%)</title>
              </circle>
            `}).join(""),w=n.map((T,v)=>{const x=Number(T.count)||0,b=o>0?Math.round(x/o*100):0;return`
        <div class="donut-legend-row">
          <span class="donut-legend-left">
            <span class="chart-dot" style="background: ${re[v%re.length]}"></span>
            <span>${e(T.label)}</span>
          </span>
          <span class="donut-legend-val"><strong>${e(x)}</strong> <span class="text-muted">(${b}%)</span></span>
        </div>
      `}).join("");return`
    <div class="donut-layout">
      <svg class="donut-svg" viewBox="0 0 160 160" role="img" aria-label="${e(a)}">
        ${k}
        <text x="80" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">${o}</text>
        <text x="80" y="96" text-anchor="middle" font-size="11" fill="#64748b">${e(a)}</text>
      </svg>
      <div class="donut-legend">
        ${w}
      </div>
    </div>
  `}const be=["users","jobs","applications","conversion"];function Ze(t){const a={users:{key:"users",label:i("adminStats.kpiUsers"),catLabel:i("adminStats.catUsers"),iconName:"users",iconCls:"sv-ic-u"},jobs:{key:"jobs",label:i("adminStats.kpiJobs"),catLabel:i("adminStats.catJobs"),iconName:"briefcase",iconCls:"sv-ic-j"},applications:{key:"applications",label:i("adminStats.kpiApps"),catLabel:i("adminStats.catApplications"),iconName:"send",iconCls:"sv-ic-a"},conversion:{key:"conversion",label:i("adminStats.kpiRates"),catLabel:i("adminStats.catConversion"),iconName:"barChart",iconCls:"sv-ic-i"}};return a[t]||a.users}function ps({appRoot:t,query:a,navigate:n}){const o=(a==null?void 0:a.get("tab"))||"";let s=be.includes(o)?o:"",r=s||"all",p=null;const{mainEl:c,cleanup:k}=Tt(t,{workspaceType:I.ADMIN,pageTitle:i("adminStats.pageTitle"),activePath:"/admin/stats",onNavigate:C=>n(C),onOpenChangePassword:()=>it(),onLogout:()=>ct(n),content:`
      <div id="stats-page-header"></div>

      <div class="card mb-5 no-print">
        <div class="card-body">
          <form id="stats-filter-form" class="stats-filter-grid" novalidate>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-period">${e(i("adminStats.periodLabel"))}</label>
              <select id="stats-period" name="period" class="form-select">
                <option value="THIS_MONTH">${e(i("adminStats.periodThisMonth"))}</option>
                <option value="THIS_QUARTER">${e(i("adminStats.periodThisQuarter"))}</option>
                <option value="THIS_YEAR">${e(i("adminStats.periodThisYear"))}</option>
                <option value="LAST_YEAR">${e(i("adminStats.periodLastYear"))}</option>
                <option value="7D">${e(i("adminStats.period7D"))}</option>
                <option value="30D">${e(i("adminStats.period30D"))}</option>
                <option value="90D">${e(i("adminStats.period90D"))}</option>
                <option value="12M" selected>${e(i("adminStats.period12M"))}</option>
                <option value="ALL">${e(i("adminStats.periodAll"))}</option>
              </select>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-from">${e(i("adminStats.fromDateLabel"))}</label>
              <input type="date" id="stats-from" name="fromDate" class="form-control" />
              <div class="form-error hidden" data-error-for="fromDate"></div>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-to">${e(i("adminStats.toDateLabel"))}</label>
              <input type="date" id="stats-to" name="toDate" class="form-control" />
              <div class="form-error hidden" data-error-for="toDate"></div>
            </div>
            <div class="form-group ${s?"":"hidden"}" id="stats-category-wrap" style="margin: 0;">
              <label class="form-label" for="stats-category">${e(i("adminStats.dataCategoryLabel"))}</label>
              <select id="stats-category" name="category" class="form-select">
                <option value="all">${e(i("adminStats.catAll"))}</option>
                <option value="users">${e(i("adminStats.catUsers"))}</option>
                <option value="jobs">${e(i("adminStats.catJobs"))}</option>
                <option value="applications">${e(i("adminStats.catApplications"))}</option>
                <option value="conversion">${e(i("adminStats.catConversion"))}</option>
              </select>
            </div>
            <div class="flex items-end gap-2 flex-wrap">
              <button type="submit" class="btn btn-primary btn-sm">
                ${g("filter","icon-sm")}
                <span>${e(i("common.apply"))}</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-stats-action="reset">
                ${e(i("common.reset"))}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div id="admin-stats-body">
        ${Y(6)}
      </div>
    `}),w=G("#stats-page-header",c),T=G("#stats-filter-form",c),v=G("#stats-period",c),x=G("#stats-from",c),b=G("#stats-to",c),m=G("#stats-category-wrap",c),l=G("#stats-category",c),f=G("#admin-stats-body",c),d=()=>{if(w)if(s){const C=Ze(s);w.innerHTML=`
        <section class="page-header">
          <div>
            <h1>${e(i("adminStats.detailHeading"))}</h1>
            <p class="page-header-subtitle">
              ${e(i("adminStats.detailSub",{metric:C.label}))}
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap no-print">
            <button type="button" class="sv-back" data-stats-action="back-overview">
              ${g("arrowLeft","icon-sm")}
              <span>${e(i("adminStats.backToOverview"))}</span>
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
              ${g("printer","icon-sm")}
              <span>${e(i("adminStats.printPdf"))}</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
              ${g("download","icon-sm")}
              <span>${e(i("adminStats.exportCsv"))}</span>
            </button>
          </div>
        </section>

        <div class="sv-tab-pills no-print">
          ${be.map(P=>{const B=Ze(P);return`
              <button
                type="button"
                class="sv-tab-pill ${P===s?"is-active":""}"
                data-stats-tab="${e(P)}"
              >
                ${g(B.iconName,"icon-sm")}
                <span>${e(B.label)}</span>
              </button>
            `}).join("")}
        </div>
      `}else w.innerHTML=`
        <section class="page-header">
          <div>
            <h1>${e(i("adminStats.heading"))}</h1>
            <p class="page-header-subtitle">
              ${e(i("adminStats.subtitle"))}
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap no-print">
            <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
              ${g("printer","icon-sm")}
              <span>${e(i("adminStats.printPdf"))}</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
              ${g("download","icon-sm")}
              <span>${e(i("adminStats.exportCsv"))}</span>
            </button>
          </div>
        </section>
      `},u=()=>{m&&m.classList.toggle("hidden",!s),l&&(l.value=s?r:"all")},h=()=>{var D,q;const C=new URLSearchParams,P=((D=x==null?void 0:x.value)==null?void 0:D.trim())||"",B=((q=b==null?void 0:b.value)==null?void 0:q.trim())||"";return P||B?(P&&C.set("fromDate",P),B&&C.set("toDate",B)):v!=null&&v.value&&C.set("period",v.value),C},E=C=>{const P=Array.isArray(C.detailedMonthlySeries)?C.detailedMonthlySeries:[],B=P.length>0?P.map(M=>M.month):(C.monthlySeries||[]).map(M=>M.month),D=P.length>0?[{label:i("adminStats.seriesJobsPosted"),color:"#059669",values:P.map(M=>M.totalJobs)},{label:i("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:P.map(M=>M.totalApplications)},{label:i("adminStats.seriesAppsInterview"),color:"#7c3aed",values:P.map(M=>M.interviewApplications)}]:[{label:i("adminStats.seriesJobsPosted"),color:"#059669",values:(C.monthlySeries||[]).map(M=>M.jobs)},{label:i("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:(C.monthlySeries||[]).map(M=>M.applications)}],q=Math.min(100,Math.max(0,Number(C.activeJobRatePercent)||0)),_=Math.min(100,Math.max(0,Number(C.interviewRatePercent)||0)),z=Number(C.avgApplicationsPerJob)||0,X=Math.min(100,Math.round(z*20)),ot=[{tab:"users",label:i("adminStats.kpiUsers"),value:C.totalUsers,sub:i("adminStats.kpiUsersSub",{seekers:C.totalSeekers,employers:C.totalEmployers,verified:C.verifiedEmployers}),iconName:"users",iconCls:"sv-ic-u"},{tab:"jobs",label:i("adminStats.kpiJobs"),value:C.totalJobs,sub:i("adminStats.kpiJobsSub",{approved:C.approvedJobs,pending:C.pendingJobs}),iconName:"briefcase",iconCls:"sv-ic-j"},{tab:"applications",label:i("adminStats.kpiApps"),value:C.totalApplications,sub:i("adminStats.kpiAppsSub",{accepted:C.acceptedApplications,interview:C.interviewApplications}),iconName:"send",iconCls:"sv-ic-a"},{tab:"conversion",label:i("adminStats.kpiRates"),value:`${C.acceptRatePercent}% / ${C.interviewRatePercent}%`,sub:i("adminStats.kpiRatesSub",{from:C.fromDate,to:C.toDate}),iconName:"barChart",iconCls:"sv-ic-i"}];return`
      <section class="sv-ov-sec">
        <div class="sv-sec-head">
          <div>
            <h2 class="sv-sec-title">${e(i("adminStats.overviewTitle"))}</h2>
            <p class="sv-sec-sub">${e(i("adminStats.overviewSub",{from:C.fromDate,to:C.toDate}))}</p>
          </div>
        </div>

        <div class="sv-kpi-strip">
          <div class="sv-kpi">
            <span class="sv-kpi-l">${e(i("adminStats.activeJobRateLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${e(q)}%</b>
              <span class="text-xs text-muted">${e(i("adminStats.activeJobRateSub",{active:C.activeOpenJobs??C.approvedJobs,total:C.totalJobs}))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${q}%;background:#059669"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${e(i("adminStats.interviewRateLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${e(_)}%</b>
              <span class="text-xs text-muted">${e(i("adminStats.interviewRateSub",{interview:C.interviewApplications,total:C.totalApplications}))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${_}%;background:#7c3aed"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${e(i("adminStats.avgAppsLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${e(z)}</b>
              <span class="text-xs text-muted">${e(i("adminStats.avgAppsSub"))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${X}%;background:#1d4ed8"></i></div>
          </div>
        </div>

        <div class="sv-res">
          <div class="sv-panel">
            <h3 class="sv-panel-title">${e(i("adminStats.monthlyActivityTitle"))}</h3>
            ${Ye(B,D,{ariaLabel:i("adminStats.monthlyActivityTitle")})}
          </div>

          <div class="sv-panel">
            <h3 class="sv-panel-title">${e(i("adminStats.appBreakdownTitle"))}</h3>
            ${Qe(C.applicationStatusBreakdown,{centerLabel:i("adminStats.appBreakdownCenter")})}
          </div>
        </div>
      </section>

      <section class="sv-detail-sec">
        <div class="sv-sec-head">
          <div>
            <h2 class="sv-sec-title">${e(i("adminStats.detailSectionTitle"))}</h2>
            <p class="sv-sec-sub">${e(i("adminStats.detailSectionSub"))}</p>
          </div>
        </div>

        <div class="sv-grid-4">
          ${ot.map(M=>`
            <div
              class="sv-card"
              role="button"
              tabindex="0"
              data-open-stat-tab="${e(M.tab)}"
            >
              <div class="sv-card-top">
                <span class="sv-ic ${e(M.iconCls)}">${g(M.iconName,"icon-sm")}</span>
                <span class="sv-more">${e(i("adminStats.viewDetailHint"))}</span>
              </div>
              <div class="sv-l">${e(M.label)}</div>
              <div class="sv-n">${e(M.value)}</div>
              <div class="sv-sub">${e(M.sub)}</div>
            </div>
          `).join("")}
        </div>
      </section>
    `},S=C=>{const P=Array.isArray(C.detailedMonthlySeries)?C.detailedMonthlySeries:[],B=P.length>0?P.map(M=>M.month):(C.monthlySeries||[]).map(M=>M.month),D=r==="all"?s:r;let q="",_=[],z="",X=[],ot="";return D==="jobs"?(q=i("adminStats.tabJobsBarTitle"),_=[{label:i("adminStats.seriesJobsPosted"),color:"#1d4ed8",values:P.map(M=>M.totalJobs)},{label:i("adminStats.seriesJobsApproved"),color:"#059669",values:P.map(M=>M.approvedJobs)}],z=i("adminStats.tabJobsPieTitle"),X=C.jobStatusBreakdown||[],ot=i("adminStats.jobBreakdownCenter")):D==="applications"?(q=i("adminStats.tabAppsBarTitle"),_=[{label:i("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:P.map(M=>M.totalApplications)},{label:i("adminStats.seriesAppsAccepted"),color:"#059669",values:P.map(M=>M.acceptedApplications)},{label:i("adminStats.seriesAppsInterview"),color:"#7c3aed",values:P.map(M=>M.interviewApplications)}],z=i("adminStats.tabAppsPieTitle"),X=C.applicationStatusBreakdown||[],ot=i("adminStats.appBreakdownCenter")):D==="conversion"?(q=i("adminStats.tabConvBarTitle"),_=[{label:i("adminStats.seriesAppsSubmitted"),color:"#64748b",values:P.map(M=>M.totalApplications)},{label:i("adminStats.seriesAppsAccepted"),color:"#059669",values:P.map(M=>M.acceptedApplications)},{label:i("adminStats.seriesAppsInterview"),color:"#7c3aed",values:P.map(M=>M.interviewApplications)}],z=i("adminStats.tabConvPieTitle"),X=C.applicationStatusBreakdown||[],ot=`${C.acceptRatePercent}%`):(q=i("adminStats.tabUsersBarTitle"),_=[{label:i("adminStats.seriesSeekers"),color:"#1d4ed8",values:P.map(M=>M.seekers)},{label:i("adminStats.seriesEmployers"),color:"#0f766e",values:P.map(M=>M.employers)}],z=i("adminStats.tabUsersPieTitle"),X=C.userRoleBreakdown||[],ot=i("adminStats.tabUsersPieCenter")),`
      <div class="sv-res">
        <div class="sv-panel">
          <h3 class="sv-panel-title">${e(q)} (${e(C.fromDate)} → ${e(C.toDate)})</h3>
          ${Ye(B,_,{ariaLabel:q})}
        </div>

        <div class="sv-panel">
          <h3 class="sv-panel-title">${e(z)}</h3>
          ${Qe(X,{centerLabel:ot})}
        </div>
      </div>
    `},y=C=>{!f||!C||(p=C,f.innerHTML=s?S(C):E(C))},$=C=>{s=be.includes(C)?C:"",r=s||"all",d(),u();const P=s?`/admin/stats?tab=${encodeURIComponent(s)}`:"/admin/stats";window.location.hash!==`#${P}`&&n(P),p?y(p):L()},L=async()=>{var B,D;mt(T);const C=((B=x==null?void 0:x.value)==null?void 0:B.trim())||"",P=((D=b==null?void 0:b.value)==null?void 0:D.trim())||"";if(C&&P&&C>P){st(T,{fromDate:i("adminStats.invalidFromDate"),toDate:i("adminStats.invalidToDate")});return}f&&(f.innerHTML=Y(6));try{const q=h().toString(),_=await j.get(`/admin/stats${q?`?${q}`:""}`);y(_==null?void 0:_.data)}catch(q){q instanceof vt&&q.errors&&Object.keys(q.errors).length>0&&st(T,q.errors),f&&(f.innerHTML=lt({title:i("adminStats.loadErrorTitle"),message:(q==null?void 0:q.message)||i("common.loadErrorMsg"),retryAttr:'data-stats-action="retry"'}))}},J=async C=>{et(C,!0,i("common.exporting"));try{const P=h().toString(),B=nt().accessToken,D={"Accept-Language":xt()};B&&(D.Authorization=`Bearer ${B}`);const q=await fetch(`/api/v1/admin/stats/export${P?`?${P}`:""}`,{method:"GET",credentials:"include",headers:D});if(!q.ok)throw new Error(i("adminStats.exportError"));const _=await q.blob(),z=URL.createObjectURL(_),X=document.createElement("a");X.href=z,X.download=`jobweb-stats-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(X),X.click(),X.remove(),URL.revokeObjectURL(z),H.success(i("adminStats.exportSuccess"))}catch(P){H.error((P==null?void 0:P.message)||i("adminStats.exportError"))}finally{et(C,!1)}},F=C=>{C.preventDefault(),l&&(r=l.value||"all"),L()},V=()=>{x&&(x.value=""),b&&(b.value=""),L()},K=()=>{r=(l==null?void 0:l.value)||"all",p&&s&&y(p)},R=C=>{if(C.key!=="Enter"&&C.key!==" ")return;const P=C.target instanceof Element?C.target.closest("[data-open-stat-tab]"):null;P&&(C.preventDefault(),$(P.getAttribute("data-open-stat-tab")||""))};d(),u(),T==null||T.addEventListener("submit",F),v==null||v.addEventListener("change",V),l==null||l.addEventListener("change",K),c.addEventListener("keydown",R);const A=tt(c,"click","[data-stats-action]",(C,P)=>{const B=P.getAttribute("data-stats-action");B==="retry"?L():B==="reset"?(v&&(v.value="12M"),x&&(x.value=""),b&&(b.value=""),r=s||"all",l&&(l.value=r),L()):B==="print"?window.print():B==="export-csv"?J(P instanceof HTMLButtonElement?P:null):B==="back-overview"&&$("")}),N=tt(c,"click","[data-open-stat-tab]",(C,P)=>{$(P.getAttribute("data-open-stat-tab")||"")}),O=tt(c,"click","[data-stats-tab]",(C,P)=>{$(P.getAttribute("data-stats-tab")||"")});return L(),()=>{T==null||T.removeEventListener("submit",F),v==null||v.removeEventListener("change",V),l==null||l.removeEventListener("change",K),c.removeEventListener("keydown",R),A(),N(),O(),k()}}function us({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=Tt(t,{workspaceType:I.ADMIN,pageTitle:"Nhật ký Audit Log",activePath:"/admin/logs",onNavigate:b=>a(b),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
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
        ${Y(6)}
      </div>
    `}),s=G("#admin-logs-search",n),r=G("#admin-logs-target",n),p=G("#admin-logs-table",n);let c=0;const k=15,w=async(b=0)=>{var m;c=Math.max(0,b),p&&(p.innerHTML=Y(6));try{const l=new URLSearchParams({page:String(c),size:String(k)}),f=((m=s==null?void 0:s.value)==null?void 0:m.trim())||"",d=(r==null?void 0:r.value)||"";f&&l.set("keyword",f),d&&l.set("targetType",d);const u=await j.get(`/admin/logs?${l.toString()}`),h=Array.isArray(u==null?void 0:u.data)?u.data:[],E=(u==null?void 0:u.meta)||null;if(!p)return;Dt(p,{columns:[{key:"createdAt",label:"Thời gian",render:S=>`<span class="text-xs text-muted">${e(St(S.createdAt))}</span>`},{key:"actor",label:"Người thực hiện",render:S=>`
              <div>
                <div class="font-semibold text-sm">@${e(S.actorUsername||"system")}</div>
                <div class="text-xs text-muted">${e(S.ipAddress||"—")}</div>
              </div>
            `},{key:"action",label:"Hành động",render:S=>`<span class="badge badge-blue">${e(S.action)}</span>`},{key:"target",label:"Đối tượng",render:S=>`
              <span class="badge badge-slate">${e(S.targetType)}${S.targetId?` #${e(S.targetId)}`:""}</span>
            `},{key:"reason",label:"Lý do / Chi tiết",render:S=>`<span class="text-sm">${e(S.reason||"—")}</span>`}],rows:h,pagination:E?{page:E.page,size:E.size,totalElements:E.totalElements,totalPages:E.totalPages,onPageChange:S=>w(S)}:null,emptyTitle:"Chưa có nhật ký Audit Log nào",emptyDescription:"Mọi thao tác quản trị (khóa tài khoản, kiểm duyệt tin, xác minh NTD, quản lý danh mục, thùng rác) sẽ tự động ghi nhận tại đây."})}catch(l){p&&(p.innerHTML=lt({title:"Không thể tải nhật ký Audit Log",message:(l==null?void 0:l.message)||"Vui lòng thử lại sau.",retryAttr:'data-logs-action="refresh"'}))}};let T=null;const v=()=>{clearTimeout(T),T=setTimeout(()=>w(0),250)};s==null||s.addEventListener("input",v),r==null||r.addEventListener("change",()=>w(0));const x=tt(n,"click",'[data-logs-action="refresh"]',()=>{w(c)});return w(0),()=>{clearTimeout(T),s==null||s.removeEventListener("input",v),x(),o()}}const ms={CV:{label:"Hồ sơ CV",cls:"badge-blue"},JOB:{label:"Tin tuyển dụng",cls:"badge-amber"},USER:{label:"Tài khoản",cls:"badge-slate"}};function hs(t){const a=ms[t]||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function gs({appRoot:t,navigate:a}){const{role:n}=nt(),o=n===I.SEEKER,s=n===I.ADMIN,r=`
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
      ${Y(5)}
    </div>
  `,p=d=>Bt(d,a),c=o?Ut(t,{activePath:"/trash",onNavigate:d=>a(d),onOpenLogin:()=>kt({onSuccess:p}),onOpenRegister:()=>qt({onSuccess:p}),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:r}):Tt(t,{workspaceType:s?I.ADMIN:I.EMPLOYER,pageTitle:"Thùng rác (30 ngày)",activePath:"/trash",onNavigate:d=>a(d),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:r}),{mainEl:k,cleanup:w}=c,T=G("#trash-table-wrap",k),v=G("#trash-type-pills",k);let x=[],b="";const m=()=>{T&&Dt(T,{columns:[{key:"type",label:"Loại",render:d=>hs(d.type)},{key:"title",label:"Đối tượng đã xóa",render:d=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${e(d.title)}</div>
              <div class="text-xs text-muted">${e(d.subtitle||"")} ${s&&d.ownerLabel?`· ${e(d.ownerLabel)}`:""}</div>
            </div>
          `},{key:"deletedAt",label:"Thời điểm xóa",render:d=>`<span class="text-xs text-muted">${e(St(d.deletedAt))}</span>`},{key:"daysRemaining",label:"Thời hạn lưu giữ",render:d=>`<span class="badge ${d.daysRemaining<=5?"badge-red":"badge-slate"}">Còn ${e(d.daysRemaining)} ngày</span>`},{key:"actions",label:"Thao tác",align:"right",render:d=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-trash-action="restore"
                data-type="${e(d.type)}"
                data-id="${e(d.id)}"
              >
                ${g("rotateCcw","icon-sm")}
                <span>Khôi phục</span>
              </button>
              <button
                type="button"
                class="btn btn-danger btn-sm"
                data-trash-action="purge"
                data-type="${e(d.type)}"
                data-id="${e(d.id)}"
              >
                ${g("trash","icon-sm")}
                <span>Xóa vĩnh viễn</span>
              </button>
            </div>
          `}],rows:x,emptyTitle:"Thùng rác đang trống",emptyDescription:"Không có bản ghi nào đã xóa mềm trong phạm vi quyền của bạn."})},l=async()=>{T&&(T.innerHTML=Y(5));try{const d=b?`?type=${encodeURIComponent(b)}`:"",u=await j.get(`/trash${d}`);x=Array.isArray(u==null?void 0:u.data)?u.data:[],m()}catch(d){T&&(T.innerHTML=lt({title:"Không thể tải dữ liệu Thùng rác",message:(d==null?void 0:d.message)||"Vui lòng thử lại sau.",retryAttr:'data-trash-action="refresh"'}))}},f=tt(k,"click","[data-trash-type], [data-trash-action]",async(d,u)=>{const h=u.getAttribute("data-trash-type");if(h!==null){b=h,v==null||v.querySelectorAll("[data-trash-type]").forEach(L=>{L.classList.toggle("is-active",L.getAttribute("data-trash-type")===b)}),l();return}const E=u.getAttribute("data-trash-action");if(E==="refresh"){l();return}const S=u.getAttribute("data-type"),y=u.getAttribute("data-id");if(!S||!y)return;const $=x.find(L=>L.type===S&&String(L.id)===String(y));if(E==="restore"){if(!await ft({title:`Khôi phục ${($==null?void 0:$.title)||""}`,message:"Hệ thống sẽ kiểm tra ràng buộc khóa ngoại & tính duy nhất trước khi khôi phục bản ghi này."}))return;try{await j.post(`/trash/${S}/${y}/restore`),H.success("Đã khôi phục dữ liệu thành công."),l()}catch(J){H.error((J==null?void 0:J.message)||"Không thể khôi phục dữ liệu.")}return}if(E==="purge"){if(!await ft({title:`Xóa vĩnh viễn "${($==null?void 0:$.title)||""}"`,message:"Hành động này không thể hoàn tác và sẽ xóa cả tệp đính kèm vật lý (nếu có). Bạn chắc chắn muốn tiếp tục?"}))return;try{await j.delete(`/trash/${S}/${y}`),H.success("Đã xóa vĩnh viễn bản ghi."),l()}catch(J){H.error((J==null?void 0:J.message)||"Không thể xóa vĩnh viễn bản ghi.")}}});return l(),()=>{f(),w()}}const ta=12;function ea(){return{keyword:"",location:"",industryId:"",industry:"",workType:"",experienceReq:"",salaryRange:"",salaryText:"",sort:"newest",page:0}}function ve(t){let a=0;return t.keyword.trim()&&(a+=1),t.location.trim()&&(a+=1),(t.industryId||t.industry.trim())&&(a+=1),t.workType.trim()&&(a+=1),t.experienceReq.trim()&&(a+=1),(t.salaryRange||t.salaryText.trim())&&(a+=1),a}function bs(t,{isSaved:a=!1,isSaving:n=!1,showSaveBtn:o=!0}={}){return`
    <article class="job-card" data-job-card-id="${e(t.id)}">
      <div class="job-card-top">
        ${Ot({logoUrl:t.companyLogoUrl,companyName:t.companyName})}
        <div class="job-card-head">
          <button
            type="button"
            class="job-card-title-btn"
            data-home-action="open-job"
            data-job-id="${e(t.id)}"
          >
            ${e(t.title)}
          </button>
          <button
            type="button"
            class="job-card-company-btn"
            data-home-action="open-company"
            data-company-id="${e(t.companyId)}"
          >
            <span class="truncate">${e(t.companyName||i("home.companyFallback"))}</span>
            ${t.companyVerified?`<span class="verified-inline-icon" title="${e(i("home.verifiedCompanyTitle"))}">${g("checkCircle","icon-sm")}</span>`:""}
          </button>
        </div>
        <span class="job-salary-tag">
          ${e(Lt(t.salaryMin,t.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${g("mapPin","icon-sm")}
          <span>${e(Ct(t.location))}</span>
        </span>
        <span class="job-meta-pill">
          ${g("briefcase","icon-sm")}
          <span>${e(Ct(t.workType))}</span>
        </span>
        <span class="job-meta-pill">
          ${g("award","icon-sm")}
          <span>${e(Ct(t.level))}</span>
        </span>
        ${t.experienceReq?`<span class="job-meta-pill">
                ${g("clock","icon-sm")}
                <span>${e(Ct(t.experienceReq))}</span>
              </span>`:""}
        ${t.industryName?`<span class="job-meta-pill">${e(Ct(t.industryName))}</span>`:""}
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          ${t.expired?`<span class="badge badge-red">${g("clock","icon-sm")}<span>${e(i("home.expiredBadge"))}</span></span>`:`<span class="job-card-meta-item">
                  ${g("calendar","icon-sm")}
                  <span>${e(i("home.deadlinePrefix"))} ${e(bt(t.deadline))}</span>
                </span>`}
          <span class="job-card-meta-item" data-job-views="${e(t.id)}">
            ${g("eye","icon-sm")}
            <span>${e(t.viewCount)} ${e(i("home.viewsSuffix"))}</span>
          </span>
        </div>

        <div class="flex items-center gap-2">
          ${o?`<button
                  type="button"
                  class="btn ${a?"btn-saved-active":"btn-secondary"} btn-sm"
                  data-home-action="toggle-save"
                  data-job-id="${e(t.id)}"
                  aria-pressed="${a?"true":"false"}"
                  title="${e(i(a?"home.unsaveTitle":"home.saveTitle"))}"
                  ${n?"disabled":""}
                >
                  ${g("bookmark","icon-sm")}
                  <span>${e(i(a?"home.savedBtn":"home.saveBtn"))}</span>
                </button>`:""}
          <button
            type="button"
            class="btn btn-soft btn-sm"
            data-home-action="open-job"
            data-job-id="${e(t.id)}"
          >
            ${e(i("home.viewDetail"))}
          </button>
        </div>
      </div>
    </article>
  `}function vs({appRoot:t,query:a,navigate:n}){let o=!1,s=ea();if(a){const M=a.get("keyword"),U=a.get("location"),Q=a.get("industry"),Z=a.get("workType"),W=a.get("experienceReq"),dt=a.get("salaryText"),yt=a.get("sort");M&&(s.keyword=M),U&&(s.location=U),Q&&(s.industry=Q),Z&&(s.workType=Z),W&&(s.experienceReq=W),dt&&(s.salaryText=dt),yt&&["newest","salary_desc","salary_asc","deadline"].includes(yt)&&(s.sort=yt)}let r=null,p=[],c=null,k=0;const w=new Set,T=new Set,v=M=>Bt(M,n),x=()=>{const{role:M}=nt();return M===I.SEEKER||M===I.GUEST},{mainEl:b,cleanup:m}=Ut(t,{activePath:"/",onNavigate:M=>n(M),onOpenLogin:()=>kt({onSuccess:v}),onOpenRegister:()=>qt({onSuccess:v}),onOpenChangePassword:()=>it(),onLogout:()=>ct(n),content:`
      <section class="portal-hero" aria-label="${e(i("home.heroEyebrow"))}">
        <div class="portal-hero-head">
          <div>
            <span class="portal-hero-eyebrow">
              ${g("briefcase","icon-sm")}
              <span>${e(i("home.heroEyebrow"))}</span>
            </span>
            <h1>${e(i("home.heroTitle"))}</h1>
            <p class="portal-hero-sub">
              ${e(i("home.heroSub"))}
            </p>
          </div>
        </div>

        <div class="hero-stats-grid" id="portal-hero-stats">
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${e(i("home.statOpenJobs"))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${e(i("home.statCompanies"))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${e(i("home.statNew7Days"))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${e(i("home.statIndustries"))}</div>
          </div>
        </div>
      </section>

      <section class="search-panel" aria-label="${e(i("home.searchAria"))}">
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
                placeholder="${e(i("home.keywordPlaceholder"))}"
                aria-label="${e(i("home.keywordAria"))}"
              />
            </div>
            <button type="submit" class="btn btn-primary btn-lg">
              ${g("search","icon-sm")}
              <span>${e(i("common.search"))}</span>
            </button>
          </div>

          <div class="filter-grid-5">
            ${_t({id:"filter-location",name:"location",label:i("home.locationLabel"),placeholder:i("home.allLocations")})}
            ${_t({id:"filter-industry",name:"industry",label:i("home.industryLabel"),placeholder:i("home.allIndustries")})}
            ${_t({id:"filter-work-type",name:"workType",label:i("home.workTypeLabel"),placeholder:i("home.allWorkTypes")})}
            ${_t({id:"filter-experience",name:"experienceReq",label:i("home.experienceLabel"),placeholder:i("home.allExperiences")})}
            ${_t({id:"filter-salary",name:"salary",label:i("home.salaryLabel"),placeholder:i("home.allSalaries")})}
          </div>

          <div class="search-toolbar">
            <div class="flex items-center gap-2 flex-wrap" id="search-summary">
              <span class="text-sm text-muted">${e(i("home.loadingJobs"))}</span>
            </div>

            <div class="search-toolbar-right">
              <label for="filter-sort" class="text-xs text-muted font-semibold">${e(i("home.sortLabel"))}</label>
              <select id="filter-sort" name="sort" class="form-select sort-select" aria-label="${e(i("home.sortAria"))}">
                <option value="newest">${e(i("home.sortNewest"))}</option>
                <option value="salary_desc">${e(i("home.sortSalaryDesc"))}</option>
                <option value="salary_asc">${e(i("home.sortSalaryAsc"))}</option>
                <option value="deadline">${e(i("home.sortDeadline"))}</option>
              </select>

              <button
                type="button"
                class="btn btn-secondary btn-sm"
                data-action="reset-filters"
                id="btn-reset-filters"
                disabled
              >
                ${g("rotateCcw","icon-sm")}
                <span>${e(i("home.resetFilters"))}</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      <section id="job-results-section" aria-live="polite">
        <div id="job-results-body">${Y({variant:"cards",count:6})}</div>
        <div id="job-results-pagination"></div>
      </section>
    `}),l=G("#portal-hero-stats",b),f=G("#job-search-form",b),d=G("#search-summary",b),u=G("#btn-reset-filters",b),h=G("#job-results-body",b),E=G("#job-results-pagination",b),S=G("#job-results-section",b),y=()=>{if(!h||p.length===0)return;const M=x();h.innerHTML=`<div class="job-grid">${p.map(U=>bs(U,{isSaved:w.has(U.id),isSaving:T.has(U.id),showSaveBtn:M})).join("")}</div>`},$=async()=>{const{role:M}=nt();if(M===I.SEEKER)try{const{data:U}=await j.get("/seeker/saved-jobs");if(o||!Array.isArray(U))return;w.clear(),U.forEach(Q=>{(Q==null?void 0:Q.jobId)!=null&&w.add(Q.jobId)}),y()}catch{}},L=async M=>{if(T.has(M))return;const{role:U}=nt();if(U===I.GUEST){H.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),kt({onSuccess:v});return}if(U!==I.SEEKER){H.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}const Q=w.has(M);T.add(M),y();try{if(Q){if(await j.delete(`/seeker/saved-jobs/${encodeURIComponent(M)}`),o)return;w.delete(M),H.success("Đã bỏ lưu việc làm.")}else{if(await j.post(`/seeker/saved-jobs/${encodeURIComponent(M)}`),o)return;w.add(M),H.success("Đã lưu việc làm vào danh sách của bạn.")}}catch(Z){o||H.error((Z==null?void 0:Z.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{T.delete(M),o||y()}},J=M=>{ae(M,{onOpenCompany:U=>F(U),onNavigate:U=>n(U),onSavedChange:(U,Q)=>{o||(Q?w.add(U):w.delete(U),y())},onLoaded:U=>{if(o||!U)return;const Q=b==null?void 0:b.querySelector(`[data-job-views="${CSS.escape(String(U.id))}"]`);Q&&(Q.innerHTML=`${g("eye","icon-sm")}<span>${e(U.viewCount)} lượt xem</span>`)}})},F=M=>{Ae(M,{onOpenJob:U=>J(U)})};let V=null;const K=f?Aa(f,{onSelect:(M,U)=>{clearTimeout(V),M==="industry"?(s.industryId=(U==null?void 0:U.value)||"",s.industry=""):M==="salary"?(s.salaryRange=(U==null?void 0:U.value)||"",s.salaryText=""):M in s&&(s[M]=(U==null?void 0:U.value)||""),s.page=0,P()},onInputChange:(M,U)=>{const Q=String(U||"").trim();M==="industry"?(s.industryId="",s.industry=Q):M==="salary"?(s.salaryRange="",s.salaryText=Q):M in s&&(s[M]=Q),s.page=0,clearTimeout(V),V=setTimeout(()=>{o||P()},260)}}):null,R=()=>{if(!f)return;const M=f.elements.namedItem("keyword");M&&"value"in M&&(M.value=s.keyword??"");const U=f.elements.namedItem("sort");U&&"value"in U&&(U.value=s.sort??"newest"),K==null||K.syncValue("location",s.location),K==null||K.syncValue("industry",s.industry),K==null||K.syncValue("workType",s.workType),K==null||K.syncValue("experienceReq",s.experienceReq),K==null||K.syncValue("salary",s.salaryText),u&&(u.disabled=ve(s)===0&&s.sort==="newest")},A=()=>{if(!K||!r)return;const M=U=>(U||[]).map(Q=>{const Z=typeof Q=="string"?Q:String(Q.name??"");return{value:Z,label:Ct(Z),searchText:Z}});K.setOptions("location",M(r.locations)),K.setOptions("industry",(r.industries||[]).map(U=>({value:String(U.id??""),label:Ct(U.name??""),searchText:String(U.name??"")}))),K.setOptions("workType",M(r.workTypes)),K.setOptions("experienceReq",M(r.experiences)),K.setOptions("salary",(r.salaryRanges||[]).map(U=>({value:String(U.code??""),label:Ct(U.label??""),searchText:String(U.label??"")})))},N=()=>{if(!d)return;const M=ve(s),U=(c==null?void 0:c.totalElements)??p.length;d.innerHTML=`
      <span class="text-sm text-secondary">
        ${e(i("home.foundJobs",{total:U}))}
      </span>
      ${M>0?`<span class="badge badge-blue">
              ${g("filter","icon-sm")}
              <span>${e(i("home.activeFilters",{count:M}))}</span>
            </span>`:""}
    `,u&&(u.disabled=M===0&&s.sort==="newest")},O=async()=>{try{const{data:M}=await j.get("/jobs/stats");if(o||!l||!M)return;l.innerHTML=`
        <div class="hero-stat-item">
          <div class="hero-stat-value">${e(M.openJobs)}</div>
          <div class="hero-stat-label">${e(i("home.statOpenJobs"))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${e(M.hiringCompanies)}</div>
          <div class="hero-stat-label">${e(i("home.statCompanies"))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${e(M.newJobsLast7Days)}</div>
          <div class="hero-stat-label">${e(i("home.statNew7Days"))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${e(M.activeIndustries)}</div>
          <div class="hero-stat-label">${e(i("home.statIndustries"))}</div>
        </div>
      `}catch{}},C=async()=>{try{const{data:M}=await j.get("/categories");if(o)return;r=M,A()}catch{}},P=async()=>{if(!h||!E)return;const M=++k;h.innerHTML=Y({variant:"cards",count:6}),E.innerHTML="";try{const{data:U,meta:Q}=await j.get("/jobs",{keyword:s.keyword.trim()||void 0,location:s.location.trim()||void 0,industryId:s.industryId||void 0,industry:s.industry.trim()||void 0,workType:s.workType.trim()||void 0,experienceReq:s.experienceReq.trim()||void 0,salaryRange:s.salaryRange||void 0,salaryText:s.salaryText.trim()||void 0,sort:s.sort||"newest",page:s.page,size:ta});if(o||M!==k)return;if(p=Array.isArray(U)?U:[],c=Q||{page:s.page,size:ta,totalElements:p.length,totalPages:1},N(),p.length===0){const W=ve(s)>0;h.innerHTML=Et({iconName:"search",title:i("home.emptyTitle"),description:i(W?"home.emptyDescFiltered":"home.emptyDescDefault"),ctaLabel:W?i("home.resetFilters"):"",ctaAction:W?"reset-filters":""}),E.innerHTML="";return}y();const Z=Na(c);E.innerHTML=Z?`<div class="portal-pagination-card">${Z}</div>`:""}catch(U){if(o||M!==k)return;p=[],c=null,d&&(d.innerHTML=`<span class="text-sm text-danger">${e(i("home.loadErrorSummary"))}</span>`),h.innerHTML=lt({title:i("home.loadErrorTitle"),message:(U==null?void 0:U.message)||i("common.loadErrorMsg"),retryAction:"retry-jobs"}),E.innerHTML=""}},B=()=>{s=ea(),R(),P()},D=M=>{if(M.preventDefault(),!f)return;const U=f.elements.namedItem("keyword");s.keyword=U&&"value"in U?U.value:"",s.page=0,P()},q=M=>{const U=M.target;if(!(U instanceof HTMLSelectElement))return;const Q=U.name;Q in s&&(s[Q]=U.value,s.page=0,P())};f==null||f.addEventListener("submit",D),f==null||f.addEventListener("change",q);const _=tt(b,"click","[data-action], [data-home-action]",(M,U)=>{const Q=U.getAttribute("data-action");if(Q==="reset-filters"){B();return}if(Q==="retry-jobs"){P();return}const Z=U.getAttribute("data-home-action");if(Z==="toggle-save"){const W=Number(U.getAttribute("data-job-id"));Number.isFinite(W)&&L(W);return}if(Z==="open-job"){const W=Number(U.getAttribute("data-job-id"));Number.isFinite(W)&&J(W);return}if(Z==="open-company"){const W=Number(U.getAttribute("data-company-id"));Number.isFinite(W)&&F(W)}}),z=E?Ma(E,M=>{s.page=M,P(),S==null||S.scrollIntoView({behavior:"smooth",block:"start"})}):()=>{};R(),O(),C(),$(),P();const X=Number(a==null?void 0:a.get("job")),ot=Number(a==null?void 0:a.get("company"));return Number.isInteger(X)&&X>0?J(X):Number.isInteger(ot)&&ot>0&&F(ot),()=>{o=!0,clearTimeout(V),f==null||f.removeEventListener("submit",D),f==null||f.removeEventListener("change",q),K==null||K.cleanup(),_(),z(),m()}}function fs(t){const a=e(String(t||"").trim());if(!a)return"";const n=c=>c.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),o=a.split(/\r?\n/),s=[];let r=[];const p=()=>{r.length>0&&(s.push(`<ul>${r.map(c=>`<li>${n(c)}</li>`).join("")}</ul>`),r=[])};for(const c of o){const k=c.trim();if(!k){p();continue}const w=k.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);w?r.push(w[1]):(p(),s.push(`<p>${n(k)}</p>`))}return p(),s.join("")}function ys(t){const a=new URLSearchParams;t!=null&&t.keyword&&a.set("keyword",t.keyword),t!=null&&t.location&&a.set("location",t.location),t!=null&&t.industry&&a.set("industry",t.industry),t!=null&&t.workType&&a.set("workType",t.workType),t!=null&&t.experienceReq&&a.set("experienceReq",t.experienceReq),t!=null&&t.salaryText&&a.set("salaryText",t.salaryText),t!=null&&t.sort&&t.sort!=="newest"&&a.set("sort",t.sort);const n=a.toString();return n?`/?${n}`:"/"}function $s(t){const a=Number(t==null?void 0:t.id);return!Number.isInteger(a)||a<=0?"":`
    <div class="chatbot-job-card">
      <div class="chatbot-job-title">${e(t.title)}</div>
      <div class="chatbot-job-company">
        <span class="truncate">${e(t.companyName||"")}</span>
        ${t.companyVerified?`<span class="chatbot-job-verified" title="${e(i("home.verifiedCompanyTitle"))}">${g("checkCircle","icon-sm")}</span>`:""}
      </div>
      <div class="chatbot-job-meta">
        <span class="chatbot-job-tag is-salary">${e(Lt(t.salaryMin,t.salaryMax))}</span>
        ${t.location?`<span class="chatbot-job-tag">${g("mapPin","icon-sm")}<span>${e(Ct(t.location))}</span></span>`:""}
        ${t.workType?`<span class="chatbot-job-tag">${g("briefcase","icon-sm")}<span>${e(Ct(t.workType))}</span></span>`:""}
      </div>
      <div class="chatbot-job-actions">
        <button
          type="button"
          class="btn btn-soft btn-sm"
          data-chat-action="open-job"
          data-chat-job-id="${a}"
        >
          <span>${e(i("chatbot.viewDetail"))}</span>
          ${g("externalLink","icon-sm")}
        </button>
      </div>
    </div>
  `}function xs({onNavigate:t,onOpenJobDetail:a}){var K;const n=document.getElementById("jobweb-chatbot-root");n&&n.remove();const o=document.createElement("div");o.id="jobweb-chatbot-root",o.className="chatbot-root",document.body.appendChild(o);let s=!1,r=!1,p=!1,c=!1,k=null,w=!1,T=((K=nt().user)==null?void 0:K.id)||null,v=[],x=[];const b=()=>{const{role:R}=nt(),A=R===I.SEEKER?"chatbot.seekerQuickPrompts":"chatbot.quickPrompts",N=i(A);return Array.isArray(N)?N:[]},m=()=>!p||!nt().isAuthenticated?"":c?`
        <div class="chatbot-history-bar">
          <div class="chatbot-history-head"><span>${e(i("chatbot.historyTitle"))}</span></div>
          <div class="chatbot-history-empty">${e(i("chatbot.historyLoading"))}</div>
        </div>
      `:`
      <div class="chatbot-history-bar">
        <div class="chatbot-history-head">
          <span>${e(i("chatbot.historyTitle"))}</span>
        </div>
        ${v.length===0?`<div class="chatbot-history-empty">${e(i("chatbot.historyEmpty"))}</div>`:`
          <div class="chatbot-history-list">
            ${v.map(R=>`
              <div class="chatbot-history-item ${R.id===k?"is-active":""}">
                <button
                  type="button"
                  class="chatbot-history-open"
                  data-chat-action="open-session"
                  data-chat-session-id="${e(R.id)}"
                  title="${e(R.title)}"
                >
                  ${e(R.title)}
                </button>
                <button
                  type="button"
                  class="chatbot-history-del"
                  data-chat-action="delete-session"
                  data-chat-session-id="${e(R.id)}"
                  aria-label="${e(i("chatbot.deleteSession"))}"
                  title="${e(i("chatbot.deleteSession"))}"
                >
                  ${g("trash","icon-sm")}
                </button>
              </div>
            `).join("")}
          </div>
        `}
      </div>
    `,l=()=>{const R=[];if(x.length===0){const A=b();R.push(`
        <div class="chatbot-welcome">
          <div class="chatbot-welcome-head">
            ${g("sparkles","icon-sm")}
            <span>${e(i("chatbot.welcomeTitle"))}</span>
          </div>
          <p class="chatbot-welcome-desc">${e(i("chatbot.welcomeDesc"))}</p>
          <div class="chatbot-chips">
            ${A.map(N=>`
              <button
                type="button"
                class="chatbot-chip"
                data-chat-action="quick-prompt"
                data-chat-prompt="${e(N)}"
              >
                ${e(N)}
              </button>
            `).join("")}
          </div>
        </div>
      `)}return x.forEach((A,N)=>{if(A.role==="user"){R.push(`
          <div class="chatbot-msg is-user">
            <div class="chatbot-bubble">${e(A.text)}</div>
          </div>
        `);return}const O=Array.isArray(A.jobs)?A.jobs:[],C=A.appliedFilters||null,P=C&&(Number(C.totalMatches)>O.length&&O.length>0||!!(C.keyword||C.location||C.industry||C.workType||C.salaryText)),D=N===x.length-1&&Array.isArray(A.suggestions)?A.suggestions:[];R.push(`
        <div class="chatbot-msg is-assistant ${A.isError?"is-error":""}">
          <div class="chatbot-bubble">${fs(A.text)}</div>
          ${O.length>0?`
            <div class="chatbot-job-list">
              ${O.map(q=>$s(q)).join("")}
              ${P?`
                <button
                  type="button"
                  class="btn btn-secondary btn-sm chatbot-view-all-btn"
                  data-chat-action="apply-filters"
                  data-chat-msg-index="${N}"
                >
                  ${g("filter","icon-sm")}
                  <span>${e(Number(C.totalMatches)>O.length?i("chatbot.viewAllMatches",{count:C.totalMatches}):i("chatbot.applyFiltersBtn"))}</span>
                </button>
              `:""}
            </div>
          `:""}
          ${D.length>0&&!r?`
            <div class="chatbot-chips">
              ${D.slice(0,3).map(q=>`
                <button
                  type="button"
                  class="chatbot-chip"
                  data-chat-action="quick-prompt"
                  data-chat-prompt="${e(q)}"
                >
                  ${e(q)}
                </button>
              `).join("")}
            </div>
          `:""}
        </div>
      `)}),r&&R.push(`
        <div class="chatbot-msg is-assistant">
          <div class="chatbot-bubble">
            <div class="chatbot-typing">
              <span class="chatbot-dots"><span></span><span></span><span></span></span>
              <span>${e(i("chatbot.thinking"))}</span>
            </div>
          </div>
        </div>
      `),R.join("")},f=()=>{const R=o.querySelector("[data-chat-messages]");R&&(R.scrollTop=R.scrollHeight)},d=({focusInput:R=!1}={})=>{const{isAuthenticated:A}=nt(),N=o.querySelector("[data-chat-input]"),O=N&&"value"in N?N.value:"";if(o.innerHTML=`
      <section
        class="chatbot-panel ${s?"is-open":""}"
        role="dialog"
        aria-label="${e(i("chatbot.title"))}"
        aria-hidden="${String(!s)}"
        data-chat-panel
      >
        <header class="chatbot-header">
          <div class="chatbot-header-info">
            <span class="chatbot-header-avatar">${g("bot")}</span>
            <div class="min-w-0">
              <div class="chatbot-header-title">${e(i("chatbot.title"))}</div>
              <div class="chatbot-header-status">
                <span class="chatbot-status-dot"></span>
                <span>${e(i(w?"chatbot.statusFallback":"chatbot.statusOnline"))}</span>
              </div>
            </div>
          </div>
          <div class="chatbot-header-actions">
            ${A?`
              <button
                type="button"
                class="chatbot-icon-btn"
                data-chat-action="toggle-history"
                aria-label="${e(i("chatbot.historyTitle"))}"
                title="${e(i("chatbot.historyTitle"))}"
              >
                ${g("clock","icon-sm")}
              </button>
            `:""}
            <button
              type="button"
              class="chatbot-icon-btn"
              data-chat-action="new-chat"
              aria-label="${e(i("chatbot.newChat"))}"
              title="${e(i("chatbot.newChat"))}"
            >
              ${g("refreshCw","icon-sm")}
            </button>
            <button
              type="button"
              class="chatbot-icon-btn"
              data-chat-action="close"
              aria-label="${e(i("chatbot.close"))}"
              title="${e(i("chatbot.close"))}"
            >
              ${g("x","icon-sm")}
            </button>
          </div>
        </header>

        ${m()}

        <div class="chatbot-messages" data-chat-messages aria-live="polite">
          ${l()}
        </div>

        <form class="chatbot-form" data-chat-form>
          <textarea
            class="chatbot-input"
            rows="1"
            maxlength="1000"
            placeholder="${e(i("chatbot.inputPlaceholder"))}"
            data-chat-input
            ${r?"disabled":""}
          >${e(O)}</textarea>
          <button
            type="submit"
            class="chatbot-send-btn"
            aria-label="${e(i("chatbot.sendAria"))}"
            title="${e(i("chatbot.sendAria"))}"
            ${r?"disabled":""}
          >
            ${g("send","icon-sm")}
          </button>
        </form>
      </section>

      <button
        type="button"
        class="chatbot-fab"
        data-chat-action="toggle"
        aria-expanded="${String(s)}"
        aria-label="${e(i("chatbot.fabLabel"))}"
        title="${e(i("chatbot.fabLabel"))}"
      >
        <span class="chatbot-fab-icon">${g(s?"x":"bot")}</span>
        <span class="chatbot-fab-text">${e(i("chatbot.fabLabel"))}</span>
      </button>
    `,f(),R&&s){const C=o.querySelector("[data-chat-input]");C instanceof HTMLTextAreaElement&&!C.disabled&&C.focus()}},u=async()=>{if(nt().isAuthenticated){c=!0,d();try{const{data:R}=await j.get("/chatbot/sessions");v=Array.isArray(R)?R:[]}catch{v=[]}finally{c=!1,d()}}},h=async R=>{if(!(!R||!nt().isAuthenticated)){r=!0,p=!1,d();try{const{data:A}=await j.get(`/chatbot/sessions/${encodeURIComponent(R)}/messages`);k=(A==null?void 0:A.id)||R;const N=Array.isArray(A==null?void 0:A.messages)?A.messages:[];x=N.map(C=>({role:C.role==="user"?"user":"assistant",text:C.content||"",jobs:Array.isArray(C.jobs)?C.jobs:[],appliedFilters:C.appliedFilters||null,suggestions:Array.isArray(C.suggestedPrompts)?C.suggestedPrompts:[]}));const O=[...N].reverse().find(C=>C.role!=="user");w=!!(O!=null&&O.fallbackUsed)}catch{}finally{r=!1,d({focusInput:!0})}}},E=async R=>{if(!(!R||!nt().isAuthenticated))try{await j.delete(`/chatbot/sessions/${encodeURIComponent(R)}`),v=v.filter(A=>A.id!==R),k===R&&(k=null,x=[]),d()}catch{}},S=async(R,A,N)=>{const{accessToken:O}=nt(),C={"Content-Type":"application/json",Accept:"text/event-stream","Accept-Language":xt()};O&&(C.Authorization=`Bearer ${O}`);const P=await fetch("/api/v1/chatbot/stream",{method:"POST",headers:C,body:JSON.stringify(R),credentials:"include"});if(!P.ok||!P.body){const X=new Error(i("chatbot.errorDefault"));throw X.status=P.status,X}const B=P.body.getReader(),D=new TextDecoder("utf-8");let q="",_=!1;const z=X=>{const ot=X.split(/\r?\n/);let M="message";const U=[];for(const W of ot)W.startsWith("event:")?M=W.slice(6).trim():W.startsWith("data:")&&U.push(W.slice(5).trim());if(U.length===0)return;const Q=U.join(`
`);let Z=null;try{Z=JSON.parse(Q)}catch{return}if(M==="chunk"&&(Z!=null&&Z.delta))A(Z.delta);else if(M==="done"&&Z)_=!0,N(Z);else if(M==="error"){const W=new Error((Z==null?void 0:Z.message)||i("chatbot.errorDefault"));throw W.status=(Z==null?void 0:Z.status)||500,W}};for(;;){const{value:X,done:ot}=await B.read();if(ot)break;q+=D.decode(X,{stream:!0});const M=q.split(/\r?\n\r?\n/);q=M.pop()||"";for(const U of M)U.trim()&&z(U)}if(q.trim()&&z(q),!_)throw new Error("SSE stream ended without done event")},y=async R=>{const A=String(R||"").trim();if(!A||r)return;const N=x.filter(B=>!B.isError&&B.text).slice(-8).map(B=>({role:B.role==="user"?"user":"model",text:B.text.slice(0,1500)}));x.push({role:"user",text:A}),p=!1,r=!0;const O=o.querySelector("[data-chat-input]");O instanceof HTMLTextAreaElement&&(O.value=""),d();const C={sessionId:k,message:A,history:N};let P=-1;try{await S(C,B=>{P<0?(P=x.length,x.push({role:"assistant",text:B,jobs:[],suggestions:[]})):x[P].text+=B,d()},B=>{B!=null&&B.sessionId&&(k=B.sessionId),w=!!(B!=null&&B.fallbackUsed);const D={role:"assistant",text:(B==null?void 0:B.reply)||i("chatbot.errorDefault"),jobs:Array.isArray(B==null?void 0:B.jobs)?B.jobs:[],appliedFilters:(B==null?void 0:B.appliedFilters)||null,suggestions:Array.isArray(B==null?void 0:B.suggestedPrompts)?B.suggestedPrompts:[]};P>=0?x[P]=D:x.push(D)})}catch(B){if((B==null?void 0:B.status)===429)P>=0&&x.splice(P,1),x.push({role:"assistant",text:B.message||i("chatbot.rateLimited"),isError:!0});else try{const{data:D}=await j.post("/chatbot/message",C);D!=null&&D.sessionId&&(k=D.sessionId),w=!!(D!=null&&D.fallbackUsed);const q={role:"assistant",text:(D==null?void 0:D.reply)||i("chatbot.errorDefault"),jobs:Array.isArray(D==null?void 0:D.jobs)?D.jobs:[],appliedFilters:(D==null?void 0:D.appliedFilters)||null,suggestions:Array.isArray(D==null?void 0:D.suggestedPrompts)?D.suggestedPrompts:[]};P>=0?x[P]=q:x.push(q)}catch(D){P>=0&&x.splice(P,1);const q=(D==null?void 0:D.status)===429?D.message||i("chatbot.rateLimited"):(D==null?void 0:D.message)||i("chatbot.errorDefault");x.push({role:"assistant",text:q,isError:!0})}}finally{r=!1,d({focusInput:!0})}},$=tt(o,"click","[data-chat-action]",(R,A)=>{const N=A.getAttribute("data-chat-action");if(N==="toggle"){s=!s,d({focusInput:s});return}if(N==="close"){s=!1,p=!1,d();return}if(N==="toggle-history"){p=!p,p?u():d();return}if(N==="open-session"){const O=A.getAttribute("data-chat-session-id");O&&h(O);return}if(N==="delete-session"){const O=A.getAttribute("data-chat-session-id");O&&E(O);return}if(N==="new-chat"){k=null,w=!1,p=!1,x=[],d({focusInput:!0});return}if(N==="quick-prompt"){const O=A.getAttribute("data-chat-prompt");O&&y(O);return}if(N==="open-job"){const O=Number(A.getAttribute("data-chat-job-id"));Number.isInteger(O)&&O>0&&a&&a(O);return}if(N==="apply-filters"){const O=Number(A.getAttribute("data-chat-msg-index")),C=Number.isInteger(O)?x[O]:null;if(C!=null&&C.appliedFilters&&t){const P=ys(C.appliedFilters);s=!1,d(),t(P)}}}),L=R=>{if(!(R.target instanceof Element?R.target.closest("[data-chat-form]"):null))return;R.preventDefault();const N=o.querySelector("[data-chat-input]");N instanceof HTMLTextAreaElement&&y(N.value)},J=R=>{if(R.key==="Escape"&&s){s=!1,p=!1,d();return}R.key==="Enter"&&!R.shiftKey&&R.target instanceof HTMLTextAreaElement&&R.target.matches("[data-chat-input]")&&(R.preventDefault(),y(R.target.value))};o.addEventListener("submit",L),document.addEventListener("keydown",J);const F=ra(()=>{xt()&&d()}),V=Wa(R=>{var N;const A=((N=R.user)==null?void 0:N.id)||null;A!==T&&(T=A,k=null,v=[],x=[],p=!1,w=!1,d())});return d(),{cleanup:()=>{F(),V(),$(),o.removeEventListener("submit",L),document.removeEventListener("keydown",J),o.remove()}}}const pt=G("#app");function ks({path:t,navigate:a}){const{user:n,role:o,isAuthenticated:s}=nt(),r=x=>Bt(x,a),c={"/":"Cổng Việc làm JobWeb","/seeker/cvs":"Quản lý CV cá nhân","/seeker/saved":"Việc làm đã lưu","/seeker/applications":"Hồ sơ đã ứng tuyển","/seeker/profile":"Hồ sơ cá nhân"}[t]||"Cổng Việc làm JobWeb",k=s?`
      <div class="card mb-6">
        <div class="card-body flex items-center justify-between flex-wrap gap-4">
          <div class="flex items-center gap-3">
            <span class="stat-card-icon">${g("checkCircle")}</span>
            <div>
              <div class="font-semibold" style="color: var(--tx)">
                Xin chào, ${e((n==null?void 0:n.fullName)||(n==null?void 0:n.username))}
                <span class="badge badge-blue" style="margin-left: 0.4rem">${e(o)}</span>
              </div>
              <div class="text-xs text-muted mt-1">
                ${e(n==null?void 0:n.email)} · ${e((n==null?void 0:n.phone)||"")}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            ${o===I.EMPLOYER?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/employer/jobs">
                    ${g("building","icon-sm")}
                    <span>Vào Không gian NTD</span>
                  </button>`:""}
            ${o===I.ADMIN?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/admin/stats">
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
    `,{mainEl:w,cleanup:T}=Ut(pt,{activePath:t,onNavigate:x=>a(x),onOpenLogin:()=>kt({onSuccess:r}),onOpenRegister:()=>qt({onSuccess:r}),onOpenChangePassword:()=>it(),onLogout:()=>ct(a),content:`
      <section class="page-header">
        <div>
          <h1>${e(c)}</h1>
          <p class="page-header-subtitle">
            Phase 2 — Hệ thống Xác thực JWT, RBAC &amp; Chống Brute-force (FR1.1 – FR1.2).
          </p>
        </div>
      </section>

      ${k}

      ${Et({iconName:"briefcase",title:t==="/"?"Cổng Tìm kiếm Việc làm sẽ được kích hoạt tại Phase 4":`${c} sẽ được hoàn thiện ở Phase kế tiếp`,description:"Xác thực JWT (Access Token 15 phút + Refresh Cookie 7 ngày), phân quyền RBAC và Đổi mật khẩu đã hoạt động hoàn chỉnh."})}
    `}),v=tt(w,"click","[data-auth-action], [data-portal-nav]",(x,b)=>{const m=b.getAttribute("data-portal-nav");if(m){a(m);return}const l=b.getAttribute("data-auth-action");l==="login"&&kt({onSuccess:r}),l==="register"&&qt({onSuccess:r}),l==="password"&&it()});return()=>{v(),T()}}function aa({workspaceType:t,activePath:a,navigate:n}){const{user:o}=nt(),s=t===I.ADMIN,p={"/employer/jobs":"Quản lý Tin tuyển dụng","/employer/candidates":"Hồ sơ Ứng viên","/employer/talents":"Kho CV Công khai","/employer/company":"Hồ sơ Doanh nghiệp","/admin/stats":"Thống kê Hệ thống","/admin/logs":"Nhật ký Audit Log","/admin/moderation":"Kiểm duyệt Tin tuyển dụng","/admin/users":"Quản lý Người dùng","/admin/employers":"Quản lý Doanh nghiệp","/admin/categories":"Quản lý Danh mục động","/trash":"Thùng rác (30 ngày)"}[a]||(s?"Quản trị Hệ thống":"Không gian Nhà tuyển dụng"),c=!s&&(o!=null&&o.verificationStatus)&&o.verificationStatus!=="VERIFIED"?`
        <div class="form-alert form-alert-info mb-6">
          ${g("info","icon-sm")}
          <span>
            Hồ sơ doanh nghiệp <strong>${e(o.companyName||"")}</strong> đang ở trạng thái
            <strong>${e(o.verificationStatus)}</strong>. Tài khoản cần được Quản trị viên xác minh trước khi đăng tin tuyển dụng.
          </span>
        </div>
      `:"",{mainEl:k,cleanup:w}=Tt(pt,{workspaceType:t,pageTitle:p,activePath:a,onNavigate:v=>n(v),onOpenChangePassword:()=>it(),onLogout:()=>ct(n),content:`
      <section class="page-header">
        <div>
          <h1>${e(p)}</h1>
          <p class="page-header-subtitle">
            Phiên làm việc đã được xác thực JWT (${e((o==null?void 0:o.email)||"")}).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-ws-password>
          ${g("key","icon-sm")}
          <span>Đổi mật khẩu</span>
        </button>
      </section>

      ${c}

      ${Et({iconName:s?"shield":"building",title:`Đã điều hướng đúng ${s?"Workspace Quản trị viên":"Workspace Nhà tuyển dụng"}`,description:"Nội dung nghiệp vụ chi tiết của màn hình này sẽ được nối API ở các Phase tiếp theo theo đúng lộ trình Blueprint."})}
    `}),T=tt(k,"click","[data-ws-password]",()=>{it()});return()=>{T(),w()}}const Qt=Ya({routes:[{path:"/",roles:[I.GUEST,I.SEEKER,I.EMPLOYER,I.ADMIN],render:t=>vs({appRoot:pt,...t})},{path:"/seeker/profile",roles:[I.SEEKER],render:t=>mn({appRoot:pt,...t})},{path:"/seeker/cvs",roles:[I.SEEKER],render:t=>wn({appRoot:pt,...t})},{path:"/seeker/saved",roles:[I.SEEKER],render:t=>Nn({appRoot:pt,...t})},{path:"/seeker/applications",roles:[I.SEEKER],render:t=>Pn({appRoot:pt,...t})},{path:"/seeker/:section",roles:[I.SEEKER],render:t=>ks(t)},{path:"/employer/company",roles:[I.EMPLOYER],render:t=>qn({appRoot:pt,...t})},{path:"/employer/jobs",roles:[I.EMPLOYER],render:t=>Gn({appRoot:pt,...t})},{path:"/employer/candidates",roles:[I.EMPLOYER],render:t=>zn({appRoot:pt,...t})},{path:"/employer/talents",roles:[I.EMPLOYER],render:t=>Yn({appRoot:pt,...t})},{path:"/employer/:section",roles:[I.EMPLOYER],render:t=>aa({...t,workspaceType:I.EMPLOYER,activePath:t.path})},{path:"/admin/stats",roles:[I.ADMIN],render:t=>ps({appRoot:pt,...t})},{path:"/admin/logs",roles:[I.ADMIN],render:t=>us({appRoot:pt,...t})},{path:"/admin/users",roles:[I.ADMIN],render:t=>as({appRoot:pt,...t})},{path:"/admin/employers",roles:[I.ADMIN],render:t=>is({appRoot:pt,...t})},{path:"/admin/moderation",roles:[I.ADMIN],render:t=>ls({appRoot:pt,...t})},{path:"/admin/categories",roles:[I.ADMIN],render:t=>ds({appRoot:pt,...t})},{path:"/admin/:section",roles:[I.ADMIN],render:t=>aa({...t,workspaceType:I.ADMIN,activePath:t.path})},{path:"/trash",roles:[I.SEEKER,I.EMPLOYER,I.ADMIN],render:t=>gs({appRoot:pt,...t})}],onForbidden:({role:t,navigate:a})=>{t===I.GUEST?(H.warning(i("nav.forbiddenGuest")),kt({onSuccess:n=>Bt(n,a)})):H.warning(i("nav.forbiddenRole"))},onNotFound:({navigate:t})=>{t("/",{replace:!0})}});ra(()=>{Qt.resolve()});(async function(){await za(),Qt.start(),xs({onNavigate:a=>Qt.navigate(a),onOpenJobDetail:a=>ae(a,{onNavigate:n=>Qt.navigate(n),onOpenCompany:n=>Ae(n,{onOpenJob:o=>ae(o,{onNavigate:s=>Qt.navigate(s)})})})})})();
