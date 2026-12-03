package com.jobweb.modules.job.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.job.dto.DeleteJobResultResponse;
import com.jobweb.modules.job.dto.EmployerJobResponse;
import com.jobweb.modules.job.dto.SaveEmployerJobRequest;
import com.jobweb.modules.job.service.EmployerJobService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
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
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/employer/jobs")
@PreAuthorize("hasRole('EMPLOYER')")
@Tag(name = "Employer Jobs", description = "Vòng đời Tin tuyển dụng của Nhà tuyển dụng (FR6.2 – FR6.4)")
public class EmployerJobController {

    private final EmployerJobService employerJobService;

    public EmployerJobController(EmployerJobService employerJobService) {
        this.employerJobService = employerJobService;
    }

    @GetMapping
    @Operation(summary = "Danh sách tin tuyển dụng của doanh nghiệp hiện tại (kèm lượt xem & số hồ sơ đã nộp)")
    public ResponseEntity<ApiResponse<List<EmployerJobResponse>>> listMyJobs(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(employerJobService.listMyJobs(principal.getId())));
    }

    @PostMapping
    @Operation(summary = "Tạo tin tuyển dụng mới (Lưu nháp DRAFT hoặc Gửi duyệt PENDING; yêu cầu NTD đã VERIFIED)")
    public ResponseEntity<ApiResponse<EmployerJobResponse>> createJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody SaveEmployerJobRequest request
    ) {
        EmployerJobResponse created = employerJobService.createJob(principal.getId(), request);
        String msg = "PENDING".equals(created.status())
                ? "Đã gửi tin tuyển dụng chờ Quản trị viên kiểm duyệt."
                : "Đã lưu bản nháp tin tuyển dụng.";
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(created, msg));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Cập nhật tin tuyển dụng (nếu tin đang APPROVED sẽ tự động đưa về PENDING và thông báo Admin duyệt lại)")
    public ResponseEntity<ApiResponse<EmployerJobResponse>> updateJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("id") Long id,
            @Valid @RequestBody SaveEmployerJobRequest request
    ) {
        EmployerJobResponse updated = employerJobService.updateJob(principal.getId(), id, request);
        String msg = "PENDING".equals(updated.status())
                ? "Đã cập nhật tin tuyển dụng và chuyển sang trạng thái Chờ duyệt."
                : "Đã cập nhật tin tuyển dụng.";
        return ResponseEntity.ok(ApiResponse.ok(updated, msg));
    }

    @PatchMapping("/{id}/close")
    @Operation(summary = "Đóng tin tuyển dụng thủ công")
    public ResponseEntity<ApiResponse<EmployerJobResponse>> closeJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("id") Long id
    ) {
        EmployerJobResponse closed = employerJobService.closeJob(principal.getId(), id);
        return ResponseEntity.ok(ApiResponse.ok(closed, "Đã đóng tin tuyển dụng."));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Xóa tin tuyển dụng (nếu đã có hồ sơ ứng tuyển sẽ tự chuyển sang CLOSED thay vì xóa)")
    public ResponseEntity<ApiResponse<DeleteJobResultResponse>> deleteJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("id") Long id
    ) {
        DeleteJobResultResponse result = employerJobService.deleteJob(principal.getId(), id);
        String msg = "CLOSED".equals(result.action())
                ? "Tin đã có hồ sơ ứng tuyển nên hệ thống tự động chuyển sang trạng thái Đã đóng để bảo toàn dữ liệu."
                : "Đã chuyển tin tuyển dụng vào Thùng rác.";
        return ResponseEntity.ok(ApiResponse.ok(result, msg));
    }
}
