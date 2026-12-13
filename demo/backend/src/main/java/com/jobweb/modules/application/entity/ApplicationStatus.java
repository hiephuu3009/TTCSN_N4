package com.jobweb.modules.application.entity;

import java.util.List;

public enum ApplicationStatus {
    SUBMITTED,
    REVIEWING,
    ACCEPTED,
    INTERVIEW,
    HIRED,
    REJECTED,
    WITHDRAWN;

    /**
     * Các trạng thái đơn đang hoạt động — cấm xóa CV đang gắn với các đơn này.
     */
    public static final List<ApplicationStatus> ACTIVE_CV_LOCK_STATUSES = List.of(
            SUBMITTED,
            REVIEWING,
            ACCEPTED,
            INTERVIEW,
            HIRED
    );
}
