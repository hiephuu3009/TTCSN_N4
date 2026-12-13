package com.jobweb.modules.chatbot.service;

import com.jobweb.common.AppException;
import com.jobweb.modules.application.dto.SeekerApplicationSummaryResponse;
import com.jobweb.modules.application.service.ApplicationAtsService;
import com.jobweb.modules.chatbot.dto.ChatAppliedFilters;
import com.jobweb.modules.cv.dto.CvContent;
import com.jobweb.modules.cv.dto.CvResponse;
import com.jobweb.modules.cv.service.CvService;
import com.jobweb.modules.job.dto.CategoryOptionsResponse;
import com.jobweb.modules.job.dto.CompanyPublicResponse;
import com.jobweb.modules.job.dto.JobCardResponse;
import com.jobweb.modules.job.dto.JobDetailResponse;
import com.jobweb.modules.job.dto.JobSearchRequest;
import com.jobweb.modules.job.dto.PortalStatsResponse;
import com.jobweb.modules.job.service.PublicJobService;
import com.jobweb.modules.user.entity.Role;
import com.jobweb.security.UserPrincipal;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
public class JobWebToolExecutor {

    private static final int MAX_TOOL_JOBS = 5;
    private static final int MAX_TEXT_SNIPPET = 700;
    private static final Set<String> ALLOWED_SORTS = Set.of("newest", "salary_desc", "salary_asc", "deadline");

    private final PublicJobService publicJobService;
    private final CvService cvService;
    private final ApplicationAtsService applicationAtsService;

    public JobWebToolExecutor(
            PublicJobService publicJobService,
            CvService cvService,
            ApplicationAtsService applicationAtsService
    ) {
        this.publicJobService = publicJobService;
        this.cvService = cvService;
        this.applicationAtsService = applicationAtsService;
    }

    public List<Map<String, Object>> getFunctionDeclarations(UserPrincipal viewer) {
        List<Map<String, Object>> declarations = new ArrayList<>(getPublicFunctionDeclarations());
        if (viewer != null && viewer.getRole() == Role.SEEKER) {
            declarations.add(Map.of(
                    "name", "get_my_cv_summary",
                    "description", "Read the authenticated job seeker's own default CV career summary (headline, objective, education, experience, skills; no private contact info) to recommend matching jobs or advise on CV fit.",
                    "parameters", Map.of(
                            "type", "OBJECT",
                            "properties", Map.of()
                    )
            ));
            declarations.add(Map.of(
                    "name", "get_my_applications",
                    "description", "Check the authenticated job seeker's own submitted job applications, statuses, and interview schedules.",
                    "parameters", Map.of(
                            "type", "OBJECT",
                            "properties", Map.of(
                                    "status", propEnum("STRING", "Optional status filter.", List.of("SUBMITTED", "REVIEWING", "ACCEPTED", "INTERVIEW", "HIRED", "REJECTED", "WITHDRAWN"))
                            )
                    )
            ));
        }
        return declarations;
    }

    public List<Map<String, Object>> getPublicFunctionDeclarations() {
        List<Map<String, Object>> declarations = new ArrayList<>();

        Map<String, Object> searchProps = new LinkedHashMap<>();
        searchProps.put("keyword", prop("STRING", "Job title, skill, technology, or company keyword (e.g., Java, React, Marketing, QA)."));
        searchProps.put("location", prop("STRING", "City or work location (e.g., Hà Nội, TP. Hồ Chí Minh, Đà Nẵng, Làm việc từ xa)."));
        searchProps.put("industry", prop("STRING", "Industry name (e.g., Công nghệ thông tin, Tài chính - Ngân hàng, Thiết kế & Sản phẩm, Marketing & Truyền thông)."));
        searchProps.put("workType", prop("STRING", "Work arrangement (e.g., Toàn thời gian, Bán thời gian, Hybrid, Thực tập)."));
        searchProps.put("experienceReq", prop("STRING", "Required experience text (e.g., Chưa yêu cầu, 1-2 năm, 3-5 năm)."));
        searchProps.put("salaryText", prop("STRING", "Flexible monthly salary in million VND (e.g., '20 - 35', 'trên 25', 'dưới 15', 'từ 20')."));
        searchProps.put("sort", propEnum("STRING", "Sort order for search results.", List.of("newest", "salary_desc", "salary_asc", "deadline")));
        searchProps.put("limit", prop("INTEGER", "Maximum number of jobs to return (1 to 5, default 5)."));

        declarations.add(Map.of(
                "name", "search_jobs",
                "description", "Search active, approved, non-expired public jobs on JobWeb using natural language criteria.",
                "parameters", Map.of(
                        "type", "OBJECT",
                        "properties", searchProps
                )
        ));

        declarations.add(Map.of(
                "name", "get_job_detail",
                "description", "Get full details (description, requirements, benefits, deadline, company info) of a specific job by its jobId.",
                "parameters", Map.of(
                        "type", "OBJECT",
                        "properties", Map.of(
                                "jobId", prop("INTEGER", "The numeric ID of the job.")
                        ),
                        "required", List.of("jobId")
                )
        ));

        declarations.add(Map.of(
                "name", "get_company_profile",
                "description", "Get public profile and open positions of a hiring company by its companyId.",
                "parameters", Map.of(
                        "type", "OBJECT",
                        "properties", Map.of(
                                "companyId", prop("INTEGER", "The numeric ID of the company/employer.")
                        ),
                        "required", List.of("companyId")
                )
        ));

        declarations.add(Map.of(
                "name", "get_portal_overview",
                "description", "Get real-time JobWeb portal statistics (total open jobs, hiring companies, new jobs in 7 days) and active filter categories.",
                "parameters", Map.of(
                        "type", "OBJECT",
                        "properties", Map.of()
                )
        ));

        return declarations;
    }

    public Map<String, Object> executeTool(
            String toolName,
            Map<String, Object> args,
            UserPrincipal viewer,
            ToolExecutionCollector collector
    ) {
        Map<String, Object> safeArgs = args == null ? Map.of() : args;
        try {
            return switch (toolName) {
                case "search_jobs" -> executeSearchJobs(safeArgs, collector);
                case "get_job_detail" -> executeGetJobDetail(safeArgs, viewer);
                case "get_company_profile" -> executeGetCompanyProfile(safeArgs, collector);
                case "get_portal_overview" -> executeGetPortalOverview();
                case "get_my_cv_summary" -> executeGetMyCvSummary(viewer);
                case "get_my_applications" -> executeGetMyApplications(safeArgs, viewer);
                default -> Map.of("error", "Unknown tool: " + toolName);
            };
        } catch (AppException ex) {
            return Map.of("error", ex.getMessage());
        } catch (Exception ex) {
            return Map.of("error", "Unable to execute tool '" + toolName + "'.");
        }
    }

    private Map<String, Object> executeSearchJobs(Map<String, Object> args, ToolExecutionCollector collector) {
        String keyword = trimToMax(asString(args.get("keyword")), 100);
        String location = trimToMax(asString(args.get("location")), 120);
        String industry = trimToMax(asString(args.get("industry")), 120);
        String workType = trimToMax(asString(args.get("workType")), 60);
        String experienceReq = trimToMax(asString(args.get("experienceReq")), 60);
        String salaryText = trimToMax(asString(args.get("salaryText")), 60);
        String sort = asString(args.get("sort"));
        if (!StringUtils.hasText(sort) || !ALLOWED_SORTS.contains(sort.trim())) {
            sort = "newest";
        } else {
            sort = sort.trim();
        }
        int limit = clampInt(asInteger(args.get("limit")), 1, MAX_TOOL_JOBS, MAX_TOOL_JOBS);

        JobSearchRequest request = new JobSearchRequest(
                keyword,
                location,
                null,
                industry,
                workType,
                experienceReq,
                null,
                salaryText,
                null,
                sort,
                0,
                limit
        );

        Page<JobCardResponse> page = publicJobService.searchJobs(request);
        List<JobCardResponse> jobs = page.getContent();

        collector.recordSearchResult(
                jobs,
                new ChatAppliedFilters(
                        keyword,
                        location,
                        industry,
                        workType,
                        experienceReq,
                        salaryText,
                        sort,
                        page.getTotalElements()
                )
        );

        List<Map<String, Object>> compactJobs = jobs.stream().map(this::toCompactJobMap).toList();
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("totalMatches", page.getTotalElements());
        result.put("returnedCount", compactJobs.size());
        result.put("jobs", compactJobs);
        return result;
    }

    private Map<String, Object> executeGetJobDetail(Map<String, Object> args, UserPrincipal viewer) {
        Long jobId = asLong(args.get("jobId"));
        if (jobId == null || jobId <= 0) {
            return Map.of("error", "Invalid jobId.");
        }
        JobDetailResponse detail = publicJobService.getJobDetail(jobId, viewer);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("id", detail.id());
        result.put("title", detail.title());
        result.put("industry", detail.industryName());
        result.put("location", detail.location());
        result.put("workType", detail.workType());
        result.put("experienceReq", detail.experienceReq());
        result.put("quantity", detail.quantity());
        result.put("hiredCount", detail.hiredCount());
        result.put("remainingQuantity", detail.remainingQuantity());
        result.put("filled", detail.filled());
        result.put("salaryMin", detail.salaryMin());
        result.put("salaryMax", detail.salaryMax());
        result.put("deadline", detail.deadline() == null ? null : detail.deadline().toString());
        result.put("expired", detail.expired());
        result.put("description", truncate(detail.description(), MAX_TEXT_SNIPPET));
        result.put("requirements", truncate(detail.requirements(), MAX_TEXT_SNIPPET));
        result.put("benefits", truncate(detail.benefits(), MAX_TEXT_SNIPPET));
        if (detail.company() != null) {
            Map<String, Object> company = new LinkedHashMap<>();
            company.put("id", detail.company().id());
            company.put("companyName", detail.company().companyName());
            company.put("verified", detail.company().verified());
            company.put("companySize", detail.company().companySize());
            company.put("address", detail.company().address());
            company.put("website", detail.company().website());
            result.put("company", company);
        }
        return result;
    }

    private Map<String, Object> executeGetCompanyProfile(Map<String, Object> args, ToolExecutionCollector collector) {
        Long companyId = asLong(args.get("companyId"));
        if (companyId == null || companyId <= 0) {
            return Map.of("error", "Invalid companyId.");
        }
        CompanyPublicResponse company = publicJobService.getCompanyProfile(companyId);

        List<JobCardResponse> openJobs = company.openJobs() == null ? List.of() : company.openJobs();
        if (!openJobs.isEmpty()) {
            collector.addJobs(openJobs.stream().limit(MAX_TOOL_JOBS).toList());
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("id", company.id());
        result.put("companyName", company.companyName());
        result.put("verified", company.verified());
        result.put("industry", company.industryName());
        result.put("companySize", company.companySize());
        result.put("address", company.address());
        result.put("website", company.website());
        result.put("description", truncate(company.description(), MAX_TEXT_SNIPPET));
        result.put("openJobCount", company.openJobCount());
        result.put("openJobs", openJobs.stream().limit(MAX_TOOL_JOBS).map(this::toCompactJobMap).toList());
        return result;
    }

    private Map<String, Object> executeGetPortalOverview() {
        PortalStatsResponse stats = publicJobService.getPortalStats();
        CategoryOptionsResponse categories = publicJobService.getFilterCategories();

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("openJobs", stats.openJobs());
        result.put("hiringCompanies", stats.hiringCompanies());
        result.put("newJobsLast7Days", stats.newJobsLast7Days());
        result.put("activeIndustriesCount", stats.activeIndustries());
        result.put("industries", categories.industries().stream().map(CategoryOptionsResponse.CategoryOption::name).toList());
        result.put("locations", categories.locations().stream().map(CategoryOptionsResponse.CategoryOption::name).toList());
        result.put("workTypes", categories.workTypes().stream().map(CategoryOptionsResponse.CategoryOption::name).toList());
        return result;
    }

    private Map<String, Object> executeGetMyCvSummary(UserPrincipal viewer) {
        if (viewer == null || viewer.getRole() != Role.SEEKER) {
            return Map.of("error", "Only authenticated job seekers can access personal CV summary.");
        }
        List<CvResponse> cvs = cvService.listMyCvs(viewer.getId());
        if (cvs.isEmpty()) {
            return Map.of(
                    "hasCv", false,
                    "message", "User has not created or uploaded any CV on JobWeb yet."
            );
        }
        CvResponse primary = cvs.get(0);
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("hasCv", true);
        result.put("cvCount", cvs.size());
        result.put("title", primary.title());
        result.put("cvType", primary.cvType());
        result.put("isDefault", primary.isDefault());

        CvContent content = primary.content();
        if (content != null) {
            result.put("headline", content.headline());
            result.put("objective", truncate(content.objective(), MAX_TEXT_SNIPPET));
            if (content.skills() != null) {
                result.put("skills", content.skills().stream()
                        .map(CvContent.SkillItem::name)
                        .filter(StringUtils::hasText)
                        .limit(15)
                        .toList());
            }
            if (content.experience() != null) {
                result.put("experience", content.experience().stream()
                        .limit(5)
                        .map(exp -> Map.of(
                                "company", exp.company() == null ? "" : exp.company(),
                                "role", exp.role() == null ? "" : exp.role(),
                                "period", exp.period() == null ? "" : exp.period()
                        ))
                        .toList());
            }
            if (content.education() != null) {
                result.put("education", content.education().stream()
                        .limit(3)
                        .map(edu -> Map.of(
                                "school", edu.school() == null ? "" : edu.school(),
                                "major", edu.major() == null ? "" : edu.major()
                        ))
                        .toList());
            }
        }
        return result;
    }

    private Map<String, Object> executeGetMyApplications(Map<String, Object> args, UserPrincipal viewer) {
        if (viewer == null || viewer.getRole() != Role.SEEKER) {
            return Map.of("error", "Only authenticated job seekers can view personal applications.");
        }
        String statusFilter = asString(args.get("status"));
        List<SeekerApplicationSummaryResponse> apps = applicationAtsService.listSeekerApplications(viewer.getId(), statusFilter);

        List<Map<String, Object>> compact = apps.stream().limit(10).map(app -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("applicationId", app.id());
            m.put("jobId", app.jobId());
            m.put("jobTitle", app.jobTitle());
            m.put("companyName", app.companyName());
            m.put("status", app.status());
            m.put("interviewTime", app.interviewTime() == null ? null : app.interviewTime().toString());
            m.put("interviewLocation", app.interviewLocation());
            m.put("employerFeedback", truncate(app.employerFeedback(), 200));
            m.put("appliedAt", app.createdAt() == null ? null : app.createdAt().toString());
            return m;
        }).toList();

        return Map.of(
                "totalApplications", apps.size(),
                "applications", compact
        );
    }

    private Map<String, Object> toCompactJobMap(JobCardResponse job) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", job.id());
        map.put("title", job.title());
        map.put("companyId", job.companyId());
        map.put("companyName", job.companyName());
        map.put("companyVerified", job.companyVerified());
        map.put("industry", job.industryName());
        map.put("location", job.location());
        map.put("workType", job.workType());
        map.put("experienceReq", job.experienceReq());
        map.put("salaryMin", job.salaryMin());
        map.put("salaryMax", job.salaryMax());
        map.put("remainingQuantity", job.remainingQuantity());
        map.put("filled", job.filled());
        map.put("deadline", job.deadline() == null ? null : job.deadline().toString());
        return map;
    }

    private static Map<String, Object> prop(String type, String description) {
        return Map.of("type", type, "description", description);
    }

    private static Map<String, Object> propEnum(String type, String description, List<String> enumValues) {
        return Map.of("type", type, "description", description, "enum", enumValues);
    }

    private static String asString(Object value) {
        if (value == null) {
            return null;
        }
        String s = String.valueOf(value).trim();
        return s.isEmpty() ? null : s;
    }

    private static Integer asInteger(Object value) {
        if (value == null) {
            return null;
        }
        if (value instanceof Number num) {
            return num.intValue();
        }
        try {
            return Integer.parseInt(String.valueOf(value).trim());
        } catch (NumberFormatException ex) {
            return null;
        }
    }

    private static Long asLong(Object value) {
        if (value == null) {
            return null;
        }
        if (value instanceof Number num) {
            return num.longValue();
        }
        try {
            return Long.parseLong(String.valueOf(value).trim());
        } catch (NumberFormatException ex) {
            return null;
        }
    }

    private static int clampInt(Integer value, int min, int max, int defaultVal) {
        if (value == null) {
            return defaultVal;
        }
        return Math.max(min, Math.min(max, value));
    }

    private static String trimToMax(String value, int maxLen) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.length() <= maxLen ? trimmed : trimmed.substring(0, maxLen);
    }

    private static String truncate(String value, int maxLen) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.length() <= maxLen ? trimmed : trimmed.substring(0, maxLen) + "...";
    }

    public static class ToolExecutionCollector {
        private final Map<Long, JobCardResponse> jobsById = new LinkedHashMap<>();
        private ChatAppliedFilters appliedFilters;

        public void recordSearchResult(List<JobCardResponse> jobs, ChatAppliedFilters filters) {
            jobsById.clear();
            addJobs(jobs);
            this.appliedFilters = filters;
        }

        public void addJobs(List<JobCardResponse> jobs) {
            if (jobs == null) {
                return;
            }
            for (JobCardResponse job : jobs) {
                if (job != null && job.id() != null && jobsById.size() < MAX_TOOL_JOBS) {
                    jobsById.putIfAbsent(job.id(), job);
                }
            }
        }

        public List<JobCardResponse> getJobs() {
            return List.copyOf(jobsById.values());
        }

        public ChatAppliedFilters getAppliedFilters() {
            return appliedFilters;
        }
    }
}
