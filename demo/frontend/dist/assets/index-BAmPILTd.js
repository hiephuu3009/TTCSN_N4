(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const u of r.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&o(u)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();const Dt={briefcase:'<rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>',search:'<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',menu:'<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>',x:'<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="6" x2="9.01" y2="6"></line><line x1="15" y1="6" x2="15.01" y2="6"></line><line x1="9" y1="10" x2="9.01" y2="10"></line><line x1="15" y1="10" x2="15.01" y2="10"></line><line x1="9" y1="14" x2="9.01" y2="14"></line><line x1="15" y1="14" x2="15.01" y2="14"></line><path d="M9 22v-4h6v4"></path>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>',bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>',send:'<line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',barChart:'<line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',trash:'<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>',clipboardList:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="13" y2="16"></line>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',alertCircle:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',info:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',logIn:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line>',plus:'<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',chevronLeft:'<polyline points="15 18 9 12 15 6"></polyline>',chevronRight:'<polyline points="9 18 15 12 9 6"></polyline>',refreshCw:'<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',clock:'<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',activity:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',key:'<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline>',share2:'<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',globe:'<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',award:'<circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>',dollarSign:'<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>',rotateCcw:'<polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>',printer:'<polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',chevronDown:'<polyline points="6 9 12 15 18 9"></polyline>',userPlus:'<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8.01" y2="16"></line><line x1="16" y1="16" x2="16.01" y2="16"></line>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"></path>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>'};function g(e,a=""){const n=Dt[e]||Dt.info;return`<svg class="${a?`icon ${a}`:"icon"}" viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`}function ea(e){return e==="en"?`<svg class="lang-flag-svg" viewBox="0 0 24 16" aria-hidden="true">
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
  </svg>`}const Da={common:{loading:"Đang tải dữ liệu...",processing:"Đang xử lý...",saving:"Đang lưu...",uploading:"Đang tải lên...",exporting:"Đang xuất...",cancel:"Hủy",close:"Đóng",confirm:"Xác nhận",saveChanges:"Lưu thay đổi",retry:"Thử lại",refresh:"Làm mới",reset:"Đặt lại",apply:"Áp dụng",search:"Tìm kiếm",edit:"Sửa",delete:"Xóa",view:"Xem",all:"Tất cả",noData:"Chưa có dữ liệu",notUpdated:"Chưa cập nhật thông tin.",loadErrorTitle:"Không thể tải dữ liệu",loadErrorMsg:"Đã xảy ra lỗi kết nối máy chủ. Vui lòng thử lại.",networkError:"Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại.",unknownError:"Đã xảy ra lỗi không xác định.",sessionExpired:"Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",forbidden:"Bạn không có quyền thực hiện thao tác này.",notFound:"Không tìm thấy tài nguyên yêu cầu.",accountLocked:"Tài khoản tạm thời bị khóa do nhập sai mật khẩu quá nhiều lần.",serverError:"Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.",closeDialog:"Đóng hộp thoại",confirmTitle:"Xác nhận thao tác",confirmMessage:"Bạn có chắc chắn muốn tiếp tục?",reasonTitle:"Nhập lý do thực hiện",reasonDescription:"Vui lòng cung cấp lý do rõ ràng. Thông tin này sẽ được lưu vào nhật ký hệ thống.",reasonLabel:"Lý do",reasonPlaceholder:"Nhập lý do chi tiết...",reasonRequired:"Vui lòng nhập lý do trước khi xác nhận.",reasonMinLength:"Lý do cần tối thiểu {min} ký tự.",totalRecords:"Tổng cộng {total} bản ghi",showingRecords:"Hiển thị {start}–{end} trên {total} bản ghi",paginationAria:"Phân trang",prevPage:"Trang trước",nextPage:"Trang tiếp",emptyTableTitle:"Không có dữ liệu phù hợp",emptyTableDesc:"Thử thay đổi bộ lọc hoặc thêm mới dữ liệu.",switchLanguage:"Chuyển sang Tiếng Anh (EN)",langCode:"VI",byActor:"bởi",actions:"Thao tác",status:"Trạng thái",createdAt:"Ngày tạo",updatedAt:"Cập nhật",negotiable:"Thỏa thuận",millionUnit:"triệu",salaryFrom:"Từ {min} triệu",salaryTo:"Đến {max} triệu",salaryRange:"{min} – {max} triệu",salarySingle:"{val} triệu",clearFilter:"Xóa lựa chọn",openOptions:"Mở danh sách gợi ý",noMatchingOptions:"Không có gợi ý khớp — nhấn Tìm kiếm để lọc tự do"},roles:{SEEKER:"Ứng viên",EMPLOYER:"Nhà tuyển dụng",ADMIN:"Quản trị viên",GUEST:"Khách"},gender:{Nam:"Nam",Nữ:"Nữ",Khác:"Khác"},jobStatus:{DRAFT:"Bản nháp",PENDING:"Chờ duyệt",APPROVED:"Đang tuyển",REJECTED:"Bị từ chối",HIDDEN:"Đang ẩn",CLOSED:"Đã đóng"},appStatus:{SUBMITTED:"Đã nộp",REVIEWING:"Đang xem xét",ACCEPTED:"Phù hợp",INTERVIEW:"Phỏng vấn",REJECTED:"Từ chối",WITHDRAWN:"Đã rút hồ sơ"},verificationStatus:{PENDING:"Chờ xác minh",VERIFIED:"Đã xác minh",REJECTED:"Bị từ chối"},nav:{mainAria:"Điều hướng chính",workspaceAria:"Điều hướng không gian làm việc",openMenu:"Mở menu điều hướng",openSidebar:"Mở thanh điều hướng",closeSidebar:"Đóng thanh điều hướng",jobs:"Việc làm",myCvs:"Quản lý CV",savedJobs:"Việc đã lưu",myApplications:"Đã ứng tuyển",profile:"Hồ sơ",trash:"Thùng rác",trash30:"Thùng rác (30 ngày)",employerWorkspace:"Không gian NTD",adminWorkspace:"Quản trị hệ thống",backToPortal:"Về cổng việc làm",notifications:"Thông báo",changePassword:"Đổi mật khẩu",logout:"Đăng xuất",login:"Đăng nhập",register:"Đăng ký",registerAccount:"Đăng ký tài khoản",employerSectionRecruitment:"Tuyển dụng",employerJobs:"Tin tuyển dụng",employerCandidates:"Hồ sơ ứng viên",employerTalents:"Kho CV công khai",employerSectionCompany:"Doanh nghiệp",employerCompany:"Hồ sơ công ty",adminSectionAnalytics:"Tổng quan & Phân tích",adminStats:"Thống kê hệ thống",adminLogs:"Nhật ký Audit Log",adminSectionGovernance:"Quản trị & Kiểm duyệt",adminModeration:"Kiểm duyệt tin",adminUsers:"Người dùng",adminEmployers:"Doanh nghiệp",adminCategories:"Danh mục động",footerTagline:"Nền tảng kết nối tuyển dụng & tìm kiếm việc làm",footerBuild:"Slate & Corporate Blue Design System · Production Build",forbiddenGuest:"Vui lòng đăng nhập để truy cập khu vực này.",forbiddenRole:"Bạn không có quyền truy cập khu vực này."},accountMenu:{menuAria:"Menu tài khoản",seekerProfileGroup:"Hồ sơ & CV JobWeb",myProfile:"Hồ sơ của tôi",manageCvs:"Quản lý CV cá nhân",createCv:"Tạo CV",seekerJobsGroup:"Quản lý việc làm",jobsForYou:"Việc làm dành cho bạn",newBadge:"Mới",appliedJobs:"Việc làm đã ứng tuyển",savedJobs:"Việc làm đã lưu",personalTrash:"Thùng rác cá nhân",empRecruitGroup:"Quản lý tuyển dụng",empCompanyGroup:"Hồ sơ doanh nghiệp",notificationsSupport:"Hỗ trợ và thông báo",accountSecurity:"Quản lý tài khoản",switchAccount:"Chuyển tài khoản"},notifications:{drawerAria:"Hộp thông báo",title:"Thông báo",unreadCount:"{count} chưa đọc",unreadLabel:"Chưa đọc",markAllRead:"Đánh dấu đã đọc tất cả",closeAria:"Đóng hộp thông báo",emptyTitle:"Chưa có thông báo nào",emptyDesc:"Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây.",loadError:"Không thể tải danh sách thông báo",markAllSuccess:"Đã đánh dấu tất cả thông báo là đã đọc.",markAllError:"Không thể cập nhật trạng thái thông báo."},auth:{loginTitle:"Đăng nhập JobWeb",loginIdentifierLabel:"Email, Số điện thoại hoặc Tên đăng nhập",loginIdentifierPlaceholder:"VD: uv@demo.vn hoặc 0900000003",passwordLabel:"Mật khẩu",rememberMe:"Ghi nhớ đăng nhập (7 ngày)",loginSubmit:"Đăng nhập",loggingIn:"Đang đăng nhập...",noAccount:"Chưa có tài khoản?",registerNow:"Đăng ký ngay",registerTitle:"Đăng ký tài khoản JobWeb",roleLabel:"Bạn là",roleSeeker:"Ứng viên tìm việc",roleEmployer:"Nhà tuyển dụng",usernameLabel:"Tên đăng nhập",fullNameLabel:"Họ và tên",companyNameLabel:"Tên doanh nghiệp",taxCodeLabel:"Mã số thuế",emailLabel:"Email",phoneLabel:"Số điện thoại",confirmPasswordLabel:"Nhập lại mật khẩu",registerSubmit:"Tạo tài khoản",registering:"Đang tạo tài khoản...",hasAccount:"Đã có tài khoản?",loginNow:"Đăng nhập ngay",changePasswordTitle:"Đổi mật khẩu",currentPasswordLabel:"Mật khẩu hiện tại",newPasswordLabel:"Mật khẩu mới",confirmNewPasswordLabel:"Xác nhận mật khẩu mới",changePasswordSubmit:"Cập nhật mật khẩu",logoutSuccess:"Đã đăng xuất khỏi hệ thống."},home:{heroEyebrow:"JobWeb · Cổng Tuyển dụng Chuẩn Production",heroTitle:"Tìm kiếm cơ hội nghề nghiệp phù hợp với bạn",heroSub:"Khám phá các vị trí tuyển dụng đã qua kiểm duyệt từ những doanh nghiệp uy tín trên toàn quốc.",statOpenJobs:"Việc làm đang tuyển",statCompanies:"Doanh nghiệp đang tuyển",statNew7Days:"Tin mới trong 7 ngày",statIndustries:"Nhóm ngành nghề",searchAria:"Tìm kiếm và lọc việc làm",keywordPlaceholder:"Tìm theo chức danh, kỹ năng, mô tả công việc hoặc tên công ty...",keywordAria:"Từ khóa tìm kiếm việc làm",locationLabel:"Địa điểm",allLocations:"Tất cả địa điểm",industryLabel:"Ngành nghề",allIndustries:"Tất cả ngành nghề",workTypeLabel:"Hình thức làm việc",allWorkTypes:"Tất cả hình thức",experienceLabel:"Kinh nghiệm",allExperiences:"Tất cả kinh nghiệm",salaryLabel:"Mức lương",allSalaries:"Tất cả mức lương",levelLabel:"Cấp bậc",allLevels:"Tất cả cấp bậc",sortLabel:"Sắp xếp:",sortAria:"Sắp xếp kết quả",sortNewest:"Mới nhất",sortSalaryDesc:"Lương cao đến thấp",sortSalaryAsc:"Lương thấp đến cao",sortDeadline:"Hạn nộp gần nhất",resetFilters:"Đặt lại bộ lọc",loadingJobs:"Đang tải danh sách việc làm...",foundJobs:"Tìm thấy {total} việc làm đang tuyển",activeFilters:"{count} bộ lọc đang áp dụng",emptyTitle:"Không tìm thấy việc làm phù hợp",emptyDescFiltered:"Không có tin tuyển dụng nào khớp với bộ lọc hiện tại. Hãy thử từ khóa khác hoặc đặt lại bộ lọc.",emptyDescDefault:"Hiện chưa có tin tuyển dụng nào đang mở. Vui lòng quay lại sau.",loadErrorSummary:"Không thể tải dữ liệu việc làm",loadErrorTitle:"Không thể tải danh sách việc làm",expiredBadge:"Đã hết hạn",deadlinePrefix:"Hạn nộp:",viewsSuffix:"lượt xem",savedBtn:"Đã lưu",saveBtn:"Lưu",unsaveTitle:"Bỏ lưu việc làm",saveTitle:"Lưu việc làm",viewDetail:"Xem chi tiết",verifiedCompanyTitle:"Doanh nghiệp đã xác minh",companyFallback:"Doanh nghiệp",loginToSave:"Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm.",seekerOnlySave:"Chỉ tài khoản Ứng viên mới có thể lưu việc làm.",unsaveSuccess:"Đã bỏ lưu việc làm.",saveSuccess:"Đã lưu việc làm vào danh sách của bạn.",saveError:"Không thể cập nhật trạng thái lưu việc làm."},cv:{pageTitle:"Quản lý CV cá nhân",pageSubtitle:"Tạo CV trực tuyến với 4 mẫu in chuẩn A4 hoặc tải lên tệp PDF/DOC/DOCX để ứng tuyển nhanh chóng.",uploadBtn:"Tải lên PDF/DOCX",createBtn:"Tạo CV trực tuyến",emptyTitle:"Bạn chưa có CV nào",emptyDesc:"Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.",emptyCta:"Tạo CV trực tuyến ngay",loadErrorTitle:"Không thể tải danh sách CV",onlineBadge:"CV trực tuyến",uploadBadge:"File tải lên",defaultBadge:"Mặc định",publicBadge:"Đang tìm việc",privateBadge:"Riêng tư",activeAppsBadge:"{count} đơn đang xử lý",previewAndPrint:"Xem & In A4",editBtn:"Chỉnh sửa",viewDownloadFile:"Xem / Tải tệp",replaceFile:"Thay tệp",setDefault:"Mặc định",turnOffPublic:"Tắt tìm việc",turnOnPublic:"Bật tìm việc",tplBasic:"Cơ bản",tplBasicDesc:"Cổ điển, rõ ràng",tplVibrant:"Rực rỡ",tplVibrantDesc:"Banner xanh nổi bật",tplNature:"Thiên nhiên",tplNatureDesc:"2 cột thanh mát",tplElegant:"Thanh lịch",tplElegantDesc:"Tối giản, tinh tế",previewTitle:"Xem trước CV — {title}",chooseTemplate:"Chọn mẫu hiển thị:",saveTemplate:"Lưu mẫu này",printPdfA4:"In / Xuất PDF (A4)",printPdf:"In / Xuất PDF",secObjective:"Mục tiêu nghề nghiệp",secExperience:"Kinh nghiệm làm việc",secEducation:"Học vấn",secSkills:"Kỹ năng chuyên môn",secSkillsShort:"Kỹ năng",secContact:"Liên hệ",snapshotSuffix:"(Bản chụp ứng tuyển)",snapshotMissing:"Không có dữ liệu CV snapshot.",snapshotFileUnavailable:"Tệp CV đính kèm không còn khả dụng.",avatarLabel:"Ảnh chân dung CV",chooseAvatar:"Chọn ảnh đại diện",removeAvatar:"Gỡ ảnh",avatarHint:"Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.",avatarTypeError:"Chỉ chấp nhận tệp ảnh JPG, PNG hoặc WebP.",avatarSizeError:"Dung lượng ảnh tối đa 3MB.",avatarPending:"Ảnh mới sẽ được tải lên khi bấm Lưu",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",dobLabel:"Ngày tháng năm sinh",dobPastError:"Ngày sinh trên CV phải là ngày trong quá khứ."},applications:{interviewBoxTitle:"Lịch phỏng vấn",interviewTime:"Thời gian",interviewLocation:"Địa điểm / Link",timelineEmpty:"Chưa có lịch sử cập nhật tiến trình."},adminStats:{pageTitle:"Thống kê Hệ thống",heading:"Thống kê & Phân tích Hệ thống",subtitle:"Theo dõi KPI tổng quan, tỷ lệ tiếp nhận & phỏng vấn, xu hướng 12 tháng và xuất báo cáo CSV / PDF.",printPdf:"In PDF",exportCsv:"Xuất CSV (Excel)",periodLabel:"Kỳ thống kê nhanh",period7D:"7 ngày gần nhất",period30D:"30 ngày gần nhất",period90D:"90 ngày gần nhất",period12M:"12 tháng gần nhất",periodThisMonth:"Tháng này",periodThisQuarter:"Quý này",periodThisYear:"Năm nay",periodLastYear:"Năm ngoái",periodAll:"Toàn thời gian",fromDateLabel:"Từ ngày (tùy chọn)",toDateLabel:"Đến ngày (tùy chọn)",overviewTitle:"Thống kê tổng quát",overviewSub:"Tổng hợp hoạt động tuyển dụng và hiệu quả xử lý hồ sơ ({from} → {to}).",activeJobRateLabel:"Tỷ lệ tin đang hoạt động",activeJobRateSub:"{active}/{total} tin",interviewRateLabel:"Tỷ lệ hồ sơ hẹn phỏng vấn",interviewRateSub:"{interview}/{total} hồ sơ",avgAppsLabel:"Trung bình hồ sơ / tin tuyển dụng",avgAppsSub:"hồ sơ / tin",monthlyActivityTitle:"Hoạt động tuyển dụng theo tháng",seriesJobsPosted:"Tin đăng",seriesJobsApproved:"Tin đã duyệt",seriesAppsSubmitted:"Hồ sơ nộp",seriesAppsAccepted:"Đã tiếp nhận",seriesAppsInterview:"Hẹn phỏng vấn",seriesSeekers:"Ứng viên",seriesEmployers:"Nhà tuyển dụng",detailSectionTitle:"Chỉ số chi tiết theo phân hệ",detailSectionSub:"Bấm vào từng thẻ chỉ số bên dưới để mở tab phân tích chuyên sâu.",viewDetailHint:"Chi tiết →",backToOverview:"Quay lại tổng quan",detailHeading:"Chi tiết thống kê",detailSub:"Phân tích chuyên sâu theo chỉ số: {metric}",dataCategoryLabel:"Phân loại dữ liệu",catAll:"Tất cả",catUsers:"Người dùng",catJobs:"Tin tuyển dụng",catApplications:"Hồ sơ ứng tuyển",catConversion:"Tỷ lệ tiếp nhận / Phỏng vấn",tabUsersBarTitle:"Tăng trưởng người dùng theo tháng",tabUsersPieTitle:"Tỷ lệ phân bố tài khoản",tabUsersPieCenter:"Tài khoản",tabJobsBarTitle:"Số tin tuyển dụng theo tháng",tabJobsPieTitle:"Cơ cấu trạng thái tin tuyển dụng",tabAppsBarTitle:"Số hồ sơ ứng tuyển & hẹn phỏng vấn theo tháng",tabAppsPieTitle:"Cơ cấu trạng thái hồ sơ ứng tuyển",tabConvBarTitle:"Phễu chuyển đổi hồ sơ theo tháng",tabConvPieTitle:"Tỷ lệ tiếp nhận & phỏng vấn",kpiUsers:"Tổng người dùng mới",kpiUsersSub:"{seekers} Ứng viên · {employers} NTD ({verified} xác minh)",kpiJobs:"Tổng tin tuyển dụng",kpiJobsSub:"{approved} đang tuyển · {pending} chờ duyệt",kpiApps:"Tổng hồ sơ ứng tuyển",kpiAppsSub:"{accepted} phù hợp · {interview} phỏng vấn",kpiRates:"Tỷ lệ tiếp nhận / Phỏng vấn",kpiRatesSub:"Khoảng: {from} → {to}",trendTitle:"Xu hướng Tin tuyển dụng & Hồ sơ 12 tháng",trendUnit:"Đơn vị: số lượng bản ghi theo tháng",jobBreakdownTitle:"Cơ cấu Trạng thái Tin tuyển dụng",jobBreakdownCenter:"Tin tuyển dụng",appBreakdownTitle:"Cơ cấu Trạng thái Hồ sơ Ứng tuyển",appBreakdownCenter:"Hồ sơ",invalidFromDate:"Ngày bắt đầu không được lớn hơn ngày kết thúc.",invalidToDate:"Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.",loadErrorTitle:"Không thể tải dữ liệu thống kê",exportSuccess:"Đã tải xuống báo cáo CSV chuẩn UTF-8 cho Excel.",exportError:"Không thể xuất tệp CSV thống kê."},adminUsers:{pageTitle:"Quản lý Người dùng",subtitle:"Tra cứu, chỉnh sửa, khóa/mở khóa và xóa mềm tài khoản người dùng toàn hệ thống (ghi nhận tự động Audit Log).",searchPlaceholder:"Tìm theo username, email, SĐT, họ tên, tên công ty...",allRoles:"Tất cả vai trò",allStatuses:"Tất cả trạng thái",statusActive:"Hoạt động",statusLocked:"Đã khóa",colAccount:"Tài khoản",colRole:"Vai trò",colStatus:"Trạng thái",colCreatedAt:"Ngày tạo",currentLoginBadge:"Đang đăng nhập",lockBtn:"Khóa",unlockBtn:"Mở khóa",softDeleteTitle:"Xóa mềm vào Thùng rác",emptyTitle:"Không tìm thấy tài khoản nào",emptyDesc:"Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái.",loadErrorTitle:"Không thể tải danh sách người dùng",editModalTitle:"Chỉnh sửa tài khoản — {username}",emailLabel:"Email",phoneLabel:"Số điện thoại",fullNameLabel:"Họ và tên",companyNameLabel:"Tên doanh nghiệp",representativeLabel:"Người đại diện",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",dobLabel:"Ngày tháng năm sinh",addressLabel:"Địa chỉ",reasonLabel:"Ghi chú / Lý do cập nhật (Audit Log)",reasonPlaceholder:"VD: Hỗ trợ người dùng cập nhật thông tin liên hệ",emailRequired:"Email không được để trống.",phoneRequired:"Số điện thoại không được để trống.",dobPastError:"Ngày sinh phải là ngày trong quá khứ.",updateSuccess:"Đã cập nhật thông tin tài khoản.",updateError:"Không thể cập nhật tài khoản."},profile:{pageTitle:"Hồ sơ cá nhân",pageSubtitle:"Cập nhật thông tin liên hệ, ảnh đại diện và tóm tắt học vấn, kinh nghiệm của bạn.",personalInfo:"Thông tin cá nhân",chooseAvatar:"Chọn ảnh đại diện",avatarHint:"Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.",avatarPendingBadge:"Ảnh mới đã chọn — bấm Lưu để cập nhật",dobLabel:"Ngày sinh",genderLabel:"Giới tính",genderPlaceholder:"-- Chọn giới tính --",addressLabel:"Địa chỉ",educationSummary:"Tóm tắt học vấn",experienceSummary:"Tóm tắt kinh nghiệm làm việc",updateSuccess:"Cập nhật hồ sơ cá nhân thành công."},pages:{savedTitle:"Việc làm đã lưu",appsTitle:"Hồ sơ đã ứng tuyển",companyTitle:"Hồ sơ Doanh nghiệp",employerJobsTitle:"Quản lý Tin tuyển dụng",candidatesTitle:"Hồ sơ Ứng viên",talentsTitle:"Kho CV Công khai",moderationTitle:"Kiểm duyệt Tin tuyển dụng",employersTitle:"Quản lý Doanh nghiệp",categoriesTitle:"Quản lý Danh mục động",logsTitle:"Nhật ký Audit Log",trashTitle:"Thùng rác (30 ngày)"},chatbot:{fabLabel:"Trợ lý tìm việc AI",title:"Trợ lý JobWeb AI",statusOnline:"Trực tuyến · Sẵn sàng hỗ trợ",statusFallback:"Chế độ tra cứu nhanh",newChat:"Cuộc trò chuyện mới",historyTitle:"Lịch sử trò chuyện",historyEmpty:"Chưa có cuộc trò chuyện nào được lưu.",historyLoading:"Đang tải lịch sử...",deleteSession:"Xóa phiên trò chuyện",close:"Đóng trợ lý",welcomeTitle:"Xin chào! Mình là Trợ lý tìm việc AI",welcomeDesc:"Hãy mô tả công việc bạn đang tìm bằng tiếng Việt hoặc tiếng Anh (vị trí, địa điểm, mức lương, hình thức làm việc...).",inputPlaceholder:"VD: Tìm việc Java ở Hà Nội lương trên 25 triệu...",sendAria:"Gửi tin nhắn",thinking:"Đang tìm kiếm việc làm phù hợp...",viewDetail:"Xem chi tiết",viewAllMatches:"Xem tất cả {count} việc làm trên cổng tìm kiếm",applyFiltersBtn:"Mở bộ lọc trên trang tìm kiếm",errorDefault:"Không thể kết nối Trợ lý AI lúc này. Vui lòng thử lại sau.",rateLimited:"Bạn đang gửi yêu cầu quá nhanh. Vui lòng đợi một lát rồi thử lại.",quickPrompts:["Tìm việc Java hoặc Backend tại Hà Nội lương trên 25 triệu","Tìm vị trí thực tập hoặc chưa yêu cầu kinh nghiệm","Việc làm Hybrid hoặc làm việc từ xa đang tuyển","Hiện có bao nhiêu tin tuyển dụng đang mở trên JobWeb?"],seekerQuickPrompts:["Gợi ý việc làm phù hợp với CV mặc định của tôi","Kiểm tra trạng thái hồ sơ ứng tuyển của tôi","Tìm việc Java hoặc Backend tại Hà Nội lương trên 25 triệu","Việc làm Hybrid hoặc làm việc từ xa đang tuyển"]}},Pa={common:{loading:"Loading data...",processing:"Processing...",saving:"Saving...",uploading:"Uploading...",exporting:"Exporting...",cancel:"Cancel",close:"Close",confirm:"Confirm",saveChanges:"Save Changes",retry:"Try Again",refresh:"Refresh",reset:"Reset",apply:"Apply",search:"Search",edit:"Edit",delete:"Delete",view:"View",all:"All",noData:"No data available",notUpdated:"Not updated yet.",loadErrorTitle:"Unable to load data",loadErrorMsg:"A server connection error occurred. Please try again.",networkError:"Unable to connect to the server. Please check your network and try again.",unknownError:"An unexpected error occurred.",sessionExpired:"Your session has expired. Please sign in again.",forbidden:"You do not have permission to perform this action.",notFound:"The requested resource was not found.",accountLocked:"Account temporarily locked due to too many failed login attempts.",serverError:"A system error occurred. Please try again later.",closeDialog:"Close dialog",confirmTitle:"Confirm Action",confirmMessage:"Are you sure you want to continue?",reasonTitle:"Provide a Reason",reasonDescription:"Please provide a clear reason. This will be recorded in the system audit log.",reasonLabel:"Reason",reasonPlaceholder:"Enter detailed reason...",reasonRequired:"Please enter a reason before confirming.",reasonMinLength:"Reason must be at least {min} characters.",totalRecords:"Total {total} records",showingRecords:"Showing {start}–{end} of {total} records",paginationAria:"Pagination",prevPage:"Previous page",nextPage:"Next page",emptyTableTitle:"No matching records found",emptyTableDesc:"Try adjusting your filters or adding new data.",switchLanguage:"Switch to Vietnamese (VI)",langCode:"EN",byActor:"by",actions:"Actions",status:"Status",createdAt:"Created",updatedAt:"Updated",negotiable:"Negotiable",millionUnit:"M VND",salaryFrom:"From {min}M VND",salaryTo:"Up to {max}M VND",salaryRange:"{min} – {max}M VND",salarySingle:"{val}M VND",clearFilter:"Clear filter",openOptions:"Toggle suggestions",noMatchingOptions:"No preset match — press Search to filter freely"},roles:{SEEKER:"Job Seeker",EMPLOYER:"Employer",ADMIN:"Administrator",GUEST:"Guest"},gender:{Nam:"Male",Nữ:"Female",Khác:"Other"},jobStatus:{DRAFT:"Draft",PENDING:"Pending Review",APPROVED:"Open",REJECTED:"Rejected",HIDDEN:"Hidden",CLOSED:"Closed"},appStatus:{SUBMITTED:"Submitted",REVIEWING:"Reviewing",ACCEPTED:"Shortlisted",INTERVIEW:"Interview",REJECTED:"Rejected",WITHDRAWN:"Withdrawn"},verificationStatus:{PENDING:"Pending Verification",VERIFIED:"Verified",REJECTED:"Rejected"},nav:{mainAria:"Main navigation",workspaceAria:"Workspace navigation",openMenu:"Open navigation menu",openSidebar:"Open navigation sidebar",closeSidebar:"Close navigation sidebar",jobs:"Jobs",myCvs:"My CVs",savedJobs:"Saved Jobs",myApplications:"Applications",profile:"Profile",trash:"Trash",trash30:"Trash (30 days)",employerWorkspace:"Employer Portal",adminWorkspace:"Admin Console",backToPortal:"Back to Job Portal",notifications:"Notifications",changePassword:"Change Password",logout:"Sign Out",login:"Sign In",register:"Sign Up",registerAccount:"Create Account",employerSectionRecruitment:"Recruitment",employerJobs:"Job Postings",employerCandidates:"Candidates",employerTalents:"Talent Pool",employerSectionCompany:"Company",employerCompany:"Company Profile",adminSectionAnalytics:"Overview & Analytics",adminStats:"System Analytics",adminLogs:"Audit Logs",adminSectionGovernance:"Governance & Moderation",adminModeration:"Job Moderation",adminUsers:"Users",adminEmployers:"Employers",adminCategories:"Categories",footerTagline:"Production-Ready Job Search & Recruitment Platform",footerBuild:"Slate & Corporate Blue Design System · Production Build",forbiddenGuest:"Please sign in to access this area.",forbiddenRole:"You do not have permission to access this area."},accountMenu:{menuAria:"Account menu",seekerProfileGroup:"Profile & JobWeb CV",myProfile:"My Profile",manageCvs:"Manage My CVs",createCv:"Create CV",seekerJobsGroup:"Job Management",jobsForYou:"Jobs for You",newBadge:"New",appliedJobs:"Applied Jobs",savedJobs:"Saved Jobs",personalTrash:"Personal Trash",empRecruitGroup:"Recruitment",empCompanyGroup:"Company Profile",notificationsSupport:"Support & Notifications",accountSecurity:"Account & Security",switchAccount:"Switch Account"},notifications:{drawerAria:"Notifications drawer",title:"Notifications",unreadCount:"{count} unread",unreadLabel:"Unread",markAllRead:"Mark all as read",closeAria:"Close notifications drawer",emptyTitle:"No notifications yet",emptyDesc:"All updates on applications, interview schedules, and moderation will appear here.",loadError:"Unable to load notifications",markAllSuccess:"All notifications marked as read.",markAllError:"Unable to update notification status."},auth:{loginTitle:"Sign In to JobWeb",loginIdentifierLabel:"Email, Phone Number, or Username",loginIdentifierPlaceholder:"e.g. uv@demo.vn or 0900000003",passwordLabel:"Password",rememberMe:"Remember me (7 days)",loginSubmit:"Sign In",loggingIn:"Signing in...",noAccount:"Don't have an account?",registerNow:"Sign up now",registerTitle:"Create a JobWeb Account",roleLabel:"Account Type",roleSeeker:"Job Seeker",roleEmployer:"Employer",usernameLabel:"Username",fullNameLabel:"Full Name",companyNameLabel:"Company Name",taxCodeLabel:"Tax Code",emailLabel:"Email",phoneLabel:"Phone Number",confirmPasswordLabel:"Confirm Password",registerSubmit:"Create Account",registering:"Creating account...",hasAccount:"Already have an account?",loginNow:"Sign in now",changePasswordTitle:"Change Password",currentPasswordLabel:"Current Password",newPasswordLabel:"New Password",confirmNewPasswordLabel:"Confirm New Password",changePasswordSubmit:"Update Password",logoutSuccess:"You have been signed out."},home:{heroEyebrow:"JobWeb · Production Recruitment Portal",heroTitle:"Find career opportunities tailored to you",heroSub:"Discover moderated job openings from verified employers nationwide.",statOpenJobs:"Open Positions",statCompanies:"Hiring Companies",statNew7Days:"New in Last 7 Days",statIndustries:"Active Industries",searchAria:"Search and filter jobs",keywordPlaceholder:"Search by job title, skill, description, or company name...",keywordAria:"Job search keyword",locationLabel:"Location",allLocations:"All locations",industryLabel:"Industry",allIndustries:"All industries",workTypeLabel:"Work Type",allWorkTypes:"All work types",experienceLabel:"Experience",allExperiences:"All experience levels",salaryLabel:"Salary Range",allSalaries:"All salaries",levelLabel:"Job Level",allLevels:"All levels",sortLabel:"Sort by:",sortAria:"Sort results",sortNewest:"Newest",sortSalaryDesc:"Salary: High to Low",sortSalaryAsc:"Salary: Low to High",sortDeadline:"Closing Soon",resetFilters:"Reset Filters",loadingJobs:"Loading job listings...",foundJobs:"Found {total} open jobs",activeFilters:"{count} active filters",emptyTitle:"No matching jobs found",emptyDescFiltered:"No job postings match your current filters. Try a different keyword or reset filters.",emptyDescDefault:"There are currently no open job postings. Please check back later.",loadErrorSummary:"Failed to load job listings",loadErrorTitle:"Unable to load job listings",expiredBadge:"Expired",deadlinePrefix:"Deadline:",viewsSuffix:"views",savedBtn:"Saved",saveBtn:"Save",unsaveTitle:"Remove from saved jobs",saveTitle:"Save job",viewDetail:"View Details",verifiedCompanyTitle:"Verified employer",companyFallback:"Employer",loginToSave:"Please sign in with a Job Seeker account to save jobs.",seekerOnlySave:"Only Job Seeker accounts can save jobs.",unsaveSuccess:"Removed from saved jobs.",saveSuccess:"Job saved to your list.",saveError:"Unable to update saved status."},cv:{pageTitle:"My CVs",pageSubtitle:"Create online CVs with 4 print-ready A4 templates or upload PDF/DOC/DOCX files for quick applications.",uploadBtn:"Upload PDF/DOCX",createBtn:"Create Online CV",emptyTitle:"You have no CVs yet",emptyDesc:"Create a professional online CV with 4 A4 templates or upload an existing PDF/DOCX resume.",emptyCta:"Create Online CV Now",loadErrorTitle:"Unable to load your CVs",onlineBadge:"Online CV",uploadBadge:"Uploaded File",defaultBadge:"Default",publicBadge:"Open to Work",privateBadge:"Private",activeAppsBadge:"{count} active applications",previewAndPrint:"Preview & Print A4",editBtn:"Edit",viewDownloadFile:"View / Download",replaceFile:"Replace File",setDefault:"Set Default",turnOffPublic:"Set Private",turnOnPublic:"Open to Work",tplBasic:"Classic",tplBasicDesc:"Clean and structured",tplVibrant:"Vibrant",tplVibrantDesc:"Bold blue header",tplNature:"Nature",tplNatureDesc:"Fresh two-column",tplElegant:"Elegant",tplElegantDesc:"Minimalist & refined",previewTitle:"CV Preview — {title}",chooseTemplate:"Template:",saveTemplate:"Save Template",printPdfA4:"Print / Export PDF (A4)",printPdf:"Print / Export PDF",secObjective:"Career Objective",secExperience:"Work Experience",secEducation:"Education",secSkills:"Professional Skills",secSkillsShort:"Skills",secContact:"Contact",snapshotSuffix:"(Application Snapshot)",snapshotMissing:"CV snapshot data is unavailable.",snapshotFileUnavailable:"Attached CV file is no longer available.",avatarLabel:"CV Portrait Photo",chooseAvatar:"Choose Photo",removeAvatar:"Remove Photo",avatarHint:"JPG, PNG, or WebP format. Maximum 3MB.",avatarTypeError:"Only JPG, PNG, or WebP images are allowed.",avatarSizeError:"Image size must not exceed 3MB.",avatarPending:"New photo will be uploaded on save",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",dobLabel:"Date of Birth",dobPastError:"Date of birth must be in the past."},applications:{interviewBoxTitle:"Interview Schedule",interviewTime:"Date & Time",interviewLocation:"Location / Link",timelineEmpty:"No status history recorded yet."},adminStats:{pageTitle:"System Analytics",heading:"System Analytics & Reports",subtitle:"Monitor platform KPIs, acceptance & interview rates, 12-month trends, and export CSV / PDF reports.",printPdf:"Print PDF",exportCsv:"Export CSV (Excel)",periodLabel:"Quick Period",period7D:"Last 7 days",period30D:"Last 30 days",period90D:"Last 90 days",period12M:"Last 12 months",periodThisMonth:"This month",periodThisQuarter:"This quarter",periodThisYear:"This year",periodLastYear:"Last year",periodAll:"All time",fromDateLabel:"From date (optional)",toDateLabel:"To date (optional)",overviewTitle:"System Overview",overviewSub:"Recruitment activity & application processing summary ({from} → {to}).",activeJobRateLabel:"Active Job Posting Rate",activeJobRateSub:"{active}/{total} jobs",interviewRateLabel:"Interview Invitation Rate",interviewRateSub:"{interview}/{total} apps",avgAppsLabel:"Avg. Applications per Job",avgAppsSub:"apps / job",monthlyActivityTitle:"Monthly Recruitment Activity",seriesJobsPosted:"Jobs Posted",seriesJobsApproved:"Approved Jobs",seriesAppsSubmitted:"Applications",seriesAppsAccepted:"Shortlisted",seriesAppsInterview:"Interviews",seriesSeekers:"Job Seekers",seriesEmployers:"Employers",detailSectionTitle:"Interactive Metric Breakdown",detailSectionSub:"Click any KPI card below to open its dedicated analytics tab.",viewDetailHint:"Details →",backToOverview:"Back to overview",detailHeading:"Detailed Analytics",detailSub:"Deep-dive analysis for: {metric}",dataCategoryLabel:"Data Category",catAll:"All",catUsers:"Users",catJobs:"Job Postings",catApplications:"Applications",catConversion:"Acceptance / Interview Rate",tabUsersBarTitle:"Monthly User Growth",tabUsersPieTitle:"Account Role Distribution",tabUsersPieCenter:"Accounts",tabJobsBarTitle:"Monthly Job Postings",tabJobsPieTitle:"Job Status Breakdown",tabAppsBarTitle:"Monthly Applications & Interviews",tabAppsPieTitle:"Application Status Breakdown",tabConvBarTitle:"Monthly Application Conversion Funnel",tabConvPieTitle:"Acceptance & Interview Breakdown",kpiUsers:"Total New Users",kpiUsersSub:"{seekers} Seekers · {employers} Employers ({verified} verified)",kpiJobs:"Total Job Postings",kpiJobsSub:"{approved} open · {pending} pending",kpiApps:"Total Applications",kpiAppsSub:"{accepted} shortlisted · {interview} interviews",kpiRates:"Acceptance / Interview Rate",kpiRatesSub:"Range: {from} → {to}",trendTitle:"12-Month Jobs & Applications Trend",trendUnit:"Unit: monthly record count",jobBreakdownTitle:"Job Status Breakdown",jobBreakdownCenter:"Jobs",appBreakdownTitle:"Application Status Breakdown",appBreakdownCenter:"Applications",invalidFromDate:"Start date cannot be later than end date.",invalidToDate:"End date must be on or after start date.",loadErrorTitle:"Unable to load analytics data",exportSuccess:"Downloaded UTF-8 CSV report for Excel.",exportError:"Unable to export CSV statistics."},adminUsers:{pageTitle:"User Management",subtitle:"Search, edit, lock/unlock, and soft-delete user accounts across the platform (automatically logged).",searchPlaceholder:"Search by username, email, phone, full name, company...",allRoles:"All roles",allStatuses:"All statuses",statusActive:"Active",statusLocked:"Locked",colAccount:"Account",colRole:"Role",colStatus:"Status",colCreatedAt:"Created At",currentLoginBadge:"Current Session",lockBtn:"Lock",unlockBtn:"Unlock",softDeleteTitle:"Move to Trash (30 days)",emptyTitle:"No matching accounts found",emptyDesc:"Try adjusting your keyword or role/status filters.",loadErrorTitle:"Unable to load user list",editModalTitle:"Edit Account — {username}",emailLabel:"Email",phoneLabel:"Phone Number",fullNameLabel:"Full Name",companyNameLabel:"Company Name",representativeLabel:"Representative",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",dobLabel:"Date of Birth",addressLabel:"Address",reasonLabel:"Note / Update Reason (Audit Log)",reasonPlaceholder:"e.g. Assisted user in updating contact details",emailRequired:"Email is required.",phoneRequired:"Phone number is required.",dobPastError:"Date of birth must be in the past.",updateSuccess:"Account details updated.",updateError:"Unable to update account."},profile:{pageTitle:"My Profile",pageSubtitle:"Update your contact details, profile photo, and education/experience summary.",personalInfo:"Personal Information",chooseAvatar:"Choose Avatar",avatarHint:"JPG, PNG, or WebP format. Maximum 3MB.",avatarPendingBadge:"New photo selected — click Save Changes to upload",dobLabel:"Date of Birth",genderLabel:"Gender",genderPlaceholder:"-- Select gender --",addressLabel:"Address",educationSummary:"Education Summary",experienceSummary:"Experience Summary",updateSuccess:"Profile updated successfully."},pages:{savedTitle:"Saved Jobs",appsTitle:"My Applications",companyTitle:"Company Profile",employerJobsTitle:"Job Postings",candidatesTitle:"Candidate Applications",talentsTitle:"Public Talent Pool",moderationTitle:"Job Moderation",employersTitle:"Employer Management",categoriesTitle:"Dynamic Categories",logsTitle:"Audit Logs",trashTitle:"Trash (30 days)"},chatbot:{fabLabel:"AI Job Assistant",title:"JobWeb AI Assistant",statusOnline:"Online · Ready to help",statusFallback:"Quick search mode",newChat:"New conversation",historyTitle:"Chat history",historyEmpty:"No saved conversations yet.",historyLoading:"Loading history...",deleteSession:"Delete conversation",close:"Close assistant",welcomeTitle:"Hi! I am your AI Job Assistant",welcomeDesc:"Describe the job you are looking for in natural language (role, city, salary range, work type...).",inputPlaceholder:"e.g. Find Java jobs in Hanoi above 25M...",sendAria:"Send message",thinking:"Searching matching open jobs...",viewDetail:"View details",viewAllMatches:"View all {count} jobs on the job portal",applyFiltersBtn:"Open filters on job portal",errorDefault:"Unable to reach AI Assistant right now. Please try again shortly.",rateLimited:"You are sending messages too quickly. Please wait a moment and try again.",quickPrompts:["Find Java or Backend jobs in Hanoi above 25M","Show internship or fresher positions","Open Hybrid or Remote jobs currently hiring","How many open jobs are currently on JobWeb?"],seekerQuickPrompts:["Suggest open jobs matching my default CV","Check my submitted application statuses and interviews","Find Java or Backend jobs in Hanoi above 25M","Open Hybrid or Remote jobs currently hiring"]}},vt="jobweb_lang",ta=Object.freeze(["vi","en"]),bt=Object.freeze({vi:Da,en:Pa}),Ra=Object.freeze({"công nghệ thông tin":"Information Technology","tài chính - ngân hàng":"Finance & Banking","thiết kế & sản phẩm":"Design & Product","marketing & truyền thông":"Marketing & Communications","hà nội":"Hanoi","tp. hồ chí minh":"Ho Chi Minh City","đà nẵng":"Da Nang","làm việc từ xa":"Remote","toàn thời gian":"Full-time","bán thời gian":"Part-time",hybrid:"Hybrid","thực tập":"Internship","thực tập sinh":"Intern","nhân viên (junior)":"Junior","chuyên viên (middle)":"Middle","trưởng nhóm (senior)":"Senior","không yêu cầu":"No experience required","chưa yêu cầu":"No experience required","dưới 1 năm":"Under 1 year","1-2 năm":"1-2 years","2 năm":"2 years","2-3 năm":"2-3 years","3-5 năm":"3-5 years","trên 5 năm":"Over 5 years","dưới 10 triệu":"Under 10M VND","10 - 20 triệu":"10M - 20M VND","20 - 30 triệu":"20M - 30M VND","30 - 50 triệu":"30M - 50M VND","trên 50 triệu":"Over 50M VND"});function Va(){if(typeof document>"u"||!document.cookie)return"vi";const e=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(`${vt}=`));if(!e)return"vi";const a=decodeURIComponent(e.slice(vt.length+1)).toLowerCase();return ta.includes(a)?a:"vi"}function Ia(e){typeof document>"u"||(document.cookie=`${vt}=${encodeURIComponent(e)}; path=/; max-age=31536000; SameSite=Lax`)}let $e=Va();const ft=new Set;function aa(){typeof document<"u"&&document.documentElement&&(document.documentElement.lang=$e)}aa();function yt(e,a){if(!e||!a)return;const n=String(a).split(".");let o=e;for(const i of n)if(o&&typeof o=="object"&&i in o)o=o[i];else return;return typeof o=="string"?o:void 0}function Ee(){return $e}function Ha(e){const a=String(e).toLowerCase();return!ta.includes(a)||a===$e||($e=a,Ia($e),aa(),ft.forEach(n=>{try{n($e)}catch{}})),$e}function na(){return Ha($e==="vi"?"en":"vi")}function sa(e){return ft.add(e),()=>ft.delete(e)}function s(e,a=null){const n=yt(bt[$e],e)??yt(bt.vi,e)??e;return!a||typeof a!="object"?n:n.replace(/\{([a-zA-Z0-9_]+)\}/g,(o,i)=>a[i]!==void 0&&a[i]!==null?String(a[i]):"")}function Ce(e){if(!e)return"";if($e==="vi")return String(e);const a=String(e).trim().toLowerCase();return Ra[a]||String(e)}function Ve(e){return s(`roles.${e||"GUEST"}`)}function ia(e){return s(`appStatus.${e}`)}function Me(e){var a;return e?yt((a=bt[$e])==null?void 0:a.gender,e)||String(e):""}const qa={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function t(e){return e==null?"":String(e).replace(/[&<>"']/g,a=>qa[a])}function we(e){if(!e||typeof e!="string")return"";const a=e.trim();if(!a)return"";if(a.startsWith("/uploads/")&&!a.includes(".."))return a;try{const n=new URL(a,window.location.origin);if(n.protocol==="http:"||n.protocol==="https:")return n.href}catch{return""}return""}function G(e,a=document){return a.querySelector(e)}function Ye(e,a=document){return Array.from(a.querySelectorAll(e))}function ee(e,a,n,o){const i=r=>{const u=r.target;if(!(u instanceof Element))return;const l=u.closest(n);l&&(e instanceof Node&&!e.contains(l)||o(r,l))};return e.addEventListener(a,i),()=>e.removeEventListener(a,i)}function _(e={}){const a=typeof e=="number"?{variant:"lines",count:e}:e||{},{variant:n="cards",count:o=3}=a,i=Array.from({length:Math.max(1,Number(o)||3)});return n==="table"?`
      <div class="table-card" aria-busy="true" aria-label="Đang tải dữ liệu">
        <div class="card-body flex-col gap-3">
          ${i.map(()=>`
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
        ${i.map((r,u)=>`<div class="skeleton ${u===0?"skeleton-title":"skeleton-line"}"></div>`).join("")}
      </div>
    `:`
    <div class="grid-3" aria-busy="true" aria-label="Đang tải dữ liệu">
      ${i.map(()=>`
        <div class="skeleton-card">
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line-sm"></div>
        </div>
      `).join("")}
    </div>
  `}function Te({iconName:e="inbox",title:a=s("common.noData"),description:n="",ctaLabel:o="",ctaAction:i=""}={}){return`
    <div class="state-box" role="status">
      <div class="state-icon">${g(e,"icon-lg")}</div>
      <div class="state-title">${t(a)}</div>
      ${n?`<p class="state-description">${t(n)}</p>`:""}
      ${o?`<div class="state-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="${t(i)}">
                ${t(o)}
              </button>
            </div>`:""}
    </div>
  `}function le({title:e=s("common.loadErrorTitle"),message:a=s("common.loadErrorMsg"),retryAction:n="retry",retryAttr:o="",retryLabel:i=s("common.retry")}={}){const r=typeof o=="string"?o.trim():"",u=/^data-[a-z0-9-]+="[a-z0-9_-]+"$/i.test(r)?r:`data-action="${t(n)}"`;return`
    <div class="state-box state-box-error" role="alert">
      <div class="state-icon">${g("alertCircle","icon-lg")}</div>
      <div class="state-title">${t(e)}</div>
      <p class="state-description">${t(a)}</p>
      <div class="state-actions">
        <button type="button" class="btn btn-secondary btn-sm" ${u}>
          ${g("refreshCw","icon-sm")}
          <span>${t(i)}</span>
        </button>
      </div>
    </div>
  `}function te(e,a,n=s("common.processing")){e&&(a?(e.dataset.originalHtml||(e.dataset.originalHtml=e.innerHTML),e.disabled=!0,e.setAttribute("aria-busy","true"),e.innerHTML=`<span class="btn-spinner" aria-hidden="true"></span><span>${t(n)}</span>`):(e.disabled=!1,e.removeAttribute("aria-busy"),e.dataset.originalHtml&&(e.innerHTML=e.dataset.originalHtml,delete e.dataset.originalHtml)))}function me(e){Ye(".is-invalid",e).forEach(a=>a.classList.remove("is-invalid")),Ye(".form-error",e).forEach(a=>{a.textContent=""})}function se(e,a){me(e),Object.entries(a||{}).forEach(([n,o])=>{const i=e.querySelector(`[name="${CSS.escape(n)}"]`);i&&i.classList.add("is-invalid");const r=e.querySelector(`[data-error-for="${CSS.escape(n)}"]`);r&&(r.textContent=o,r.classList.remove("hidden"))})}const oa="/api/v1";class be extends Error{constructor(a,n,o=null,i=null){super(n||s("common.unknownError")),this.name="ApiError",this.status=a,this.errors=o,this.payload=i}}let ra=()=>null,la=()=>{},ca=()=>{},Ge=null;function Oa({getToken:e,setToken:a,onUnauthorized:n}){ra=e,la=a,ca=n}async function da(){return Ge||(Ge=(async()=>{try{const e=await fetch(`${oa}/auth/refresh`,{method:"POST",credentials:"include",headers:{Accept:"application/json"}});if(!e.ok)return null;const a=await pa(e),n=(a==null?void 0:a.data)||null,o=(n==null?void 0:n.accessToken)||null;return o&&la(o,(n==null?void 0:n.user)||null),o}catch{return null}finally{Ge=null}})(),Ge)}async function pa(e){if(!(e.headers.get("content-type")||"").includes("application/json"))return null;try{return await e.json()}catch{return null}}function Ba(e,a){const n=e.startsWith("http")?e:`${oa}${e.startsWith("/")?e:`/${e}`}`;if(!a||typeof a!="object")return n;const o=new URLSearchParams;Object.entries(a).forEach(([r,u])=>{u!=null&&u!==""&&o.append(r,String(u))});const i=o.toString();return i?`${n}${n.includes("?")?"&":"?"}${i}`:n}async function Fe(e,a={}){const{method:n="GET",body:o,params:i,headers:r={},skipAuth:u=!1,_retried:l=!1}=a,k=Ba(e,i),w={Accept:"application/json","Accept-Language":Ee(),...r};if(!u){const v=ra();v&&(w.Authorization=`Bearer ${v}`)}let $;o!=null&&(o instanceof FormData?$=o:(w["Content-Type"]="application/json",$=JSON.stringify(o)));let b;try{b=await fetch(k,{method:n,headers:w,body:$,credentials:"include"})}catch{throw new be(0,s("common.networkError"))}if(b.status===401&&!l&&!u&&!e.includes("/auth/login")&&!e.includes("/auth/refresh")){if(await da())return Fe(e,{...a,_retried:!0});ca()}const x=await pa(b);if(!b.ok){const v=(x==null?void 0:x.message)||(b.status===401?s("common.sessionExpired"):b.status===403?s("common.forbidden"):b.status===404?s("common.notFound"):b.status===423?s("common.accountLocked"):s("common.serverError"));throw new be(b.status,v,(x==null?void 0:x.errors)||null,x)}return{data:x&&"data"in x?x.data:x,meta:(x==null?void 0:x.meta)||null,message:(x==null?void 0:x.message)||""}}const U={get:(e,a,n={})=>Fe(e,{...n,method:"GET",params:a}),post:(e,a,n={})=>Fe(e,{...n,method:"POST",body:a}),put:(e,a,n={})=>Fe(e,{...n,method:"PUT",body:a}),patch:(e,a,n={})=>Fe(e,{...n,method:"PATCH",body:a}),delete:(e,a={})=>Fe(e,{...a,method:"DELETE"})},V=Object.freeze({GUEST:"GUEST",SEEKER:"SEEKER",EMPLOYER:"EMPLOYER",ADMIN:"ADMIN"}),re={user:null,accessToken:null,initialized:!1},$t=new Set;function ct(){const e=ne();$t.forEach(a=>{try{a(e)}catch{}})}function ne(){var e;return{user:re.user,accessToken:re.accessToken,role:((e=re.user)==null?void 0:e.role)||V.GUEST,isAuthenticated:!!(re.user&&re.accessToken),initialized:re.initialized}}function Ua(){var e;return((e=re.user)==null?void 0:e.role)||V.GUEST}function wt(e,a=re.user){re.accessToken=e||null,re.user=a||null,re.initialized=!0,ct()}function ua(e){re.user&&(re.user={...re.user,...e},ct())}function Et(){re.accessToken=null,re.user=null,re.initialized=!0,ct()}function ja(e){return $t.add(e),()=>$t.delete(e)}async function Fa(){return re.initialized||(await da(),re.initialized=!0,ct()),ne()}function ma(e){switch(e){case V.ADMIN:return"/admin/stats";case V.EMPLOYER:return"/employer/jobs";case V.SEEKER:return"/";default:return"/"}}Oa({getToken:()=>re.accessToken,setToken:(e,a)=>wt(e,a||re.user),onUnauthorized:()=>Et()});function Ja(e){const a=[],n=e.replace(/\/+$/,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/:([a-zA-Z0-9_]+)/g,(i,r)=>(a.push(r),"([^/]+)"));return{regex:new RegExp(`^${n||"/"}$`),paramNames:a}}function Ka(e){const a=(e||"#/").replace(/^#/,""),[n="/",o=""]=a.split("?"),i=n.startsWith("/")?n:`/${n}`;return{path:i.length>1?i.replace(/\/+$/,""):i,query:new URLSearchParams(o)}}function Ga({routes:e=[],onNotFound:a,onForbidden:n}={}){const o=e.map(b=>({...b,...Ja(b.path)}));let i=null,r="/";function u(b){for(const x of o){const v=x.regex.exec(b);if(v){const m={};return x.paramNames.forEach((d,y)=>{m[d]=decodeURIComponent(v[y+1])}),{route:x,params:m}}}return null}function l(b,{replace:x=!1}={}){const v=String(b||"/").replace(/^#/,""),m=`#${v.startsWith("/")?v:`/${v}`}`;if(window.location.hash===m){k();return}x?window.location.replace(m):window.location.hash=m}function k(){if(typeof i=="function"){try{i()}catch{}i=null}const{path:b,query:x}=Ka(window.location.hash);r=b;const v=u(b);if(!v){a?i=a({path:b,query:x,navigate:l})||null:l("/",{replace:!0});return}const{route:m,params:d}=v,y=Ua();if(!(m.roles||[V.GUEST,V.SEEKER,V.EMPLOYER,V.ADMIN]).includes(y)){n&&n({route:m,role:y,path:b,navigate:l});const h=ma(y);h!==b&&l(h,{replace:!0});return}const p=m.render({path:b,params:d,query:x,role:y,route:m,navigate:l});typeof p=="function"&&(i=p)}function w(){window.addEventListener("hashchange",k),window.location.hash||window.location.replace("#/"),k()}function $(){window.removeEventListener("hashchange",k)}return{start:w,stop:$,navigate:l,resolve:k,getCurrentPath:()=>r}}const Pt={success:{iconName:"checkCircle",defaultTitle:"Thành công"},error:{iconName:"alertCircle",defaultTitle:"Có lỗi xảy ra"},warning:{iconName:"alertTriangle",defaultTitle:"Lưu ý"},info:{iconName:"info",defaultTitle:"Thông báo"}};function Wa(){let e=document.getElementById("toast-root");return e||(e=document.createElement("div"),e.id="toast-root",e.className="toast-container",e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),document.body.appendChild(e)),e}function tt({type:e="info",title:a,message:n,duration:o=4e3}={}){const i=Wa(),r=Pt[e]||Pt.info,u=document.createElement("div");u.className=`toast toast-${e}`,u.setAttribute("role",e==="error"?"alert":"status"),u.innerHTML=`
    <span class="toast-icon">${g(r.iconName)}</span>
    <div class="toast-body">
      <div class="toast-title">${t(a||r.defaultTitle)}</div>
      ${n?`<div class="toast-message">${t(n)}</div>`:""}
    </div>
    <button type="button" class="toast-close" aria-label="Đóng thông báo">
      ${g("x","icon-sm")}
    </button>
  `;let l=null;const k=()=>{l&&clearTimeout(l),u.remove()},w=u.querySelector(".toast-close");return w&&w.addEventListener("click",k),i.appendChild(u),o>0&&(l=setTimeout(k,o)),k}const H={success:(e,a)=>tt({type:"success",title:a,message:e}),error:(e,a)=>tt({type:"error",title:a,message:e}),warning:(e,a)=>tt({type:"warning",title:a,message:e}),info:(e,a)=>tt({type:"info",title:a,message:e})};function za(e){return e?e.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"U"}function ha(e,a="U"){const n=we(e==null?void 0:e.avatarUrl);return n?`<span class="user-avatar has-img"><img src="${t(n)}" alt="${t(a)}" /></span>`:`<span class="user-avatar">${t(za(a))}</span>`}function _a(e){return e===V.EMPLOYER?[{type:"group",id:"emp-recruit",iconName:"briefcase",label:s("accountMenu.empRecruitGroup"),expanded:!0,children:[{path:"/employer/jobs",label:s("nav.employerJobs")},{path:"/employer/candidates",label:s("nav.employerCandidates")},{path:"/employer/talents",label:s("nav.employerTalents")}]},{type:"group",id:"emp-company",iconName:"building",label:s("accountMenu.empCompanyGroup"),expanded:!0,children:[{path:"/employer/company",label:s("nav.employerCompany")},{path:"/trash",label:s("nav.trash30")}]}]:e===V.ADMIN?[{type:"group",id:"admin-analytics",iconName:"barChart",label:s("nav.adminSectionAnalytics"),expanded:!0,children:[{path:"/admin/stats",label:s("nav.adminStats")},{path:"/admin/logs",label:s("nav.adminLogs")}]},{type:"group",id:"admin-gov",iconName:"shield",label:s("nav.adminSectionGovernance"),expanded:!0,children:[{path:"/admin/moderation",label:s("nav.adminModeration")},{path:"/admin/users",label:s("nav.adminUsers")},{path:"/admin/employers",label:s("nav.adminEmployers")},{path:"/admin/categories",label:s("nav.adminCategories")},{path:"/trash",label:s("nav.trash30")}]}]:[{type:"group",id:"seeker-profile",iconName:"fileText",label:s("accountMenu.seekerProfileGroup"),expanded:!0,children:[{path:"/seeker/profile",label:s("accountMenu.myProfile")},{path:"/seeker/cvs",label:s("accountMenu.manageCvs")}]},{type:"link",path:"/seeker/cvs?action=create",iconName:"edit",label:s("accountMenu.createCv")},{type:"group",id:"seeker-jobs",iconName:"briefcase",label:s("accountMenu.seekerJobsGroup"),expanded:!0,children:[{path:"/",label:s("accountMenu.jobsForYou"),badge:s("accountMenu.newBadge")},{path:"/seeker/applications",label:s("accountMenu.appliedJobs")},{path:"/seeker/saved",label:s("accountMenu.savedJobs")},{path:"/trash",label:s("accountMenu.personalTrash")}]}]}function ga(e,a,{prefix:n="dt"}={}){const i=_a(e).map(u=>{if(u.type==="link"){const $=a===u.path.split("?")[0]&&u.path.indexOf("?")===-1;return`
          <a
            href="#${t(u.path)}"
            class="acc-item acc-item-top ${$?"is-active":""}"
            data-acc-nav="${t(u.path)}"
          >
            <span class="acc-item-ic">${g(u.iconName,"icon-sm")}</span>
            <span class="acc-item-tx">${t(u.label)}</span>
          </a>
        `}const l=`${n}-acc-grp-${u.id}`,k=u.children.some($=>$.path===a),w=u.expanded||k;return`
        <div class="acc-group ${w?"is-open":""}" data-acc-group="${t(l)}">
          <button
            type="button"
            class="acc-group-btn"
            data-acc-group-toggle="${t(l)}"
            aria-expanded="${w?"true":"false"}"
            aria-controls="${t(l)}"
          >
            <span class="acc-item-ic">${g(u.iconName,"icon-sm")}</span>
            <span class="acc-item-tx">${t(u.label)}</span>
            <span class="acc-group-caret">${g("chevronDown","icon-sm")}</span>
          </button>
          <ul class="acc-sublist" id="${t(l)}" ${w?"":"hidden"}>
            ${u.children.map($=>`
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
      `}).join(""),r=`
    <div class="acc-divider"></div>
    <button type="button" class="acc-item acc-item-top" data-acc-action="notifications">
      <span class="acc-item-ic">${g("bell","icon-sm")}</span>
      <span class="acc-item-tx">${t(s("accountMenu.notificationsSupport"))}</span>
      <span class="acc-unread-pill" data-notif-badge hidden></span>
    </button>
    <button type="button" class="acc-item acc-item-top" data-acc-action="change-password">
      <span class="acc-item-ic">${g("key","icon-sm")}</span>
      <span class="acc-item-tx">${t(s("accountMenu.accountSecurity"))}</span>
    </button>
    <button type="button" class="acc-item acc-item-top" data-acc-action="switch-account">
      <span class="acc-item-ic">${g("userPlus","icon-sm")}</span>
      <span class="acc-item-tx">${t(s("accountMenu.switchAccount"))}</span>
    </button>
    <button type="button" class="acc-item acc-item-top acc-item-danger" data-acc-action="logout">
      <span class="acc-item-ic">${g("logOut","icon-sm")}</span>
      <span class="acc-item-tx">${t(s("nav.logout"))}</span>
    </button>
  `;return`${i}${r}`}function va({user:e,role:a,activePath:n="/"}={}){const o=(e==null?void 0:e.fullName)||(e==null?void 0:e.username)||Ve(a);return`
    <div class="acc-menu-wrap" data-acc-wrap>
      <button
        type="button"
        class="acc-trigger"
        data-acc-toggle
        aria-haspopup="true"
        aria-expanded="false"
        aria-label="${t(s("accountMenu.menuAria"))}"
      >
        ${ha(e,o)}
        <span class="acc-trigger-name">${t(o)}</span>
        <span class="acc-trigger-caret">${g("chevronDown","icon-sm")}</span>
      </button>

      <div class="acc-popover" data-acc-popover role="menu" hidden>
        <div class="acc-popover-arrow" aria-hidden="true"></div>
        <div class="acc-popover-scroll">
          ${ga(a,n,{prefix:"dt"})}
        </div>
      </div>
    </div>
  `}function Xa({user:e,role:a,activePath:n="/"}={}){const o=(e==null?void 0:e.fullName)||(e==null?void 0:e.username)||Ve(a);return`
    <div class="acc-mobile-card">
      <div class="acc-mobile-user">
        ${ha(e,o)}
        <div class="min-w-0">
          <div class="font-semibold truncate" style="color: var(--tx);">${t(o)}</div>
          <div class="text-xs text-muted truncate">${t(Ve(a))}${e!=null&&e.email?` · ${t(e.email)}`:""}</div>
        </div>
      </div>
      <div class="acc-mobile-tree">
        ${ga(a,n,{prefix:"mb"})}
      </div>
    </div>
  `}function ba(e,{onNavigate:a,onOpenNotifications:n,onOpenChangePassword:o,onSwitchAccount:i,onLogout:r,onBeforeAction:u}={}){if(!e)return()=>{};const l=()=>{e.querySelectorAll("[data-acc-popover]").forEach(b=>{b.hidden=!0}),e.querySelectorAll("[data-acc-toggle]").forEach(b=>{b.setAttribute("aria-expanded","false"),b.classList.remove("is-open")})},k=b=>{const x=b.target instanceof Element?b.target:null;if(!x)return;const v=x.closest("[data-acc-toggle]");if(v&&e.contains(v)){b.stopPropagation();const c=v.closest("[data-acc-wrap]"),p=c==null?void 0:c.querySelector("[data-acc-popover]");if(!p)return;const h=p.hidden;l(),p.hidden=!h,v.setAttribute("aria-expanded",String(h)),v.classList.toggle("is-open",h);return}const m=x.closest("[data-acc-group-toggle]");if(m&&e.contains(m)){b.stopPropagation();const c=m.getAttribute("data-acc-group-toggle"),p=c?e.querySelector(`#${CSS.escape(c)}`):null,h=m.closest(".acc-group");if(p){const T=p.hidden;p.hidden=!T,m.setAttribute("aria-expanded",String(T)),h==null||h.classList.toggle("is-open",T)}return}const d=x.closest("[data-acc-nav]");if(d&&e.contains(d)){b.preventDefault();const c=d.getAttribute("data-acc-nav");l(),typeof u=="function"&&u(),c&&typeof a=="function"&&a(c);return}const y=x.closest("[data-acc-action]");if(y&&e.contains(y)){const c=y.getAttribute("data-acc-action");l(),typeof u=="function"&&u(),c==="notifications"&&n&&n(),c==="change-password"&&o&&o(),c==="switch-account"&&i&&i(),c==="logout"&&r&&r()}},w=b=>{const x=b.target instanceof Element?b.target:null;(!x||!x.closest("[data-acc-wrap]"))&&l()},$=b=>{b.key==="Escape"&&l()};return e.addEventListener("click",k),document.addEventListener("click",w),document.addEventListener("keydown",$),()=>{e.removeEventListener("click",k),document.removeEventListener("click",w),document.removeEventListener("keydown",$)}}let _e=0,it=null;function Ya(e){if(!e)return"";const a=new Date(e);return Number.isNaN(a.getTime())?String(e):new Intl.DateTimeFormat(Ee()==="en"?"en-US":"vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function Qa(e){return e?e.includes("INTERVIEW")?"calendar":e.includes("REJECTED")?"alertCircle":e.includes("ACCEPTED")||e.includes("VERIFIED")?"checkCircle":e.includes("APPLICATION")?"send":e.includes("JOB")?"briefcase":"bell":"bell"}function xt(e){_e=Math.max(0,Number(e)||0),document.querySelectorAll("[data-notif-badge]").forEach(n=>{_e>0?(n.textContent=_e>99?"99+":String(_e),n.hidden=!1):(n.textContent="",n.hidden=!0)})}async function fa(){var a;const{isAuthenticated:e}=ne();if(!e)return xt(0),0;try{const n=await U.get("/notifications"),o=((a=n==null?void 0:n.data)==null?void 0:a.unreadCount)??0;return xt(o),o}catch{return _e}}function Re(){typeof it=="function"&&(it(),it=null)}function rt({onNavigate:e}={}){Re();const a=document.createElement("div");a.className="notif-drawer-backdrop",a.setAttribute("data-notif-overlay","true"),a.innerHTML=`
    <aside class="notif-drawer" role="dialog" aria-modal="true" aria-label="${t(s("notifications.drawerAria"))}">
      <div class="notif-drawer-header">
        <div class="flex items-center gap-2">
          ${g("bell","icon-sm")}
          <h3>${t(s("notifications.title"))}</h3>
          <span class="badge badge-blue" data-notif-drawer-count hidden>0</span>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-notif-action="read-all"
            hidden
          >
            ${t(s("notifications.markAllRead"))}
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-icon"
            data-notif-action="close"
            aria-label="${t(s("notifications.closeAria"))}"
          >
            ${g("x")}
          </button>
        </div>
      </div>
      <div class="notif-drawer-body" data-notif-body>
        ${_(4)}
      </div>
    </aside>
  `,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("is-open"));const n=a.querySelector("[data-notif-body]"),o=a.querySelector("[data-notif-drawer-count]"),i=a.querySelector('[data-notif-action="read-all"]');let r=[],u=0;const l=()=>{if(xt(u),o instanceof HTMLElement&&(o.textContent=`${u} chưa đọc`,o.hidden=u===0),i instanceof HTMLElement&&(i.hidden=u===0),!!n){if(r.length===0){n.innerHTML=Te({iconName:"bell",title:"Chưa có thông báo nào",description:"Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây."});return}n.innerHTML=`
      <div class="notif-list">
        ${r.map(x=>`
          <button
            type="button"
            class="notif-item ${x.read?"":"is-unread"}"
            data-notif-item-id="${t(x.id)}"
            data-notif-url="${t(x.referenceUrl||"")}"
          >
            <span class="notif-item-icon">${g(Qa(x.type),"icon-sm")}</span>
            <span class="notif-item-body">
              <span class="notif-item-title">${t(x.title)}</span>
              <span class="notif-item-content">${t(x.content)}</span>
              <span class="notif-item-time">${t(Ya(x.createdAt))}</span>
            </span>
            ${x.read?"":'<span class="notif-unread-dot" aria-label="Chưa đọc"></span>'}
          </button>
        `).join("")}
      </div>
    `}},k=async()=>{var x,v;n&&(n.innerHTML=_(4));try{const m=await U.get("/notifications");r=((x=m==null?void 0:m.data)==null?void 0:x.items)||[],u=((v=m==null?void 0:m.data)==null?void 0:v.unreadCount)??0,l()}catch(m){n&&(n.innerHTML=le({title:"Không thể tải danh sách thông báo",message:(m==null?void 0:m.message)||"Vui lòng thử lại sau.",retryAttr:'data-notif-action="retry"'}))}},w=x=>{x.target===a&&Re()},$=x=>{x.key==="Escape"&&Re()},b=ee(a,"click","[data-notif-action], [data-notif-item-id]",async(x,v)=>{const m=v.getAttribute("data-notif-action");if(m==="close"){Re();return}if(m==="retry"){k();return}if(m==="read-all"){const y=v instanceof HTMLButtonElement?v:null;te(y,!0,"Đang xử lý...");try{await U.patch("/notifications/read-all"),r=r.map(c=>({...c,read:!0})),u=0,l(),H.success("Đã đánh dấu tất cả thông báo là đã đọc.")}catch(c){H.error((c==null?void 0:c.message)||"Không thể cập nhật trạng thái thông báo.")}finally{te(y,!1)}return}const d=v.getAttribute("data-notif-item-id");if(d){const y=r.find(p=>String(p.id)===String(d));y&&!y.read&&(y.read=!0,u=Math.max(0,u-1),l(),U.patch(`/notifications/${d}/read`).catch(()=>{}));const c=v.getAttribute("data-notif-url");if(Re(),c&&typeof e=="function"){const p=c.replace(/^#/,"").split("?")[0];e(p||"/")}}});a.addEventListener("click",w),document.addEventListener("keydown",$),it=()=>{b(),a.removeEventListener("click",w),document.removeEventListener("keydown",$),a.remove()},k()}const Je=[];function Za(){let e=document.getElementById("modal-root");return e||(e=document.createElement("div"),e.id="modal-root",document.body.appendChild(e)),e}function Rt(){document.body.style.overflow=Je.length>0?"hidden":""}function en(e){if(e.key!=="Escape")return;const a=Je[Je.length-1];a&&a.closeOnEsc&&(e.preventDefault(),a.close())}document.addEventListener("keydown",en);class ue{constructor({title:a="",content:n="",footer:o="",size:i="md",closeOnBackdrop:r=!0,closeOnEsc:u=!0,onClose:l=null}={}){this.title=a,this.content=n,this.footer=o,this.size=i,this.closeOnBackdrop=r,this.closeOnEsc=u,this.onClose=l,this.backdropEl=null,this.dialogEl=null,this.isClosed=!1}open(){var u;const a=Za(),n=document.createElement("div");n.className="modal-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true");const o=this.size&&this.size!=="md"?`modal-${this.size}`:"";n.innerHTML=`
      <div class="modal-dialog ${o}">
        <div class="modal-header">
          <h3 class="modal-title">${t(this.title)}</h3>
          <button type="button" class="btn btn-ghost btn-icon" data-modal-close aria-label="${t(s("common.closeDialog"))}">
            ${g("x")}
          </button>
        </div>
        <div class="modal-body">${this.content}</div>
        ${this.footer?`<div class="modal-footer">${this.footer}</div>`:""}
      </div>
    `,this.backdropEl=n,this.dialogEl=n.querySelector(".modal-dialog");let i=!1;n.addEventListener("mousedown",l=>{i=l.target===n}),n.addEventListener("click",l=>{if(this.closeOnBackdrop&&i&&l.target===n){this.close();return}(l.target instanceof Element?l.target.closest("[data-modal-close]"):null)&&this.close()}),a.appendChild(n),Je.push(this),Rt();const r=(u=this.dialogEl)==null?void 0:u.querySelector('input:not([type="hidden"]), select, textarea, button:not([data-modal-close])');return r instanceof HTMLElement&&r.focus(),this}close(){if(this.isClosed)return;this.isClosed=!0;const a=Je.indexOf(this);a!==-1&&Je.splice(a,1),this.backdropEl&&(this.backdropEl.remove(),this.backdropEl=null),Rt(),typeof this.onClose=="function"&&this.onClose()}}function fe({title:e=s("common.confirmTitle"),message:a=s("common.confirmMessage"),confirmLabel:n=s("common.confirm"),cancelLabel:o=s("common.cancel"),variant:i="primary"}={}){return new Promise(r=>{var $,b,x,v;let u=!1;const l=m=>{u||(u=!0,r(m))},k=i==="danger"?"btn-danger":"btn-primary",w=new ue({title:e,size:"sm",content:`<p class="text-secondary">${t(a)}</p>`,footer:`
        <button type="button" class="btn btn-secondary" data-confirm-cancel>${t(o)}</button>
        <button type="button" class="btn ${k}" data-confirm-ok>${t(n)}</button>
      `,onClose:()=>l(!1)}).open();(b=($=w.dialogEl)==null?void 0:$.querySelector("[data-confirm-cancel]"))==null||b.addEventListener("click",()=>{l(!1),w.close()}),(v=(x=w.dialogEl)==null?void 0:x.querySelector("[data-confirm-ok]"))==null||v.addEventListener("click",()=>{l(!0),w.close()})})}function lt({title:e=s("common.reasonTitle"),description:a=s("common.reasonDescription"),label:n=s("common.reasonLabel"),placeholder:o=s("common.reasonPlaceholder"),confirmLabel:i=s("common.confirm"),minLength:r=5,variant:u="danger"}={}){return new Promise(l=>{var c,p,h,T;let k=!1;const w=S=>{k||(k=!0,l(S))},$=u==="danger"?"btn-danger":"btn-primary",b=new ue({title:e,size:"sm",content:`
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
        <button type="button" class="btn btn-secondary" data-reason-cancel>${t(s("common.cancel"))}</button>
        <button type="button" class="btn ${$}" data-reason-submit>${t(i)}</button>
      `,onClose:()=>w(null)}).open(),x=(c=b.dialogEl)==null?void 0:c.querySelector("[data-reason-form]"),v=(p=b.dialogEl)==null?void 0:p.querySelector("[data-reason-submit]"),m=(h=b.dialogEl)==null?void 0:h.querySelector("[data-reason-cancel]"),d=(T=b.dialogEl)==null?void 0:T.querySelector("#reason-modal-input"),y=()=>{if(!(x instanceof HTMLFormElement)||!(d instanceof HTMLTextAreaElement))return;const S=d.value.trim();if(me(x),!S){se(x,{reason:s("common.reasonRequired")}),d.focus();return}if(S.length<r){se(x,{reason:s("common.reasonMinLength",{min:r})}),d.focus();return}w(S),b.close()};v==null||v.addEventListener("click",y),m==null||m.addEventListener("click",()=>{w(null),b.close()}),x==null||x.addEventListener("submit",S=>{S.preventDefault(),y()})})}function Ie(e,a,n="error"){const o=e.querySelector("[data-form-alert]");if(!o)return;if(!a){o.innerHTML="";return}const i=n==="error"?"alertCircle":"info";o.innerHTML=`
    <div class="form-alert form-alert-${t(n)}" role="alert">
      ${g(i,"icon-sm")}
      <span>${t(a)}</span>
    </div>
  `}function xe({onSuccess:e,onSwitchToRegister:a}={}){var u,l,k;const n=new ue({title:s("auth.loginTitle"),size:"sm",closeOnBackdrop:!1,content:`
      <form data-login-form novalidate>
        <div data-form-alert></div>

        <div class="form-group">
          <label class="form-label" for="login-identifier">
            ${t(s("auth.loginIdentifierLabel"))}<span class="form-required">*</span>
          </label>
          <input
            id="login-identifier"
            name="identifier"
            type="text"
            class="form-control"
            placeholder="${t(s("auth.loginIdentifierPlaceholder"))}"
            autocomplete="username"
            required
          />
          <span class="form-error" data-error-for="identifier"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="login-password">
            ${t(s("auth.passwordLabel"))}<span class="form-required">*</span>
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            class="form-control"
            placeholder="${t(s("auth.passwordLabel"))}"
            autocomplete="current-password"
            required
          />
          <span class="form-error" data-error-for="password"></span>
        </div>

        <div class="form-checkbox-row">
          <label class="form-checkbox">
            <input type="checkbox" name="rememberMe" checked />
            <span>${t(s("auth.rememberMe"))}</span>
          </label>
        </div>

        <button type="submit" class="btn btn-primary w-full" data-login-submit>
          ${g("logIn","icon-sm")}
          <span>${t(s("auth.loginSubmit"))}</span>
        </button>

        <div class="auth-switch-hint">
          ${t(s("auth.noAccount"))}
          <button type="button" class="auth-switch-link" data-switch-register>${t(s("auth.registerNow"))}</button>
        </div>
      </form>
    `}).open(),o=(u=n.dialogEl)==null?void 0:u.querySelector("[data-login-form]"),i=(l=n.dialogEl)==null?void 0:l.querySelector("[data-login-submit]"),r=(k=n.dialogEl)==null?void 0:k.querySelector("[data-switch-register]");return r==null||r.addEventListener("click",()=>{n.close(),a?a():He({onSuccess:e})}),o==null||o.addEventListener("submit",async w=>{if(w.preventDefault(),!(o instanceof HTMLFormElement))return;me(o),Ie(o,"");const $=new FormData(o),b=String($.get("identifier")||"").trim(),x=String($.get("password")||""),v=$.get("rememberMe")==="on",m={};if(b||(m.identifier="Vui lòng nhập Email, SĐT hoặc Tên đăng nhập."),x||(m.password="Vui lòng nhập mật khẩu."),Object.keys(m).length>0){se(o,m);return}te(i,!0,"Đang đăng nhập...");try{const{data:d,message:y}=await U.post("/auth/login",{identifier:b,password:x,rememberMe:v},{skipAuth:!0});wt(d.accessToken,d.user),H.success(y||"Đăng nhập thành công."),n.close(),e&&e(d.user)}catch(d){d instanceof be&&d.errors&&se(o,d.errors),Ie(o,(d==null?void 0:d.message)||"Đăng nhập thất bại. Vui lòng thử lại.")}finally{te(i,!1)}}),n}function He({defaultRole:e=V.SEEKER,onSuccess:a,onSwitchToLogin:n}={}){var b,x,v,m,d,y,c;let o=e===V.EMPLOYER?V.EMPLOYER:V.SEEKER;const i=new ue({title:"Đăng ký tài khoản JobWeb",size:"md",closeOnBackdrop:!1,content:`
      <form data-register-form novalidate>
        <div data-form-alert></div>

        <div class="form-group mb-2">
          <span class="form-label">Bạn là<span class="form-required">*</span></span>
        </div>
        <div class="role-switch-grid" data-role-switch>
          <label class="role-switch-card ${o===V.SEEKER?"is-selected":""}" data-role-card="SEEKER">
            <input type="radio" name="role" value="SEEKER" ${o===V.SEEKER?"checked":""} />
            ${g("user","icon-sm")}
            <div>
              <div class="role-switch-title">Ứng viên</div>
              <div class="role-switch-sub">Tìm việc, tạo CV &amp; ứng tuyển</div>
            </div>
          </label>
          <label class="role-switch-card ${o===V.EMPLOYER?"is-selected":""}" data-role-card="EMPLOYER">
            <input type="radio" name="role" value="EMPLOYER" ${o===V.EMPLOYER?"checked":""} />
            ${g("building","icon-sm")}
            <div>
              <div class="role-switch-title">Nhà tuyển dụng</div>
              <div class="role-switch-sub">Đăng tin &amp; quản lý ứng viên</div>
            </div>
          </label>
        </div>

        <div class="form-group" data-employer-only style="${o===V.EMPLOYER?"":"display:none"}">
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
              ${o===V.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'}
            </label>
            <input
              id="reg-fullname"
              name="fullName"
              type="text"
              class="form-control"
              placeholder="${o===V.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"}"
            />
            <span class="form-error" data-error-for="fullName"></span>
          </div>

          <div class="form-group" data-employer-only style="${o===V.EMPLOYER?"":"display:none"}">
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
    `}).open(),r=(b=i.dialogEl)==null?void 0:b.querySelector("[data-register-form]"),u=(x=i.dialogEl)==null?void 0:x.querySelector("[data-register-submit]"),l=(v=i.dialogEl)==null?void 0:v.querySelector("[data-switch-login]"),k=(m=i.dialogEl)==null?void 0:m.querySelector("[data-fullname-label]"),w=(d=i.dialogEl)==null?void 0:d.querySelector("#reg-fullname"),$=p=>{var h,T;o=p,(h=i.dialogEl)==null||h.querySelectorAll("[data-role-card]").forEach(S=>{S.classList.toggle("is-selected",S.getAttribute("data-role-card")===p)}),(T=i.dialogEl)==null||T.querySelectorAll("[data-employer-only]").forEach(S=>{S instanceof HTMLElement&&(S.style.display=p===V.EMPLOYER?"":"none")}),k&&(k.innerHTML=p===V.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'),w instanceof HTMLInputElement&&(w.placeholder=p===V.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"),r instanceof HTMLFormElement&&(me(r),Ie(r,""))};return(c=(y=i.dialogEl)==null?void 0:y.querySelector("[data-role-switch]"))==null||c.addEventListener("change",p=>{const h=p.target;h instanceof HTMLInputElement&&h.name==="role"&&$(h.value===V.EMPLOYER?V.EMPLOYER:V.SEEKER)}),l==null||l.addEventListener("click",()=>{i.close(),n?n():xe({onSuccess:a})}),r==null||r.addEventListener("submit",async p=>{if(p.preventDefault(),!(r instanceof HTMLFormElement))return;me(r),Ie(r,"");const h=new FormData(r),T={role:o,username:String(h.get("username")||"").trim(),email:String(h.get("email")||"").trim(),phone:String(h.get("phone")||"").trim(),password:String(h.get("password")||""),fullName:String(h.get("fullName")||"").trim(),companyName:String(h.get("companyName")||"").trim(),taxCode:String(h.get("taxCode")||"").trim()},S=String(h.get("confirmPassword")||""),f={};if(o===V.SEEKER&&!T.fullName&&(f.fullName="Vui lòng nhập họ và tên."),o===V.EMPLOYER&&(T.companyName||(f.companyName="Vui lòng nhập tên doanh nghiệp."),T.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(T.taxCode)||(f.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):f.taxCode="Vui lòng nhập mã số thuế doanh nghiệp."),(!T.username||T.username.length<3)&&(f.username="Tên đăng nhập tối thiểu 3 ký tự."),(!T.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(T.email))&&(f.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(T.phone)||(f.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),T.password.length<6&&(f.password="Mật khẩu phải có ít nhất 6 ký tự."),S!==T.password&&(f.confirmPassword="Xác nhận mật khẩu không khớp."),Object.keys(f).length>0){se(r,f);return}te(u,!0,"Đang tạo tài khoản...");try{const{data:E}=await U.post("/auth/register",T,{skipAuth:!0});wt(E.accessToken,E.user),H.success(o===V.EMPLOYER?"Đăng ký Nhà tuyển dụng thành công. Hồ sơ doanh nghiệp đang ở trạng thái Chờ xác minh.":"Đăng ký tài khoản Ứng viên thành công."),i.close(),a&&a(E.user)}catch(E){E instanceof be&&E.errors&&se(r,E.errors),Ie(r,(E==null?void 0:E.message)||"Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.")}finally{te(u,!1)}}),i}function ie(){var o,i;const e=new ue({title:"Đổi mật khẩu",size:"sm",closeOnBackdrop:!1,content:`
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
    `}).open(),a=(o=e.dialogEl)==null?void 0:o.querySelector("[data-password-form]"),n=(i=e.dialogEl)==null?void 0:i.querySelector("[data-password-submit]");return a==null||a.addEventListener("submit",async r=>{if(r.preventDefault(),!(a instanceof HTMLFormElement))return;me(a),Ie(a,"");const u=new FormData(a),l=String(u.get("currentPassword")||""),k=String(u.get("newPassword")||""),w=String(u.get("confirmPassword")||""),$={};if(l||($.currentPassword="Vui lòng nhập mật khẩu hiện tại."),k.length<6&&($.newPassword="Mật khẩu mới phải có ít nhất 6 ký tự."),w!==k&&($.confirmPassword="Xác nhận mật khẩu mới không khớp."),Object.keys($).length>0){se(a,$);return}te(n,!0,"Đang cập nhật...");try{const{message:b}=await U.put("/auth/password",{currentPassword:l,newPassword:k,confirmPassword:w});H.success(b||"Đổi mật khẩu thành công."),e.close()}catch(b){b instanceof be&&b.errors&&se(a,b.errors),Ie(a,(b==null?void 0:b.message)||"Không thể đổi mật khẩu. Vui lòng thử lại.")}finally{te(n,!1)}}),e}async function ce(e){try{await U.post("/auth/logout",null,{skipAuth:!0})}catch{}Et(),H.success(s("auth.logoutSuccess")),e&&e("/",{replace:!0})}async function ya(e){try{await U.post("/auth/logout",null,{skipAuth:!0})}catch{}Et(),e&&e("/",{replace:!0}),xe({onSuccess:a=>Oe(a,e)})}function Oe(e,a){const n=ma(e==null?void 0:e.role);a(n,{replace:!0})}function tn(e){const a=[{path:"/",label:s("nav.jobs"),iconName:"briefcase"}];return e===V.EMPLOYER?[...a,{path:"/employer/jobs",label:s("nav.employerWorkspace"),iconName:"building"}]:e===V.ADMIN?[...a,{path:"/admin/stats",label:s("nav.adminWorkspace"),iconName:"shield"}]:a}function Vt(e=""){const a=Ee();return`
    <button
      type="button"
      class="lang-switch-btn ${e}"
      data-lang-toggle
      aria-label="${t(s("common.switchLanguage"))}"
      title="${t(s("common.switchLanguage"))}"
    >
      ${ea(a)}
      <span>${t(s("common.langCode"))}</span>
    </button>
  `}function Be(e,{activePath:a="/",content:n="",onOpenLogin:o,onOpenRegister:i,onOpenChangePassword:r,onLogout:u,onNavigate:l}={}){const{user:k,role:w,isAuthenticated:$}=ne(),b=tn(w);e.innerHTML=`
    <div class="portal-shell">
      <header class="portal-topbar">
        <div class="portal-topbar-inner">
          <div class="flex items-center">
            <a href="#/" class="brand-link" data-nav-link="/">
              <span class="brand-mark">${g("briefcase","icon-sm")}</span>
              <span>JobWeb</span>
            </a>

            <nav class="portal-nav" aria-label="${t(s("nav.mainAria"))}">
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
                  aria-label="${t(s("nav.notifications"))}"
                  title="${t(s("nav.notifications"))}"
                >
                  ${g("bell")}
                  <span class="notif-badge" data-notif-badge hidden></span>
                </button>
                ${va({user:k,role:w,activePath:a})}
              `:`
                <button type="button" class="btn btn-ghost btn-sm" data-portal-action="login">
                  ${g("logIn","icon-sm")}
                  <span>${t(s("nav.login"))}</span>
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-portal-action="register">
                  <span>${t(s("nav.register"))}</span>
                </button>
              `}
              ${Vt()}
            </div>

            <button
              type="button"
              class="btn btn-ghost btn-icon portal-mobile-toggle"
              data-portal-mobile-toggle
              aria-label="${t(s("nav.openMenu"))}"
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
          ${Vt("w-full justify-center")}
          ${$?Xa({user:k,role:w,activePath:a}):`
            <button type="button" class="btn btn-secondary w-full" data-portal-action="login">
              ${g("logIn","icon-sm")}
              <span>${t(s("nav.login"))}</span>
            </button>
            <button type="button" class="btn btn-primary w-full" data-portal-action="register">
              <span>${t(s("nav.registerAccount"))}</span>
            </button>
          `}
        </div>
      </div>

      <main class="portal-main" id="portal-main">${n}</main>

      <footer class="portal-footer">
        <div class="portal-footer-inner">
          <span><strong>JobWeb</strong> — ${t(s("nav.footerTagline"))}</span>
          <span>${t(s("nav.footerBuild"))}</span>
        </div>
      </footer>
    </div>
  `;const x=e.querySelector("[data-portal-mobile-toggle]"),v=e.querySelector("[data-portal-drawer]"),m=p=>{!v||!x||(v.classList.toggle("is-open",p),v.setAttribute("aria-hidden",String(!p)),x.setAttribute("aria-expanded",String(p)),x.innerHTML=g(p?"x":"menu"))},d=p=>{const h=p.target instanceof Element?p.target:null;if(!h)return;if(h.closest("[data-lang-toggle]")){m(!1),na();return}if(h.closest("[data-portal-mobile-toggle]")){const E=v==null?void 0:v.classList.contains("is-open");m(!E);return}const T=h.closest("[data-nav-link]");if(T){m(!1);const E=T.getAttribute("data-nav-link");E&&l&&(p.preventDefault(),l(E));return}const S=h.closest("[data-portal-action]");if(!S)return;const f=S.getAttribute("data-portal-action");if(m(!1),f==="notifications"){rt({onNavigate:l});return}f==="login"&&o&&o(),f==="register"&&i&&i(),f==="change-password"&&r&&r(),f==="logout"&&u&&u()},y=p=>{p.key==="Escape"&&(v!=null&&v.classList.contains("is-open"))&&m(!1)};e.addEventListener("click",d),document.addEventListener("keydown",y);const c=$?ba(e,{onNavigate:l,onOpenNotifications:()=>rt({onNavigate:l}),onOpenChangePassword:r,onSwitchAccount:()=>ya(l),onLogout:u,onBeforeAction:()=>m(!1)}):()=>{};return $&&fa(),{mainEl:e.querySelector("#portal-main"),cleanup:()=>{c(),Re(),e.removeEventListener("click",d),document.removeEventListener("keydown",y)}}}function an(){return[{section:s("nav.employerSectionRecruitment"),items:[{path:"/employer/jobs",label:s("nav.employerJobs"),iconName:"briefcase"},{path:"/employer/candidates",label:s("nav.employerCandidates"),iconName:"users"},{path:"/employer/talents",label:s("nav.employerTalents"),iconName:"search"}]},{section:s("nav.employerSectionCompany"),items:[{path:"/employer/company",label:s("nav.employerCompany"),iconName:"building"},{path:"/trash",label:s("nav.trash30"),iconName:"trash"}]}]}function nn(){return[{section:s("nav.adminSectionAnalytics"),items:[{path:"/admin/stats",label:s("nav.adminStats"),iconName:"barChart"},{path:"/admin/logs",label:s("nav.adminLogs"),iconName:"activity"}]},{section:s("nav.adminSectionGovernance"),items:[{path:"/admin/moderation",label:s("nav.adminModeration"),iconName:"clipboardList"},{path:"/admin/users",label:s("nav.adminUsers"),iconName:"users"},{path:"/admin/employers",label:s("nav.adminEmployers"),iconName:"building"},{path:"/admin/categories",label:s("nav.adminCategories"),iconName:"layers"},{path:"/trash",label:s("nav.trash30"),iconName:"trash"}]}]}function ke(e,{workspaceType:a,pageTitle:n="Bảng điều khiển",activePath:o="/",content:i="",onNavigate:r,onOpenChangePassword:u,onLogout:l}={}){const{user:k,role:w}=ne(),$=a||(w===V.ADMIN?V.ADMIN:V.EMPLOYER),b=$===V.ADMIN?nn():an(),x=$===V.ADMIN?s("roles.ADMIN"):s("roles.EMPLOYER");((k==null?void 0:k.fullName)||(k==null?void 0:k.username)||($===V.ADMIN?"Admin Demo":"HR Demo")).trim().split(/\s+/).slice(0,2).map(f=>f[0]).join("").toUpperCase();const m=Ee();e.innerHTML=`
    <div class="workspace-shell">
      <div class="workspace-backdrop" data-ws-backdrop></div>

      <aside class="workspace-sidebar" data-ws-sidebar aria-label="${t(s("nav.workspaceAria"))}">
        <div class="workspace-sidebar-header">
          <a href="#/" class="brand-link" data-nav-link="/">
            <span class="brand-mark">${g("briefcase","icon-sm")}</span>
            <span>JobWeb</span>
          </a>
          <button
            type="button"
            class="btn btn-ghost btn-icon workspace-sidebar-close"
            data-ws-close
            aria-label="${t(s("nav.closeSidebar"))}"
          >
            ${g("x")}
          </button>
        </div>

        <div class="workspace-sidebar-body">
          ${b.map(f=>`
            <div>
              <div class="sidebar-section-label">${t(f.section)}</div>
              <nav class="sidebar-nav">
                ${f.items.map(E=>`
                  <a
                    href="#${t(E.path)}"
                    class="sidebar-nav-link ${o===E.path?"is-active":""}"
                    data-nav-link="${t(E.path)}"
                  >
                    ${g(E.iconName,"icon-sm")}
                    <span>${t(E.label)}</span>
                  </a>
                `).join("")}
              </nav>
            </div>
          `).join("")}
        </div>

        <div class="workspace-sidebar-footer">
          <a href="#/" class="sidebar-nav-link" data-nav-link="/">
            ${g("home","icon-sm")}
            <span>${t(s("nav.backToPortal"))}</span>
          </a>
          ${u?`
            <button type="button" class="btn btn-ghost btn-sm w-full" data-ws-change-password>
              ${g("key","icon-sm")}
              <span>${t(s("nav.changePassword"))}</span>
            </button>
          `:""}
          ${l?`
            <button type="button" class="btn btn-secondary btn-sm w-full" data-ws-logout>
              ${g("logOut","icon-sm")}
              <span>${t(s("nav.logout"))}</span>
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
              aria-label="${t(s("nav.openSidebar"))}"
              aria-expanded="false"
            >
              ${g("menu")}
            </button>
            <span class="workspace-page-title">${t(n)}</span>
          </div>

          <div class="workspace-topbar-right">
            <span class="badge badge-blue">${t(x)}</span>
            <button
              type="button"
              class="btn btn-ghost btn-icon notif-bell-btn"
              data-ws-action="notifications"
              aria-label="${t(s("nav.notifications"))}"
              title="${t(s("nav.notifications"))}"
            >
              ${g("bell")}
              <span class="notif-badge" data-notif-badge hidden></span>
            </button>
            ${va({user:k,role:$,activePath:o})}
            <button
              type="button"
              class="lang-switch-btn"
              data-lang-toggle
              aria-label="${t(s("common.switchLanguage"))}"
              title="${t(s("common.switchLanguage"))}"
            >
              ${ea(m)}
              <span>${t(s("common.langCode"))}</span>
            </button>
          </div>
        </header>

        <main class="workspace-main" id="workspace-main">${i}</main>
      </div>
    </div>
  `;const d=e.querySelector("[data-ws-sidebar]"),y=e.querySelector("[data-ws-backdrop]"),c=e.querySelector("[data-ws-open]"),p=f=>{d==null||d.classList.toggle("is-open",f),y==null||y.classList.toggle("is-open",f),c==null||c.setAttribute("aria-expanded",String(f)),document.body.style.overflow=f?"hidden":""},h=f=>{const E=f.target instanceof Element?f.target:null;if(!E)return;if(E.closest("[data-lang-toggle]")){p(!1),na();return}if(E.closest("[data-ws-open]")){p(!0);return}if(E.closest("[data-ws-close]")||E.closest("[data-ws-backdrop]")){p(!1);return}const C=E.closest("[data-nav-link]");if(C){p(!1);const J=C.getAttribute("data-nav-link");J&&r&&(f.preventDefault(),r(J));return}if(E.closest('[data-ws-action="notifications"]')){p(!1),rt({onNavigate:r});return}if(E.closest("[data-ws-change-password]")&&u){p(!1),u();return}E.closest("[data-ws-logout]")&&l&&(p(!1),l())},T=f=>{f.key==="Escape"&&(d!=null&&d.classList.contains("is-open"))&&p(!1)};e.addEventListener("click",h),document.addEventListener("keydown",T);const S=ba(e,{onNavigate:r,onOpenNotifications:()=>rt({onNavigate:r}),onOpenChangePassword:u,onSwitchAccount:()=>ya(r),onLogout:l,onBeforeAction:()=>p(!1)});return fa(),{mainEl:e.querySelector("#workspace-main"),cleanup:()=>{S(),Re(),document.body.style.overflow="",e.removeEventListener("click",h),document.removeEventListener("keydown",T)}}}const sn=3*1024*1024,on=["image/jpeg","image/png","image/webp"];function rn(e){return e?e.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function ln({appRoot:e,navigate:a}){let n=null,o=null,i=null,r=!1;const u=()=>{i&&(URL.revokeObjectURL(i),i=null)},{mainEl:l,cleanup:k}=Be(e,{activePath:"/seeker/profile",onNavigate:c=>a(c),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
      <section class="page-header">
        <div>
          <h1>${t(s("profile.pageTitle"))}</h1>
          <p class="page-header-subtitle">
            ${t(s("profile.pageSubtitle"))}
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-profile-action="change-password">
          ${g("key","icon-sm")}
          <span>${t(s("nav.changePassword"))}</span>
        </button>
      </section>

      <div id="seeker-profile-body">
        ${_({variant:"cards",count:2})}
      </div>
    `}),w=G("#seeker-profile-body",l),$=()=>{if(!w||!n)return;const c=i||n.avatarUrl,p=c?`<img src="${t(c)}" alt="Ảnh đại diện của ${t(n.fullName)}" />`:`<span>${t(rn(n.fullName||n.username))}</span>`;w.innerHTML=`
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
    `},b=async()=>{if(w){w.innerHTML=_({variant:"cards",count:2});try{const{data:c}=await U.get("/seeker/profile");if(r)return;n=c,$()}catch(c){if(r)return;w.innerHTML=le({title:"Không thể tải hồ sơ cá nhân",message:(c==null?void 0:c.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-profile"})}}},x=c=>{var T;const p=(T=c.files)==null?void 0:T[0];if(!p)return;if(!on.includes(p.type)){H.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),c.value="";return}if(p.size>sn){H.error("Kích thước ảnh không được vượt quá 3MB."),c.value="";return}u(),o=p,i=URL.createObjectURL(p);const h=l==null?void 0:l.querySelector("[data-avatar-preview]");h&&(h.innerHTML=`<img src="${t(i)}" alt="Xem trước ảnh đại diện" />`),H.info('Đã xem trước ảnh đại diện. Bấm "Lưu thay đổi" để tải lên.')},v=async c=>{me(c);const p=c.querySelector("[data-form-alert]");p&&(p.innerHTML="");const h=new FormData(c),T={fullName:String(h.get("fullName")||"").trim(),email:String(h.get("email")||"").trim(),phone:String(h.get("phone")||"").trim(),dob:String(h.get("dob")||"").trim()||null,gender:String(h.get("gender")||"").trim()||null,address:String(h.get("address")||"").trim()||null,educationSummary:String(h.get("educationSummary")||"").trim()||null,experienceSummary:String(h.get("experienceSummary")||"").trim()||null},S={};if(T.fullName||(S.fullName="Vui lòng nhập họ và tên."),(!T.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(T.email))&&(S.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(T.phone)||(S.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),Object.keys(S).length>0){se(c,S);return}const f=c.querySelector("[data-profile-submit]");te(f,!0,"Đang lưu...");try{const{data:E}=await U.put("/seeker/profile",T);let C=E;if(o){const J=new FormData;J.append("file",o);const{data:j}=await U.post("/seeker/profile/avatar",J);C=j,o=null,u()}n=C,ua({fullName:C.fullName,email:C.email,phone:C.phone,avatarUrl:C.avatarUrl}),H.success("Cập nhật hồ sơ cá nhân thành công."),$()}catch(E){E instanceof be&&E.errors&&se(c,E.errors),p&&(p.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${g("alertCircle","icon-sm")}
            <span>${t((E==null?void 0:E.message)||"Cập nhật hồ sơ thất bại.")}</span>
          </div>
        `)}finally{te(f,!1)}},m=ee(l,"click",'[data-profile-action="change-password"], [data-action="retry-profile"]',(c,p)=>{p.getAttribute("data-action")==="retry-profile"?b():ie()}),d=c=>{const p=c.target;p instanceof HTMLInputElement&&p.hasAttribute("data-avatar-input")&&x(p)},y=c=>{const p=c.target;p instanceof HTMLFormElement&&p.hasAttribute("data-seeker-profile-form")&&(c.preventDefault(),v(p))};return l==null||l.addEventListener("change",d),l==null||l.addEventListener("submit",y),b(),()=>{r=!0,u(),m(),l==null||l.removeEventListener("change",d),l==null||l.removeEventListener("submit",y),k()}}const Qe=Object.freeze([{code:"t0",nameKey:"cv.tplBasic",descKey:"cv.tplBasicDesc",name:"Cơ bản",swatch:"#1d4ed8",desc:"Cổ điển, rõ ràng"},{code:"t1",nameKey:"cv.tplVibrant",descKey:"cv.tplVibrantDesc",name:"Rực rỡ",swatch:"#0284c7",desc:"Banner xanh nổi bật"},{code:"t2",nameKey:"cv.tplNature",descKey:"cv.tplNatureDesc",name:"Thiên nhiên",swatch:"#059669",desc:"2 cột thanh mát"},{code:"t3",nameKey:"cv.tplElegant",descKey:"cv.tplElegantDesc",name:"Thanh lịch",swatch:"#0f172a",desc:"Tối giản, tinh tế"}]);function $a(e){const a=Qe.find(n=>n.code===e)||Qe[0];return s(a.nameKey)}function xa(e){return!e||!String(e).trim()?"":t(String(e).trim()).replace(/\r?\n/g,"<br />")}function cn(e){return e?String(e).trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"CV"}function dn(e){if(!e)return"";const a=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(e));if(!a)return String(e);const[,n,o,i]=a;return Ee()==="en"?`${o}/${i}/${n}`:`${i}/${o}/${n}`}function pt(e){const a=we(e==null?void 0:e.avatarUrl);return a?`
      <div class="cv-avatar-frame">
        <img src="${t(a)}" alt="${t((e==null?void 0:e.fullName)||"Avatar")}" class="cv-avatar-img" />
      </div>
    `:`<div class="cv-avatar-frame" aria-hidden="true">${t(cn(e==null?void 0:e.fullName))}</div>`}function ut(e,a=!1){const n=[];return e!=null&&e.email&&n.push(`<span class="cv-sheet-contact-item">${g("mail","icon-sm")}<span>${t(e.email)}</span></span>`),e!=null&&e.phone&&n.push(`<span class="cv-sheet-contact-item">${g("phone","icon-sm")}<span>${t(e.phone)}</span></span>`),e!=null&&e.address&&n.push(`<span class="cv-sheet-contact-item">${g("mapPin","icon-sm")}<span>${t(e.address)}</span></span>`),e!=null&&e.gender&&n.push(`<span class="cv-sheet-contact-item">${g("user","icon-sm")}<span>${t(Me(e.gender))}</span></span>`),e!=null&&e.dob&&n.push(`<span class="cv-sheet-contact-item">${g("calendar","icon-sm")}<span>${t(dn(e.dob))}</span></span>`),n.length===0?"":`<div class="${a?"cv-aside-contact":"cv-sheet-contact"}">${n.join("")}</div>`}function It(e,a=!1){const n=Array.isArray(e)?e.filter(i=>i&&i.name):[];if(n.length===0)return"";const o=n.map(i=>{const r=Math.max(0,Math.min(100,Number(i.level)||0));return`
        <div class="cv-skill-item">
          <div class="cv-skill-label">
            <span>${t(i.name)}</span>
            <span>${t(r)}%</span>
          </div>
          <div class="cv-skill-track">
            <div class="cv-skill-bar" style="width: ${r}%"></div>
          </div>
        </div>
      `}).join("");return a?`<div class="flex-col gap-3">${o}</div>`:`<div class="cv-skills-grid">${o}</div>`}function Ht(e){const a=Array.isArray(e)?e.filter(n=>n&&(n.company||n.role)):[];return a.length===0?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${t(s("cv.secExperience"))}</h3>
      ${a.map(n=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <div class="cv-entry-title">${t(n.role||n.company)}</div>
            ${n.period?`<span class="cv-entry-period">${t(n.period)}</span>`:""}
          </div>
          ${n.company&&n.role?`<div class="cv-entry-sub">${t(n.company)}</div>`:""}
          ${n.summary?`<div class="cv-entry-desc">${xa(n.summary)}</div>`:""}
        </div>
      `).join("")}
    </section>
  `}function qt(e){const a=Array.isArray(e)?e.filter(n=>n&&n.school):[];return a.length===0?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${t(s("cv.secEducation"))}</h3>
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
  `}function Ot(e){return!e||!String(e).trim()?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">${t(s("cv.secObjective"))}</h3>
      <div class="cv-entry-desc">${xa(e)}</div>
    </section>
  `}function Bt(e={},a="t0"){const n=Qe.some(l=>l.code===a)?a:"t0",o=(e==null?void 0:e.fullName)||"Chưa cập nhật họ tên",i=(e==null?void 0:e.headline)||"",r=Array.isArray(e==null?void 0:e.skills)?e.skills:[];if(n==="t2")return`
      <article class="cv-sheet cv-tpl-t2">
        <aside class="cv-aside">
          <div class="cv-aside-avatar-wrap">
            ${pt(e)}
          </div>
          <div>
            <h2 class="cv-name">${t(o)}</h2>
            ${i?`<div class="cv-headline">${t(i)}</div>`:""}
          </div>
          <div>
            <div class="cv-aside-title">${t(s("cv.secContact"))}</div>
            ${ut(e,!0)||`<div class="text-xs">${t(s("common.notUpdated"))}</div>`}
          </div>
          ${r.length>0?`<div>
                  <div class="cv-aside-title">${t(s("cv.secSkillsShort"))}</div>
                  ${It(r,!0)}
                </div>`:""}
        </aside>
        <div class="cv-main-col">
          ${Ot(e==null?void 0:e.objective)}
          ${Ht(e==null?void 0:e.experience)}
          ${qt(e==null?void 0:e.education)}
        </div>
      </article>
    `;const u=n==="t3"?`
        <header class="cv-sheet-header">
          ${pt(e)}
          <h2 class="cv-name">${t(o)}</h2>
          ${i?`<div class="cv-headline">${t(i)}</div>`:""}
          ${ut(e,!1)}
        </header>
      `:`
        <header class="cv-sheet-header">
          <div class="cv-sheet-header-row">
            ${pt(e)}
            <div class="cv-sheet-header-info">
              <h2 class="cv-name">${t(o)}</h2>
              ${i?`<div class="cv-headline">${t(i)}</div>`:""}
              ${ut(e,!1)}
            </div>
          </div>
        </header>
      `;return`
    <article class="cv-sheet cv-tpl-${t(n)}">
      ${u}
      <div class="cv-sheet-body">
        ${Ot(e==null?void 0:e.objective)}
        ${Ht(e==null?void 0:e.experience)}
        ${qt(e==null?void 0:e.education)}
        ${r.length>0?`<section class="cv-sec">
                <h3 class="cv-sec-title">${t(s("cv.secSkills"))}</h3>
                ${It(r,!1)}
              </section>`:""}
      </div>
    </article>
  `}function Tt(e,{onSaveTemplate:a}={}){var b,x,v;let n=(e==null?void 0:e.templateCode)||"t0",o=n,i=null;const r=()=>Qe.map(m=>`
      <button
        type="button"
        class="cv-template-pill ${m.code===n?"is-active":""}"
        data-cv-tpl="${t(m.code)}"
      >
        <span class="cv-swatch" style="background-color: ${t(m.swatch)}"></span>
        <span>${t(m.name)}</span>
      </button>
    `).join(""),u=new ue({title:`Xem trước CV — ${(e==null?void 0:e.title)||"CV trực tuyến"}`,size:"xl",content:`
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
        ${Bt((e==null?void 0:e.content)||{},n)}
      </div>
    `,footer:`
      <button type="button" class="btn btn-primary" data-cv-preview-action="print">
        ${g("printer","icon-sm")}
        <span>In / Xuất PDF</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `,onClose:()=>{i&&i()}}).open(),l=(b=u.dialogEl)==null?void 0:b.querySelector("[data-cv-tpl-bar]"),k=(x=u.dialogEl)==null?void 0:x.querySelector("[data-cv-stage]"),w=(v=u.dialogEl)==null?void 0:v.querySelector('[data-cv-preview-action="save-tpl"]'),$=()=>{l&&(l.innerHTML=r()),k&&(k.innerHTML=Bt((e==null?void 0:e.content)||{},n)),w instanceof HTMLElement&&(w.hidden=n===o)};return u.dialogEl&&(i=ee(u.dialogEl,"click","[data-cv-tpl], [data-cv-preview-action]",async(m,d)=>{const y=d.getAttribute("data-cv-tpl");if(y){n=y,$();return}const c=d.getAttribute("data-cv-preview-action");if(c==="print"){document.body.classList.add("is-printing-cv");const p=()=>{document.body.classList.remove("is-printing-cv"),window.removeEventListener("afterprint",p)};window.addEventListener("afterprint",p);try{window.print()}finally{setTimeout(p,300)}return}if(c==="save-tpl"&&typeof a=="function"){const p=d instanceof HTMLButtonElement?d:null;te(p,!0,"Đang lưu...");try{await a(n),o=n,$(),H.success(`Đã áp dụng mẫu "${$a(n)}" cho CV.`)}catch(h){H.error((h==null?void 0:h.message)||"Không thể lưu mẫu CV.")}finally{te(p,!1)}}})),u}function Le(e,a){const n=Number(e),o=Number(a);if(!Number.isFinite(n)&&!Number.isFinite(o))return s("common.negotiable");const i=r=>{const u=r/1e6;return Number.isInteger(u)?String(u):u.toFixed(1).replace(/\.0$/,"")};return n>0&&o>0?n===o?s("common.salarySingle",{val:i(n)}):s("common.salaryRange",{min:i(n),max:i(o)}):n>0?s("common.salaryFrom",{min:i(n)}):o>0?s("common.salaryTo",{max:i(o)}):s("common.negotiable")}function ve(e){if(!e)return"—";const n=String(e).slice(0,10).split("-");if(n.length!==3)return String(e);if(Ee()==="en"){const o=new Date(Number(n[0]),Number(n[1])-1,Number(n[2]));if(!Number.isNaN(o.getTime()))return new Intl.DateTimeFormat("en-US",{month:"short",day:"2-digit",year:"numeric"}).format(o)}return`${n[2]}/${n[1]}/${n[0]}`}function pn(e){return e?(String(e).replace(/^(công ty|cty|tnhh|cổ phần|cp|tập đoàn)\s+/i,"").trim()||String(e)).split(/\s+/).filter(Boolean).slice(0,2).map(o=>o[0]).join("").toUpperCase():"DN"}function qe({logoUrl:e,companyName:a,large:n=!1}={}){const o=n?"company-logo-box is-lg":"company-logo-box";return e?`<div class="${o}"><img src="${t(e)}" alt="Logo ${t(a||"Doanh nghiệp")}" loading="lazy" /></div>`:`<div class="${o}" aria-hidden="true">${t(pn(a))}</div>`}function ot(e){return!e||!String(e).trim()?'<span class="text-muted">Chưa cập nhật thông tin.</span>':t(String(e).trim()).replace(/\r?\n/g,"<br />")}function ka(e){if(!e)return null;const a=String(e).trim();return/^https?:\/\//i.test(a)?a:null}async function un(e){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(e),!0}catch{}try{const a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const n=document.execCommand("copy");return a.remove(),n}catch{return!1}}const mn=5*1024*1024,hn=3*1024*1024,gn=["image/jpeg","image/png","image/webp"],vn=["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"];function bn(e){return e?String(e).trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"CV"}function Ut(e={}){return`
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
  `}function jt(e={}){return`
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
  `}function Ft(e={name:"",level:80}){const a=Number.isFinite(Number(e.level))?Math.max(0,Math.min(100,Number(e.level))):80;return`
    <div class="cv-repeater-item" data-skill-row>
      <div class="cv-skill-row">
        <input type="text" class="form-control" data-field="name" maxlength="100" value="${t(e.name||"")}" placeholder="Tên kỹ năng (VD: Java / Spring Boot)" />
        <input type="number" class="form-control" data-field="level" min="0" max="100" value="${t(a)}" aria-label="Mức độ thành thạo (%)" />
        <button type="button" class="btn btn-ghost btn-icon text-danger" data-remove-row aria-label="Xóa kỹ năng">
          ${g("trash","icon-sm")}
        </button>
      </div>
    </div>
  `}function fn(e){var i,r;const a=e.cvType==="ONLINE",n=$a(e.templateCode),o=a?we((i=e.content)==null?void 0:i.avatarUrl):"";return`
    <article class="cv-card ${e.isDefault?"is-default":""}" data-cv-id="${t(e.id)}">
      <div class="cv-card-top">
        <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
          ${o?`<img src="${t(o)}" alt="${t(((r=e.content)==null?void 0:r.fullName)||e.title)}" class="cv-card-avatar-thumb" />`:`<div class="cv-card-icon ${a?"":"is-upload"}">
                  ${g(a?"fileText":"upload")}
                </div>`}
          <div style="min-width: 0; flex: 1;">
            <h3 class="cv-card-title" title="${t(e.title)}">${t(e.title)}</h3>
            <div class="text-xs text-muted mt-1">
              ${a?`Mẫu hiển thị: <strong>${t(n)}</strong> · Cập nhật ${t(ve(e.updatedAt))}`:`Tệp: <strong>${t(e.fileName||"Tệp đính kèm")}</strong> · Cập nhật ${t(ve(e.updatedAt))}`}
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
                ${we(e.fileUrl)?`<a href="${t(we(e.fileUrl))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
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
  `}function yn({appRoot:e,query:a,navigate:n}){let o=!1,i=[];const{mainEl:r,cleanup:u}=Be(e,{activePath:"/seeker/cvs",onNavigate:v=>n(v),onOpenChangePassword:()=>ie(),onLogout:()=>ce(n),content:`
      <section class="page-header">
        <div>
          <h1>${t(s("cv.pageTitle"))}</h1>
          <p class="page-header-subtitle">
            ${t(s("cv.pageSubtitle"))}
          </p>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" class="btn btn-secondary btn-sm" data-cvs-action="open-upload">
            ${g("upload","icon-sm")}
            <span>${t(s("cv.uploadBtn"))}</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-cvs-action="open-create">
            ${g("plus","icon-sm")}
            <span>${t(s("cv.createBtn"))}</span>
          </button>
        </div>
      </section>

      <div id="seeker-cvs-body">
        ${_({variant:"cards",count:4})}
      </div>
    `}),l=G("#seeker-cvs-body",r),k=()=>{if(l){if(i.length===0){l.innerHTML=Te({iconName:"fileText",title:"Bạn chưa có CV nào",description:"Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.",ctaLabel:"Tạo CV trực tuyến ngay",ctaAction:"open-create"});return}l.innerHTML=`<div class="cv-grid">${i.map(fn).join("")}</div>`}},w=async()=>{if(l){l.innerHTML=_({variant:"cards",count:4});try{const{data:v}=await U.get("/seeker/cvs");if(o)return;i=Array.isArray(v)?v:[],k()}catch(v){if(o)return;l.innerHTML=le({title:"Không thể tải danh sách CV",message:(v==null?void 0:v.message)||"Đã xảy ra lỗi khi tải danh sách CV của bạn.",retryAction:"retry-cvs"})}}},$=async(v=null)=>{var z,Y,oe,M,O,Q,Z;const m=!!v,{user:d}=ne();let y=null;if(!m){try{const W=await U.get("/seeker/profile");y=(W==null?void 0:W.data)||null}catch{y=null}if(o)return}const c=(v==null?void 0:v.content)||{fullName:(y==null?void 0:y.fullName)||(d==null?void 0:d.fullName)||"",headline:"",email:(y==null?void 0:y.email)||(d==null?void 0:d.email)||"",phone:(y==null?void 0:y.phone)||(d==null?void 0:d.phone)||"",address:(y==null?void 0:y.address)||"",avatarUrl:(y==null?void 0:y.avatarUrl)||"",gender:(y==null?void 0:y.gender)||"",dob:(y==null?void 0:y.dob)||"",objective:"",education:[{}],experience:[{}],skills:[{name:"",level:80}]},p=new Date().toLocaleDateString("en-CA");let h=we(c.avatarUrl)||"",T=null,S=null;const f=()=>{S&&(URL.revokeObjectURL(S),S=null)},E=(W,de)=>W?`<img src="${t(W)}" alt="${t(de||"Avatar")}" />`:`<span>${t(bn(de))}</span>`,C=c.gender||"",J=c.dob?String(c.dob).slice(0,10):"",j=new ue({title:m?"Chỉnh sửa CV trực tuyến":"Tạo CV trực tuyến mới",size:"lg",closeOnBackdrop:!1,content:`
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
                ${Qe.map(W=>`<option value="${t(W.code)}" ${((v==null?void 0:v.templateCode)||"t0")===W.code?"selected":""}>${t(W.name)} — ${t(W.desc)}</option>`).join("")}
              </select>
              <span class="form-error" data-error-for="templateCode"></span>
            </div>
          </div>

          <div class="form-group">
            <span class="form-label">${t(s("cv.avatarLabel"))}</span>
            <div class="cv-avatar-editor">
              <div class="cv-avatar-editor-preview" data-cv-avatar-preview>
                ${E(h,c.fullName)}
              </div>
              <div class="flex-col gap-2" style="min-width: 0; flex: 1;">
                <div class="flex items-center gap-2 flex-wrap">
                  <label for="cv-avatar-input" class="btn btn-secondary btn-sm">
                    ${g("upload","icon-sm")}
                    <span>${t(s("cv.chooseAvatar"))}</span>
                  </label>
                  <input id="cv-avatar-input" type="file" accept="image/jpeg,image/png,image/webp" hidden />
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm text-danger ${h?"":"hidden"}"
                    data-cv-avatar-remove
                  >
                    ${g("trash","icon-sm")}
                    <span>${t(s("cv.removeAvatar"))}</span>
                  </button>
                </div>
                <span class="form-hint" data-cv-avatar-hint>${t(s("cv.avatarHint"))}</span>
                <span class="form-error" data-error-for="avatarUrl"></span>
              </div>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-fullname">Họ và tên<span class="form-required">*</span></label>
              <input id="cv-fullname" name="fullName" type="text" class="form-control" maxlength="120" value="${t(c.fullName||"")}" required />
              <span class="form-error" data-error-for="fullName"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-headline">Vị trí mong muốn</label>
              <input id="cv-headline" name="headline" type="text" class="form-control" maxlength="120" value="${t(c.headline||"")}" placeholder="VD: Full-Stack Engineer" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-gender">${t(s("cv.genderLabel"))}</label>
              <select id="cv-gender" name="gender" class="form-select">
                <option value="">${t(s("cv.genderPlaceholder"))}</option>
                <option value="Nam" ${C==="Nam"?"selected":""}>${t(Me("Nam"))}</option>
                <option value="Nữ" ${C==="Nữ"?"selected":""}>${t(Me("Nữ"))}</option>
                <option value="Khác" ${C==="Khác"?"selected":""}>${t(Me("Khác"))}</option>
              </select>
              <span class="form-error" data-error-for="gender"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-dob">${t(s("cv.dobLabel"))}</label>
              <input id="cv-dob" name="dob" type="date" class="form-control" max="${t(p)}" value="${t(J)}" />
              <span class="form-error" data-error-for="dob"></span>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-email">Email liên hệ<span class="form-required">*</span></label>
              <input id="cv-email" name="email" type="email" class="form-control" maxlength="120" value="${t(c.email||"")}" required />
              <span class="form-error" data-error-for="email"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-phone">Số điện thoại</label>
              <input id="cv-phone" name="phone" type="tel" class="form-control" maxlength="20" value="${t(c.phone||"")}" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-address">Địa chỉ</label>
            <input id="cv-address" name="address" type="text" class="form-control" maxlength="255" value="${t(c.address||"")}" placeholder="VD: Cầu Giấy, Hà Nội" />
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-objective">Mục tiêu nghề nghiệp</label>
            <textarea id="cv-objective" name="objective" class="form-textarea" maxlength="2000" placeholder="Tóm tắt định hướng phát triển và giá trị bạn mang lại...">${t(c.objective||"")}</textarea>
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
              ${(c.education&&c.education.length>0?c.education:[{}]).map(Ut).join("")}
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
              ${(c.experience&&c.experience.length>0?c.experience:[{}]).map(jt).join("")}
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
              ${(c.skills&&c.skills.length>0?c.skills:[{name:"",level:80}]).map(Ft).join("")}
            </div>
          </div>

          <div class="form-checkbox-row mt-4 mb-0">
            <label class="form-checkbox">
              <input type="checkbox" name="isDefault" ${v?v.isDefault?"checked":"":i.length===0?"checked":""} />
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
          <span>${m?"Lưu thay đổi":"Tạo CV"}</span>
        </button>
      `}).open(),I=(z=j.dialogEl)==null?void 0:z.querySelector("[data-online-cv-form]"),K=(Y=j.dialogEl)==null?void 0:Y.querySelector("[data-form-alert]"),D=(oe=j.dialogEl)==null?void 0:oe.querySelector("[data-cv-submit]"),N=(M=j.dialogEl)==null?void 0:M.querySelector("#cv-avatar-input"),A=(O=j.dialogEl)==null?void 0:O.querySelector("[data-cv-avatar-preview]"),B=(Q=j.dialogEl)==null?void 0:Q.querySelector("[data-cv-avatar-remove]"),L=(Z=j.dialogEl)==null?void 0:Z.querySelector("[data-cv-avatar-hint]"),R=W=>{var ye,Ne,Ae;const de=(Ne=(ye=W.target)==null?void 0:ye.files)==null?void 0:Ne[0];if(de){if(!gn.includes(de.type)){H.error(s("cv.avatarTypeError")),W.target.value="";return}if(de.size>hn){H.error(s("cv.avatarSizeError")),W.target.value="";return}f(),T=de,S=URL.createObjectURL(de),A&&(A.innerHTML=E(S,((Ae=I==null?void 0:I.querySelector("#cv-fullname"))==null?void 0:Ae.value)||c.fullName)),B==null||B.classList.remove("hidden"),L&&(L.textContent=s("cv.avatarPending"))}},F=()=>{var W;f(),T=null,h="",N&&(N.value=""),A&&(A.innerHTML=E("",((W=I==null?void 0:I.querySelector("#cv-fullname"))==null?void 0:W.value)||c.fullName)),B==null||B.classList.add("hidden"),L&&(L.textContent=s("cv.avatarHint"))};N==null||N.addEventListener("change",R),B==null||B.addEventListener("click",F);const P=ee(j.dialogEl,"click","[data-add-row], [data-remove-row]",(W,de)=>{var Ne,Ae,et,Ue;const ye=de.getAttribute("data-add-row");ye==="edu"?(Ne=G("[data-edu-list]",I))==null||Ne.insertAdjacentHTML("beforeend",Ut()):ye==="exp"?(Ae=G("[data-exp-list]",I))==null||Ae.insertAdjacentHTML("beforeend",jt()):ye==="skill"?(et=G("[data-skill-list]",I))==null||et.insertAdjacentHTML("beforeend",Ft()):de.hasAttribute("data-remove-row")&&((Ue=de.closest(".cv-repeater-item"))==null||Ue.remove())}),q=j.onClose;j.onClose=()=>{f(),N==null||N.removeEventListener("change",R),B==null||B.removeEventListener("click",F),P(),q&&q()};const X=async()=>{var Nt;if(!(I instanceof HTMLFormElement))return;me(I),K&&(K.innerHTML="");const W=new FormData(I),de=String(W.get("title")||"").trim(),ye=String(W.get("templateCode")||"t0"),Ne=String(W.get("fullName")||"").trim(),Ae=String(W.get("email")||"").trim(),et=String(W.get("gender")||"").trim(),Ue=String(W.get("dob")||"").trim(),je={};if(de||(je.title="Vui lòng nhập tiêu đề CV."),Ne||(je.fullName="Vui lòng nhập họ và tên."),(!Ae||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Ae))&&(je.email="Vui lòng nhập địa chỉ email hợp lệ."),Ue&&Ue>=p&&(je.dob=s("cv.dobPastError")),Object.keys(je).length>0){se(I,je);return}const Aa=Ye("[data-edu-row]",I).map(ae=>{var he,ge,Pe;return{school:((he=G('[data-field="school"]',ae))==null?void 0:he.value.trim())||"",major:((ge=G('[data-field="major"]',ae))==null?void 0:ge.value.trim())||"",period:((Pe=G('[data-field="period"]',ae))==null?void 0:Pe.value.trim())||""}}).filter(ae=>ae.school),Na=Ye("[data-exp-row]",I).map(ae=>{var he,ge,Pe,Mt;return{company:((he=G('[data-field="company"]',ae))==null?void 0:he.value.trim())||"",role:((ge=G('[data-field="role"]',ae))==null?void 0:ge.value.trim())||"",period:((Pe=G('[data-field="period"]',ae))==null?void 0:Pe.value.trim())||"",summary:((Mt=G('[data-field="summary"]',ae))==null?void 0:Mt.value.trim())||""}}).filter(ae=>ae.company&&ae.role),Ma=Ye("[data-skill-row]",I).map(ae=>{var he,ge;return{name:((he=G('[data-field="name"]',ae))==null?void 0:he.value.trim())||"",level:Math.max(0,Math.min(100,Number((ge=G('[data-field="level"]',ae))==null?void 0:ge.value)||0))}}).filter(ae=>ae.name);te(D,!0,"Đang lưu...");try{if(T){const he=new FormData;he.append("file",T);const ge=await U.post("/seeker/cvs/avatar",he);h=((Nt=ge==null?void 0:ge.data)==null?void 0:Nt.avatarUrl)||h,T=null}const ae={title:de,templateCode:ye,isDefault:!!W.get("isDefault"),isPublic:!!W.get("isPublic"),content:{fullName:Ne,headline:String(W.get("headline")||"").trim(),email:Ae,phone:String(W.get("phone")||"").trim(),address:String(W.get("address")||"").trim(),avatarUrl:h||null,gender:et||null,dob:Ue||null,objective:String(W.get("objective")||"").trim(),education:Aa,experience:Na,skills:Ma}};m?(await U.put(`/seeker/cvs/${v.id}`,ae),H.success("Đã cập nhật CV trực tuyến thành công.")):(await U.post("/seeker/cvs",ae),H.success("Đã tạo CV trực tuyến mới.")),j.close(),w()}catch(ae){if(ae instanceof be&&ae.errors){const he={};Object.entries(ae.errors).forEach(([ge,Pe])=>{he[ge.replace(/^content\./,"")]=Pe}),se(I,he)}K&&(K.innerHTML=`<div class="form-alert form-alert-error">${g("alertCircle","icon-sm")}<span>${t((ae==null?void 0:ae.message)||"Không thể lưu CV.")}</span></div>`)}finally{te(D,!1)}};D==null||D.addEventListener("click",X),I==null||I.addEventListener("submit",W=>{W.preventDefault(),X()})},b=(v=null)=>{var T,S,f;const m=!!v,d=new ue({title:m?"Thay thế tệp CV đính kèm":"Tải lên CV (PDF / DOC / DOCX)",size:"sm",closeOnBackdrop:!1,content:`
        <form data-upload-cv-form novalidate>
          <div data-upload-alert></div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-title">Tiêu đề CV<span class="form-required">*</span></label>
            <input id="upload-cv-title" name="title" type="text" class="form-control" maxlength="180" value="${t((v==null?void 0:v.title)||"")}" placeholder="VD: CV Nguyễn Minh Anh - PDF" required />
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
                    <input type="checkbox" name="isDefault" ${i.length===0?"checked":""} />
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
      `}).open(),y=(T=d.dialogEl)==null?void 0:T.querySelector("[data-upload-cv-form]"),c=(S=d.dialogEl)==null?void 0:S.querySelector("[data-upload-alert]"),p=(f=d.dialogEl)==null?void 0:f.querySelector("[data-upload-submit]"),h=async()=>{var D;if(!(y instanceof HTMLFormElement))return;me(y),c&&(c.innerHTML="");const E=y.elements.namedItem("title"),C=y.elements.namedItem("file"),J=E&&"value"in E?E.value.trim():"",j=C instanceof HTMLInputElement?(D=C.files)==null?void 0:D[0]:null,I={};if(J||(I.title="Vui lòng nhập tiêu đề CV."),j?j.size>mn?I.file="Kích thước tệp không được vượt quá 5MB.":j.type&&!vn.includes(j.type)&&(I.file="Chỉ chấp nhận tệp định dạng PDF, DOC hoặc DOCX."):I.file="Vui lòng chọn tệp PDF, DOC hoặc DOCX.",Object.keys(I).length>0){se(y,I);return}const K=new FormData;if(K.append("title",J),K.append("file",j),!m){const N=y.elements.namedItem("isDefault"),A=y.elements.namedItem("isPublic");K.append("isDefault",String(!!(N instanceof HTMLInputElement&&N.checked))),K.append("isPublic",String(!!(A instanceof HTMLInputElement&&A.checked)))}te(p,!0,"Đang tải lên...");try{m?(await U.patch(`/seeker/cvs/${v.id}/settings`,K),H.success("Đã thay thế tệp CV mới thành công.")):(await U.post("/seeker/cvs/upload",K),H.success("Tải lên tệp CV thành công.")),d.close(),w()}catch(N){c&&(c.innerHTML=`<div class="form-alert form-alert-error">${g("alertCircle","icon-sm")}<span>${t((N==null?void 0:N.message)||"Không thể tải lên tệp CV.")}</span></div>`)}finally{te(p,!1)}};p==null||p.addEventListener("click",h),y==null||y.addEventListener("submit",E=>{E.preventDefault(),h()})},x=ee(r,"click","[data-cvs-action], [data-cv-action], [data-action]",async(v,m)=>{const d=m.getAttribute("data-action");if(d==="retry-cvs"){w();return}if(d==="open-create"){$(null);return}const y=m.getAttribute("data-cvs-action");if(y==="open-create"){$(null);return}if(y==="open-upload"){b(null);return}const c=m.getAttribute("data-cv-action"),p=Number(m.getAttribute("data-cv-id")),h=i.find(T=>T.id===p);if(!(!c||!h)){if(c==="preview"){Tt(h,{onSaveTemplate:async T=>{const{data:S}=await U.patch(`/seeker/cvs/${h.id}/settings`,{templateCode:T}),f=i.findIndex(E=>E.id===h.id);f!==-1&&(i[f]=S),k()}});return}if(c==="edit"){$(h);return}if(c==="replace-file"){b(h);return}if(c==="set-default"){try{await U.patch(`/seeker/cvs/${h.id}/settings`,{isDefault:!0}),H.success(`Đã đặt "${h.title}" làm CV mặc định.`),w()}catch(T){H.error((T==null?void 0:T.message)||"Không thể đặt CV mặc định.")}return}if(c==="toggle-public"){const T=!h.isPublic;try{await U.patch(`/seeker/cvs/${h.id}/settings`,{isPublic:T}),H.success(T?`Đã bật chế độ Đang tìm việc cho "${h.title}".`:`Đã chuyển "${h.title}" sang chế độ riêng tư.`),w()}catch(S){H.error((S==null?void 0:S.message)||"Không thể cập nhật trạng thái hiển thị.")}return}if(c==="delete"){if(!await fe({title:"Xóa CV vào Thùng rác",message:`Bạn có chắc chắn muốn chuyển "${h.title}" vào Thùng rác? (Không thể xóa nếu CV đang gắn với đơn ứng tuyển đang xử lý.)`,confirmLabel:"Xóa CV",variant:"danger"}))return;try{await U.delete(`/seeker/cvs/${h.id}`),H.success("Đã chuyển CV vào Thùng rác."),w()}catch(S){H.error((S==null?void 0:S.message)||"Không thể xóa CV này.")}}}});return w().then(()=>{!o&&(a==null?void 0:a.get("action"))==="create"&&$(null)}),()=>{o=!0,x(),u()}}const $n=5*1024*1024,xn=/\.(pdf|doc|docx)$/i;function wa(e,{onSuccess:a,onGoToCvs:n}={}){var F;const o=e.jobId??e.id,i=e.companyName||((F=e.company)==null?void 0:F.companyName)||"Doanh nghiệp";let r=!1,u=!1,l="existing",k=[],w=null,$=null,b=null,x=null;const v=new ue({title:"Nộp hồ sơ ứng tuyển",size:"md",content:`
      <div class="apply-job-banner mb-4">
        <div class="font-semibold" style="color: var(--tx); line-height: 1.35;">${t(e.title)}</div>
        <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
          <span>${t(i)}</span>
          ${e.salaryMin!=null||e.salaryMax!=null?`<span>·</span><span style="color: var(--pr); font-weight: 600;">${t(Le(e.salaryMin,e.salaryMax))}</span>`:""}
          ${e.deadline?`<span>·</span><span>Hạn nộp: ${t(ve(e.deadline))}</span>`:""}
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
    `,onClose:()=>{r=!0,b&&b(),x&&x()}}).open(),m=v.dialogEl,d=m==null?void 0:m.querySelector("#apply-job-form"),y=m==null?void 0:m.querySelector("#apply-form-alert"),c=m==null?void 0:m.querySelector("#apply-existing-section"),p=m==null?void 0:m.querySelector("#apply-upload-section"),h=m==null?void 0:m.querySelector("#apply-cv-list"),T=m==null?void 0:m.querySelector("#apply-cv-error");m==null||m.querySelector("#apply-cv-file");const S=m==null?void 0:m.querySelector("#apply-file-hint"),f=m==null?void 0:m.querySelector("#apply-file-error"),E=m==null?void 0:m.querySelector("#apply-cover-letter"),C=m==null?void 0:m.querySelector("#apply-cover-counter"),J=m==null?void 0:m.querySelector("#apply-cover-error"),j=m==null?void 0:m.querySelector("#apply-submit-btn"),I=()=>{y&&(y.className="hidden",y.innerHTML=""),[T,f,J].forEach(P=>{P&&(P.textContent="",P.classList.add("hidden"))})},K=P=>{y&&(y.className="form-alert form-alert-error",y.innerHTML=`${g("alertCircle","icon-sm")}<span>${t(P)}</span>`)},D=(P,q)=>{P&&(P.textContent=q,P.classList.remove("hidden"))},N=P=>{l=P,I(),m==null||m.querySelectorAll("[data-apply-mode-card]").forEach(q=>{const z=q.getAttribute("data-apply-mode-card")===l;q.classList.toggle("is-selected",z);const Y=q.querySelector('input[type="radio"]');Y&&(Y.checked=z)}),c==null||c.classList.toggle("hidden",l!=="existing"),p==null||p.classList.toggle("hidden",l!=="upload")},A=()=>{if(!h)return;if(!k.length){h.innerHTML=`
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
      `;return}const P=[...k].sort((q,X)=>+!!X.isDefault-+!!q.isDefault);(!w||!P.some(q=>q.id===w))&&(w=P[0].id),h.innerHTML=`
      <div class="apply-cv-list">
        ${P.map(q=>{const X=q.id===w,z=q.cvType==="ONLINE";return`
              <label class="apply-cv-option ${X?"is-selected":""}" data-apply-cv-option="${t(q.id)}">
                <input
                  type="radio"
                  name="selectedCvId"
                  value="${t(q.id)}"
                  ${X?"checked":""}
                />
                <div class="apply-cv-option-body">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-semibold text-sm" style="color: var(--tx);">${t(q.title)}</span>
                    ${q.isDefault?`<span class="badge badge-blue">${g("star","icon-sm")}<span>Mặc định</span></span>`:""}
                    <span class="badge ${z?"badge-green":"badge-slate"}">
                      ${t(z?"CV trực tuyến":"File tải lên")}
                    </span>
                  </div>
                  <div class="text-xs text-muted mt-1">
                    ${z?`Mẫu ${t(q.templateCode||"t0").toUpperCase()} · Cập nhật ${t(ve(q.updatedAt))}`:`${t(q.fileName||"Tệp đính kèm")} · Cập nhật ${t(ve(q.updatedAt))}`}
                  </div>
                </div>
              </label>
            `}).join("")}
      </div>
    `},B=async()=>{if(h){h.innerHTML=_({variant:"lines",count:3});try{const{data:P}=await U.get("/seeker/cvs");if(r)return;k=Array.isArray(P)?P:[],A()}catch(P){if(r)return;h.innerHTML=`
        <div class="form-alert form-alert-error" style="margin-bottom: 0;">
          ${g("alertCircle","icon-sm")}
          <span>${t((P==null?void 0:P.message)||"Không thể tải danh sách CV. Bạn có thể thử tải lại hoặc tải lên CV mới.")}</span>
        </div>
      `}}},L=P=>{u=P,j&&(j.disabled=P,j.innerHTML=P?"<span>Đang gửi hồ sơ...</span>":`${g("send","icon-sm")}<span>Xác nhận ứng tuyển</span>`)},R=async P=>{var X;if(P.preventDefault(),u)return;I();const q=((E==null?void 0:E.value)||"").trim();if(q.length>3e3){D(J,"Thư giới thiệu tối đa 3000 ký tự.");return}if(l==="existing"){if(!w){D(T,"Vui lòng chọn một CV để ứng tuyển hoặc chuyển sang Tải lên CV mới.");return}}else{if(!$){D(f,"Vui lòng chọn tệp CV định dạng PDF, DOC hoặc DOCX.");return}if(!xn.test($.name)){D(f,"Chỉ chấp nhận tệp định dạng .pdf, .doc hoặc .docx.");return}if($.size>$n){D(f,"Dung lượng tệp CV vượt quá giới hạn tối đa 5MB.");return}}L(!0);try{let z;if(l==="existing")z=await U.post("/applications",{jobId:o,cvId:w,coverLetter:q||null});else{const Y=new FormData;Y.append("jobId",String(o)),Y.append("file",$);const oe=(((X=m==null?void 0:m.querySelector("#apply-cv-title"))==null?void 0:X.value)||"").trim();oe&&Y.append("cvTitle",oe),q&&Y.append("coverLetter",q),z=await U.post("/applications",Y)}if(r)return;H.success((z==null?void 0:z.message)||"Nộp hồ sơ ứng tuyển thành công!"),v.close(),typeof a=="function"&&a(z==null?void 0:z.data)}catch(z){if(r)return;L(!1),K((z==null?void 0:z.message)||"Không thể nộp hồ sơ ứng tuyển. Vui lòng thử lại."),H.error((z==null?void 0:z.message)||"Nộp hồ sơ ứng tuyển thất bại.")}};return d==null||d.addEventListener("submit",R),E==null||E.addEventListener("input",()=>{C&&(C.textContent=`${E.value.length} / 3000`)}),m&&(b=ee(m,"click","[data-apply-action]",(P,q)=>{const X=q.getAttribute("data-apply-action");if(X==="switch-upload"){N("upload");return}X==="go-cvs"&&(v.close(),typeof n=="function"&&n())}),x=ee(m,"change",'input[name="applyMode"], input[name="selectedCvId"], #apply-cv-file',(P,q)=>{var X;if(q.name==="applyMode"){N(q.value);return}if(q.name==="selectedCvId"){w=Number(q.value),m.querySelectorAll("[data-apply-cv-option]").forEach(z=>{z.classList.toggle("is-selected",Number(z.getAttribute("data-apply-cv-option"))===w)});return}q.id==="apply-cv-file"&&q instanceof HTMLInputElement&&($=((X=q.files)==null?void 0:X[0])||null,S&&(S.textContent=$?`Đã chọn: ${$.name} (${($.size/1024/1024).toFixed(2)} MB)`:"Chấp nhận định dạng PDF, DOC, DOCX với dung lượng tối đa 5MB."),f&&(f.textContent="",f.classList.add("hidden")))})),B(),v}const kn={APPROVED:{label:"Đang tuyển",cls:"badge-green"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},DRAFT:{label:"Bản nháp",cls:"badge-slate"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}};function Ze(e,{onOpenCompany:a,onLoaded:n,onSavedChange:o,onApplied:i,onNavigate:r}={}){var h,T,S;let u=!1,l=null,k=!1,w=null;const $=new ue({title:"Chi tiết Tin tuyển dụng",size:"lg",content:`<div data-job-detail-body>${_({variant:"lines",count:7})}</div>`,footer:`
      <div class="job-detail-footer-actions" data-job-detail-footer>
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${g("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      </div>
    `,onClose:()=>{u=!0,w&&w()}}).open(),b=(h=$.dialogEl)==null?void 0:h.querySelector("[data-job-detail-body]"),x=(T=$.dialogEl)==null?void 0:T.querySelector(".modal-title"),v=(S=$.dialogEl)==null?void 0:S.querySelector("[data-job-detail-footer]"),m=()=>{if(!v)return;const{role:f}=ne(),E=f===V.SEEKER||f===V.GUEST;if(!l||!E){v.innerHTML=`
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${g("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      `;return}const C=!!l.saved,J=!!l.expired,j=l.status==="APPROVED",I=!!l.alreadyApplied,K=J||!j||I;let D="Ứng tuyển ngay",N="send";I?(D="Đã ứng tuyển",N="checkCircle"):J?(D="Đã hết hạn",N="clock"):j||(D="Ngừng tuyển",N="lock"),v.innerHTML=`
      <button type="button" class="btn btn-soft" data-job-action="share">
        ${g("share2","icon-sm")}
        <span>Chia sẻ</span>
      </button>
      <button
        type="button"
        class="btn ${C?"btn-saved-active":"btn-secondary"}"
        data-job-action="toggle-save"
        ${k?"disabled":""}
      >
        ${g("bookmark","icon-sm")}
        <span>${C?"Đã lưu":"Lưu việc làm"}</span>
      </button>
      <button
        type="button"
        class="btn ${K?"btn-secondary":"btn-primary"}"
        data-job-action="apply"
        ${K?"disabled":""}
      >
        ${g(N,"icon-sm")}
        <span>${t(D)}</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `},d=f=>{if(!b)return;l=f,x&&(x.textContent=f.title||"Chi tiết Tin tuyển dụng");const E=f.company,C=ka(E==null?void 0:E.website),J=kn[f.status]||{label:f.status,cls:"badge-slate"};b.innerHTML=`
      <div class="detail-header-row">
        ${qe({logoUrl:E==null?void 0:E.logoUrl,companyName:E==null?void 0:E.companyName,large:!0})}
        <div style="flex: 1; min-width: 0;">
          <h3 style="line-height: 1.3;">${t(f.title)}</h3>
          ${E?`
                <button
                  type="button"
                  class="job-card-company-btn mt-2"
                  style="font-size: 0.875rem;"
                  data-job-action="open-company"
                  data-company-id="${t(E.id)}"
                >
                  <span>${t(E.companyName)}</span>
                  ${E.verified?`<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
                </button>
              `:""}
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${f.expired?`<span class="badge badge-red">
                    ${g("clock","icon-sm")}
                    <span>Đã hết hạn</span>
                  </span>`:`<span class="badge ${t(J.cls)}">
                    ${g("checkCircle","icon-sm")}
                    <span>${t(J.label)}</span>
                  </span>`}
            ${f.industryName?`<span class="badge badge-blue">${t(f.industryName)}</span>`:""}
            <span class="badge badge-slate">
              ${g("calendar","icon-sm")}
              <span>Hạn nộp: ${t(ve(f.deadline))}</span>
            </span>
            <span class="badge badge-slate">
              ${g("eye","icon-sm")}
              <span>${t(f.viewCount)} lượt xem</span>
            </span>
          </div>
        </div>
      </div>

      ${f.expired?`
            <div class="form-alert form-alert-warning mb-4">
              ${g("alertTriangle","icon-sm")}
              <span>Tin tuyển dụng này đã quá hạn nộp hồ sơ (${t(ve(f.deadline))}).</span>
            </div>
          `:""}

      <div class="detail-meta-grid">
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("dollarSign","icon-sm")}<span>Mức lương</span></div>
          <div class="detail-meta-value" style="color: var(--pr);">
            ${t(Le(f.salaryMin,f.salaryMax))}
          </div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("mapPin","icon-sm")}<span>Địa điểm</span></div>
          <div class="detail-meta-value">${t(f.location)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("briefcase","icon-sm")}<span>Hình thức</span></div>
          <div class="detail-meta-value">${t(f.workType)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("award","icon-sm")}<span>Cấp bậc</span></div>
          <div class="detail-meta-value">${t(f.level)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("clock","icon-sm")}<span>Kinh nghiệm</span></div>
          <div class="detail-meta-value">${t(f.experienceReq||"Không yêu cầu")}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${g("users","icon-sm")}<span>Số lượng tuyển</span></div>
          <div class="detail-meta-value">${t(f.quantity)} ứng viên</div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Mô tả công việc</h4>
        <div class="detail-richtext">${ot(f.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Yêu cầu ứng viên</h4>
        <div class="detail-richtext">${ot(f.requirements)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Quyền lợi được hưởng</h4>
        <div class="detail-richtext">${ot(f.benefits)}</div>
      </div>

      ${E?`
            <div class="detail-section">
              <h4 class="detail-section-title">Thông tin doanh nghiệp</h4>
              <div class="company-mini-card">
                <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
                  ${qe({logoUrl:E.logoUrl,companyName:E.companyName})}
                  <div style="min-width: 0;">
                    <div class="font-semibold flex items-center gap-1" style="color: var(--tx);">
                      <span class="truncate">${t(E.companyName)}</span>
                      ${E.verified?`<span class="verified-inline-icon" title="Đã xác minh">${g("checkCircle","icon-sm")}</span>`:""}
                    </div>
                    <div class="text-xs text-muted mt-1">
                      ${t([E.companySize,E.address].filter(Boolean).join(" · ")||"Thông tin doanh nghiệp trên JobWeb")}
                    </div>
                    ${C?`<a href="${t(C)}" target="_blank" rel="noopener noreferrer" class="text-xs flex items-center gap-1 mt-1">
                            <span>${t(C)}</span>
                            ${g("externalLink","icon-sm")}
                          </a>`:""}
                  </div>
                </div>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-job-action="open-company"
                  data-company-id="${t(E.id)}"
                >
                  ${g("building","icon-sm")}
                  <span>Xem hồ sơ công ty</span>
                </button>
              </div>
            </div>
          `:""}
    `,m()},y=async()=>{if(!l||k)return;const{role:f}=ne();if(f===V.GUEST){H.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),xe({onSuccess:()=>{u||p()}});return}if(f!==V.SEEKER){H.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}k=!0,m();try{if(l.saved){if(await U.delete(`/seeker/saved-jobs/${encodeURIComponent(l.id)}`),u)return;l={...l,saved:!1},H.success("Đã bỏ lưu việc làm.")}else{if(await U.post(`/seeker/saved-jobs/${encodeURIComponent(l.id)}`),u)return;l={...l,saved:!0},H.success("Đã lưu việc làm vào danh sách của bạn.")}typeof o=="function"&&o(l.id,l.saved)}catch(E){u||H.error((E==null?void 0:E.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{k=!1,u||m()}},c=()=>{if(!l||l.expired||l.status!=="APPROVED"||l.alreadyApplied)return;const{role:f}=ne();if(f===V.GUEST){H.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để nộp hồ sơ ứng tuyển."),xe({onSuccess:()=>{u||p()}});return}if(f!==V.SEEKER){H.warning("Chỉ tài khoản Ứng viên mới có thể ứng tuyển.");return}wa(l,{onSuccess:()=>{u||!l||(l={...l,alreadyApplied:!0},m(),typeof i=="function"&&i(l.id))},onGoToCvs:()=>{$.close(),typeof r=="function"&&r("/seeker/cvs")}})},p=async()=>{if(b){b.innerHTML=_({variant:"lines",count:7});try{const{data:f}=await U.get(`/jobs/${encodeURIComponent(e)}`);if(u)return;d(f),typeof n=="function"&&n(f)}catch(f){if(u)return;b.innerHTML=le({title:"Không thể tải chi tiết việc làm",message:(f==null?void 0:f.message)||"Tin tuyển dụng không tồn tại hoặc đã ngừng hiển thị.",retryAction:"retry-job-detail"})}}};return $.dialogEl&&(w=ee($.dialogEl,"click","[data-job-action], [data-action]",async(f,E)=>{var j;if(E.getAttribute("data-action")==="retry-job-detail"){p();return}const J=E.getAttribute("data-job-action");if(J==="share"){const I=(l==null?void 0:l.id)||e,K=`${window.location.origin}${window.location.pathname}#/?job=${encodeURIComponent(I)}`;await un(K)?H.success("Đã sao chép đường dẫn tin tuyển dụng vào clipboard!"):H.info(`Đường dẫn chia sẻ: ${K}`);return}if(J==="toggle-save"){await y();return}if(J==="apply"){c();return}if(J==="open-company"){const I=Number(E.getAttribute("data-company-id")||((j=l==null?void 0:l.company)==null?void 0:j.id));Number.isFinite(I)&&($.close(),typeof a=="function"&&a(I))}})),p(),$}function St(e,{onOpenJob:a}={}){var w,$;let n=!1,o=null;const i=new ue({title:"Hồ sơ Doanh nghiệp",size:"lg",content:`<div data-company-modal-body>${_({variant:"lines",count:6})}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{n=!0,o&&o()}}).open(),r=(w=i.dialogEl)==null?void 0:w.querySelector("[data-company-modal-body]"),u=($=i.dialogEl)==null?void 0:$.querySelector(".modal-title"),l=b=>{if(!r)return;u&&(u.textContent=b.companyName||"Hồ sơ Doanh nghiệp");const x=ka(b.website),v=Array.isArray(b.openJobs)?b.openJobs:[];r.innerHTML=`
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
          ${x?`<a href="${t(x)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 truncate">
                  <span class="truncate">${t(x)}</span>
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
        <div class="detail-richtext">${ot(b.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Vị trí đang tuyển (${t(v.length)})</h4>
        ${v.length===0?Te({iconName:"briefcase",title:"Hiện chưa có vị trí đang mở tuyển",description:"Doanh nghiệp này chưa có tin tuyển dụng nào đang hoạt động."}):`
              <div class="flex-col gap-2">
                ${v.map(m=>`
                  <div class="company-open-job-item">
                    <div style="flex: 1; min-width: 220px;">
                      <button
                        type="button"
                        class="job-card-title-btn"
                        data-company-open-job="${t(m.id)}"
                      >
                        ${t(m.title)}
                      </button>
                      <div class="job-card-meta-muted mt-2">
                        <span class="job-card-meta-item">
                          ${g("mapPin","icon-sm")}
                          <span>${t(m.location)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${g("briefcase","icon-sm")}
                          <span>${t(m.workType)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${g("calendar","icon-sm")}
                          <span>Hạn nộp: ${t(ve(m.deadline))}</span>
                        </span>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="job-salary-tag">${t(Le(m.salaryMin,m.salaryMax))}</span>
                      <button
                        type="button"
                        class="btn btn-soft btn-sm"
                        data-company-open-job="${t(m.id)}"
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                `).join("")}
              </div>
            `}
      </div>
    `},k=async()=>{if(r){r.innerHTML=_({variant:"lines",count:6});try{const{data:b}=await U.get(`/companies/${encodeURIComponent(e)}`);if(n)return;l(b)}catch(b){if(n)return;r.innerHTML=le({title:"Không thể tải hồ sơ doanh nghiệp",message:(b==null?void 0:b.message)||"Doanh nghiệp không tồn tại hoặc đã ngừng hoạt động.",retryAction:"retry-company"})}}};return i.dialogEl&&(o=ee(i.dialogEl,"click","[data-action], [data-company-open-job]",(b,x)=>{if(x.getAttribute("data-action")==="retry-company"){k();return}const m=x.getAttribute("data-company-open-job");if(m){const d=Number(m);i.close(),typeof a=="function"&&Number.isFinite(d)&&a(d)}})),k(),i}function wn(e){if(!e)return"";const a=new Date(e);return Number.isNaN(a.getTime())?String(e):new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function En(e,a){const n=a.has(e.jobId),o=!e.canApply||e.expired||e.alreadyApplied;let i="Ứng tuyển ngay",r="send";return e.alreadyApplied?(i="Đã ứng tuyển",r="checkCircle"):e.expired?(i="Đã hết hạn",r="clock"):e.canApply||(i="Ngừng tuyển",r="lock"),`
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
          ${t(Le(e.salaryMin,e.salaryMax))}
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
            <span>Hạn nộp: ${t(ve(e.deadline))}</span>
          </span>
          <span class="job-card-meta-item">
            ${g("bookmark","icon-sm")}
            <span>Đã lưu: ${t(wn(e.savedAt))}</span>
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
            ${g(r,"icon-sm")}
            <span>${t(i)}</span>
          </button>
        </div>
      </div>
    </article>
  `}function Tn({appRoot:e,navigate:a}){let n=!1,o=[],i="",r="ALL";const u=new Set,l=E=>Oe(E,a),{mainEl:k,cleanup:w}=Be(e,{activePath:"/seeker/saved",onNavigate:E=>a(E),onOpenLogin:()=>xe({onSuccess:l}),onOpenRegister:()=>He({onSuccess:l}),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
    `}),$=G("#saved-quick-search",k),b=G("#saved-summary-text",k),x=G("#saved-jobs-container",k),v=()=>{const E=i.trim().toLowerCase();return o.filter(C=>r==="ACTIVE"&&(C.expired||C.status!=="APPROVED")||r==="EXPIRED"&&!C.expired||r==="APPLIED"&&!C.alreadyApplied?!1:E?[C.title,C.companyName,C.location,C.industryName,C.level].filter(Boolean).join(" ").toLowerCase().includes(E):!0)},m=()=>{k==null||k.querySelectorAll("[data-saved-status]").forEach(E=>{const J=E.getAttribute("data-saved-status")===r;E.classList.toggle("btn-primary",J),E.classList.toggle("btn-secondary",!J)})},d=()=>{if(!x)return;const E=v();if(b&&(b.textContent=o.length===0?"Bạn chưa lưu tin tuyển dụng nào.":`Đang hiển thị ${E.length} / ${o.length} việc làm đã lưu (sắp xếp mới lưu nhất).`),o.length===0){x.innerHTML=Te({iconName:"bookmark",title:"Chưa có việc làm đã lưu",description:"Nhấn nút Lưu trên các tin tuyển dụng để đánh dấu và quay lại ứng tuyển bất cứ lúc nào.",ctaLabel:"Khám phá việc làm ngay",ctaAction:"go-home"});return}if(E.length===0){x.innerHTML=Te({iconName:"search",title:"Không có việc làm khớp bộ lọc",description:"Thử thay đổi từ khóa hoặc chọn lại trạng thái lọc để xem toàn bộ danh sách đã lưu.",ctaLabel:"Đặt lại bộ lọc",ctaAction:"reset-saved-filter"});return}x.innerHTML=`<div class="job-grid">${E.map(C=>En(C,u)).join("")}</div>`},y=async()=>{if(x){x.innerHTML=_({variant:"cards",count:4});try{const{data:E}=await U.get("/seeker/saved-jobs");if(n)return;o=Array.isArray(E)?E:[],d()}catch(E){if(n)return;b&&(b.textContent="Không thể tải danh sách việc làm đã lưu."),x.innerHTML=le({title:"Không thể tải danh sách việc làm đã lưu",message:(E==null?void 0:E.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-saved"})}}},c=E=>{o=o.map(C=>C.jobId===E?{...C,alreadyApplied:!0,canApply:!1}:C),d()},p=async E=>{if(!u.has(E)){u.add(E),d();try{if(await U.delete(`/seeker/saved-jobs/${encodeURIComponent(E)}`),n)return;u.delete(E),o=o.filter(C=>C.jobId!==E),d(),H.success("Đã bỏ lưu việc làm.")}catch(C){if(n)return;u.delete(E),d(),H.error((C==null?void 0:C.message)||"Không thể bỏ lưu việc làm.")}}},h=E=>{Ze(E,{onOpenCompany:C=>T(C),onNavigate:C=>a(C),onSavedChange:(C,J)=>{n||(J?y():(o=o.filter(j=>j.jobId!==C),d()))},onApplied:C=>{n||c(C)}})},T=E=>{St(E,{onOpenJob:C=>h(C)})},S=E=>{var C;i=((C=E.target)==null?void 0:C.value)||"",d()};$==null||$.addEventListener("input",S);const f=ee(k,"click","[data-saved-action], [data-saved-status], [data-saved-nav], [data-action]",(E,C)=>{const J=C.getAttribute("data-saved-nav");if(J){a(J);return}const j=C.getAttribute("data-saved-status");if(j){r=j,m(),d();return}const I=C.getAttribute("data-action");if(I==="retry-saved"){y();return}if(I==="go-home"){a("/");return}if(I==="reset-saved-filter"){i="",r="ALL",$&&($.value=""),m(),d();return}const K=C.getAttribute("data-saved-action"),D=Number(C.getAttribute("data-job-id"));if(K==="open-job"&&Number.isFinite(D)){h(D);return}if(K==="open-company"){const N=Number(C.getAttribute("data-company-id"));Number.isFinite(N)&&T(N);return}if(K==="unsave"&&Number.isFinite(D)){p(D);return}if(K==="apply"&&Number.isFinite(D)){const N=o.find(A=>A.jobId===D);if(!N||N.expired||!N.canApply||N.alreadyApplied)return;wa(N,{onSuccess:()=>c(D),onGoToCvs:()=>a("/seeker/cvs")})}});return y(),()=>{n=!0,$==null||$.removeEventListener("input",S),f(),w()}}const Ke=Object.freeze({SUBMITTED:{label:"Đã nộp",cls:"badge-blue"},REVIEWING:{label:"Đang xem xét",cls:"badge-amber"},ACCEPTED:{label:"Phù hợp",cls:"badge-green"},INTERVIEW:{label:"Phỏng vấn",cls:"badge-blue"},REJECTED:{label:"Từ chối",cls:"badge-red"},WITHDRAWN:{label:"Đã rút hồ sơ",cls:"badge-slate"}}),kt=["SUBMITTED","REVIEWING","ACCEPTED","INTERVIEW","REJECTED","WITHDRAWN"];function dt(e){const a=Ke[e]||{label:e||"—",cls:"badge-slate"},n=Ke[e]?ia(e):a.label;return`<span class="badge ${t(a.cls)}">${t(n)}</span>`}function Se(e){if(!e)return"—";const a=new Date(e);return Number.isNaN(a.getTime())?String(e):new Intl.DateTimeFormat(Ee()==="en"?"en-US":"vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function Sn(e){if(!e)return"";const a=new Date(e);if(Number.isNaN(a.getTime()))return"";const n=o=>String(o).padStart(2,"0");return`${a.getFullYear()}-${n(a.getMonth()+1)}-${n(a.getDate())}T${n(a.getHours())}:${n(a.getMinutes())}`}function Lt(e,a){return!e&&!a?"":`
    <div class="interview-box">
      <div class="interview-box-head">
        ${g("calendar","icon-sm")}
        <span>${t(s("applications.interviewBoxTitle"))}</span>
      </div>
      <div class="interview-box-grid">
        ${e?`
          <div class="interview-box-row">
            <span class="text-xs text-muted">${t(s("applications.interviewTime"))}</span>
            <strong>${t(Se(e))}</strong>
          </div>
        `:""}
        ${a?`
          <div class="interview-box-row">
            <span class="text-xs text-muted">${t(s("applications.interviewLocation"))}</span>
            <strong>${t(a)}</strong>
          </div>
        `:""}
      </div>
    </div>
  `}function Ea(e){const a=Array.isArray(e)?e:[];return a.length===0?`<p class="text-sm text-muted">${t(s("applications.timelineEmpty"))}</p>`:`
    <ol class="ats-timeline">
      ${a.map((n,o)=>{const i=o===a.length-1,r=Ke[n.toStatus]||{label:n.toStatus,cls:"badge-slate"},u=Ke[n.toStatus]?ia(n.toStatus):r.label;return`
            <li class="ats-timeline-item ${i?"is-latest":""}">
              <span class="ats-timeline-dot" aria-hidden="true"></span>
              <div class="ats-timeline-card">
                <div class="ats-timeline-head">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${t(r.cls)}">${t(u)}</span>
                    ${n.actorName?`<span class="text-xs text-muted">${t(s("common.byActor"))} <strong>${t(n.actorName)}</strong></span>`:""}
                  </div>
                  <span class="text-xs text-muted">${t(Se(n.createdAt))}</span>
                </div>
                ${n.note?`<p class="ats-timeline-note">${t(n.note)}</p>`:""}
              </div>
            </li>
          `}).join("")}
    </ol>
  `}function Ct(e){if(!e){H.warning(s("cv.snapshotMissing"));return}if(e.cvType==="UPLOAD"){const a=we(e.fileUrl);a?window.open(a,"_blank","noopener,noreferrer"):H.warning(s("cv.snapshotFileUnavailable"));return}Tt({title:`${e.title||"CV"} ${s("cv.snapshotSuffix")}`,templateCode:e.templateCode||"t0",content:e.content||{}})}function Ln(e,{onWithdrawn:a}={}){var k;let n=null,o=null;const i=new ue({title:"Chi tiết hồ sơ ứng tuyển",size:"lg",content:`<div data-app-detail-body>${_(4)}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{o&&o()}}).open(),r=(k=i.dialogEl)==null?void 0:k.querySelector("[data-app-detail-body]"),u=()=>{if(!r||!n)return;const w=n.cvSnapshot||{},$=n.status==="SUBMITTED",b=n.jobDeleted||n.jobStatus==="CLOSED"||n.jobStatus==="HIDDEN";r.innerHTML=`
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
                    ${dt(n.status)}
                    ${n.location?`<span class="job-meta-pill">${g("mapPin","icon-sm")}<span>${t(n.location)}</span></span>`:""}
                    ${n.salaryMin||n.salaryMax?`<span class="job-meta-pill">${t(Le(n.salaryMin,n.salaryMax))}</span>`:""}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-detail-action="view-cv">
                  ${g(w.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                  <span>${w.cvType==="UPLOAD"?"Tải tệp CV đã nộp":"Xem CV snapshot"}</span>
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

        ${Lt(n.interviewTime,n.interviewLocation)}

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
              <span class="text-xs text-muted">Nộp lúc: ${t(Se(n.createdAt))}</span>
            </div>
            ${Ea(n.histories)}
          </div>
        </div>
      </div>
    `},l=async()=>{r&&(r.innerHTML=_(4));try{const w=await U.get(`/seeker/applications/${e}`);n=w==null?void 0:w.data,u()}catch(w){r&&(r.innerHTML=le({title:"Không thể tải chi tiết hồ sơ ứng tuyển",message:(w==null?void 0:w.message)||"Vui lòng thử lại sau.",retryAttr:'data-detail-action="retry"'}))}};i.dialogEl&&(o=ee(i.dialogEl,"click","[data-detail-action]",async(w,$)=>{const b=$.getAttribute("data-detail-action");if(b==="retry"){l();return}if(b==="view-cv"){Ct(n==null?void 0:n.cvSnapshot);return}if(b==="withdraw"){if(!await fe({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(n==null?void 0:n.jobTitle)||""}"? Sau khi rút, bạn có thể nộp lại nếu tin còn hạn.`}))return;const v=$ instanceof HTMLButtonElement?$:null;te(v,!0,"Đang rút...");try{const m=await U.patch(`/seeker/applications/${e}/withdraw`);n=m==null?void 0:m.data,H.success("Đã rút hồ sơ ứng tuyển thành công."),u(),typeof a=="function"&&a(n)}catch(m){H.error((m==null?void 0:m.message)||"Không thể rút hồ sơ ứng tuyển.")}finally{te(v,!1)}}})),l()}function Cn({appRoot:e,navigate:a}){const n=v=>Oe(v,a),{mainEl:o,cleanup:i}=Be(e,{activePath:"/seeker/applications",onNavigate:v=>a(v),onOpenLogin:()=>xe({onSuccess:n}),onOpenRegister:()=>He({onSuccess:n}),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
    `}),r=o==null?void 0:o.querySelector("[data-apps-pills]"),u=G("#seeker-apps-list",o);let l=[],k="ALL";const w=()=>{if(!r)return;const v={ALL:l.length};kt.forEach(d=>{v[d]=l.filter(y=>y.status===d).length});const m=[{key:"ALL",label:"Tất cả"},...kt.map(d=>({key:d,label:Ke[d].label}))];r.innerHTML=m.map(d=>`
        <button
          type="button"
          class="status-pill ${k===d.key?"is-active":""}"
          data-status-pill="${t(d.key)}"
        >
          <span>${t(d.label)}</span>
          <span class="status-pill-count">${t(v[d.key]??0)}</span>
        </button>
      `).join("")},$=()=>{if(!u)return;const v=k==="ALL"?l:l.filter(m=>m.status===k);if(v.length===0){u.innerHTML=Te({iconName:"send",title:k==="ALL"?"Bạn chưa ứng tuyển công việc nào":"Không có hồ sơ ở trạng thái này",description:k==="ALL"?"Khám phá hàng trăm cơ hội việc làm phù hợp và nộp CV ngay hôm nay.":"Hãy chọn trạng thái khác để xem các hồ sơ ứng tuyển của bạn."});return}u.innerHTML=`
      <div class="flex-col gap-3">
        ${v.map(m=>{const d=m.status==="SUBMITTED",y=m.jobDeleted||m.jobStatus==="CLOSED"||m.jobStatus==="HIDDEN";return`
              <article class="card app-card" data-app-id="${t(m.id)}">
                <div class="card-body">
                  <div class="app-card-row">
                    <div class="app-card-main">
                      ${qe({logoUrl:m.companyLogoUrl,companyName:m.companyName})}
                      <div class="app-card-info">
                        <div class="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            class="job-card-title-btn"
                            data-app-action="detail"
                            data-id="${t(m.id)}"
                          >
                            ${t(m.jobTitle)}
                          </button>
                          ${dt(m.status)}
                          ${y?`<span class="badge badge-slate">Tin đã ${m.jobDeleted?"xóa":"đóng"}</span>`:""}
                        </div>
                        <div class="text-sm text-muted mt-1">${t(m.companyName||"Doanh nghiệp")}</div>
                        <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                          ${m.location?`<span class="inline-flex items-center gap-1">${g("mapPin","icon-sm")}<span>${t(m.location)}</span></span>`:""}
                          ${m.salaryMin||m.salaryMax?`<span class="inline-flex items-center gap-1">${g("dollarSign","icon-sm")}<span>${t(Le(m.salaryMin,m.salaryMax))}</span></span>`:""}
                          <span class="inline-flex items-center gap-1">
                            ${g("fileText","icon-sm")}
                            <span>CV: ${t(m.cvTitle||"CV ứng tuyển")}</span>
                          </span>
                          <span class="inline-flex items-center gap-1">
                            ${g("clock","icon-sm")}
                            <span>Nộp lúc: ${t(Se(m.createdAt))}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div class="app-card-actions">
                      <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-app-action="detail"
                        data-id="${t(m.id)}"
                      >
                        ${g("eye","icon-sm")}
                        <span>Chi tiết &amp; Timeline</span>
                      </button>
                      ${d?`<button
                              type="button"
                              class="btn btn-secondary btn-sm"
                              data-app-action="withdraw"
                              data-id="${t(m.id)}"
                            >
                              ${g("rotateCcw","icon-sm")}
                              <span>Rút hồ sơ</span>
                            </button>`:""}
                    </div>
                  </div>

                  ${m.interviewTime||m.interviewLocation?`<div class="mt-3">${Lt(m.interviewTime,m.interviewLocation)}</div>`:""}

                  ${m.employerFeedback?`
                    <div class="feedback-box mt-3 ${m.status==="REJECTED"?"is-rejected":""}">
                      <div class="feedback-box-title">
                        ${g("info","icon-sm")}
                        <span>Phản hồi từ Nhà tuyển dụng</span>
                      </div>
                      <p class="feedback-box-text">${t(m.employerFeedback)}</p>
                    </div>
                  `:""}
                </div>
              </article>
            `}).join("")}
      </div>
    `},b=async()=>{u&&(u.innerHTML=_(4));try{const v=await U.get("/seeker/applications");l=Array.isArray(v==null?void 0:v.data)?v.data:[],w(),$()}catch(v){u&&(u.innerHTML=le({title:"Không thể tải danh sách hồ sơ đã ứng tuyển",message:(v==null?void 0:v.message)||"Vui lòng thử lại sau.",retryAttr:'data-app-action="retry"'}))}},x=ee(o,"click","[data-status-pill], [data-app-action], [data-apps-nav]",async(v,m)=>{const d=m.getAttribute("data-apps-nav");if(d){a(d);return}const y=m.getAttribute("data-status-pill");if(y){k=y,w(),$();return}const c=m.getAttribute("data-app-action");if(c==="retry"){b();return}const p=m.getAttribute("data-id");if(p){if(c==="detail"){Ln(p,{onWithdrawn:()=>b()});return}if(c==="withdraw"){const h=l.find(f=>String(f.id)===String(p));if(!await fe({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(h==null?void 0:h.jobTitle)||""}"?`}))return;const S=m instanceof HTMLButtonElement?m:null;te(S,!0,"Đang rút...");try{await U.patch(`/seeker/applications/${p}/withdraw`),H.success("Đã rút hồ sơ ứng tuyển thành công."),await b()}catch(f){H.error((f==null?void 0:f.message)||"Không thể rút hồ sơ.")}finally{te(S,!1)}}}});return b(),()=>{x(),i()}}const An=3*1024*1024,Nn=["image/jpeg","image/png","image/webp"],Mn=["Dưới 25 nhân sự","25-99 nhân sự","100-500 nhân sự","500-1000 nhân sự","Trên 1000 nhân sự"];function Jt(e){switch(e){case"VERIFIED":return`<span class="badge badge-green">${g("checkCircle","icon-xs")} Đã xác minh</span>`;case"REJECTED":return`<span class="badge badge-red">${g("alertCircle","icon-xs")} Bị từ chối</span>`;default:return`<span class="badge badge-amber">${g("clock","icon-xs")} Chờ duyệt</span>`}}function Dn(e){return e==="VERIFIED"?"":e==="REJECTED"?`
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
  `}function Pn({appRoot:e,navigate:a}){let n=null,o=null,i=null,r=!1;const u=()=>{i&&(URL.revokeObjectURL(i),i=null)},{mainEl:l,cleanup:k}=ke(e,{workspaceType:V.EMPLOYER,pageTitle:"Hồ sơ Doanh nghiệp",activePath:"/employer/company",onNavigate:p=>a(p),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
    `}),w=G("#company-status-slot",l),$=G("#employer-company-body",l),b=()=>{if(!$||!n)return;w&&(w.innerHTML=Jt(n.verificationStatus));const p=i||n.logoUrl,h=p?`<img src="${t(p)}" alt="Logo ${t(n.companyName)}" />`:g("building","icon-lg"),S=(Array.isArray(n.industries)?n.industries:[]).map(E=>`<option value="${t(E.id)}" ${String(n.industryId||"")===String(E.id)?"selected":""}>${t(E.name)}</option>`).join(""),f=Mn.map(E=>`<option value="${t(E)}" ${n.companySize===E?"selected":""}>${t(E)}</option>`).join("");$.innerHTML=`
      ${Dn(n.verificationStatus)}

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
            ${Jt(n.verificationStatus)}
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
                    ${f}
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
    `},x=async()=>{if($){$.innerHTML=_({variant:"cards",count:2});try{const{data:p}=await U.get("/employer/company");if(r)return;n=p,b()}catch(p){if(r)return;$.innerHTML=le({title:"Không thể tải hồ sơ doanh nghiệp",message:(p==null?void 0:p.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-company"})}}},v=p=>{var S;const h=(S=p.files)==null?void 0:S[0];if(!h)return;if(!Nn.includes(h.type)){H.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),p.value="";return}if(h.size>An){H.error("Kích thước logo không được vượt quá 3MB."),p.value="";return}u(),o=h,i=URL.createObjectURL(h);const T=l==null?void 0:l.querySelector("[data-logo-preview]");T&&(T.innerHTML=`<img src="${t(i)}" alt="Xem trước logo doanh nghiệp" />`),H.info('Đã xem trước logo mới. Bấm "Lưu hồ sơ doanh nghiệp" để tải lên.')},m=async p=>{me(p);const h=p.querySelector("[data-form-alert]");h&&(h.innerHTML="");const T=new FormData(p),S=String(T.get("industryId")||"").trim(),f={companyName:String(T.get("companyName")||"").trim(),taxCode:String(T.get("taxCode")||"").trim(),representative:String(T.get("representative")||"").trim()||null,industryId:S?Number(S):null,companySize:String(T.get("companySize")||"").trim()||null,contactEmail:String(T.get("contactEmail")||"").trim()||null,contactPhone:String(T.get("contactPhone")||"").trim()||null,address:String(T.get("address")||"").trim()||null,website:String(T.get("website")||"").trim()||null,description:String(T.get("description")||"").trim()||null},E={};if(f.companyName||(E.companyName="Vui lòng nhập tên doanh nghiệp."),f.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(f.taxCode)||(E.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):E.taxCode="Vui lòng nhập mã số thuế.",f.contactEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.contactEmail)&&(E.contactEmail="Email liên hệ không hợp lệ."),f.contactPhone&&!/^[0-9]{9,15}$/.test(f.contactPhone)&&(E.contactPhone="Số điện thoại liên hệ phải gồm từ 9 đến 15 chữ số."),Object.keys(E).length>0){se(p,E);return}const C=n==null?void 0:n.taxCode,J=p.querySelector("[data-company-submit]");te(J,!0,"Đang lưu...");try{const{data:j}=await U.put("/employer/company",f);let I=j;if(o){const K=new FormData;K.append("file",o);const{data:D}=await U.post("/employer/company/logo",K);I=D,o=null,u()}n=I,ua({companyName:I.companyName,fullName:I.representative||I.companyName,verificationStatus:I.verificationStatus,avatarUrl:I.logoUrl}),C&&C!==I.taxCode?H.warning("Đã cập nhật hồ sơ. Do Mã số thuế thay đổi, trạng thái xác minh đã chuyển về Chờ duyệt."):H.success("Cập nhật hồ sơ doanh nghiệp thành công."),b()}catch(j){j instanceof be&&j.errors&&se(p,j.errors),h&&(h.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${g("alertCircle","icon-sm")}
            <span>${t((j==null?void 0:j.message)||"Cập nhật hồ sơ doanh nghiệp thất bại.")}</span>
          </div>
        `)}finally{te(J,!1)}},d=ee(l,"click",'[data-action="retry-company"]',()=>{x()}),y=p=>{const h=p.target;h instanceof HTMLInputElement&&h.hasAttribute("data-logo-input")&&v(h)},c=p=>{const h=p.target;h instanceof HTMLFormElement&&h.hasAttribute("data-employer-company-form")&&(p.preventDefault(),m(h))};return l==null||l.addEventListener("change",y),l==null||l.addEventListener("submit",c),x(),()=>{r=!0,u(),d(),l==null||l.removeEventListener("change",y),l==null||l.removeEventListener("submit",c),k()}}function Ta(e){if(!e||e.totalPages<=1)return e&&typeof e.totalElements=="number"?`<div class="table-footer"><span class="text-sm text-muted">${t(s("common.totalRecords",{total:e.totalElements}))}</span></div>`:"";const{page:a=0,totalPages:n=1,totalElements:o=0,size:i=10}=e,r=o===0?0:a*i+1,u=Math.min((a+1)*i,o),l=[],k=5;let w=Math.max(0,a-Math.floor(k/2)),$=Math.min(n-1,w+k-1);w=Math.max(0,$-k+1);for(let b=w;b<=$;b+=1)l.push(b);return`
    <div class="table-footer">
      <span class="text-sm text-muted">
        ${t(s("common.showingRecords",{start:r,end:u,total:o}))}
      </span>
      <nav class="pagination" aria-label="${t(s("common.paginationAria"))}">
        <button
          type="button"
          class="page-btn"
          data-page="${a-1}"
          ${a<=0?"disabled":""}
          aria-label="${t(s("common.prevPage"))}"
        >
          ${g("chevronLeft","icon-sm")}
        </button>
        ${l.map(b=>`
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
          aria-label="${t(s("common.nextPage"))}"
        >
          ${g("chevronRight","icon-sm")}
        </button>
      </nav>
    </div>
  `}const mt=new WeakMap;function De(e={},a){const n=typeof Element<"u"&&e instanceof Element,o=n?e:null,i=n?a||{}:e||{},{columns:r=[],rows:u=[],loading:l=!1,error:k=null,empty:w={},emptyIconName:$="",emptyTitle:b="",emptyDescription:x="",emptyCtaLabel:v="",emptyCtaAction:m="",pagination:d=null}=i,y={iconName:w.iconName||$||"inbox",title:w.title||b||s("common.emptyTableTitle"),description:w.description||x||s("common.emptyTableDesc"),ctaLabel:w.ctaLabel||v||"",ctaAction:w.ctaAction||m||""};let c;if(l)c=_({variant:"table",count:5});else if(k)c=le({message:k,retryAction:"table-retry"});else if(!u||u.length===0)c=Te(y);else{const p=h=>h==="right"?"table-cell-right":h==="center"?"table-cell-center":"";c=`
      <div class="table-card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                ${r.map(h=>`<th class="${p(h.align)}" scope="col">${t(h.label)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${u.map(h=>`
                <tr>
                  ${r.map(T=>{const S=typeof T.render=="function"?T.render(h):t(h[T.key]??"—");return`<td class="${p(T.align)}">${S}</td>`}).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        ${d?Ta(d):""}
      </div>
    `}if(o){const p=mt.get(o);if(typeof p=="function"&&(p(),mt.delete(o)),o.innerHTML=c,d&&typeof d.onPageChange=="function"){const h=Sa(o,d.onPageChange);mt.set(o,h)}}return c}function Sa(e,a){const n=o=>{const i=o.target instanceof Element?o.target.closest("[data-page]"):null;if(!i||i.hasAttribute("disabled"))return;const r=Number(i.getAttribute("data-page"));!Number.isNaN(r)&&r>=0&&a(r)};return e.addEventListener("click",n),()=>e.removeEventListener("click",n)}const Rn={DRAFT:{label:"Bản nháp",cls:"badge-slate"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}},Vn=["Không yêu cầu","Dưới 1 năm","1-2 năm","2-3 năm","3-5 năm","Trên 5 năm"];function In(){const e=new Date,a=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${a}-${n}-${o}`}function Hn(e){const a=Rn[e.status]||{label:e.status,cls:"badge-slate"};return`
    <div class="flex items-center gap-1 flex-wrap">
      <span class="badge ${t(a.cls)}">${t(a.label)}</span>
      ${e.expired&&e.status==="APPROVED"?`<span class="badge badge-red">${g("clock","icon-sm")}<span>Quá hạn</span></span>`:""}
    </div>
  `}function We(e,{valueKey:a="name",labelKey:n="name",selected:o="",placeholder:i="Chọn..."}={}){const r=[`<option value="">${t(i)}</option>`];let u=!1;return(e||[]).forEach(l=>{const k=typeof l=="string"?l:String(l[a]??""),w=typeof l=="string"?l:String(l[n]??""),$=String(o??"")===k;$&&(u=!0),r.push(`<option value="${t(k)}"${$?" selected":""}>${t(w)}</option>`)}),o&&!u&&r.push(`<option value="${t(o)}" selected>${t(o)}</option>`),r.join("")}function at({job:e=null,categories:a=null,onSaved:n}={}){const o=!!e,i=o&&e.status==="APPROVED";let r=!1,u="draft";const l=In(),k=(e==null?void 0:e.deadline)||l,w=new ue({title:o?"Chỉnh sửa Tin tuyển dụng":"Đăng tin tuyển dụng mới",size:"lg",content:`
      ${i?`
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
              ${We(Vn,{selected:(e==null?void 0:e.experienceReq)||"",placeholder:"-- Chọn kinh nghiệm --"})}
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
            min="${t(l)}"
            value="${t(k)}"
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
        ${i?"":`<button type="button" class="btn btn-soft" data-ej-submit="draft">
                ${g("save","icon-sm")}
                <span>Lưu nháp</span>
              </button>`}
        <button type="button" class="btn btn-primary" data-ej-submit="review">
          ${g("send","icon-sm")}
          <span>${i?"Lưu & Gửi duyệt lại":"Gửi duyệt tin"}</span>
        </button>
      </div>
    `}).open(),$=w.dialogEl,b=$==null?void 0:$.querySelector("#employer-job-form"),x=$==null?void 0:$.querySelector("#emp-job-form-alert"),v=y=>{$==null||$.querySelectorAll("[data-ej-submit]").forEach(c=>{c.disabled=y})},m=y=>{x&&(x.className="form-alert form-alert-error",x.innerHTML=`${g("alertCircle","icon-sm")}<span>${t(y)}</span>`)},d=async y=>{if(!b||r)return;u=y,me(b),x&&(x.className="hidden",x.innerHTML="");const c=new FormData(b),p=String(c.get("title")||"").trim(),h=String(c.get("industryId")||"").trim(),T=String(c.get("location")||"").trim(),S=String(c.get("workType")||"").trim(),f=String(c.get("level")||"").trim(),E=String(c.get("experienceReq")||"").trim(),C=Number(c.get("quantity")),J=Number(c.get("salaryMin")),j=Number(c.get("salaryMax")),I=String(c.get("deadline")||"").trim(),K=String(c.get("description")||"").trim(),D=String(c.get("requirements")||"").trim(),N=String(c.get("benefits")||"").trim(),A={};if(p||(A.title="Vui lòng nhập tiêu đề tin tuyển dụng."),T||(A.location="Vui lòng chọn địa điểm làm việc."),S||(A.workType="Vui lòng chọn hình thức làm việc."),f||(A.level="Vui lòng chọn cấp bậc."),(!Number.isInteger(C)||C<=0)&&(A.quantity="Số lượng tuyển phải lớn hơn 0."),(!Number.isFinite(J)||J<=0)&&(A.salaryMin="Mức lương tối thiểu phải lớn hơn 0."),!Number.isFinite(j)||j<=0?A.salaryMax="Mức lương tối đa phải lớn hơn 0.":Number.isFinite(J)&&j<J&&(A.salaryMax="Mức lương tối đa phải lớn hơn hoặc bằng mức lương tối thiểu."),I?I<l&&(A.deadline="Hạn nộp hồ sơ phải từ ngày hôm nay trở đi."):A.deadline="Vui lòng chọn hạn nộp hồ sơ.",K||(A.description="Vui lòng nhập mô tả công việc."),D||(A.requirements="Vui lòng nhập yêu cầu ứng viên."),Object.keys(A).length>0){se(b,A);return}const B={title:p,industryId:h?Number(h):null,location:T,workType:S,level:f,experienceReq:E||null,quantity:C,salaryMin:J,salaryMax:j,description:K,requirements:D,benefits:N||null,deadline:I,submitForReview:u==="review"};r=!0,v(!0);try{const L=o?await U.put(`/employer/jobs/${encodeURIComponent(e.id)}`,B):await U.post("/employer/jobs",B);H.success((L==null?void 0:L.message)||(o?"Đã cập nhật tin tuyển dụng.":"Đã tạo tin tuyển dụng.")),w.close(),typeof n=="function"&&n(L==null?void 0:L.data)}catch(L){r=!1,v(!1),L instanceof be&&L.errors&&se(b,L.errors),m((L==null?void 0:L.message)||"Không thể lưu tin tuyển dụng. Vui lòng thử lại.")}};$&&ee($,"click","[data-ej-submit]",(y,c)=>{const p=c.getAttribute("data-ej-submit")||"draft";d(p)})}function qn({appRoot:e,navigate:a}){var D;let n=!1,o=[],i=null,r=((D=ne().user)==null?void 0:D.verificationStatus)||"PENDING",u="",l="ALL",k=null,w=!0;const{mainEl:$,cleanup:b}=ke(e,{workspaceType:V.EMPLOYER,pageTitle:"Quản lý Tin tuyển dụng",activePath:"/employer/jobs",onNavigate:N=>a(N),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
    `}),x=G("#emp-verification-banner",$),v=G("#emp-jobs-kpis",$),m=G("#emp-jobs-search",$),d=G("#emp-jobs-status-filter",$),y=G("#emp-jobs-table-container",$),c=G("#btn-create-job",$),p=()=>{const N=r==="VERIFIED";if(c&&(c.disabled=!N,c.title=N?"Đăng tin tuyển dụng mới":"Tài khoản doanh nghiệp cần được Quản trị viên xác minh trước khi đăng tin."),!!x){if(N){x.innerHTML="";return}x.innerHTML=`
      <div class="form-alert ${r==="REJECTED"?"form-alert-error":"form-alert-warning"} mb-6">
        ${g("alertTriangle","icon-sm")}
        <div class="flex items-center justify-between gap-3 flex-wrap" style="flex: 1;">
          <span>
            Hồ sơ doanh nghiệp hiện ở trạng thái <strong>${t(r)}</strong>.
            Bạn chỉ có thể tạo hoặc gửi duyệt tin tuyển dụng sau khi được Quản trị viên xác minh.
          </span>
          <button type="button" class="btn btn-secondary btn-sm" data-emp-job-nav="/employer/company">
            Xem hồ sơ doanh nghiệp
          </button>
        </div>
      </div>
    `}},h=()=>{if(!v)return;const N=o.length,A=o.filter(F=>F.status==="APPROVED").length,B=o.filter(F=>F.status==="PENDING").length,L=o.filter(F=>F.status==="DRAFT").length,R=o.reduce((F,P)=>F+(Number(P.applicationCount)||0),0);v.innerHTML=`
      <div class="stat-card"><div class="text-xs text-muted">Tổng tin</div><div class="stat-card-value">${t(N)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Đang tuyển</div><div class="stat-card-value" style="color: var(--green);">${t(A)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Chờ duyệt</div><div class="stat-card-value" style="color: var(--amber);">${t(B)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Bản nháp</div><div class="stat-card-value">${t(L)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Tổng hồ sơ nộp</div><div class="stat-card-value" style="color: var(--pr);">${t(R)}</div></div>
    `},T=()=>{const N=u.trim().toLowerCase();return o.filter(A=>l!=="ALL"&&A.status!==l?!1:N?[A.title,A.location,A.industryName,A.level,A.workType].filter(Boolean).join(" ").toLowerCase().includes(N):!0)},S=()=>{if(!y)return;const N=T();y.innerHTML=De({loading:w,error:k,rows:N,empty:{iconName:"briefcase",title:o.length===0?"Chưa có tin tuyển dụng nào":"Không có tin tuyển dụng khớp bộ lọc",description:o.length===0?"Tạo tin tuyển dụng đầu tiên để tiếp cận hàng nghìn ứng viên tiềm năng trên JobWeb.":"Thử thay đổi từ khóa tìm kiếm hoặc chọn trạng thái khác.",ctaLabel:o.length===0&&r==="VERIFIED"?"Đăng tin mới":"",ctaAction:o.length===0&&r==="VERIFIED"?"create-job-empty":""},columns:[{key:"title",label:"Tin tuyển dụng",render:A=>`
            <div style="min-width: 240px;">
              <button
                type="button"
                class="job-card-title-btn"
                data-emp-job-action="preview"
                data-job-id="${t(A.id)}"
              >
                ${t(A.title)}
              </button>
              <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
                <span>${t(A.location)}</span>
                <span>·</span>
                <span>${t(A.workType)}</span>
                <span>·</span>
                <span style="color: var(--pr); font-weight: 600;">${t(Le(A.salaryMin,A.salaryMax))}</span>
              </div>
              ${A.moderationReason&&(A.status==="REJECTED"||A.status==="HIDDEN")?`<div class="emp-moderation-reason mt-2">
                      ${g("alertCircle","icon-sm")}
                      <span><strong>Lý do:</strong> ${t(A.moderationReason)}</span>
                    </div>`:""}
            </div>
          `},{key:"status",label:"Trạng thái",render:A=>Hn(A)},{key:"deadline",label:"Hạn nộp",render:A=>`<span class="text-sm">${t(ve(A.deadline))}</span>`},{key:"metrics",label:"Lượt xem / Hồ sơ",align:"center",render:A=>`
            <div class="flex items-center justify-center gap-3 text-xs">
              <span class="badge badge-slate" title="Lượt xem">
                ${g("eye","icon-sm")}
                <span>${t(A.viewCount)}</span>
              </span>
              <span class="badge badge-blue" title="Hồ sơ đã nộp">
                ${g("users","icon-sm")}
                <span>${t(A.applicationCount)}</span>
              </span>
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:A=>{const B=r==="VERIFIED"&&(A.status==="DRAFT"||A.status==="REJECTED"),L=A.status==="APPROVED"||A.status==="PENDING"||A.status==="HIDDEN";return`
              <div class="flex items-center justify-end gap-1 flex-wrap">
                ${B?`<button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-emp-job-action="submit-review"
                        data-job-id="${t(A.id)}"
                        title="Gửi Quản trị viên duyệt tin"
                      >
                        ${g("send","icon-sm")}
                        <span>Gửi duyệt</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-emp-job-action="edit"
                  data-job-id="${t(A.id)}"
                >
                  ${g("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${L?`<button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        data-emp-job-action="close"
                        data-job-id="${t(A.id)}"
                      >
                        ${g("lock","icon-sm")}
                        <span>Đóng tin</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  style="color: var(--red);"
                  data-emp-job-action="delete"
                  data-job-id="${t(A.id)}"
                  title="Xóa tin tuyển dụng"
                >
                  ${g("trash","icon-sm")}
                  <span>Xóa</span>
                </button>
              </div>
            `}}]})},f=async()=>{var N;w=!0,k=null,S();try{const[A,B,L]=await Promise.all([U.get("/employer/jobs"),i?Promise.resolve({data:i}):U.get("/categories").catch(()=>({data:null})),U.get("/employer/company").catch(()=>({data:null}))]);if(n)return;o=Array.isArray(A.data)?A.data:[],B!=null&&B.data&&(i=B.data),(N=L==null?void 0:L.data)!=null&&N.verificationStatus&&(r=L.data.verificationStatus),w=!1,p(),h(),S()}catch(A){if(n)return;w=!1,k=(A==null?void 0:A.message)||"Không thể tải danh sách tin tuyển dụng.",S()}},E=async N=>{if(N.expired){H.warning("Tin đã quá hạn nộp hồ sơ. Vui lòng cập nhật hạn nộp mới trước khi gửi duyệt."),at({job:N,categories:i,onSaved:()=>f()});return}try{const A=await U.put(`/employer/jobs/${encodeURIComponent(N.id)}`,{title:N.title,industryId:N.industryId,location:N.location,workType:N.workType,level:N.level,experienceReq:N.experienceReq,quantity:N.quantity,salaryMin:N.salaryMin,salaryMax:N.salaryMax,description:N.description,requirements:N.requirements,benefits:N.benefits,deadline:N.deadline,submitForReview:!0});H.success((A==null?void 0:A.message)||"Đã gửi tin tuyển dụng chờ kiểm duyệt."),f()}catch(A){H.error((A==null?void 0:A.message)||"Không thể gửi duyệt tin tuyển dụng.")}},C=async N=>{if(await fe({title:"Đóng tin tuyển dụng?",message:`Tin "${N.title}" sẽ chuyển sang trạng thái Đã đóng (CLOSED) và ngừng hiển thị trên cổng tìm kiếm. Bạn có chắc chắn muốn đóng?`,confirmLabel:"Đóng tin",variant:"primary"}))try{const B=await U.patch(`/employer/jobs/${encodeURIComponent(N.id)}/close`);H.success((B==null?void 0:B.message)||"Đã đóng tin tuyển dụng."),f()}catch(B){H.error((B==null?void 0:B.message)||"Không thể đóng tin tuyển dụng.")}},J=async N=>{const A=Number(N.applicationCount)>0;if(await fe({title:A?"Đóng tin có hồ sơ ứng tuyển?":"Xóa tin tuyển dụng?",message:A?`Tin "${N.title}" đã có ${N.applicationCount} hồ sơ ứng tuyển. Để bảo toàn dữ liệu ứng viên, hệ thống sẽ tự động chuyển tin sang trạng thái Đã đóng (CLOSED) thay vì xóa.`:`Tin "${N.title}" chưa có hồ sơ ứng tuyển và sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày). Bạn có chắc chắn?`,confirmLabel:A?"Chuyển sang Đã đóng":"Chuyển vào Thùng rác",variant:A?"primary":"danger"}))try{const L=await U.delete(`/employer/jobs/${encodeURIComponent(N.id)}`);H.success((L==null?void 0:L.message)||"Thao tác thành công."),f()}catch(L){H.error((L==null?void 0:L.message)||"Không thể xóa tin tuyển dụng.")}},j=N=>{var A;u=((A=N.target)==null?void 0:A.value)||"",S()},I=N=>{var A;l=((A=N.target)==null?void 0:A.value)||"ALL",S()};m==null||m.addEventListener("input",j),d==null||d.addEventListener("change",I);const K=ee($,"click","[data-emp-job-action], [data-emp-job-nav], [data-action]",(N,A)=>{const B=A.getAttribute("data-emp-job-nav");if(B){a(B);return}const L=A.getAttribute("data-action");if(L==="table-retry"){f();return}if(L==="create-job-empty"){at({categories:i,onSaved:()=>f()});return}const R=A.getAttribute("data-emp-job-action");if(R==="create"){if(r!=="VERIFIED"){H.warning("Hồ sơ doanh nghiệp chưa được xác minh. Vui lòng chờ Quản trị viên duyệt.");return}at({categories:i,onSaved:()=>f()});return}const F=Number(A.getAttribute("data-job-id")),P=o.find(q=>q.id===F);if(P){if(R==="preview"){Ze(P.id);return}if(R==="edit"){at({job:P,categories:i,onSaved:()=>f()});return}if(R==="submit-review"){E(P);return}if(R==="close"){C(P);return}R==="delete"&&J(P)}});return p(),f(),()=>{n=!0,m==null||m.removeEventListener("input",j),d==null||d.removeEventListener("change",I),K(),b()}}const Kt=[{value:"REVIEWING",label:"Đang xem xét (REVIEWING)"},{value:"ACCEPTED",label:"Hồ sơ phù hợp (ACCEPTED)"},{value:"INTERVIEW",label:"Hẹn phỏng vấn (INTERVIEW)"},{value:"REJECTED",label:"Từ chối hồ sơ (REJECTED)"}];function On(e,{onUpdated:a}={}){const n=e.status==="WITHDRAWN",o=Kt.some(d=>d.value===e.status)?e.status:"REVIEWING",i=e.cvSnapshot||{};let r=null;const u=new ue({title:`Xử lý hồ sơ — ${e.seekerName||"Ứng viên"}`,size:"lg",content:`
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <strong style="font-size: 1rem;">${t(e.seekerName||"Ứng viên")}</strong>
                  ${dt(e.status)}
                </div>
                <div class="text-sm text-muted mt-1">
                  Vị trí: <strong style="color: var(--tx);">${t(e.jobTitle)}</strong>
                </div>
                <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                  ${e.seekerEmail?`<span class="inline-flex items-center gap-1">${g("mail","icon-sm")}<span>${t(e.seekerEmail)}</span></span>`:""}
                  ${e.seekerPhone?`<span class="inline-flex items-center gap-1">${g("phone","icon-sm")}<span>${t(e.seekerPhone)}</span></span>`:""}
                  <span class="inline-flex items-center gap-1">${g("clock","icon-sm")}<span>Nộp lúc: ${t(Se(e.createdAt))}</span></span>
                </div>
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-ats-action="view-cv">
                ${g(i.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                <span>${i.cvType==="UPLOAD"?"Tải tệp CV snapshot":"Xem CV snapshot (A4)"}</span>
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

        ${Lt(e.interviewTime,e.interviewLocation)}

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
                    ${Kt.map(d=>`<option value="${t(d.value)}"${d.value===o?" selected":""}>${t(d.label)}</option>`).join("")}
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
                      value="${t(Sn(e.interviewTime))}"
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
            ${Ea(e.histories)}
          </div>
        </div>
      </div>
    `,footer:n?'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>':"",onClose:()=>{r&&r()}}).open(),l=u.dialogEl;if(!l)return;r=ee(l,"click",'[data-ats-action="view-cv"]',()=>{Ct(e.cvSnapshot)});const k=l.querySelector("#ats-status-form"),w=l.querySelector("#ats-status"),$=l.querySelector("#ats-interview-fields"),b=l.querySelector("#ats-feedback-req"),x=l.querySelector("#ats-form-alert"),v=l.querySelector("[data-ats-submit]"),m=()=>{const d=(w==null?void 0:w.value)||"";$==null||$.classList.toggle("hidden",d!=="INTERVIEW"),b==null||b.classList.toggle("hidden",d!=="REJECTED")};w==null||w.addEventListener("change",()=>{me(k),m()}),k==null||k.addEventListener("submit",async d=>{var f,E,C,J,j,I;d.preventDefault(),me(k),x&&(x.className="hidden",x.textContent="");const y=(w==null?void 0:w.value)||"",c=((E=(f=k.querySelector("#ats-interview-time"))==null?void 0:f.value)==null?void 0:E.trim())||"",p=((J=(C=k.querySelector("#ats-interview-location"))==null?void 0:C.value)==null?void 0:J.trim())||"",h=((I=(j=k.querySelector("#ats-feedback"))==null?void 0:j.value)==null?void 0:I.trim())||"",T={};if(y==="INTERVIEW"&&(c||(T.interviewTime="Vui lòng chọn thời gian phỏng vấn."),p||(T.interviewLocation="Vui lòng nhập địa điểm hoặc link phỏng vấn.")),y==="REJECTED"&&!h&&(T.employerFeedback="Vui lòng nhập lý do/phản hồi khi từ chối ứng viên."),Object.keys(T).length>0){se(k,T);return}const S={status:y,employerFeedback:h||null,interviewTime:y==="INTERVIEW"&&c?c:null,interviewLocation:y==="INTERVIEW"?p:null};te(v,!0,"Đang cập nhật...");try{const K=await U.patch(`/employer/applications/${e.id}/status`,S);H.success("Đã cập nhật trạng thái hồ sơ và gửi thông báo cho ứng viên."),u.close(),typeof a=="function"&&a(K==null?void 0:K.data)}catch(K){K instanceof be&&K.fieldErrors&&Object.keys(K.fieldErrors).length>0?se(k,K.fieldErrors):x&&(x.className="form-alert form-alert-error mb-3",x.textContent=(K==null?void 0:K.message)||"Không thể cập nhật trạng thái hồ sơ.")}finally{te(v,!1)}})}function Bn({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=ke(e,{workspaceType:V.EMPLOYER,pageTitle:"Hồ sơ Ứng viên (ATS)",activePath:"/employer/candidates",onNavigate:f=>a(f),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
              ${kt.map(f=>`<option value="${t(f)}">${t(Ke[f].label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="ats-table-wrap">
        ${_(5)}
      </div>
    `}),i=G("#ats-kpi-grid",n),r=G("#ats-search-input",n),u=G("#ats-job-filter",n),l=G("#ats-status-filter",n),k=G("#ats-table-wrap",n);let w=[],$=[],b="",x="",v="";const m=()=>{if(!i)return;const f=$.length,E=$.filter(I=>I.status==="SUBMITTED"||I.status==="REVIEWING").length,C=$.filter(I=>I.status==="INTERVIEW").length,J=$.filter(I=>I.status==="ACCEPTED").length,j=[{label:"Tổng hồ sơ",value:f,iconName:"users"},{label:"Chờ xử lý / Xem xét",value:E,iconName:"clock"},{label:"Đã hẹn phỏng vấn",value:C,iconName:"calendar"},{label:"Đánh giá phù hợp",value:J,iconName:"checkCircle"}];i.innerHTML=j.map(I=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${t(I.label)}</span>
            <span class="stat-card-icon">${g(I.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${t(I.value)}</div>
        </div>
      `).join("")},d=()=>{if(!k)return;const f=b.trim().toLowerCase(),E=$.filter(C=>f?(C.seekerName||"").toLowerCase().includes(f)||(C.seekerEmail||"").toLowerCase().includes(f)||(C.cvTitle||"").toLowerCase().includes(f)||(C.jobTitle||"").toLowerCase().includes(f):!0);De(k,{columns:[{key:"seekerName",label:"Ứng viên",render:C=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${t(C.seekerName||"Ứng viên")}</div>
              <div class="text-xs text-muted">${t(C.seekerEmail||"")} ${C.seekerPhone?`· ${t(C.seekerPhone)}`:""}</div>
            </div>
          `},{key:"jobTitle",label:"Vị trí ứng tuyển",render:C=>`
            <div>
              <div class="font-medium">${t(C.jobTitle)}</div>
              <div class="text-xs text-muted">CV: ${t(C.cvTitle||"CV ứng tuyển")}</div>
            </div>
          `},{key:"createdAt",label:"Ngày nộp",render:C=>`<span class="text-sm text-muted">${t(Se(C.createdAt))}</span>`},{key:"status",label:"Trạng thái",render:C=>`
            <div class="flex-col gap-1">
              ${dt(C.status)}
              ${C.status==="INTERVIEW"&&C.interviewTime?`<span class="text-xs text-muted">${t(Se(C.interviewTime))}</span>`:""}
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:C=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-soft btn-sm"
                data-cand-action="view-cv"
                data-id="${t(C.id)}"
              >
                ${g(C.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                <span>Xem CV</span>
              </button>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-cand-action="process"
                data-id="${t(C.id)}"
              >
                ${g("edit","icon-sm")}
                <span>Xử lý</span>
              </button>
            </div>
          `}],rows:E,emptyTitle:"Chưa có hồ sơ ứng tuyển nào",emptyDescription:x||v||f?"Không tìm thấy hồ sơ nào khớp bộ lọc hiện tại.":"Khi ứng viên nộp hồ sơ vào các tin tuyển dụng của bạn, danh sách sẽ hiển thị tại đây."})},y=async()=>{k&&(k.innerHTML=_(5));try{const f=new URLSearchParams;x&&f.set("jobId",x),v&&f.set("status",v);const E=f.toString()?`?${f.toString()}`:"",C=await U.get(`/employer/applications${E}`);$=Array.isArray(C==null?void 0:C.data)?C.data:[],m(),d()}catch(f){k&&(k.innerHTML=le({title:"Không thể tải danh sách hồ sơ ứng viên",message:(f==null?void 0:f.message)||"Vui lòng thử lại sau.",retryAttr:'data-cand-action="refresh"'}))}},c=async()=>{try{const f=await U.get("/employer/jobs");w=Array.isArray(f==null?void 0:f.data)?f.data:[],u&&(u.innerHTML=['<option value="">Tất cả tin tuyển dụng</option>',...w.map(E=>`<option value="${t(E.id)}">${t(E.title)} (${t(E.applicationCount??0)})</option>`)].join(""))}catch{}},p=()=>{b=(r==null?void 0:r.value)||"",d()},h=()=>{x=(u==null?void 0:u.value)||"",y()},T=()=>{v=(l==null?void 0:l.value)||"",y()};r==null||r.addEventListener("input",p),u==null||u.addEventListener("change",h),l==null||l.addEventListener("change",T);const S=ee(n,"click","[data-cand-action]",(f,E)=>{const C=E.getAttribute("data-cand-action");if(C==="refresh"){y();return}const J=E.getAttribute("data-id"),j=$.find(I=>String(I.id)===String(J));if(j){if(C==="view-cv"){Ct(j.cvSnapshot);return}C==="process"&&On(j,{onUpdated:()=>y()})}});return c(),y(),()=>{r==null||r.removeEventListener("input",p),u==null||u.removeEventListener("change",h),l==null||l.removeEventListener("change",T),S(),o()}}function Un(e){return e?e.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function jn(e){var r,u,l,k;const a=Array.isArray((r=e.content)==null?void 0:r.skills)?e.content.skills.slice(0,6):[],n=((u=e.content)==null?void 0:u.headline)||e.title,o=e.cvType==="UPLOAD",i=we((l=e.content)==null?void 0:l.avatarUrl)||we(e.seekerAvatarUrl);return`
    <article class="card talent-card" data-talent-cv-id="${t(e.cvId)}">
      <div class="card-body flex-col gap-3">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3" style="min-width: 0;">
            <span class="talent-avatar">
              ${i?`<img src="${t(i)}" alt="${t(e.seekerName)}" />`:t(Un(e.seekerName))}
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

        ${(k=e.content)!=null&&k.objective?`<p class="text-sm text-muted talent-summary">${t(e.content.objective)}</p>`:""}

        ${a.length>0?`
          <div class="flex items-center gap-1 flex-wrap">
            ${a.map(w=>`<span class="job-meta-pill">${t(w.name)} ${Number.isFinite(Number(w.level))?`(${t(w.level)}%)`:""}</span>`).join("")}
          </div>
        `:""}

        <div class="flex items-center gap-3 flex-wrap text-xs text-muted">
          ${e.seekerEmail?`<span class="inline-flex items-center gap-1">${g("mail","icon-sm")}<span>${t(e.seekerEmail)}</span></span>`:""}
          ${e.seekerPhone?`<span class="inline-flex items-center gap-1">${g("phone","icon-sm")}<span>${t(e.seekerPhone)}</span></span>`:""}
          ${e.seekerAddress?`<span class="inline-flex items-center gap-1">${g("mapPin","icon-sm")}<span>${t(e.seekerAddress)}</span></span>`:""}
        </div>

        <div class="flex items-center justify-between flex-wrap gap-2 pt-3" style="border-top: 1px solid var(--bd);">
          <span class="text-xs text-muted">Cập nhật: ${t(Se(e.updatedAt))}</span>
          ${o?we(e.fileUrl)?`<a
                    href="${t(we(e.fileUrl))}"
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
  `}function Fn({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=ke(e,{workspaceType:V.EMPLOYER,pageTitle:"Kho CV Công khai",activePath:"/employer/talents",onNavigate:m=>a(m),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
    `}),i=G("#talent-search-form",n),r=G("#talent-keyword",n),u=G("#talent-type-filter",n),l=G("#talent-grid-wrap",n);let k=[];const w=()=>{if(l){if(k.length===0){l.innerHTML=Te({iconName:"users",title:"Chưa tìm thấy CV công khai phù hợp",description:"Hãy thử từ khóa rộng hơn hoặc đặt lại bộ lọc để xem toàn bộ ứng viên đang tìm việc."});return}l.innerHTML=`
      <div class="text-xs text-muted mb-3">Tìm thấy <strong>${t(k.length)}</strong> hồ sơ ứng viên công khai.</div>
      <div class="talent-grid">
        ${k.map(jn).join("")}
      </div>
    `}},$=async()=>{var m;l&&(l.innerHTML=_(4));try{const d=new URLSearchParams,y=((m=r==null?void 0:r.value)==null?void 0:m.trim())||"",c=(u==null?void 0:u.value)||"";y&&d.set("keyword",y),c&&d.set("cvType",c);const p=d.toString()?`?${d.toString()}`:"",h=await U.get(`/employer/talents${p}`);k=Array.isArray(h==null?void 0:h.data)?h.data:[],w()}catch(d){l&&(l.innerHTML=le({title:"Không thể tải Kho CV công khai",message:(d==null?void 0:d.message)||"Vui lòng thử lại sau.",retryAttr:'data-talent-action="retry"'}))}},b=m=>{m.preventDefault(),$()},x=()=>$();i==null||i.addEventListener("submit",b),u==null||u.addEventListener("change",x);const v=ee(n,"click","[data-talent-action]",(m,d)=>{const y=d.getAttribute("data-talent-action");if(y==="retry"){$();return}if(y==="reset"){r&&(r.value=""),u&&(u.value=""),$();return}if(y==="preview"){const c=d.getAttribute("data-cv-id"),p=k.find(h=>String(h.cvId)===String(c));p&&Tt({title:`${p.title} — ${p.seekerName}`,templateCode:p.templateCode||"t0",content:p.content||{}})}});return $(),()=>{i==null||i.removeEventListener("submit",b),u==null||u.removeEventListener("change",x),v(),o()}}const Gt={SEEKER:{label:"Ứng viên",cls:"badge-blue"},EMPLOYER:{label:"Nhà tuyển dụng",cls:"badge-amber"},ADMIN:{label:"Quản trị viên",cls:"badge-slate"}};function Jn(e){const a=Gt[e]||{label:e,cls:"badge-slate"},n=Gt[e]?Ve(e):a.label;return`<span class="badge ${t(a.cls)}">${t(n)}</span>`}function Kn(e){return e==="LOCKED"?`<span class="badge badge-red">${t(s("adminUsers.statusLocked"))}</span>`:`<span class="badge badge-green">${t(s("adminUsers.statusActive"))}</span>`}function Gn(e){if(!e)return"";const a=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(e));if(!a)return String(e);const[,n,o,i]=a;return Ee()==="en"?`${o}/${i}/${n}`:`${i}/${o}/${n}`}function Wn(e,{onSaved:a}={}){var b,x,v;const n=e.role==="EMPLOYER",o=e.role==="SEEKER",i=new Date().toLocaleDateString("en-CA"),r=e.gender||"",u=e.dob?String(e.dob).slice(0,10):"",l=new ue({title:s("adminUsers.editModalTitle",{username:e.username}),size:"md",content:`
      <div id="admin-edit-user-alert" class="hidden"></div>
      <form id="admin-edit-user-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="au-email">${t(s("adminUsers.emailLabel"))} <span class="required">*</span></label>
            <input type="email" id="au-email" name="email" class="form-control" value="${t(e.email||"")}" required />
            <div class="form-error hidden" data-error-for="email"></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="au-phone">${t(s("adminUsers.phoneLabel"))} <span class="required">*</span></label>
            <input type="text" id="au-phone" name="phone" class="form-control" value="${t(e.phone||"")}" required />
            <div class="form-error hidden" data-error-for="phone"></div>
          </div>
        </div>

        ${o?`
          <div class="form-group">
            <label class="form-label" for="au-fullname">${t(s("adminUsers.fullNameLabel"))}</label>
            <input type="text" id="au-fullname" name="fullName" class="form-control" value="${t(e.fullName||"")}" />
            <div class="form-error hidden" data-error-for="fullName"></div>
          </div>
        `:""}

        ${n?`
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="au-company">${t(s("adminUsers.companyNameLabel"))}</label>
              <input type="text" id="au-company" name="companyName" class="form-control" value="${t(e.companyName||"")}" />
              <div class="form-error hidden" data-error-for="companyName"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-rep">${t(s("adminUsers.representativeLabel"))}</label>
              <input type="text" id="au-rep" name="representative" class="form-control" value="${t(e.representative||"")}" />
              <div class="form-error hidden" data-error-for="representative"></div>
            </div>
          </div>
        `:""}

        ${n?`
          <div class="form-group">
            <label class="form-label" for="au-dob">${t(s("adminUsers.dobLabel"))}</label>
            <input type="date" id="au-dob" name="dob" class="form-control" max="${t(i)}" value="${t(u)}" />
            <div class="form-error hidden" data-error-for="dob"></div>
          </div>
        `:`
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="au-gender">${t(s("adminUsers.genderLabel"))}</label>
              <select id="au-gender" name="gender" class="form-select">
                <option value="">${t(s("adminUsers.genderPlaceholder"))}</option>
                <option value="Nam" ${r==="Nam"?"selected":""}>${t(Me("Nam"))}</option>
                <option value="Nữ" ${r==="Nữ"?"selected":""}>${t(Me("Nữ"))}</option>
                <option value="Khác" ${r==="Khác"?"selected":""}>${t(Me("Khác"))}</option>
              </select>
              <div class="form-error hidden" data-error-for="gender"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-dob">${t(s("adminUsers.dobLabel"))}</label>
              <input type="date" id="au-dob" name="dob" class="form-control" max="${t(i)}" value="${t(u)}" />
              <div class="form-error hidden" data-error-for="dob"></div>
            </div>
          </div>
        `}

        <div class="form-group">
          <label class="form-label" for="au-address">${t(s("adminUsers.addressLabel"))}</label>
          <input type="text" id="au-address" name="address" class="form-control" value="${t(e.address||"")}" />
          <div class="form-error hidden" data-error-for="address"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="au-reason">${t(s("adminUsers.reasonLabel"))}</label>
          <input type="text" id="au-reason" name="reason" class="form-control" placeholder="${t(s("adminUsers.reasonPlaceholder"))}" />
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary btn-sm" data-modal-close>${t(s("common.cancel"))}</button>
          <button type="submit" class="btn btn-primary btn-sm" data-au-submit>
            ${g("save","icon-sm")}
            <span>${t(s("common.saveChanges"))}</span>
          </button>
        </div>
      </form>
    `}).open(),k=(b=l.dialogEl)==null?void 0:b.querySelector("#admin-edit-user-form"),w=(x=l.dialogEl)==null?void 0:x.querySelector("#admin-edit-user-alert"),$=(v=l.dialogEl)==null?void 0:v.querySelector("[data-au-submit]");k==null||k.addEventListener("submit",async m=>{var S,f,E,C,J,j,I,K,D,N,A,B,L,R,F,P,q,X;m.preventDefault(),me(k),w&&(w.className="hidden",w.textContent="");const d=((f=(S=k.querySelector("#au-email"))==null?void 0:S.value)==null?void 0:f.trim())||"",y=((C=(E=k.querySelector("#au-phone"))==null?void 0:E.value)==null?void 0:C.trim())||"",c=((j=(J=k.querySelector("#au-gender"))==null?void 0:J.value)==null?void 0:j.trim())||"",p=((K=(I=k.querySelector("#au-dob"))==null?void 0:I.value)==null?void 0:K.trim())||"",h={};if(d||(h.email=s("adminUsers.emailRequired")),y||(h.phone=s("adminUsers.phoneRequired")),p&&p>=i&&(h.dob=s("adminUsers.dobPastError")),Object.keys(h).length>0){se(k,h);return}const T={email:d,phone:y,dob:p||null,gender:n?null:c||null,fullName:((N=(D=k.querySelector("#au-fullname"))==null?void 0:D.value)==null?void 0:N.trim())??null,companyName:((B=(A=k.querySelector("#au-company"))==null?void 0:A.value)==null?void 0:B.trim())??null,representative:((R=(L=k.querySelector("#au-rep"))==null?void 0:L.value)==null?void 0:R.trim())??null,address:((P=(F=k.querySelector("#au-address"))==null?void 0:F.value)==null?void 0:P.trim())??null,reason:((X=(q=k.querySelector("#au-reason"))==null?void 0:q.value)==null?void 0:X.trim())||null};te($,!0,s("common.saving"));try{await U.put(`/admin/users/${e.id}`,T),H.success(s("adminUsers.updateSuccess")),l.close(),typeof a=="function"&&a()}catch(z){z instanceof be&&z.errors&&Object.keys(z.errors).length>0?se(k,z.errors):w&&(w.className="form-alert form-alert-error mb-3",w.textContent=(z==null?void 0:z.message)||s("adminUsers.updateError"))}finally{te($,!1)}})}function zn({appRoot:e,navigate:a}){const n=ne().user,{mainEl:o,cleanup:i}=ke(e,{workspaceType:V.ADMIN,pageTitle:s("adminUsers.pageTitle"),activePath:"/admin/users",onNavigate:d=>a(d),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
      <section class="page-header">
        <div>
          <h1>${t(s("adminUsers.pageTitle"))}</h1>
          <p class="page-header-subtitle">
            ${t(s("adminUsers.subtitle"))}
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-users-action="refresh">
          ${g("refreshCw","icon-sm")}
          <span>${t(s("common.refresh"))}</span>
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
                placeholder="${t(s("adminUsers.searchPlaceholder"))}"
              />
            </div>
            <select id="admin-users-role" class="form-select ats-filter-select">
              <option value="">${t(s("adminUsers.allRoles"))}</option>
              <option value="SEEKER">${t(Ve("SEEKER"))} (SEEKER)</option>
              <option value="EMPLOYER">${t(Ve("EMPLOYER"))} (EMPLOYER)</option>
              <option value="ADMIN">${t(Ve("ADMIN"))} (ADMIN)</option>
            </select>
            <select id="admin-users-status" class="form-select ats-filter-select">
              <option value="">${t(s("adminUsers.allStatuses"))}</option>
              <option value="ACTIVE">${t(s("adminUsers.statusActive"))}</option>
              <option value="LOCKED">${t(s("adminUsers.statusLocked"))}</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-users-table">
        ${_(5)}
      </div>
    `}),r=G("#admin-users-search",o),u=G("#admin-users-role",o),l=G("#admin-users-status",o),k=G("#admin-users-table",o);let w=[];const $=()=>{k&&De(k,{columns:[{key:"username",label:s("adminUsers.colAccount"),render:d=>{const y=[];return d.role!=="EMPLOYER"&&d.gender&&y.push(`${s("adminUsers.genderLabel")}: ${Me(d.gender)}`),d.dob&&y.push(`${s("adminUsers.dobLabel")}: ${Gn(d.dob)}`),`
            <div>
              <div class="font-semibold" style="color: var(--tx);">
                ${t(d.fullName||d.companyName||d.username)}
              </div>
              <div class="text-xs text-muted">@${t(d.username)} · ${t(d.email)} · ${t(d.phone)}</div>
              ${y.length>0?`<div class="text-xs text-muted">${t(y.join(" · "))}</div>`:""}
            </div>
          `}},{key:"role",label:"Vai trò",render:d=>Jn(d.role)},{key:"status",label:"Trạng thái",render:d=>Kn(d.status)},{key:"createdAt",label:"Ngày tạo",render:d=>`<span class="text-sm text-muted">${t(Se(d.createdAt))}</span>`},{key:"actions",label:"Thao tác",align:"right",render:d=>{const y=n&&String(n.id)===String(d.id),c=d.status==="LOCKED";return`
              <div class="flex items-center justify-end gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-users-action="edit" data-id="${t(d.id)}">
                  ${g("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${y?'<span class="badge badge-slate">Đang đăng nhập</span>':`
                  <button
                    type="button"
                    class="btn ${c?"btn-secondary":"btn-danger"} btn-sm"
                    data-users-action="toggle-lock"
                    data-id="${t(d.id)}"
                  >
                    ${g("lock","icon-sm")}
                    <span>${c?"Mở khóa":"Khóa"}</span>
                  </button>
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm"
                    data-users-action="delete"
                    data-id="${t(d.id)}"
                    title="Xóa mềm vào Thùng rác"
                  >
                    ${g("trash","icon-sm")}
                  </button>
                `}
              </div>
            `}}],rows:w,emptyTitle:"Không tìm thấy tài khoản nào",emptyDescription:"Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái."})},b=async()=>{var d;k&&(k.innerHTML=_(5));try{const y=new URLSearchParams,c=((d=r==null?void 0:r.value)==null?void 0:d.trim())||"",p=(u==null?void 0:u.value)||"",h=(l==null?void 0:l.value)||"";c&&y.set("keyword",c),p&&y.set("role",p),h&&y.set("status",h);const T=y.toString()?`?${y.toString()}`:"",S=await U.get(`/admin/users${T}`);w=Array.isArray(S==null?void 0:S.data)?S.data:[],$()}catch(y){k&&(k.innerHTML=le({title:"Không thể tải danh sách người dùng",message:(y==null?void 0:y.message)||"Vui lòng thử lại sau.",retryAttr:'data-users-action="refresh"'}))}};let x=null;const v=()=>{clearTimeout(x),x=setTimeout(b,250)};r==null||r.addEventListener("input",v),u==null||u.addEventListener("change",b),l==null||l.addEventListener("change",b);const m=ee(o,"click","[data-users-action]",async(d,y)=>{const c=y.getAttribute("data-users-action");if(c==="refresh"){b();return}const p=y.getAttribute("data-id"),h=w.find(T=>String(T.id)===String(p));if(h){if(c==="edit"){Wn(h,{onSaved:b});return}if(c==="toggle-lock"){const T=h.status!=="LOCKED";let S=null;if(T){if(S=await lt({title:`Khóa tài khoản @${h.username}`,description:"Tài khoản bị khóa sẽ không thể đăng nhập và tin tuyển dụng liên quan sẽ ngừng hiển thị công khai.",label:"Lý do khóa tài khoản",confirmLabel:"Khóa tài khoản",variant:"danger"}),!S)return}else if(!await fe({title:`Mở khóa tài khoản @${h.username}`,message:"Cho phép tài khoản này đăng nhập và hoạt động trở lại?"}))return;try{await U.patch(`/admin/users/${h.id}/lock`,{locked:T,reason:S}),H.success(T?"Đã khóa tài khoản.":"Đã mở khóa tài khoản."),b()}catch(f){H.error((f==null?void 0:f.message)||"Không thể thay đổi trạng thái tài khoản.")}return}if(c==="delete")try{const T=await U.get(`/admin/users/${h.id}`),S=(T==null?void 0:T.data)||h,f=[];S.relatedJobsCount>0&&f.push(`${S.relatedJobsCount} tin tuyển dụng`),S.relatedApplicationsCount>0&&f.push(`${S.relatedApplicationsCount} hồ sơ ứng tuyển`),S.relatedCvsCount>0&&f.push(`${S.relatedCvsCount} CV`);const E=f.length>0?`Cảnh báo: Tài khoản này hiện có ${f.join(", ")} liên quan.`:"Tài khoản sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày trước khi xóa vĩnh viễn).";if(!await fe({title:`Xóa mềm tài khoản @${h.username}`,message:E,confirmText:"Chuyển vào Thùng rác",danger:!0}))return;const J=await U.delete(`/admin/users/${h.id}`);H.warning((J==null?void 0:J.message)||"Đã chuyển tài khoản vào Thùng rác."),b()}catch(T){H.error((T==null?void 0:T.message)||"Không thể xóa tài khoản.")}}});return b(),()=>{clearTimeout(x),r==null||r.removeEventListener("input",v),u==null||u.removeEventListener("change",b),l==null||l.removeEventListener("change",b),m(),i()}}const _n={PENDING:{label:"Chờ xác minh",cls:"badge-amber"},VERIFIED:{label:"Đã xác minh",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"}};function Xn(e){const a=_n[e]||{label:e||"Chưa rõ",cls:"badge-slate"};return`<span class="badge ${t(a.cls)}">${t(a.label)}</span>`}function Yn({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=ke(e,{workspaceType:V.ADMIN,pageTitle:"Quản lý Doanh nghiệp",activePath:"/admin/employers",onNavigate:d=>a(d),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
    `}),i=G("#admin-emp-kpi",n),r=G("#admin-emp-search",n),u=G("#admin-emp-verify",n),l=G("#admin-emp-table",n);let k=[];const w=()=>{if(!i)return;const d=[{label:"Tổng doanh nghiệp",value:k.length,iconName:"building"},{label:"Chờ xác minh",value:k.filter(y=>y.verificationStatus==="PENDING").length,iconName:"clock"},{label:"Đã xác minh",value:k.filter(y=>y.verificationStatus==="VERIFIED").length,iconName:"checkCircle"},{label:"Bị từ chối",value:k.filter(y=>y.verificationStatus==="REJECTED").length,iconName:"alertCircle"}];i.innerHTML=d.map(y=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${t(y.label)}</span>
            <span class="stat-card-icon">${g(y.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${t(y.value)}</div>
        </div>
      `).join("")},$=()=>{l&&De(l,{columns:[{key:"companyName",label:"Doanh nghiệp",render:d=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${t(d.companyName||d.username)}</div>
              <div class="text-xs text-muted">MST: <strong>${t(d.taxCode||"—")}</strong> · @${t(d.username)}</div>
            </div>
          `},{key:"contact",label:"Liên hệ & Đại diện",render:d=>`
            <div class="text-sm">
              <div>${t(d.representative||"—")}</div>
              <div class="text-xs text-muted">${t(d.email)} · ${t(d.phone)}</div>
            </div>
          `},{key:"verificationStatus",label:"Xác minh",render:d=>Xn(d.verificationStatus)},{key:"status",label:"Tài khoản",render:d=>d.status==="LOCKED"?'<span class="badge badge-red">Đã khóa</span>':'<span class="badge badge-green">Hoạt động</span>'},{key:"actions",label:"Thao tác",align:"right",render:d=>`
            <div class="flex items-center justify-end gap-2 flex-wrap">
              ${d.verificationStatus!=="VERIFIED"?`<button type="button" class="btn btn-primary btn-sm" data-emp-action="verify" data-id="${t(d.id)}">
                      ${g("checkCircle","icon-sm")}
                      <span>Xác minh</span>
                    </button>`:`<button type="button" class="btn btn-secondary btn-sm" data-emp-action="unverify" data-id="${t(d.id)}">
                      ${g("rotateCcw","icon-sm")}
                      <span>Hủy xác minh</span>
                    </button>`}
              ${d.verificationStatus!=="REJECTED"?`<button type="button" class="btn btn-danger btn-sm" data-emp-action="reject" data-id="${t(d.id)}">
                      <span>Từ chối</span>
                    </button>`:""}
            </div>
          `}],rows:k,emptyTitle:"Không có doanh nghiệp nào",emptyDescription:"Không tìm thấy nhà tuyển dụng khớp với tiêu chí lọc hiện tại."})},b=async()=>{var d;l&&(l.innerHTML=_(5));try{const y=new URLSearchParams({role:"EMPLOYER"}),c=((d=r==null?void 0:r.value)==null?void 0:d.trim())||"",p=(u==null?void 0:u.value)||"";c&&y.set("keyword",c),p&&y.set("verificationStatus",p);const h=await U.get(`/admin/users?${y.toString()}`);k=Array.isArray(h==null?void 0:h.data)?h.data:[],w(),$()}catch(y){l&&(l.innerHTML=le({title:"Không thể tải danh sách doanh nghiệp",message:(y==null?void 0:y.message)||"Vui lòng thử lại sau.",retryAttr:'data-emp-action="refresh"'}))}};let x=null;const v=()=>{clearTimeout(x),x=setTimeout(b,250)};r==null||r.addEventListener("input",v),u==null||u.addEventListener("change",b);const m=ee(n,"click","[data-emp-action]",async(d,y)=>{const c=y.getAttribute("data-emp-action");if(c==="refresh"){b();return}const p=y.getAttribute("data-id"),h=k.find(T=>String(T.id)===String(p));if(h){if(c==="verify"){if(!await fe({title:`Xác minh doanh nghiệp "${h.companyName||h.username}"`,message:`Xác nhận Mã số thuế ${h.taxCode||"—"} hợp lệ và cấp quyền đăng tin tuyển dụng?`}))return;try{await U.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"VERIFIED",reason:"Đã đối chiếu thông tin doanh nghiệp hợp lệ."}),H.success("Đã xác minh doanh nghiệp và gửi thông báo cho NTD."),b()}catch(S){H.error((S==null?void 0:S.message)||"Không thể xác minh doanh nghiệp.")}return}if(c==="unverify"){const T=await lt({title:`Hủy xác minh "${h.companyName||h.username}"`,description:"Doanh nghiệp sẽ chuyển về trạng thái Chờ xác minh và tạm ngừng quyền đăng tin mới.",label:"Lý do hủy xác minh",confirmLabel:"Hủy xác minh",variant:"danger"});if(!T)return;try{await U.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"PENDING",reason:T}),H.success("Đã đặt lại trạng thái Chờ xác minh."),b()}catch(S){H.error((S==null?void 0:S.message)||"Không thể cập nhật trạng thái xác minh.")}return}if(c==="reject"){const T=await lt({title:`Từ chối xác minh "${h.companyName||h.username}"`,description:"Vui lòng nêu rõ lý do để doanh nghiệp cập nhật lại thông tin.",label:"Lý do từ chối",confirmLabel:"Từ chối xác minh",variant:"danger"});if(!T)return;try{await U.patch(`/admin/users/${h.id}/verify`,{verificationStatus:"REJECTED",reason:T}),H.success("Đã từ chối xác minh doanh nghiệp và gửi thông báo."),b()}catch(S){H.error((S==null?void 0:S.message)||"Không thể từ chối xác minh.")}}}});return b(),()=>{clearTimeout(x),r==null||r.removeEventListener("input",v),u==null||u.removeEventListener("change",b),m(),o()}}const La={PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"},DRAFT:{label:"Bản nháp",cls:"badge-slate"}},Qn=["ALL","PENDING","APPROVED","REJECTED","HIDDEN","CLOSED","DRAFT"];function Ca(e){const a=La[e]||{label:e,cls:"badge-slate"};return`<span class="badge ${t(a.cls)}">${t(a.label)}</span>`}function Zn(e){new ue({title:`Chi tiết tin tuyển dụng — #${e.id}`,size:"lg",content:`
      <div class="flex-col gap-4">
        <div class="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h3 style="margin: 0; font-size: 1.1rem;">${t(e.title)}</h3>
            <div class="text-sm text-muted mt-1">
              ${t(e.companyName||"Doanh nghiệp")} · ${t(e.location)} · ${t(e.workType)} · ${t(e.level)}
            </div>
          </div>
          ${Ca(e.status)}
        </div>

        <div class="flex items-center gap-3 flex-wrap text-sm">
          <span class="job-meta-pill">${t(Le(e.salaryMin,e.salaryMax))}</span>
          ${e.industryName?`<span class="job-meta-pill">${t(e.industryName)}</span>`:""}
          <span class="job-meta-pill">Số lượng: ${t(e.quantity)}</span>
          <span class="job-meta-pill">Hạn nộp: ${t(ve(e.deadline))}</span>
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
    `,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>'}).open()}function es({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=ke(e,{workspaceType:V.ADMIN,pageTitle:"Kiểm duyệt Tin tuyển dụng",activePath:"/admin/moderation",onNavigate:v=>a(v),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
    `}),i=G("#admin-mod-pills",n),r=G("#admin-mod-search",n),u=G("#admin-mod-table",n);let l=[],k="ALL";const w=()=>{i&&(i.innerHTML=Qn.map(v=>{var y;const m=v==="ALL"?l.length:l.filter(c=>c.status===v).length,d=v==="ALL"?"Tất cả":((y=La[v])==null?void 0:y.label)||v;return`
        <button
          type="button"
          class="status-pill ${k===v?"is-active":""}"
          data-mod-pill="${t(v)}"
        >
          <span>${t(d)}</span>
          <span class="status-pill-count">${t(m)}</span>
        </button>
      `}).join(""))},$=()=>{if(!u)return;const v=((r==null?void 0:r.value)||"").trim().toLowerCase(),m=l.filter(d=>k!=="ALL"&&d.status!==k?!1:v?(d.title||"").toLowerCase().includes(v)||(d.companyName||"").toLowerCase().includes(v)||(d.location||"").toLowerCase().includes(v)||(d.industryName||"").toLowerCase().includes(v):!0);De(u,{columns:[{key:"title",label:"Tin tuyển dụng",render:d=>`
            <div>
              <button type="button" class="job-card-title-btn" data-mod-action="inspect" data-id="${t(d.id)}">
                ${t(d.title)}
              </button>
              <div class="text-xs text-muted mt-1">
                ${t(d.companyName||"Doanh nghiệp")} · ${t(d.location)} · ${t(Le(d.salaryMin,d.salaryMax))}
              </div>
              ${d.moderationReason?`<div class="emp-moderation-reason mt-1">${g("alertCircle","icon-sm")}<span>${t(d.moderationReason)}</span></div>`:""}
            </div>
          `},{key:"status",label:"Trạng thái",render:d=>Ca(d.status)},{key:"metrics",label:"Hạn nộp / Lượt xem",render:d=>`
            <div class="text-xs text-muted">
              <div>Hạn: <strong style="color: var(--tx);">${t(ve(d.deadline))}</strong></div>
              <div>${t(d.viewCount)} xem · ${t(d.applicationCount)} hồ sơ</div>
            </div>
          `},{key:"actions",label:"Kiểm duyệt",align:"right",render:d=>`
            <div class="flex items-center justify-end gap-2 flex-wrap">
              <button type="button" class="btn btn-ghost btn-sm" data-mod-action="inspect" data-id="${t(d.id)}" title="Xem chi tiết">
                ${g("eye","icon-sm")}
              </button>
              ${d.status==="PENDING"||d.status==="REJECTED"?`<button type="button" class="btn btn-primary btn-sm" data-mod-action="approve" data-id="${t(d.id)}">
                      ${g("checkCircle","icon-sm")}
                      <span>Duyệt</span>
                    </button>`:""}
              ${d.status==="PENDING"?`<button type="button" class="btn btn-danger btn-sm" data-mod-action="reject" data-id="${t(d.id)}">
                      <span>Từ chối</span>
                    </button>`:""}
              ${d.status==="APPROVED"?`<button type="button" class="btn btn-danger btn-sm" data-mod-action="hide" data-id="${t(d.id)}">
                      <span>Ẩn tin</span>
                    </button>`:""}
              ${d.status==="HIDDEN"?`<button type="button" class="btn btn-primary btn-sm" data-mod-action="unhide" data-id="${t(d.id)}">
                      <span>Hiện lại</span>
                    </button>`:""}
            </div>
          `}],rows:m,emptyTitle:"Không có tin tuyển dụng nào",emptyDescription:"Chưa có tin tuyển dụng nào khớp trạng thái hoặc từ khóa tìm kiếm."})},b=async()=>{u&&(u.innerHTML=_(5));try{const v=await U.get("/admin/jobs");l=Array.isArray(v==null?void 0:v.data)?v.data:[],w(),$()}catch(v){u&&(u.innerHTML=le({title:"Không thể tải danh sách tin tuyển dụng",message:(v==null?void 0:v.message)||"Vui lòng thử lại sau.",retryAttr:'data-mod-action="refresh"'}))}};r==null||r.addEventListener("input",$);const x=ee(n,"click","[data-mod-pill], [data-mod-action]",async(v,m)=>{const d=m.getAttribute("data-mod-pill");if(d){k=d,w(),$();return}const y=m.getAttribute("data-mod-action");if(y==="refresh"){b();return}const c=m.getAttribute("data-id"),p=l.find(h=>String(h.id)===String(c));if(p){if(y==="inspect"){Zn(p);return}if(y==="approve"){if(!await fe({title:"Phê duyệt tin tuyển dụng",message:`Duyệt và cho phép hiển thị công khai tin "${p.title}"?`}))return;try{await U.patch(`/admin/jobs/${p.id}/moderate`,{action:"APPROVE"}),H.success("Đã duyệt tin tuyển dụng và thông báo cho NTD."),b()}catch(T){H.error((T==null?void 0:T.message)||"Không thể duyệt tin.")}return}if(y==="unhide"){if(!await fe({title:"Hiển thị lại tin tuyển dụng",message:`Mở hiển thị công khai trở lại cho tin "${p.title}"?`}))return;try{await U.patch(`/admin/jobs/${p.id}/moderate`,{action:"UNHIDE"}),H.success("Đã mở hiển thị lại tin tuyển dụng."),b()}catch(T){H.error((T==null?void 0:T.message)||"Không thể mở hiển thị lại tin.")}return}if(y==="reject"||y==="hide"){const h=y==="reject",T=await lt({title:h?"Từ chối tin tuyển dụng":"Ẩn tin tuyển dụng",description:`Vui lòng nhập lý do rõ ràng cho tin "${p.title}". Lý do sẽ được gửi tới Nhà tuyển dụng và lưu vào Audit Log.`,label:h?"Lý do từ chối":"Lý do ẩn tin",confirmLabel:h?"Xác nhận từ chối":"Xác nhận ẩn tin",variant:"danger"});if(!T)return;try{await U.patch(`/admin/jobs/${p.id}/moderate`,{action:h?"REJECT":"HIDE",reason:T}),H.success(h?"Đã từ chối tin tuyển dụng.":"Đã ẩn tin tuyển dụng."),b()}catch(S){H.error((S==null?void 0:S.message)||"Không thể thực hiện thao tác kiểm duyệt.")}}}});return b(),()=>{r==null||r.removeEventListener("input",$),x(),o()}}const At=[{value:"INDUSTRY",label:"Ngành nghề",cls:"badge-blue"},{value:"LOCATION",label:"Địa điểm",cls:"badge-green"},{value:"WORK_TYPE",label:"Hình thức làm việc",cls:"badge-amber"},{value:"LEVEL",label:"Cấp bậc",cls:"badge-slate"}];function ts(e){const a=At.find(n=>n.value===e)||{label:e,cls:"badge-slate"};return`<span class="badge ${t(a.cls)}">${t(a.label)}</span>`}function Wt({category:e=null,onSaved:a}={}){var l,k,w;const n=!!e,o=new ue({title:n?"Chỉnh sửa Danh mục":"Thêm Danh mục mới",size:"sm",content:`
      <div id="cat-form-alert" class="hidden"></div>
      <form id="admin-cat-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="cat-type">Nhóm danh mục <span class="required">*</span></label>
          <select id="cat-type" name="type" class="form-select" required>
            ${At.map($=>`<option value="${t($.value)}"${((e==null?void 0:e.type)||"INDUSTRY")===$.value?" selected":""}>${t($.label)} (${t($.value)})</option>`).join("")}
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
    `}).open(),i=(l=o.dialogEl)==null?void 0:l.querySelector("#admin-cat-form"),r=(k=o.dialogEl)==null?void 0:k.querySelector("#cat-form-alert"),u=(w=o.dialogEl)==null?void 0:w.querySelector("[data-cat-submit]");i==null||i.addEventListener("submit",async $=>{var y,c,p,h,T,S;$.preventDefault(),me(i),r&&(r.className="hidden",r.textContent="");const b=((y=i.querySelector("#cat-type"))==null?void 0:y.value)||"",x=((p=(c=i.querySelector("#cat-name"))==null?void 0:c.value)==null?void 0:p.trim())||"",v=((T=(h=i.querySelector("#cat-slug"))==null?void 0:h.value)==null?void 0:T.trim())||"",m=!!((S=i.querySelector("#cat-active"))!=null&&S.checked);if(!x){se(i,{name:"Tên danh mục không được để trống."});return}const d={type:b,name:x,slug:v||null,active:m};te(u,!0,"Đang lưu...");try{n?(await U.put(`/admin/categories/${e.id}`,d),H.success("Đã cập nhật danh mục.")):(await U.post("/admin/categories",d),H.success("Đã thêm danh mục mới.")),o.close(),typeof a=="function"&&a()}catch(f){f instanceof be&&f.fieldErrors&&Object.keys(f.fieldErrors).length>0?se(i,f.fieldErrors):r&&(r.className="form-alert form-alert-error mb-3",r.textContent=(f==null?void 0:f.message)||"Không thể lưu danh mục.")}finally{te(u,!1)}})}function as({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=ke(e,{workspaceType:V.ADMIN,pageTitle:"Quản lý Danh mục động",activePath:"/admin/categories",onNavigate:v=>a(v),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
              ${At.map(v=>`<option value="${t(v.value)}">${t(v.label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="admin-cat-table">
        ${_(5)}
      </div>
    `}),i=G("#admin-cat-search",n),r=G("#admin-cat-type",n),u=G("#admin-cat-table",n);let l=[];const k=()=>{u&&De(u,{columns:[{key:"type",label:"Nhóm",render:v=>ts(v.type)},{key:"name",label:"Tên danh mục",render:v=>`<strong style="color: var(--tx);">${t(v.name)}</strong>`},{key:"slug",label:"Slug",render:v=>`<code class="text-xs">${t(v.slug)}</code>`},{key:"active",label:"Trạng thái",render:v=>v.active?'<span class="badge badge-green">Đang bật</span>':'<span class="badge badge-slate">Đang tắt</span>'},{key:"actions",label:"Thao tác",align:"right",render:v=>`
            <div class="flex items-center justify-end gap-2">
              <button type="button" class="btn btn-soft btn-sm" data-cat-action="edit" data-id="${t(v.id)}">
                ${g("edit","icon-sm")}
                <span>Sửa</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-cat-action="delete" data-id="${t(v.id)}" title="Xóa danh mục">
                ${g("trash","icon-sm")}
              </button>
            </div>
          `}],rows:l,emptyTitle:"Chưa có danh mục nào",emptyDescription:'Nhấn "Thêm danh mục" để bổ sung giá trị cho bộ lọc tìm kiếm.'})},w=async()=>{var v;u&&(u.innerHTML=_(5));try{const m=new URLSearchParams,d=((v=i==null?void 0:i.value)==null?void 0:v.trim())||"",y=(r==null?void 0:r.value)||"";d&&m.set("keyword",d),y&&m.set("type",y);const c=m.toString()?`?${m.toString()}`:"",p=await U.get(`/admin/categories${c}`);l=Array.isArray(p==null?void 0:p.data)?p.data:[],k()}catch(m){u&&(u.innerHTML=le({title:"Không thể tải danh sách danh mục",message:(m==null?void 0:m.message)||"Vui lòng thử lại sau.",retryAttr:'data-cat-action="retry"'}))}};let $=null;const b=()=>{clearTimeout($),$=setTimeout(w,250)};i==null||i.addEventListener("input",b),r==null||r.addEventListener("change",w);const x=ee(n,"click","[data-cat-action]",async(v,m)=>{const d=m.getAttribute("data-cat-action");if(d==="retry"){w();return}if(d==="create"){Wt({onSaved:w});return}const y=m.getAttribute("data-id"),c=l.find(p=>String(p.id)===String(y));if(c){if(d==="edit"){Wt({category:c,onSaved:w});return}if(d==="delete"){if(!await fe({title:`Xóa danh mục "${c.name}"`,message:"Bạn có chắc muốn xóa danh mục này khỏi hệ thống?"}))return;try{await U.delete(`/admin/categories/${c.id}`),H.success("Đã xóa danh mục."),w()}catch(h){H.error((h==null?void 0:h.message)||"Không thể xóa danh mục.")}}}});return w(),()=>{clearTimeout($),i==null||i.removeEventListener("input",b),r==null||r.removeEventListener("change",w),x(),o()}}const nt=["#1d4ed8","#059669","#d97706","#dc2626","#64748b","#334155"];function zt(e=[],a=[],{ariaLabel:n="Biểu đồ theo tháng"}={}){const o=Array.isArray(e)?e:[],i=Array.isArray(a)?a.filter(S=>S&&Array.isArray(S.values)):[];if(o.length===0||i.length===0)return`<p class="text-sm text-muted">${t(s("common.noData"))}</p>`;const r=760,u=270,l=42,k=16,w=20,$=36,b=r-l-k,x=u-w-$,v=i.flatMap(S=>S.values.map(f=>Number(f)||0)),m=Math.max(4,...v),d=Math.ceil(m/4)*4,y=b/o.length,c=Math.max(5,Math.min(15,y*.72/i.length)),p=[0,.25,.5,.75,1].map(S=>{const f=w+x*(1-S),E=Math.round(d*S);return`
        <line x1="${l}" y1="${f.toFixed(1)}" x2="${r-k}" y2="${f.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
        <text x="${l-8}" y="${(f+4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${E}</text>
      `}).join(""),h=o.map((S,f)=>{const E=l+y*f+(y-c*i.length)/2,C=String(S||"").replace(/^(\d{2})\/\d{2}(\d{2})$/,"$1/$2")||String(S||""),J=l+y*f+y/2;return`
        <g>
          ${i.map((I,K)=>{const D=Number(I.values[f])||0,N=D/d*x,A=w+x-N,B=E+K*c;return`
            <rect
              x="${B.toFixed(1)}"
              y="${A.toFixed(1)}"
              width="${Math.max(2,c-1.5).toFixed(1)}"
              height="${Math.max(0,N).toFixed(1)}"
              rx="2.5"
              fill="${t(I.color)}"
            >
              <title>${t(I.label)} (${t(S)}): ${D}</title>
            </rect>
            ${D>0?`<text x="${(B+Math.max(2,c-1.5)/2).toFixed(1)}" y="${(A-4).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#334155">${D}</text>`:""}
          `}).join("")}
          <text x="${J.toFixed(1)}" y="${u-12}" text-anchor="middle" font-size="10.5" fill="#64748b">${t(C)}</text>
        </g>
      `}).join("");return`
    <div class="chart-wrap">
      <div class="sv-lg">${i.map(S=>{const f=S.values.reduce((E,C)=>E+(Number(C)||0),0);return`
        <span class="sv-lg-item">
          <i class="sv-dot" style="background:${t(S.color)}"></i>
          <span>${t(S.label)}:</span>
          <b>${t(f)}</b>
        </span>
      `}).join("")}</div>
      <svg class="chart-svg" viewBox="0 0 ${r} ${u}" role="img" aria-label="${t(n)}">
        ${p}
        ${h}
      </svg>
    </div>
  `}function _t(e=[],{centerLabel:a="Tổng"}={}){const n=Array.isArray(e)?e:[],o=n.reduce(($,b)=>$+(Number(b.count)||0),0),i=58,r=20,u=2*Math.PI*i;let l=0;const k=o===0?`<circle cx="80" cy="80" r="${i}" fill="none" stroke="#e2e8f0" stroke-width="${r}" />`:n.map(($,b)=>{const x=Number($.count)||0;if(x<=0)return"";const v=x/o,m=v*u,d=-l*u;l+=v;const y=nt[b%nt.length];return`
              <circle
                cx="80"
                cy="80"
                r="${i}"
                fill="none"
                stroke="${y}"
                stroke-width="${r}"
                stroke-dasharray="${m.toFixed(2)} ${u.toFixed(2)}"
                stroke-dashoffset="${d.toFixed(2)}"
                transform="rotate(-90 80 80)"
              >
                <title>${t($.label)}: ${x} (${Math.round(v*100)}%)</title>
              </circle>
            `}).join(""),w=n.map(($,b)=>{const x=Number($.count)||0,v=o>0?Math.round(x/o*100):0;return`
        <div class="donut-legend-row">
          <span class="donut-legend-left">
            <span class="chart-dot" style="background: ${nt[b%nt.length]}"></span>
            <span>${t($.label)}</span>
          </span>
          <span class="donut-legend-val"><strong>${t(x)}</strong> <span class="text-muted">(${v}%)</span></span>
        </div>
      `}).join("");return`
    <div class="donut-layout">
      <svg class="donut-svg" viewBox="0 0 160 160" role="img" aria-label="${t(a)}">
        ${k}
        <text x="80" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">${o}</text>
        <text x="80" y="96" text-anchor="middle" font-size="11" fill="#64748b">${t(a)}</text>
      </svg>
      <div class="donut-legend">
        ${w}
      </div>
    </div>
  `}const ht=["users","jobs","applications","conversion"];function Xt(e){const a={users:{key:"users",label:s("adminStats.kpiUsers"),catLabel:s("adminStats.catUsers"),iconName:"users",iconCls:"sv-ic-u"},jobs:{key:"jobs",label:s("adminStats.kpiJobs"),catLabel:s("adminStats.catJobs"),iconName:"briefcase",iconCls:"sv-ic-j"},applications:{key:"applications",label:s("adminStats.kpiApps"),catLabel:s("adminStats.catApplications"),iconName:"send",iconCls:"sv-ic-a"},conversion:{key:"conversion",label:s("adminStats.kpiRates"),catLabel:s("adminStats.catConversion"),iconName:"barChart",iconCls:"sv-ic-i"}};return a[e]||a.users}function ns({appRoot:e,query:a,navigate:n}){const o=(a==null?void 0:a.get("tab"))||"";let i=ht.includes(o)?o:"",r=i||"all",u=null;const{mainEl:l,cleanup:k}=ke(e,{workspaceType:V.ADMIN,pageTitle:s("adminStats.pageTitle"),activePath:"/admin/stats",onNavigate:L=>n(L),onOpenChangePassword:()=>ie(),onLogout:()=>ce(n),content:`
      <div id="stats-page-header"></div>

      <div class="card mb-5 no-print">
        <div class="card-body">
          <form id="stats-filter-form" class="stats-filter-grid" novalidate>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-period">${t(s("adminStats.periodLabel"))}</label>
              <select id="stats-period" name="period" class="form-select">
                <option value="THIS_MONTH">${t(s("adminStats.periodThisMonth"))}</option>
                <option value="THIS_QUARTER">${t(s("adminStats.periodThisQuarter"))}</option>
                <option value="THIS_YEAR">${t(s("adminStats.periodThisYear"))}</option>
                <option value="LAST_YEAR">${t(s("adminStats.periodLastYear"))}</option>
                <option value="7D">${t(s("adminStats.period7D"))}</option>
                <option value="30D">${t(s("adminStats.period30D"))}</option>
                <option value="90D">${t(s("adminStats.period90D"))}</option>
                <option value="12M" selected>${t(s("adminStats.period12M"))}</option>
                <option value="ALL">${t(s("adminStats.periodAll"))}</option>
              </select>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-from">${t(s("adminStats.fromDateLabel"))}</label>
              <input type="date" id="stats-from" name="fromDate" class="form-control" />
              <div class="form-error hidden" data-error-for="fromDate"></div>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-to">${t(s("adminStats.toDateLabel"))}</label>
              <input type="date" id="stats-to" name="toDate" class="form-control" />
              <div class="form-error hidden" data-error-for="toDate"></div>
            </div>
            <div class="form-group ${i?"":"hidden"}" id="stats-category-wrap" style="margin: 0;">
              <label class="form-label" for="stats-category">${t(s("adminStats.dataCategoryLabel"))}</label>
              <select id="stats-category" name="category" class="form-select">
                <option value="all">${t(s("adminStats.catAll"))}</option>
                <option value="users">${t(s("adminStats.catUsers"))}</option>
                <option value="jobs">${t(s("adminStats.catJobs"))}</option>
                <option value="applications">${t(s("adminStats.catApplications"))}</option>
                <option value="conversion">${t(s("adminStats.catConversion"))}</option>
              </select>
            </div>
            <div class="flex items-end gap-2 flex-wrap">
              <button type="submit" class="btn btn-primary btn-sm">
                ${g("filter","icon-sm")}
                <span>${t(s("common.apply"))}</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-stats-action="reset">
                ${t(s("common.reset"))}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div id="admin-stats-body">
        ${_(6)}
      </div>
    `}),w=G("#stats-page-header",l),$=G("#stats-filter-form",l),b=G("#stats-period",l),x=G("#stats-from",l),v=G("#stats-to",l),m=G("#stats-category-wrap",l),d=G("#stats-category",l),y=G("#admin-stats-body",l),c=()=>{if(w)if(i){const L=Xt(i);w.innerHTML=`
        <section class="page-header">
          <div>
            <h1>${t(s("adminStats.detailHeading"))}</h1>
            <p class="page-header-subtitle">
              ${t(s("adminStats.detailSub",{metric:L.label}))}
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap no-print">
            <button type="button" class="sv-back" data-stats-action="back-overview">
              ${g("arrowLeft","icon-sm")}
              <span>${t(s("adminStats.backToOverview"))}</span>
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
              ${g("printer","icon-sm")}
              <span>${t(s("adminStats.printPdf"))}</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
              ${g("download","icon-sm")}
              <span>${t(s("adminStats.exportCsv"))}</span>
            </button>
          </div>
        </section>

        <div class="sv-tab-pills no-print">
          ${ht.map(R=>{const F=Xt(R);return`
              <button
                type="button"
                class="sv-tab-pill ${R===i?"is-active":""}"
                data-stats-tab="${t(R)}"
              >
                ${g(F.iconName,"icon-sm")}
                <span>${t(F.label)}</span>
              </button>
            `}).join("")}
        </div>
      `}else w.innerHTML=`
        <section class="page-header">
          <div>
            <h1>${t(s("adminStats.heading"))}</h1>
            <p class="page-header-subtitle">
              ${t(s("adminStats.subtitle"))}
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap no-print">
            <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
              ${g("printer","icon-sm")}
              <span>${t(s("adminStats.printPdf"))}</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
              ${g("download","icon-sm")}
              <span>${t(s("adminStats.exportCsv"))}</span>
            </button>
          </div>
        </section>
      `},p=()=>{m&&m.classList.toggle("hidden",!i),d&&(d.value=i?r:"all")},h=()=>{var P,q;const L=new URLSearchParams,R=((P=x==null?void 0:x.value)==null?void 0:P.trim())||"",F=((q=v==null?void 0:v.value)==null?void 0:q.trim())||"";return R||F?(R&&L.set("fromDate",R),F&&L.set("toDate",F)):b!=null&&b.value&&L.set("period",b.value),L},T=L=>{const R=Array.isArray(L.detailedMonthlySeries)?L.detailedMonthlySeries:[],F=R.length>0?R.map(M=>M.month):(L.monthlySeries||[]).map(M=>M.month),P=R.length>0?[{label:s("adminStats.seriesJobsPosted"),color:"#059669",values:R.map(M=>M.totalJobs)},{label:s("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:R.map(M=>M.totalApplications)},{label:s("adminStats.seriesAppsInterview"),color:"#7c3aed",values:R.map(M=>M.interviewApplications)}]:[{label:s("adminStats.seriesJobsPosted"),color:"#059669",values:(L.monthlySeries||[]).map(M=>M.jobs)},{label:s("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:(L.monthlySeries||[]).map(M=>M.applications)}],q=Math.min(100,Math.max(0,Number(L.activeJobRatePercent)||0)),X=Math.min(100,Math.max(0,Number(L.interviewRatePercent)||0)),z=Number(L.avgApplicationsPerJob)||0,Y=Math.min(100,Math.round(z*20)),oe=[{tab:"users",label:s("adminStats.kpiUsers"),value:L.totalUsers,sub:s("adminStats.kpiUsersSub",{seekers:L.totalSeekers,employers:L.totalEmployers,verified:L.verifiedEmployers}),iconName:"users",iconCls:"sv-ic-u"},{tab:"jobs",label:s("adminStats.kpiJobs"),value:L.totalJobs,sub:s("adminStats.kpiJobsSub",{approved:L.approvedJobs,pending:L.pendingJobs}),iconName:"briefcase",iconCls:"sv-ic-j"},{tab:"applications",label:s("adminStats.kpiApps"),value:L.totalApplications,sub:s("adminStats.kpiAppsSub",{accepted:L.acceptedApplications,interview:L.interviewApplications}),iconName:"send",iconCls:"sv-ic-a"},{tab:"conversion",label:s("adminStats.kpiRates"),value:`${L.acceptRatePercent}% / ${L.interviewRatePercent}%`,sub:s("adminStats.kpiRatesSub",{from:L.fromDate,to:L.toDate}),iconName:"barChart",iconCls:"sv-ic-i"}];return`
      <section class="sv-ov-sec">
        <div class="sv-sec-head">
          <div>
            <h2 class="sv-sec-title">${t(s("adminStats.overviewTitle"))}</h2>
            <p class="sv-sec-sub">${t(s("adminStats.overviewSub",{from:L.fromDate,to:L.toDate}))}</p>
          </div>
        </div>

        <div class="sv-kpi-strip">
          <div class="sv-kpi">
            <span class="sv-kpi-l">${t(s("adminStats.activeJobRateLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${t(q)}%</b>
              <span class="text-xs text-muted">${t(s("adminStats.activeJobRateSub",{active:L.activeOpenJobs??L.approvedJobs,total:L.totalJobs}))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${q}%;background:#059669"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${t(s("adminStats.interviewRateLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${t(X)}%</b>
              <span class="text-xs text-muted">${t(s("adminStats.interviewRateSub",{interview:L.interviewApplications,total:L.totalApplications}))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${X}%;background:#7c3aed"></i></div>
          </div>

          <div class="sv-kpi">
            <span class="sv-kpi-l">${t(s("adminStats.avgAppsLabel"))}</span>
            <div class="sv-kpi-v">
              <b>${t(z)}</b>
              <span class="text-xs text-muted">${t(s("adminStats.avgAppsSub"))}</span>
            </div>
            <div class="sv-kpi-bar"><i style="width:${Y}%;background:#1d4ed8"></i></div>
          </div>
        </div>

        <div class="sv-res">
          <div class="sv-panel">
            <h3 class="sv-panel-title">${t(s("adminStats.monthlyActivityTitle"))}</h3>
            ${zt(F,P,{ariaLabel:s("adminStats.monthlyActivityTitle")})}
          </div>

          <div class="sv-panel">
            <h3 class="sv-panel-title">${t(s("adminStats.appBreakdownTitle"))}</h3>
            ${_t(L.applicationStatusBreakdown,{centerLabel:s("adminStats.appBreakdownCenter")})}
          </div>
        </div>
      </section>

      <section class="sv-detail-sec">
        <div class="sv-sec-head">
          <div>
            <h2 class="sv-sec-title">${t(s("adminStats.detailSectionTitle"))}</h2>
            <p class="sv-sec-sub">${t(s("adminStats.detailSectionSub"))}</p>
          </div>
        </div>

        <div class="sv-grid-4">
          ${oe.map(M=>`
            <div
              class="sv-card"
              role="button"
              tabindex="0"
              data-open-stat-tab="${t(M.tab)}"
            >
              <div class="sv-card-top">
                <span class="sv-ic ${t(M.iconCls)}">${g(M.iconName,"icon-sm")}</span>
                <span class="sv-more">${t(s("adminStats.viewDetailHint"))}</span>
              </div>
              <div class="sv-l">${t(M.label)}</div>
              <div class="sv-n">${t(M.value)}</div>
              <div class="sv-sub">${t(M.sub)}</div>
            </div>
          `).join("")}
        </div>
      </section>
    `},S=L=>{const R=Array.isArray(L.detailedMonthlySeries)?L.detailedMonthlySeries:[],F=R.length>0?R.map(M=>M.month):(L.monthlySeries||[]).map(M=>M.month),P=r==="all"?i:r;let q="",X=[],z="",Y=[],oe="";return P==="jobs"?(q=s("adminStats.tabJobsBarTitle"),X=[{label:s("adminStats.seriesJobsPosted"),color:"#1d4ed8",values:R.map(M=>M.totalJobs)},{label:s("adminStats.seriesJobsApproved"),color:"#059669",values:R.map(M=>M.approvedJobs)}],z=s("adminStats.tabJobsPieTitle"),Y=L.jobStatusBreakdown||[],oe=s("adminStats.jobBreakdownCenter")):P==="applications"?(q=s("adminStats.tabAppsBarTitle"),X=[{label:s("adminStats.seriesAppsSubmitted"),color:"#1d4ed8",values:R.map(M=>M.totalApplications)},{label:s("adminStats.seriesAppsAccepted"),color:"#059669",values:R.map(M=>M.acceptedApplications)},{label:s("adminStats.seriesAppsInterview"),color:"#7c3aed",values:R.map(M=>M.interviewApplications)}],z=s("adminStats.tabAppsPieTitle"),Y=L.applicationStatusBreakdown||[],oe=s("adminStats.appBreakdownCenter")):P==="conversion"?(q=s("adminStats.tabConvBarTitle"),X=[{label:s("adminStats.seriesAppsSubmitted"),color:"#64748b",values:R.map(M=>M.totalApplications)},{label:s("adminStats.seriesAppsAccepted"),color:"#059669",values:R.map(M=>M.acceptedApplications)},{label:s("adminStats.seriesAppsInterview"),color:"#7c3aed",values:R.map(M=>M.interviewApplications)}],z=s("adminStats.tabConvPieTitle"),Y=L.applicationStatusBreakdown||[],oe=`${L.acceptRatePercent}%`):(q=s("adminStats.tabUsersBarTitle"),X=[{label:s("adminStats.seriesSeekers"),color:"#1d4ed8",values:R.map(M=>M.seekers)},{label:s("adminStats.seriesEmployers"),color:"#0f766e",values:R.map(M=>M.employers)}],z=s("adminStats.tabUsersPieTitle"),Y=L.userRoleBreakdown||[],oe=s("adminStats.tabUsersPieCenter")),`
      <div class="sv-res">
        <div class="sv-panel">
          <h3 class="sv-panel-title">${t(q)} (${t(L.fromDate)} → ${t(L.toDate)})</h3>
          ${zt(F,X,{ariaLabel:q})}
        </div>

        <div class="sv-panel">
          <h3 class="sv-panel-title">${t(z)}</h3>
          ${_t(Y,{centerLabel:oe})}
        </div>
      </div>
    `},f=L=>{!y||!L||(u=L,y.innerHTML=i?S(L):T(L))},E=L=>{i=ht.includes(L)?L:"",r=i||"all",c(),p();const R=i?`/admin/stats?tab=${encodeURIComponent(i)}`:"/admin/stats";window.location.hash!==`#${R}`&&n(R),u?f(u):C()},C=async()=>{var F,P;me($);const L=((F=x==null?void 0:x.value)==null?void 0:F.trim())||"",R=((P=v==null?void 0:v.value)==null?void 0:P.trim())||"";if(L&&R&&L>R){se($,{fromDate:s("adminStats.invalidFromDate"),toDate:s("adminStats.invalidToDate")});return}y&&(y.innerHTML=_(6));try{const q=h().toString(),X=await U.get(`/admin/stats${q?`?${q}`:""}`);f(X==null?void 0:X.data)}catch(q){q instanceof be&&q.errors&&Object.keys(q.errors).length>0&&se($,q.errors),y&&(y.innerHTML=le({title:s("adminStats.loadErrorTitle"),message:(q==null?void 0:q.message)||s("common.loadErrorMsg"),retryAttr:'data-stats-action="retry"'}))}},J=async L=>{te(L,!0,s("common.exporting"));try{const R=h().toString(),F=ne().accessToken,P={"Accept-Language":Ee()};F&&(P.Authorization=`Bearer ${F}`);const q=await fetch(`/api/v1/admin/stats/export${R?`?${R}`:""}`,{method:"GET",credentials:"include",headers:P});if(!q.ok)throw new Error(s("adminStats.exportError"));const X=await q.blob(),z=URL.createObjectURL(X),Y=document.createElement("a");Y.href=z,Y.download=`jobweb-stats-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(Y),Y.click(),Y.remove(),URL.revokeObjectURL(z),H.success(s("adminStats.exportSuccess"))}catch(R){H.error((R==null?void 0:R.message)||s("adminStats.exportError"))}finally{te(L,!1)}},j=L=>{L.preventDefault(),d&&(r=d.value||"all"),C()},I=()=>{x&&(x.value=""),v&&(v.value=""),C()},K=()=>{r=(d==null?void 0:d.value)||"all",u&&i&&f(u)},D=L=>{if(L.key!=="Enter"&&L.key!==" ")return;const R=L.target instanceof Element?L.target.closest("[data-open-stat-tab]"):null;R&&(L.preventDefault(),E(R.getAttribute("data-open-stat-tab")||""))};c(),p(),$==null||$.addEventListener("submit",j),b==null||b.addEventListener("change",I),d==null||d.addEventListener("change",K),l.addEventListener("keydown",D);const N=ee(l,"click","[data-stats-action]",(L,R)=>{const F=R.getAttribute("data-stats-action");F==="retry"?C():F==="reset"?(b&&(b.value="12M"),x&&(x.value=""),v&&(v.value=""),r=i||"all",d&&(d.value=r),C()):F==="print"?window.print():F==="export-csv"?J(R instanceof HTMLButtonElement?R:null):F==="back-overview"&&E("")}),A=ee(l,"click","[data-open-stat-tab]",(L,R)=>{E(R.getAttribute("data-open-stat-tab")||"")}),B=ee(l,"click","[data-stats-tab]",(L,R)=>{E(R.getAttribute("data-stats-tab")||"")});return C(),()=>{$==null||$.removeEventListener("submit",j),b==null||b.removeEventListener("change",I),d==null||d.removeEventListener("change",K),l.removeEventListener("keydown",D),N(),A(),B(),k()}}function ss({appRoot:e,navigate:a}){const{mainEl:n,cleanup:o}=ke(e,{workspaceType:V.ADMIN,pageTitle:"Nhật ký Audit Log",activePath:"/admin/logs",onNavigate:v=>a(v),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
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
    `}),i=G("#admin-logs-search",n),r=G("#admin-logs-target",n),u=G("#admin-logs-table",n);let l=0;const k=15,w=async(v=0)=>{var m;l=Math.max(0,v),u&&(u.innerHTML=_(6));try{const d=new URLSearchParams({page:String(l),size:String(k)}),y=((m=i==null?void 0:i.value)==null?void 0:m.trim())||"",c=(r==null?void 0:r.value)||"";y&&d.set("keyword",y),c&&d.set("targetType",c);const p=await U.get(`/admin/logs?${d.toString()}`),h=Array.isArray(p==null?void 0:p.data)?p.data:[],T=(p==null?void 0:p.meta)||null;if(!u)return;De(u,{columns:[{key:"createdAt",label:"Thời gian",render:S=>`<span class="text-xs text-muted">${t(Se(S.createdAt))}</span>`},{key:"actor",label:"Người thực hiện",render:S=>`
              <div>
                <div class="font-semibold text-sm">@${t(S.actorUsername||"system")}</div>
                <div class="text-xs text-muted">${t(S.ipAddress||"—")}</div>
              </div>
            `},{key:"action",label:"Hành động",render:S=>`<span class="badge badge-blue">${t(S.action)}</span>`},{key:"target",label:"Đối tượng",render:S=>`
              <span class="badge badge-slate">${t(S.targetType)}${S.targetId?` #${t(S.targetId)}`:""}</span>
            `},{key:"reason",label:"Lý do / Chi tiết",render:S=>`<span class="text-sm">${t(S.reason||"—")}</span>`}],rows:h,pagination:T?{page:T.page,size:T.size,totalElements:T.totalElements,totalPages:T.totalPages,onPageChange:S=>w(S)}:null,emptyTitle:"Chưa có nhật ký Audit Log nào",emptyDescription:"Mọi thao tác quản trị (khóa tài khoản, kiểm duyệt tin, xác minh NTD, quản lý danh mục, thùng rác) sẽ tự động ghi nhận tại đây."})}catch(d){u&&(u.innerHTML=le({title:"Không thể tải nhật ký Audit Log",message:(d==null?void 0:d.message)||"Vui lòng thử lại sau.",retryAttr:'data-logs-action="refresh"'}))}};let $=null;const b=()=>{clearTimeout($),$=setTimeout(()=>w(0),250)};i==null||i.addEventListener("input",b),r==null||r.addEventListener("change",()=>w(0));const x=ee(n,"click",'[data-logs-action="refresh"]',()=>{w(l)});return w(0),()=>{clearTimeout($),i==null||i.removeEventListener("input",b),x(),o()}}const is={CV:{label:"Hồ sơ CV",cls:"badge-blue"},JOB:{label:"Tin tuyển dụng",cls:"badge-amber"},USER:{label:"Tài khoản",cls:"badge-slate"}};function os(e){const a=is[e]||{label:e,cls:"badge-slate"};return`<span class="badge ${t(a.cls)}">${t(a.label)}</span>`}function rs({appRoot:e,navigate:a}){const{role:n}=ne(),o=n===V.SEEKER,i=n===V.ADMIN,r=`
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

    ${i?`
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
  `,u=c=>Oe(c,a),l=o?Be(e,{activePath:"/trash",onNavigate:c=>a(c),onOpenLogin:()=>xe({onSuccess:u}),onOpenRegister:()=>He({onSuccess:u}),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:r}):ke(e,{workspaceType:i?V.ADMIN:V.EMPLOYER,pageTitle:"Thùng rác (30 ngày)",activePath:"/trash",onNavigate:c=>a(c),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:r}),{mainEl:k,cleanup:w}=l,$=G("#trash-table-wrap",k),b=G("#trash-type-pills",k);let x=[],v="";const m=()=>{$&&De($,{columns:[{key:"type",label:"Loại",render:c=>os(c.type)},{key:"title",label:"Đối tượng đã xóa",render:c=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${t(c.title)}</div>
              <div class="text-xs text-muted">${t(c.subtitle||"")} ${i&&c.ownerLabel?`· ${t(c.ownerLabel)}`:""}</div>
            </div>
          `},{key:"deletedAt",label:"Thời điểm xóa",render:c=>`<span class="text-xs text-muted">${t(Se(c.deletedAt))}</span>`},{key:"daysRemaining",label:"Thời hạn lưu giữ",render:c=>`<span class="badge ${c.daysRemaining<=5?"badge-red":"badge-slate"}">Còn ${t(c.daysRemaining)} ngày</span>`},{key:"actions",label:"Thao tác",align:"right",render:c=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-trash-action="restore"
                data-type="${t(c.type)}"
                data-id="${t(c.id)}"
              >
                ${g("rotateCcw","icon-sm")}
                <span>Khôi phục</span>
              </button>
              <button
                type="button"
                class="btn btn-danger btn-sm"
                data-trash-action="purge"
                data-type="${t(c.type)}"
                data-id="${t(c.id)}"
              >
                ${g("trash","icon-sm")}
                <span>Xóa vĩnh viễn</span>
              </button>
            </div>
          `}],rows:x,emptyTitle:"Thùng rác đang trống",emptyDescription:"Không có bản ghi nào đã xóa mềm trong phạm vi quyền của bạn."})},d=async()=>{$&&($.innerHTML=_(5));try{const c=v?`?type=${encodeURIComponent(v)}`:"",p=await U.get(`/trash${c}`);x=Array.isArray(p==null?void 0:p.data)?p.data:[],m()}catch(c){$&&($.innerHTML=le({title:"Không thể tải dữ liệu Thùng rác",message:(c==null?void 0:c.message)||"Vui lòng thử lại sau.",retryAttr:'data-trash-action="refresh"'}))}},y=ee(k,"click","[data-trash-type], [data-trash-action]",async(c,p)=>{const h=p.getAttribute("data-trash-type");if(h!==null){v=h,b==null||b.querySelectorAll("[data-trash-type]").forEach(C=>{C.classList.toggle("is-active",C.getAttribute("data-trash-type")===v)}),d();return}const T=p.getAttribute("data-trash-action");if(T==="refresh"){d();return}const S=p.getAttribute("data-type"),f=p.getAttribute("data-id");if(!S||!f)return;const E=x.find(C=>C.type===S&&String(C.id)===String(f));if(T==="restore"){if(!await fe({title:`Khôi phục ${(E==null?void 0:E.title)||""}`,message:"Hệ thống sẽ kiểm tra ràng buộc khóa ngoại & tính duy nhất trước khi khôi phục bản ghi này."}))return;try{await U.post(`/trash/${S}/${f}/restore`),H.success("Đã khôi phục dữ liệu thành công."),d()}catch(J){H.error((J==null?void 0:J.message)||"Không thể khôi phục dữ liệu.")}return}if(T==="purge"){if(!await fe({title:`Xóa vĩnh viễn "${(E==null?void 0:E.title)||""}"`,message:"Hành động này không thể hoàn tác và sẽ xóa cả tệp đính kèm vật lý (nếu có). Bạn chắc chắn muốn tiếp tục?"}))return;try{await U.delete(`/trash/${S}/${f}`),H.success("Đã xóa vĩnh viễn bản ghi."),d()}catch(J){H.error((J==null?void 0:J.message)||"Không thể xóa vĩnh viễn bản ghi.")}}});return d(),()=>{y(),w()}}function st(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function ze({id:e,name:a,label:n,placeholder:o="",value:i=""}={}){const r=!!String(i||"").trim();return`
    <div class="filter-field">
      <label for="${t(e)}">${t(n)}</label>
      <div class="combo-wrap" data-combo="${t(a)}">
        <input
          type="text"
          id="${t(e)}"
          name="${t(a)}"
          class="form-control combo-input"
          value="${t(i)}"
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
          aria-label="${t(s("common.clearFilter"))}"
          title="${t(s("common.clearFilter"))}"
          ${r?"":"hidden"}
        >
          ${g("x","icon-sm")}
        </button>
        <button
          type="button"
          class="combo-chev-btn"
          data-combo-toggle
          tabindex="-1"
          aria-label="${t(s("common.openOptions"))}"
        >
          ${g("chevronDown","icon-sm")}
        </button>
        <div class="combo-dropdown" id="${t(e)}-listbox" role="listbox" hidden></div>
      </div>
    </div>
  `}function ls(e,{onSelect:a,onInputChange:n}={}){const o=new Map;let i=-1;const r=c=>(e==null?void 0:e.querySelector(`[data-combo="${CSS.escape(String(c))}"]`))||null,u=c=>{if(!c)return;c.classList.remove("is-open");const p=c.querySelector(".combo-input"),h=c.querySelector(".combo-dropdown");p&&p.setAttribute("aria-expanded","false"),h&&(h.hidden=!0),i=-1},l=(c=null)=>{e==null||e.querySelectorAll(".combo-wrap.is-open").forEach(p=>{p!==c&&u(p)})},k=(c,p="")=>{if(!c)return;const h=c.getAttribute("data-combo")||"",T=c.querySelector(".combo-dropdown"),S=c.querySelector(".combo-input");if(!T||!(S instanceof HTMLInputElement))return;const f=o.get(h)||[],E=st(p),C=st(S.value),J=E?f.filter(j=>st(`${j.label||""} ${j.value||""} ${j.searchText||""}`).includes(E)):f;i=-1,J.length===0?T.innerHTML=`<div class="combo-empty">${t(s("common.noMatchingOptions"))}</div>`:T.innerHTML=J.map(j=>{const I=!!C&&st(j.label)===C;return`
            <button
              type="button"
              class="combo-opt ${I?"is-selected":""}"
              role="option"
              aria-selected="${I?"true":"false"}"
              data-combo-opt
              data-value="${t(j.value)}"
              data-label="${t(j.label)}"
            >
              ${t(j.label)}
            </button>
          `}).join(""),T.hidden=!1,c.classList.add("is-open"),S.setAttribute("aria-expanded","true")},w=(c,p)=>{var T;const h=Array.from((c==null?void 0:c.querySelectorAll("[data-combo-opt]"))||[]);if(h.length===0){i=-1;return}i=(p%h.length+h.length)%h.length,h.forEach((S,f)=>{S.classList.toggle("is-highlighted",f===i)}),(T=h[i])==null||T.scrollIntoView({block:"nearest"})},$=(c,p)=>{if(!c||!p)return;const h=c.getAttribute("data-combo")||"",T=p.getAttribute("data-value")??"",S=p.getAttribute("data-label")??T,f=c.querySelector(".combo-input"),E=c.querySelector("[data-combo-clear]");f instanceof HTMLInputElement&&(f.value=S),E instanceof HTMLElement&&(E.hidden=!S.trim()),u(c),typeof a=="function"&&a(h,{value:T,label:S})},b=c=>{const p=c.target instanceof Element?c.target:null,h=p==null?void 0:p.closest(".combo-input");if(!h||!e.contains(h))return;const T=h.closest(".combo-wrap");l(T),k(T,"")},x=c=>{const p=c.target;if(!(p instanceof HTMLInputElement)||!p.classList.contains("combo-input"))return;const h=p.closest(".combo-wrap");if(!h)return;const T=h.getAttribute("data-combo")||"",S=h.querySelector("[data-combo-clear]");S instanceof HTMLElement&&(S.hidden=!p.value.trim()),l(h),k(h,p.value),typeof n=="function"&&n(T,p.value)},v=c=>{const p=c.target instanceof Element?c.target:null,h=p==null?void 0:p.closest("[data-combo-opt]");h&&e.contains(h)&&(c.preventDefault(),$(h.closest(".combo-wrap"),h))},m=c=>{const p=c.target instanceof Element?c.target:null;if(!p||!e.contains(p))return;const h=p.closest("[data-combo-clear]");if(h){const f=h.closest(".combo-wrap"),E=(f==null?void 0:f.getAttribute("data-combo"))||"",C=f==null?void 0:f.querySelector(".combo-input");C instanceof HTMLInputElement&&(C.value="",C.focus()),h instanceof HTMLElement&&(h.hidden=!0),u(f),typeof a=="function"&&a(E,null);return}const T=p.closest("[data-combo-toggle]");if(T){const f=T.closest(".combo-wrap"),E=f==null?void 0:f.classList.contains("is-open");if(l(),f&&!E){const C=f.querySelector(".combo-input");C instanceof HTMLElement&&C.focus(),k(f,"")}return}const S=p.closest(".combo-input");if(S){const f=S.closest(".combo-wrap");f&&!f.classList.contains("is-open")&&(l(f),k(f,""))}},d=c=>{const p=c.target;if(!(p instanceof HTMLInputElement)||!p.classList.contains("combo-input"))return;const h=p.closest(".combo-wrap");if(h){if(c.key==="Escape"){u(h);return}if(c.key==="ArrowDown"){c.preventDefault(),h.classList.contains("is-open")||k(h,p.value),w(h,i+1);return}if(c.key==="ArrowUp"){c.preventDefault(),h.classList.contains("is-open")||k(h,p.value),w(h,i<=0?-1:i-1);return}if(c.key==="Enter"&&h.classList.contains("is-open")){const T=h.querySelectorAll("[data-combo-opt]");i>=0&&T[i]?(c.preventDefault(),$(h,T[i])):u(h)}}},y=c=>{const p=c.target instanceof Element?c.target:null;(!p||!p.closest(".combo-wrap"))&&l()};return e==null||e.addEventListener("focusin",b),e==null||e.addEventListener("input",x),e==null||e.addEventListener("mousedown",v),e==null||e.addEventListener("click",m),e==null||e.addEventListener("keydown",d),document.addEventListener("click",y),{setOptions:(c,p)=>{o.set(c,Array.isArray(p)?p:[])},syncValue:(c,p)=>{const h=r(c);if(!h)return;const T=h.querySelector(".combo-input"),S=h.querySelector("[data-combo-clear]");T instanceof HTMLInputElement&&(T.value=p||""),S instanceof HTMLElement&&(S.hidden=!String(p||"").trim())},cleanup:()=>{e==null||e.removeEventListener("focusin",b),e==null||e.removeEventListener("input",x),e==null||e.removeEventListener("mousedown",v),e==null||e.removeEventListener("click",m),e==null||e.removeEventListener("keydown",d),document.removeEventListener("click",y)}}}const Yt=12;function Qt(){return{keyword:"",location:"",industryId:"",industry:"",workType:"",experienceReq:"",salaryRange:"",salaryText:"",sort:"newest",page:0}}function gt(e){let a=0;return e.keyword.trim()&&(a+=1),e.location.trim()&&(a+=1),(e.industryId||e.industry.trim())&&(a+=1),e.workType.trim()&&(a+=1),e.experienceReq.trim()&&(a+=1),(e.salaryRange||e.salaryText.trim())&&(a+=1),a}function cs(e,{isSaved:a=!1,isSaving:n=!1,showSaveBtn:o=!0}={}){return`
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
            <span class="truncate">${t(e.companyName||s("home.companyFallback"))}</span>
            ${e.companyVerified?`<span class="verified-inline-icon" title="${t(s("home.verifiedCompanyTitle"))}">${g("checkCircle","icon-sm")}</span>`:""}
          </button>
        </div>
        <span class="job-salary-tag">
          ${t(Le(e.salaryMin,e.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${g("mapPin","icon-sm")}
          <span>${t(Ce(e.location))}</span>
        </span>
        <span class="job-meta-pill">
          ${g("briefcase","icon-sm")}
          <span>${t(Ce(e.workType))}</span>
        </span>
        <span class="job-meta-pill">
          ${g("award","icon-sm")}
          <span>${t(Ce(e.level))}</span>
        </span>
        ${e.experienceReq?`<span class="job-meta-pill">
                ${g("clock","icon-sm")}
                <span>${t(Ce(e.experienceReq))}</span>
              </span>`:""}
        ${e.industryName?`<span class="job-meta-pill">${t(Ce(e.industryName))}</span>`:""}
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          ${e.expired?`<span class="badge badge-red">${g("clock","icon-sm")}<span>${t(s("home.expiredBadge"))}</span></span>`:`<span class="job-card-meta-item">
                  ${g("calendar","icon-sm")}
                  <span>${t(s("home.deadlinePrefix"))} ${t(ve(e.deadline))}</span>
                </span>`}
          <span class="job-card-meta-item" data-job-views="${t(e.id)}">
            ${g("eye","icon-sm")}
            <span>${t(e.viewCount)} ${t(s("home.viewsSuffix"))}</span>
          </span>
        </div>

        <div class="flex items-center gap-2">
          ${o?`<button
                  type="button"
                  class="btn ${a?"btn-saved-active":"btn-secondary"} btn-sm"
                  data-home-action="toggle-save"
                  data-job-id="${t(e.id)}"
                  aria-pressed="${a?"true":"false"}"
                  title="${t(s(a?"home.unsaveTitle":"home.saveTitle"))}"
                  ${n?"disabled":""}
                >
                  ${g("bookmark","icon-sm")}
                  <span>${t(s(a?"home.savedBtn":"home.saveBtn"))}</span>
                </button>`:""}
          <button
            type="button"
            class="btn btn-soft btn-sm"
            data-home-action="open-job"
            data-job-id="${t(e.id)}"
          >
            ${t(s("home.viewDetail"))}
          </button>
        </div>
      </div>
    </article>
  `}function ds({appRoot:e,query:a,navigate:n}){let o=!1,i=Qt();if(a){const M=a.get("keyword"),O=a.get("location"),Q=a.get("industry"),Z=a.get("workType"),W=a.get("experienceReq"),de=a.get("salaryText"),ye=a.get("sort");M&&(i.keyword=M),O&&(i.location=O),Q&&(i.industry=Q),Z&&(i.workType=Z),W&&(i.experienceReq=W),de&&(i.salaryText=de),ye&&["newest","salary_desc","salary_asc","deadline"].includes(ye)&&(i.sort=ye)}let r=null,u=[],l=null,k=0;const w=new Set,$=new Set,b=M=>Oe(M,n),x=()=>{const{role:M}=ne();return M===V.SEEKER||M===V.GUEST},{mainEl:v,cleanup:m}=Be(e,{activePath:"/",onNavigate:M=>n(M),onOpenLogin:()=>xe({onSuccess:b}),onOpenRegister:()=>He({onSuccess:b}),onOpenChangePassword:()=>ie(),onLogout:()=>ce(n),content:`
      <section class="portal-hero" aria-label="${t(s("home.heroEyebrow"))}">
        <div class="portal-hero-head">
          <div>
            <span class="portal-hero-eyebrow">
              ${g("briefcase","icon-sm")}
              <span>${t(s("home.heroEyebrow"))}</span>
            </span>
            <h1>${t(s("home.heroTitle"))}</h1>
            <p class="portal-hero-sub">
              ${t(s("home.heroSub"))}
            </p>
          </div>
        </div>

        <div class="hero-stats-grid" id="portal-hero-stats">
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${t(s("home.statOpenJobs"))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${t(s("home.statCompanies"))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${t(s("home.statNew7Days"))}</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">${t(s("home.statIndustries"))}</div>
          </div>
        </div>
      </section>

      <section class="search-panel" aria-label="${t(s("home.searchAria"))}">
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
                placeholder="${t(s("home.keywordPlaceholder"))}"
                aria-label="${t(s("home.keywordAria"))}"
              />
            </div>
            <button type="submit" class="btn btn-primary btn-lg">
              ${g("search","icon-sm")}
              <span>${t(s("common.search"))}</span>
            </button>
          </div>

          <div class="filter-grid-5">
            ${ze({id:"filter-location",name:"location",label:s("home.locationLabel"),placeholder:s("home.allLocations")})}
            ${ze({id:"filter-industry",name:"industry",label:s("home.industryLabel"),placeholder:s("home.allIndustries")})}
            ${ze({id:"filter-work-type",name:"workType",label:s("home.workTypeLabel"),placeholder:s("home.allWorkTypes")})}
            ${ze({id:"filter-experience",name:"experienceReq",label:s("home.experienceLabel"),placeholder:s("home.allExperiences")})}
            ${ze({id:"filter-salary",name:"salary",label:s("home.salaryLabel"),placeholder:s("home.allSalaries")})}
          </div>

          <div class="search-toolbar">
            <div class="flex items-center gap-2 flex-wrap" id="search-summary">
              <span class="text-sm text-muted">${t(s("home.loadingJobs"))}</span>
            </div>

            <div class="search-toolbar-right">
              <label for="filter-sort" class="text-xs text-muted font-semibold">${t(s("home.sortLabel"))}</label>
              <select id="filter-sort" name="sort" class="form-select sort-select" aria-label="${t(s("home.sortAria"))}">
                <option value="newest">${t(s("home.sortNewest"))}</option>
                <option value="salary_desc">${t(s("home.sortSalaryDesc"))}</option>
                <option value="salary_asc">${t(s("home.sortSalaryAsc"))}</option>
                <option value="deadline">${t(s("home.sortDeadline"))}</option>
              </select>

              <button
                type="button"
                class="btn btn-secondary btn-sm"
                data-action="reset-filters"
                id="btn-reset-filters"
                disabled
              >
                ${g("rotateCcw","icon-sm")}
                <span>${t(s("home.resetFilters"))}</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      <section id="job-results-section" aria-live="polite">
        <div id="job-results-body">${_({variant:"cards",count:6})}</div>
        <div id="job-results-pagination"></div>
      </section>
    `}),d=G("#portal-hero-stats",v),y=G("#job-search-form",v),c=G("#search-summary",v),p=G("#btn-reset-filters",v),h=G("#job-results-body",v),T=G("#job-results-pagination",v),S=G("#job-results-section",v),f=()=>{if(!h||u.length===0)return;const M=x();h.innerHTML=`<div class="job-grid">${u.map(O=>cs(O,{isSaved:w.has(O.id),isSaving:$.has(O.id),showSaveBtn:M})).join("")}</div>`},E=async()=>{const{role:M}=ne();if(M===V.SEEKER)try{const{data:O}=await U.get("/seeker/saved-jobs");if(o||!Array.isArray(O))return;w.clear(),O.forEach(Q=>{(Q==null?void 0:Q.jobId)!=null&&w.add(Q.jobId)}),f()}catch{}},C=async M=>{if($.has(M))return;const{role:O}=ne();if(O===V.GUEST){H.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),xe({onSuccess:b});return}if(O!==V.SEEKER){H.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}const Q=w.has(M);$.add(M),f();try{if(Q){if(await U.delete(`/seeker/saved-jobs/${encodeURIComponent(M)}`),o)return;w.delete(M),H.success("Đã bỏ lưu việc làm.")}else{if(await U.post(`/seeker/saved-jobs/${encodeURIComponent(M)}`),o)return;w.add(M),H.success("Đã lưu việc làm vào danh sách của bạn.")}}catch(Z){o||H.error((Z==null?void 0:Z.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{$.delete(M),o||f()}},J=M=>{Ze(M,{onOpenCompany:O=>j(O),onNavigate:O=>n(O),onSavedChange:(O,Q)=>{o||(Q?w.add(O):w.delete(O),f())},onLoaded:O=>{if(o||!O)return;const Q=v==null?void 0:v.querySelector(`[data-job-views="${CSS.escape(String(O.id))}"]`);Q&&(Q.innerHTML=`${g("eye","icon-sm")}<span>${t(O.viewCount)} lượt xem</span>`)}})},j=M=>{St(M,{onOpenJob:O=>J(O)})};let I=null;const K=y?ls(y,{onSelect:(M,O)=>{clearTimeout(I),M==="industry"?(i.industryId=(O==null?void 0:O.value)||"",i.industry=""):M==="salary"?(i.salaryRange=(O==null?void 0:O.value)||"",i.salaryText=""):M in i&&(i[M]=(O==null?void 0:O.value)||""),i.page=0,R()},onInputChange:(M,O)=>{const Q=String(O||"").trim();M==="industry"?(i.industryId="",i.industry=Q):M==="salary"?(i.salaryRange="",i.salaryText=Q):M in i&&(i[M]=Q),i.page=0,clearTimeout(I),I=setTimeout(()=>{o||R()},260)}}):null,D=()=>{if(!y)return;const M=y.elements.namedItem("keyword");M&&"value"in M&&(M.value=i.keyword??"");const O=y.elements.namedItem("sort");O&&"value"in O&&(O.value=i.sort??"newest"),K==null||K.syncValue("location",i.location),K==null||K.syncValue("industry",i.industry),K==null||K.syncValue("workType",i.workType),K==null||K.syncValue("experienceReq",i.experienceReq),K==null||K.syncValue("salary",i.salaryText),p&&(p.disabled=gt(i)===0&&i.sort==="newest")},N=()=>{if(!K||!r)return;const M=O=>(O||[]).map(Q=>{const Z=typeof Q=="string"?Q:String(Q.name??"");return{value:Z,label:Ce(Z),searchText:Z}});K.setOptions("location",M(r.locations)),K.setOptions("industry",(r.industries||[]).map(O=>({value:String(O.id??""),label:Ce(O.name??""),searchText:String(O.name??"")}))),K.setOptions("workType",M(r.workTypes)),K.setOptions("experienceReq",M(r.experiences)),K.setOptions("salary",(r.salaryRanges||[]).map(O=>({value:String(O.code??""),label:Ce(O.label??""),searchText:String(O.label??"")})))},A=()=>{if(!c)return;const M=gt(i),O=(l==null?void 0:l.totalElements)??u.length;c.innerHTML=`
      <span class="text-sm text-secondary">
        ${t(s("home.foundJobs",{total:O}))}
      </span>
      ${M>0?`<span class="badge badge-blue">
              ${g("filter","icon-sm")}
              <span>${t(s("home.activeFilters",{count:M}))}</span>
            </span>`:""}
    `,p&&(p.disabled=M===0&&i.sort==="newest")},B=async()=>{try{const{data:M}=await U.get("/jobs/stats");if(o||!d||!M)return;d.innerHTML=`
        <div class="hero-stat-item">
          <div class="hero-stat-value">${t(M.openJobs)}</div>
          <div class="hero-stat-label">${t(s("home.statOpenJobs"))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${t(M.hiringCompanies)}</div>
          <div class="hero-stat-label">${t(s("home.statCompanies"))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${t(M.newJobsLast7Days)}</div>
          <div class="hero-stat-label">${t(s("home.statNew7Days"))}</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${t(M.activeIndustries)}</div>
          <div class="hero-stat-label">${t(s("home.statIndustries"))}</div>
        </div>
      `}catch{}},L=async()=>{try{const{data:M}=await U.get("/categories");if(o)return;r=M,N()}catch{}},R=async()=>{if(!h||!T)return;const M=++k;h.innerHTML=_({variant:"cards",count:6}),T.innerHTML="";try{const{data:O,meta:Q}=await U.get("/jobs",{keyword:i.keyword.trim()||void 0,location:i.location.trim()||void 0,industryId:i.industryId||void 0,industry:i.industry.trim()||void 0,workType:i.workType.trim()||void 0,experienceReq:i.experienceReq.trim()||void 0,salaryRange:i.salaryRange||void 0,salaryText:i.salaryText.trim()||void 0,sort:i.sort||"newest",page:i.page,size:Yt});if(o||M!==k)return;if(u=Array.isArray(O)?O:[],l=Q||{page:i.page,size:Yt,totalElements:u.length,totalPages:1},A(),u.length===0){const W=gt(i)>0;h.innerHTML=Te({iconName:"search",title:s("home.emptyTitle"),description:s(W?"home.emptyDescFiltered":"home.emptyDescDefault"),ctaLabel:W?s("home.resetFilters"):"",ctaAction:W?"reset-filters":""}),T.innerHTML="";return}f();const Z=Ta(l);T.innerHTML=Z?`<div class="portal-pagination-card">${Z}</div>`:""}catch(O){if(o||M!==k)return;u=[],l=null,c&&(c.innerHTML=`<span class="text-sm text-danger">${t(s("home.loadErrorSummary"))}</span>`),h.innerHTML=le({title:s("home.loadErrorTitle"),message:(O==null?void 0:O.message)||s("common.loadErrorMsg"),retryAction:"retry-jobs"}),T.innerHTML=""}},F=()=>{i=Qt(),D(),R()},P=M=>{if(M.preventDefault(),!y)return;const O=y.elements.namedItem("keyword");i.keyword=O&&"value"in O?O.value:"",i.page=0,R()},q=M=>{const O=M.target;if(!(O instanceof HTMLSelectElement))return;const Q=O.name;Q in i&&(i[Q]=O.value,i.page=0,R())};y==null||y.addEventListener("submit",P),y==null||y.addEventListener("change",q);const X=ee(v,"click","[data-action], [data-home-action]",(M,O)=>{const Q=O.getAttribute("data-action");if(Q==="reset-filters"){F();return}if(Q==="retry-jobs"){R();return}const Z=O.getAttribute("data-home-action");if(Z==="toggle-save"){const W=Number(O.getAttribute("data-job-id"));Number.isFinite(W)&&C(W);return}if(Z==="open-job"){const W=Number(O.getAttribute("data-job-id"));Number.isFinite(W)&&J(W);return}if(Z==="open-company"){const W=Number(O.getAttribute("data-company-id"));Number.isFinite(W)&&j(W)}}),z=T?Sa(T,M=>{i.page=M,R(),S==null||S.scrollIntoView({behavior:"smooth",block:"start"})}):()=>{};D(),B(),L(),E(),R();const Y=Number(a==null?void 0:a.get("job")),oe=Number(a==null?void 0:a.get("company"));return Number.isInteger(Y)&&Y>0?J(Y):Number.isInteger(oe)&&oe>0&&j(oe),()=>{o=!0,clearTimeout(I),y==null||y.removeEventListener("submit",P),y==null||y.removeEventListener("change",q),K==null||K.cleanup(),X(),z(),m()}}function ps(e){const a=t(String(e||"").trim());if(!a)return"";const n=l=>l.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),o=a.split(/\r?\n/),i=[];let r=[];const u=()=>{r.length>0&&(i.push(`<ul>${r.map(l=>`<li>${n(l)}</li>`).join("")}</ul>`),r=[])};for(const l of o){const k=l.trim();if(!k){u();continue}const w=k.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);w?r.push(w[1]):(u(),i.push(`<p>${n(k)}</p>`))}return u(),i.join("")}function us(e){const a=new URLSearchParams;e!=null&&e.keyword&&a.set("keyword",e.keyword),e!=null&&e.location&&a.set("location",e.location),e!=null&&e.industry&&a.set("industry",e.industry),e!=null&&e.workType&&a.set("workType",e.workType),e!=null&&e.experienceReq&&a.set("experienceReq",e.experienceReq),e!=null&&e.salaryText&&a.set("salaryText",e.salaryText),e!=null&&e.sort&&e.sort!=="newest"&&a.set("sort",e.sort);const n=a.toString();return n?`/?${n}`:"/"}function ms(e){const a=Number(e==null?void 0:e.id);return!Number.isInteger(a)||a<=0?"":`
    <div class="chatbot-job-card">
      <div class="chatbot-job-title">${t(e.title)}</div>
      <div class="chatbot-job-company">
        <span class="truncate">${t(e.companyName||"")}</span>
        ${e.companyVerified?`<span class="chatbot-job-verified" title="${t(s("home.verifiedCompanyTitle"))}">${g("checkCircle","icon-sm")}</span>`:""}
      </div>
      <div class="chatbot-job-meta">
        <span class="chatbot-job-tag is-salary">${t(Le(e.salaryMin,e.salaryMax))}</span>
        ${e.location?`<span class="chatbot-job-tag">${g("mapPin","icon-sm")}<span>${t(Ce(e.location))}</span></span>`:""}
        ${e.workType?`<span class="chatbot-job-tag">${g("briefcase","icon-sm")}<span>${t(Ce(e.workType))}</span></span>`:""}
      </div>
      <div class="chatbot-job-actions">
        <button
          type="button"
          class="btn btn-soft btn-sm"
          data-chat-action="open-job"
          data-chat-job-id="${a}"
        >
          <span>${t(s("chatbot.viewDetail"))}</span>
          ${g("externalLink","icon-sm")}
        </button>
      </div>
    </div>
  `}function hs({onNavigate:e,onOpenJobDetail:a}){var K;const n=document.getElementById("jobweb-chatbot-root");n&&n.remove();const o=document.createElement("div");o.id="jobweb-chatbot-root",o.className="chatbot-root",document.body.appendChild(o);let i=!1,r=!1,u=!1,l=!1,k=null,w=!1,$=((K=ne().user)==null?void 0:K.id)||null,b=[],x=[];const v=()=>{const{role:D}=ne(),N=D===V.SEEKER?"chatbot.seekerQuickPrompts":"chatbot.quickPrompts",A=s(N);return Array.isArray(A)?A:[]},m=()=>!u||!ne().isAuthenticated?"":l?`
        <div class="chatbot-history-bar">
          <div class="chatbot-history-head"><span>${t(s("chatbot.historyTitle"))}</span></div>
          <div class="chatbot-history-empty">${t(s("chatbot.historyLoading"))}</div>
        </div>
      `:`
      <div class="chatbot-history-bar">
        <div class="chatbot-history-head">
          <span>${t(s("chatbot.historyTitle"))}</span>
        </div>
        ${b.length===0?`<div class="chatbot-history-empty">${t(s("chatbot.historyEmpty"))}</div>`:`
          <div class="chatbot-history-list">
            ${b.map(D=>`
              <div class="chatbot-history-item ${D.id===k?"is-active":""}">
                <button
                  type="button"
                  class="chatbot-history-open"
                  data-chat-action="open-session"
                  data-chat-session-id="${t(D.id)}"
                  title="${t(D.title)}"
                >
                  ${t(D.title)}
                </button>
                <button
                  type="button"
                  class="chatbot-history-del"
                  data-chat-action="delete-session"
                  data-chat-session-id="${t(D.id)}"
                  aria-label="${t(s("chatbot.deleteSession"))}"
                  title="${t(s("chatbot.deleteSession"))}"
                >
                  ${g("trash","icon-sm")}
                </button>
              </div>
            `).join("")}
          </div>
        `}
      </div>
    `,d=()=>{const D=[];if(x.length===0){const N=v();D.push(`
        <div class="chatbot-welcome">
          <div class="chatbot-welcome-head">
            ${g("sparkles","icon-sm")}
            <span>${t(s("chatbot.welcomeTitle"))}</span>
          </div>
          <p class="chatbot-welcome-desc">${t(s("chatbot.welcomeDesc"))}</p>
          <div class="chatbot-chips">
            ${N.map(A=>`
              <button
                type="button"
                class="chatbot-chip"
                data-chat-action="quick-prompt"
                data-chat-prompt="${t(A)}"
              >
                ${t(A)}
              </button>
            `).join("")}
          </div>
        </div>
      `)}return x.forEach((N,A)=>{if(N.role==="user"){D.push(`
          <div class="chatbot-msg is-user">
            <div class="chatbot-bubble">${t(N.text)}</div>
          </div>
        `);return}const B=Array.isArray(N.jobs)?N.jobs:[],L=N.appliedFilters||null,R=L&&(Number(L.totalMatches)>B.length&&B.length>0||!!(L.keyword||L.location||L.industry||L.workType||L.salaryText)),P=A===x.length-1&&Array.isArray(N.suggestions)?N.suggestions:[];D.push(`
        <div class="chatbot-msg is-assistant ${N.isError?"is-error":""}">
          <div class="chatbot-bubble">${ps(N.text)}</div>
          ${B.length>0?`
            <div class="chatbot-job-list">
              ${B.map(q=>ms(q)).join("")}
              ${R?`
                <button
                  type="button"
                  class="btn btn-secondary btn-sm chatbot-view-all-btn"
                  data-chat-action="apply-filters"
                  data-chat-msg-index="${A}"
                >
                  ${g("filter","icon-sm")}
                  <span>${t(Number(L.totalMatches)>B.length?s("chatbot.viewAllMatches",{count:L.totalMatches}):s("chatbot.applyFiltersBtn"))}</span>
                </button>
              `:""}
            </div>
          `:""}
          ${P.length>0&&!r?`
            <div class="chatbot-chips">
              ${P.slice(0,3).map(q=>`
                <button
                  type="button"
                  class="chatbot-chip"
                  data-chat-action="quick-prompt"
                  data-chat-prompt="${t(q)}"
                >
                  ${t(q)}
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
              <span>${t(s("chatbot.thinking"))}</span>
            </div>
          </div>
        </div>
      `),D.join("")},y=()=>{const D=o.querySelector("[data-chat-messages]");D&&(D.scrollTop=D.scrollHeight)},c=({focusInput:D=!1}={})=>{const{isAuthenticated:N}=ne(),A=o.querySelector("[data-chat-input]"),B=A&&"value"in A?A.value:"";if(o.innerHTML=`
      <section
        class="chatbot-panel ${i?"is-open":""}"
        role="dialog"
        aria-label="${t(s("chatbot.title"))}"
        aria-hidden="${String(!i)}"
        data-chat-panel
      >
        <header class="chatbot-header">
          <div class="chatbot-header-info">
            <span class="chatbot-header-avatar">${g("bot")}</span>
            <div class="min-w-0">
              <div class="chatbot-header-title">${t(s("chatbot.title"))}</div>
              <div class="chatbot-header-status">
                <span class="chatbot-status-dot"></span>
                <span>${t(s(w?"chatbot.statusFallback":"chatbot.statusOnline"))}</span>
              </div>
            </div>
          </div>
          <div class="chatbot-header-actions">
            ${N?`
              <button
                type="button"
                class="chatbot-icon-btn"
                data-chat-action="toggle-history"
                aria-label="${t(s("chatbot.historyTitle"))}"
                title="${t(s("chatbot.historyTitle"))}"
              >
                ${g("clock","icon-sm")}
              </button>
            `:""}
            <button
              type="button"
              class="chatbot-icon-btn"
              data-chat-action="new-chat"
              aria-label="${t(s("chatbot.newChat"))}"
              title="${t(s("chatbot.newChat"))}"
            >
              ${g("refreshCw","icon-sm")}
            </button>
            <button
              type="button"
              class="chatbot-icon-btn"
              data-chat-action="close"
              aria-label="${t(s("chatbot.close"))}"
              title="${t(s("chatbot.close"))}"
            >
              ${g("x","icon-sm")}
            </button>
          </div>
        </header>

        ${m()}

        <div class="chatbot-messages" data-chat-messages aria-live="polite">
          ${d()}
        </div>

        <form class="chatbot-form" data-chat-form>
          <textarea
            class="chatbot-input"
            rows="1"
            maxlength="1000"
            placeholder="${t(s("chatbot.inputPlaceholder"))}"
            data-chat-input
            ${r?"disabled":""}
          >${t(B)}</textarea>
          <button
            type="submit"
            class="chatbot-send-btn"
            aria-label="${t(s("chatbot.sendAria"))}"
            title="${t(s("chatbot.sendAria"))}"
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
        aria-expanded="${String(i)}"
        aria-label="${t(s("chatbot.fabLabel"))}"
        title="${t(s("chatbot.fabLabel"))}"
      >
        <span class="chatbot-fab-icon">${g(i?"x":"bot")}</span>
        <span class="chatbot-fab-text">${t(s("chatbot.fabLabel"))}</span>
      </button>
    `,y(),D&&i){const L=o.querySelector("[data-chat-input]");L instanceof HTMLTextAreaElement&&!L.disabled&&L.focus()}},p=async()=>{if(ne().isAuthenticated){l=!0,c();try{const{data:D}=await U.get("/chatbot/sessions");b=Array.isArray(D)?D:[]}catch{b=[]}finally{l=!1,c()}}},h=async D=>{if(!(!D||!ne().isAuthenticated)){r=!0,u=!1,c();try{const{data:N}=await U.get(`/chatbot/sessions/${encodeURIComponent(D)}/messages`);k=(N==null?void 0:N.id)||D;const A=Array.isArray(N==null?void 0:N.messages)?N.messages:[];x=A.map(L=>({role:L.role==="user"?"user":"assistant",text:L.content||"",jobs:Array.isArray(L.jobs)?L.jobs:[],appliedFilters:L.appliedFilters||null,suggestions:Array.isArray(L.suggestedPrompts)?L.suggestedPrompts:[]}));const B=[...A].reverse().find(L=>L.role!=="user");w=!!(B!=null&&B.fallbackUsed)}catch{}finally{r=!1,c({focusInput:!0})}}},T=async D=>{if(!(!D||!ne().isAuthenticated))try{await U.delete(`/chatbot/sessions/${encodeURIComponent(D)}`),b=b.filter(N=>N.id!==D),k===D&&(k=null,x=[]),c()}catch{}},S=async(D,N,A)=>{const{accessToken:B}=ne(),L={"Content-Type":"application/json",Accept:"text/event-stream","Accept-Language":Ee()};B&&(L.Authorization=`Bearer ${B}`);const R=await fetch("/api/v1/chatbot/stream",{method:"POST",headers:L,body:JSON.stringify(D),credentials:"include"});if(!R.ok||!R.body){const Y=new Error(s("chatbot.errorDefault"));throw Y.status=R.status,Y}const F=R.body.getReader(),P=new TextDecoder("utf-8");let q="",X=!1;const z=Y=>{const oe=Y.split(/\r?\n/);let M="message";const O=[];for(const W of oe)W.startsWith("event:")?M=W.slice(6).trim():W.startsWith("data:")&&O.push(W.slice(5).trim());if(O.length===0)return;const Q=O.join(`
`);let Z=null;try{Z=JSON.parse(Q)}catch{return}if(M==="chunk"&&(Z!=null&&Z.delta))N(Z.delta);else if(M==="done"&&Z)X=!0,A(Z);else if(M==="error"){const W=new Error((Z==null?void 0:Z.message)||s("chatbot.errorDefault"));throw W.status=(Z==null?void 0:Z.status)||500,W}};for(;;){const{value:Y,done:oe}=await F.read();if(oe)break;q+=P.decode(Y,{stream:!0});const M=q.split(/\r?\n\r?\n/);q=M.pop()||"";for(const O of M)O.trim()&&z(O)}if(q.trim()&&z(q),!X)throw new Error("SSE stream ended without done event")},f=async D=>{const N=String(D||"").trim();if(!N||r)return;const A=x.filter(F=>!F.isError&&F.text).slice(-8).map(F=>({role:F.role==="user"?"user":"model",text:F.text.slice(0,1500)}));x.push({role:"user",text:N}),u=!1,r=!0;const B=o.querySelector("[data-chat-input]");B instanceof HTMLTextAreaElement&&(B.value=""),c();const L={sessionId:k,message:N,history:A};let R=-1;try{await S(L,F=>{R<0?(R=x.length,x.push({role:"assistant",text:F,jobs:[],suggestions:[]})):x[R].text+=F,c()},F=>{F!=null&&F.sessionId&&(k=F.sessionId),w=!!(F!=null&&F.fallbackUsed);const P={role:"assistant",text:(F==null?void 0:F.reply)||s("chatbot.errorDefault"),jobs:Array.isArray(F==null?void 0:F.jobs)?F.jobs:[],appliedFilters:(F==null?void 0:F.appliedFilters)||null,suggestions:Array.isArray(F==null?void 0:F.suggestedPrompts)?F.suggestedPrompts:[]};R>=0?x[R]=P:x.push(P)})}catch(F){if((F==null?void 0:F.status)===429)R>=0&&x.splice(R,1),x.push({role:"assistant",text:F.message||s("chatbot.rateLimited"),isError:!0});else try{const{data:P}=await U.post("/chatbot/message",L);P!=null&&P.sessionId&&(k=P.sessionId),w=!!(P!=null&&P.fallbackUsed);const q={role:"assistant",text:(P==null?void 0:P.reply)||s("chatbot.errorDefault"),jobs:Array.isArray(P==null?void 0:P.jobs)?P.jobs:[],appliedFilters:(P==null?void 0:P.appliedFilters)||null,suggestions:Array.isArray(P==null?void 0:P.suggestedPrompts)?P.suggestedPrompts:[]};R>=0?x[R]=q:x.push(q)}catch(P){R>=0&&x.splice(R,1);const q=(P==null?void 0:P.status)===429?P.message||s("chatbot.rateLimited"):(P==null?void 0:P.message)||s("chatbot.errorDefault");x.push({role:"assistant",text:q,isError:!0})}}finally{r=!1,c({focusInput:!0})}},E=ee(o,"click","[data-chat-action]",(D,N)=>{const A=N.getAttribute("data-chat-action");if(A==="toggle"){i=!i,c({focusInput:i});return}if(A==="close"){i=!1,u=!1,c();return}if(A==="toggle-history"){u=!u,u?p():c();return}if(A==="open-session"){const B=N.getAttribute("data-chat-session-id");B&&h(B);return}if(A==="delete-session"){const B=N.getAttribute("data-chat-session-id");B&&T(B);return}if(A==="new-chat"){k=null,w=!1,u=!1,x=[],c({focusInput:!0});return}if(A==="quick-prompt"){const B=N.getAttribute("data-chat-prompt");B&&f(B);return}if(A==="open-job"){const B=Number(N.getAttribute("data-chat-job-id"));Number.isInteger(B)&&B>0&&a&&a(B);return}if(A==="apply-filters"){const B=Number(N.getAttribute("data-chat-msg-index")),L=Number.isInteger(B)?x[B]:null;if(L!=null&&L.appliedFilters&&e){const R=us(L.appliedFilters);i=!1,c(),e(R)}}}),C=D=>{if(!(D.target instanceof Element?D.target.closest("[data-chat-form]"):null))return;D.preventDefault();const A=o.querySelector("[data-chat-input]");A instanceof HTMLTextAreaElement&&f(A.value)},J=D=>{if(D.key==="Escape"&&i){i=!1,u=!1,c();return}D.key==="Enter"&&!D.shiftKey&&D.target instanceof HTMLTextAreaElement&&D.target.matches("[data-chat-input]")&&(D.preventDefault(),f(D.target.value))};o.addEventListener("submit",C),document.addEventListener("keydown",J);const j=sa(()=>{Ee()&&c()}),I=ja(D=>{var A;const N=((A=D.user)==null?void 0:A.id)||null;N!==$&&($=N,k=null,b=[],x=[],u=!1,w=!1,c())});return c(),{cleanup:()=>{j(),I(),E(),o.removeEventListener("submit",C),document.removeEventListener("keydown",J),o.remove()}}}const pe=G("#app");function gs({path:e,navigate:a}){const{user:n,role:o,isAuthenticated:i}=ne(),r=x=>Oe(x,a),l={"/":"Cổng Việc làm JobWeb","/seeker/cvs":"Quản lý CV cá nhân","/seeker/saved":"Việc làm đã lưu","/seeker/applications":"Hồ sơ đã ứng tuyển","/seeker/profile":"Hồ sơ cá nhân"}[e]||"Cổng Việc làm JobWeb",k=i?`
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
            ${o===V.EMPLOYER?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/employer/jobs">
                    ${g("building","icon-sm")}
                    <span>Vào Không gian NTD</span>
                  </button>`:""}
            ${o===V.ADMIN?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/admin/stats">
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
    `,{mainEl:w,cleanup:$}=Be(pe,{activePath:e,onNavigate:x=>a(x),onOpenLogin:()=>xe({onSuccess:r}),onOpenRegister:()=>He({onSuccess:r}),onOpenChangePassword:()=>ie(),onLogout:()=>ce(a),content:`
      <section class="page-header">
        <div>
          <h1>${t(l)}</h1>
          <p class="page-header-subtitle">
            Phase 2 — Hệ thống Xác thực JWT, RBAC &amp; Chống Brute-force (FR1.1 – FR1.2).
          </p>
        </div>
      </section>

      ${k}

      ${Te({iconName:"briefcase",title:e==="/"?"Cổng Tìm kiếm Việc làm sẽ được kích hoạt tại Phase 4":`${l} sẽ được hoàn thiện ở Phase kế tiếp`,description:"Xác thực JWT (Access Token 15 phút + Refresh Cookie 7 ngày), phân quyền RBAC và Đổi mật khẩu đã hoạt động hoàn chỉnh."})}
    `}),b=ee(w,"click","[data-auth-action], [data-portal-nav]",(x,v)=>{const m=v.getAttribute("data-portal-nav");if(m){a(m);return}const d=v.getAttribute("data-auth-action");d==="login"&&xe({onSuccess:r}),d==="register"&&He({onSuccess:r}),d==="password"&&ie()});return()=>{b(),$()}}function Zt({workspaceType:e,activePath:a,navigate:n}){const{user:o}=ne(),i=e===V.ADMIN,u={"/employer/jobs":"Quản lý Tin tuyển dụng","/employer/candidates":"Hồ sơ Ứng viên","/employer/talents":"Kho CV Công khai","/employer/company":"Hồ sơ Doanh nghiệp","/admin/stats":"Thống kê Hệ thống","/admin/logs":"Nhật ký Audit Log","/admin/moderation":"Kiểm duyệt Tin tuyển dụng","/admin/users":"Quản lý Người dùng","/admin/employers":"Quản lý Doanh nghiệp","/admin/categories":"Quản lý Danh mục động","/trash":"Thùng rác (30 ngày)"}[a]||(i?"Quản trị Hệ thống":"Không gian Nhà tuyển dụng"),l=!i&&(o!=null&&o.verificationStatus)&&o.verificationStatus!=="VERIFIED"?`
        <div class="form-alert form-alert-info mb-6">
          ${g("info","icon-sm")}
          <span>
            Hồ sơ doanh nghiệp <strong>${t(o.companyName||"")}</strong> đang ở trạng thái
            <strong>${t(o.verificationStatus)}</strong>. Tài khoản cần được Quản trị viên xác minh trước khi đăng tin tuyển dụng.
          </span>
        </div>
      `:"",{mainEl:k,cleanup:w}=ke(pe,{workspaceType:e,pageTitle:u,activePath:a,onNavigate:b=>n(b),onOpenChangePassword:()=>ie(),onLogout:()=>ce(n),content:`
      <section class="page-header">
        <div>
          <h1>${t(u)}</h1>
          <p class="page-header-subtitle">
            Phiên làm việc đã được xác thực JWT (${t((o==null?void 0:o.email)||"")}).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-ws-password>
          ${g("key","icon-sm")}
          <span>Đổi mật khẩu</span>
        </button>
      </section>

      ${l}

      ${Te({iconName:i?"shield":"building",title:`Đã điều hướng đúng ${i?"Workspace Quản trị viên":"Workspace Nhà tuyển dụng"}`,description:"Nội dung nghiệp vụ chi tiết của màn hình này sẽ được nối API ở các Phase tiếp theo theo đúng lộ trình Blueprint."})}
    `}),$=ee(k,"click","[data-ws-password]",()=>{ie()});return()=>{$(),w()}}const Xe=Ga({routes:[{path:"/",roles:[V.GUEST,V.SEEKER,V.EMPLOYER,V.ADMIN],render:e=>ds({appRoot:pe,...e})},{path:"/seeker/profile",roles:[V.SEEKER],render:e=>ln({appRoot:pe,...e})},{path:"/seeker/cvs",roles:[V.SEEKER],render:e=>yn({appRoot:pe,...e})},{path:"/seeker/saved",roles:[V.SEEKER],render:e=>Tn({appRoot:pe,...e})},{path:"/seeker/applications",roles:[V.SEEKER],render:e=>Cn({appRoot:pe,...e})},{path:"/seeker/:section",roles:[V.SEEKER],render:e=>gs(e)},{path:"/employer/company",roles:[V.EMPLOYER],render:e=>Pn({appRoot:pe,...e})},{path:"/employer/jobs",roles:[V.EMPLOYER],render:e=>qn({appRoot:pe,...e})},{path:"/employer/candidates",roles:[V.EMPLOYER],render:e=>Bn({appRoot:pe,...e})},{path:"/employer/talents",roles:[V.EMPLOYER],render:e=>Fn({appRoot:pe,...e})},{path:"/employer/:section",roles:[V.EMPLOYER],render:e=>Zt({...e,workspaceType:V.EMPLOYER,activePath:e.path})},{path:"/admin/stats",roles:[V.ADMIN],render:e=>ns({appRoot:pe,...e})},{path:"/admin/logs",roles:[V.ADMIN],render:e=>ss({appRoot:pe,...e})},{path:"/admin/users",roles:[V.ADMIN],render:e=>zn({appRoot:pe,...e})},{path:"/admin/employers",roles:[V.ADMIN],render:e=>Yn({appRoot:pe,...e})},{path:"/admin/moderation",roles:[V.ADMIN],render:e=>es({appRoot:pe,...e})},{path:"/admin/categories",roles:[V.ADMIN],render:e=>as({appRoot:pe,...e})},{path:"/admin/:section",roles:[V.ADMIN],render:e=>Zt({...e,workspaceType:V.ADMIN,activePath:e.path})},{path:"/trash",roles:[V.SEEKER,V.EMPLOYER,V.ADMIN],render:e=>rs({appRoot:pe,...e})}],onForbidden:({role:e,navigate:a})=>{e===V.GUEST?(H.warning(s("nav.forbiddenGuest")),xe({onSuccess:n=>Oe(n,a)})):H.warning(s("nav.forbiddenRole"))},onNotFound:({navigate:e})=>{e("/",{replace:!0})}});sa(()=>{Xe.resolve()});(async function(){await Fa(),Xe.start(),hs({onNavigate:a=>Xe.navigate(a),onOpenJobDetail:a=>Ze(a,{onNavigate:n=>Xe.navigate(n),onOpenCompany:n=>St(n,{onOpenJob:o=>Ze(o,{onNavigate:i=>Xe.navigate(i)})})})})})();
