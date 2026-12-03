package com.jobweb.modules.job.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.job.dto.CompanyPublicResponse;
import com.jobweb.modules.job.service.PublicJobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/companies")
@Tag(name = "Public Companies", description = "Hồ sơ công khai của doanh nghiệp và các vị trí đang tuyển")
public class PublicCompanyController {

    private final PublicJobService publicJobService;

    public PublicCompanyController(PublicJobService publicJobService) {
        this.publicJobService = publicJobService;
    }

    @GetMapping("/{id}")
    @Operation(summary = "Hồ sơ công khai doanh nghiệp + danh sách tin đang mở")
    public ResponseEntity<ApiResponse<CompanyPublicResponse>> getCompany(@PathVariable("id") Long id) {
        return ResponseEntity.ok(ApiResponse.ok(publicJobService.getCompanyProfile(id)));
    }
}
