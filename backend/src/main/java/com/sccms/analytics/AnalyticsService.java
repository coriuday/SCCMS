package com.sccms.analytics;

import com.sccms.complaint.ComplaintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final ComplaintRepository complaintRepository;

    @Transactional(readOnly = true)
    public Map<String, Object> getOverview() {
        Map<String, Object> overview = new HashMap<>();
        overview.put("total", complaintRepository.count());
        overview.put("pending", complaintRepository.countByStatus("PENDING"));
        overview.put("inProgress", complaintRepository.countByStatus("IN_PROGRESS"));
        overview.put("resolved", complaintRepository.countByStatus("RESOLVED"));
        overview.put("escalated", complaintRepository.countByStatus("ESCALATED"));
        overview.put("critical", complaintRepository.countByPriority("CRITICAL"));
        overview.put("todayNew", complaintRepository.countCreatedToday());
        return overview;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getTrends(int days) {
        LocalDateTime from = LocalDate.now().minusDays(days).atStartOfDay();
        List<Object[]> raw = complaintRepository.countByDayBetween(from, LocalDateTime.now());
        List<Map<String, Object>> series = new ArrayList<>();
        for (Object[] row : raw) {
            series.add(Map.of("date", row[0].toString(), "count", row[1]));
        }
        return Map.of("days", days, "series", series);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getDepartmentPerformance(LocalDate from, LocalDate to) {
        List<Object[]> raw = complaintRepository.avgResolutionByDepartment(
            from.atStartOfDay(), to.atTime(23, 59));
        List<Map<String, Object>> data = new ArrayList<>();
        for (Object[] row : raw) {
            data.add(Map.of("department", row[0], "avgHours", row[1], "total", row[2]));
        }
        return Map.of("from", from, "to", to, "departments", data);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getCategoryDistribution() {
        List<Object[]> raw = complaintRepository.countByCategory();
        List<Map<String, Object>> data = new ArrayList<>();
        for (Object[] row : raw) {
            data.add(Map.of("category", row[0], "count", row[1]));
        }
        return Map.of("categories", data);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getResolutionTimeStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("avgHours", complaintRepository.avgResolutionTimeHours());
        stats.put("medianHours", complaintRepository.medianResolutionTimeHours());
        stats.put("fastest", complaintRepository.minResolutionTimeHours());
        stats.put("slowest", complaintRepository.maxResolutionTimeHours());
        return stats;
    }
}
