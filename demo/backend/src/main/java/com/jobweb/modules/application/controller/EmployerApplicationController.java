package com.jobweb.modules.application.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.application.dto.EmployerApplicationResponse;
import com.jobweb.modules.application.dto.UpdateApplicationStatusRequest;
import com.jobweb.modules.application.service.ApplicationAtsService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/employer/applications")
@PreAuthorize("hasRole('EMPLOYER')")
@Tag(name = "Employer ATS", description = "ATS xử lý hồ sơ ứng viên, hẹn phỏng vấn & phản hồi (FR7)")
public class EmployerApplicationController {

    private final ApplicationAtsService applicationAtsService;

    public EmployerApplicationController(ApplicationAtsService applicationAtsService) {
        this.applicationAtsService = applicationAtsService;
    }

    @GetMapping
    @Operation(summary = "Danh sách hồ sơ ứng tuyển vào các tin của NTD (lọc theo jobId và status)")
    public ApiResponse<List<EmployerApplicationResponse>> listEmployerApplications(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(value = "jobId", required = false) Long jobId,
            @RequestParam(value = "status", required = false) String status
    ) {
        return ApiResponse.ok(applicationAtsService.listEmployerApplications(principal.getId(), jobId, status));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Cập nhật trạng thái hồ sơ ứng viên (REVIEWING, ACCEPTED, INTERVIEW, REJECTED)")
    public ApiResponse<EmployerApplicationResponse> updateStatus(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody UpdateApplicationStatusRequest request
    ) {
        return ApiResponse.ok(
                applicationAtsService.updateApplicationStatus(principal.getId(), id, request),
                "Đã cập nhật trạng thái hồ sơ ứng viên."
        );
    }
}
