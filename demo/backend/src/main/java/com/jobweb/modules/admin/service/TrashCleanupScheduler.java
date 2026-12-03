package com.jobweb.modules.admin.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class TrashCleanupScheduler {

    private static final Logger log = LoggerFactory.getLogger(TrashCleanupScheduler.class);

    private final TrashService trashService;

    public TrashCleanupScheduler(TrashService trashService) {
        this.trashService = trashService;
    }

    /**
     * Tự động dọn dẹp các bản ghi đã xóa mềm quá 30 ngày vào 02:00 sáng hàng ngày.
     */
    @Scheduled(cron = "0 0 2 * * *", zone = "Asia/Ho_Chi_Minh")
    public void cleanupExpiredTrash() {
        int purged = trashService.purgeExpiredItems(TrashService.RETENTION_DAYS);
        if (purged > 0) {
            log.info("TrashCleanupScheduler purged {} expired soft-deleted items (> {} days).", purged, TrashService.RETENTION_DAYS);
        }
    }
}
