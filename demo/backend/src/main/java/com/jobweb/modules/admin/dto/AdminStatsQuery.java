package com.jobweb.modules.admin.dto;

import java.time.LocalDate;
import org.springframework.format.annotation.DateTimeFormat;

public record AdminStatsQuery(
        String period,
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate,
        Granularity granularity
) {
    public enum Granularity { DAY, MONTH }
}
