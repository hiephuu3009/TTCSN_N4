package com.jobweb.modules.user.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.user.dto.EmployerCompanyResponse;
import com.jobweb.modules.user.dto.UpdateEmployerCompanyRequest;
import com.jobweb.modules.user.service.ProfileService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/employer/company")
@PreAuthorize("hasRole('EMPLOYER')")
@Tag(name = "Employer Company", description = "Quản lý hồ sơ doanh nghiệp và logo của Nhà tuyển dụng")
public class EmployerCompanyController {

    private final ProfileService profileService;

    public EmployerCompanyController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    @Operation(summary = "Lấy thông tin hồ sơ doanh nghiệp hiện tại")
    public ResponseEntity<ApiResponse<EmployerCompanyResponse>> getCompany(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(profileService.getEmployerCompany(principal.getId())));
    }

    @PutMapping
    @Operation(summary = "Cập nhật hồ sơ doanh nghiệp (đổi MST sẽ tự động reset PENDING)")
    public ResponseEntity<ApiResponse<EmployerCompanyResponse>> updateCompany(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody UpdateEmployerCompanyRequest request
    ) {
        EmployerCompanyResponse updated = profileService.updateEmployerCompany(principal.getId(), request);
        return ResponseEntity.ok(ApiResponse.ok(updated, "Cập nhật hồ sơ doanh nghiệp thành công."));
    }

    @PostMapping(value = "/logo", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Tải lên logo doanh nghiệp mới (JPG/PNG/WebP, tối đa 3MB)")
    public ResponseEntity<ApiResponse<EmployerCompanyResponse>> uploadLogo(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestPart("file") MultipartFile file
    ) {
        EmployerCompanyResponse updated = profileService.uploadEmployerLogo(principal.getId(), file);
        return ResponseEntity.ok(ApiResponse.ok(updated, "Cập nhật logo doanh nghiệp thành công."));
    }
}
