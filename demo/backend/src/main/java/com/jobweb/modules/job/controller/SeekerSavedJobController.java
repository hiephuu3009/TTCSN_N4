package com.jobweb.modules.job.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.job.dto.SavedJobResponse;
import com.jobweb.modules.job.service.SavedJobService;
import com.jobweb.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/seeker/saved-jobs")
@PreAuthorize("hasRole('SEEKER')")
@Tag(name = "Seeker Saved Jobs", description = "Quản lý danh sách việc làm đã lưu của Ứng viên (FR4)")
public class SeekerSavedJobController {

    private final SavedJobService savedJobService;

    public SeekerSavedJobController(SavedJobService savedJobService) {
        this.savedJobService = savedJobService;
    }

    @GetMapping
    @Operation(summary = "Danh sách việc làm đã lưu (sắp xếp theo thời gian lưu mới nhất, gắn cờ hết hạn)")
    public ResponseEntity<ApiResponse<List<SavedJobResponse>>> listSavedJobs(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(savedJobService.listSavedJobs(principal.getId())));
    }

    @PostMapping("/{jobId}")
    @Operation(summary = "Lưu việc làm vào danh sách yêu thích")
    public ResponseEntity<ApiResponse<SavedJobResponse>> saveJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("jobId") Long jobId
    ) {
        SavedJobResponse saved = savedJobService.saveJob(principal.getId(), jobId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(saved, "Đã lưu việc làm vào danh sách của bạn."));
    }

    @DeleteMapping("/{jobId}")
    @Operation(summary = "Bỏ lưu việc làm khỏi danh sách yêu thích")
    public ResponseEntity<ApiResponse<Void>> unsaveJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable("jobId") Long jobId
    ) {
        savedJobService.unsaveJob(principal.getId(), jobId);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã bỏ lưu việc làm."));
    }
}
