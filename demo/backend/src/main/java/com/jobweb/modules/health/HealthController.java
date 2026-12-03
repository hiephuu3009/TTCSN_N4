package com.jobweb.modules.health;

import com.jobweb.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/health")
@Tag(name = "Health", description = "Kiểm tra trạng thái hệ thống")
public class HealthController {

    @GetMapping
    @Operation(summary = "Kiểm tra sức khỏe dịch vụ Backend")
    public ApiResponse<String> health() {
        return ApiResponse.ok("UP");
    }
}
