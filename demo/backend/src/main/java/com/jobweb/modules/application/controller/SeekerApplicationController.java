package com.jobweb.modules.application.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.application.dto.SeekerApplicationDetailResponse;
import com.jobweb.modules.application.dto.SeekerApplicationSummaryResponse;
import com.jobweb.modules.application.service.ApplicationAtsService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/seeker/applications")
@PreAuthorize("hasRole('SEEKER')")
@Tag(name = "Seeker Applications", description = "Theo dõi hồ sơ ứng tuyển, Timeline tiến trình & Rút hồ sơ (FR5.2)")
public class SeekerApplicationController {

    private final ApplicationAtsService applicationAtsService;

    public SeekerApplicationController(ApplicationAtsService applicationAtsService) {
        this.applicationAtsService = applicationAtsService;
    }

    @GetMapping
    @Operation(summary = "Danh sách hồ sơ đã ứng tuyển của ứng viên (hỗ trợ lọc theo trạng thái)")
    public ApiResponse<List<SeekerApplicationSummaryResponse>> listMyApplications(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(value = "status", required = false) String status
    ) {
        return ApiResponse.ok(applicationAtsService.listSeekerApplications(principal.getId(), status));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Chi tiết hồ sơ ứng tuyển kèm Timeline lịch sử, lịch phỏng vấn và phản hồi NTD")
    public ApiResponse<SeekerApplicationDetailResponse> getMyApplicationDetail(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        return ApiResponse.ok(applicationAtsService.getSeekerApplicationDetail(principal.getId(), id));
    }

    @PatchMapping("/{id}/withdraw")
    @Operation(summary = "Rút hồ sơ ứng tuyển (chỉ cho phép khi trạng thái là SUBMITTED)")
    public ApiResponse<SeekerApplicationDetailResponse> withdrawApplication(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        return ApiResponse.ok(
                applicationAtsService.withdrawApplication(principal.getId(), id),
                "Đã rút hồ sơ ứng tuyển thành công."
        );
    }
}
