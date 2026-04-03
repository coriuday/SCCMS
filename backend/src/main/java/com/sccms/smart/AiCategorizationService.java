package com.sccms.smart;

import com.sccms.complaint.ComplaintRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * AI-based categorization and priority scoring.
 *
 * In production: swap the keyword logic for a call to
 * an external ML model endpoint (e.g. AWS SageMaker, Vertex AI,
 * or a self-hosted FastAPI service wrapping sentence-transformers).
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AiCategorizationService {

    private final ComplaintRepository complaintRepository;

    private static final Map<String, List<String>> CATEGORY_KEYWORDS = Map.of(
        "INFRASTRUCTURE",   List.of("broken", "repair", "leak", "pipe", "wall", "ceiling", "roof", "flood"),
        "IT_SUPPORT",       List.of("internet", "wifi", "computer", "printer", "network", "software", "lab"),
        "CLEANLINESS",      List.of("dirty", "garbage", "waste", "clean", "hygiene", "toilet", "bathroom"),
        "SAFETY",           List.of("unsafe", "accident", "fire", "emergency", "hazard", "danger", "security"),
        "ACADEMIC",         List.of("teacher", "faculty", "exam", "assignment", "timetable", "class", "lecture"),
        "TRANSPORT",        List.of("bus", "vehicle", "parking", "transport", "shuttle", "route"),
        "HOSTEL",           List.of("hostel", "room", "dorm", "warden", "mess", "canteen", "food")
    );

    private static final Map<String, Double> PRIORITY_SIGNALS = Map.of(
        "urgent",      0.9,
        "emergency",   1.0,
        "immediately", 0.85,
        "critical",    0.95,
        "dangerous",   0.9,
        "broken",      0.6,
        "not working", 0.5,
        "issue",       0.3,
        "suggest",     0.1
    );

    public String categorize(String title, String description) {
        String combined = (title + " " + description).toLowerCase();
        String bestCategory = "GENERAL";
        int maxMatches = 0;

        for (Map.Entry<String, List<String>> entry : CATEGORY_KEYWORDS.entrySet()) {
            int matches = (int) entry.getValue().stream()
                .filter(combined::contains)
                .count();
            if (matches > maxMatches) {
                maxMatches = matches;
                bestCategory = entry.getKey();
            }
        }

        log.debug("AI categorized complaint as: {} (score: {})", bestCategory, maxMatches);
        return bestCategory;
    }

    public Double scorePriority(String description) {
        String lower = description.toLowerCase();
        return PRIORITY_SIGNALS.entrySet().stream()
            .filter(e -> lower.contains(e.getKey()))
            .mapToDouble(Map.Entry::getValue)
            .max()
            .orElse(0.2);
    }

    public boolean detectDuplicate(String title, UUID submittedById) {
        return complaintRepository.findSimilarComplaints(title, submittedById).isPresent();
    }
}
