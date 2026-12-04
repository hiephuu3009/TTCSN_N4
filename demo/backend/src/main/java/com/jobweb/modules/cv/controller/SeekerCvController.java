package com.jobweb.modules.cv.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.cv.dto.CvResponse;
import com.jobweb.modules.cv.dto.SaveOnlineCvRequest;
import com.jobweb.modules.cv.dto.UpdateCvSettingsRequest;
import com.jobweb.modules.cv.service.CvService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/seeker/cvs")
@PreAuthorize("hasRole('SEEKER')")
@Tag(name = "Seeker CVs", description = "Quản lý CV trực tuyến 4 mẫu A4 và CV tải lên PDF/DOC/DOCX của Ứng viên")
public class SeekerCvController {

    private final CvService cvService;

    public SeekerCvController(CvService cvService) {
        this.cvService = cvService;
    }

    @GetMapping
    @Operation(summary = "Danh sách CV đang hoạt động của ứng viên hiện tại")
    public ResponseEntity<ApiResponse<List<CvResponse>>> listMyCvs(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(cvService.listMyCvs(principal.getId())));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Xem chi tiết một CV thuộc sở hữu của ứng viên")
    public ResponseEntity<ApiResponse<CvResponse>> getMyCv(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("id") Long id
    ) {
        return ResponseEntity.ok(ApiResponse.ok(cvService.getMyCv(principal.getId(), id)));
    }

    @PostMapping
    @Operation(summary = "Tạo mới CV trực tuyến (chọn mẫu t0..t3)")
    public ResponseEntity<ApiResponse<CvResponse>> createOnlineCv(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody SaveOnlineCvRequest request
    ) {
        CvResponse created = cvService.createOnlineCv(principal.getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(created, "Tạo CV trực tuyến thành công."));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Cập nhật nội dung và mẫu hiển thị CV trực tuyến")
    public ResponseEntity<ApiResponse<CvResponse>> updateOnlineCv(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("id") Long id,
            @Valid @RequestBody SaveOnlineCvRequest request
    ) {
        CvResponse updated = cvService.updateOnlineCv(principal.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.ok(updated, "Cập nhật CV thành công."));
    }

    @PostMapping(value = "/avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Tải lên ảnh đại diện cho CV trực tuyến (JPG/PNG/WebP ≤ 3MB, kiểm tra Magic Bytes)")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadCvAvatar(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestPart("file") MultipartFile file
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(cvService.uploadCvAvatar(principal.getId(), file), "Tải ảnh đại diện CV thành công."));
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Tải lên CV dạng tệp PDF/DOC/DOCX (≤ 5MB, kiểm tra Magic Bytes)")
    public ResponseEntity<ApiResponse<CvResponse>> uploadCv(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestPart("file") MultipartFile file,
            @RequestParam("title") String title,
            @RequestParam(value = "isDefault", required = false) Boolean isDefault,
            @RequestParam(value = "isPublic", required = false) Boolean isPublic
    ) {
        CvResponse created = cvService.uploadCv(principal.getId(), title, file, isDefault, isPublic);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(created, "Tải lên tệp CV thành công."));
    }

    @PatchMapping(value = "/{id}/settings", consumes = MediaType.APPLICATION_JSON_VALUE)
    @Operation(summary = "Cập nhật cài đặt CV (mặc định, công khai tìm việc, đổi mẫu t0..t3)")
    public ResponseEntity<ApiResponse<CvResponse>> updateSettings(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("id") Long id,
            @Valid @RequestBody UpdateCvSettingsRequest request
    ) {
        CvResponse updated = cvService.updateSettings(principal.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.ok(updated, "Cập nhật cài đặt CV thành công."));
    }

    @PatchMapping(value = "/{id}/settings", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Thay thế tệp đính kèm CV (tự xóa tệp cũ) và cập nhật cài đặt")
    public ResponseEntity<ApiResponse<CvResponse>> updateSettingsWithFile(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("id") Long id,
            @RequestPart(value = "file", required = false) MultipartFile file,
            @RequestParam(value = "title", required = false) String title,
            @RequestParam(value = "isDefault", required = false) Boolean isDefault,
            @RequestParam(value = "isPublic", required = false) Boolean isPublic
    ) {
        CvResponse updated = cvService.updateSettingsWithFile(principal.getId(), id, file, title, isDefault, isPublic);
        return ResponseEntity.ok(ApiResponse.ok(updated, "Cập nhật tệp và cài đặt CV thành công."));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Xóa mềm CV vào Thùng rác (chặn xóa nếu đang gắn đơn ứng tuyển đang xử lý)")
    public ResponseEntity<ApiResponse<Void>> deleteCv(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("id") Long id
    ) {
        cvService.deleteCv(principal.getId(), id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã chuyển CV vào Thùng rác."));
    }
}
