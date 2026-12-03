package com.jobweb.modules.user.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.user.dto.SeekerProfileResponse;
import com.jobweb.modules.user.dto.UpdateSeekerProfileRequest;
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
@RequestMapping("/api/v1/seeker/profile")
@PreAuthorize("hasRole('SEEKER')")
@Tag(name = "Seeker Profile", description = "Quản lý hồ sơ cá nhân và ảnh đại diện của Ứng viên")
public class SeekerProfileController {

    private final ProfileService profileService;

    public SeekerProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    @Operation(summary = "Lấy thông tin hồ sơ cá nhân của ứng viên hiện tại")
    public ResponseEntity<ApiResponse<SeekerProfileResponse>> getProfile(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(profileService.getSeekerProfile(principal.getId())));
    }

    @PutMapping
    @Operation(summary = "Cập nhật thông tin hồ sơ cá nhân của ứng viên")
    public ResponseEntity<ApiResponse<SeekerProfileResponse>> updateProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody UpdateSeekerProfileRequest request
    ) {
        SeekerProfileResponse updated = profileService.updateSeekerProfile(principal.getId(), request);
        return ResponseEntity.ok(ApiResponse.ok(updated, "Cập nhật hồ sơ cá nhân thành công."));
    }

    @PostMapping(value = "/avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Tải lên ảnh đại diện mới (JPG/PNG/WebP, tối đa 3MB)")
    public ResponseEntity<ApiResponse<SeekerProfileResponse>> uploadAvatar(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestPart("file") MultipartFile file
    ) {
        SeekerProfileResponse updated = profileService.uploadSeekerAvatar(principal.getId(), file);
        return ResponseEntity.ok(ApiResponse.ok(updated, "Cập nhật ảnh đại diện thành công."));
    }
}
