package com.jobweb.modules.application.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.application.dto.ApplicationResponse;
import com.jobweb.modules.application.dto.ApplyJobRequest;
import com.jobweb.modules.application.service.ApplicationService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/applications")
@PreAuthorize("hasRole('SEEKER')")
@Tag(name = "Applications", description = "Luồng nộp hồ sơ ứng tuyển đóng băng CV Snapshot (FR5.1)")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    @Operation(summary = "Ứng tuyển việc làm bằng CV có sẵn (chụp cv_snapshot_json + ghi timeline + thông báo NTD)")
    public ResponseEntity<ApiResponse<ApplicationResponse>> applyWithExistingCv(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody ApplyJobRequest request
    ) {
        ApplicationResponse created = applicationService.applyWithExistingCv(principal.getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(created, "Nộp hồ sơ ứng tuyển thành công."));
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Ứng tuyển việc làm bằng cách tải lên tệp CV mới (PDF/DOC/DOCX ≤ 5MB) hoặc chọn CV có sẵn")
    public ResponseEntity<ApiResponse<ApplicationResponse>> applyMultipart(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam("jobId") Long jobId,
            @RequestParam(value = "cvId", required = false) Long cvId,
            @RequestPart(value = "file", required = false) MultipartFile file,
            @RequestParam(value = "cvTitle", required = false) String cvTitle,
            @RequestParam(value = "coverLetter", required = false) String coverLetter
    ) {
        ApplicationResponse created = applicationService.applyMultipart(
                principal.getId(), jobId, cvId, file, cvTitle, coverLetter
        );
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(created, "Nộp hồ sơ ứng tuyển thành công."));
    }
}
