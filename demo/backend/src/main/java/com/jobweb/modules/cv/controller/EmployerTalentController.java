package com.jobweb.modules.cv.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.cv.dto.TalentCvResponse;
import com.jobweb.modules.cv.service.TalentPoolService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/employer/talents")
@PreAuthorize("hasRole('EMPLOYER')")
@Tag(name = "Employer Talent Pool", description = "Kho CV công khai cho Nhà tuyển dụng tìm kiếm (FR7)")
public class EmployerTalentController {

    private final TalentPoolService talentPoolService;

    public EmployerTalentController(TalentPoolService talentPoolService) {
        this.talentPoolService = talentPoolService;
    }

    @GetMapping
    @Operation(summary = "Tìm kiếm các CV ứng viên đang bật công khai (is_public = true)")
    public ApiResponse<List<TalentCvResponse>> searchTalents(
            @RequestParam(value = "keyword", required = false) String keyword,
            @RequestParam(value = "cvType", required = false) String cvType
    ) {
        return ApiResponse.ok(talentPoolService.searchPublicTalents(keyword, cvType));
    }
}
