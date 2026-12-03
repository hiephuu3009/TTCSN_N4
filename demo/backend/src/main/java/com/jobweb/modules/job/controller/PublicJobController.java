package com.jobweb.modules.job.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.common.PageMeta;
import com.jobweb.modules.job.dto.JobCardResponse;
import com.jobweb.modules.job.dto.JobDetailResponse;
import com.jobweb.modules.job.dto.JobSearchRequest;
import com.jobweb.modules.job.dto.PortalStatsResponse;
import com.jobweb.modules.job.service.PublicJobService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/jobs")
@Tag(name = "Public Jobs", description = "Cổng tìm kiếm việc làm công khai (Full-Text + 6 bộ lọc) và chi tiết tin tuyển dụng")
public class PublicJobController {

    private final PublicJobService publicJobService;

    public PublicJobController(PublicJobService publicJobService) {
        this.publicJobService = publicJobService;
    }

    @GetMapping
    @Operation(summary = "Tìm kiếm việc làm công khai: từ khóa, 6 tiêu chí lọc, sắp xếp và phân trang")
    public ResponseEntity<ApiResponse<List<JobCardResponse>>> searchJobs(
            @Valid @ModelAttribute JobSearchRequest request
    ) {
        Page<JobCardResponse> page = publicJobService.searchJobs(request);
        return ResponseEntity.ok(ApiResponse.ok(page.getContent(), PageMeta.from(page)));
    }

    @GetMapping("/stats")
    @Operation(summary = "Số liệu thật cho Hero banner (tin đang mở, doanh nghiệp đang tuyển, tin mới 7 ngày)")
    public ResponseEntity<ApiResponse<PortalStatsResponse>> getStats() {
        return ResponseEntity.ok(ApiResponse.ok(publicJobService.getPortalStats()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Chi tiết tin tuyển dụng + thông tin công ty (tăng lượt xem trừ chủ tin / Admin)")
    public ResponseEntity<ApiResponse<JobDetailResponse>> getJobDetail(
            @PathVariable("id") Long id,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(publicJobService.getJobDetail(id, principal)));
    }
}
