package com.jobweb.modules.job.controller;

import com.jobweb.common.ApiResponse;
import com.jobweb.modules.job.dto.CategoryOptionsResponse;
import com.jobweb.modules.job.service.PublicJobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/categories")
@Tag(name = "Public Categories", description = "Danh mục đang hoạt động để đổ vào bộ lọc tìm kiếm")
public class PublicCategoryController {

    private final PublicJobService publicJobService;

    public PublicCategoryController(PublicJobService publicJobService) {
        this.publicJobService = publicJobService;
    }

    @GetMapping
    @Operation(summary = "Danh mục active: ngành nghề, địa điểm, hình thức, cấp bậc, kinh nghiệm, khoảng lương")
    public ResponseEntity<ApiResponse<CategoryOptionsResponse>> getCategories() {
        return ResponseEntity.ok(ApiResponse.ok(publicJobService.getFilterCategories()));
    }
}
