(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const m of r.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&o(m)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const Ve={briefcase:'<rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>',search:'<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',menu:'<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>',x:'<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="6" x2="9.01" y2="6"></line><line x1="15" y1="6" x2="15.01" y2="6"></line><line x1="9" y1="10" x2="9.01" y2="10"></line><line x1="15" y1="10" x2="15.01" y2="10"></line><line x1="9" y1="14" x2="9.01" y2="14"></line><line x1="15" y1="14" x2="15.01" y2="14"></line><path d="M9 22v-4h6v4"></path>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>',bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>',send:'<line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',barChart:'<line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',trash:'<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>',clipboardList:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="13" y2="16"></line>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',alertCircle:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',info:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',logIn:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line>',plus:'<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',chevronLeft:'<polyline points="15 18 9 12 15 6"></polyline>',chevronRight:'<polyline points="9 18 15 12 9 6"></polyline>',refreshCw:'<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',clock:'<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',activity:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',key:'<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline>',share2:'<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',globe:'<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',award:'<circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>',dollarSign:'<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>',rotateCcw:'<polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>',printer:'<polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',chevronDown:'<polyline points="6 9 12 15 18 9"></polyline>',userPlus:'<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8.01" y2="16"></line><line x1="16" y1="16" x2="16.01" y2="16"></line>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"></path>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>'};function g(t,a=""){const n=Ve[t]||Ve.info;return`<svg class="${a?`icon ${a}`:"icon"}" viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`}function na(t){return t==="en"?`<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true">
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
  </svg>`}const Oa={common:{loading:"Đang tải dữ liệu...",processing:"Đang xử lý...",saving:"Đang lưu...",uploading:"Đang tải lên...",exporting:"Đang xuất...",cancel:"Hủy",close:"Đóng",confirm:"Xác nhận",saveChanges:"Lưu thay đổi",retry:"Thử lại",refresh:"Làm mới",reset:"Đặt lại",apply:"Áp dụng",search:"Tìm kiếm",edit:"Sửa",delete:"Xóa",view:"Xem",all:"Tất cả",noData:"Chưa có dữ liệu",notUpdated:"Chưa cập nhật thông tin.",loadErrorTitle:"Không thể tải dữ liệu",loadErrorMsg:"Đã xảy ra lỗi kết nối máy chủ. Vui lòng thử lại.",networkError:"Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại.",unknownError:"Đã xảy ra lỗi không xác định.",sessionExpired:"Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",forbidden:"Bạn không có quyền thực hiện thao tác này.",notFound:"Không tìm thấy tài nguyên yêu cầu.",accountLocked:"Tài khoản tạm thời bị khóa do nhập sai mật khẩu quá nhiều lần.",serverError:"Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.",closeDialog:"Đóng hộp thoại",confirmTitle:"Xác nhận thao tác",confirmMessage:"Bạn có chắc chắn muốn tiếp tục?",reasonTitle:"Nhập lý do thực hiện",reasonDescription:"Vui lòng cung cấp lý do rõ ràng. Thông tin này sẽ được lưu vào nhật ký hệ thống.",reasonLabel:"Lý do",reasonPlaceholder:"Nhập lý do chi tiết...",reasonRequired:"Vui lòng nhập lý do trước khi xác nhận.",reasonMinLength:"Lý do cần tối thiểu {min} ký tự.",totalRecords:"Tổng cộng {total} bản ghi",showingRecords:"Hiển thị {start}–{end} trên {total} bản ghi",paginationAria:"Phân trang",prevPage:"Trang trước",nextPage:"Trang tiếp",emptyTableTitle:"Không có dữ liệu phù hợp",emptyTableDesc:"Thử thay đổi bộ lọc hoặc thêm mới dữ liệu.",switchLanguage:"Chuyển sang Tiếng Anh (EN)",langCode:"VI",byActor:"bởi",actions:"Thao tác",status:"Trạng thái",createdAt:"Ngày tạo",updatedAt:"Cập nhật",negotiable:"Thỏa thuận",millionUnit:"triệu",salaryFrom:"Từ {min} triệu",salaryTo:"Đến {max} triệu",salaryRange:"{min} – {max} triệu",salarySingle:"{val} triệu",clearFilter:"Xóa lựa chọn",openOptions:"Mở danh sách gợi ý",noMatchingOptions:"Không có gợi ý khớp — nhấn Tìm kiếm để lọc tự do"},roles:{SEEKER:"Ứng viên",EMPLOYER:"Nhà tuyển dụng",ADMIN:"Quản trị viên",GUEST:"Khách"},gender:{Nam:"Nam",Nữ:"Nữ",Khác:"Khác"},jobStatus:{DRAFT:"Bản nháp",PENDING:"Chờ duyệt",APPROVED:"Đang tuyển",REJECTED:"Bị từ chối",HIDDEN:"Đang ẩn",CLOSED:"Đã đóng"},appStatus:{SUBMITTED:"Đã nộp",REVIEWING:"Đang xem xét",ACCEPTED:"Phù hợp",INTERVIEW:"Phỏng vấn",HIRED:"Đã tuyển",REJECTED:"Từ chối",WITHDRAWN:"Đã rút hồ sơ"},verificationStatus:{PENDING:"Chờ xác minh",VERIFIED:"Đã xác minh",REJECTED:"Bị từ chối"},nav:{mainAria:"Điều hướng chính",workspaceAria:"Điều hướng không gian làm việc",openMenu:"Mở menu điều hướng",openSidebar:"Mở thanh điều hướng",closeSidebar:"Đóng thanh điều hướng",jobs:"Việc làm",myCvs:"Quản lý CV",savedJobs:"Việc đã lưu",myApplications:"Đã ứng tuyển",profile:"Hồ sơ",trash:"Thùng rác",trash30:"Thùng rác (30 ngày)",employerWorkspace:"Không gian NTD",adminWorkspace:"Quản trị hệ thống",backToPortal:"Về cổng việc làm",notifications:"Thông báo",changePassword:"Đổi mật khẩu",logout:"Đăng xuất",login:"Đăng nhập",register:"Đăng ký",registerAccount:"Đăng ký tài khoản",employerSectionRecruitment:"Tuyển dụng",employerJobs:"Tin tuyển dụng",employerCandidates:"Hồ sơ ứng viên",employerTalents:"Kho CV công khai",employerSectionCompany:"Doanh nghiệp",employerCompany:"Hồ sơ công ty",adminSectionAnalytics:"Tổng quan & Phân tích",adminStats:"Thống kê hệ thống",adminLogs:"Nhật ký Audit Log",adminSectionGovernance:"Quản trị & Kiểm duyệt",adminModeration:"Kiểm duyệt tin",adminUsers:"Người dùng",adminEmployers:"Doanh nghiệp",adminCategories:"Danh mục động",footerTagline:"Nền tảng kết nối tuyển dụng & tìm kiếm việc làm",footerBuild:"Slate & Corporate Blue Design System · Production Build",forbiddenGuest:"Vui lòng đăng nhập để truy cập khu vực này.",forbiddenRole:"Bạn không có quyền truy cập khu vực này."},accountMenu:{menuAria:"Menu tài khoản",seekerProfileGroup:"Hồ sơ & CV JobWeb",myProfile:"Hồ sơ của tôi",manageCvs:"Quản lý CV cá nhân",createCv:"Tạo CV",seekerJobsGroup:"Quản lý việc làm",jobsForYou:"Việc làm dành cho bạn",newBadge:"Mới",appliedJobs:"Việc làm đã ứng tuyển",savedJobs:"Việc làm đã lưu",personalTrash:"Thùng rác cá nhân",empRecruitGroup:"Quản lý tuyển dụng",empCompanyGroup:"Hồ sơ doanh nghiệp",notificationsSupport:"Hỗ trợ và thông báo",accountSecurity:"Quản lý tài khoản",switchAccount:"Chuyển tài khoản"},notifications:{drawerAria:"Hộp thông báo",title:"Thông báo",unreadCount:"{count} chưa đọc",unreadLabel:"Chưa đọc",markAllRead:"Đánh dấu đã đọc tất cả",closeAria:"Đóng hộp thông báo",emptyTitle:"Chưa có thông báo nào",emptyDesc:"Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây.",loadError:"Không thể tải danh sách thông báo",markAllSuccess:"Đã đánh dấu tất cả thông báo là đã đọc.",markAllError:"Không thể cập nhật trạng thái thông báo."},auth:{loginTitle:"Đăng nhập JobWeb",loginIdentifierLabel:"Email, Số điện thoại hoặc Tên đăng nhập",loginIdentifierPlaceholder:"VD: uv@demo.vn hoặc 0900000003",passwordLabel:"Mật khẩu",rememberMe:"Ghi nhớ đăng nhập (7 ngày)",loginSubmit:"Đăng nhập",loggingIn:"Đang đăng nhập...",noAccount:"Chưa có tài khoản?",registerNow:"Đăng ký ngay",registerTitle:"Đăng ký tài khoản JobWeb",roleLabel:"Bạn là",roleSeeker:"Ứng viên tìm việc",roleEmployer:"Nhà tuyển dụng",usernameLabel:"Tên đăng nhập",fullNameLabel:"Họ và tên",companyNameLabel:"Tên doanh nghiệp",taxCodeLabel:"Mã số thuế",emailLabel:"Email",phoneLabel:"Số điện thoại",confirmPasswordLabel:"Nhập lại mật khẩu",registerSubmit:"Tạo tài khoản",registering:"Đang tạo tài khoản...",hasAccount:"Đã có tài khoản?",loginNow:"Đăng nhập ngay",changePasswordTitle:"Đổi mật khẩu",currentPasswordLabel:"Mật khẩu hiện tại",newPasswordLabel:"Mật khẩu mới",confirmNewPasswordLabel:"Xác nhận mật khẩu mới",changePasswordSubmit:"Cập nhật mật khẩu",logoutSuccess:"Đã đăng xuất khỏi hệ thống."},home:{heroEyebrow:"JobWeb · Cổng Tuyển dụng Chuẩn Production",heroTitle:"Tìm kiếm cơ hội nghề nghiệp phù hợp với bạn",heroSub:"Khám phá các vị trí tuyển dụng đã qua kiểm duyệt từ những doanh nghiệp uy tín trên toàn quốc.",statOpenJobs:"Việc làm đang tuyển",statCompanies:"Doanh nghiệp đang tuyển",statNew7Days:"Tin mới trong 7 ngày",statIndustries:"Nhóm ngành nghề",searchAria:"Tìm kiếm và lọc việc làm",keywordPlaceholder:"Tìm theo chức danh, kỹ năng, mô tả công việc hoặc tên công ty...",keywordAria:"Từ khóa tìm kiếm việc làm",locationLabel:"Địa điểm",allLocations:"Tất cả địa điểm",industryLabel:"Ngành nghề",allIndustries:"Tất cả ngành nghề",workTypeLabel:"Hình thức làm việc",allWorkTypes:"Tất cả hình thức",experienceLabel:"Kinh nghiệm",allExperiences:"Tất cả kinh nghiệm",salaryLabel:"Mức lương",allSalaries:"Tất cả mức lương",levelLabel:"Cấp bậc",allLevels:"Tất cả cấp bậc",sortLabel:"Sắp xếp:",sortAria:"Sắp xếp kết quả",sortNewest:"Mới nhất",sortSalaryDesc:"Lương cao đến thấp",sortSalaryAsc:"Lương thấp đến cao",sortDeadline:"Hạn nộp gần nhất",resetFilters:"Đặt lại bộ lọc",loadingJobs:"Đang tải danh sách việc làm...",foundJobs:"Tìm thấy {total} việc làm đang tuyển",activeFilters:"{count} bộ lọc đang áp dụng",emptyTitle:"Không tìm thấy việc làm phù hợp",emptyDescFiltered:"Không có tin tuyển dụng nào khớp với bộ lọc hiện tại. Hãy thử từ khóa khác hoặc đặt lại bộ lọc.",emptyDescDefault:"Hiện chưa có tin tuyển dụng nào đang mở. Vui lòng quay lại sau.",loadErrorSummary:"Không thể tải dữ liệu việc làm",loadErrorTitle:"Không thể tải danh sách việc làm",expiredBadge:"Đã hết hạn",deadlinePrefix:"Hạn nộp:",viewsSuffix:"lượt xem",savedBtn:"Đã lưu",saveBtn:"Lưu",unsaveTitle:"Bỏ lưu việc làm",saveTitle:"Lưu việc làm",viewDetail:"Xem chi tiết",verifiedCompanyTitle:"Doanh nghiệp đã xác minh",companyFallback:"Doanh nghiệp",loginToSave:"Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm.",seekerOnlySave:"Chỉ tài khoản Ứng viên mới có thể lưu việc làm.",unsaveSuccess:"Đã bỏ lưu việc làm.",saveSuccess:"Đã lưu việc làm vào danh sách của bạn.",saveError:"Không thể cập nhật trạng thái lưu việc làm."},cv:{pageTitle:"Quản lý CV cá nhân",pageSubtitle:"Tạo CV trực tuyến với 4 mẫu in chuẩn A4 hoặc tải lên tệp PDF/DOC/DOCX để ứng tuyển nhanh chóng.",uploadBtn:"Tải lên PDF/DOCX",createBtn:"Tạo CV trực tuyến",emptyTitle:"Bạn chưa có CV nào",emptyDesc:"Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.",emptyCta:"Tạo CV trực tuyến ngay",loadErrorTitle:"Không thể tải danh sách CV",onlineBadge:"CV trực tuyến",uploadBadge:"File tải lên",defaultBadge:"Mặc định",publicBadge:"Đang tìm việc",privateBadge:"Riêng tư",activeAppsBadge:"{count} đơn đang xử lý",previewAndPrint:"Xem & In A4",editBtn:"Chỉnh sửa",viewDownloadFile:"Xem / Tải tệp",replaceFile:"Thay tệp",setDefault:"Mặc định",turnOffPublic:"Tắt tìm việc",turnOnPublic:"Bật tìm việc",tplBasic:"Cơ bản",tplBasicDesc:"Cổ điển, rõ ràng",tplVibrant:"Rực rỡ",tplVibrantDesc:"Banner xanh nổi bật",tplNature:"Thiên nhiên",tplNatureDesc:"2 cột thanh mát",tplElegant:"Thanh lịch",tplElegantDesc:"Tối giản, tinh tế",previewTitle:"Xem trước CV — {title}",chooseTemplate:"Chọn mẫu hiển thị:",saveTemplate:"Lưu mẫu này",printPdfA4:"In / Xuất PDF (A4)",printPdf:"In / Xuất PDF",secObjective:"Mục tiêu nghề nghiệp",secExperience:"Kinh nghiệm làm việc",secEducation:"Học vấn",secSkills:"Kỹ năng chuyên môn",secSkillsShort:"Kỹ năng",secContact:"Liên hệ",snapshotSuffix:"(Bản chụp ứng tuyển)",snapshotMissing:"Không có dữ liệu CV snapshot.",snapshotFileUnavailable:"Tệp CV đính kèm không còn khả dụng.",avatarLabel:"Ảnh chân dung CV",chooseAvatar:"Chọn ảnh đại diện",removeAvatar:"Gỡ ảnh",avatarHint:"Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.",avatarTypeError:"Chỉ chấp nhận tệp ảnh JPG, PNG hoặc WebP.",avatarSizeError:"Dung lượng ảnh tối đa 3MB.",avatarPending:"Ảnh mới sẽ được tải lên khi bấm Lưu",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",dobLabel:"Ngày tháng năm sinh",dobPastError:"Ngày sinh trên CV phải là ngày trong quá khứ."},applications:{interviewBoxTitle:"Lịch phỏng vấn",interviewTime:"Thời gian",interviewLocation:"Địa điểm / Link",timelineEmpty:"Chưa có lịch sử cập nhật tiến trình."},adminStats:{pageTitle:"Thống kê Hệ thống",heading:"Thống kê & Phân tích Hệ thống",subtitle:"Theo dõi KPI tổng quan, tỷ lệ tiếp nhận & phỏng vấn, xu hướng theo ngày hoặc tháng và xuất báo cáo CSV / PDF.",printPdf:"In PDF",exportCsv:"Xuất CSV (Excel)",periodLabel:"Kỳ thống kê nhanh",periodToday:"Hôm nay",groupBy:"Nhóm theo",auto:"Tự động",day:"Ngày",month:"Tháng",dailyActivityTitle:"Hoạt động tuyển dụng theo ngày",dailyUsers:"Người dùng mới theo ngày",dailyJobs:"Tin tuyển dụng theo ngày",dailyApplications:"Hồ sơ ứng tuyển và phỏng vấn theo ngày",dailyConversion:"Chuyển đổi hồ sơ theo ngày",dailyDetails:"Chi tiết theo ngày",dailyNote:"Nhóm theo ngày tạo, tính theo trạng thái hiện tại.",earlier:"Trước",later:"Sau",acceptPct:"Tiếp nhận (%)",interviewPct:"Phỏng vấn (%)",period7D:"7 ngày gần nhất",period30D:"30 ngày gần nhất",period90D:"90 ngày gần nhất",period12M:"12 tháng gần nhất",periodThisMonth:"Tháng này",periodThisQuarter:"Quý này",periodThisYear:"Năm nay",periodLastYear:"Năm ngoái",periodAll:"Toàn thời gian",fromDateLabel:"Từ ngày (tùy chọn)",toDateLabel:"Đến ngày (tùy chọn)",overviewTitle:"Thống kê tổng quát",overviewSub:"Tổng hợp hoạt động tuyển dụng và hiệu quả xử lý hồ sơ ({from} → {to}).",activeJobRateLabel:"Tỷ lệ tin đang hoạt động",activeJobRateSub:"{active}/{total} tin",interviewRateLabel:"Tỷ lệ hồ sơ hẹn phỏng vấn",interviewRateSub:"{interview}/{total} hồ sơ",avgAppsLabel:"Trung bình hồ sơ / tin tuyển dụng",avgAppsSub:"hồ sơ / tin",monthlyActivityTitle:"Hoạt động tuyển dụng theo tháng",seriesJobsPosted:"Tin đăng",seriesJobsApproved:"Tin đã duyệt",seriesAppsSubmitted:"Hồ sơ nộp",seriesAppsAccepted:"Đã tiếp nhận",seriesAppsInterview:"Hẹn phỏng vấn",seriesSeekers:"Ứng viên",seriesEmployers:"Nhà tuyển dụng",detailSectionTitle:"Chỉ số chi tiết theo phân hệ",detailSectionSub:"Bấm vào từng thẻ chỉ số bên dưới để mở tab phân tích chuyên sâu.",viewDetailHint:"Chi tiết →",backToOverview:"Quay lại tổng quan",detailHeading:"Chi tiết thống kê",detailSub:"Phân tích chuyên sâu theo chỉ số: {metric}",dataCategoryLabel:"Phân loại dữ liệu",catAll:"Tất cả",catUsers:"Người dùng",catJobs:"Tin tuyển dụng",catApplications:"Hồ sơ ứng tuyển",catConversion:"Tỷ lệ tiếp nhận / Phỏng vấn",tabUsersBarTitle:"Tăng trưởng người dùng theo tháng",tabUsersPieTitle:"Tỷ lệ phân bố tài khoản",tabUsersPieCenter:"Tài khoản",tabJobsBarTitle:"Số tin tuyển dụng theo tháng",tabJobsPieTitle:"Cơ cấu trạng thái tin tuyển dụng",tabAppsBarTitle:"Số hồ sơ ứng tuyển & hẹn phỏng vấn theo tháng",tabAppsPieTitle:"Cơ cấu trạng thái hồ sơ ứng tuyển",tabConvBarTitle:"Phễu chuyển đổi hồ sơ theo tháng",tabConvPieTitle:"Tỷ lệ tiếp nhận & phỏng vấn",kpiUsers:"Tổng người dùng mới",kpiUsersSub:"{seekers} Ứng viên · {employers} NTD ({verified} xác minh)",kpiJobs:"Tổng tin tuyển dụng",kpiJobsSub:"{approved} đang tuyển · {pending} chờ duyệt",kpiApps:"Tổng hồ sơ ứng tuyển",kpiAppsSub:"{accepted} phù hợp · {interview} phỏng vấn",kpiRates:"Tỷ lệ tiếp nhận / Phỏng vấn",kpiRatesSub:"Khoảng: {from} → {to}",trendTitle:"Xu hướng Tin tuyển dụng & Hồ sơ 12 tháng",trendUnit:"Đơn vị: số lượng bản ghi theo tháng",jobBreakdownTitle:"Cơ cấu Trạng thái Tin tuyển dụng",jobBreakdownCenter:"Tin tuyển dụng",appBreakdownTitle:"Cơ cấu Trạng thái Hồ sơ Ứng tuyển",appBreakdownCenter:"Hồ sơ",invalidFromDate:"Ngày bắt đầu không được lớn hơn ngày kết thúc.",invalidToDate:"Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.",loadErrorTitle:"Không thể tải dữ liệu thống kê",exportSuccess:"Đã tải xuống báo cáo CSV chuẩn UTF-8 cho Excel.",exportError:"Không thể xuất tệp CSV thống kê."},adminUsers:{pageTitle:"Quản lý Người dùng",subtitle:"Tra cứu, chỉnh sửa, khóa/mở khóa và xóa mềm tài khoản người dùng toàn hệ thống (ghi nhận tự động Audit Log).",searchPlaceholder:"Tìm theo username, email, SĐT, họ tên, tên công ty...",allRoles:"Tất cả vai trò",allStatuses:"Tất cả trạng thái",statusActive:"Hoạt động",statusLocked:"Đã khóa",colAccount:"Tài khoản",colRole:"Vai trò",colStatus:"Trạng thái",colCreatedAt:"Ngày tạo",currentLoginBadge:"Đang đăng nhập",lockBtn:"Khóa",unlockBtn:"Mở khóa",softDeleteTitle:"Xóa mềm vào Thùng rác",emptyTitle:"Không tìm thấy tài khoản nào",emptyDesc:"Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái.",loadErrorTitle:"Không thể tải danh sách người dùng",editModalTitle:"Chỉnh sửa tài khoản — {username}",emailLabel:"Email",phoneLabel:"Số điện thoại",fullNameLabel:"Họ và tên",companyNameLabel:"Tên doanh nghiệp",representativeLabel:"Người đại diện",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",dobLabel:"Ngày tháng năm sinh",addressLabel:"Địa chỉ",reasonLabel:"Ghi chú / Lý do cập nhật (Audit Log)",reasonPlaceholder:"VD: Hỗ trợ người dùng cập nhật thông tin liên hệ",emailRequired:"Email không được để trống.",phoneRequired:"Số điện thoại không được để trống.",dobPastError:"Ngày sinh phải là ngày trong quá khứ.",updateSuccess:"Đã cập nhật thông tin tài khoản.",updateError:"Không thể cập nhật tài khoản."},profile:{pageTitle:"Hồ sơ cá nhân",pageSubtitle:"Cập nhật thông tin liên hệ, ảnh đại diện và tóm tắt học vấn, kinh nghiệm của bạn.",personalInfo:"Thông tin cá nhân",chooseAvatar:"Chọn ảnh đại diện",avatarHint:"Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.",avatarPendingBadge:"Ảnh mới đã chọn — bấm Lưu để cập nhật",dobLabel:"Ngày sinh",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",addressLabel:"Địa chỉ",educationSummary:"Tóm tắt học vấn",experienceSummary:"Tóm tắt kinh nghiệm làm việc",updateSuccess:"Cập nhật hồ sơ cá nhân thành công."},pages:{savedTitle:"Việc làm đã lưu",appsTitle:"Hồ sơ đã ứng tuyển",companyTitle:"Hồ sơ Doanh nghiệp",employerJobsTitle:"Quản lý Tin tuyển dụng",candidatesTitle:"Hồ sơ Ứng viên",talentsTitle:"Kho CV Công khai",moderationTitle:"Kiểm duyệt Tin tuyển dụng",employersTitle:"Quản lý Doanh nghiệp",categoriesTitle:"Quản lý Danh mục động",logsTitle:"Nhật ký Audit Log",trashTitle:"Thùng rác (30 ngày)"},chatbot:{fabLabel:"Trợ lý tìm việc AI",title:"Trợ lý JobWeb AI",statusOnline:"Trực tuyến · Sẵn sàng hỗ trợ",statusFallback:"Chế độ tra cứu nhanh",newChat:"Cuộc trò chuyện mới",historyTitle:"Lịch sử trò chuyện",historyEmpty:"Chưa có cuộc trò chuyện nào được lưu.",historyLoading:"Đang tải lịch sử...",deleteSession:"Xóa phiên trò chuyện",close:"Đóng trợ lý",welcomeTitle:"Xin chào! Mình là Trợ lý tìm việc AI",welcomeDesc:"Hãy mô tả công việc bạn đang tìm bằng tiếng Việt hoặc tiếng Anh (vị trí, địa điểm, mức lương, hình thức làm việc...).",inputPlaceholder:"VD: Tìm việc Java ở Hà Nội lương trên 25 triệu...",sendAria:"Gửi tin nhắn",thinking:"Đang tìm kiếm việc làm phù hợp...",viewDetail:"Xem chi tiết",viewAllMatches:"Xem tất cả {count} việc làm trên cổng tìm kiếm",applyFiltersBtn:"Mở bộ lọc trên trang tìm kiếm",errorDefault:"Không thể kết nối Trợ lý AI lúc này. Vui lòng thử lại sau.",rateLimited:"Bạn đang gửi yêu cầu quá nhanh. Vui lòng đợi một lát rồi thử lại.",quickPrompts:["Tìm việc Java hoặc Backend tại Hà Nội lương trên 25 triệu","Tìm vị trí thực tập hoặc chưa yêu cầu kinh nghiệm","Việc làm Hybrid hoặc làm việc từ xa đang tuyển","Hiện có bao nhiêu tin tuyển dụng đang mở trên JobWeb?"],seekerQuickPrompts:["Gợi ý việc làm phù hợp với CV mặc định của tôi","Kiểm tra trạng thái hồ sơ ứng tuyển của tôi","Tìm việc Java hoặc Backend tại Hà Nội lương trên 25 triệu","Việc làm Hybrid hoặc làm việc từ xa đang tuyển"]}},qa={common:{loading:"Loading data...",processing:"Processing...",saving:"Saving...",uploading:"Uploading...",exporting:"Exporting...",cancel:"Cancel",close:"Close",confirm:"Confirm",saveChanges:"Save Changes",retry:"Try Again",refresh:"Refresh",reset:"Reset",apply:"Apply",search:"Search",edit:"Edit",delete:"Delete",view:"View",all:"All",noData:"No data available",notUpdated:"Not updated yet.",loadErrorTitle:"Unable to load data",loadErrorMsg:"A server connection error occurred. Please try again.",networkError:"Unable to connect to the server. Please check your network and try again.",unknownError:"An unexpected error occurred.",sessionExpired:"Your session has expired. Please sign in again.",forbidden:"You do not have permission to perform this action.",notFound:"The requested resource was not found.",accountLocked:"Account temporarily locked due to too many failed login attempts.",serverError:"A system error occurred. Please try again later.",closeDialog:"Close dialog",confirmTitle:"Confirm Action",confirmMessage:"Are you sure you want to continue?",reasonTitle:"Provide a Reason",reasonDescription:"Please provide a clear reason. This will be recorded in the system audit log.",reasonLabel:"Reason",reasonPlaceholder:"Enter detailed reason...",reasonRequired:"Please enter a reason before confirming.",reasonMinLength:"Reason must be at least {min} characters.",totalRecords:"Total {total} records",showingRecords:"Showing {start}–{end} of {total} records",paginationAria:"Pagination",prevPage:"Previous page",nextPage:"Next page",emptyTableTitle:"No matching records found",emptyTableDesc:"Try adjusting your filters or adding new data.",switchLanguage:"Switch to Vietnamese (VI)",langCode:"EN",byActor:"by",actions:"Actions",status:"Status",createdAt:"Created",updatedAt:"Updated",negotiable:"Negotiable",millionUnit:"M VND",salaryFrom:"From {min}M VND",salaryTo:"Up to {max}M VND",salaryRange:"{min} – {max}M VND",salarySingle:"{val}M VND",clearFilter:"Clear filter",openOptions:"Toggle suggestions",noMatchingOptions:"No preset match — press Search to filter freely"},roles:{SEEKER:"Job Seeker",EMPLOYER:"Employer",ADMIN:"Administrator",GUEST:"Guest"},gender:{Nam:"Male",Nữ:"Female",Khác:"Other"},jobStatus:{DRAFT:"Draft",PENDING:"Pending Review",APPROVED:"Open",REJECTED:"Rejected",HIDDEN:"Hidden",CLOSED:"Closed"},appStatus:{SUBMITTED:"Submitted",REVIEWING:"Reviewing",ACCEPTED:"Shortlisted",INTERVIEW:"Interview",HIRED:"Hired",REJECTED:"Rejected",WITHDRAWN:"Withdrawn"},verificationStatus:{PENDING:"Pending Verification",VERIFIED:"Verified",REJECTED:"Rejected"},nav:{mainAria:"Main navigation",workspaceAria:"Workspace navigation",openMenu:"Open navigation menu",openSidebar:"Open navigation sidebar",closeSidebar:"Close navigation sidebar",jobs:"Jobs",myCvs:"My CVs",savedJobs:"Saved Jobs",myApplications:"Applications",profile:"Profile",trash:"Trash",trash30:"Trash (30 days)",employerWorkspace:"Employer Portal",adminWorkspace:"Admin Console",backToPortal:"Back to Job Portal",notifications:"Notifications",changePassword:"Change Password",logout:"Sign Out",login:"Sign In",register:"Sign Up",registerAccount:"Create Account",employerSectionRecruitment:"Recruitment",employerJobs:"Job Postings",employerCandidates:"Candidates",employerTalents:"Talent Pool",employerSectionCompany:"Company",employerCompany:"Company Profile",adminSectionAnalytics:"Overview & Analytics",adminStats:"System Analytics",adminLogs:"Audit Logs",adminSectionGovernance:"Governance & Moderation",adminModeration:"Job Moderation",adminUsers:"Users",adminEmployers:"Employers",adminCategories:"Categories",footerTagline:"Production-Ready Job Search & Recruitment Platform",footerBuild:"Slate & Corporate Blue Design System · Production Build",forbiddenGuest:"Please sign in to access this area.",forbiddenRole:"You do not have permission to access this area."},accountMenu:{menuAria:"Account menu",seekerProfileGroup:"Profile & JobWeb CV",myProfile:"My Profile",manageCvs:"Manage My CVs",createCv:"Create CV",seekerJobsGroup:"Job Management",jobsForYou:"Jobs for You",newBadge:"New",appliedJobs:"Applied Jobs",savedJobs:"Saved Jobs",personalTrash:"Personal Trash",empRecruitGroup:"Recruitment",empCompanyGroup:"Company Profile",notificationsSupport:"Support & Notifications",accountSecurity:"Account & Security",switchAccount:"Switch Account"},notifications:{drawerAria:"Notifications drawer",title:"Notifications",unreadCount:"{count} unread",unreadLabel:"Unread",markAllRead:"Mark all as read",closeAria:"Close notifications drawer",emptyTitle:"No notifications yet",emptyDesc:"All updates on applications, interview schedules, and moderation will appear here.",loadError:"Unable to load notifications",markAllSuccess:"All notifications marked as read.",markAllError:"Unable to update notification status."},auth:{loginTitle:"Sign In to JobWeb",loginIdentifierLabel:"Email, Phone Number, or Username",loginIdentifierPlaceholder:"e.g. uv@demo.vn or 0900000003",passwordLabel:"Password",rememberMe:"Remember me (7 days)",loginSubmit:"Sign In",loggingIn:"Signing in...",noAccount:"Don't have an account?",registerNow:"Sign up now",registerTitle:"Create a JobWeb Account",roleLabel:"Account Type",roleSeeker:"Job Seeker",roleEmployer:"Employer",usernameLabel:"Username",fullNameLabel:"Full Name",companyNameLabel:"Company Name",taxCodeLabel:"Tax Code",emailLabel:"Email",phoneLabel:"Phone Number",confirmPasswordLabel:"Confirm Password",registerSubmit:"Create Account",registering:"Creating account...",hasAccount:"Already have an account?",loginNow:"Sign in now",changePasswordTitle:"Change Password",currentPasswordLabel:"Current Password",newPasswordLabel:"New Password",confirmNewPasswordLabel:"Confirm New Password",changePasswordSubmit:"Update Password",logoutSuccess:"You have been signed out."},home:{heroEyebrow:"JobWeb · Production Recruitment Portal",heroTitle:"Find career opportunities tailored to you",heroSub:"Discover moderated job openings from verified employers nationwide.",statOpenJobs:"Open Positions",statCompanies:"Hiring Companies",statNew7Days:"New in Last 7 Days",statIndustries:"Active Industries",searchAria:"Search and filter jobs",keywordPlaceholder:"Search by job title, skill, description, or company name...",keywordAria:"Job search keyword",locationLabel:"Location",allLocations:"All locations",industryLabel:"Industry",allIndustries:"All industries",workTypeLabel:"Work Type",allWorkTypes:"All work types",experienceLabel:"Experience",allExperiences:"All experience levels",salaryLabel:"Salary Range",allSalaries:"All salaries",levelLabel:"Job Level",allLevels:"All levels",sortLabel:"Sort by:",sortAria:"Sort results",sortNewest:"Newest",sortSalaryDesc:"Salary: High to Low",sortSalaryAsc:"Salary: Low to High",sortDeadline:"Closing Soon",resetFilters:"Reset Filters",loadingJobs:"Loading job listings...",foundJobs:"Found {total} open jobs",activeFilters:"{count} active filters",emptyTitle:"No matching jobs found",emptyDescFiltered:"No job postings match your current filters. Try a different keyword or reset filters.",emptyDescDefault:"There are currently no open job postings. Please check back later.",loadErrorSummary:"Failed to load job listings",loadErrorTitle:"Unable to load job listings",expiredBadge:"Expired",deadlinePrefix:"Deadline:",viewsSuffix:"views",savedBtn:"Saved",saveBtn:"Save",unsaveTitle:"Remove from saved jobs",saveTitle:"Save job",viewDetail:"View Details",verifiedCompanyTitle:"Verified employer",companyFallback:"Employer",loginToSave:"Please sign in with a Job Seeker account to save jobs.",seekerOnlySave:"Only Job Seeker accounts can save jobs.",unsaveSuccess:"Removed from saved jobs.",saveSuccess:"Job saved to your list.",saveError:"Unable to update saved status."},cv:{pageTitle:"My CVs",pageSubtitle:"Create online CVs with 4 print-ready A4 templates or upload PDF/DOC/DOCX files for quick applications.",uploadBtn:"Upload PDF/DOCX",createBtn:"Create Online CV",emptyTitle:"You have no CVs yet",emptyDesc:"Create a professional online CV with 4 A4 templates or upload an existing PDF/DOCX resume.",emptyCta:"Create Online CV Now",loadErrorTitle:"Unable to load your CVs",onlineBadge:"Online CV",uploadBadge:"Uploaded File",defaultBadge:"Default",publicBadge:"Open to Work",privateBadge:"Private",activeAppsBadge:"{count} active applications",previewAndPrint:"Preview & Print A4",editBtn:"Edit",viewDownloadFile:"View / Download",replaceFile:"Replace File",setDefault:"Set Default",turnOffPublic:"Set Private",turnOnPublic:"Open to Work",tplBasic:"Classic",tplBasicDesc:"Clean and structured",tplVibrant:"Vibrant",tplVibrantDesc:"Bold blue header",tplNature:"Nature",tplNatureDesc:"Fresh two-column",tplElegant:"Elegant",tplElegantDesc:"Minimalist & refined",previewTitle:"CV Preview — {title}",chooseTemplate:"Template:",saveTemplate:"Save Template",printPdfA4:"Print / Export PDF (A4)",printPdf:"Print / Export PDF",secObjective:"Career Objective",secExperience:"Work Experience",secEducation:"Education",secSkills:"Professional Skills",secSkillsShort:"Skills",secContact:"Contact",snapshotSuffix:"(Application Snapshot)",snapshotMissing:"CV snapshot data is unavailable.",snapshotFileUnavailable:"Attached CV file is no longer available.",avatarLabel:"CV Portrait Photo",chooseAvatar:"Choose Photo",removeAvatar:"Remove Photo",avatarHint:"JPG, PNG, or WebP format. Maximum 3MB.",avatarTypeError:"Only JPG, PNG, or WebP images are allowed.",avatarSizeError:"Image size must not exceed 3MB.",avatarPending:"New photo will be uploaded on save",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",dobLabel:"Date of Birth",dobPastError:"Date of birth must be in the past."},applications:{interviewBoxTitle:"Interview Schedule",interviewTime:"Date & Time",interviewLocation:"Location / Link",timelineEmpty:"No status history recorded yet."},adminStats:{pageTitle:"System Analytics",heading:"System Analytics & Reports",subtitle:"Monitor platform KPIs, acceptance & interview rates, daily or monthly trends, and export CSV / PDF reports.",printPdf:"Print PDF",exportCsv:"Export CSV (Excel)",periodLabel:"Quick Period",periodToday:"Today",groupBy:"Group by",auto:"Automatic",day:"Day",month:"Month",dailyActivityTitle:"Daily recruitment activity",dailyUsers:"Daily new users",dailyJobs:"Daily job postings",dailyApplications:"Daily applications and interviews",dailyConversion:"Daily application conversions",dailyDetails:"Daily breakdown",dailyNote:"Grouped by creation date using current status.",earlier:"Earlier",later:"Later",acceptPct:"Acceptance (%)",interviewPct:"Interview (%)",period7D:"Last 7 days",period30D:"Last 30 days",period90D:"Last 90 days",period12M:"Last 12 months",periodThisMonth:"This month",periodThisQuarter:"This quarter",periodThisYear:"This year",periodLastYear:"Last year",periodAll:"All time",fromDateLabel:"From date (optional)",toDateLabel:"To date (optional)",overviewTitle:"System Overview",overviewSub:"Recruitment activity & application processing summary ({from} → {to}).",activeJobRateLabel:"Active Job Posting Rate",activeJobRateSub:"{active}/{total} jobs",interviewRateLabel:"Interview Invitation Rate",interviewRateSub:"{interview}/{total} apps",avgAppsLabel:"Avg. Applications per Job",avgAppsSub:"apps / job",monthlyActivityTitle:"Monthly Recruitment Activity",seriesJobsPosted:"Jobs Posted",seriesJobsApproved:"Approved Jobs",seriesAppsSubmitted:"Applications",seriesAppsAccepted:"Shortlisted",seriesAppsInterview:"Interviews",seriesSeekers:"Job Seekers",seriesEmployers:"Employers",detailSectionTitle:"Interactive Metric Breakdown",detailSectionSub:"Click any KPI card below to open its dedicated analytics tab.",viewDetailHint:"Details →",backToOverview:"Back to overview",detailHeading:"Detailed Analytics",detailSub:"Deep-dive analysis for: {metric}",dataCategoryLabel:"Data Category",catAll:"All",catUsers:"Users",catJobs:"Job Postings",catApplications:"Applications",catConversion:"Acceptance / Interview Rate",tabUsersBarTitle:"Monthly User Growth",tabUsersPieTitle:"Account Role Distribution",tabUsersPieCenter:"Accounts",tabJobsBarTitle:"Monthly Job Postings",tabJobsPieTitle:"Job Status Breakdown",tabAppsBarTitle:"Monthly Applications & Interviews",tabAppsPieTitle:"Application Status Breakdown",tabConvBarTitle:"Monthly Application Conversion Funnel",tabConvPieTitle:"Acceptance & Interview Breakdown",kpiUsers:"Total New Users",kpiUsersSub:"{seekers} Seekers · {employers} Employers ({verified} verified)",kpiJobs:"Total Job Postings",kpiJobsSub:"{approved} open · {pending} pending",kpiApps:"Total Applications",kpiAppsSub:"{accepted} shortlisted · {interview} interviews",kpiRates:"Acceptance / Interview Rate",kpiRatesSub:"Range: {from} → {to}",trendTitle:"12-Month Jobs & Applications Trend",trendUnit:"Unit: monthly record count",jobBreakdownTitle:"Job Status Breakdown",jobBreakdownCenter:"Jobs",appBreakdownTitle:"Application Status Breakdown",appBreakdownCenter:"Applications",invalidFromDate:"Start date cannot be later than end date.",invalidToDate:"End date must be on or after start date.",loadErrorTitle:"Unable to load analytics data",exportSuccess:"Downloaded UTF-8 CSV report for Excel.",exportError:"Unable to export CSV statistics."},adminUsers:{pageTitle:"User Management",subtitle:"Search, edit, lock/unlock, and soft-delete user accounts across the platform (automatically logged).",searchPlaceholder:"Search by username, email, phone, full name, company...",allRoles:"All roles",allStatuses:"All statuses",statusActive:"Active",statusLocked:"Locked",colAccount:"Account",colRole:"Role",colStatus:"Status",colCreatedAt:"Created At",currentLoginBadge:"Current Session",lockBtn:"Lock",unlockBtn:"Unlock",softDeleteTitle:"Move to Trash (30 days)",emptyTitle:"No matching accounts found",emptyDesc:"Try adjusting your keyword or role/status filters.",loadErrorTitle:"Unable to load user list",editModalTitle:"Edit Account — {username}",emailLabel:"Email",phoneLabel:"Phone Number",fullNameLabel:"Full Name",companyNameLabel:"Company Name",representativeLabel:"Representative",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",dobLabel:"Date of Birth",addressLabel:"Address",reasonLabel:"Note / Update Reason (Audit Log)",reasonPlaceholder:"e.g. Assisted user in updating contact details",emailRequired:"Email is required.",phoneRequired:"Phone number is required.",dobPastError:"Date of birth must be in the past.",updateSuccess:"Account details updated.",updateError:"Unable to update account."},profile:{pageTitle:"My Profile",pageSubtitle:"Update your contact details, profile photo, and education/experience summary.",personalInfo:"Personal Information",chooseAvatar:"Choose Avatar",avatarHint:"JPG, PNG, or WebP format. Maximum 3MB.",avatarPendingBadge:"New photo selected — click Save Changes to upload",dobLabel:"Date of Birth",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",addressLabel:"Address",educationSummary:"Education Summary",experienceSummary:"Experience Summary",updateSuccess:"Profile updated successfully."},pages:{savedTitle:"Saved Jobs",appsTitle:"My Applications",companyTitle:"Company Profile",employerJobsTitle:"Job Postings",candidatesTitle:"Candidate Applications",talentsTitle:"Public Talent Pool",moderationTitle:"Job Moderation",employersTitle:"Employer Management",categoriesTitle:"Dynamic Categories",logsTitle:"Audit Logs",trashTitle:"Trash (30 days)"},chatbot:{fabLabel:"AI Job Assistant",title:"JobWeb AI Assistant",statusOnline:"Online · Ready to help",statusFallback:"Quick search mode",newChat:"New conversation",historyTitle:"Chat history",historyEmpty:"No saved conversations yet.",historyLoading:"Loading history...",deleteSession:"Delete conversation",close:"Close assistant",welcomeTitle:"Hi! I am your AI Job Assistant",welcomeDesc:"Describe the job you are looking for in natural language (role, city, salary range, work type...).",inputPlaceholder:"e.g. Find Java jobs in Hanoi above 25M...",sendAria:"Send message",thinking:"Searching matching open jobs...",viewDetail:"View details",viewAllMatches:"View all {count} jobs on the job portal",applyFiltersBtn:"Open filters on job portal",errorDefault:"Unable to reach AI Assistant right now. Please try again shortly.",rateLimited:"You are sending messages too quickly. Please wait a moment and try again.",quickPrompts:["Find Java or Backend jobs in Hanoi above 25M","Show internship or fresher positions","Open Hybrid or Remote jobs currently hiring","How many open jobs are currently on JobWeb?"],seekerQuickPrompts:["Suggest open jobs matching my default CV","Check my submitted application statuses and interviews","Find Java or Backend jobs in Hanoi above 25M","Open Hybrid or Remote jobs currently hiring"]}},ye="jobweb_lang",sa=Object.freeze(["vi","en"]),$e=Object.freeze({vi:Oa,en:qa}),Ba=Object.freeze({"công nghệ thông tin":"Information Technology","tài chính - ngân hàng":"Finance & Banking","thiết kế & sản phẩm":"Design & Product","marketing & truyền thông":"Marketing & Communications","hà nội":"Hanoi","tp. hồ chí minh":"Ho Chi Minh City","đà nẵng":"Da Nang","làm việc từ xa":"Remote","toàn thời gian":"Full-time","bán thời gian":"Part-time",hybrid:"Hybrid","thực tập":"Internship","thực tập sinh":"Intern","nhân viên (junior)":"Junior","chuyên viên (middle)":"Middle","trưởng nhóm (senior)":"Senior","không yêu cầu":"No experience required","chưa yêu cầu":"No experience required","dưới 1 năm":"Under 1 year","1-2 năm":"1-2 years","2 năm":"2 years","2-3 năm":"2-3 years","3-5 năm":"3-5 years","trên 5 năm":"Over 5 years","dưới 10 triệu":"Under 10M VND","10 - 20 triệu":"10M - 20M VND","20 - 30 triệu":"20M - 30M VND","30 - 50 triệu":"30M - 50M VND","trên 50 triệu":"Over 50M VND"});function Ua(){if(typeof document>"u"||!document.cookie)return"vi";const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(`${ye}=`));if(!t)return"vi";const a=decodeURIComponent(t.slice(ye.length+1)).toLowerCase();return sa.includes(a)?a:"vi"}function ja(t){typeof document>"u"||(document.cookie=`${ye}=${encodeURIComponent(t)}; path=/; max-age=31536000; SameSite=Lax`)}let xt=Ua();const xe=new Set;function ia(){typeof document<"u"&&document.documentElement&&(document.documentElement.lang=xt)}ia();function ke(t,a){if(!t||!a)return;const n=String(a).split(".");let o=t;for(const s of n)if(o&&typeof o=="object"&&s in o)o=o[s];else return;return typeof o=="string"?o:void 0}function kt(){return xt}function Ja(t){const a=String(t).toLowerCase();return!sa.includes(a)||a===xt||(xt=a,ja(xt),ia(),xe.forEach(n=>{try{n(xt)}catch{}})),xt}function oa(){return Ja(xt==="vi"?"en":"vi")}function ra(t){return xe.add(t),()=>xe.delete(t)}function i(t,a=null){const n=ke($e[xt],t)??ke($e.vi,t)??t;return!a||typeof a!="object"?n:n.replace(/\{([a-zA-Z0-9_]+)\}/g,(o,s)=>a[s]!==void 0&&a[s]!==null?String(a[s]):"")}function Nt(t){if(!t)return"";if(xt==="vi")return String(t);const a=String(t).trim().toLowerCase();return Ba[a]||String(t)}function Vt(t){return i(`roles.${t||"GUEST"}`)}function la(t){return i(`appStatus.${t}`)}function Mt(t){var a;return t?ke((a=$e[xt])==null?void 0:a.gender,t)||String(t):""}const Fa={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function e(t){return t==null?"":String(t).replace(/[&<>"']/g,a=>Fa[a])}function St(t){if(!t||typeof t!="string")return"";const a=t.trim();if(!a)return"";if(a.startsWith("/uploads/")&&!a.includes(".."))return a;try{const n=new URL(a,window.location.origin);if(n.protocol==="http:"||n.protocol==="https:")return n.href}catch{return""}return""}function _(t,a=document){return a.querySelector(t)}function Zt(t,a=document){return Array.from(a.querySelectorAll(t))}function nt(t,a,n,o){const s=r=>{const m=r.target;if(!(m instanceof Element))return;const p=m.closest(n);p&&(t instanceof Node&&!t.contains(p)||o(r,p))};return t.addEventListener(a,s),()=>t.removeEventListener(a,s)}function tt(t={}){const a=typeof t=="number"?{variant:"lines",count:t}:t||{},{variant:n="cards",count:o=3}=a,s=Array.from({length:Math.max(1,Number(o)||3)});return n==="table"?`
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
        ${s.map((r,m)=>`<div class="skeleton ${m===0?"skeleton-title":"skeleton-line"}"></div>`).join("")}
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
  `}function Lt({iconName:t="inbox",title:a=i("common.noData"),description:n="",ctaLabel:o="",ctaAction:s=""}={}){return`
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
  `}function dt({title:t=i("common.loadErrorTitle"),message:a=i("common.loadErrorMsg"),retryAction:n="retry",retryAttr:o="",retryLabel:s=i("common.retry")}={}){const r=typeof o=="string"?o.trim():"",m=/^data-[a-z0-9-]+="[a-z0-9_-]+"$/i.test(r)?r:`data-action="${e(n)}"`;return`
    <div class="state-box state-box-error" role="alert">
      <div class="state-icon">${g("alertCircle","icon-lg")}</div>
      <div class="state-title">${e(t)}</div>
      <p class="state-description">${e(a)}</p>
      <div class="state-actions">
        <button type="button" class="btn btn-secondary btn-sm" ${m}>
          ${g("refreshCw","icon-sm")}
          <span>${e(s)}</span>
        </button>
      </div>
    </div>
  `}function st(t,a,n=i("common.processing")){t&&(a?(t.dataset.originalHtml||(t.dataset.originalHtml=t.innerHTML),t.disabled=!0,t.setAttribute("aria-busy","true"),t.innerHTML=`<span class="btn-spinner" aria-hidden="true"></span><span>${e(n)}</span>`):(t.disabled=!1,t.removeAttribute("aria-busy"),t.dataset.originalHtml&&(t.innerHTML=t.dataset.originalHtml,delete t.dataset.originalHtml)))}function ht(t){Zt(".is-invalid",t).forEach(a=>a.classList.remove("is-invalid")),Zt(".form-error",t).forEach(a=>{a.textContent=""})}function rt(t,a){ht(t),Object.entries(a||{}).forEach(([n,o])=>{const s=t.querySelector(`[name="${CSS.escape(n)}"]`);s&&s.classList.add("is-invalid");const r=t.querySelector(`[data-error-for="${CSS.escape(n)}"]`);r&&(r.textContent=o,r.classList.remove("hidden"))})}const ca="/api/v1";class ft extends Error{constructor(a,n,o=null,s=null){super(n||i("common.unknownError")),this.name="ApiError",this.status=a,this.errors=o,this.payload=s}}let da=()=>null,pa=()=>{},ua=()=>{},_t=null;function Ka({getToken:t,setToken:a,onUnauthorized:n}){da=t,pa=a,ua=n}async function ma(){return _t||(_t=(async()=>{try{const t=await fetch(`${ca}/auth/refresh`,{method:"POST",credentials:"include",headers:{Accept:"application/json"}});if(!t.ok)return null;const a=await ha(t),n=(a==null?void 0:a.data)||null,o=(n==null?void 0:n.accessToken)||null;return o&&pa(o,(n==null?void 0:n.user)||null),o}catch{return null}finally{_t=null}})(),_t)}async function ha(t){if(!(t.headers.get("content-type")||"").includes("application/json"))return null;try{return await t.json()}catch{return null}}function Ga(t,a){const n=t.startsWith("http")?t:`${ca}${t.startsWith("/")?t:`/${t}`}`;if(!a||typeof a!="object")return n;const o=new URLSearchParams;Object.entries(a).forEach(([r,m])=>{m!=null&&m!==""&&o.append(r,String(m))});const s=o.toString();return s?`${n}${n.includes("?")?"&":"?"}${s}`:n}async function Ft(t,a={}){const{method:n="GET",body:o,params:s,headers:r={},skipAuth:m=!1,_retried:p=!1}=a,f=Ga(t,s),T={Accept:"application/json","Accept-Language":kt(),...r};if(!m){const v=da();v&&(T.Authorization=`Bearer ${v}`)}let x;o!=null&&(o instanceof FormData?x=o:(T["Content-Type"]="application/json",x=JSON.stringify(o)));let y;try{y=await fetch(f,{method:n,headers:T,body:x,credentials:"include"})}catch{throw new ft(0,i("common.networkError"))}if(y.status===401&&!p&&!m&&!t.includes("/auth/login")&&!t.includes("/auth/refresh")){if(await ma())return Ft(t,{...a,_retried:!0});ua()}const k=await ha(y);if(!y.ok){const v=(k==null?void 0:k.message)||(y.status===401?i("common.sessionExpired"):y.status===403?i("common.forbidden"):y.status===404?i("common.notFound"):y.status===423?i("common.accountLocked"):i("common.serverError"));throw new ft(y.status,v,(k==null?void 0:k.errors)||null,k)}return{data:k&&"data"in k?k.data:k,meta:(k==null?void 0:k.meta)||null,message:(k==null?void 0:k.message)||""}}const j={get:(t,a,n={})=>Ft(t,{...n,method:"GET",params:a}),post:(t,a,n={})=>Ft(t,{...n,method:"POST",body:a}),put:(t,a,n={})=>Ft(t,{...n,method:"PUT",body:a}),patch:(t,a,n={})=>Ft(t,{...n,method:"PATCH",body:a}),delete:(t,a={})=>Ft(t,{...a,method:"DELETE"})},H=Object.freeze({GUEST:"GUEST",SEEKER:"SEEKER",EMPLOYER:"EMPLOYER",ADMIN:"ADMIN"}),ct={user:null,accessToken:null,initialized:!1},Te=new Set;function ue(){const t=ot();Te.forEach(a=>{try{a(t)}catch{}})}function ot(){var t;return{user:ct.user,accessToken:ct.accessToken,role:((t=ct.user)==null?void 0:t.role)||H.GUEST,isAuthenticated:!!(ct.user&&ct.accessToken),initialized:ct.initialized}}function Wa(){var t;return((t=ct.user)==null?void 0:t.role)||H.GUEST}function Se(t,a=ct.user){ct.accessToken=t||null,ct.user=a||null,ct.initialized=!0,ue()}function ga(t){ct.user&&(ct.user={...ct.user,...t},ue())}function Le(){ct.accessToken=null,ct.user=null,ct.initialized=!0,ue()}function _a(t){return Te.add(t),()=>Te.delete(t)}async function za(){return ct.initialized||(await ma(),ct.initialized=!0,ue()),ot()}function va(t){switch(t){case H.ADMIN:return"/admin/stats";case H.EMPLOYER:return"/employer/jobs";case H.SEEKER:return"/";default:return"/"}}Ka({getToken:()=>ct.accessToken,setToken:(t,a)=>Se(t,a||ct.user),onUnauthorized:()=>Le()});function Xa(t){const a=[],n=t.replace(/\/+$/,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/:([a-zA-Z0-9_]+)/g,(s,r)=>(a.push(r),"([^/]+)"));return{regex:new RegExp(`^${n||"/"}$`),paramNames:a}}function Ya(t){const a=(t||"#/").replace(/^#/,""),[n="/",o=""]=a.split("?"),s=n.startsWith("/")?n:`/${n}`;return{path:s.length>1?s.replace(/\/+$/,""):s,query:new URLSearchParams(o)}}function Qa({routes:t=[],onNotFound:a,onForbidden:n}={}){const o=t.map(y=>({...y,...Xa(y.path)}));let s=null,r="/";function m(y){for(const k of o){const v=k.regex.exec(y);if(v){const u={};return k.paramNames.forEach((l,b)=>{u[l]=decodeURIComponent(v[b+1])}),{route:k,params:u}}}return null}function p(y,{replace:k=!1}={}){const v=String(y||"/").replace(/^#/,""),u=`#${v.startsWith("/")?v:`/${v}`}`;if(window.location.hash===u){f();return}k?window.location.replace(u):window.location.hash=u}function f(){if(typeof s=="function"){try{s()}catch{}s=null}const{path:y,query:k}=Ya(window.location.hash);r=y;const v=m(y);if(!v){a?s=a({path:y,query:k,navigate:p})||null:p("/",{replace:!0});return}const{route:u,params:l}=v,b=Wa();if(!(u.roles||[H.GUEST,H.SEEKER,H.EMPLOYER,H.ADMIN]).includes(b)){n&&n({route:u,role:b,path:y,navigate:p});const h=va(b);h!==y&&p(h,{replace:!0});return}const d=u.render({path:y,params:l,query:k,role:b,route:u,navigate:p});typeof d=="function"&&(s=d)}function T(){window.addEventListener("hashchange",f),window.location.hash||window.location.replace("#/"),f()}function x(){window.removeEventListener("hashchange",f)}return{start:T,stop:x,navigate:p,resolve:f,getCurrentPath:()=>r}}const He={success:{iconName:"checkCircle",defaultTitle:"Thành công"},error:{iconName:"alertCircle",defaultTitle:"Có lỗi xảy ra"},warning:{iconName:"alertTriangle",defaultTitle:"Lưu ý"},info:{iconName:"info",defaultTitle:"Thông báo"}};function Za(){let t=document.getElementById("toast-root");return t||(t=document.createElement("div"),t.id="toast-root",t.className="toast-container",t.setAttribute("aria-live","polite"),t.setAttribute("aria-atomic","true"),document.body.appendChild(t)),t}function se({type:t="info",title:a,message:n,duration:o=4e3}={}){const s=Za(),r=He[t]||He.info,m=document.createElement("div");m.className=`toast toast-${t}`,m.setAttribute("role",t==="error"?"alert":"status"),m.innerHTML=`
    <span class="toast-icon">${g(r.iconName)}</span>
    <div class="toast-body">
      <div class="toast-title">${e(a||r.defaultTitle)}</div>
      ${n?`<div class="toast-message">${e(n)}</div>`:""}
    </div>
    <button type="button" class="toast-close" aria-label="Đóng thông báo">
      ${g("x","icon-sm")}
    </button>
  `;let p=null;const f=()=>{p&&clearTimeout(p),m.remove()},T=m.querySelector(".toast-close");return T&&T.addEventListener("click",f),s.appendChild(m),o>0&&(p=setTimeout(f,o)),f}const V={success:(t,a)=>se({type:"success",title:a,message:t}),error:(t,a)=>se({type:"error",title:a,message:t}),warning:(t,a)=>se({type:"warning",title:a,message:t}),info:(t,a)=>se({type:"info",title:a,message:t})};function tn(t){return t?t.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"U"}function ba(t,a="U"){const n=St(t==null?void 0:t.avatarUrl);return n?`<span class="user-avatar has-img"><img src="${e(n)}" alt="${e(a)}" /></span>`:`<span class="user-avatar">${e(tn(a))}</span>`}function en(t){return t===H.EMPLOYER?[{type:"group",id:"emp-recruit",iconName:"briefcase",label:i("accountMenu.empRecruitGroup"),expanded:!0,children:[{path:"/employer/jobs",label:i("nav.employerJobs")},{path:"/employer/candidates",label:i("nav.employerCandidates")},{path:"/employer/talents",label:i("nav.employerTalents")}]},{type:"group",id:"emp-company",iconName:"building",label:i("accountMenu.empCompanyGroup"),expanded:!0,children:[{path:"/employer/company",label:i("nav.employerCompany")},{path:"/trash",label:i("nav.trash30")}]}]:t===H.ADMIN?[{type:"group",id:"admin-analytics",iconName:"barChart",label:i("nav.adminSectionAnalytics"),expanded:!0,children:[{path:"/admin/stats",label:i("nav.adminStats")},{path:"/admin/logs",label:i("nav.adminLogs")}]},{type:"group",id:"admin-gov",iconName:"shield",label:i("nav.adminSectionGovernance"),expanded:!0,children:[{path:"/admin/moderation",label:i("nav.adminModeration")},{path:"/admin/users",label:i("nav.adminUsers")},{path:"/admin/employers",label:i("nav.adminEmployers")},{path:"/admin/categories",label:i("nav.adminCategories")},{path:"/trash",label:i("nav.trash30")}]}]:[{type:"group",id:"seeker-profile",iconName:"fileText",label:i("accountMenu.seekerProfileGroup"),expanded:!0,children:[{path:"/seeker/profile",label:i("accountMenu.myProfile")},{path:"/seeker/cvs",label:i("accountMenu.manageCvs")}]},{type:"link",path:"/seeker/cvs?action=create",iconName:"edit",label:i("accountMenu.createCv")},{type:"group",id:"seeker-jobs",iconName:"briefcase",label:i("accountMenu.seekerJobsGroup"),expanded:!0,children:[{path:"/",label:i("accountMenu.jobsForYou"),badge:i("accountMenu.newBadge")},{path:"/seeker/applications",label:i("accountMenu.appliedJobs")},{path:"/seeker/saved",label:i("accountMenu.savedJobs")},{path:"/trash",label:i("accountMenu.personalTrash")}]}]}function fa(t,a,{prefix:n="dt"}={}){const s=en(t).map(m=>{if(m.type==="link"){const x=a===m.path.split("?")[0]&&m.path.indexOf("?")===-1;return`
          <a
            href="#${e(m.path)}"
            class="acc-item acc-item-top ${x?"is-active":""}"
            data-acc-nav="${e(m.path)}"
          >
            <span class="acc-item-ic">${g(m.iconName,"icon-sm")}</span>
            <span class="acc-item-tx">${e(m.label)}</span>
          </a>
        `}const p=`${n}-acc-grp-${m.id}`,f=m.children.some(x=>x.path===a),T=m.expanded||f;return`
        <div class="acc-group ${T?"is-open":""}" data-acc-group="${e(p)}">
          <button
            type="button"
            class="acc-group-btn"
            data-acc-group-toggle="${e(p)}"
            aria-expanded="${T?"true":"false"}"
            aria-controls="${e(p)}"
          >
            <span class="acc-item-ic">${g(m.iconName,"icon-sm")}</span>
            <span class="acc-item-tx">${e(m.label)}</span>
            <span class="acc-group-caret">${g("chevronDown","icon-sm")}</span>
          </button>
          <ul class="acc-sublist" id="${e(p)}" ${T?"":"hidden"}>
            ${m.children.map(x=>`
              <li>
                <a
                  href="#${e(x.path)}"
                  class="acc-subitem ${a===x.path?"is-active":""}"
                  data-acc-nav="${e(x.path)}"
                >
                  <span class="acc-dot" aria-hidden="true"></span>
                  <span>${e(x.label)}</span>
                  ${x.badge?`<span class="acc-new-badge">${e(x.badge)}</span>`:""}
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
  `;return`${s}${r}`}function ya({user:t,role:a,activePath:n="/"}={}){const o=(t==null?void 0:t.fullName)||(t==null?void 0:t.username)||Vt(a);return`
    <div class="acc-menu-wrap" data-acc-wrap>
      <button
        type="button"
        class="acc-trigger"
        data-acc-toggle
        aria-haspopup="true"
        aria-expanded="false"
        aria-label="${e(i("accountMenu.menuAria"))}"
      >
        ${ba(t,o)}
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
  `}function an({user:t,role:a,activePath:n="/"}={}){const o=(t==null?void 0:t.fullName)||(t==null?void 0:t.username)||Vt(a);return`
    <div class="acc-mobile-card">
      <div class="acc-mobile-user">
        ${ba(t,o)}
        <div class="min-w-0">
          <div class="font-semibold truncate" style="color: var(--tx);">${e(o)}</div>
          <div class="text-xs text-muted truncate">${e(Vt(a))}${t!=null&&t.email?` · ${e(t.email)}`:""}</div>
        </div>
      </div>
      <div class="acc-mobile-tree">
        ${fa(a,n,{prefix:"mb"})}
      </div>
    </div>
  `}function $a(t,{onNavigate:a,onOpenNotifications:n,onOpenChangePassword:o,onSwitchAccount:s,onLogout:r,onBeforeAction:m}={}){if(!t)return()=>{};const p=()=>{t.querySelectorAll("[data-acc-popover]").forEach(y=>{y.hidden=!0}),t.querySelectorAll("[data-acc-toggle]").forEach(y=>{y.setAttribute("aria-expanded","false"),y.classList.remove("is-open")})},f=y=>{const k=y.target instanceof Element?y.target:null;if(!k)return;const v=k.closest("[data-acc-toggle]");if(v&&t.contains(v)){y.stopPropagation();const c=v.closest("[data-acc-wrap]"),d=c==null?void 0:c.querySelector("[data-acc-popover]");if(!d)return;const h=d.hidden;p(),d.hidden=!h,v.setAttribute("aria-expanded",String(h)),v.classList.toggle("is-open",h);return}const u=k.closest("[data-acc-group-toggle]");if(u&&t.contains(u)){y.stopPropagation();const c=u.getAttribute("data-acc-group-toggle"),d=c?t.querySelector(`#${CSS.escape(c)}`):null,h=u.closest(".acc-group");if(d){const w=d.hidden;d.hidden=!w,u.setAttribute("aria-expanded",String(w)),h==null||h.classList.toggle("is-open",w)}return}const l=k.closest("[data-acc-nav]");if(l&&t.contains(l)){y.preventDefault();const c=l.getAttribute("data-acc-nav");p(),typeof m=="function"&&m(),c&&typeof a=="function"&&a(c);return}const b=k.closest("[data-acc-action]");if(b&&t.contains(b)){const c=b.getAttribute("data-acc-action");p(),typeof m=="function"&&m(),c==="notifications"&&n&&n(),c==="change-password"&&o&&o(),c==="switch-account"&&s&&s(),c==="logout"&&r&&r()}},T=y=>{const k=y.target instanceof Element?y.target:null;(!k||!k.closest("[data-acc-wrap]"))&&p()},x=y=>{y.key==="Escape"&&p()};return t.addEventListener("click",f),document.addEventListener("click",T),document.addEventListener("keydown",x),()=>{t.removeEventListener("click",f),document.removeEventListener("click",T),document.removeEventListener("keydown",x)}}let Yt=0,ce=null;function nn(t){if(!t)return"";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):new Intl.DateTimeFormat(kt()==="en"?"en-US":"vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function sn(t){return t?t.includes("INTERVIEW")?"calendar":t.includes("REJECTED")?"alertCircle":t.includes("ACCEPTED")||t.includes("VERIFIED")?"checkCircle":t.includes("APPLICATION")?"send":t.includes("JOB")?"briefcase":"bell":"bell"}function we(t){Yt=Math.max(0,Number(t)||0),document.querySelectorAll("[data-notif-badge]").forEach(n=>{Yt>0?(n.textContent=Yt>99?"99+":String(Yt),n.hidden=!1):(n.textContent="",n.hidden=!0)})}async function xa(){var a;const{isAuthenticated:t}=ot();if(!t)return we(0),0;try{const n=await j.get("/notifications"),o=((a=n==null?void 0:n.data)==null?void 0:a.unreadCount)??0;return we(o),o}catch{return Yt}}function Rt(){typeof ce=="function"&&(ce(),ce=null)}function pe({onNavigate:t}={}){Rt();const a=document.createElement("div");a.className="notif-drawer-backdrop",a.setAttribute("data-notif-overlay","true"),a.innerHTML=`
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
        ${tt(4)}
      </div>
    </aside>
  `,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("is-open"));const n=a.querySelector("[data-notif-body]"),o=a.querySelector("[data-notif-drawer-count]"),s=a.querySelector('[data-notif-action="read-all"]');let r=[],m=0;const p=()=>{if(we(m),o instanceof HTMLElement&&(o.textContent=`${m} chưa đọc`,o.hidden=m===0),s instanceof HTMLElement&&(s.hidden=m===0),!!n){if(r.length===0){n.innerHTML=Lt({iconName:"bell",title:"Chưa có thông báo nào",description:"Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây."});return}n.innerHTML=`
      <div class="notif-list">
        ${r.map(k=>`
          <button
            type="button"
            class="notif-item ${k.read?"":"is-unread"}"
            data-notif-item-id="${e(k.id)}"
            data-notif-url="${e(k.referenceUrl||"")}"
          >
            <span class="notif-item-icon">${g(sn(k.type),"icon-sm")}</span>
            <span class="notif-item-body">
              <span class="notif-item-title">${e(k.title)}</span>
              <span class="notif-item-content">${e(k.content)}</span>
              <span class="notif-item-time">${e(nn(k.createdAt))}</span>
            </span>
            ${k.read?"":'<span class="notif-unread-dot" aria-label="Chưa đọc"></span>'}
          </button>
        `).join("")}
      </div>
    `}},f=async()=>{var k,v;n&&(n.innerHTML=tt(4));try{const u=await j.get("/notifications");r=((k=u==null?void 0:u.data)==null?void 0:k.items)||[],m=((v=u==null?void 0:u.data)==null?void 0:v.unreadCount)??0,p()}catch(u){n&&(n.innerHTML=dt({title:"Không thể tải danh sách thông báo",message:(u==null?void 0:u.message)||"Vui lòng thử lại sau.",retryAttr:'data-notif-action="retry"'}))}},T=k=>{k.target===a&&Rt()},x=k=>{k.key==="Escape"&&Rt()},y=nt(a,"click","[data-notif-action], [data-notif-item-id]",async(k,v)=>{const u=v.getAttribute("data-notif-action");if(u==="close"){Rt();return}if(u==="retry"){f();return}if(u==="read-all"){const b=v instanceof HTMLButtonElement?v:null;st(b,!0,"Đang xử lý...");try{await j.patch("/notifications/read-all"),r=r.map(c=>({...c,read:!0})),m=0,p(),V.success("Đã đánh dấu tất cả thông báo là đã đọc.")}catch(c){V.error((c==null?void 0:c.message)||"Không thể cập nhật trạng thái thông báo.")}finally{st(b,!1)}return}const l=v.getAttribute("data-notif-item-id");if(l){const b=r.find(d=>String(d.id)===String(l));b&&!b.read&&(b.read=!0,m=Math.max(0,m-1),p(),j.patch(`/notifications/${l}/read`).catch(()=>{}));const c=v.getAttribute("data-notif-url");if(Rt(),c&&typeof t=="function"){const d=c.replace(/^#/,"").split("?")[0];t(d||"/")}}});a.addEventListener("click",T),document.addEventListener("keydown",x),ce=()=>{y(),a.removeEventListener("click",T),document.removeEventListener("keydown",x),a.remove()},f()}const Kt=[];function on(){let t=document.getElementById("modal-root");return t||(t=document.createElement("div"),t.id="modal-root",document.body.appendChild(t)),t}function Oe(){document.body.style.overflow=Kt.length>0?"hidden":""}function rn(t){if(t.key!=="Escape")return;const a=Kt[Kt.length-1];a&&a.closeOnEsc&&(t.preventDefault(),a.close())}document.addEventListener("keydown",rn);class mt{constructor({title:a="",content:n="",footer:o="",size:s="md",closeOnBackdrop:r=!0,closeOnEsc:m=!0,onClose:p=null}={}){this.title=a,this.content=n,this.footer=o,this.size=s,this.closeOnBackdrop=r,this.closeOnEsc=m,this.onClose=p,this.backdropEl=null,this.dialogEl=null,this.isClosed=!1}open(){var m;const a=on(),n=document.createElement("div");n.className="modal-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true");const o=this.size&&this.size!=="md"?`modal-${this.size}`:"";n.innerHTML=`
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
    `,this.backdropEl=n,this.dialogEl=n.querySelector(".modal-dialog");let s=!1;n.addEventListener("mousedown",p=>{s=p.target===n}),n.addEventListener("click",p=>{if(this.closeOnBackdrop&&s&&p.target===n){this.close();return}(p.target instanceof Element?p.target.closest("[data-modal-close]"):null)&&this.close()}),a.appendChild(n),Kt.push(this),Oe();const r=(m=this.dialogEl)==null?void 0:m.querySelector('input:not([type="hidden"]), select, textarea, button:not([data-modal-close])');return r instanceof HTMLElement&&r.focus(),this}close(){if(this.isClosed)return;this.isClosed=!0;const a=Kt.indexOf(this);a!==-1&&Kt.splice(a,1),this.backdropEl&&(this.backdropEl.remove(),this.backdropEl=null),Oe(),typeof this.onClose=="function"&&this.onClose()}}function yt({title:t=i("common.confirmTitle"),message:a=i("common.confirmMessage"),confirmLabel:n=i("common.confirm"),cancelLabel:o=i("common.cancel"),variant:s="primary"}={}){return new Promise(r=>{var x,y,k,v;let m=!1;const p=u=>{m||(m=!0,r(u))},f=s==="danger"?"btn-danger":"btn-primary",T=new mt({title:t,size:"sm",content:`<p class="text-secondary">${e(a)}</p>`,footer:`
        <button type="button" class="btn btn-secondary" data-confirm-cancel>${e(o)}</button>
        <button type="button" class="btn ${f}" data-confirm-ok>${e(n)}</button>
      `,onClose:()=>p(!1)}).open();(y=(x=T.dialogEl)==null?void 0:x.querySelector("[data-confirm-cancel]"))==null||y.addEventListener("click",()=>{p(!1),T.close()}),(v=(k=T.dialogEl)==null?void 0:k.querySelector("[data-confirm-ok]"))==null||v.addEventListener("click",()=>{p(!0),T.close()})})}function te({title:t=i("common.reasonTitle"),description:a=i("common.reasonDescription"),label:n=i("common.reasonLabel"),placeholder:o=i("common.reasonPlaceholder"),confirmLabel:s=i("common.confirm"),minLength:r=5,variant:m="danger"}={}){return new Promise(p=>{var c,d,h,w;let f=!1;const T=L=>{f||(f=!0,p(L))},x=m==="danger"?"btn-danger":"btn-primary",y=new mt({title:t,size:"sm",content:`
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
        <button type="button" class="btn ${x}" data-reason-submit>${e(s)}</button>
      `,onClose:()=>T(null)}).open(),k=(c=y.dialogEl)==null?void 0:c.querySelector("[data-reason-form]"),v=(d=y.dialogEl)==null?void 0:d.querySelector("[data-reason-submit]"),u=(h=y.dialogEl)==null?void 0:h.querySelector("[data-reason-cancel]"),l=(w=y.dialogEl)==null?void 0:w.querySelector("#reason-modal-input"),b=()=>{if(!(k instanceof HTMLFormElement)||!(l instanceof HTMLTextAreaElement))return;const L=l.value.trim();if(ht(k),!L){rt(k,{reason:i("common.reasonRequired")}),l.focus();return}if(L.length<r){rt(k,{reason:i("common.reasonMinLength",{min:r})}),l.focus();return}T(L),y.close()};v==null||v.addEventListener("click",b),u==null||u.addEventListener("click",()=>{T(null),y.close()}),k==null||k.addEventListener("submit",L=>{L.preventDefault(),b()})})}function ka(t){const a=kt()==="en";return t?a?"Hide password":"Ẩn mật khẩu":a?"Show password":"Hiện mật khẩu"}function Gt({id:t,name:a,placeholder:n,autocomplete:o}){const s=ka(!1);return`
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
  `}function Ce(t){t&&t.addEventListener("click",a=>{const n=a.target instanceof Element?a.target.closest("[data-toggle-password]"):null;if(!n)return;const o=n.getAttribute("data-toggle-password"),s=o?t.querySelector(`#${CSS.escape(o)}`):null;if(!(s instanceof HTMLInputElement))return;const r=s.type==="password";s.type=r?"text":"password";const m=ka(r);n.setAttribute("aria-label",m),n.setAttribute("title",m),n.setAttribute("aria-pressed",String(r)),n.innerHTML=g(r?"eyeOff":"eye","icon-sm")})}function Ht(t,a,n="error"){const o=t.querySelector("[data-form-alert]");if(!o)return;if(!a){o.innerHTML="";return}const s=n==="error"?"alertCircle":"info";o.innerHTML=`
    <div class="form-alert form-alert-${e(n)}" role="alert">
      ${g(s,"icon-sm")}
      <span>${e(a)}</span>
    </div>
  `}function Tt({onSuccess:t,onSwitchToRegister:a}={}){var m,p,f;const n=new mt({title:i("auth.loginTitle"),size:"sm",closeOnBackdrop:!1,content:`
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
    `}).open(),o=(m=n.dialogEl)==null?void 0:m.querySelector("[data-login-form]"),s=(p=n.dialogEl)==null?void 0:p.querySelector("[data-login-submit]"),r=(f=n.dialogEl)==null?void 0:f.querySelector("[data-switch-register]");return Ce(o),r==null||r.addEventListener("click",()=>{n.close(),a?a():Ot({onSuccess:t})}),o==null||o.addEventListener("submit",async T=>{if(T.preventDefault(),!(o instanceof HTMLFormElement))return;ht(o),Ht(o,"");const x=new FormData(o),y=String(x.get("identifier")||"").trim(),k=String(x.get("password")||""),v=x.get("rememberMe")==="on",u={};if(y||(u.identifier="Vui lòng nhập Email, SĐT hoặc Tên đăng nhập."),k||(u.password="Vui lòng nhập mật khẩu."),Object.keys(u).length>0){rt(o,u);return}st(s,!0,"Đang đăng nhập...");try{const{data:l,message:b}=await j.post("/auth/login",{identifier:y,password:k,rememberMe:v},{skipAuth:!0});Se(l.accessToken,l.user),V.success(b||"Đăng nhập thành công."),n.close(),t&&t(l.user)}catch(l){l instanceof ft&&l.errors&&rt(o,l.errors),Ht(o,(l==null?void 0:l.message)||"Đăng nhập thất bại. Vui lòng thử lại.")}finally{st(s,!1)}}),n}function Ot({defaultRole:t=H.SEEKER,onSuccess:a,onSwitchToLogin:n}={}){var y,k,v,u,l,b,c;let o=t===H.EMPLOYER?H.EMPLOYER:H.SEEKER;const s=new mt({title:"Đăng ký tài khoản JobWeb",size:"md",closeOnBackdrop:!1,content:`
      <form data-register-form novalidate>
        <div data-form-alert></div>

        <div class="form-group mb-2">
          <span class="form-label">Bạn là<span class="form-required">*</span></span>
        </div>
        <div class="role-switch-grid" data-role-switch>
          <label class="role-switch-card ${o===H.SEEKER?"is-selected":""}" data-role-card="SEEKER">
            <input type="radio" name="role" value="SEEKER" ${o===H.SEEKER?"checked":""} />
            ${g("user","icon-sm")}
            <div>
              <div class="role-switch-title">Ứng viên</div>
              <div class="role-switch-sub">Tìm việc, tạo CV &amp; ứng tuyển</div>
            </div>
          </label>
          <label class="role-switch-card ${o===H.EMPLOYER?"is-selected":""}" data-role-card="EMPLOYER">
            <input type="radio" name="role" value="EMPLOYER" ${o===H.EMPLOYER?"checked":""} />
            ${g("building","icon-sm")}
            <div>
              <div class="role-switch-title">Nhà tuyển dụng</div>
              <div class="role-switch-sub">Đăng tin &amp; quản lý ứng viên</div>
            </div>
          </label>
        </div>

        <div class="form-group" data-employer-only style="${o===H.EMPLOYER?"":"display:none"}">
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
              ${o===H.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'}
            </label>
            <input
              id="reg-fullname"
              name="fullName"
              type="text"
              class="form-control"
              placeholder="${o===H.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"}"
            />
            <span class="form-error" data-error-for="fullName"></span>
          </div>

          <div class="form-group" data-employer-only style="${o===H.EMPLOYER?"":"display:none"}">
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
    `}).open(),r=(y=s.dialogEl)==null?void 0:y.querySelector("[data-register-form]"),m=(k=s.dialogEl)==null?void 0:k.querySelector("[data-register-submit]"),p=(v=s.dialogEl)==null?void 0:v.querySelector("[data-switch-login]"),f=(u=s.dialogEl)==null?void 0:u.querySelector("[data-fullname-label]"),T=(l=s.dialogEl)==null?void 0:l.querySelector("#reg-fullname");Ce(r);const x=d=>{var h,w;o=d,(h=s.dialogEl)==null||h.querySelectorAll("[data-role-card]").forEach(L=>{L.classList.toggle("is-selected",L.getAttribute("data-role-card")===d)}),(w=s.dialogEl)==null||w.querySelectorAll("[data-employer-only]").forEach(L=>{L instanceof HTMLElement&&(L.style.display=d===H.EMPLOYER?"":"none")}),f&&(f.innerHTML=d===H.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'),T instanceof HTMLInputElement&&(T.placeholder=d===H.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"),r instanceof HTMLFormElement&&(ht(r),Ht(r,""))};return(c=(b=s.dialogEl)==null?void 0:b.querySelector("[data-role-switch]"))==null||c.addEventListener("change",d=>{const h=d.target;h instanceof HTMLInputElement&&h.name==="role"&&x(h.value===H.EMPLOYER?H.EMPLOYER:H.SEEKER)}),p==null||p.addEventListener("click",()=>{s.close(),n?n():Tt({onSuccess:a})}),r==null||r.addEventListener("submit",async d=>{if(d.preventDefault(),!(r instanceof HTMLFormElement))return;ht(r),Ht(r,"");const h=new FormData(r),w={role:o,username:String(h.get("username")||"").trim(),email:String(h.get("email")||"").trim(),phone:String(h.get("phone")||"").trim(),password:String(h.get("password")||""),fullName:String(h.get("fullName")||"").trim(),companyName:String(h.get("companyName")||"").trim(),taxCode:String(h.get("taxCode")||"").trim()},L=String(h.get("confirmPassword")||""),E={};if(o===H.SEEKER&&!w.fullName&&(E.fullName="Vui lòng nhập họ và tên."),o===H.EMPLOYER&&(w.companyName||(E.companyName="Vui lòng nhập tên doanh nghiệp."),w.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(w.taxCode)||(E.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):E.taxCode="Vui lòng nhập mã số thuế doanh nghiệp."),(!w.username||w.username.length<3)&&(E.username="Tên đăng nhập tối thiểu 3 ký tự."),(!w.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w.email))&&(E.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(w.phone)||(E.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),w.password.length<6&&(E.password="Mật khẩu phải có ít nhất 6 ký tự."),L!==w.password&&(E.confirmPassword="Xác nhận mật khẩu không khớp."),Object.keys(E).length>0){rt(r,E);return}st(m,!0,"Đang tạo tài khoản...");try{const{data:S}=await j.post("/auth/register",w,{skipAuth:!0});Se(S.accessToken,S.user),V.success(o===H.EMPLOYER?"Đăng ký Nhà tuyển dụng thành công. Hồ sơ doanh nghiệp đang ở trạng thái Chờ xác minh.":"Đăng ký tài khoản Ứng viên thành công."),s.close(),a&&a(S.user)}catch(S){S instanceof ft&&S.errors&&rt(r,S.errors),Ht(r,(S==null?void 0:S.message)||"Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.")}finally{st(m,!1)}}),s}function lt(){var o,s;const t=new mt({title:"Đổi mật khẩu",size:"sm",closeOnBackdrop:!1,content:`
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
    `}).open(),a=(o=t.dialogEl)==null?void 0:o.querySelector("[data-password-form]"),n=(s=t.dialogEl)==null?void 0:s.querySelector("[data-password-submit]");return Ce(a),a==null||a.addEventListener("submit",async r=>{if(r.preventDefault(),!(a instanceof HTMLFormElement))return;ht(a),Ht(a,"");const m=new FormData(a),p=String(m.get("currentPassword")||""),f=String(m.get("newPassword")||""),T=String(m.get("confirmPassword")||""),x={};if(p||(x.currentPassword="Vui lòng nhập mật khẩu hiện tại."),f.length<6&&(x.newPassword="Mật khẩu mới phải có ít nhất 6 ký tự."),T!==f&&(x.confirmPassword="Xác nhận mật khẩu mới không khớp."),Object.keys(x).length>0){rt(a,x);return}st(n,!0,"Đang cập nhật...");try{const{message:y}=await j.put("/auth/password",{currentPassword:p,newPassword:f,confirmPassword:T});V.success(y||"Đổi mật khẩu thành công."),t.close()}catch(y){y instanceof ft&&y.errors&&rt(a,y.errors),Ht(a,(y==null?void 0:y.message)||"Không thể đổi mật khẩu. Vui lòng thử lại.")}finally{st(n,!1)}}),t}async function pt(t){try{await j.post("/auth/logout",null,{skipAuth:!0})}catch{}Le(),V.success(i("auth.logoutSuccess")),t&&t("/",{replace:!0})}async function Ta(t){try{await j.post("/auth/logout",null,{skipAuth:!0})}catch{}Le(),t&&t("/",{replace:!0}),Tt({onSuccess:a=>Bt(a,t)})}function Bt(t,a){const n=va(t==null?void 0:t.role);a(n,{replace:!0})}function ln(t){const a=[{path:"/",label:i("nav.jobs"),iconName:"briefcase"}];return t===H.EMPLOYER?[...a,{path:"/employer/jobs",label:i("nav.employerWorkspace"),iconName:"building"}]:t===H.ADMIN?[...a,{path:"/admin/stats",label:i("nav.adminWorkspace"),iconName:"shield"}]:a}function qe(t=""){const a=kt();return`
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
  `}function Ut(t,{activePath:a="/",content:n="",onOpenLogin:o,onOpenRegister:s,onOpenChangePassword:r,onLogout:m,onNavigate:p}={}){const{user:f,role:T,isAuthenticated:x}=ot(),y=ln(T);t.innerHTML=`
    <div class="portal-shell">
      <header class="portal-topbar">
        <div class="portal-topbar-inner">
          <div class="flex items-center">
            <a href="#/" class="brand-link" data-nav-link="/">
              <span class="brand-mark">${g("briefcase","icon-sm")}</span>
              <span>JobWeb</span>
            </a>

            <nav class="portal-nav" aria-label="${e(i("nav.mainAria"))}">
              ${y.map(d=>`
                <a
                  href="#${e(d.path)}"
                  class="portal-nav-link ${a===d.path?"is-active":""}"
                  data-nav-link="${e(d.path)}"
                >
                  ${g(d.iconName,"icon-sm")}
                  <span>${e(d.label)}</span>
                </a>
              `).join("")}
            </nav>
          </div>

          <div class="portal-actions">
            <div class="portal-actions-desktop flex items-center gap-2">
              ${x?`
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
                ${ya({user:f,role:T,activePath:a})}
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
          ${y.map(d=>`
            <a
              href="#${e(d.path)}"
              class="portal-nav-link ${a===d.path?"is-active":""}"
              data-nav-link="${e(d.path)}"
            >
              ${g(d.iconName,"icon-sm")}
              <span>${e(d.label)}</span>
            </a>
          `).join("")}
        </div>
        <div class="mt-4 flex-col gap-2">
          ${qe("w-full justify-center")}
          ${x?an({user:f,role:T,activePath:a}):`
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
  `;const k=t.querySelector("[data-portal-mobile-toggle]"),v=t.querySelector("[data-portal-drawer]"),u=d=>{!v||!k||(v.classList.toggle("is-open",d),v.setAttribute("aria-hidden",String(!d)),k.setAttribute("aria-expanded",String(d)),k.innerHTML=g(d?"x":"menu"))},l=d=>{const h=d.target instanceof Element?d.target:null;if(!h)return;if(h.closest("[data-lang-toggle]")){u(!1),oa();return}if(h.closest("[data-portal-mobile-toggle]")){const S=v==null?void 0:v.classList.contains("is-open");u(!S);return}const w=h.closest("[data-nav-link]");if(w){u(!1);const S=w.getAttribute("data-nav-link");S&&p&&(d.preventDefault(),p(S));return}const L=h.closest("[data-portal-action]");if(!L)return;const E=L.getAttribute("data-portal-action");if(u(!1),E==="notifications"){pe({onNavigate:p});return}E==="login"&&o&&o(),E==="register"&&s&&s(),E==="change-password"&&r&&r(),E==="logout"&&m&&m()},b=d=>{d.key==="Escape"&&(v!=null&&v.classList.contains("is-open"))&&u(!1)};t.addEventListener("click",l),document.addEventListener("keydown",b);const c=x?$a(t,{onNavigate:p,onOpenNotifications:()=>pe({onNavigate:p}),onOpenChangePassword:r,onSwitchAccount:()=>Ta(p),onLogout:m,onBeforeAction:()=>u(!1)}):()=>{};return x&&xa(),{mainEl:t.querySelector("#portal-main"),cleanup:()=>{c(),Rt(),t.removeEventListener("click",l),document.removeEventListener("keydown",b)}}}function cn(){return[{section:i("nav.employerSectionRecruitment"),items:[{path:"/employer/jobs",label:i("nav.employerJobs"),iconName:"briefcase"},{path:"/employer/candidates",label:i("nav.employerCandidates"),iconName:"users"},{path:"/employer/talents",label:i("nav.employerTalents"),iconName:"search"}]},{section:i("nav.employerSectionCompany"),items:[{path:"/employer/company",label:i("nav.employerCompany"),iconName:"building"},{path:"/trash",label:i("nav.trash30"),iconName:"trash"}]}]}function dn(){return[{section:i("nav.adminSectionAnalytics"),items:[{path:"/admin/stats",label:i("nav.adminStats"),iconName:"barChart"},{path:"/admin/logs",label:i("nav.adminLogs"),iconName:"activity"}]},{section:i("nav.adminSectionGovernance"),items:[{path:"/admin/moderation",label:i("nav.adminModeration"),iconName:"clipboardList"},{path:"/admin/users",label:i("nav.adminUsers"),iconName:"users"},{path:"/admin/employers",label:i("nav.adminEmployers"),iconName:"building"},{path:"/admin/categories",label:i("nav.adminCategories"),iconName:"layers"},{path:"/trash",label:i("nav.trash30"),iconName:"trash"}]}]}function wt(t,{workspaceType:a,pageTitle:n="Bảng điều khiển",activePath:o="/",content:s="",onNavigate:r,onOpenChangePassword:m,onLogout:p}={}){const{user:f,role:T}=ot(),x=a||(T===H.ADMIN?H.ADMIN:H.EMPLOYER),y=x===H.ADMIN?dn():cn(),k=x===H.ADMIN?i("roles.ADMIN"):i("roles.EMPLOYER");((f==null?void 0:f.fullName)||(f==null?void 0:f.username)||(x===H.ADMIN?"Admin Demo":"HR Demo")).trim().split(/\s+/).slice(0,2).map(E=>E[0]).join("").toUpperCase();const u=kt();t.innerHTML=`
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
          ${y.map(E=>`
            <div>
              <div class="sidebar-section-label">${e(E.section)}</div>
              <nav class="sidebar-nav">
                ${E.items.map(S=>`
                  <a
                    href="#${e(S.path)}"
                    class="sidebar-nav-link ${o===S.path?"is-active":""}"
                    data-nav-link="${e(S.path)}"
                  >
                    ${g(S.iconName,"icon-sm")}
                    <span>${e(S.label)}</span>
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
          ${m?`
            <button type="button" class="btn btn-ghost btn-sm w-full" data-ws-change-password>
              ${g("key","icon-sm")}
              <span>${e(i("nav.changePassword"))}</span>
            </button>
          `:""}
          ${p?`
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
            <span class="badge badge-blue">${e(k)}</span>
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
            ${ya({user:f,role:x,activePath:o})}
            <button
              type="button"
              class="lang-switch-btn"
              data-lang-toggle
              aria-label="${e(i("common.switchLanguage"))}"
              title="${e(i("common.switchLanguage"))}"
            >
              ${na(u)}
              <span>${e(i("common.langCode"))}</span>
            </button>
          </div>
        </header>

        <main class="workspace-main" id="workspace-main">${s}</main>
      </div>
    </div>
  `;const l=t.querySelector("[data-ws-sidebar]"),b=t.querySelector("[data-ws-backdrop]"),c=t.querySelector("[data-ws-open]"),d=E=>{l==null||l.classList.toggle("is-open",E),b==null||b.classList.toggle("is-open",E),c==null||c.setAttribute("aria-expanded",String(E)),document.body.style.overflow=E?"hidden":""},h=E=>{const S=E.target instanceof Element?E.target:null;if(!S)return;if(S.closest("[data-lang-toggle]")){d(!1),oa();return}if(S.closest("[data-ws-open]")){d(!0);return}if(S.closest("[data-ws-close]")||S.closest("[data-ws-backdrop]")){d(!1);return}const $=S.closest("[data-nav-link]");if($){d(!1);const R=$.getAttribute("data-nav-link");R&&r&&(E.preventDefault(),r(R));return}if(S.closest('[data-ws-action="notifications"]')){d(!1),pe({onNavigate:r});return}if(S.closest("[data-ws-change-password]")&&m){d(!1),m();return}S.closest("[data-ws-logout]")&&p&&(d(!1),p())},w=E=>{E.key==="Escape"&&(l!=null&&l.classList.contains("is-open"))&&d(!1)};t.addEventListener("click",h),document.addEventListener("keydown",w);const L=$a(t,{onNavigate:r,onOpenNotifications:()=>pe({onNavigate:r}),onOpenChangePassword:m,onSwitchAccount:()=>Ta(r),onLogout:p,onBeforeAction:()=>d(!1)});return xa(),{mainEl:t.querySelector("#workspace-main"),cleanup:()=>{L(),Rt(),document.body.style.overflow="",t.removeEventListener("click",h),document.removeEventListener("keydown",w)}}}const pn=3*1024*1024,un=["image/jpeg","image/png","image/webp"];function mn(t){return t?t.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function hn({appRoot:t,navigate:a}){let n=null,o=null,s=null,r=!1;const m=()=>{s&&(URL.revokeObjectURL(s),s=null)},{mainEl:p,cleanup:f}=Ut(t,{activePath:"/seeker/profile",onNavigate:c=>a(c),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
        ${tt({variant:"cards",count:2})}
      </div>
    `}),T=_("#seeker-profile-body",p),x=()=>{if(!T||!n)return;const c=s||n.avatarUrl,d=c?`<img src="${e(c)}" alt="Ảnh đại diện của ${e(n.fullName)}" />`:`<span>${e(mn(n.fullName||n.username))}</span>`;T.innerHTML=`
      <div class="profile-layout">
        <aside class="card">
          <div class="card-body avatar-upload-box">
            <div class="avatar-preview-frame" data-avatar-preview>
              ${d}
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
    `},y=async()=>{if(T){T.innerHTML=tt({variant:"cards",count:2});try{const{data:c}=await j.get("/seeker/profile");if(r)return;n=c,x()}catch(c){if(r)return;T.innerHTML=dt({title:"Không thể tải hồ sơ cá nhân",message:(c==null?void 0:c.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-profile"})}}},k=c=>{var w;const d=(w=c.files)==null?void 0:w[0];if(!d)return;if(!un.includes(d.type)){V.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),c.value="";return}if(d.size>pn){V.error("Kích thước ảnh không được vượt quá 3MB."),c.value="";return}m(),o=d,s=URL.createObjectURL(d);const h=p==null?void 0:p.querySelector("[data-avatar-preview]");h&&(h.innerHTML=`<img src="${e(s)}" alt="Xem trước ảnh đại diện" />`),V.info('Đã xem trước ảnh đại diện. Bấm "Lưu thay đổi" để tải lên.')},v=async c=>{ht(c);const d=c.querySelector("[data-form-alert]");d&&(d.innerHTML="");const h=new FormData(c),w={fullName:String(h.get("fullName")||"").trim(),email:String(h.get("email")||"").trim(),phone:String(h.get("phone")||"").trim(),dob:String(h.get("dob")||"").trim()||null,gender:String(h.get("gender")||"").trim()||null,address:String(h.get("address")||"").trim()||null,educationSummary:String(h.get("educationSummary")||"").trim()||null,experienceSummary:String(h.get("experienceSummary")||"").trim()||null},L={};if(w.fullName||(L.fullName="Vui lòng nhập họ và tên."),(!w.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w.email))&&(L.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(w.phone)||(L.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),Object.keys(L).length>0){rt(c,L);return}const E=c.querySelector("[data-profile-submit]");st(E,!0,"Đang lưu...");try{const{data:S}=await j.put("/seeker/profile",w);let $=S;if(o){const R=new FormData;R.append("file",o);const{data:U}=await j.post("/seeker/profile/avatar",R);$=U,o=null,m()}n=$,ga({fullName:$.fullName,email:$.email,phone:$.phone,avatarUrl:$.avatarUrl}),V.success("Cập nhật hồ sơ cá nhân thành công."),x()}catch(S){S instanceof ft&&S.errors&&rt(c,S.errors),d&&(d.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${g("alertCircle","icon-sm")}
            <span>${e((S==null?void 0:S.message)||"Cập nhật hồ sơ thất bại.")}</span>
          </div>
        `)}finally{st(E,!1)}},u=nt(p,"click",'[data-profile-action="change-password"], [data-action="retry-profile"]',(c,d)=>{d.getAttribute("data-action")==="retry-profile"?y():lt()}),l=c=>{const d=c.target;d instanceof HTMLInputElement&&d.hasAttribute("data-avatar-input")&&k(d)},b=c=>{const d=c.target;d instanceof HTMLFormElement&&d.hasAttribute("data-seeker-profile-form")&&(c.preventDefault(),v(d))};return p==null||p.addEventListener("change",l),p==null||p.addEventListener("submit",b),y(),()=>{r=!0,m(),u(),p==null||p.removeEventListener("change",l),p==null||p.removeEventListener("submit",b),f()}}const ee=Object.freeze([{code:"t0",nameKey:"cv.tplBasic",descKey:"cv.tplBasicDesc",name:"Cơ bản",swatch:"#1d4ed8",desc:"Cổ điển, rõ ràng"},{code:"t1",nameKey:"cv.tplVibrant",descKey:"cv.tplVibrantDesc",name:"Rực rỡ",swatch:"#0284c7",desc:"Banner xanh nổi bật"},{code:"t2",nameKey:"cv.tplNature",descKey:"cv.tplNatureDesc",name:"Thiên nhiên",swatch:"#059669",desc:"2 cột thanh mát"},{code:"t3",nameKey:"cv.tplElegant",descKey:"cv.tplElegantDesc",name:"Thanh lịch",swatch:"#0f172a",desc:"Tối giản, tinh tế"}]);function wa(t){const a=ee.find(n=>n.code===t)||ee[0];return i(a.nameKey)}function Ea(t){return!t||!String(t).trim()?"":e(String(t).trim()).replace(/\r?\n/g,"<br />")}function gn(t){return t?String(t).trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"CV"}function vn(t){if(!t)return"";const a=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(t));if(!a)return String(t);const[,n,o,s]=a;return kt()==="en"?`${o}/${s}/${n}`:`${s}/${o}/${n}`}function he(t){const a=St(t==null?void 0:t.avatarUrl);return a?`
      <div class="cv-avatar-frame">
        <img src="${e(a)}" alt="${e((t==null?void 0:t.fullName)||"Avatar")}" class="cv-avatar-img" />
      </div>
    `:`<div class="cv-avatar-frame" aria-hidden="true">${e(gn(t==null?void 0:t.fullName))}</div>`}function ge(t,a=!1){const n=[];return t!=null&&t.email&&n.push(`<span class="cv-sheet-contact-item">${g("mail","icon-sm")}<span>${e(t.email)}</span></span>`),t!=null&&t.phone&&n.push(`<span class="cv-sheet-contact-item">${g("phone","icon-sm")}<span>${e(t.phone)}</span></span>`),t!=null&&t.address&&n.push(`<span class="cv-sheet-contact-item">${g("mapPin","icon-sm")}<span>${e(t.address)}</span></span>`),t!=null&&t.gender&&n.push(`<span class="cv-sheet-contact-item">${g("user","icon-sm")}<span>${e(Mt(t.gender))}</span></span>`),t!=null&&t.dob&&n.push(`<span class="cv-sheet-contact-item">${g("calendar","icon-sm")}<span>${e(vn(t.dob))}</span></span>`),n.length===0?"":`<div class="${a?"cv-aside-contact":"cv-sheet-contact"}">${n.join("")}</div>`}function Be(t,a=!1){const n=Array.isArray(t)?t.filter(s=>s&&s.name):[];if(n.length===0)return"";const o=n.map(s=>{const r=Math.max(0,Math.min(100,Number(s.level)||0));return`
        <div class="cv-skill-item">
          <div class="cv-skill-label">
            <span>${e(s.name)}</span>
            <span>${e(r)}%</span>
          </div>
          <div class="cv-skill-track">
            <div class="cv-skill-bar" style="width: ${r}%"></div>
          </div>
        </div>
      `}).join("");return a?`<div class="flex-col gap-3">${o}</div>`:`<div class="cv-skills-grid">${o}</div>`}function Ue(t){const a=Array.isArray(t)?t.filter(n=>n&&(n.company||n.role)):[];return a.length===0?"":`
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
  `}function je(t){const a=Array.isArray(t)?t.filter(n=>n&&n.school):[];return a.length===0?"":`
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
  `}function Je(t){return!t||!String(t).trim()?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${e(i("cv.secObjective"))}</h3>
      <div class="cv-entry-desc">${Ea(t)}</div>
    </section>
  `}function Fe(t={},a="t0"){const n=ee.some(p=>p.code===a)?a:"t0",o=(t==null?void 0:t.fullName)||"Chưa cập nhật họ tên",s=(t==null?void 0:t.headline)||"",r=Array.isArray(t==null?void 0:t.skills)?t.skills:[];if(n==="t2")return`
      <article class="cv-sheet cv-tpl-t2">
        <aside class="cv-aside">
          <div class="cv-aside-avatar-wrap">
            ${he(t)}
          </div>
          <div>
            <h2 class="cv-name">${e(o)}</h2>
            ${s?`<div class="cv-headline">${e(s)}</div>`:""}
          </div>
          <div>
            <div class="cv-aside-title">${e(i("cv.secContact"))}</div>
            ${ge(t,!0)||`<div class="text-xs">${e(i("common.notUpdated"))}</div>`}
          </div>
          ${r.length>0?`<div>
                  <div class="cv-aside-title">${e(i("cv.secSkillsShort"))}</div>
                  ${Be(r,!0)}
                </div>`:""}
        </aside>
        <div class="cv-main-col">
          ${Je(t==null?void 0:t.objective)}
          ${Ue(t==null?void 0:t.experience)}
          ${je(t==null?void 0:t.education)}
        </div>
      </article>
    `;const m=n==="t3"?`
        <header class="cv-sheet-header">
          ${he(t)}
          <h2 class="cv-name">${e(o)}</h2>
          ${s?`<div class="cv-headline">${e(s)}</div>`:""}
          ${ge(t,!1)}
        </header>
      `:`
        <header class="cv-sheet-header">
          <div class="cv-sheet-header-row">
            ${he(t)}
            <div class="cv-sheet-header-info">
              <h2 class="cv-name">${e(o)}</h2>
              ${s?`<div class="cv-headline">${e(s)}</div>`:""}
              ${ge(t,!1)}
            </div>
          </div>
        </header>
      `;return`
    <article class="cv-sheet cv-tpl-${e(n)}">
      ${m}
      <div class="cv-sheet-body">
        ${Je(t==null?void 0:t.objective)}
        ${Ue(t==null?void 0:t.experience)}
        ${je(t==null?void 0:t.education)}
        ${r.length>0?`<section class="cv-sec">
                <h3 class="cv-sec-title">${e(i("cv.secSkills"))}</h3>
                ${Be(r,!1)}
              </section>`:""}
      </div>
    </article>
  `}function Ae(t,{onSaveTemplate:a}={}){var y,k,v;let n=(t==null?void 0:t.templateCode)||"t0",o=n,s=null;const r=()=>ee.map(u=>`
      <button
        type="button"
        class="cv-template-pill ${u.code===n?"is-active":""}"
        data-cv-tpl="${e(u.code)}"
      >
        <span class="cv-swatch" style="background-color: ${e(u.swatch)}"></span>
        <span>${e(u.name)}</span>
      </button>
    `).join(""),m=new mt({title:`Xem trước CV — ${(t==null?void 0:t.title)||"CV trực tuyến"}`,size:"xl",content:`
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
    `,onClose:()=>{s&&s()}}).open(),p=(y=m.dialogEl)==null?void 0:y.querySelector("[data-cv-tpl-bar]"),f=(k=m.dialogEl)==null?void 0:k.querySelector("[data-cv-stage]"),T=(v=m.dialogEl)==null?void 0:v.querySelector('[data-cv-preview-action="save-tpl"]'),x=()=>{p&&(p.innerHTML=r()),f&&(f.innerHTML=Fe((t==null?void 0:t.content)||{},n)),T instanceof HTMLElement&&(T.hidden=n===o)};return m.dialogEl&&(s=nt(m.dialogEl,"click","[data-cv-tpl], [data-cv-preview-action]",async(u,l)=>{const b=l.getAttribute("data-cv-tpl");if(b){n=b,x();return}const c=l.getAttribute("data-cv-preview-action");if(c==="print"){document.body.classList.add("is-printing-cv");const d=()=>{document.body.classList.remove("is-printing-cv"),window.removeEventListener("afterprint",d)};window.addEventListener("afterprint",d);try{window.print()}finally{setTimeout(d,300)}return}if(c==="save-tpl"&&typeof a=="function"){const d=l instanceof HTMLButtonElement?l:null;st(d,!0,"Đang lưu...");try{await a(n),o=n,x(),V.success(`Đã áp dụng mẫu "${wa(n)}" cho CV.`)}catch(h){V.error((h==null?void 0:h.message)||"Không thể lưu mẫu CV.")}finally{st(d,!1)}}})),m}function At(t,a){const n=Number(t),o=Number(a);if(!Number.isFinite(n)&&!Number.isFinite(o))return i("common.negotiable");const s=r=>{const m=r/1e6;return Number.isInteger(m)?String(m):m.toFixed(1).replace(/\.0$/,"")};return n>0&&o>0?n===o?i("common.salarySingle",{val:s(n)}):i("common.salaryRange",{min:s(n),max:s(o)}):n>0?i("common.salaryFrom",{min:s(n)}):o>0?i("common.salaryTo",{max:s(o)}):i("common.negotiable")}function bt(t){if(!t)return"—";const n=String(t).slice(0,10).split("-");if(n.length!==3)return String(t);if(kt()==="en"){const o=new Date(Number(n[0]),Number(n[1])-1,Number(n[2]));if(!Number.isNaN(o.getTime()))return new Intl.DateTimeFormat("en-US",{month:"short",day:"2-digit",year:"numeric"}).format(o)}return`${n[2]}/${n[1]}/${n[0]}`}function bn(t){return t?(String(t).replace(/^(công ty|cty|tnhh|cổ phần|cp|tập đoàn)\s+/i,"").trim()||String(t)).split(/\s+/).filter(Boolean).slice(0,2).map(o=>o[0]).join("").toUpperCase():"DN"}function qt({logoUrl:t,companyName:a,large:n=!1}={}){const o=n?"company-logo-box is-lg":"company-logo-box";return t?`<div class="${o}"><img src="${e(t)}" alt="Logo ${e(a||"Doanh nghiệp")}" loading="lazy" /></div>`:`<div class="${o}" aria-hidden="true">${e(bn(a))}</div>`}function de(t){return!t||!String(t).trim()?'<span class="text-muted">Chưa cập nhật thông tin.</span>':e(String(t).trim()).replace(/\r?\n/g,"<br />")}function Sa(t){if(!t)return null;const a=String(t).trim();return/^https?:\/\//i.test(a)?a:null}async function fn(t){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}try{const a=document.createElement("textarea");a.value=t,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const n=document.execCommand("copy");return a.remove(),n}catch{return!1}}const yn=5*1024*1024,$n=3*1024*1024,xn=["image/jpeg","image/png","image/webp"],kn=["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"];function Tn(t){return t?String(t).trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"CV"}function Ke(t={}){return`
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
  `}function Ge(t={}){return`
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
  `}function We(t={name:"",level:80}){const a=Number.isFinite(Number(t.level))?Math.max(0,Math.min(100,Number(t.level))):80;return`
    <div class="cv-repeater-item" data-skill-row>
      <div class="cv-skill-row">
        <input type="text" class="form-control" data-field="name" maxlength="100" value="${e(t.name||"")}" placeholder="Tên kỹ năng (VD: Java / Spring Boot)" />
        <input type="number" class="form-control" data-field="level" min="0" max="100" value="${e(a)}" aria-label="Mức độ thành thạo (%)" />
        <button type="button" class="btn btn-ghost btn-icon text-danger" data-remove-row aria-label="Xóa kỹ năng">
          ${g("trash","icon-sm")}
        </button>
      </div>
    </div>
  `}function wn(t){var s,r;const a=t.cvType==="ONLINE",n=wa(t.templateCode),o=a?St((s=t.content)==null?void 0:s.avatarUrl):"";return`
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
                ${St(t.fileUrl)?`<a href="${e(St(t.fileUrl))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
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
  `}function En({appRoot:t,query:a,navigate:n}){let o=!1,s=[];const{mainEl:r,cleanup:m}=Ut(t,{activePath:"/seeker/cvs",onNavigate:v=>n(v),onOpenChangePassword:()=>lt(),onLogout:()=>pt(n),content:`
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
        ${tt({variant:"cards",count:4})}
      </div>
    `}),p=_("#seeker-cvs-body",r),f=()=>{if(p){if(s.length===0){p.innerHTML=Lt({iconName:"fileText",title:"Bạn chưa có CV nào",description:"Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.",ctaLabel:"Tạo CV trực tuyến ngay",ctaAction:"open-create"});return}p.innerHTML=`<div class="cv-grid">${s.map(wn).join("")}</div>`}},T=async()=>{if(p){p.innerHTML=tt({variant:"cards",count:4});try{const{data:v}=await j.get("/seeker/cvs");if(o)return;s=Array.isArray(v)?v:[],f()}catch(v){if(o)return;p.innerHTML=dt({title:"Không thể tải danh sách CV",message:(v==null?void 0:v.message)||"Đã xảy ra lỗi khi tải danh sách CV của bạn.",retryAction:"retry-cvs"})}}},x=async(v=null)=>{var P,W,at,et,M,B,K;const u=!!v,{user:l}=ot();let b=null;if(!u){try{const G=await j.get("/seeker/profile");b=(G==null?void 0:G.data)||null}catch{b=null}if(o)return}const c=(v==null?void 0:v.content)||{fullName:(b==null?void 0:b.fullName)||(l==null?void 0:l.fullName)||"",headline:"",email:(b==null?void 0:b.email)||(l==null?void 0:l.email)||"",phone:(b==null?void 0:b.phone)||(l==null?void 0:l.phone)||"",address:(b==null?void 0:b.address)||"",avatarUrl:(b==null?void 0:b.avatarUrl)||"",gender:(b==null?void 0:b.gender)||"",dob:(b==null?void 0:b.dob)||"",objective:"",education:[{}],experience:[{}],skills:[{name:"",level:80}]},d=new Date().toLocaleDateString("en-CA");let h=St(c.avatarUrl)||"",w=null,L=null;const E=()=>{L&&(URL.revokeObjectURL(L),L=null)},S=(G,Z)=>G?`<img src="${e(G)}" alt="${e(Z||"Avatar")}" />`:`<span>${e(Tn(Z))}</span>`,$=c.gender||"",R=c.dob?String(c.dob).slice(0,10):"",U=new mt({title:u?"Chỉnh sửa CV trực tuyến":"Tạo CV trực tuyến mới",size:"lg",closeOnBackdrop:!1,content:`
        <form data-online-cv-form novalidate>
          <div data-form-alert></div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-title">Tiêu đề CV<span class="form-required">*</span></label>
              <input id="cv-title" name="title" type="text" class="form-control" maxlength="180" value="${e((v==null?void 0:v.title)||"")}" placeholder="VD: CV Java Backend Developer" required />
              <span class="form-error" data-error-for="title"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-template">Mẫu hiển thị A4<span class="form-required">*</span></label>
              <select id="cv-template" name="templateCode" class="form-select">
                ${ee.map(G=>`<option value="${e(G.code)}" ${((v==null?void 0:v.templateCode)||"t0")===G.code?"selected":""}>${e(G.name)} — ${e(G.desc)}</option>`).join("")}
              </select>
              <span class="form-error" data-error-for="templateCode"></span>
            </div>
          </div>

          <div class="form-group">
            <span class="form-label">${e(i("cv.avatarLabel"))}</span>
            <div class="cv-avatar-editor">
              <div class="cv-avatar-editor-preview" data-cv-avatar-preview>
                ${S(h,c.fullName)}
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
              <input id="cv-fullname" name="fullName" type="text" class="form-control" maxlength="120" value="${e(c.fullName||"")}" required />
              <span class="form-error" data-error-for="fullName"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-headline">Vị trí mong muốn</label>
              <input id="cv-headline" name="headline" type="text" class="form-control" maxlength="120" value="${e(c.headline||"")}" placeholder="VD: Full-Stack Engineer" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-gender">${e(i("cv.genderLabel"))}</label>
              <select id="cv-gender" name="gender" class="form-select">
                <option value="">${e(i("cv.genderPlaceholder"))}</option>
                <option value="Nam" ${$==="Nam"?"selected":""}>${e(Mt("Nam"))}</option>
                <option value="Nữ" ${$==="Nữ"?"selected":""}>${e(Mt("Nữ"))}</option>
                <option value="Khác" ${$==="Khác"?"selected":""}>${e(Mt("Khác"))}</option>
              </select>
              <span class="form-error" data-error-for="gender"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-dob">${e(i("cv.dobLabel"))}</label>
              <input id="cv-dob" name="dob" type="date" class="form-control" max="${e(d)}" value="${e(R)}" />
              <span class="form-error" data-error-for="dob"></span>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-email">Email liên hệ<span class="form-required">*</span></label>
              <input id="cv-email" name="email" type="email" class="form-control" maxlength="120" value="${e(c.email||"")}" required />
              <span class="form-error" data-error-for="email"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-phone">Số điện thoại</label>
              <input id="cv-phone" name="phone" type="tel" class="form-control" maxlength="20" value="${e(c.phone||"")}" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-address">Địa chỉ</label>
            <input id="cv-address" name="address" type="text" class="form-control" maxlength="255" value="${e(c.address||"")}" placeholder="VD: Cầu Giấy, Hà Nội" />
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-objective">Mục tiêu nghề nghiệp</label>
            <textarea id="cv-objective" name="objective" class="form-textarea" maxlength="2000" placeholder="Tóm tắt định hướng phát triển và giá trị bạn mang lại...">${e(c.objective||"")}</textarea>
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
              ${(c.education&&c.education.length>0?c.education:[{}]).map(Ke).join("")}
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
              ${(c.experience&&c.experience.length>0?c.experience:[{}]).map(Ge).join("")}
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
              ${(c.skills&&c.skills.length>0?c.skills:[{name:"",level:80}]).map(We).join("")}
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
      `}).open(),I=(P=U.dialogEl)==null?void 0:P.querySelector("[data-online-cv-form]"),J=(W=U.dialogEl)==null?void 0:W.querySelector("[data-form-alert]"),D=(at=U.dialogEl)==null?void 0:at.querySelector("[data-cv-submit]"),C=(et=U.dialogEl)==null?void 0:et.querySelector("#cv-avatar-input"),A=(M=U.dialogEl)==null?void 0:M.querySelector("[data-cv-avatar-preview]"),O=(B=U.dialogEl)==null?void 0:B.querySelector("[data-cv-avatar-remove]"),F=(K=U.dialogEl)==null?void 0:K.querySelector("[data-cv-avatar-hint]"),Y=G=>{var Q,$t,Dt;const Z=($t=(Q=G.target)==null?void 0:Q.files)==null?void 0:$t[0];if(Z){if(!xn.includes(Z.type)){V.error(i("cv.avatarTypeError")),G.target.value="";return}if(Z.size>$n){V.error(i("cv.avatarSizeError")),G.target.value="";return}E(),w=Z,L=URL.createObjectURL(Z),A&&(A.innerHTML=S(L,((Dt=I==null?void 0:I.querySelector("#cv-fullname"))==null?void 0:Dt.value)||c.fullName)),O==null||O.classList.remove("hidden"),F&&(F.textContent=i("cv.avatarPending"))}},X=()=>{var G;E(),w=null,h="",C&&(C.value=""),A&&(A.innerHTML=S("",((G=I==null?void 0:I.querySelector("#cv-fullname"))==null?void 0:G.value)||c.fullName)),O==null||O.classList.add("hidden"),F&&(F.textContent=i("cv.avatarHint"))};C==null||C.addEventListener("change",Y),O==null||O.addEventListener("click",X);const q=nt(U.dialogEl,"click","[data-add-row], [data-remove-row]",(G,Z)=>{var $t,Dt,ne,jt;const Q=Z.getAttribute("data-add-row");Q==="edu"?($t=_("[data-edu-list]",I))==null||$t.insertAdjacentHTML("beforeend",Ke()):Q==="exp"?(Dt=_("[data-exp-list]",I))==null||Dt.insertAdjacentHTML("beforeend",Ge()):Q==="skill"?(ne=_("[data-skill-list]",I))==null||ne.insertAdjacentHTML("beforeend",We()):Z.hasAttribute("data-remove-row")&&((jt=Z.closest(".cv-repeater-item"))==null||jt.remove())}),z=U.onClose;U.onClose=()=>{E(),C==null||C.removeEventListener("change",Y),O==null||O.removeEventListener("click",X),q(),z&&z()};const N=async()=>{var Re;if(!(I instanceof HTMLFormElement))return;ht(I),J&&(J.innerHTML="");const G=new FormData(I),Z=String(G.get("title")||"").trim(),Q=String(G.get("templateCode")||"t0"),$t=String(G.get("fullName")||"").trim(),Dt=String(G.get("email")||"").trim(),ne=String(G.get("gender")||"").trim(),jt=String(G.get("dob")||"").trim(),Jt={};if(Z||(Jt.title="Vui lòng nhập tiêu đề CV."),$t||(Jt.fullName="Vui lòng nhập họ và tên."),(!Dt||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Dt))&&(Jt.email="Vui lòng nhập địa chỉ email hợp lệ."),jt&&jt>=d&&(Jt.dob=i("cv.dobPastError")),Object.keys(Jt).length>0){rt(I,Jt);return}const Ia=Zt("[data-edu-row]",I).map(it=>{var gt,vt,Et;return{school:((gt=_('[data-field="school"]',it))==null?void 0:gt.value.trim())||"",major:((vt=_('[data-field="major"]',it))==null?void 0:vt.value.trim())||"",period:((Et=_('[data-field="period"]',it))==null?void 0:Et.value.trim())||""}}).filter(it=>it.school),Va=Zt("[data-exp-row]",I).map(it=>{var gt,vt,Et,Ie;return{company:((gt=_('[data-field="company"]',it))==null?void 0:gt.value.trim())||"",role:((vt=_('[data-field="role"]',it))==null?void 0:vt.value.trim())||"",period:((Et=_('[data-field="period"]',it))==null?void 0:Et.value.trim())||"",summary:((Ie=_('[data-field="summary"]',it))==null?void 0:Ie.value.trim())||""}}).filter(it=>it.company&&it.role),Ha=Zt("[data-skill-row]",I).map(it=>{var gt,vt;return{name:((gt=_('[data-field="name"]',it))==null?void 0:gt.value.trim())||"",level:Math.max(0,Math.min(100,Number((vt=_('[data-field="level"]',it))==null?void 0:vt.value)||0))}}).filter(it=>it.name);st(D,!0,"Đang lưu...");try{if(w){const vt=new FormData;vt.append("file",w);const Et=await j.post("/seeker/cvs/avatar",vt);h=((Re=Et==null?void 0:Et.data)==null?void 0:Re.avatarUrl)||h,w=null}const it={title:Z,templateCode:Q,isDefault:!!G.get("isDefault"),isPublic:!!G.get("isPublic"),content:{fullName:$t,headline:String(G.get("headline")||"").trim(),email:Dt,phone:String(G.get("phone")||"").trim(),address:String(G.get("address")||"").trim(),avatarUrl:h||null,gender:ne||null,dob:jt||null,objective:String(G.get("objective")||"").trim(),education:Ia,experience:Va,skills:Ha}};u?(await j.put(`/seeker/cvs/${v.id}`,it),V.success("Đã cập nhật CV trực tuyến thành công.")):(await j.post("/seeker/cvs",it),V.success("Đã tạo CV trực tuyến mới.")),U.close();const gt=Number(a==null?void 0:a.get("returnApplyJobId"));if(!u&&Number.isInteger(gt)&&gt>0){V.info("Đang quay lại trang ứng tuyển với CV vừa tạo..."),n(`/?job=${encodeURIComponent(gt)}&apply=1`);return}T()}catch(it){if(it instanceof ft&&it.errors){const gt={};Object.entries(it.errors).forEach(([vt,Et])=>{gt[vt.replace(/^content\./,"")]=Et}),rt(I,gt)}J&&(J.innerHTML=`<div class="form-alert form-alert-error">${g("alertCircle","icon-sm")}<span>${e((it==null?void 0:it.message)||"Không thể lưu CV.")}</span></div>`)}finally{st(D,!1)}};D==null||D.addEventListener("click",N),I==null||I.addEventListener("submit",G=>{G.preventDefault(),N()})},y=(v=null)=>{var w,L,E;const u=!!v,l=new mt({title:u?"Thay thế tệp CV đính kèm":"Tải lên CV (PDF / DOC / DOCX)",size:"sm",closeOnBackdrop:!1,content:`
        <form data-upload-cv-form novalidate>
          <div data-upload-alert></div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-title">Tiêu đề CV<span class="form-required">*</span></label>
            <input id="upload-cv-title" name="title" type="text" class="form-control" maxlength="180" value="${e((v==null?void 0:v.title)||"")}" placeholder="VD: CV Nguyễn Minh Anh - PDF" required />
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
      `}).open(),b=(w=l.dialogEl)==null?void 0:w.querySelector("[data-upload-cv-form]"),c=(L=l.dialogEl)==null?void 0:L.querySelector("[data-upload-alert]"),d=(E=l.dialogEl)==null?void 0:E.querySelector("[data-upload-submit]"),h=async()=>{var D;if(!(b instanceof HTMLFormElement))return;ht(b),c&&(c.innerHTML="");const S=b.elements.namedItem("title"),$=b.elements.namedItem("file"),R=S&&"value"in S?S.value.trim():"",U=$ instanceof HTMLInputElement?(D=$.files)==null?void 0:D[0]:null,I={};if(R||(I.title="Vui lòng nhập tiêu đề CV."),U?U.size>yn?I.file="Kích thước tệp không được vượt quá 5MB.":U.type&&!kn.includes(U.type)&&(I.file="Chỉ chấp nhận tệp định dạng PDF, DOC hoặc DOCX."):I.file="Vui lòng chọn tệp PDF, DOC hoặc DOCX.",Object.keys(I).length>0){rt(b,I);return}const J=new FormData;if(J.append("title",R),J.append("file",U),!u){const C=b.elements.namedItem("isDefault"),A=b.elements.namedItem("isPublic");J.append("isDefault",String(!!(C instanceof HTMLInputElement&&C.checked))),J.append("isPublic",String(!!(A instanceof HTMLInputElement&&A.checked)))}st(d,!0,"Đang tải lên...");try{u?(await j.patch(`/seeker/cvs/${v.id}/settings`,J),V.success("Đã thay thế tệp CV mới thành công.")):(await j.post("/seeker/cvs/upload",J),V.success("Tải lên tệp CV thành công.")),l.close();const C=Number(a==null?void 0:a.get("returnApplyJobId"));if(!u&&Number.isInteger(C)&&C>0){V.info("Đang quay lại trang ứng tuyển với CV vừa tải lên..."),n(`/?job=${encodeURIComponent(C)}&apply=1`);return}T()}catch(C){c&&(c.innerHTML=`<div class="form-alert form-alert-error">${g("alertCircle","icon-sm")}<span>${e((C==null?void 0:C.message)||"Không thể tải lên tệp CV.")}</span></div>`)}finally{st(d,!1)}};d==null||d.addEventListener("click",h),b==null||b.addEventListener("submit",S=>{S.preventDefault(),h()})},k=nt(r,"click","[data-cvs-action], [data-cv-action], [data-action]",async(v,u)=>{const l=u.getAttribute("data-action");if(l==="retry-cvs"){T();return}if(l==="open-create"){x(null);return}const b=u.getAttribute("data-cvs-action");if(b==="open-create"){x(null);return}if(b==="open-upload"){y(null);return}const c=u.getAttribute("data-cv-action"),d=Number(u.getAttribute("data-cv-id")),h=s.find(w=>w.id===d);if(!(!c||!h)){if(c==="preview"){Ae(h,{onSaveTemplate:async w=>{const{data:L}=await j.patch(`/seeker/cvs/${h.id}/settings`,{templateCode:w}),E=s.findIndex(S=>S.id===h.id);E!==-1&&(s[E]=L),f()}});return}if(c==="edit"){x(h);return}if(c==="replace-file"){y(h);return}if(c==="set-default"){try{await j.patch(`/seeker/cvs/${h.id}/settings`,{isDefault:!0}),V.success(`Đã đặt "${h.title}" làm CV mặc định.`),T()}catch(w){V.error((w==null?void 0:w.message)||"Không thể đặt CV mặc định.")}return}if(c==="toggle-public"){const w=!h.isPublic;try{await j.patch(`/seeker/cvs/${h.id}/settings`,{isPublic:w}),V.success(w?`Đã bật chế độ Đang tìm việc cho "${h.title}".`:`Đã chuyển "${h.title}" sang chế độ riêng tư.`),T()}catch(L){V.error((L==null?void 0:L.message)||"Không thể cập nhật trạng thái hiển thị.")}return}if(c==="delete"){if(!await yt({title:"Xóa CV vào Thùng rác",message:`Bạn có chắc chắn muốn chuyển "${h.title}" vào Thùng rác? (Không thể xóa nếu CV đang gắn với đơn ứng tuyển đang xử lý.)`,confirmLabel:"Xóa CV",variant:"danger"}))return;try{await j.delete(`/seeker/cvs/${h.id}`),V.success("Đã chuyển CV vào Thùng rác."),T()}catch(L){V.error((L==null?void 0:L.message)||"Không thể xóa CV này.")}}}});return T().then(()=>{!o&&(a==null?void 0:a.get("action"))==="create"&&x(null)}),()=>{o=!0,k(),m()}}const Sn=5*1024*1024,Ln=/\.(pdf|doc|docx)$/i;function La(t,{onSuccess:a,onGoToCvs:n}={}){var X;const o=t.jobId??t.id,s=t.companyName||((X=t.company)==null?void 0:X.companyName)||"Doanh nghiệp";let r=!1,m=!1,p="existing",f=[],T=null,x=null,y=null,k=null;const v=new mt({title:"Nộp hồ sơ ứng tuyển",size:"md",content:`
      <div class="apply-job-banner mb-4">
        <div class="font-semibold" style="color: var(--tx); line-height: 1.35;">${e(t.title)}</div>
        <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
          <span>${e(s)}</span>
          ${t.salaryMin!=null||t.salaryMax!=null?`<span>·</span><span style="color: var(--pr); font-weight: 600;">${e(At(t.salaryMin,t.salaryMax))}</span>`:""}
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
          <div id="apply-cv-list">${tt({variant:"lines",count:3})}</div>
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
    `,onClose:()=>{r=!0,y&&y(),k&&k()}}).open(),u=v.dialogEl,l=u==null?void 0:u.querySelector("#apply-job-form"),b=u==null?void 0:u.querySelector("#apply-form-alert"),c=u==null?void 0:u.querySelector("#apply-existing-section"),d=u==null?void 0:u.querySelector("#apply-upload-section"),h=u==null?void 0:u.querySelector("#apply-cv-list"),w=u==null?void 0:u.querySelector("#apply-cv-error");u==null||u.querySelector("#apply-cv-file");const L=u==null?void 0:u.querySelector("#apply-file-hint"),E=u==null?void 0:u.querySelector("#apply-file-error"),S=u==null?void 0:u.querySelector("#apply-cover-letter"),$=u==null?void 0:u.querySelector("#apply-cover-counter"),R=u==null?void 0:u.querySelector("#apply-cover-error"),U=u==null?void 0:u.querySelector("#apply-submit-btn"),I=()=>{b&&(b.className="hidden",b.innerHTML=""),[w,E,R].forEach(q=>{q&&(q.textContent="",q.classList.add("hidden"))})},J=q=>{b&&(b.className="form-alert form-alert-error",b.innerHTML=`${g("alertCircle","icon-sm")}<span>${e(q)}</span>`)},D=(q,z)=>{q&&(q.textContent=z,q.classList.remove("hidden"))},C=q=>{p=q,I(),u==null||u.querySelectorAll("[data-apply-mode-card]").forEach(z=>{const P=z.getAttribute("data-apply-mode-card")===p;z.classList.toggle("is-selected",P);const W=z.querySelector('input[type="radio"]');W&&(W.checked=P)}),c==null||c.classList.toggle("hidden",p!=="existing"),d==null||d.classList.toggle("hidden",p!=="upload")},A=()=>{if(!h)return;if(!f.length){h.innerHTML=`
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
      `;return}const q=[...f].sort((z,N)=>+!!N.isDefault-+!!z.isDefault);(!T||!q.some(z=>z.id===T))&&(T=q[0].id),h.innerHTML=`
      <div class="apply-cv-list">
        ${q.map(z=>{const N=z.id===T,P=z.cvType==="ONLINE";return`
              <label class="apply-cv-option ${N?"is-selected":""}" data-apply-cv-option="${e(z.id)}">
                <input
                  type="radio"
                  name="selectedCvId"
                  value="${e(z.id)}"
                  ${N?"checked":""}
                />
                <div class="apply-cv-option-body">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-semibold text-sm" style="color: var(--tx);">${e(z.title)}</span>
                    ${z.isDefault?`<span class="badge badge-blue">${g("star","icon-sm")}<span>Mặc định</span></span>`:""}
                    <span class="badge ${P?"badge-green":"badge-slate"}">
                      ${e(P?"CV trực tuyến":"File tải lên")}
                    </span>
                  </div>
                  <div class="text-xs text-muted mt-1">
                    ${P?`Mẫu ${e(z.templateCode||"t0").toUpperCase()} · Cập nhật ${e(bt(z.updatedAt))}`:`${e(z.fileName||"Tệp đính kèm")} · Cập nhật ${e(bt(z.updatedAt))}`}
                  </div>
                </div>
              </label>
            `}).join("")}
      </div>
    `},O=async()=>{if(h){h.innerHTML=tt({variant:"lines",count:3});try{const{data:q}=await j.get("/seeker/cvs");if(r)return;if(f=Array.isArray(q)?q:[],f.length===0&&typeof n=="function"){V.info("Bạn chưa có CV nào. Hệ thống chuyển sang trang tạo CV và sẽ tự quay lại ứng tuyển sau khi tạo xong."),v.close(),n(o);return}A()}catch(q){if(r)return;h.innerHTML=`
        <div class="form-alert form-alert-error" style="margin-bottom: 0;">
          ${g("alertCircle","icon-sm")}
          <span>${e((q==null?void 0:q.message)||"Không thể tải danh sách CV. Bạn có thể thử tải lại hoặc tải lên CV mới.")}</span>
        </div>
      `}}},F=q=>{m=q,U&&(U.disabled=q,U.innerHTML=q?"<span>Đang gửi hồ sơ...</span>":`${g("send","icon-sm")}<span>Xác nhận ứng tuyển</span>`)},Y=async q=>{var N;if(q.preventDefault(),m)return;I();const z=((S==null?void 0:S.value)||"").trim();if(z.length>3e3){D(R,"Thư giới thiệu tối đa 3000 ký tự.");return}if(p==="existing"){if(!T){D(w,"Vui lòng chọn một CV để ứng tuyển hoặc chuyển sang Tải lên CV mới.");return}}else{if(!x){D(E,"Vui lòng chọn tệp CV định dạng PDF, DOC hoặc DOCX.");return}if(!Ln.test(x.name)){D(E,"Chỉ chấp nhận tệp định dạng .pdf, .doc hoặc .docx.");return}if(x.size>Sn){D(E,"Dung lượng tệp CV vượt quá giới hạn tối đa 5MB.");return}}F(!0);try{let P;if(p==="existing")P=await j.post("/applications",{jobId:o,cvId:T,coverLetter:z||null});else{const W=new FormData;W.append("jobId",String(o)),W.append("file",x);const at=(((N=u==null?void 0:u.querySelector("#apply-cv-title"))==null?void 0:N.value)||"").trim();at&&W.append("cvTitle",at),z&&W.append("coverLetter",z),P=await j.post("/applications",W)}if(r)return;V.success((P==null?void 0:P.message)||"Nộp hồ sơ ứng tuyển thành công!"),v.close(),typeof a=="function"&&a(P==null?void 0:P.data)}catch(P){if(r)return;F(!1),J((P==null?void 0:P.message)||"Không thể nộp hồ sơ ứng tuyển. Vui lòng thử lại."),V.error((P==null?void 0:P.message)||"Nộp hồ sơ ứng tuyển thất bại.")}};return l==null||l.addEventListener("submit",Y),S==null||S.addEventListener("input",()=>{$&&($.textContent=`${S.value.length} / 3000`)}),u&&(y=nt(u,"click","[data-apply-action]",(q,z)=>{const N=z.getAttribute("data-apply-action");if(N==="switch-upload"){C("upload");return}N==="go-cvs"&&(v.close(),typeof n=="function"&&n(o))}),k=nt(u,"change",'input[name="applyMode"], input[name="selectedCvId"], #apply-cv-file',(q,z)=>{var N;if(z.name==="applyMode"){C(z.value);return}if(z.name==="selectedCvId"){T=Number(z.value),u.querySelectorAll("[data-apply-cv-option]").forEach(P=>{P.classList.toggle("is-selected",Number(P.getAttribute("data-apply-cv-option"))===T)});return}z.id==="apply-cv-file"&&z instanceof HTMLInputElement&&(x=((N=z.files)==null?void 0:N[0])||null,L&&(L.textContent=x?`Đã chọn: ${x.name} (${(x.size/1024/1024).toFixed(2)} MB)`:"Chấp nhận định dạng PDF, DOC, DOCX với dung lượng tối đa 5MB."),E&&(E.textContent="",E.classList.add("hidden")))})),O(),v}const Cn={APPROVED:{label:"Đang tuyển",cls:"badge-green"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},DRAFT:{label:"Bản nháp",cls:"badge-slate"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}};function ae(t,{onOpenCompany:a,onLoaded:n,onSavedChange:o,onApplied:s,onNavigate:r,autoApply:m=!1}={}){var L,E,S;let p=!1,f=null,T=!1,x=null,y=!!m;const k=new mt({title:"Chi tiết Tin tuyển dụng",size:"lg",content:`<div data-job-detail-body>${tt({variant:"lines",count:7})}</div>`,footer:`
      <div class="job-detail-footer-actions" data-job-detail-footer>
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${g("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      </div>
    `,onClose:()=>{p=!0,x&&x()}}).open(),v=(L=k.dialogEl)==null?void 0:L.querySelector("[data-job-detail-body]"),u=(E=k.dialogEl)==null?void 0:E.querySelector(".modal-title"),l=(S=k.dialogEl)==null?void 0:S.querySelector("[data-job-detail-footer]"),b=()=>{if(!l)return;const{role:$}=ot(),R=$===H.SEEKER||$===H.GUEST;if(!f||!R){l.innerHTML=`
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${g("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      `;return}const U=!!f.saved,I=!!f.expired,J=!!f.filled,D=f.status==="APPROVED",C=!!f.alreadyApplied,A=I||J||!D||C;let O="Ứng tuyển ngay",F="send";C?(O="Đã ứng tuyển",F="checkCircle"):J?(O="Đã tuyển đủ",F="lock"):I?(O="Đã hết hạn",F="clock"):D||(O="Ngừng tuyển",F="lock"),l.innerHTML=`
      <button type="button" class="btn btn-soft" data-job-action="share">
        ${g("share2","icon-sm")}
        <span>Chia sẻ</span>
      </button>
      <button
        type="button"
        class="btn ${U?"btn-saved-active":"btn-secondary"}"
        data-job-action="toggle-save"
        ${T?"disabled":""}
      >
        ${g("bookmark","icon-sm")}
        <span>${U?"Đã lưu":"Lưu việc làm"}</span>
      </button>
      <button
        type="button"
        class="btn ${A?"btn-secondary":"btn-primary"}"
        data-job-action="apply"
        ${A?"disabled":""}
      >
        ${g(F,"icon-sm")}
        <span>${e(O)}</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `},c=$=>{if(!v)return;f=$,u&&(u.textContent=$.title||"Chi tiết Tin tuyển dụng");const R=$.company,U=Sa(R==null?void 0:R.website),I=Cn[$.status]||{label:$.status,cls:"badge-slate"};v.innerHTML=`
      <div class="detail-header-row">
        ${qt({logoUrl:R==null?void 0:R.logoUrl,companyName:R==null?void 0:R.companyName,large:!0})}
        <div style="flex: 1; min-width: 0;">
          <h3 style="line-height: 1.3;">${e($.title)}</h3>
          ${R?`
                <button
                  type="button"
                  class="job-card-company-btn mt-2"
                  style="font-size: 0.875rem;"
                  data-job-action="open-company"
                  data-company-id="${e(R.id)}"
                >
                  <span>${e(R.companyName)}</span>
                  ${R.verified?`<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
                </button>
              `:""}
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${$.expired?`<span class="badge badge-red">
                    ${g("clock","icon-sm")}
                    <span>Đã hết hạn</span>
                  </span>`:$.filled?`<span class="badge badge-amber">
                      ${g("lock","icon-sm")}
                      <span>Đã tuyển đủ (${e($.hiredCount)}/${e($.quantity)})</span>
                    </span>`:`<span class="badge ${e(I.cls)}">
                      ${g("checkCircle","icon-sm")}
                      <span>${e(I.label)}</span>
                    </span>`}
            ${$.industryName?`<span class="badge badge-blue">${e($.industryName)}</span>`:""}
            <span class="badge badge-slate">
              ${g("calendar","icon-sm")}
              <span>Hạn nộp: ${e(bt($.deadline))}</span>
            </span>
            <span class="badge badge-slate">
              ${g("eye","icon-sm")}
              <span>${e($.viewCount)} lượt xem</span>
            </span>
          </div>
        </div>
      </div>

      ${$.expired?`
            <div class="form-alert form-alert-warning mb-4">
              ${g("alertTriangle","icon-sm")}
              <span>Tin tuyển dụng này đã quá hạn nộp hồ sơ (${e(bt($.deadline))}).</span>
            </div>
          `:$.filled?`
              <div class="form-alert form-alert-warning mb-4">
                ${g("lock","icon-sm")}
                <span>Tin tuyển dụng này đã tuyển đủ số lượng (${e($.hiredCount)}/${e($.quantity)}) và đã khóa nhận hồ sơ mới.</span>
              </div>
            `:""}

      <div class="detail-meta-grid">
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("dollarSign","icon-sm")}<span>Mức lương</span></div>
          <div class="detail-meta-value" style="color: var(--pr);">
            ${e(At($.salaryMin,$.salaryMax))}
          </div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("mapPin","icon-sm")}<span>Địa điểm</span></div>
          <div class="detail-meta-value">${e($.location)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("briefcase","icon-sm")}<span>Hình thức</span></div>
          <div class="detail-meta-value">${e($.workType)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("award","icon-sm")}<span>Cấp bậc</span></div>
          <div class="detail-meta-value">${e($.level)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("clock","icon-sm")}<span>Kinh nghiệm</span></div>
          <div class="detail-meta-value">${e($.experienceReq||"Không yêu cầu")}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("users","icon-sm")}<span>Số lượng tuyển</span></div>
          <div class="detail-meta-value">
            ${$.filled?`Đã tuyển đủ (${e($.hiredCount)}/${e($.quantity)})`:$.hiredCount>0?`Còn ${e($.remainingQuantity)}/${e($.quantity)} vị trí`:`${e($.quantity)} ứng viên`}
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Mô tả công việc</h4>
        <div class="detail-richtext">${de($.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Yêu cầu ứng viên</h4>
        <div class="detail-richtext">${de($.requirements)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Quyền lợi được hưởng</h4>
        <div class="detail-richtext">${de($.benefits)}</div>
      </div>

      ${R?`
            <div class="detail-section">
              <h4 class="detail-section-title">Thông tin doanh nghiệp</h4>
              <div class="company-mini-card">
                <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
                  ${qt({logoUrl:R.logoUrl,companyName:R.companyName})}
                  <div style="min-width: 0;">
                    <div class="font-semibold flex items-center gap-1" style="color: var(--tx);">
                      <span class="truncate">${e(R.companyName)}</span>
                      ${R.verified?`<span class="verified-inline-icon" title="Đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
                    </div>
                    <div class="text-xs text-muted mt-1">
                      ${e([R.companySize,R.address].filter(Boolean).join(" · ")||"Thông tin doanh nghiệp trên JobWeb")}
                    </div>
                    ${U?`<a href="${e(U)}" target="_blank" rel="noopener noreferrer" class="text-xs flex items-center gap-1 mt-1">
                            <span>${e(U)}</span>
                            ${g("externalLink","icon-sm")}
                          </a>`:""}
                  </div>
                </div>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-job-action="open-company"
                  data-company-id="${e(R.id)}"
                >
                  ${g("building","icon-sm")}
                  <span>Xem hồ sơ công ty</span>
                </button>
              </div>
            </div>
          `:""}
    `,b()},d=async()=>{if(!f||T)return;const{role:$}=ot();if($===H.GUEST){V.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),Tt({onSuccess:()=>{p||w()}});return}if($!==H.SEEKER){V.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}T=!0,b();try{if(f.saved){if(await j.delete(`/seeker/saved-jobs/${encodeURIComponent(f.id)}`),p)return;f={...f,saved:!1},V.success("Đã bỏ lưu việc làm.")}else{if(await j.post(`/seeker/saved-jobs/${encodeURIComponent(f.id)}`),p)return;f={...f,saved:!0},V.success("Đã lưu việc làm vào danh sách của bạn.")}typeof o=="function"&&o(f.id,f.saved)}catch(R){p||V.error((R==null?void 0:R.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{T=!1,p||b()}},h=()=>{if(!f||f.expired||f.filled||f.status!=="APPROVED"||f.alreadyApplied)return;const{role:$}=ot();if($===H.GUEST){V.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để nộp hồ sơ ứng tuyển."),Tt({onSuccess:()=>{p||w()}});return}if($!==H.SEEKER){V.warning("Chỉ tài khoản Ứng viên mới có thể ứng tuyển.");return}La(f,{onSuccess:()=>{p||!f||(f={...f,alreadyApplied:!0},b(),typeof s=="function"&&s(f.id))},onGoToCvs:R=>{k.close();const U=R||(f==null?void 0:f.id)||t;typeof r=="function"&&r(`/seeker/cvs?action=create&returnApplyJobId=${encodeURIComponent(U)}`)}})},w=async()=>{if(v){v.innerHTML=tt({variant:"lines",count:7});try{const{data:$}=await j.get(`/jobs/${encodeURIComponent(t)}`);if(p)return;c($),typeof n=="function"&&n($),y&&(y=!1,h())}catch($){if(p)return;v.innerHTML=dt({title:"Không thể tải chi tiết việc làm",message:($==null?void 0:$.message)||"Tin tuyển dụng không tồn tại hoặc đã ngừng hiển thị.",retryAction:"retry-job-detail"})}}};return k.dialogEl&&(x=nt(k.dialogEl,"click","[data-job-action], [data-action]",async($,R)=>{var J;if(R.getAttribute("data-action")==="retry-job-detail"){w();return}const I=R.getAttribute("data-job-action");if(I==="share"){const D=(f==null?void 0:f.id)||t,C=`${window.location.origin}${window.location.pathname}#/?job=${encodeURIComponent(D)}`;await fn(C)?V.success("Đã sao chép đường dẫn tin tuyển dụng vào clipboard!"):V.info(`Đường dẫn chia sẻ: ${C}`);return}if(I==="toggle-save"){await d();return}if(I==="apply"){h();return}if(I==="open-company"){const D=Number(R.getAttribute("data-company-id")||((J=f==null?void 0:f.company)==null?void 0:J.id));Number.isFinite(D)&&(k.close(),typeof a=="function"&&a(D))}})),w(),k}function Ne(t,{onOpenJob:a}={}){var T,x;let n=!1,o=null;const s=new mt({title:"Hồ sơ Doanh nghiệp",size:"lg",content:`<div data-company-modal-body>${tt({variant:"lines",count:6})}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{n=!0,o&&o()}}).open(),r=(T=s.dialogEl)==null?void 0:T.querySelector("[data-company-modal-body]"),m=(x=s.dialogEl)==null?void 0:x.querySelector(".modal-title"),p=y=>{if(!r)return;m&&(m.textContent=y.companyName||"Hồ sơ Doanh nghiệp");const k=Sa(y.website),v=Array.isArray(y.openJobs)?y.openJobs:[];r.innerHTML=`
      <div class="detail-header-row">
        ${qt({logoUrl:y.logoUrl,companyName:y.companyName,large:!0})}
        <div style="flex: 1; min-width: 0;">
          <div class="flex items-center gap-2 flex-wrap">
            <h3>${e(y.companyName)}</h3>
            ${y.verified?`<span class="badge badge-green">
                    ${g("checkCircle","icon-sm")}
                    <span>Đã xác minh</span>
                  </span>`:'<span class="badge badge-slate">Chưa xác minh</span>'}
          </div>
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${y.industryName?`<span class="badge badge-blue">${e(y.industryName)}</span>`:""}
            ${y.companySize?`<span class="badge badge-slate">
                    ${g("users","icon-sm")}
                    <span>${e(y.companySize)}</span>
                  </span>`:""}
            <span class="badge badge-slate">
              ${g("briefcase","icon-sm")}
              <span>${e(y.openJobCount)} vị trí đang tuyển</span>
            </span>
          </div>
        </div>
      </div>

      <div class="company-info-list">
        <div class="company-info-item">
          ${g("mapPin","icon-sm")}
          <span>${e(y.address||"Chưa cập nhật địa chỉ")}</span>
        </div>
        <div class="company-info-item">
          ${g("globe","icon-sm")}
          ${k?`<a href="${e(k)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 truncate">
                  <span class="truncate">${e(k)}</span>
                  ${g("externalLink","icon-sm")}
                </a>`:'<span class="text-muted">Chưa cập nhật website</span>'}
        </div>
        ${y.contactEmail?`<div class="company-info-item">
                ${g("mail","icon-sm")}
                <span class="truncate">${e(y.contactEmail)}</span>
              </div>`:""}
        ${y.contactPhone?`<div class="company-info-item">
                ${g("phone","icon-sm")}
                <span>${e(y.contactPhone)}</span>
              </div>`:""}
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Giới thiệu doanh nghiệp</h4>
        <div class="detail-richtext">${de(y.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Vị trí đang tuyển (${e(v.length)})</h4>
        ${v.length===0?Lt({iconName:"briefcase",title:"Hiện chưa có vị trí đang mở tuyển",description:"Doanh nghiệp này chưa có tin tuyển dụng nào đang hoạt động."}):`
              <div class="flex-col gap-2">
                ${v.map(u=>`
                  <div class="company-open-job-item">
                    <div style="flex: 1; min-width: 220px;">
                      <button
                        type="button"
                        class="job-card-title-btn"
                        data-company-open-job="${e(u.id)}"
                      >
                        ${e(u.title)}
                      </button>
                      <div class="job-card-meta-muted mt-2">
                        <span class="job-card-meta-item">
                          ${g("mapPin","icon-sm")}
                          <span>${e(u.location)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${g("briefcase","icon-sm")}
                          <span>${e(u.workType)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${g("calendar","icon-sm")}
                          <span>Hạn nộp: ${e(bt(u.deadline))}</span>
                        </span>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="job-salary-tag">${e(At(u.salaryMin,u.salaryMax))}</span>
                      <button
                        type="button"
                        class="btn btn-soft btn-sm"
                        data-company-open-job="${e(u.id)}"
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                `).join("")}
              </div>
            `}
      </div>
    `},f=async()=>{if(r){r.innerHTML=tt({variant:"lines",count:6});try{const{data:y}=await j.get(`/companies/${encodeURIComponent(t)}`);if(n)return;p(y)}catch(y){if(n)return;r.innerHTML=dt({title:"Không thể tải hồ sơ doanh nghiệp",message:(y==null?void 0:y.message)||"Doanh nghiệp không tồn tại hoặc đã ngừng hoạt động.",retryAction:"retry-company"})}}};return s.dialogEl&&(o=nt(s.dialogEl,"click","[data-action], [data-company-open-job]",(y,k)=>{if(k.getAttribute("data-action")==="retry-company"){f();return}const u=k.getAttribute("data-company-open-job");if(u){const l=Number(u);s.close(),typeof a=="function"&&Number.isFinite(l)&&a(l)}})),f(),s}function An(t){if(!t)return"";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function Nn(t,a){const n=a.has(t.jobId),o=!t.canApply||t.expired||t.alreadyApplied;let s="Ứng tuyển ngay",r="send";return t.alreadyApplied?(s="Đã ứng tuyển",r="checkCircle"):t.expired?(s="Đã hết hạn",r="clock"):t.filled?(s="Đã tuyển đủ",r="lock"):t.canApply||(s="Ngừng tuyển",r="lock"),`
    <article class="job-card ${t.expired?"is-expired":""}" data-saved-job-id="${e(t.jobId)}">
      <div class="job-card-top">
        ${qt({logoUrl:t.companyLogoUrl,companyName:t.companyName})}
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
          ${e(At(t.salaryMin,t.salaryMax))}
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
        ${t.filled?`<span class="badge badge-amber">${g("lock","icon-sm")}<span>Đã tuyển đủ</span></span>`:""}
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          <span class="job-card-meta-item">
            ${g("calendar","icon-sm")}
            <span>Hạn nộp: ${e(bt(t.deadline))}</span>
          </span>
          <span class="job-card-meta-item">
            ${g("bookmark","icon-sm")}
            <span>Đã lưu: ${e(An(t.savedAt))}</span>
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
  `}function Dn({appRoot:t,navigate:a}){let n=!1,o=[],s="",r="ALL";const m=new Set,p=S=>Bt(S,a),{mainEl:f,cleanup:T}=Ut(t,{activePath:"/seeker/saved",onNavigate:S=>a(S),onOpenLogin:()=>Tt({onSuccess:p}),onOpenRegister:()=>Ot({onSuccess:p}),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
        ${tt({variant:"cards",count:4})}
      </section>
    `}),x=_("#saved-quick-search",f),y=_("#saved-summary-text",f),k=_("#saved-jobs-container",f),v=()=>{const S=s.trim().toLowerCase();return o.filter($=>r==="ACTIVE"&&($.expired||$.status!=="APPROVED")||r==="EXPIRED"&&!$.expired||r==="APPLIED"&&!$.alreadyApplied?!1:S?[$.title,$.companyName,$.location,$.industryName,$.level].filter(Boolean).join(" ").toLowerCase().includes(S):!0)},u=()=>{f==null||f.querySelectorAll("[data-saved-status]").forEach(S=>{const R=S.getAttribute("data-saved-status")===r;S.classList.toggle("btn-primary",R),S.classList.toggle("btn-secondary",!R)})},l=()=>{if(!k)return;const S=v();if(y&&(y.textContent=o.length===0?"Bạn chưa lưu tin tuyển dụng nào.":`Đang hiển thị ${S.length} / ${o.length} việc làm đã lưu (sắp xếp mới lưu nhất).`),o.length===0){k.innerHTML=Lt({iconName:"bookmark",title:"Chưa có việc làm đã lưu",description:"Nhấn nút Lưu trên các tin tuyển dụng để đánh dấu và quay lại ứng tuyển bất cứ lúc nào.",ctaLabel:"Khám phá việc làm ngay",ctaAction:"go-home"});return}if(S.length===0){k.innerHTML=Lt({iconName:"search",title:"Không có việc làm khớp bộ lọc",description:"Thử thay đổi từ khóa hoặc chọn lại trạng thái lọc để xem toàn bộ danh sách đã lưu.",ctaLabel:"Đặt lại bộ lọc",ctaAction:"reset-saved-filter"});return}k.innerHTML=`<div class="job-grid">${S.map($=>Nn($,m)).join("")}</div>`},b=async()=>{if(k){k.innerHTML=tt({variant:"cards",count:4});try{const{data:S}=await j.get("/seeker/saved-jobs");if(n)return;o=Array.isArray(S)?S:[],l()}catch(S){if(n)return;y&&(y.textContent="Không thể tải danh sách việc làm đã lưu."),k.innerHTML=dt({title:"Không thể tải danh sách việc làm đã lưu",message:(S==null?void 0:S.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-saved"})}}},c=S=>{o=o.map($=>$.jobId===S?{...$,alreadyApplied:!0,canApply:!1}:$),l()},d=async S=>{if(!m.has(S)){m.add(S),l();try{if(await j.delete(`/seeker/saved-jobs/${encodeURIComponent(S)}`),n)return;m.delete(S),o=o.filter($=>$.jobId!==S),l(),V.success("Đã bỏ lưu việc làm.")}catch($){if(n)return;m.delete(S),l(),V.error(($==null?void 0:$.message)||"Không thể bỏ lưu việc làm.")}}},h=S=>{ae(S,{onOpenCompany:$=>w($),onNavigate:$=>a($),onSavedChange:($,R)=>{n||(R?b():(o=o.filter(U=>U.jobId!==$),l()))},onApplied:$=>{n||c($)}})},w=S=>{Ne(S,{onOpenJob:$=>h($)})},L=S=>{var $;s=(($=S.target)==null?void 0:$.value)||"",l()};x==null||x.addEventListener("input",L);const E=nt(f,"click","[data-saved-action], [data-saved-status], [data-saved-nav], [data-action]",(S,$)=>{const R=$.getAttribute("data-saved-nav");if(R){a(R);return}const U=$.getAttribute("data-saved-status");if(U){r=U,u(),l();return}const I=$.getAttribute("data-action");if(I==="retry-saved"){b();return}if(I==="go-home"){a("/");return}if(I==="reset-saved-filter"){s="",r="ALL",x&&(x.value=""),u(),l();return}const J=$.getAttribute("data-saved-action"),D=Number($.getAttribute("data-job-id"));if(J==="open-job"&&Number.isFinite(D)){h(D);return}if(J==="open-company"){const C=Number($.getAttribute("data-company-id"));Number.isFinite(C)&&w(C);return}if(J==="unsave"&&Number.isFinite(D)){d(D);return}if(J==="apply"&&Number.isFinite(D)){const C=o.find(A=>A.jobId===D);if(!C||C.expired||!C.canApply||C.alreadyApplied)return;La(C,{onSuccess:()=>c(D),onGoToCvs:A=>a(`/seeker/cvs?action=create&returnApplyJobId=${encodeURIComponent(A||D)}`)})}});return b(),()=>{n=!0,x==null||x.removeEventListener("input",L),E(),T()}}const Wt=Object.freeze({SUBMITTED:{label:"Đã nộp",cls:"badge-blue"},REVIEWING:{label:"Đang xem xét",cls:"badge-amber"},ACCEPTED:{label:"Phù hợp",cls:"badge-green"},INTERVIEW:{label:"Phỏng vấn",cls:"badge-blue"},HIRED:{label:"Đã tuyển",cls:"badge-green"},REJECTED:{label:"Từ chối",cls:"badge-red"},WITHDRAWN:{label:"Đã rút hồ sơ",cls:"badge-slate"}}),Ee=["SUBMITTED","REVIEWING","ACCEPTED","INTERVIEW","HIRED","REJECTED","WITHDRAWN"];function me(t){const a=Wt[t]||{label:t||"—",cls:"badge-slate"},n=Wt[t]?la(t):a.label;return`<span class="badge ${e(a.cls)}">${e(n)}</span>`}function Ct(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):new Intl.DateTimeFormat(kt()==="en"?"en-US":"vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function Mn(t){if(!t)return"";const a=new Date(t);if(Number.isNaN(a.getTime()))return"";const n=o=>String(o).padStart(2,"0");return`${a.getFullYear()}-${n(a.getMonth()+1)}-${n(a.getDate())}T${n(a.getHours())}:${n(a.getMinutes())}`}function De(t,a){return!t&&!a?"":`
    <div class="interview-box">
      <div class="interview-box-head">
        ${g("calendar","icon-sm")}
        <span>${e(i("applications.interviewBoxTitle"))}</span>
      </div>
      <div class="interview-box-grid">
        ${t?`
          <div class="interview-box-row">
            <span class="text-xs text-muted">${e(i("applications.interviewTime"))}</span>
            <strong>${e(Ct(t))}</strong>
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
      ${a.map((n,o)=>{const s=o===a.length-1,r=Wt[n.toStatus]||{label:n.toStatus,cls:"badge-slate"},m=Wt[n.toStatus]?la(n.toStatus):r.label;return`
            <li class="ats-timeline-item ${s?"is-latest":""}">
              <span class="ats-timeline-dot" aria-hidden="true"></span>
              <div class="ats-timeline-card">
                <div class="ats-timeline-head">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${e(r.cls)}">${e(m)}</span>
                    ${n.actorName?`<span class="text-xs text-muted">${e(i("common.byActor"))} <strong>${e(n.actorName)}</strong></span>`:""}
                  </div>
                  <span class="text-xs text-muted">${e(Ct(n.createdAt))}</span>
                </div>
                ${n.note?`<p class="ats-timeline-note">${e(n.note)}</p>`:""}
              </div>
            </li>
          `}).join("")}
    </ol>
  `}function Me(t){if(!t){V.warning(i("cv.snapshotMissing"));return}if(t.cvType==="UPLOAD"){const a=St(t.fileUrl);a?window.open(a,"_blank","noopener,noreferrer"):V.warning(i("cv.snapshotFileUnavailable"));return}Ae({title:`${t.title||"CV"} ${i("cv.snapshotSuffix")}`,templateCode:t.templateCode||"t0",content:t.content||{}})}function Pn(t,{onWithdrawn:a}={}){var f;let n=null,o=null;const s=new mt({title:"Chi tiết hồ sơ ứng tuyển",size:"lg",content:`<div data-app-detail-body>${tt(4)}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{o&&o()}}).open(),r=(f=s.dialogEl)==null?void 0:f.querySelector("[data-app-detail-body]"),m=()=>{if(!r||!n)return;const T=n.cvSnapshot||{},x=n.status==="SUBMITTED",y=n.jobDeleted||n.jobStatus==="CLOSED"||n.jobStatus==="HIDDEN";r.innerHTML=`
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div class="flex items-start gap-3">
                ${qt({logoUrl:n.companyLogoUrl,companyName:n.companyName})}
                <div>
                  <h3 style="margin: 0; font-size: 1.05rem;">${e(n.jobTitle)}</h3>
                  <div class="text-sm text-muted mt-1">${e(n.companyName||"Doanh nghiệp")}</div>
                  <div class="flex items-center gap-2 flex-wrap mt-2">
                    ${me(n.status)}
                    ${n.location?`<span class="job-meta-pill">${g("mapPin","icon-sm")}<span>${e(n.location)}</span></span>`:""}
                    ${n.salaryMin||n.salaryMax?`<span class="job-meta-pill">${e(At(n.salaryMin,n.salaryMax))}</span>`:""}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-detail-action="view-cv">
                  ${g(T.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                  <span>${T.cvType==="UPLOAD"?"Tải tệp CV đã nộp":"Xem CV snapshot"}</span>
                </button>
                ${x?`<button type="button" class="btn btn-danger btn-sm" data-detail-action="withdraw">
                        ${g("rotateCcw","icon-sm")}
                        <span>Rút hồ sơ</span>
                      </button>`:""}
              </div>
            </div>

            ${y?`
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

        ${De(n.interviewTime,n.interviewLocation)}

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
              <span class="text-xs text-muted">Nộp lúc: ${e(Ct(n.createdAt))}</span>
            </div>
            ${Ca(n.histories)}
          </div>
        </div>
      </div>
    `},p=async()=>{r&&(r.innerHTML=tt(4));try{const T=await j.get(`/seeker/applications/${t}`);n=T==null?void 0:T.data,m()}catch(T){r&&(r.innerHTML=dt({title:"Không thể tải chi tiết hồ sơ ứng tuyển",message:(T==null?void 0:T.message)||"Vui lòng thử lại sau.",retryAttr:'data-detail-action="retry"'}))}};s.dialogEl&&(o=nt(s.dialogEl,"click","[data-detail-action]",async(T,x)=>{const y=x.getAttribute("data-detail-action");if(y==="retry"){p();return}if(y==="view-cv"){Me(n==null?void 0:n.cvSnapshot);return}if(y==="withdraw"){if(!await yt({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(n==null?void 0:n.jobTitle)||""}"? Sau khi rút, bạn có thể nộp lại nếu tin còn hạn.`}))return;const v=x instanceof HTMLButtonElement?x:null;st(v,!0,"Đang rút...");try{const u=await j.patch(`/seeker/applications/${t}/withdraw`);n=u==null?void 0:u.data,V.success("Đã rút hồ sơ ứng tuyển thành công."),m(),typeof a=="function"&&a(n)}catch(u){V.error((u==null?void 0:u.message)||"Không thể rút hồ sơ ứng tuyển.")}finally{st(v,!1)}}})),p()}function Rn({appRoot:t,navigate:a}){const n=v=>Bt(v,a),{mainEl:o,cleanup:s}=Ut(t,{activePath:"/seeker/applications",onNavigate:v=>a(v),onOpenLogin:()=>Tt({onSuccess:n}),onOpenRegister:()=>Ot({onSuccess:n}),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
        ${tt(4)}
      </div>
    `}),r=o==null?void 0:o.querySelector("[data-apps-pills]"),m=_("#seeker-apps-list",o);let p=[],f="ALL";const T=()=>{if(!r)return;const v={ALL:p.length};Ee.forEach(l=>{v[l]=p.filter(b=>b.status===l).length});const u=[{key:"ALL",label:"Tất cả"},...Ee.map(l=>({key:l,label:Wt[l].label}))];r.innerHTML=u.map(l=>`
        <button
          type="button"
          class="status-pill ${f===l.key?"is-active":""}"
          data-status-pill="${e(l.key)}"
        >
          <span>${e(l.label)}</span>
          <span class="status-pill-count">${e(v[l.key]??0)}</span>
        </button>
      `).join("")},x=()=>{if(!m)return;const v=f==="ALL"?p:p.filter(u=>u.status===f);if(v.length===0){m.innerHTML=Lt({iconName:"send",title:f==="ALL"?"Bạn chưa ứng tuyển công việc nào":"Không có hồ sơ ở trạng thái này",description:f==="ALL"?"Khám phá hàng trăm cơ hội việc làm phù hợp và nộp CV ngay hôm nay.":"Hãy chọn trạng thái khác để xem các hồ sơ ứng tuyển của bạn."});return}m.innerHTML=`
      <div class="flex-col gap-3">
        ${v.map(u=>{const l=u.status==="SUBMITTED",b=u.jobDeleted||u.jobStatus==="CLOSED"||u.jobStatus==="HIDDEN";return`
              <article class="card app-card" data-app-id="${e(u.id)}">
                <div class="card-body">
                  <div class="app-card-row">
                    <div class="app-card-main">
                      ${qt({logoUrl:u.companyLogoUrl,companyName:u.companyName})}
                      <div class="app-card-info">
                        <div class="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            class="job-card-title-btn"
                            data-app-action="detail"
                            data-id="${e(u.id)}"
                          >
                            ${e(u.jobTitle)}
                          </button>
                          ${me(u.status)}
                          ${b?`<span class="badge badge-slate">Tin đã ${u.jobDeleted?"xóa":"đóng"}</span>`:""}
                        </div>
                        <div class="text-sm text-muted mt-1">${e(u.companyName||"Doanh nghiệp")}</div>
                        <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                          ${u.location?`<span class="inline-flex items-center gap-1">${g("mapPin","icon-sm")}<span>${e(u.location)}</span></span>`:""}
                          ${u.salaryMin||u.salaryMax?`<span class="inline-flex items-center gap-1">${g("dollarSign","icon-sm")}<span>${e(At(u.salaryMin,u.salaryMax))}</span></span>`:""}
                          <span class="inline-flex items-center gap-1">
                            ${g("fileText","icon-sm")}
                            <span>CV: ${e(u.cvTitle||"CV ứng tuyển")}</span>
                          </span>
                          <span class="inline-flex items-center gap-1">
                            ${g("clock","icon-sm")}
                            <span>Nộp lúc: ${e(Ct(u.createdAt))}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div class="app-card-actions">
                      <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-app-action="detail"
                        data-id="${e(u.id)}"
                      >
                        ${g("eye","icon-sm")}
                        <span>Chi tiết &amp; Timeline</span>
                      </button>
                      ${l?`<button
                              type="button"
                              class="btn btn-secondary btn-sm"
                              data-app-action="withdraw"
                              data-id="${e(u.id)}"
                            >
                              ${g("rotateCcw","icon-sm")}
                              <span>Rút hồ sơ</span>
                            </button>`:""}
                    </div>
                  </div>

                  ${u.interviewTime||u.interviewLocation?`<div class="mt-3">${De(u.interviewTime,u.interviewLocation)}</div>`:""}

                  ${u.employerFeedback?`
                    <div class="feedback-box mt-3 ${u.status==="REJECTED"?"is-rejected":""}">
                      <div class="feedback-box-title">
                        ${g("info","icon-sm")}
                        <span>Phản hồi từ Nhà tuyển dụng</span>
                      </div>
                      <p class="feedback-box-text">${e(u.employerFeedback)}</p>
                    </div>
                  `:""}
                </div>
              </article>
            `}).join("")}
      </div>
    `},y=async()=>{m&&(m.innerHTML=tt(4));try{const v=await j.get("/seeker/applications");p=Array.isArray(v==null?void 0:v.data)?v.data:[],T(),x()}catch(v){m&&(m.innerHTML=dt({title:"Không thể tải danh sách hồ sơ đã ứng tuyển",message:(v==null?void 0:v.message)||"Vui lòng thử lại sau.",retryAttr:'data-app-action="retry"'}))}},k=nt(o,"click","[data-status-pill], [data-app-action], [data-apps-nav]",async(v,u)=>{const l=u.getAttribute("data-apps-nav");if(l){a(l);return}const b=u.getAttribute("data-status-pill");if(b){f=b,T(),x();return}const c=u.getAttribute("data-app-action");if(c==="retry"){y();return}const d=u.getAttribute("data-id");if(d){if(c==="detail"){Pn(d,{onWithdrawn:()=>y()});return}if(c==="withdraw"){const h=p.find(E=>String(E.id)===String(d));if(!await yt({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(h==null?void 0:h.jobTitle)||""}"?`}))return;const L=u instanceof HTMLButtonElement?u:null;st(L,!0,"Đang rút...");try{await j.patch(`/seeker/applications/${d}/withdraw`),V.success("Đã rút hồ sơ ứng tuyển thành công."),await y()}catch(E){V.error((E==null?void 0:E.message)||"Không thể rút hồ sơ.")}finally{st(L,!1)}}}});return y(),()=>{k(),s()}}const In=3*1024*1024,Vn=["image/jpeg","image/png","image/webp"],Hn=["Dưới 25 nhân sự","25-99 nhân sự","100-500 nhân sự","500-1000 nhân sự","Trên 1000 nhân sự"];function _e(t){switch(t){case"VERIFIED":return`<span class="badge badge-green">${g("checkCircle","icon-xs")} Đã xác minh</span>`;case"REJECTED":return`<span class="badge badge-red">${g("alertCircle","icon-xs")} Bị từ chối</span>`;default:return`<span class="badge badge-amber">${g("clock","icon-xs")} Chờ duyệt</span>`}}function On(t){return t==="VERIFIED"?"":t==="REJECTED"?`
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
  `}function qn({appRoot:t,navigate:a}){let n=null,o=null,s=null,r=!1;const m=()=>{s&&(URL.revokeObjectURL(s),s=null)},{mainEl:p,cleanup:f}=wt(t,{workspaceType:H.EMPLOYER,pageTitle:"Hồ sơ Doanh nghiệp",activePath:"/employer/company",onNavigate:d=>a(d),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
        ${tt({variant:"cards",count:2})}
      </div>
    `}),T=_("#company-status-slot",p),x=_("#employer-company-body",p),y=()=>{if(!x||!n)return;T&&(T.innerHTML=_e(n.verificationStatus));const d=s||n.logoUrl,h=d?`<img src="${e(d)}" alt="Logo ${e(n.companyName)}" />`:g("building","icon-lg"),L=(Array.isArray(n.industries)?n.industries:[]).map(S=>`<option value="${e(S.id)}" ${String(n.industryId||"")===String(S.id)?"selected":""}>${e(S.name)}</option>`).join(""),E=Hn.map(S=>`<option value="${e(S)}" ${n.companySize===S?"selected":""}>${e(S)}</option>`).join("");x.innerHTML=`
      ${On(n.verificationStatus)}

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
            ${_e(n.verificationStatus)}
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
                    ${L}
                  </select>
                  <span class="form-error" data-error-for="industryId"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-size">Quy mô nhân sự</label>
                  <select id="ec-size" name="companySize" class="form-select">
                    <option value="">-- Chọn quy mô --</option>
                    ${E}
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
    `},k=async()=>{if(x){x.innerHTML=tt({variant:"cards",count:2});try{const{data:d}=await j.get("/employer/company");if(r)return;n=d,y()}catch(d){if(r)return;x.innerHTML=dt({title:"Không thể tải hồ sơ doanh nghiệp",message:(d==null?void 0:d.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-company"})}}},v=d=>{var L;const h=(L=d.files)==null?void 0:L[0];if(!h)return;if(!Vn.includes(h.type)){V.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),d.value="";return}if(h.size>In){V.error("Kích thước logo không được vượt quá 3MB."),d.value="";return}m(),o=h,s=URL.createObjectURL(h);const w=p==null?void 0:p.querySelector("[data-logo-preview]");w&&(w.innerHTML=`<img src="${e(s)}" alt="Xem trước logo doanh nghiệp" />`),V.info('Đã xem trước logo mới. Bấm "Lưu hồ sơ doanh nghiệp" để tải lên.')},u=async d=>{ht(d);const h=d.querySelector("[data-form-alert]");h&&(h.innerHTML="");const w=new FormData(d),L=String(w.get("industryId")||"").trim(),E={companyName:String(w.get("companyName")||"").trim(),taxCode:String(w.get("taxCode")||"").trim(),representative:String(w.get("representative")||"").trim()||null,industryId:L?Number(L):null,companySize:String(w.get("companySize")||"").trim()||null,contactEmail:String(w.get("contactEmail")||"").trim()||null,contactPhone:String(w.get("contactPhone")||"").trim()||null,address:String(w.get("address")||"").trim()||null,website:String(w.get("website")||"").trim()||null,description:String(w.get("description")||"").trim()||null},S={};if(E.companyName||(S.companyName="Vui lòng nhập tên doanh nghiệp."),E.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(E.taxCode)||(S.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):S.taxCode="Vui lòng nhập mã số thuế.",E.contactEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(E.contactEmail)&&(S.contactEmail="Email liên hệ không hợp lệ."),E.contactPhone&&!/^[0-9]{9,15}$/.test(E.contactPhone)&&(S.contactPhone="Số điện thoại liên hệ phải gồm từ 9 đến 15 chữ số."),Object.keys(S).length>0){rt(d,S);return}const $=n==null?void 0:n.taxCode,R=d.querySelector("[data-company-submit]");st(R,!0,"Đang lưu...");try{const{data:U}=await j.put("/employer/company",E);let I=U;if(o){const J=new FormData;J.append("file",o);const{data:D}=await j.post("/employer/company/logo",J);I=D,o=null,m()}n=I,ga({companyName:I.companyName,fullName:I.representative||I.companyName,verificationStatus:I.verificationStatus,avatarUrl:I.logoUrl}),$&&$!==I.taxCode?V.warning("Đã cập nhật hồ sơ. Do Mã số thuế thay đổi, trạng thái xác minh đã chuyển về Chờ duyệt."):V.success("Cập nhật hồ sơ doanh nghiệp thành công."),y()}catch(U){U instanceof ft&&U.errors&&rt(d,U.errors),h&&(h.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${g("alertCircle","icon-sm")}
            <span>${e((U==null?void 0:U.message)||"Cập nhật hồ sơ doanh nghiệp thất bại.")}</span>
          </div>
        `)}finally{st(R,!1)}},l=nt(p,"click",'[data-action="retry-company"]',()=>{k()}),b=d=>{const h=d.target;h instanceof HTMLInputElement&&h.hasAttribute("data-logo-input")&&v(h)},c=d=>{const h=d.target;h instanceof HTMLFormElement&&h.hasAttribute("data-employer-company-form")&&(d.preventDefault(),u(h))};return p==null||p.addEventListener("change",b),p==null||p.addEventListener("submit",c),k(),()=>{r=!0,m(),l(),p==null||p.removeEventListener("change",b),p==null||p.removeEventListener("submit",c),f()}}function It(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function zt({id:t,name:a,label:n,placeholder:o="",value:s=""}={}){const r=!!String(s||"").trim();return`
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
  `}function Aa(t,{onSelect:a,onInputChange:n}={}){const o=new Map;let s=-1;const r=c=>(t==null?void 0:t.querySelector(`[data-combo="${CSS.escape(String(c))}"]`))||null,m=c=>{if(!c)return;c.classList.remove("is-open");const d=c.querySelector(".combo-input"),h=c.querySelector(".combo-dropdown");d&&d.setAttribute("aria-expanded","false"),h&&(h.hidden=!0),s=-1},p=(c=null)=>{t==null||t.querySelectorAll(".combo-wrap.is-open").forEach(d=>{d!==c&&m(d)})},f=(c,d="")=>{if(!c)return;const h=c.getAttribute("data-combo")||"",w=c.querySelector(".combo-dropdown"),L=c.querySelector(".combo-input");if(!w||!(L instanceof HTMLInputElement))return;const E=o.get(h)||[],S=It(d),$=It(L.value),R=S?E.filter(U=>It(`${U.label||""} ${U.value||""} ${U.searchText||""}`).includes(S)):E;s=-1,R.length===0?w.innerHTML=`<div class="combo-empty">${e(i("common.noMatchingOptions"))}</div>`:w.innerHTML=R.map(U=>{const I=!!$&&It(U.label)===$;return`
            <button
              type="button"
              class="combo-opt ${I?"is-selected":""}"
              role="option"
              aria-selected="${I?"true":"false"}"
              data-combo-opt
              data-value="${e(U.value)}"
              data-label="${e(U.label)}"
            >
              ${e(U.label)}
            </button>
          `}).join(""),w.hidden=!1,c.classList.add("is-open"),L.setAttribute("aria-expanded","true")},T=(c,d)=>{var w;const h=Array.from((c==null?void 0:c.querySelectorAll("[data-combo-opt]"))||[]);if(h.length===0){s=-1;return}s=(d%h.length+h.length)%h.length,h.forEach((L,E)=>{L.classList.toggle("is-highlighted",E===s)}),(w=h[s])==null||w.scrollIntoView({block:"nearest"})},x=(c,d)=>{if(!c||!d)return;const h=c.getAttribute("data-combo")||"",w=d.getAttribute("data-value")??"",L=d.getAttribute("data-label")??w,E=c.querySelector(".combo-input"),S=c.querySelector("[data-combo-clear]");E instanceof HTMLInputElement&&(E.value=L),S instanceof HTMLElement&&(S.hidden=!L.trim()),m(c),typeof a=="function"&&a(h,{value:w,label:L})},y=c=>{const d=c.target instanceof Element?c.target:null,h=d==null?void 0:d.closest(".combo-input");if(!h||!t.contains(h))return;const w=h.closest(".combo-wrap");p(w),f(w,"")},k=c=>{const d=c.target;if(!(d instanceof HTMLInputElement)||!d.classList.contains("combo-input"))return;const h=d.closest(".combo-wrap");if(!h)return;const w=h.getAttribute("data-combo")||"",L=h.querySelector("[data-combo-clear]");L instanceof HTMLElement&&(L.hidden=!d.value.trim()),p(h),f(h,d.value),typeof n=="function"&&n(w,d.value)},v=c=>{const d=c.target instanceof Element?c.target:null,h=d==null?void 0:d.closest("[data-combo-opt]");h&&t.contains(h)&&(c.preventDefault(),x(h.closest(".combo-wrap"),h))},u=c=>{const d=c.target instanceof Element?c.target:null;if(!d||!t.contains(d))return;const h=d.closest("[data-combo-clear]");if(h){const E=h.closest(".combo-wrap"),S=(E==null?void 0:E.getAttribute("data-combo"))||"",$=E==null?void 0:E.querySelector(".combo-input");$ instanceof HTMLInputElement&&($.value="",$.focus()),h instanceof HTMLElement&&(h.hidden=!0),m(E),typeof a=="function"&&a(S,null);return}const w=d.closest("[data-combo-toggle]");if(w){const E=w.closest(".combo-wrap"),S=E==null?void 0:E.classList.contains("is-open");if(p(),E&&!S){const $=E.querySelector(".combo-input");$ instanceof HTMLElement&&$.focus(),f(E,"")}return}const L=d.closest(".combo-input");if(L){const E=L.closest(".combo-wrap");E&&!E.classList.contains("is-open")&&(p(E),f(E,""))}},l=c=>{const d=c.target;if(!(d instanceof HTMLInputElement)||!d.classList.contains("combo-input"))return;const h=d.closest(".combo-wrap");if(h){if(c.key==="Escape"){m(h);return}if(c.key==="ArrowDown"){c.preventDefault(),h.classList.contains("is-open")||f(h,d.value),T(h,s+1);return}if(c.key==="ArrowUp"){c.preventDefault(),h.classList.contains("is-open")||f(h,d.value),T(h,s<=0?-1:s-1);return}if(c.key==="Enter"&&h.classList.contains("is-open")){const w=h.querySelectorAll("[data-combo-opt]");s>=0&&w[s]?(c.preventDefault(),x(h,w[s])):m(h)}}},b=c=>{const d=c.target instanceof Element?c.target:null;(!d||!d.closest(".combo-wrap"))&&p()};return t==null||t.addEventListener("focusin",y),t==null||t.addEventListener("input",k),t==null||t.addEventListener("mousedown",v),t==null||t.addEventListener("click",u),t==null||t.addEventListener("keydown",l),document.addEventListener("click",b),{setOptions:(c,d)=>{o.set(c,Array.isArray(d)?d:[])},syncValue:(c,d)=>{const h=r(c);if(!h)return;const w=h.querySelector(".combo-input"),L=h.querySelector("[data-combo-clear]");w instanceof HTMLInputElement&&(w.value=d||""),L instanceof HTMLElement&&(L.hidden=!String(d||"").trim())},cleanup:()=>{t==null||t.removeEventListener("focusin",y),t==null||t.removeEventListener("input",k),t==null||t.removeEventListener("mousedown",v),t==null||t.removeEventListener("click",u),t==null||t.removeEventListener("keydown",l),document.removeEventListener("click",b)}}}function Na(t){if(!t||t.totalPages<=1)return t&&typeof t.totalElements=="number"?`<div class="table-footer"><span class="text-sm text-muted">${e(i("common.totalRecords",{total:t.totalElements}))}</span></div>`:"";const{page:a=0,totalPages:n=1,totalElements:o=0,size:s=10}=t,r=o===0?0:a*s+1,m=Math.min((a+1)*s,o),p=[],f=5;let T=Math.max(0,a-Math.floor(f/2)),x=Math.min(n-1,T+f-1);T=Math.max(0,x-f+1);for(let y=T;y<=x;y+=1)p.push(y);return`
    <div class="table-footer">
      <span class="text-sm text-muted">
        ${e(i("common.showingRecords",{start:r,end:m,total:o}))}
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
        ${p.map(y=>`
          <button
            type="button"
            class="page-btn ${y===a?"is-active":""}"
            data-page="${y}"
            ${y===a?'aria-current="page"':""}
          >
            ${y+1}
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
  `}const ve=new WeakMap;function Pt(t={},a){const n=typeof Element<"u"&&t instanceof Element,o=n?t:null,s=n?a||{}:t||{},{columns:r=[],rows:m=[],loading:p=!1,error:f=null,empty:T={},emptyIconName:x="",emptyTitle:y="",emptyDescription:k="",emptyCtaLabel:v="",emptyCtaAction:u="",pagination:l=null}=s,b={iconName:T.iconName||x||"inbox",title:T.title||y||i("common.emptyTableTitle"),description:T.description||k||i("common.emptyTableDesc"),ctaLabel:T.ctaLabel||v||"",ctaAction:T.ctaAction||u||""};let c;if(p)c=tt({variant:"table",count:5});else if(f)c=dt({message:f,retryAction:"table-retry"});else if(!m||m.length===0)c=Lt(b);else{const d=h=>h==="right"?"table-cell-right":h==="center"?"table-cell-center":"";c=`
      <div class="table-card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                ${r.map(h=>`<th class="${d(h.align)}" scope="col">${e(h.label)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${m.map(h=>`
                <tr>
                  ${r.map(w=>{const L=typeof w.render=="function"?w.render(h):e(h[w.key]??"—");return`<td class="${d(w.align)}">${L}</td>`}).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        ${l?Na(l):""}
      </div>
    `}if(o){const d=ve.get(o);if(typeof d=="function"&&(d(),ve.delete(o)),o.innerHTML=c,l&&typeof l.onPageChange=="function"){const h=Da(o,l.onPageChange);ve.set(o,h)}}return c}function Da(t,a){const n=o=>{const s=o.target instanceof Element?o.target.closest("[data-page]"):null;if(!s||s.hasAttribute("disabled"))return;const r=Number(s.getAttribute("data-page"));!Number.isNaN(r)&&r>=0&&a(r)};return t.addEventListener("click",n),()=>t.removeEventListener("click",n)}const Bn={DRAFT:{label:"Bản nháp",cls:"badge-slate"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}},Un=["Không yêu cầu","Dưới 1 năm","1-2 năm","2-3 năm","3-5 năm","Trên 5 năm"],jn=["Hà Nội","TP. Hồ Chí Minh","Đà Nẵng","Hải Phòng","Cần Thơ","Bình Dương","Đồng Nai","Làm việc từ xa"],Jn=["Toàn thời gian","Bán thời gian","Hybrid","Làm việc từ xa (Remote)","Thực tập","Freelance / Hợp đồng"],Fn=["Thực tập sinh","Fresher","Nhân viên (Junior)","Chuyên viên (Middle)","Trưởng nhóm (Senior)","Trưởng phòng (Manager)"];function ie(t=[],a=[]){const n=new Set,o=[],s=r=>{const m=typeof r=="string"?r.trim():String((r==null?void 0:r.name)||"").trim();if(!m)return;const p=It(m);n.has(p)||(n.add(p),o.push({value:m,label:m}))};return(t||[]).forEach(s),(a||[]).forEach(s),o}function Xt({id:t,name:a,placeholder:n="",value:o="",maxlength:s=120,required:r=!1}={}){const m=!!String(o||"").trim();return`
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
        ${m?"":"hidden"}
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
  `}function Kn(){const t=new Date,a=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return`${a}-${n}-${o}`}function Gn(t){const a=Bn[t.status]||{label:t.status,cls:"badge-slate"};return`
    <div class="flex items-center gap-1 flex-wrap">
      <span class="badge ${e(a.cls)}">${e(a.label)}</span>
      ${t.expired&&t.status==="APPROVED"?`<span class="badge badge-red">${g("clock","icon-sm")}<span>Quá hạn</span></span>`:""}
      ${t.filled?`<span class="badge badge-amber">${g("lock","icon-sm")}<span>Đã tuyển đủ (${e(t.hiredCount)}/${e(t.quantity)})</span></span>`:t.hiredCount>0?`<span class="badge badge-blue">Đã tuyển ${e(t.hiredCount)}/${e(t.quantity)}</span>`:""}
    </div>
  `}function oe({job:t=null,categories:a=null,onSaved:n}={}){const o=!!t,s=o&&t.status==="APPROVED";let r=!1,m="draft";const p=Kn(),f=(t==null?void 0:t.deadline)||p,T=(a==null?void 0:a.industries)||[],x=T.find(S=>String(S.id)===String((t==null?void 0:t.industryId)??"")),y=(t==null?void 0:t.industryName)||(x==null?void 0:x.name)||"";let k=(t==null?void 0:t.industryId)!=null?String(t.industryId):"",v=null;const u=new mt({title:o?"Chỉnh sửa Tin tuyển dụng":"Đăng tin tuyển dụng mới",size:"lg",onClose:()=>{v==null||v.cleanup(),v=null},content:`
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
            <input type="hidden" name="industryId" value="${e(k)}" />
            ${Xt({id:"ej-industry",name:"industryText",value:y,placeholder:"Nhập hoặc chọn ngành nghề (VD: Công nghệ thông tin)",maxlength:120})}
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
            min="${e(p)}"
            value="${e(f)}"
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
    `}).open(),l=u.dialogEl,b=l==null?void 0:l.querySelector("#employer-job-form"),c=l==null?void 0:l.querySelector("#emp-job-form-alert"),d=b==null?void 0:b.querySelector('input[name="industryId"]'),h=S=>{k=S?String(S):"",d instanceof HTMLInputElement&&(d.value=k)};b&&(v=Aa(b,{onSelect:(S,$)=>{S==="industryText"&&h(($==null?void 0:$.value)||"")},onInputChange:(S,$)=>{if(S==="industryText"){const R=It($);if(!R)h("");else{const U=T.find(I=>It(I.name)===R);h(U?U.id:"")}}}}),v.setOptions("industryText",T.map(S=>({value:String(S.id),label:S.name}))),v.setOptions("location",ie((a==null?void 0:a.locations)||[],jn)),v.setOptions("workType",ie((a==null?void 0:a.workTypes)||[],Jn)),v.setOptions("level",ie((a==null?void 0:a.levels)||[],Fn)),v.setOptions("experienceReq",ie(Un,(a==null?void 0:a.experiences)||[])));const w=S=>{l==null||l.querySelectorAll("[data-ej-submit]").forEach($=>{$.disabled=S})},L=S=>{c&&(c.className="form-alert form-alert-error",c.innerHTML=`${g("alertCircle","icon-sm")}<span>${e(S)}</span>`)},E=async S=>{if(!b||r)return;m=S,ht(b),c&&(c.className="hidden",c.innerHTML="");const $=new FormData(b),R=String($.get("title")||"").trim(),U=String($.get("industryId")||"").trim(),I=String($.get("location")||"").trim(),J=String($.get("workType")||"").trim(),D=String($.get("level")||"").trim(),C=String($.get("experienceReq")||"").trim(),A=Number($.get("quantity")),O=Number($.get("salaryMin")),F=Number($.get("salaryMax")),Y=String($.get("deadline")||"").trim(),X=String($.get("description")||"").trim(),q=String($.get("requirements")||"").trim(),z=String($.get("benefits")||"").trim(),N={};if(R||(N.title="Vui lòng nhập tiêu đề tin tuyển dụng."),I||(N.location="Vui lòng chọn địa điểm làm việc."),J||(N.workType="Vui lòng chọn hình thức làm việc."),D||(N.level="Vui lòng chọn cấp bậc."),(!Number.isInteger(A)||A<=0)&&(N.quantity="Số lượng tuyển phải lớn hơn 0."),(!Number.isFinite(O)||O<=0)&&(N.salaryMin="Mức lương tối thiểu phải lớn hơn 0."),!Number.isFinite(F)||F<=0?N.salaryMax="Mức lương tối đa phải lớn hơn 0.":Number.isFinite(O)&&F<O&&(N.salaryMax="Mức lương tối đa phải lớn hơn hoặc bằng mức lương tối thiểu."),Y?Y<p&&(N.deadline="Hạn nộp hồ sơ phải từ ngày hôm nay trở đi."):N.deadline="Vui lòng chọn hạn nộp hồ sơ.",X||(N.description="Vui lòng nhập mô tả công việc."),q||(N.requirements="Vui lòng nhập yêu cầu ứng viên."),Object.keys(N).length>0){rt(b,N);return}const P={title:R,industryId:U?Number(U):null,location:I,workType:J,level:D,experienceReq:C||null,quantity:A,salaryMin:O,salaryMax:F,description:X,requirements:q,benefits:z||null,deadline:Y,submitForReview:m==="review"};r=!0,w(!0);try{const W=o?await j.put(`/employer/jobs/${encodeURIComponent(t.id)}`,P):await j.post("/employer/jobs",P);V.success((W==null?void 0:W.message)||(o?"Đã cập nhật tin tuyển dụng.":"Đã tạo tin tuyển dụng.")),u.close(),typeof n=="function"&&n(W==null?void 0:W.data)}catch(W){r=!1,w(!1),W instanceof ft&&W.errors&&rt(b,W.errors),L((W==null?void 0:W.message)||"Không thể lưu tin tuyển dụng. Vui lòng thử lại.")}};l&&nt(l,"click","[data-ej-submit]",(S,$)=>{const R=$.getAttribute("data-ej-submit")||"draft";E(R)})}function Wn({appRoot:t,navigate:a}){var D;let n=!1,o=[],s=null,r=((D=ot().user)==null?void 0:D.verificationStatus)||"PENDING",m="",p="ALL",f=null,T=!0;const{mainEl:x,cleanup:y}=wt(t,{workspaceType:H.EMPLOYER,pageTitle:"Quản lý Tin tuyển dụng",activePath:"/employer/jobs",onNavigate:C=>a(C),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
        ${tt({variant:"table",count:5})}
      </section>
    `}),k=_("#emp-verification-banner",x),v=_("#emp-jobs-kpis",x),u=_("#emp-jobs-search",x),l=_("#emp-jobs-status-filter",x),b=_("#emp-jobs-table-container",x),c=_("#btn-create-job",x),d=()=>{const C=r==="VERIFIED";if(c&&(c.disabled=!C,c.title=C?"Đăng tin tuyển dụng mới":"Tài khoản doanh nghiệp cần được Quản trị viên xác minh trước khi đăng tin."),!!k){if(C){k.innerHTML="";return}k.innerHTML=`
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
    `}},h=()=>{if(!v)return;const C=o.length,A=o.filter(X=>X.status==="APPROVED").length,O=o.filter(X=>X.status==="PENDING").length,F=o.filter(X=>X.status==="DRAFT").length,Y=o.reduce((X,q)=>X+(Number(q.applicationCount)||0),0);v.innerHTML=`
      <div class="stat-card"><div class="text-xs text-muted">Tổng tin</div><div class="stat-card-value">${e(C)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Đang tuyển</div><div class="stat-card-value" style="color: var(--green);">${e(A)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Chờ duyệt</div><div class="stat-card-value" style="color: var(--amber);">${e(O)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Bản nháp</div><div class="stat-card-value">${e(F)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Tổng hồ sơ nộp</div><div class="stat-card-value" style="color: var(--pr);">${e(Y)}</div></div>
    `},w=()=>{const C=m.trim().toLowerCase();return o.filter(A=>p!=="ALL"&&A.status!==p?!1:C?[A.title,A.location,A.industryName,A.level,A.workType].filter(Boolean).join(" ").toLowerCase().includes(C):!0)},L=()=>{if(!b)return;const C=w();b.innerHTML=Pt({loading:T,error:f,rows:C,empty:{iconName:"briefcase",title:o.length===0?"Chưa có tin tuyển dụng nào":"Không có tin tuyển dụng khớp bộ lọc",description:o.length===0?"Tạo tin tuyển dụng đầu tiên để tiếp cận hàng nghìn ứng viên tiềm năng trên JobWeb.":"Thử thay đổi từ khóa tìm kiếm hoặc chọn trạng thái khác.",ctaLabel:o.length===0&&r==="VERIFIED"?"Đăng tin mới":"",ctaAction:o.length===0&&r==="VERIFIED"?"create-job-empty":""},columns:[{key:"title",label:"Tin tuyển dụng",render:A=>`
            <div style="min-width: 240px;">
              <button
                type="button"
                class="job-card-title-btn"
                data-emp-job-action="preview"
                data-job-id="${e(A.id)}"
              >
                ${e(A.title)}
              </button>
              <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
                <span>${e(A.location)}</span>
                <span>·</span>
                <span>${e(A.workType)}</span>
                <span>·</span>
                <span style="color: var(--pr); font-weight: 600;">${e(At(A.salaryMin,A.salaryMax))}</span>
              </div>
              ${A.moderationReason&&(A.status==="REJECTED"||A.status==="HIDDEN")?`<div class="emp-moderation-reason mt-2">
                      ${g("alertCircle","icon-sm")}
                      <span><strong>Lý do:</strong> ${e(A.moderationReason)}</span>
                    </div>`:""}
            </div>
          `},{key:"status",label:"Trạng thái",render:A=>Gn(A)},{key:"deadline",label:"Hạn nộp",render:A=>`<span class="text-sm">${e(bt(A.deadline))}</span>`},{key:"metrics",label:"Lượt xem / Hồ sơ",align:"center",render:A=>`
            <div class="flex items-center justify-center gap-3 text-xs">
              <span class="badge badge-slate" title="Lượt xem">
                ${g("eye","icon-sm")}
                <span>${e(A.viewCount)}</span>
              </span>
              <span class="badge badge-blue" title="Hồ sơ đã nộp">
                ${g("users","icon-sm")}
                <span>${e(A.applicationCount)}</span>
              </span>
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:A=>{const O=r==="VERIFIED"&&(A.status==="DRAFT"||A.status==="REJECTED"),F=A.status==="APPROVED"||A.status==="PENDING"||A.status==="HIDDEN";return`
              <div class="flex items-center justify-end gap-1 flex-wrap">
                ${O?`<button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-emp-job-action="submit-review"
                        data-job-id="${e(A.id)}"
                        title="Gửi Quản trị viên duyệt tin"
                      >
                        ${g("send","icon-sm")}
                        <span>Gửi duyệt</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-emp-job-action="edit"
                  data-job-id="${e(A.id)}"
                >
                  ${g("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${F?`<button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        data-emp-job-action="close"
                        data-job-id="${e(A.id)}"
                      >
                        ${g("lock","icon-sm")}
                        <span>Đóng tin</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  style="color: var(--red);"
                  data-emp-job-action="delete"
                  data-job-id="${e(A.id)}"
                  title="Xóa tin tuyển dụng"
                >
                  ${g("trash","icon-sm")}
                  <span>Xóa</span>
                </button>
              </div>
            `}}]})},E=async()=>{var C;T=!0,f=null,L();try{const[A,O,F]=await Promise.all([j.get("/employer/jobs"),s?Promise.resolve({data:s}):j.get("/categories").catch(()=>({data:null})),j.get("/employer/company").catch(()=>({data:null}))]);if(n)return;o=Array.isArray(A.data)?A.data:[],O!=null&&O.data&&(s=O.data),(C=F==null?void 0:F.data)!=null&&C.verificationStatus&&(r=F.data.verificationStatus),T=!1,d(),h(),L()}catch(A){if(n)return;T=!1,f=(A==null?void 0:A.message)||"Không thể tải danh sách tin tuyển dụng.",L()}},S=async C=>{if(C.expired){V.warning("Tin đã quá hạn nộp hồ sơ. Vui lòng cập nhật hạn nộp mới trước khi gửi duyệt."),oe({job:C,categories:s,onSaved:()=>E()});return}try{const A=await j.put(`/employer/jobs/${encodeURIComponent(C.id)}`,{title:C.title,industryId:C.industryId,location:C.location,workType:C.workType,level:C.level,experienceReq:C.experienceReq,quantity:C.quantity,salaryMin:C.salaryMin,salaryMax:C.salaryMax,description:C.description,requirements:C.requirements,benefits:C.benefits,deadline:C.deadline,submitForReview:!0});V.success((A==null?void 0:A.message)||"Đã gửi tin tuyển dụng chờ kiểm duyệt."),E()}catch(A){V.error((A==null?void 0:A.message)||"Không thể gửi duyệt tin tuyển dụng.")}},$=async C=>{if(await yt({title:"Đóng tin tuyển dụng?",message:`Tin "${C.title}" sẽ chuyển sang trạng thái Đã đóng (CLOSED) và ngừng hiển thị trên cổng tìm kiếm. Bạn có chắc chắn muốn đóng?`,confirmLabel:"Đóng tin",variant:"primary"}))try{const O=await j.patch(`/employer/jobs/${encodeURIComponent(C.id)}/close`);V.success((O==null?void 0:O.message)||"Đã đóng tin tuyển dụng."),E()}catch(O){V.error((O==null?void 0:O.message)||"Không thể đóng tin tuyển dụng.")}},R=async C=>{const A=Number(C.applicationCount)>0;if(await yt({title:A?"Đóng tin có hồ sơ ứng tuyển?":"Xóa tin tuyển dụng?",message:A?`Tin "${C.title}" đã có ${C.applicationCount} hồ sơ ứng tuyển. Để bảo toàn dữ liệu ứng viên, hệ thống sẽ tự động chuyển tin sang trạng thái Đã đóng (CLOSED) thay vì xóa.`:`Tin "${C.title}" chưa có hồ sơ ứng tuyển và sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày). Bạn có chắc chắn?`,confirmLabel:A?"Chuyển sang Đã đóng":"Chuyển vào Thùng rác",variant:A?"primary":"danger"}))try{const F=await j.delete(`/employer/jobs/${encodeURIComponent(C.id)}`);V.success((F==null?void 0:F.message)||"Thao tác thành công."),E()}catch(F){V.error((F==null?void 0:F.message)||"Không thể xóa tin tuyển dụng.")}},U=C=>{var A;m=((A=C.target)==null?void 0:A.value)||"",L()},I=C=>{var A;p=((A=C.target)==null?void 0:A.value)||"ALL",L()};u==null||u.addEventListener("input",U),l==null||l.addEventListener("change",I);const J=nt(x,"click","[data-emp-job-action], [data-emp-job-nav], [data-action]",(C,A)=>{const O=A.getAttribute("data-emp-job-nav");if(O){a(O);return}const F=A.getAttribute("data-action");if(F==="table-retry"){E();return}if(F==="create-job-empty"){oe({categories:s,onSaved:()=>E()});return}const Y=A.getAttribute("data-emp-job-action");if(Y==="create"){if(r!=="VERIFIED"){V.warning("Hồ sơ doanh nghiệp chưa được xác minh. Vui lòng chờ Quản trị viên duyệt.");return}oe({categories:s,onSaved:()=>E()});return}const X=Number(A.getAttribute("data-job-id")),q=o.find(z=>z.id===X);if(q){if(Y==="preview"){ae(q.id);return}if(Y==="edit"){oe({job:q,categories:s,onSaved:()=>E()});return}if(Y==="submit-review"){S(q);return}if(Y==="close"){$(q);return}Y==="delete"&&R(q)}});return d(),E(),()=>{n=!0,u==null||u.removeEventListener("input",U),l==null||l.removeEventListener("change",I),J(),y()}}const ze=[{value:"REVIEWING",label:"Đang xem xét (REVIEWING)"},{value:"ACCEPTED",label:"Hồ sơ phù hợp (ACCEPTED)"},{value:"INTERVIEW",label:"Hẹn phỏng vấn (INTERVIEW)"},{value:"HIRED",label:"Đã tuyển chính thức (HIRED)"},{value:"REJECTED",label:"Từ chối hồ sơ (REJECTED)"}];function _n(t,{onUpdated:a}={}){const n=t.status==="WITHDRAWN",o=ze.some(l=>l.value===t.status)?t.status:"REVIEWING",s=t.cvSnapshot||{};let r=null;const m=new mt({title:`Xử lý hồ sơ — ${t.seekerName||"Ứng viên"}`,size:"lg",content:`
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <strong style="font-size: 1rem;">${e(t.seekerName||"Ứng viên")}</strong>
                  ${me(t.status)}
                </div>
                <div class="text-sm text-muted mt-1">
                  Vị trí: <strong style="color: var(--tx);">${e(t.jobTitle)}</strong>
                </div>
                <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                  ${t.seekerEmail?`<span class="inline-flex items-center gap-1">${g("mail","icon-sm")}<span>${e(t.seekerEmail)}</span></span>`:""}
                  ${t.seekerPhone?`<span class="inline-flex items-center gap-1">${g("phone","icon-sm")}<span>${e(t.seekerPhone)}</span></span>`:""}
                  <span class="inline-flex items-center gap-1">${g("clock","icon-sm")}<span>Nộp lúc: ${e(Ct(t.createdAt))}</span></span>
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

        ${De(t.interviewTime,t.interviewLocation)}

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
    `,footer:n?'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>':"",onClose:()=>{r&&r()}}).open(),p=m.dialogEl;if(!p)return;r=nt(p,"click",'[data-ats-action="view-cv"]',()=>{Me(t.cvSnapshot)});const f=p.querySelector("#ats-status-form"),T=p.querySelector("#ats-status"),x=p.querySelector("#ats-interview-fields"),y=p.querySelector("#ats-feedback-req"),k=p.querySelector("#ats-form-alert"),v=p.querySelector("[data-ats-submit]"),u=()=>{const l=(T==null?void 0:T.value)||"";x==null||x.classList.toggle("hidden",l!=="INTERVIEW"),y==null||y.classList.toggle("hidden",l!=="REJECTED")};T==null||T.addEventListener("change",()=>{ht(f),u()}),f==null||f.addEventListener("submit",async l=>{var E,S,$,R,U,I;l.preventDefault(),ht(f),k&&(k.className="hidden",k.textContent="");const b=(T==null?void 0:T.value)||"",c=((S=(E=f.querySelector("#ats-interview-time"))==null?void 0:E.value)==null?void 0:S.trim())||"",d=((R=($=f.querySelector("#ats-interview-location"))==null?void 0:$.value)==null?void 0:R.trim())||"",h=((I=(U=f.querySelector("#ats-feedback"))==null?void 0:U.value)==null?void 0:I.trim())||"",w={};if(b==="INTERVIEW"&&(c||(w.interviewTime="Vui lòng chọn thời gian phỏng vấn."),d||(w.interviewLocation="Vui lòng nhập địa điểm hoặc link phỏng vấn.")),b==="REJECTED"&&!h&&(w.employerFeedback="Vui lòng nhập lý do/phản hồi khi từ chối ứng viên."),Object.keys(w).length>0){rt(f,w);return}const L={status:b,employerFeedback:h||null,interviewTime:b==="INTERVIEW"&&c?c:null,interviewLocation:b==="INTERVIEW"?d:null};st(v,!0,"Đang cập nhật...");try{const J=await j.patch(`/employer/applications/${t.id}/status`,L);V.success("Đã cập nhật trạng thái hồ sơ và gửi thông báo cho ứng viên."),m.close(),typeof a=="function"&&a(J==null?void 0:J.data)}catch(J){J instanceof ft&&J.fieldErrors&&Object.keys(J.fieldErrors).length>0?rt(f,J.fieldErrors):k&&(k.className="form-alert form-alert-error mb-3",k.textContent=(J==null?void 0:J.message)||"Không thể cập nhật trạng thái hồ sơ.")}finally{st(v,!1)}})}function zn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=wt(t,{workspaceType:H.EMPLOYER,pageTitle:"Hồ sơ Ứng viên (ATS)",activePath:"/employer/candidates",onNavigate:E=>a(E),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
              ${Ee.map(E=>`<option value="${e(E)}">${e(Wt[E].label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="ats-table-wrap">
        ${tt(5)}
      </div>
    `}),s=_("#ats-kpi-grid",n),r=_("#ats-search-input",n),m=_("#ats-job-filter",n),p=_("#ats-status-filter",n),f=_("#ats-table-wrap",n);let T=[],x=[],y="",k="",v="";const u=()=>{if(!s)return;const E=x.length,S=x.filter(I=>I.status==="SUBMITTED"||I.status==="REVIEWING").length,$=x.filter(I=>I.status==="INTERVIEW").length,R=x.filter(I=>I.status==="ACCEPTED").length,U=[{label:"Tổng hồ sơ",value:E,iconName:"users"},{label:"Chờ xử lý / Xem xét",value:S,iconName:"clock"},{label:"Đã hẹn phỏng vấn",value:$,iconName:"calendar"},{label:"Đánh giá phù hợp",value:R,iconName:"checkCircle"}];s.innerHTML=U.map(I=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${e(I.label)}</span>
            <span class="stat-card-icon">${g(I.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${e(I.value)}</div>
        </div>
      `).join("")},l=()=>{if(!f)return;const E=y.trim().toLowerCase(),S=x.filter($=>E?($.seekerName||"").toLowerCase().includes(E)||($.seekerEmail||"").toLowerCase().includes(E)||($.cvTitle||"").toLowerCase().includes(E)||($.jobTitle||"").toLowerCase().includes(E):!0);Pt(f,{columns:[{key:"seekerName",label:"Ứng viên",render:$=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${e($.seekerName||"Ứng viên")}</div>
              <div class="text-xs text-muted">${e($.seekerEmail||"")} ${$.seekerPhone?`· ${e($.seekerPhone)}`:""}</div>
            </div>
          `},{key:"jobTitle",label:"Vị trí ứng tuyển",render:$=>`
            <div>
              <div class="font-medium">${e($.jobTitle)}</div>
              <div class="text-xs text-muted">CV: ${e($.cvTitle||"CV ứng tuyển")}</div>
            </div>
          `},{key:"createdAt",label:"Ngày nộp",render:$=>`<span class="text-sm text-muted">${e(Ct($.createdAt))}</span>`},{key:"status",label:"Trạng thái",render:$=>`
            <div class="flex-col gap-1">
              ${me($.status)}
              ${$.status==="INTERVIEW"&&$.interviewTime?`<span class="text-xs text-muted">${e(Ct($.interviewTime))}</span>`:""}
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:$=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-soft btn-sm"
                data-cand-action="view-cv"
                data-id="${e($.id)}"
              >
                ${g($.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                <span>Xem CV</span>
              </button>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-cand-action="process"
                data-id="${e($.id)}"
              >
                ${g("edit","icon-sm")}
                <span>Xử lý</span>
              </button>
            </div>
          `}],rows:S,emptyTitle:"Chưa có hồ sơ ứng tuyển nào",emptyDescription:k||v||E?"Không tìm thấy hồ sơ nào khớp bộ lọc hiện tại.":"Khi ứng viên nộp hồ sơ vào các tin tuyển dụng của bạn, danh sách sẽ hiển thị tại đây."})},b=async()=>{f&&(f.innerHTML=tt(5));try{const E=new URLSearchParams;k&&E.set("jobId",k),v&&E.set("status",v);const S=E.toString()?`?${E.toString()}`:"",$=await j.get(`/employer/applications${S}`);x=Array.isArray($==null?void 0:$.data)?$.data:[],u(),l()}catch(E){f&&(f.innerHTML=dt({title:"Không thể tải danh sách hồ sơ ứng viên",message:(E==null?void 0:E.message)||"Vui lòng thử lại sau.",retryAttr:'data-cand-action="refresh"'}))}},c=async()=>{try{const E=await j.get("/employer/jobs");T=Array.isArray(E==null?void 0:E.data)?E.data:[],m&&(m.innerHTML=['<option value="">Tất cả tin tuyển dụng</option>',...T.map(S=>`<option value="${e(S.id)}">${e(S.title)} (${e(S.applicationCount??0)})</option>`)].join(""))}catch{}},d=()=>{y=(r==null?void 0:r.value)||"",l()},h=()=>{k=(m==null?void 0:m.value)||"",b()},w=()=>{v=(p==null?void 0:p.value)||"",b()};r==null||r.addEventListener("input",d),m==null||m.addEventListener("change",h),p==null||p.addEventListener("change",w);const L=nt(n,"click","[data-cand-action]",(E,S)=>{const $=S.getAttribute("data-cand-action");if($==="refresh"){b();return}const R=S.getAttribute("data-id"),U=x.find(I=>String(I.id)===String(R));if(U){if($==="view-cv"){Me(U.cvSnapshot);return}$==="process"&&_n(U,{onUpdated:()=>b()})}});return c(),b(),()=>{r==null||r.removeEventListener("input",d),m==null||m.removeEventListener("change",h),p==null||p.removeEventListener("change",w),L(),o()}}function Xn(t){return t?t.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function Yn(t){var r,m,p,f;const a=Array.isArray((r=t.content)==null?void 0:r.skills)?t.content.skills.slice(0,6):[],n=((m=t.content)==null?void 0:m.headline)||t.title,o=t.cvType==="UPLOAD",s=St((p=t.content)==null?void 0:p.avatarUrl)||St(t.seekerAvatarUrl);return`
    <article class="card talent-card" data-talent-cv-id="${e(t.cvId)}">
      <div class="card-body flex-col gap-3">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3" style="min-width: 0;">
            <span class="talent-avatar">
              ${s?`<img src="${e(s)}" alt="${e(t.seekerName)}" />`:e(Xn(t.seekerName))}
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

        ${(f=t.content)!=null&&f.objective?`<p class="text-sm text-muted talent-summary">${e(t.content.objective)}</p>`:""}

        ${a.length>0?`
          <div class="flex items-center gap-1 flex-wrap">
            ${a.map(T=>`<span class="job-meta-pill">${e(T.name)} ${Number.isFinite(Number(T.level))?`(${e(T.level)}%)`:""}</span>`).join("")}
          </div>
        `:""}

        <div class="flex items-center gap-3 flex-wrap text-xs text-muted">
          ${t.seekerEmail?`<span class="inline-flex items-center gap-1">${g("mail","icon-sm")}<span>${e(t.seekerEmail)}</span></span>`:""}
          ${t.seekerPhone?`<span class="inline-flex items-center gap-1">${g("phone","icon-sm")}<span>${e(t.seekerPhone)}</span></span>`:""}
          ${t.seekerAddress?`<span class="inline-flex items-center gap-1">${g("mapPin","icon-sm")}<span>${e(t.seekerAddress)}</span></span>`:""}
        </div>

        <div class="flex items-center justify-between flex-wrap gap-2 pt-3" style="border-top: 1px solid var(--bd);">
          <span class="text-xs text-muted">Cập nhật: ${e(Ct(t.updatedAt))}</span>
          ${o?St(t.fileUrl)?`<a
                    href="${e(St(t.fileUrl))}"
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
  `}function Qn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=wt(t,{workspaceType:H.EMPLOYER,pageTitle:"Kho CV Công khai",activePath:"/employer/talents",onNavigate:u=>a(u),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
        ${tt(4)}
      </div>
    `}),s=_("#talent-search-form",n),r=_("#talent-keyword",n),m=_("#talent-type-filter",n),p=_("#talent-grid-wrap",n);let f=[];const T=()=>{if(p){if(f.length===0){p.innerHTML=Lt({iconName:"users",title:"Chưa tìm thấy CV công khai phù hợp",description:"Hãy thử từ khóa rộng hơn hoặc đặt lại bộ lọc để xem toàn bộ ứng viên đang tìm việc."});return}p.innerHTML=`
      <div class="text-xs text-muted mb-3">Tìm thấy <strong>${e(f.length)}</strong> hồ sơ ứng viên công khai.</div>
      <div class="talent-grid">
        ${f.map(Yn).join("")}
      </div>
    `}},x=async()=>{var u;p&&(p.innerHTML=tt(4));try{const l=new URLSearchParams,b=((u=r==null?void 0:r.value)==null?void 0:u.trim())||"",c=(m==null?void 0:m.value)||"";b&&l.set("keyword",b),c&&l.set("cvType",c);const d=l.toString()?`?${l.toString()}`:"",h=await j.get(`/employer/talents${d}`);f=Array.isArray(h==null?void 0:h.data)?h.data:[],T()}catch(l){p&&(p.innerHTML=dt({title:"Không thể tải Kho CV công khai",message:(l==null?void 0:l.message)||"Vui lòng thử lại sau.",retryAttr:'data-talent-action="retry"'}))}},y=u=>{u.preventDefault(),x()},k=()=>x();s==null||s.addEventListener("submit",y),m==null||m.addEventListener("change",k);const v=nt(n,"click","[data-talent-action]",(u,l)=>{const b=l.getAttribute("data-talent-action");if(b==="retry"){x();return}if(b==="reset"){r&&(r.value=""),m&&(m.value=""),x();return}if(b==="preview"){const c=l.getAttribute("data-cv-id"),d=f.find(h=>String(h.cvId)===String(c));d&&Ae({title:`${d.title} — ${d.seekerName}`,templateCode:d.templateCode||"t0",content:d.content||{}})}});return x(),()=>{s==null||s.removeEventListener("submit",y),m==null||m.removeEventListener("change",k),v(),o()}}const Xe={SEEKER:{label:"Ứng viên",cls:"badge-blue"},EMPLOYER:{label:"Nhà tuyển dụng",cls:"badge-amber"},ADMIN:{label:"Quản trị viên",cls:"badge-slate"}};function Zn(t){const a=Xe[t]||{label:t,cls:"badge-slate"},n=Xe[t]?Vt(t):a.label;return`<span class="badge ${e(a.cls)}">${e(n)}</span>`}function ts(t){return t==="LOCKED"?`<span class="badge badge-red">${e(i("adminUsers.statusLocked"))}</span>`:`<span class="badge badge-green">${e(i("adminUsers.statusActive"))}</span>`}function es(t){if(!t)return"";const a=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(t));if(!a)return String(t);const[,n,o,s]=a;return kt()==="en"?`${o}/${s}/${n}`:`${s}/${o}/${n}`}function as(t,{onSaved:a}={}){var y,k,v;const n=t.role==="EMPLOYER",o=t.role==="SEEKER",s=new Date().toLocaleDateString("en-CA"),r=t.gender||"",m=t.dob?String(t.dob).slice(0,10):"",p=new mt({title:i("adminUsers.editModalTitle",{username:t.username}),size:"md",content:`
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
              <input type="date" id="au-dob" name="dob" class="form-control" max="${e(s)}" value="${e(m)}" />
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
    `}).open(),f=(y=p.dialogEl)==null?void 0:y.querySelector("#admin-edit-user-form"),T=(k=p.dialogEl)==null?void 0:k.querySelector("#admin-edit-user-alert"),x=(v=p.dialogEl)==null?void 0:v.querySelector("[data-au-submit]");f==null||f.addEventListener("submit",async u=>{var L,E,S,$,R,U,I,J,D,C,A,O,F,Y,X,q,z,N;u.preventDefault(),ht(f),T&&(T.className="hidden",T.textContent="");const l=((E=(L=f.querySelector("#au-email"))==null?void 0:L.value)==null?void 0:E.trim())||"",b=(($=(S=f.querySelector("#au-phone"))==null?void 0:S.value)==null?void 0:$.trim())||"",c=((U=(R=f.querySelector("#au-gender"))==null?void 0:R.value)==null?void 0:U.trim())||"",d=((J=(I=f.querySelector("#au-dob"))==null?void 0:I.value)==null?void 0:J.trim())||"",h={};if(l||(h.email=i("adminUsers.emailRequired")),b||(h.phone=i("adminUsers.phoneRequired")),d&&d>=s&&(h.dob=i("adminUsers.dobPastError")),Object.keys(h).length>0){rt(f,h);return}const w={email:l,phone:b,dob:n?null:d||null,gender:n?null:c||null,fullName:((C=(D=f.querySelector("#au-fullname"))==null?void 0:D.value)==null?void 0:C.trim())??null,companyName:((O=(A=f.querySelector("#au-company"))==null?void 0:A.value)==null?void 0:O.trim())??null,representative:((Y=(F=f.querySelector("#au-rep"))==null?void 0:F.value)==null?void 0:Y.trim())??null,address:((q=(X=f.querySelector("#au-address"))==null?void 0:X.value)==null?void 0:q.trim())??null,reason:((N=(z=f.querySelector("#au-reason"))==null?void 0:z.value)==null?void 0:N.trim())||null};st(x,!0,i("common.saving"));try{await j.put(`/admin/users/${t.id}`,w),V.success(i("adminUsers.updateSuccess")),p.close(),typeof a=="function"&&a()}catch(P){P instanceof ft&&P.errors&&Object.keys(P.errors).length>0?rt(f,P.errors):T&&(T.className="form-alert form-alert-error mb-3",T.textContent=(P==null?void 0:P.message)||i("adminUsers.updateError"))}finally{st(x,!1)}})}function ns({appRoot:t,navigate:a}){const n=ot().user,{mainEl:o,cleanup:s}=wt(t,{workspaceType:H.ADMIN,pageTitle:i("adminUsers.pageTitle"),activePath:"/admin/users",onNavigate:l=>a(l),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
              <option value="SEEKER">${e(Vt("SEEKER"))} (SEEKER)</option>
              <option value="EMPLOYER">${e(Vt("EMPLOYER"))} (EMPLOYER)</option>
              <option value="ADMIN">${e(Vt("ADMIN"))} (ADMIN)</option>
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
        ${tt(5)}
      </div>
    `}),r=_("#admin-users-search",o),m=_("#admin-users-role",o),p=_("#admin-users-status",o),f=_("#admin-users-table",o);let T=[];const x=()=>{f&&Pt(f,{columns:[{key:"username",label:i("adminUsers.colAccount"),render:l=>{const b=[];return l.role!=="EMPLOYER"&&l.gender&&b.push(`${i("adminUsers.genderLabel")}: ${Mt(l.gender)}`),l.dob&&b.push(`${i("adminUsers.dobLabel")}: ${es(l.dob)}`),`
            <div>
              <div class="font-semibold" style="color: var(--tx);">
                ${e(l.fullName||l.companyName||l.username)}
              </div>
              <div class="text-xs text-muted">@${e(l.username)} · ${e(l.email)} · ${e(l.phone)}</div>
              ${b.length>0?`<div class="text-xs text-muted">${e(b.join(" · "))}</div>`:""}
            </div>
          `}},{key:"role",label:"Vai trò",render:l=>Zn(l.role)},{key:"status",label:"Trạng thái",render:l=>ts(l.status)},{key:"createdAt",label:"Ngày tạo",render:l=>`<span class="text-sm text-muted">${e(Ct(l.createdAt))}</span>`},{key:"actions",label:"Thao tác",align:"right",render:l=>{const b=n&&String(n.id)===String(l.id),c=l.status==="LOCKED";return`
              <div class="flex items-center justify-end gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-users-action="edit" data-id="${e(l.id)}">
                  ${g("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${b?'<span class="badge badge-slate">Đang đăng nhập</span>':`
                  <button
                    type="button"
                    class="btn ${c?"btn-secondary":"btn-danger"} btn-sm"
                    data-users-action="toggle-lock"
                    data-id="${e(l.id)}"
                  >
                    ${g("lock","icon-sm")}
                    <span>${c?"Mở khóa":"Khóa"}</span>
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
            `}}],rows:T,emptyTitle:"Không tìm thấy tài khoản nào",emptyDescription:"Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái."})},y=async()=>{var l;f&&(f.innerHTML=tt(5));try{const b=new URLSearchParams,c=((l=r==null?void 0:r.value)==null?void 0:l.trim())||"",d=(m==null?void 0:m.value)||"",h=(p==null?void 0:p.value)||"";c&&b.set("keyword",c),d&&b.set("role",d),h&&b.set("status",h);const w=b.toString()?`?${b.toString()}`:"",L=await j.get(`/admin/users${w}`);T=Array.isArray(L==null?void 0:L.data)?L.data:[],x()}catch(b){f&&(f.innerHTML=dt({title:"Không thể tải danh sách người dùng",message:(b==null?void 0:b.message)||"Vui lòng thử lại sau.",retryAttr:'data-users-action="refresh"'}))}};let k=null;const v=()=>{clearTimeout(k),k=setTimeout(y,250)};r==null||r.addEventListener("input",v),m==null||m.addEventListener("change",y),p==null||p.addEventListener("change",y);const u=nt(o,"click","[data-users-action]",async(l,b)=>{const c=b.getAttribute("data-users-action");if(c==="refresh"){y();return}const d=b.getAttribute("data-id"),h=T.find(w=>String(w.id)===String(d));if(h){if(c==="edit"){as(h,{onSaved:y});return}if(c==="toggle-lock"){const w=h.status!=="LOCKED";let L=null;if(w){if(L=await te({title:`Khóa tài khoản @${h.username}`,description:"Tài khoản bị khóa sẽ không thể đăng nhập và tin tuyển dụng liên quan sẽ ngừng hiển thị công khai.",label:"Lý do khóa tài khoản",confirmLabel:"Khóa tài khoản",variant:"danger"}),!L)return}else if(!await yt({title:`Mở khóa tài khoản @${h.username}`,message:"Cho phép tài khoản này đăng nhập và hoạt động trở lại?"}))return;try{await j.patch(`/admin/users/${h.id}/lock`,{locked:w,reason:L}),V.success(w?"Đã khóa tài khoản.":"Đã mở khóa tài khoản."),y()}catch(E){V.error((E==null?void 0:E.message)||"Không thể thay đổi trạng thái tài khoản.")}return}if(c==="delete")try{const w=await j.get(`/admin/users/${h.id}`),L=(w==null?void 0:w.data)||h,E=[];L.relatedJobsCount>0&&E.push(`${L.relatedJobsCount} tin tuyển dụng`),L.relatedApplicationsCount>0&&E.push(`${L.relatedApplicationsCount} hồ sơ ứng tuyển`),L.relatedCvsCount>0&&E.push(`${L.relatedCvsCount} CV`);const S=E.length>0?`Cảnh báo: Tài khoản này hiện có ${E.join(", ")} liên quan.`:"Tài khoản sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày trước khi xóa vĩnh viễn).";if(!await yt({title:`Xóa mềm tài khoản @${h.username}`,message:S,confirmText:"Chuyển vào Thùng rác",danger:!0}))return;const R=await j.delete(`/admin/users/${h.id}`);V.warning((R==null?void 0:R.message)||"Đã chuyển tài khoản vào Thùng rác."),y()}catch(w){V.error((w==null?void 0:w.message)||"Không thể xóa tài khoản.")}}});return y(),()=>{clearTimeout(k),r==null||r.removeEventListener("input",v),m==null||m.removeEventListener("change",y),p==null||p.removeEventListener("change",y),u(),s()}}const ss={PENDING:{label:"Chờ xác minh",cls:"badge-amber"},VERIFIED:{label:"Đã xác minh",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"}};function is(t){const a=ss[t]||{label:t||"Chưa rõ",cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function os({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=wt(t,{workspaceType:H.ADMIN,pageTitle:"Quản lý Doanh nghiệp",activePath:"/admin/employers",onNavigate:l=>a(l),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
        ${tt(5)}
      </div>
    `}),s=_("#admin-emp-kpi",n),r=_("#admin-emp-search",n),m=_("#admin-emp-verify",n),p=_("#admin-emp-table",n);let f=[];const T=()=>{if(!s)return;const l=[{label:"Tổng doanh nghiệp",value:f.length,iconName:"building"},{label:"Chờ xác minh",value:f.filter(b=>b.verificationStatus==="PENDING").length,iconName:"clock"},{label:"Đã xác minh",value:f.filter(b=>b.verificationStatus==="VERIFIED").length,iconName:"checkCircle"},{label:"Bị từ chối",value:f.filter(b=>b.verificationStatus==="REJECTED").length,iconName:"alertCircle"}];s.innerHTML=l.map(b=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${e(b.label)}</span>
            <span class="stat-card-icon">${g(b.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${e(b.value)}</div>
        </div>
      `).join("")},x=()=>{p&&Pt(p,{columns:[{key:"companyName",label:"Doanh nghiệp",render:l=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${e(l.companyName||l.username)}</div>
              <div class="text-xs text-muted">MST: <strong>${e(l.taxCode||"—")}</strong> · @${e(l.username)}</div>
            </div>
          `},{key:"contact",label:"Liên hệ & Đại diện",render:l=>`
            <div class="text-sm">
              <div>${e(l.representative||"—")}</div>
              <div class="text-xs text-muted">${e(l.email)} · ${e(l.phone)}</div>
            </div>
          `},{key:"verificationStatus",label:"Xác minh",render:l=>is(l.verificationStatus)},{key:"status",label:"Tài khoản",render:l=>l.status==="LOCKED"?'<span class="badge badge-red">Đã khóa</span>':'<span class="badge badge-green">Hoạt động</span>'},{key:"actions",label:"Thao tác",align:"right",render:l=>`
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
          `}],rows:f,emptyTitle:"Không có doanh nghiệp nào",emptyDescription:"Không tìm thấy nhà tuyển dụng khớp với tiêu chí lọc hiện tại."})},y=async()=>{var l;p&&(p.innerHTML=tt(5));try{const b=new URLSearchParams({role:"EMPLOYER"}),c=((l=r==null?void 0:r.value)==null?void 0:l.trim())||"",d=(m==null?void 0:m.value)||"";c&&b.set("keyword",c),d&&b.set("verificationStatus",d);const h=await j.get(`/admin/users?${b.toString()}`);f=Array.isArray(h==null?void 0:h.data)?h.data:[],T(),x()}catch(b){p&&(p.innerHTML=dt({title:"Không thể tải danh sách doanh nghiệp",message:(b==null?void 0:b.message)||"Vui lòng thử lại sau.",retryAttr:'data-emp-action="refresh"'}))}};let k=null;const v=()=>{clearTimeout(k),k=setTimeout(y,250)};r==null||r.addEventListener("input",v),m==null||m.addEventListener("change",y);const u=nt(n,"click","[data-emp-action]",async(l,b)=>{const c=b.getAttribute("data-emp-action");if(c==="refresh"){y();return}const d=b.getAttribute("data-id"),h=f.find(w=>String(w.id)===String(d));if(h){if(c==="verify"){if(!await yt({title:`Xác minh doanh nghiệp "${h.companyName||h.username}"`,message:`Xác nhận Mã số thuế ${h.taxCode||"—"} hợp lệ và cấp quyền đăng tin tuyển dụng?`}))return;try{await j.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"VERIFIED",reason:"Đã đối chiếu thông tin doanh nghiệp hợp lệ."}),V.success("Đã xác minh doanh nghiệp và gửi thông báo cho NTD."),y()}catch(L){V.error((L==null?void 0:L.message)||"Không thể xác minh doanh nghiệp.")}return}if(c==="unverify"){const w=await te({title:`Hủy xác minh "${h.companyName||h.username}"`,description:"Doanh nghiệp sẽ chuyển về trạng thái Chờ xác minh và tạm ngừng quyền đăng tin mới.",label:"Lý do hủy xác minh",confirmLabel:"Hủy xác minh",variant:"danger"});if(!w)return;try{await j.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"PENDING",reason:w}),V.success("Đã đặt lại trạng thái Chờ xác minh."),y()}catch(L){V.error((L==null?void 0:L.message)||"Không thể cập nhật trạng thái xác minh.")}return}if(c==="reject"){const w=await te({title:`Từ chối xác minh "${h.companyName||h.username}"`,description:"Vui lòng nêu rõ lý do để doanh nghiệp cập nhật lại thông tin.",label:"Lý do từ chối",confirmLabel:"Từ chối xác minh",variant:"danger"});if(!w)return;try{await j.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"REJECTED",reason:w}),V.success("Đã từ chối xác minh doanh nghiệp và gửi thông báo."),y()}catch(L){V.error((L==null?void 0:L.message)||"Không thể từ chối xác minh.")}}}});return y(),()=>{clearTimeout(k),r==null||r.removeEventListener("input",v),m==null||m.removeEventListener("change",y),u(),o()}}const Ma={PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"},DRAFT:{label:"Bản nháp",cls:"badge-slate"}},rs=["ALL","PENDING","APPROVED","REJECTED","HIDDEN","CLOSED","DRAFT"];function Pa(t){const a=Ma[t]||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function ls(t){new mt({title:`Chi tiết tin tuyển dụng — #${t.id}`,size:"lg",content:`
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
          <span class="job-meta-pill">${e(At(t.salaryMin,t.salaryMax))}</span>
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
    `,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>'}).open()}function cs({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=wt(t,{workspaceType:H.ADMIN,pageTitle:"Kiểm duyệt Tin tuyển dụng",activePath:"/admin/moderation",onNavigate:v=>a(v),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
        ${tt(5)}
      </div>
    `}),s=_("#admin-mod-pills",n),r=_("#admin-mod-search",n),m=_("#admin-mod-table",n);let p=[],f="ALL";const T=()=>{s&&(s.innerHTML=rs.map(v=>{var b;const u=v==="ALL"?p.length:p.filter(c=>c.status===v).length,l=v==="ALL"?"Tất cả":((b=Ma[v])==null?void 0:b.label)||v;return`
        <button
          type="button"
          class="status-pill ${f===v?"is-active":""}"
          data-mod-pill="${e(v)}"
        >
          <span>${e(l)}</span>
          <span class="status-pill-count">${e(u)}</span>
        </button>
      `}).join(""))},x=()=>{if(!m)return;const v=((r==null?void 0:r.value)||"").trim().toLowerCase(),u=p.filter(l=>f!=="ALL"&&l.status!==f?!1:v?(l.title||"").toLowerCase().includes(v)||(l.companyName||"").toLowerCase().includes(v)||(l.location||"").toLowerCase().includes(v)||(l.industryName||"").toLowerCase().includes(v):!0);Pt(m,{columns:[{key:"title",label:"Tin tuyển dụng",render:l=>`
            <div>
              <button type="button" class="job-card-title-btn" data-mod-action="inspect" data-id="${e(l.id)}">
                ${e(l.title)}
              </button>
              <div class="text-xs text-muted mt-1">
                ${e(l.companyName||"Doanh nghiệp")} · ${e(l.location)} · ${e(At(l.salaryMin,l.salaryMax))}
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
          `}],rows:u,emptyTitle:"Không có tin tuyển dụng nào",emptyDescription:"Chưa có tin tuyển dụng nào khớp trạng thái hoặc từ khóa tìm kiếm."})},y=async()=>{m&&(m.innerHTML=tt(5));try{const v=await j.get("/admin/jobs");p=Array.isArray(v==null?void 0:v.data)?v.data:[],T(),x()}catch(v){m&&(m.innerHTML=dt({title:"Không thể tải danh sách tin tuyển dụng",message:(v==null?void 0:v.message)||"Vui lòng thử lại sau.",retryAttr:'data-mod-action="refresh"'}))}};r==null||r.addEventListener("input",x);const k=nt(n,"click","[data-mod-pill], [data-mod-action]",async(v,u)=>{const l=u.getAttribute("data-mod-pill");if(l){f=l,T(),x();return}const b=u.getAttribute("data-mod-action");if(b==="refresh"){y();return}const c=u.getAttribute("data-id"),d=p.find(h=>String(h.id)===String(c));if(d){if(b==="inspect"){ls(d);return}if(b==="approve"){if(!await yt({title:"Phê duyệt tin tuyển dụng",message:`Duyệt và cho phép hiển thị công khai tin "${d.title}"?`}))return;try{await j.patch(`/admin/jobs/${d.id}/moderate`,{action:"APPROVE"}),V.success("Đã duyệt tin tuyển dụng và thông báo cho NTD."),y()}catch(w){V.error((w==null?void 0:w.message)||"Không thể duyệt tin.")}return}if(b==="unhide"){if(!await yt({title:"Hiển thị lại tin tuyển dụng",message:`Mở hiển thị công khai trở lại cho tin "${d.title}"?`}))return;try{await j.patch(`/admin/jobs/${d.id}/moderate`,{action:"UNHIDE"}),V.success("Đã mở hiển thị lại tin tuyển dụng."),y()}catch(w){V.error((w==null?void 0:w.message)||"Không thể mở hiển thị lại tin.")}return}if(b==="reject"||b==="hide"){const h=b==="reject",w=await te({title:h?"Từ chối tin tuyển dụng":"Ẩn tin tuyển dụng",description:`Vui lòng nhập lý do rõ ràng cho tin "${d.title}". Lý do sẽ được gửi tới Nhà tuyển dụng và lưu vào Audit Log.`,label:h?"Lý do từ chối":"Lý do ẩn tin",confirmLabel:h?"Xác nhận từ chối":"Xác nhận ẩn tin",variant:"danger"});if(!w)return;try{await j.patch(`/admin/jobs/${d.id}/moderate`,{action:h?"REJECT":"HIDE",reason:w}),V.success(h?"Đã từ chối tin tuyển dụng.":"Đã ẩn tin tuyển dụng."),y()}catch(L){V.error((L==null?void 0:L.message)||"Không thể thực hiện thao tác kiểm duyệt.")}return}if(b==="delete"){const h=Number(d.applicationCount)>0?` Lưu ý: Tin này hiện có ${d.applicationCount} hồ sơ ứng tuyển.`:"",w=await te({title:"Xóa tin tuyển dụng",description:`Chuyển tin "${d.title}" vào Thùng rác (lưu giữ 30 ngày).${h} Lý do xóa sẽ được gửi tới Nhà tuyển dụng và ghi Audit Log.`,label:"Lý do xóa tin",confirmLabel:"Xác nhận xóa",variant:"danger"});if(!w)return;try{await j.delete(`/admin/jobs/${d.id}`,{params:{reason:w}}),V.success("Đã chuyển tin tuyển dụng vào Thùng rác (30 ngày)."),y()}catch(L){V.error((L==null?void 0:L.message)||"Không thể xóa tin tuyển dụng.")}}}});return y(),()=>{r==null||r.removeEventListener("input",x),k(),o()}}const Pe=[{value:"INDUSTRY",label:"Ngành nghề",cls:"badge-blue"},{value:"LOCATION",label:"Địa điểm",cls:"badge-green"},{value:"WORK_TYPE",label:"Hình thức làm việc",cls:"badge-amber"},{value:"LEVEL",label:"Cấp bậc",cls:"badge-slate"}];function ds(t){const a=Pe.find(n=>n.value===t)||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function Ye({category:t=null,onSaved:a}={}){var p,f,T;const n=!!t,o=new mt({title:n?"Chỉnh sửa Danh mục":"Thêm Danh mục mới",size:"sm",content:`
      <div id="cat-form-alert" class="hidden"></div>
      <form id="admin-cat-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="cat-type">Nhóm danh mục <span class="required">*</span></label>
          <select id="cat-type" name="type" class="form-select" required>
            ${Pe.map(x=>`<option value="${e(x.value)}"${((t==null?void 0:t.type)||"INDUSTRY")===x.value?" selected":""}>${e(x.label)} (${e(x.value)})</option>`).join("")}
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
    `}).open(),s=(p=o.dialogEl)==null?void 0:p.querySelector("#admin-cat-form"),r=(f=o.dialogEl)==null?void 0:f.querySelector("#cat-form-alert"),m=(T=o.dialogEl)==null?void 0:T.querySelector("[data-cat-submit]");s==null||s.addEventListener("submit",async x=>{var b,c,d,h,w,L;x.preventDefault(),ht(s),r&&(r.className="hidden",r.textContent="");const y=((b=s.querySelector("#cat-type"))==null?void 0:b.value)||"",k=((d=(c=s.querySelector("#cat-name"))==null?void 0:c.value)==null?void 0:d.trim())||"",v=((w=(h=s.querySelector("#cat-slug"))==null?void 0:h.value)==null?void 0:w.trim())||"",u=!!((L=s.querySelector("#cat-active"))!=null&&L.checked);if(!k){rt(s,{name:"Tên danh mục không được để trống."});return}const l={type:y,name:k,slug:v||null,active:u};st(m,!0,"Đang lưu...");try{n?(await j.put(`/admin/categories/${t.id}`,l),V.success("Đã cập nhật danh mục.")):(await j.post("/admin/categories",l),V.success("Đã thêm danh mục mới.")),o.close(),typeof a=="function"&&a()}catch(E){E instanceof ft&&E.fieldErrors&&Object.keys(E.fieldErrors).length>0?rt(s,E.fieldErrors):r&&(r.className="form-alert form-alert-error mb-3",r.textContent=(E==null?void 0:E.message)||"Không thể lưu danh mục.")}finally{st(m,!1)}})}function ps({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=wt(t,{workspaceType:H.ADMIN,pageTitle:"Quản lý Danh mục động",activePath:"/admin/categories",onNavigate:v=>a(v),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
              ${Pe.map(v=>`<option value="${e(v.value)}">${e(v.label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="admin-cat-table">
        ${tt(5)}
      </div>
    `}),s=_("#admin-cat-search",n),r=_("#admin-cat-type",n),m=_("#admin-cat-table",n);let p=[];const f=()=>{m&&Pt(m,{columns:[{key:"type",label:"Nhóm",render:v=>ds(v.type)},{key:"name",label:"Tên danh mục",render:v=>`<strong style="color: var(--tx);">${e(v.name)}</strong>`},{key:"slug",label:"Slug",render:v=>`<code class="text-xs">${e(v.slug)}</code>`},{key:"active",label:"Trạng thái",render:v=>v.active?'<span class="badge badge-green">Đang bật</span>':'<span class="badge badge-slate">Đang tắt</span>'},{key:"actions",label:"Thao tác",align:"right",render:v=>`
            <div class="flex items-center justify-end gap-2">
              <button type="button" class="btn btn-soft btn-sm" data-cat-action="edit" data-id="${e(v.id)}">
                ${g("edit","icon-sm")}
                <span>Sửa</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-cat-action="delete" data-id="${e(v.id)}" title="Xóa danh mục">
                ${g("trash","icon-sm")}
              </button>
            </div>
          `}],rows:p,emptyTitle:"Chưa có danh mục nào",emptyDescription:'Nhấn "Thêm danh mục" để bổ sung giá trị cho bộ lọc tìm kiếm.'})},T=async()=>{var v;m&&(m.innerHTML=tt(5));try{const u=new URLSearchParams,l=((v=s==null?void 0:s.value)==null?void 0:v.trim())||"",b=(r==null?void 0:r.value)||"";l&&u.set("keyword",l),b&&u.set("type",b);const c=u.toString()?`?${u.toString()}`:"",d=await j.get(`/admin/categories${c}`);p=Array.isArray(d==null?void 0:d.data)?d.data:[],f()}catch(u){m&&(m.innerHTML=dt({title:"Không thể tải danh sách danh mục",message:(u==null?void 0:u.message)||"Vui lòng thử lại sau.",retryAttr:'data-cat-action="retry"'}))}};let x=null;const y=()=>{clearTimeout(x),x=setTimeout(T,250)};s==null||s.addEventListener("input",y),r==null||r.addEventListener("change",T);const k=nt(n,"click","[data-cat-action]",async(v,u)=>{const l=u.getAttribute("data-cat-action");if(l==="retry"){T();return}if(l==="create"){Ye({onSaved:T});return}const b=u.getAttribute("data-id"),c=p.find(d=>String(d.id)===String(b));if(c){if(l==="edit"){Ye({category:c,onSaved:T});return}if(l==="delete"){if(!await yt({title:`Xóa danh mục "${c.name}"`,message:"Bạn có chắc muốn xóa danh mục này khỏi hệ thống?"}))return;try{await j.delete(`/admin/categories/${c.id}`),V.success("Đã xóa danh mục."),T()}catch(h){V.error((h==null?void 0:h.message)||"Không thể xóa danh mục.")}}}});return T(),()=>{clearTimeout(x),s==null||s.removeEventListener("input",y),r==null||r.removeEventListener("change",T),k(),o()}}const re=["#1d4ed8","#059669","#d97706","#dc2626","#64748b","#334155"];function us(t=[],a=[],{ariaLabel:n="Biểu đồ theo tháng"}={}){const o=Array.isArray(t)?t:[],s=Array.isArray(a)?a.filter(L=>L&&Array.isArray(L.values)):[];if(o.length===0||s.length===0)return`<p class="text-sm text-muted">${e(i("common.noData"))}</p>`;const r=760,m=270,p=42,f=16,T=20,x=36,y=r-p-f,k=m-T-x,v=s.flatMap(L=>L.values.map(E=>Number(E)||0)),u=Math.max(4,...v),l=Math.ceil(u/4)*4,b=y/o.length,c=Math.max(5,Math.min(15,b*.72/s.length)),d=[0,.25,.5,.75,1].map(L=>{const E=T+k*(1-L),S=Math.round(l*L);return`
        <line x1="${p}" y1="${E.toFixed(1)}" x2="${r-f}" y2="${E.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
        <text x="${p-8}" y="${(E+4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${S}</text>
      `}).join(""),h=o.map((L,E)=>{const S=p+b*E+(b-c*s.length)/2,$=String(L||"").replace(/^(\d{2})\/\d{2}(\d{2})$/,"$1/$2")||String(L||""),R=p+b*E+b/2;return`
        <g>
          ${s.map((I,J)=>{const D=Number(I.values[E])||0,C=D/l*k,A=T+k-C,O=S+J*c;return`
            <rect
              x="${O.toFixed(1)}"
              y="${A.toFixed(1)}"
              width="${Math.max(2,c-1.5).toFixed(1)}"
              height="${Math.max(0,C).toFixed(1)}"
              rx="2.5"
              fill="${e(I.color)}"
            >
              <title>${e(I.label)} (${e(L)}): ${D}</title>
            </rect>
            ${D>0?`<text x="${(O+Math.max(2,c-1.5)/2).toFixed(1)}" y="${(A-4).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#334155">${D}</text>`:""}
          `}).join("")}
          <text x="${R.toFixed(1)}" y="${m-12}" text-anchor="middle" font-size="10.5" fill="#64748b">${e($)}</text>
        </g>
      `}).join("");return`
    <div class="chart-wrap">
      <div class="sv-lg">${s.map(L=>{const E=L.values.reduce((S,$)=>S+(Number($)||0),0);return`
        <span class="sv-lg-item">
          <i class="sv-dot" style="background:${e(L.color)}"></i>
          <span>${e(L.label)}:</span>
          <b>${e(E)}</b>
        </span>
      `}).join("")}</div>
      <svg class="chart-svg" viewBox="0 0 ${r} ${m}" role="img" aria-label="${e(n)}">
        ${d}
        ${h}
      </svg>
    </div>
  `}function Qe(t=[],{centerLabel:a="Tổng"}={}){const n=Array.isArray(t)?t:[],o=n.reduce((x,y)=>x+(Number(y.count)||0),0),s=58,r=20,m=2*Math.PI*s;let p=0;const f=o===0?`<circle cx="80" cy="80" r="${s}" fill="none" stroke="#e2e8f0" stroke-width="${r}" />`:n.map((x,y)=>{const k=Number(x.count)||0;if(k<=0)return"";const v=k/o,u=v*m,l=-p*m;p+=v;const b=re[y%re.length];return`
              <circle
                cx="80"
                cy="80"
                r="${s}"
                fill="none"
                stroke="${b}"
                stroke-width="${r}"
                stroke-dasharray="${u.toFixed(2)} ${m.toFixed(2)}"
                stroke-dashoffset="${l.toFixed(2)}"
                transform="rotate(-90 80 80)"
              >
                <title>${e(x.label)}: ${k} (${Math.round(v*100)}%)</title>
              </circle>
            `}).join(""),T=n.map((x,y)=>{const k=Number(x.count)||0,v=o>0?Math.round(k/o*100):0;return`
        <div class="donut-legend-row">
          <span class="donut-legend-left">
            <span class="chart-dot" style="background: ${re[y%re.length]}"></span>
            <span>${e(x.label)}</span>
          </span>
          <span class="donut-legend-val"><strong>${e(k)}</strong> <span class="text-muted">(${v}%)</span></span>
        </div>
      `}).join("");return`
    <div class="donut-layout">
      <svg class="donut-svg" viewBox="0 0 160 160" role="img" aria-label="${e(a)}">
        ${f}
        <text x="80" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">${o}</text>
        <text x="80" y="96" text-anchor="middle" font-size="11" fill="#64748b">${e(a)}</text>
      </svg>
      <div class="donut-legend">
        ${T}
      </div>
    </div>
  `}const be=["users","jobs","applications","conversion"],le=10,ms=["TODAY","7D","30D","90D","THIS_MONTH","THIS_QUARTER"];function Ra(t){return t.split("-").reverse().join("/")}function hs(t,a){const n=[["kpiUsers","totalUsers"],["seriesSeekers","seekers"],["seriesEmployers","employers"]],o=[["seriesJobsPosted","totalJobs"],["seriesJobsApproved","approvedJobs"]],s=[["seriesAppsSubmitted","totalApplications"],["seriesAppsAccepted","acceptedApplications"],["seriesAppsInterview","interviewApplications"]],r=[...s,["acceptPct","acceptPct"],["interviewPct","interviewPct"]],m={users:n,jobs:o,applications:s,conversion:r}[a]||[...n,...o,...s];return`
    <section class="sv-panel mt-4">
      <h3 class="sv-panel-title">${e(i("adminStats.dailyDetails"))}</h3>
      <p class="text-sm text-muted mb-3">${e(i("adminStats.dailyNote"))}</p>
      <div class="table-wrap stats-daily-table">
        <table class="data-table">
          <thead><tr><th scope="col">${e(i("adminStats.day"))}</th>
            ${m.map(([p])=>`<th scope="col">${e(i("adminStats."+p))}</th>`).join("")}
          </tr></thead>
          <tbody>${[...t].reverse().map(p=>{const f=x=>p.totalApplications?Math.round(x*1e3/p.totalApplications)/10:0,T={...p,acceptPct:f(p.acceptedApplications+p.interviewApplications),interviewPct:f(p.interviewApplications)};return`<tr><th scope="row">${e(Ra(p.date))}</th>
              ${m.map(([,x])=>`<td>${e(T[x])}</td>`).join("")}</tr>`}).join("")}</tbody>
        </table>
      </div>
    </section>`}function Ze(t){const a={users:{key:"users",label:i("adminStats.kpiUsers"),catLabel:i("adminStats.catUsers"),iconName:"users",iconCls:"sv-ic-u"},jobs:{key:"jobs",label:i("adminStats.kpiJobs"),catLabel:i("adminStats.catJobs"),iconName:"briefcase",iconCls:"sv-ic-j"},applications:{key:"applications",label:i("adminStats.kpiApps"),catLabel:i("adminStats.catApplications"),iconName:"send",iconCls:"sv-ic-a"},conversion:{key:"conversion",label:i("adminStats.kpiRates"),catLabel:i("adminStats.catConversion"),iconName:"barChart",iconCls:"sv-ic-i"}};return a[t]||a.users}function gs({appRoot:t,query:a,navigate:n}){const o=(a==null?void 0:a.get("tab"))||"",s=be.includes(o)?o:"";let r=s||"all",m=null,p=0,f=0,T=new URLSearchParams;const{mainEl:x,cleanup:y}=wt(t,{workspaceType:H.ADMIN,pageTitle:i("adminStats.pageTitle"),activePath:"/admin/stats",onNavigate:N=>n(N),onOpenChangePassword:()=>lt(),onLogout:()=>pt(n),content:`
      <div id="stats-page-header"></div>

      <div class="card mb-5 no-print">
        <div class="card-body">
          <form id="stats-filter-form" class="stats-filter-grid" novalidate>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-period">${e(i("adminStats.periodLabel"))}</label>
              <select id="stats-period" name="period" class="form-select">
                <option value="TODAY">${e(i("adminStats.periodToday"))}</option>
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
            <div class="form-group">
              <label class="form-label" for="stats-group">${e(i("adminStats.groupBy"))}</label>
              <select id="stats-group" name="granularity" class="form-select">
                <option value="AUTO">${e(i("adminStats.auto"))}</option>
                <option value="DAY">${e(i("adminStats.day"))}</option>
                <option value="MONTH">${e(i("adminStats.month"))}</option>
              </select>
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
        ${tt(6)}
      </div>
    `}),k=_("#stats-page-header",x),v=_("#stats-filter-form",x),u=_("#stats-period",x),l=_("#stats-from",x),b=_("#stats-to",x),c=_("#stats-category-wrap",x),d=_("#stats-category",x),h=_("#admin-stats-body",x),w=_("#stats-group",x);for(const N of[u,l,b,w]){const P=a==null?void 0:a.get(N.name);P&&(N.type==="date"||[...N.options].some(W=>W.value===P))&&(N.value=P)}const L=()=>{if(k)if(s){const N=Ze(s);k.innerHTML=`
        <section class="page-header">
          <div>
            <h1>${e(i("adminStats.detailHeading"))}</h1>
            <p class="page-header-subtitle">
              ${e(i("adminStats.detailSub",{metric:N.label}))}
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
          ${be.map(P=>{const W=Ze(P);return`
              <button
                type="button"
                class="sv-tab-pill ${P===s?"is-active":""}"
                data-stats-tab="${e(P)}"
              >
                ${g(W.iconName,"icon-sm")}
                <span>${e(W.label)}</span>
              </button>
            `}).join("")}
        </div>
      `}else k.innerHTML=`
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
      `},E=()=>{c&&c.classList.toggle("hidden",!s),d&&(d.value=s?r:"all")},S=()=>{var et,M;const N=new URLSearchParams,P=((et=l==null?void 0:l.value)==null?void 0:et.trim())||"",W=((M=b==null?void 0:b.value)==null?void 0:M.trim())||"";P||W?(P&&N.set("fromDate",P),W&&N.set("toDate",W)):u!=null&&u.value&&N.set("period",u.value);const at=P||W||ms.includes(u.value);return w.value==="DAY"||w.value==="AUTO"&&at?N.set("granularity","DAY"):w.value==="MONTH"&&N.set("granularity","MONTH"),N},$=(N,P,W,at)=>{const et=P.length-p,M=at?Math.max(0,et-le):0,B=W.map(K=>({...K,values:K.values.slice(M,et)}));return`
      <h3 class="sv-panel-title">${e(N)}</h3>
      ${at&&P.length>le?`
        <div class="flex items-center gap-2 flex-wrap mb-3">
          <button type="button" class="btn btn-secondary btn-sm no-print" data-stats-action="earlier" ${M===0?"disabled":""}>${e(i("adminStats.earlier"))}</button>
          <span class="text-sm">${e(P[M])} → ${e(P[et-1])}</span>
          <button type="button" class="btn btn-secondary btn-sm no-print" data-stats-action="later" ${p===0?"disabled":""}>${e(i("adminStats.later"))}</button>
        </div>`:""}
      ${us(P.slice(M,et),B,{ariaLabel:N})}`},R=(N,P,W,at)=>{const et=[{label:i("adminStats.seriesJobsPosted"),color:"#059669",values:P.map(Q=>Q.totalJobs)},{label:i("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:P.map(Q=>Q.totalApplications)},{label:i("adminStats.seriesAppsInterview"),color:"#7c3aed",values:P.map(Q=>Q.interviewApplications)}],M=Math.min(100,Math.max(0,Number(N.activeJobRatePercent)||0)),B=Math.min(100,Math.max(0,Number(N.interviewRatePercent)||0)),K=Number(N.avgApplicationsPerJob)||0,G=Math.min(100,Math.round(K*20)),Z=[{tab:"users",label:i("adminStats.kpiUsers"),value:N.totalUsers,sub:i("adminStats.kpiUsersSub",{seekers:N.totalSeekers,employers:N.totalEmployers,verified:N.verifiedEmployers}),iconName:"users",iconCls:"sv-ic-u"},{tab:"jobs",label:i("adminStats.kpiJobs"),value:N.totalJobs,sub:i("adminStats.kpiJobsSub",{approved:N.approvedJobs,pending:N.pendingJobs}),iconName:"briefcase",iconCls:"sv-ic-j"},{tab:"applications",label:i("adminStats.kpiApps"),value:N.totalApplications,sub:i("adminStats.kpiAppsSub",{accepted:N.acceptedApplications,interview:N.interviewApplications}),iconName:"send",iconCls:"sv-ic-a"},{tab:"conversion",label:i("adminStats.kpiRates"),value:`${N.acceptRatePercent}% / ${N.interviewRatePercent}%`,sub:i("adminStats.kpiRatesSub",{from:N.fromDate,to:N.toDate}),iconName:"barChart",iconCls:"sv-ic-i"}];return`
      <section class="sv-ov-sec">
        <div class="sv-sec-head">
          <div>
            <h2 class="sv-sec-title">${e(i("adminStats.overviewTitle"))}</h2>
            <p class="sv-sec-sub">${e(i("adminStats.overviewSub",{from:N.fromDate,to:N.toDate}))}</p>
          </div>
        </div>

        <div class="sv-kpi-strip">
          <div class="sv-kpi">
            <span class="sv-kpi-l">${e(i("adminStats.activeJobRateLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${e(M)}%</b>
              <span class="text-xs text-muted">${e(i("adminStats.activeJobRateSub",{active:N.activeOpenJobs??N.approvedJobs,total:N.totalJobs}))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${M}%;background:#059669"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${e(i("adminStats.interviewRateLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${e(B)}%</b>
              <span class="text-xs text-muted">${e(i("adminStats.interviewRateSub",{interview:N.interviewApplications,total:N.totalApplications}))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${B}%;background:#7c3aed"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${e(i("adminStats.avgAppsLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${e(K)}</b>
              <span class="text-xs text-muted">${e(i("adminStats.avgAppsSub"))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${G}%;background:#1d4ed8"></i></div>
          </div>
        </div>

        <div class="sv-res">
          <div class="sv-panel">
            ${$(i(at?"adminStats.dailyActivityTitle":"adminStats.monthlyActivityTitle"),W,et,at)}
          </div>

          <div class="sv-panel">
            <h3 class="sv-panel-title">${e(i("adminStats.appBreakdownTitle"))}</h3>
            ${Qe(N.applicationStatusBreakdown,{centerLabel:i("adminStats.appBreakdownCenter")})}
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
          ${Z.map(Q=>`
            <div
              class="sv-card"
              role="button"
              tabindex="0"
              data-open-stat-tab="${e(Q.tab)}"
            >
              <div class="sv-card-top">
                <span class="sv-ic ${e(Q.iconCls)}">${g(Q.iconName,"icon-sm")}</span>
                <span class="sv-more">${e(i("adminStats.viewDetailHint"))}</span>
              </div>
              <div class="sv-l">${e(Q.label)}</div>
              <div class="sv-n">${e(Q.value)}</div>
              <div class="sv-sub">${e(Q.sub)}</div>
            </div>
          `).join("")}
        </div>
      </section>
    `},U=(N,P,W,at,et)=>{let M="",B=[],K="",G=[],Z="";return et==="jobs"?(M=i(at?"adminStats.dailyJobs":"adminStats.tabJobsBarTitle"),B=[{label:i("adminStats.seriesJobsPosted"),color:"#1d4ed8",values:P.map(Q=>Q.totalJobs)},{label:i("adminStats.seriesJobsApproved"),color:"#059669",values:P.map(Q=>Q.approvedJobs)}],K=i("adminStats.tabJobsPieTitle"),G=N.jobStatusBreakdown||[],Z=i("adminStats.jobBreakdownCenter")):et==="applications"?(M=i(at?"adminStats.dailyApplications":"adminStats.tabAppsBarTitle"),B=[{label:i("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:P.map(Q=>Q.totalApplications)},{label:i("adminStats.seriesAppsAccepted"),color:"#059669",values:P.map(Q=>Q.acceptedApplications)},{label:i("adminStats.seriesAppsInterview"),color:"#7c3aed",values:P.map(Q=>Q.interviewApplications)}],K=i("adminStats.tabAppsPieTitle"),G=N.applicationStatusBreakdown||[],Z=i("adminStats.appBreakdownCenter")):et==="conversion"?(M=i(at?"adminStats.dailyConversion":"adminStats.tabConvBarTitle"),B=[{label:i("adminStats.seriesAppsSubmitted"),color:"#64748b",values:P.map(Q=>Q.totalApplications)},{label:i("adminStats.seriesAppsAccepted"),color:"#059669",values:P.map(Q=>Q.acceptedApplications)},{label:i("adminStats.seriesAppsInterview"),color:"#7c3aed",values:P.map(Q=>Q.interviewApplications)}],K=i("adminStats.tabConvPieTitle"),G=N.applicationStatusBreakdown||[],Z=`${N.acceptRatePercent}%`):(M=i(at?"adminStats.dailyUsers":"adminStats.tabUsersBarTitle"),B=[{label:i("adminStats.seriesSeekers"),color:"#1d4ed8",values:P.map(Q=>Q.seekers)},{label:i("adminStats.seriesEmployers"),color:"#0f766e",values:P.map(Q=>Q.employers)}],K=i("adminStats.tabUsersPieTitle"),G=N.userRoleBreakdown||[],Z=i("adminStats.tabUsersPieCenter")),`
      <div class="sv-res">
        <div class="sv-panel">
          ${$(`${M} (${N.fromDate} → ${N.toDate})`,W,B,at)}
        </div>

        <div class="sv-panel">
          <h3 class="sv-panel-title">${e(K)}</h3>
          ${Qe(G,{centerLabel:Z})}
        </div>
      </div>
    `},I=N=>{var B;if(!h||!N)return;m=N;const P=!!((B=N.detailedDailySeries)!=null&&B.length),W=P?N.detailedDailySeries:N.detailedMonthlySeries,at=W.map(K=>P?Ra(K.date):K.month),et=r==="all"?s:r,M=s?U:R;h.innerHTML=M(N,W,at,P,et)+(P?hs(W,et):"")},J=N=>{const P=new URLSearchParams(T);be.includes(N)&&P.set("tab",N),n(`/admin/stats?${P}`)},D=async()=>{var at,et;ht(v);const N=((at=l==null?void 0:l.value)==null?void 0:at.trim())||"",P=((et=b==null?void 0:b.value)==null?void 0:et.trim())||"";if(N&&P&&N>P){rt(v,{fromDate:i("adminStats.invalidFromDate"),toDate:i("adminStats.invalidToDate")});return}const W=++f;m=null,h&&(h.innerHTML=tt(6));try{const M=S(),B=w.value==="AUTO",K=M.toString(),G=await j.get(`/admin/stats${K?`?${K}`:""}`);if(W!==f)return;T=new URLSearchParams(M),B&&T.delete("granularity");const Z=new URLSearchParams(T);s&&Z.set("tab",s),window.location.hash.split("?")[0]==="#/admin/stats"&&window.history.replaceState(window.history.state,"",`#/admin/stats?${Z}`),p=0,I(G==null?void 0:G.data)}catch(M){if(W!==f)return;M instanceof ft&&M.errors&&Object.keys(M.errors).length>0&&rt(v,M.errors),h&&(h.innerHTML=dt({title:i("adminStats.loadErrorTitle"),message:(M==null?void 0:M.message)||i("common.loadErrorMsg"),retryAttr:'data-stats-action="retry"'}))}},C=async N=>{st(N,!0,i("common.exporting"));try{const P=S().toString(),W=ot().accessToken,at={"Accept-Language":kt()};W&&(at.Authorization=`Bearer ${W}`);const et=await fetch(`/api/v1/admin/stats/export${P?`?${P}`:""}`,{method:"GET",credentials:"include",headers:at});if(!et.ok)throw new Error(i("adminStats.exportError"));const M=await et.blob(),B=URL.createObjectURL(M),K=document.createElement("a");K.href=B,K.download=`jobweb-stats-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(K),K.click(),K.remove(),URL.revokeObjectURL(B),V.success(i("adminStats.exportSuccess"))}catch(P){V.error((P==null?void 0:P.message)||i("adminStats.exportError"))}finally{st(N,!1)}},A=N=>{N.preventDefault(),d&&(r=d.value||"all"),D()},O=()=>{l&&(l.value=""),b&&(b.value=""),D()},F=()=>{r=(d==null?void 0:d.value)||"all",m&&s&&I(m)},Y=N=>{if(N.key!=="Enter"&&N.key!==" ")return;const P=N.target instanceof Element?N.target.closest("[data-open-stat-tab]"):null;P&&(N.preventDefault(),J(P.getAttribute("data-open-stat-tab")||""))};L(),E(),v==null||v.addEventListener("submit",A),w.addEventListener("change",D),u==null||u.addEventListener("change",O),d==null||d.addEventListener("change",F),x.addEventListener("keydown",Y);const X=nt(x,"click","[data-stats-action]",(N,P)=>{const W=P.getAttribute("data-stats-action");W==="earlier"||W==="later"?(p+=W==="earlier"?le:-le,I(m)):W==="retry"?D():W==="reset"?(w.value="AUTO",u&&(u.value="12M"),l&&(l.value=""),b&&(b.value=""),r=s||"all",d&&(d.value=r),D()):W==="print"?window.print():W==="export-csv"?C(P instanceof HTMLButtonElement?P:null):W==="back-overview"&&J("")}),q=nt(x,"click","[data-open-stat-tab]",(N,P)=>{J(P.getAttribute("data-open-stat-tab")||"")}),z=nt(x,"click","[data-stats-tab]",(N,P)=>{J(P.getAttribute("data-stats-tab")||"")});return D(),()=>{f++,v==null||v.removeEventListener("submit",A),w.removeEventListener("change",D),u==null||u.removeEventListener("change",O),d==null||d.removeEventListener("change",F),x.removeEventListener("keydown",Y),X(),q(),z(),y()}}function vs({appRoot:t,navigate:a}){const{mainEl:n,cleanup:o}=wt(t,{workspaceType:H.ADMIN,pageTitle:"Nhật ký Audit Log",activePath:"/admin/logs",onNavigate:v=>a(v),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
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
        ${tt(6)}
      </div>
    `}),s=_("#admin-logs-search",n),r=_("#admin-logs-target",n),m=_("#admin-logs-table",n);let p=0;const f=15,T=async(v=0)=>{var u;p=Math.max(0,v),m&&(m.innerHTML=tt(6));try{const l=new URLSearchParams({page:String(p),size:String(f)}),b=((u=s==null?void 0:s.value)==null?void 0:u.trim())||"",c=(r==null?void 0:r.value)||"";b&&l.set("keyword",b),c&&l.set("targetType",c);const d=await j.get(`/admin/logs?${l.toString()}`),h=Array.isArray(d==null?void 0:d.data)?d.data:[],w=(d==null?void 0:d.meta)||null;if(!m)return;Pt(m,{columns:[{key:"createdAt",label:"Thời gian",render:L=>`<span class="text-xs text-muted">${e(Ct(L.createdAt))}</span>`},{key:"actor",label:"Người thực hiện",render:L=>`
              <div>
                <div class="font-semibold text-sm">@${e(L.actorUsername||"system")}</div>
                <div class="text-xs text-muted">${e(L.ipAddress||"—")}</div>
              </div>
            `},{key:"action",label:"Hành động",render:L=>`<span class="badge badge-blue">${e(L.action)}</span>`},{key:"target",label:"Đối tượng",render:L=>`
              <span class="badge badge-slate">${e(L.targetType)}${L.targetId?` #${e(L.targetId)}`:""}</span>
            `},{key:"reason",label:"Lý do / Chi tiết",render:L=>`<span class="text-sm">${e(L.reason||"—")}</span>`}],rows:h,pagination:w?{page:w.page,size:w.size,totalElements:w.totalElements,totalPages:w.totalPages,onPageChange:L=>T(L)}:null,emptyTitle:"Chưa có nhật ký Audit Log nào",emptyDescription:"Mọi thao tác quản trị (khóa tài khoản, kiểm duyệt tin, xác minh NTD, quản lý danh mục, thùng rác) sẽ tự động ghi nhận tại đây."})}catch(l){m&&(m.innerHTML=dt({title:"Không thể tải nhật ký Audit Log",message:(l==null?void 0:l.message)||"Vui lòng thử lại sau.",retryAttr:'data-logs-action="refresh"'}))}};let x=null;const y=()=>{clearTimeout(x),x=setTimeout(()=>T(0),250)};s==null||s.addEventListener("input",y),r==null||r.addEventListener("change",()=>T(0));const k=nt(n,"click",'[data-logs-action="refresh"]',()=>{T(p)});return T(0),()=>{clearTimeout(x),s==null||s.removeEventListener("input",y),k(),o()}}const bs={CV:{label:"Hồ sơ CV",cls:"badge-blue"},JOB:{label:"Tin tuyển dụng",cls:"badge-amber"},USER:{label:"Tài khoản",cls:"badge-slate"}};function fs(t){const a=bs[t]||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function ys({appRoot:t,navigate:a}){const{role:n}=ot(),o=n===H.SEEKER,s=n===H.ADMIN,r=`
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
      ${tt(5)}
    </div>
  `,m=c=>Bt(c,a),p=o?Ut(t,{activePath:"/trash",onNavigate:c=>a(c),onOpenLogin:()=>Tt({onSuccess:m}),onOpenRegister:()=>Ot({onSuccess:m}),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:r}):wt(t,{workspaceType:s?H.ADMIN:H.EMPLOYER,pageTitle:"Thùng rác (30 ngày)",activePath:"/trash",onNavigate:c=>a(c),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:r}),{mainEl:f,cleanup:T}=p,x=_("#trash-table-wrap",f),y=_("#trash-type-pills",f);let k=[],v="";const u=()=>{x&&Pt(x,{columns:[{key:"type",label:"Loại",render:c=>fs(c.type)},{key:"title",label:"Đối tượng đã xóa",render:c=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${e(c.title)}</div>
              <div class="text-xs text-muted">${e(c.subtitle||"")} ${s&&c.ownerLabel?`· ${e(c.ownerLabel)}`:""}</div>
            </div>
          `},{key:"deletedAt",label:"Thời điểm xóa",render:c=>`<span class="text-xs text-muted">${e(Ct(c.deletedAt))}</span>`},{key:"daysRemaining",label:"Thời hạn lưu giữ",render:c=>`<span class="badge ${c.daysRemaining<=5?"badge-red":"badge-slate"}">Còn ${e(c.daysRemaining)} ngày</span>`},{key:"actions",label:"Thao tác",align:"right",render:c=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-trash-action="restore"
                data-type="${e(c.type)}"
                data-id="${e(c.id)}"
              >
                ${g("rotateCcw","icon-sm")}
                <span>Khôi phục</span>
              </button>
              <button
                type="button"
                class="btn btn-danger btn-sm"
                data-trash-action="purge"
                data-type="${e(c.type)}"
                data-id="${e(c.id)}"
              >
                ${g("trash","icon-sm")}
                <span>Xóa vĩnh viễn</span>
              </button>
            </div>
          `}],rows:k,emptyTitle:"Thùng rác đang trống",emptyDescription:"Không có bản ghi nào đã xóa mềm trong phạm vi quyền của bạn."})},l=async()=>{x&&(x.innerHTML=tt(5));try{const c=v?`?type=${encodeURIComponent(v)}`:"",d=await j.get(`/trash${c}`);k=Array.isArray(d==null?void 0:d.data)?d.data:[],u()}catch(c){x&&(x.innerHTML=dt({title:"Không thể tải dữ liệu Thùng rác",message:(c==null?void 0:c.message)||"Vui lòng thử lại sau.",retryAttr:'data-trash-action="refresh"'}))}},b=nt(f,"click","[data-trash-type], [data-trash-action]",async(c,d)=>{const h=d.getAttribute("data-trash-type");if(h!==null){v=h,y==null||y.querySelectorAll("[data-trash-type]").forEach($=>{$.classList.toggle("is-active",$.getAttribute("data-trash-type")===v)}),l();return}const w=d.getAttribute("data-trash-action");if(w==="refresh"){l();return}const L=d.getAttribute("data-type"),E=d.getAttribute("data-id");if(!L||!E)return;const S=k.find($=>$.type===L&&String($.id)===String(E));if(w==="restore"){if(!await yt({title:`Khôi phục ${(S==null?void 0:S.title)||""}`,message:"Hệ thống sẽ kiểm tra ràng buộc khóa ngoại & tính duy nhất trước khi khôi phục bản ghi này."}))return;try{await j.post(`/trash/${L}/${E}/restore`),V.success("Đã khôi phục dữ liệu thành công."),l()}catch(R){V.error((R==null?void 0:R.message)||"Không thể khôi phục dữ liệu.")}return}if(w==="purge"){if(!await yt({title:`Xóa vĩnh viễn "${(S==null?void 0:S.title)||""}"`,message:"Hành động này không thể hoàn tác và sẽ xóa cả tệp đính kèm vật lý (nếu có). Bạn chắc chắn muốn tiếp tục?"}))return;try{await j.delete(`/trash/${L}/${E}`),V.success("Đã xóa vĩnh viễn bản ghi."),l()}catch(R){V.error((R==null?void 0:R.message)||"Không thể xóa vĩnh viễn bản ghi.")}}});return l(),()=>{b(),T()}}const ta=12;function ea(){return{keyword:"",location:"",industryId:"",industry:"",workType:"",experienceReq:"",salaryRange:"",salaryText:"",sort:"newest",page:0}}function fe(t){let a=0;return t.keyword.trim()&&(a+=1),t.location.trim()&&(a+=1),(t.industryId||t.industry.trim())&&(a+=1),t.workType.trim()&&(a+=1),t.experienceReq.trim()&&(a+=1),(t.salaryRange||t.salaryText.trim())&&(a+=1),a}function $s(t,{isSaved:a=!1,isSaving:n=!1,showSaveBtn:o=!0}={}){return`
    <article class="job-card" data-job-card-id="${e(t.id)}">
      <div class="job-card-top">
        ${qt({logoUrl:t.companyLogoUrl,companyName:t.companyName})}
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
          ${e(At(t.salaryMin,t.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${g("mapPin","icon-sm")}
          <span>${e(Nt(t.location))}</span>
        </span>
        <span class="job-meta-pill">
          ${g("briefcase","icon-sm")}
          <span>${e(Nt(t.workType))}</span>
        </span>
        <span class="job-meta-pill">
          ${g("award","icon-sm")}
          <span>${e(Nt(t.level))}</span>
        </span>
        ${t.experienceReq?`<span class="job-meta-pill">
                ${g("clock","icon-sm")}
                <span>${e(Nt(t.experienceReq))}</span>
              </span>`:""}
        ${t.industryName?`<span class="job-meta-pill">${e(Nt(t.industryName))}</span>`:""}
        ${t.filled?`<span class="badge badge-amber">${g("lock","icon-sm")}<span>Đã tuyển đủ</span></span>`:t.hiredCount>0?`<span class="job-meta-pill">${g("users","icon-sm")}<span>Còn ${e(t.remainingQuantity)}/${e(t.quantity)} vị trí</span></span>`:""}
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
  `}function xs({appRoot:t,query:a,navigate:n}){let o=!1,s=ea();if(a){const M=a.get("keyword"),B=a.get("location"),K=a.get("industry"),G=a.get("workType"),Z=a.get("experienceReq"),Q=a.get("salaryText"),$t=a.get("sort");M&&(s.keyword=M),B&&(s.location=B),K&&(s.industry=K),G&&(s.workType=G),Z&&(s.experienceReq=Z),Q&&(s.salaryText=Q),$t&&["newest","salary_desc","salary_asc","deadline"].includes($t)&&(s.sort=$t)}let r=null,m=[],p=null,f=0;const T=new Set,x=new Set,y=M=>Bt(M,n),k=()=>{const{role:M}=ot();return M===H.SEEKER||M===H.GUEST},{mainEl:v,cleanup:u}=Ut(t,{activePath:"/",onNavigate:M=>n(M),onOpenLogin:()=>Tt({onSuccess:y}),onOpenRegister:()=>Ot({onSuccess:y}),onOpenChangePassword:()=>lt(),onLogout:()=>pt(n),content:`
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
            ${zt({id:"filter-location",name:"location",label:i("home.locationLabel"),placeholder:i("home.allLocations")})}
            ${zt({id:"filter-industry",name:"industry",label:i("home.industryLabel"),placeholder:i("home.allIndustries")})}
            ${zt({id:"filter-work-type",name:"workType",label:i("home.workTypeLabel"),placeholder:i("home.allWorkTypes")})}
            ${zt({id:"filter-experience",name:"experienceReq",label:i("home.experienceLabel"),placeholder:i("home.allExperiences")})}
            ${zt({id:"filter-salary",name:"salary",label:i("home.salaryLabel"),placeholder:i("home.allSalaries")})}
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
        <div id="job-results-body">${tt({variant:"cards",count:6})}</div>
        <div id="job-results-pagination"></div>
      </section>
    `}),l=_("#portal-hero-stats",v),b=_("#job-search-form",v),c=_("#search-summary",v),d=_("#btn-reset-filters",v),h=_("#job-results-body",v),w=_("#job-results-pagination",v),L=_("#job-results-section",v),E=()=>{if(!h||m.length===0)return;const M=k();h.innerHTML=`<div class="job-grid">${m.map(B=>$s(B,{isSaved:T.has(B.id),isSaving:x.has(B.id),showSaveBtn:M})).join("")}</div>`},S=async()=>{const{role:M}=ot();if(M===H.SEEKER)try{const{data:B}=await j.get("/seeker/saved-jobs");if(o||!Array.isArray(B))return;T.clear(),B.forEach(K=>{(K==null?void 0:K.jobId)!=null&&T.add(K.jobId)}),E()}catch{}},$=async M=>{if(x.has(M))return;const{role:B}=ot();if(B===H.GUEST){V.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),Tt({onSuccess:y});return}if(B!==H.SEEKER){V.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}const K=T.has(M);x.add(M),E();try{if(K){if(await j.delete(`/seeker/saved-jobs/${encodeURIComponent(M)}`),o)return;T.delete(M),V.success("Đã bỏ lưu việc làm.")}else{if(await j.post(`/seeker/saved-jobs/${encodeURIComponent(M)}`),o)return;T.add(M),V.success("Đã lưu việc làm vào danh sách của bạn.")}}catch(G){o||V.error((G==null?void 0:G.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{x.delete(M),o||E()}},R=(M,{autoApply:B=!1}={})=>{ae(M,{autoApply:B,onOpenCompany:K=>U(K),onNavigate:K=>n(K),onSavedChange:(K,G)=>{o||(G?T.add(K):T.delete(K),E())},onLoaded:K=>{if(o||!K)return;const G=v==null?void 0:v.querySelector(`[data-job-views="${CSS.escape(String(K.id))}"]`);G&&(G.innerHTML=`${g("eye","icon-sm")}<span>${e(K.viewCount)} lượt xem</span>`)}})},U=M=>{Ne(M,{onOpenJob:B=>R(B)})};let I=null;const J=b?Aa(b,{onSelect:(M,B)=>{clearTimeout(I),M==="industry"?(s.industryId=(B==null?void 0:B.value)||"",s.industry=""):M==="salary"?(s.salaryRange=(B==null?void 0:B.value)||"",s.salaryText=""):M in s&&(s[M]=(B==null?void 0:B.value)||""),s.page=0,Y()},onInputChange:(M,B)=>{const K=String(B||"").trim();M==="industry"?(s.industryId="",s.industry=K):M==="salary"?(s.salaryRange="",s.salaryText=K):M in s&&(s[M]=K),s.page=0,clearTimeout(I),I=setTimeout(()=>{o||Y()},260)}}):null,D=()=>{if(!b)return;const M=b.elements.namedItem("keyword");M&&"value"in M&&(M.value=s.keyword??"");const B=b.elements.namedItem("sort");B&&"value"in B&&(B.value=s.sort??"newest"),J==null||J.syncValue("location",s.location),J==null||J.syncValue("industry",s.industry),J==null||J.syncValue("workType",s.workType),J==null||J.syncValue("experienceReq",s.experienceReq),J==null||J.syncValue("salary",s.salaryText),d&&(d.disabled=fe(s)===0&&s.sort==="newest")},C=()=>{if(!J||!r)return;const M=B=>(B||[]).map(K=>{const G=typeof K=="string"?K:String(K.name??"");return{value:G,label:Nt(G),searchText:G}});J.setOptions("location",M(r.locations)),J.setOptions("industry",(r.industries||[]).map(B=>({value:String(B.id??""),label:Nt(B.name??""),searchText:String(B.name??"")}))),J.setOptions("workType",M(r.workTypes)),J.setOptions("experienceReq",M(r.experiences)),J.setOptions("salary",(r.salaryRanges||[]).map(B=>({value:String(B.code??""),label:Nt(B.label??""),searchText:String(B.label??"")})))},A=()=>{if(!c)return;const M=fe(s),B=(p==null?void 0:p.totalElements)??m.length;c.innerHTML=`
      <span class="text-sm text-secondary">
        ${e(i("home.foundJobs",{total:B}))}
      </span>
      ${M>0?`<span class="badge badge-blue">
              ${g("filter","icon-sm")}
              <span>${e(i("home.activeFilters",{count:M}))}</span>
            </span>`:""}
    `,d&&(d.disabled=M===0&&s.sort==="newest")},O=async()=>{try{const{data:M}=await j.get("/jobs/stats");if(o||!l||!M)return;l.innerHTML=`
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
      `}catch{}},F=async()=>{try{const{data:M}=await j.get("/categories");if(o)return;r=M,C()}catch{}},Y=async()=>{if(!h||!w)return;const M=++f;h.innerHTML=tt({variant:"cards",count:6}),w.innerHTML="";try{const{data:B,meta:K}=await j.get("/jobs",{keyword:s.keyword.trim()||void 0,location:s.location.trim()||void 0,industryId:s.industryId||void 0,industry:s.industry.trim()||void 0,workType:s.workType.trim()||void 0,experienceReq:s.experienceReq.trim()||void 0,salaryRange:s.salaryRange||void 0,salaryText:s.salaryText.trim()||void 0,sort:s.sort||"newest",page:s.page,size:ta});if(o||M!==f)return;if(m=Array.isArray(B)?B:[],p=K||{page:s.page,size:ta,totalElements:m.length,totalPages:1},A(),m.length===0){const Z=fe(s)>0;h.innerHTML=Lt({iconName:"search",title:i("home.emptyTitle"),description:i(Z?"home.emptyDescFiltered":"home.emptyDescDefault"),ctaLabel:Z?i("home.resetFilters"):"",ctaAction:Z?"reset-filters":""}),w.innerHTML="";return}E();const G=Na(p);w.innerHTML=G?`<div class="portal-pagination-card">${G}</div>`:""}catch(B){if(o||M!==f)return;m=[],p=null,c&&(c.innerHTML=`<span class="text-sm text-danger">${e(i("home.loadErrorSummary"))}</span>`),h.innerHTML=dt({title:i("home.loadErrorTitle"),message:(B==null?void 0:B.message)||i("common.loadErrorMsg"),retryAction:"retry-jobs"}),w.innerHTML=""}},X=()=>{s=ea(),D(),Y()},q=M=>{if(M.preventDefault(),!b)return;const B=b.elements.namedItem("keyword");s.keyword=B&&"value"in B?B.value:"",s.page=0,Y()},z=M=>{const B=M.target;if(!(B instanceof HTMLSelectElement))return;const K=B.name;K in s&&(s[K]=B.value,s.page=0,Y())};b==null||b.addEventListener("submit",q),b==null||b.addEventListener("change",z);const N=nt(v,"click","[data-action], [data-home-action]",(M,B)=>{const K=B.getAttribute("data-action");if(K==="reset-filters"){X();return}if(K==="retry-jobs"){Y();return}const G=B.getAttribute("data-home-action");if(G==="toggle-save"){const Z=Number(B.getAttribute("data-job-id"));Number.isFinite(Z)&&$(Z);return}if(G==="open-job"){const Z=Number(B.getAttribute("data-job-id"));Number.isFinite(Z)&&R(Z);return}if(G==="open-company"){const Z=Number(B.getAttribute("data-company-id"));Number.isFinite(Z)&&U(Z)}}),P=w?Da(w,M=>{s.page=M,Y(),L==null||L.scrollIntoView({behavior:"smooth",block:"start"})}):()=>{};D(),O(),F(),S(),Y();const W=Number(a==null?void 0:a.get("job")),at=(a==null?void 0:a.get("apply"))==="1",et=Number(a==null?void 0:a.get("company"));return Number.isInteger(W)&&W>0?R(W,{autoApply:at}):Number.isInteger(et)&&et>0&&U(et),()=>{o=!0,clearTimeout(I),b==null||b.removeEventListener("submit",q),b==null||b.removeEventListener("change",z),J==null||J.cleanup(),N(),P(),u()}}function ks(t){const a=e(String(t||"").trim());if(!a)return"";const n=p=>p.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),o=a.split(/\r?\n/),s=[];let r=[];const m=()=>{r.length>0&&(s.push(`<ul>${r.map(p=>`<li>${n(p)}</li>`).join("")}</ul>`),r=[])};for(const p of o){const f=p.trim();if(!f){m();continue}const T=f.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);T?r.push(T[1]):(m(),s.push(`<p>${n(f)}</p>`))}return m(),s.join("")}function Ts(t){const a=new URLSearchParams;t!=null&&t.keyword&&a.set("keyword",t.keyword),t!=null&&t.location&&a.set("location",t.location),t!=null&&t.industry&&a.set("industry",t.industry),t!=null&&t.workType&&a.set("workType",t.workType),t!=null&&t.experienceReq&&a.set("experienceReq",t.experienceReq),t!=null&&t.salaryText&&a.set("salaryText",t.salaryText),t!=null&&t.sort&&t.sort!=="newest"&&a.set("sort",t.sort);const n=a.toString();return n?`/?${n}`:"/"}function ws(t){const a=Number(t==null?void 0:t.id);return!Number.isInteger(a)||a<=0?"":`
    <div class="chatbot-job-card">
      <div class="chatbot-job-title">${e(t.title)}</div>
      <div class="chatbot-job-company">
        <span class="truncate">${e(t.companyName||"")}</span>
        ${t.companyVerified?`<span class="chatbot-job-verified" title="${e(i("home.verifiedCompanyTitle"))}">${g("checkCircle","icon-sm")}</span>`:""}
      </div>
      <div class="chatbot-job-meta">
        <span class="chatbot-job-tag is-salary">${e(At(t.salaryMin,t.salaryMax))}</span>
        ${t.location?`<span class="chatbot-job-tag">${g("mapPin","icon-sm")}<span>${e(Nt(t.location))}</span></span>`:""}
        ${t.workType?`<span class="chatbot-job-tag">${g("briefcase","icon-sm")}<span>${e(Nt(t.workType))}</span></span>`:""}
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
  `}function Es({onNavigate:t,onOpenJobDetail:a}){var J;const n=document.getElementById("jobweb-chatbot-root");n&&n.remove();const o=document.createElement("div");o.id="jobweb-chatbot-root",o.className="chatbot-root",document.body.appendChild(o);let s=!1,r=!1,m=!1,p=!1,f=null,T=!1,x=((J=ot().user)==null?void 0:J.id)||null,y=[],k=[];const v=()=>{const{role:D}=ot(),C=D===H.SEEKER?"chatbot.seekerQuickPrompts":"chatbot.quickPrompts",A=i(C);return Array.isArray(A)?A:[]},u=()=>!m||!ot().isAuthenticated?"":p?`
        <div class="chatbot-history-bar">
          <div class="chatbot-history-head"><span>${e(i("chatbot.historyTitle"))}</span></div>
          <div class="chatbot-history-empty">${e(i("chatbot.historyLoading"))}</div>
        </div>
      `:`
      <div class="chatbot-history-bar">
        <div class="chatbot-history-head">
          <span>${e(i("chatbot.historyTitle"))}</span>
        </div>
        ${y.length===0?`<div class="chatbot-history-empty">${e(i("chatbot.historyEmpty"))}</div>`:`
          <div class="chatbot-history-list">
            ${y.map(D=>`
              <div class="chatbot-history-item ${D.id===f?"is-active":""}">
                <button
                  type="button"
                  class="chatbot-history-open"
                  data-chat-action="open-session"
                  data-chat-session-id="${e(D.id)}"
                  title="${e(D.title)}"
                >
                  ${e(D.title)}
                </button>
                <button
                  type="button"
                  class="chatbot-history-del"
                  data-chat-action="delete-session"
                  data-chat-session-id="${e(D.id)}"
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
    `,l=()=>{const D=[];if(k.length===0){const C=v();D.push(`
        <div class="chatbot-welcome">
          <div class="chatbot-welcome-head">
            ${g("sparkles","icon-sm")}
            <span>${e(i("chatbot.welcomeTitle"))}</span>
          </div>
          <p class="chatbot-welcome-desc">${e(i("chatbot.welcomeDesc"))}</p>
          <div class="chatbot-chips">
            ${C.map(A=>`
              <button
                type="button"
                class="chatbot-chip"
                data-chat-action="quick-prompt"
                data-chat-prompt="${e(A)}"
              >
                ${e(A)}
              </button>
            `).join("")}
          </div>
        </div>
      `)}return k.forEach((C,A)=>{if(C.role==="user"){D.push(`
          <div class="chatbot-msg is-user">
            <div class="chatbot-bubble">${e(C.text)}</div>
          </div>
        `);return}const O=Array.isArray(C.jobs)?C.jobs:[],F=C.appliedFilters||null,Y=F&&(Number(F.totalMatches)>O.length&&O.length>0||!!(F.keyword||F.location||F.industry||F.workType||F.salaryText)),q=A===k.length-1&&Array.isArray(C.suggestions)?C.suggestions:[];D.push(`
        <div class="chatbot-msg is-assistant ${C.isError?"is-error":""}">
          <div class="chatbot-bubble">${ks(C.text)}</div>
          ${O.length>0?`
            <div class="chatbot-job-list">
              ${O.map(z=>ws(z)).join("")}
              ${Y?`
                <button
                  type="button"
                  class="btn btn-secondary btn-sm chatbot-view-all-btn"
                  data-chat-action="apply-filters"
                  data-chat-msg-index="${A}"
                >
                  ${g("filter","icon-sm")}
                  <span>${e(Number(F.totalMatches)>O.length?i("chatbot.viewAllMatches",{count:F.totalMatches}):i("chatbot.applyFiltersBtn"))}</span>
                </button>
              `:""}
            </div>
          `:""}
          ${q.length>0&&!r?`
            <div class="chatbot-chips">
              ${q.slice(0,3).map(z=>`
                <button
                  type="button"
                  class="chatbot-chip"
                  data-chat-action="quick-prompt"
                  data-chat-prompt="${e(z)}"
                >
                  ${e(z)}
                </button>
              `).join("")}
            </div>
          `:""}
        </div>
      `)}),r&&D.push(`
        <div class="chatbot-msg is-assistant">
          <div class="chatbot-bubble">
            <div class="chatbot-typing">
              <span class="chatbot-dots"><span></span><span></span><span></span></span>
              <span>${e(i("chatbot.thinking"))}</span>
            </div>
          </div>
        </div>
      `),D.join("")},b=()=>{const D=o.querySelector("[data-chat-messages]");D&&(D.scrollTop=D.scrollHeight)},c=({focusInput:D=!1}={})=>{const{isAuthenticated:C}=ot(),A=o.querySelector("[data-chat-input]"),O=A&&"value"in A?A.value:"";if(o.innerHTML=`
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
                <span>${e(i(T?"chatbot.statusFallback":"chatbot.statusOnline"))}</span>
              </div>
            </div>
          </div>
          <div class="chatbot-header-actions">
            ${C?`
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

        ${u()}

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
    `,b(),D&&s){const F=o.querySelector("[data-chat-input]");F instanceof HTMLTextAreaElement&&!F.disabled&&F.focus()}},d=async()=>{if(ot().isAuthenticated){p=!0,c();try{const{data:D}=await j.get("/chatbot/sessions");y=Array.isArray(D)?D:[]}catch{y=[]}finally{p=!1,c()}}},h=async D=>{if(!(!D||!ot().isAuthenticated)){r=!0,m=!1,c();try{const{data:C}=await j.get(`/chatbot/sessions/${encodeURIComponent(D)}/messages`);f=(C==null?void 0:C.id)||D;const A=Array.isArray(C==null?void 0:C.messages)?C.messages:[];k=A.map(F=>({role:F.role==="user"?"user":"assistant",text:F.content||"",jobs:Array.isArray(F.jobs)?F.jobs:[],appliedFilters:F.appliedFilters||null,suggestions:Array.isArray(F.suggestedPrompts)?F.suggestedPrompts:[]}));const O=[...A].reverse().find(F=>F.role!=="user");T=!!(O!=null&&O.fallbackUsed)}catch{}finally{r=!1,c({focusInput:!0})}}},w=async D=>{if(!(!D||!ot().isAuthenticated))try{await j.delete(`/chatbot/sessions/${encodeURIComponent(D)}`),y=y.filter(C=>C.id!==D),f===D&&(f=null,k=[]),c()}catch{}},L=async(D,C,A)=>{const{accessToken:O}=ot(),F={"Content-Type":"application/json",Accept:"text/event-stream","Accept-Language":kt()};O&&(F.Authorization=`Bearer ${O}`);const Y=await fetch("/api/v1/chatbot/stream",{method:"POST",headers:F,body:JSON.stringify(D),credentials:"include"});if(!Y.ok||!Y.body){const W=new Error(i("chatbot.errorDefault"));throw W.status=Y.status,W}const X=Y.body.getReader(),q=new TextDecoder("utf-8");let z="",N=!1;const P=W=>{const at=W.split(/\r?\n/);let et="message";const M=[];for(const G of at)G.startsWith("event:")?et=G.slice(6).trim():G.startsWith("data:")&&M.push(G.slice(5).trim());if(M.length===0)return;const B=M.join(`
`);let K=null;try{K=JSON.parse(B)}catch{return}if(et==="chunk"&&(K!=null&&K.delta))C(K.delta);else if(et==="done"&&K)N=!0,A(K);else if(et==="error"){const G=new Error((K==null?void 0:K.message)||i("chatbot.errorDefault"));throw G.status=(K==null?void 0:K.status)||500,G}};for(;;){const{value:W,done:at}=await X.read();if(at)break;z+=q.decode(W,{stream:!0});const et=z.split(/\r?\n\r?\n/);z=et.pop()||"";for(const M of et)M.trim()&&P(M)}if(z.trim()&&P(z),!N)throw new Error("SSE stream ended without done event")},E=async D=>{const C=String(D||"").trim();if(!C||r)return;const A=k.filter(X=>!X.isError&&X.text).slice(-8).map(X=>({role:X.role==="user"?"user":"model",text:X.text.slice(0,1500)}));k.push({role:"user",text:C}),m=!1,r=!0;const O=o.querySelector("[data-chat-input]");O instanceof HTMLTextAreaElement&&(O.value=""),c();const F={sessionId:f,message:C,history:A};let Y=-1;try{await L(F,X=>{Y<0?(Y=k.length,k.push({role:"assistant",text:X,jobs:[],suggestions:[]})):k[Y].text+=X,c()},X=>{X!=null&&X.sessionId&&(f=X.sessionId),T=!!(X!=null&&X.fallbackUsed);const q={role:"assistant",text:(X==null?void 0:X.reply)||i("chatbot.errorDefault"),jobs:Array.isArray(X==null?void 0:X.jobs)?X.jobs:[],appliedFilters:(X==null?void 0:X.appliedFilters)||null,suggestions:Array.isArray(X==null?void 0:X.suggestedPrompts)?X.suggestedPrompts:[]};Y>=0?k[Y]=q:k.push(q)})}catch(X){if((X==null?void 0:X.status)===429)Y>=0&&k.splice(Y,1),k.push({role:"assistant",text:X.message||i("chatbot.rateLimited"),isError:!0});else try{const{data:q}=await j.post("/chatbot/message",F);q!=null&&q.sessionId&&(f=q.sessionId),T=!!(q!=null&&q.fallbackUsed);const z={role:"assistant",text:(q==null?void 0:q.reply)||i("chatbot.errorDefault"),jobs:Array.isArray(q==null?void 0:q.jobs)?q.jobs:[],appliedFilters:(q==null?void 0:q.appliedFilters)||null,suggestions:Array.isArray(q==null?void 0:q.suggestedPrompts)?q.suggestedPrompts:[]};Y>=0?k[Y]=z:k.push(z)}catch(q){Y>=0&&k.splice(Y,1);const z=(q==null?void 0:q.status)===429?q.message||i("chatbot.rateLimited"):(q==null?void 0:q.message)||i("chatbot.errorDefault");k.push({role:"assistant",text:z,isError:!0})}}finally{r=!1,c({focusInput:!0})}},S=nt(o,"click","[data-chat-action]",(D,C)=>{const A=C.getAttribute("data-chat-action");if(A==="toggle"){s=!s,c({focusInput:s});return}if(A==="close"){s=!1,m=!1,c();return}if(A==="toggle-history"){m=!m,m?d():c();return}if(A==="open-session"){const O=C.getAttribute("data-chat-session-id");O&&h(O);return}if(A==="delete-session"){const O=C.getAttribute("data-chat-session-id");O&&w(O);return}if(A==="new-chat"){f=null,T=!1,m=!1,k=[],c({focusInput:!0});return}if(A==="quick-prompt"){const O=C.getAttribute("data-chat-prompt");O&&E(O);return}if(A==="open-job"){const O=Number(C.getAttribute("data-chat-job-id"));Number.isInteger(O)&&O>0&&a&&a(O);return}if(A==="apply-filters"){const O=Number(C.getAttribute("data-chat-msg-index")),F=Number.isInteger(O)?k[O]:null;if(F!=null&&F.appliedFilters&&t){const Y=Ts(F.appliedFilters);s=!1,c(),t(Y)}}}),$=D=>{if(!(D.target instanceof Element?D.target.closest("[data-chat-form]"):null))return;D.preventDefault();const A=o.querySelector("[data-chat-input]");A instanceof HTMLTextAreaElement&&E(A.value)},R=D=>{if(D.key==="Escape"&&s){s=!1,m=!1,c();return}D.key==="Enter"&&!D.shiftKey&&D.target instanceof HTMLTextAreaElement&&D.target.matches("[data-chat-input]")&&(D.preventDefault(),E(D.target.value))};o.addEventListener("submit",$),document.addEventListener("keydown",R);const U=ra(()=>{kt()&&c()}),I=_a(D=>{var A;const C=((A=D.user)==null?void 0:A.id)||null;C!==x&&(x=C,f=null,y=[],k=[],m=!1,T=!1,c())});return c(),{cleanup:()=>{U(),I(),S(),o.removeEventListener("submit",$),document.removeEventListener("keydown",R),o.remove()}}}const ut=_("#app");function Ss({path:t,navigate:a}){const{user:n,role:o,isAuthenticated:s}=ot(),r=k=>Bt(k,a),p={"/":"Cổng Việc làm JobWeb","/seeker/cvs":"Quản lý CV cá nhân","/seeker/saved":"Việc làm đã lưu","/seeker/applications":"Hồ sơ đã ứng tuyển","/seeker/profile":"Hồ sơ cá nhân"}[t]||"Cổng Việc làm JobWeb",f=s?`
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
            ${o===H.EMPLOYER?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/employer/jobs">
                    ${g("building","icon-sm")}
                    <span>Vào Không gian NTD</span>
                  </button>`:""}
            ${o===H.ADMIN?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/admin/stats">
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
    `,{mainEl:T,cleanup:x}=Ut(ut,{activePath:t,onNavigate:k=>a(k),onOpenLogin:()=>Tt({onSuccess:r}),onOpenRegister:()=>Ot({onSuccess:r}),onOpenChangePassword:()=>lt(),onLogout:()=>pt(a),content:`
      <section class="page-header">
        <div>
          <h1>${e(p)}</h1>
          <p class="page-header-subtitle">
            Phase 2 — Hệ thống Xác thực JWT, RBAC &amp; Chống Brute-force (FR1.1 – FR1.2).
          </p>
        </div>
      </section>

      ${f}

      ${Lt({iconName:"briefcase",title:t==="/"?"Cổng Tìm kiếm Việc làm sẽ được kích hoạt tại Phase 4":`${p} sẽ được hoàn thiện ở Phase kế tiếp`,description:"Xác thực JWT (Access Token 15 phút + Refresh Cookie 7 ngày), phân quyền RBAC và Đổi mật khẩu đã hoạt động hoàn chỉnh."})}
    `}),y=nt(T,"click","[data-auth-action], [data-portal-nav]",(k,v)=>{const u=v.getAttribute("data-portal-nav");if(u){a(u);return}const l=v.getAttribute("data-auth-action");l==="login"&&Tt({onSuccess:r}),l==="register"&&Ot({onSuccess:r}),l==="password"&&lt()});return()=>{y(),x()}}function aa({workspaceType:t,activePath:a,navigate:n}){const{user:o}=ot(),s=t===H.ADMIN,m={"/employer/jobs":"Quản lý Tin tuyển dụng","/employer/candidates":"Hồ sơ Ứng viên","/employer/talents":"Kho CV Công khai","/employer/company":"Hồ sơ Doanh nghiệp","/admin/stats":"Thống kê Hệ thống","/admin/logs":"Nhật ký Audit Log","/admin/moderation":"Kiểm duyệt Tin tuyển dụng","/admin/users":"Quản lý Người dùng","/admin/employers":"Quản lý Doanh nghiệp","/admin/categories":"Quản lý Danh mục động","/trash":"Thùng rác (30 ngày)"}[a]||(s?"Quản trị Hệ thống":"Không gian Nhà tuyển dụng"),p=!s&&(o!=null&&o.verificationStatus)&&o.verificationStatus!=="VERIFIED"?`
        <div class="form-alert form-alert-info mb-6">
          ${g("info","icon-sm")}
          <span>
            Hồ sơ doanh nghiệp <strong>${e(o.companyName||"")}</strong> đang ở trạng thái
            <strong>${e(o.verificationStatus)}</strong>. Tài khoản cần được Quản trị viên xác minh trước khi đăng tin tuyển dụng.
          </span>
        </div>
      `:"",{mainEl:f,cleanup:T}=wt(ut,{workspaceType:t,pageTitle:m,activePath:a,onNavigate:y=>n(y),onOpenChangePassword:()=>lt(),onLogout:()=>pt(n),content:`
      <section class="page-header">
        <div>
          <h1>${e(m)}</h1>
          <p class="page-header-subtitle">
            Phiên làm việc đã được xác thực JWT (${e((o==null?void 0:o.email)||"")}).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-ws-password>
          ${g("key","icon-sm")}
          <span>Đổi mật khẩu</span>
        </button>
      </section>

      ${p}

      ${Lt({iconName:s?"shield":"building",title:`Đã điều hướng đúng ${s?"Workspace Quản trị viên":"Workspace Nhà tuyển dụng"}`,description:"Nội dung nghiệp vụ chi tiết của màn hình này sẽ được nối API ở các Phase tiếp theo theo đúng lộ trình Blueprint."})}
    `}),x=nt(f,"click","[data-ws-password]",()=>{lt()});return()=>{x(),T()}}const Qt=Qa({routes:[{path:"/",roles:[H.GUEST,H.SEEKER,H.EMPLOYER,H.ADMIN],render:t=>xs({appRoot:ut,...t})},{path:"/seeker/profile",roles:[H.SEEKER],render:t=>hn({appRoot:ut,...t})},{path:"/seeker/cvs",roles:[H.SEEKER],render:t=>En({appRoot:ut,...t})},{path:"/seeker/saved",roles:[H.SEEKER],render:t=>Dn({appRoot:ut,...t})},{path:"/seeker/applications",roles:[H.SEEKER],render:t=>Rn({appRoot:ut,...t})},{path:"/seeker/:section",roles:[H.SEEKER],render:t=>Ss(t)},{path:"/employer/company",roles:[H.EMPLOYER],render:t=>qn({appRoot:ut,...t})},{path:"/employer/jobs",roles:[H.EMPLOYER],render:t=>Wn({appRoot:ut,...t})},{path:"/employer/candidates",roles:[H.EMPLOYER],render:t=>zn({appRoot:ut,...t})},{path:"/employer/talents",roles:[H.EMPLOYER],render:t=>Qn({appRoot:ut,...t})},{path:"/employer/:section",roles:[H.EMPLOYER],render:t=>aa({...t,workspaceType:H.EMPLOYER,activePath:t.path})},{path:"/admin/stats",roles:[H.ADMIN],render:t=>gs({appRoot:ut,...t})},{path:"/admin/logs",roles:[H.ADMIN],render:t=>vs({appRoot:ut,...t})},{path:"/admin/users",roles:[H.ADMIN],render:t=>ns({appRoot:ut,...t})},{path:"/admin/employers",roles:[H.ADMIN],render:t=>os({appRoot:ut,...t})},{path:"/admin/moderation",roles:[H.ADMIN],render:t=>cs({appRoot:ut,...t})},{path:"/admin/categories",roles:[H.ADMIN],render:t=>ps({appRoot:ut,...t})},{path:"/admin/:section",roles:[H.ADMIN],render:t=>aa({...t,workspaceType:H.ADMIN,activePath:t.path})},{path:"/trash",roles:[H.SEEKER,H.EMPLOYER,H.ADMIN],render:t=>ys({appRoot:ut,...t})}],onForbidden:({role:t,navigate:a})=>{t===H.GUEST?(V.warning(i("nav.forbiddenGuest")),Tt({onSuccess:n=>Bt(n,a)})):V.warning(i("nav.forbiddenRole"))},onNotFound:({navigate:t})=>{t("/",{replace:!0})}});ra(()=>{Qt.resolve()});(async function(){await za(),Qt.start(),Es({onNavigate:a=>Qt.navigate(a),onOpenJobDetail:a=>ae(a,{onNavigate:n=>Qt.navigate(n),onOpenCompany:n=>Ne(n,{onOpenJob:o=>ae(o,{onNavigate:s=>Qt.navigate(s)})})})})})();
