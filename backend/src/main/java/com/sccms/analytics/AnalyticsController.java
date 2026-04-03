package com.sccms.analytics;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
@Tag(name = "Analytics", description = "Complaint trends and performance metrics")
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/overview")
    @Operation(summary = "Dashboard overview — counts by status")
    public ResponseEntity<Map<String, Object>> overview() {
        return ResponseEntity.ok(analyticsService.getOverview());
    }

    @GetMapping("/trends")
    @Operation(summary = "Complaint volume over time")
    public ResponseEntity<Map<String, Object>> trends(
            @RequestParam(defaultValue = "30") int days) {
        return ResponseEntity.ok(analyticsService.getTrends(days));
    }

    @GetMapping("/department-performance")
    @Operation(summary = "Avg resolution time per department")
    public ResponseEntity<Map<String, Object>> departmentPerformance(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        return ResponseEntity.ok(analyticsService.getDepartmentPerformance(from, to));
    }

    @GetMapping("/category-distribution")
    @Operation(summary = "Complaints grouped by category")
    public ResponseEntity<Map<String, Object>> categoryDistribution() {
        return ResponseEntity.ok(analyticsService.getCategoryDistribution());
    }

    @GetMapping("/resolution-time")
    @Operation(summary = "Average and median resolution times")
    public ResponseEntity<Map<String, Object>> resolutionTime() {
        return ResponseEntity.ok(analyticsService.getResolutionTimeStats());
    }
}
