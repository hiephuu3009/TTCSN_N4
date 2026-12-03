package com.jobweb.modules.admin.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.admin.dto.AdminStatsResponse;
import com.jobweb.modules.admin.service.AdminStatsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/v1/admin/stats")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Analytics", description = "Thống kê tổng quan, biểu đồ 12 tháng và xuất CSV UTF-8 BOM (FR10)")
public class AdminStatsController {

    private final AdminStatsService adminStatsService;

    public AdminStatsController(AdminStatsService adminStatsService) {
        this.adminStatsService = adminStatsService;
    }

    @GetMapping
    @Operation(summary = "Lấy số liệu thống kê KPI, chuỗi 12 tháng và cơ cấu trạng thái")
    public ApiResponse<AdminStatsResponse> getStats(
            @RequestParam(value = "period", required = false) String period,
            @RequestParam(value = "fromDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(value = "toDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate
    ) {
        return ApiResponse.ok(adminStatsService.getStats(period, fromDate, toDate));
    }

    @GetMapping("/export")
    @Operation(summary = "Xuất báo cáo thống kê ra tệp CSV chuẩn UTF-8 BOM cho Excel")
    public ResponseEntity<byte[]> exportStatsCsv(
            @RequestParam(value = "period", required = false) String period,
            @RequestParam(value = "fromDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(value = "toDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate
    ) {
        byte[] csv = adminStatsService.exportStatsCsv(period, fromDate, toDate);
        String filename = "jobweb-stats-" + LocalDate.now() + ".csv";
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .contentType(MediaType.parseMediaType("text/csv; charset=UTF-8"))
                .body(csv);
    }
}
