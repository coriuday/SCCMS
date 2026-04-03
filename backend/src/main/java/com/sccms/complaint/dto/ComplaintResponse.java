package com.sccms.complaint.dto;

import com.sccms.complaint.ComplaintStatus;
import com.sccms.complaint.Priority;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data @Builder
public class ComplaintResponse {
    private UUID id;
    private String ticketNumber;
    private String title;
    private String description;
    private String location;
    private ComplaintStatus status;
    private Priority priority;
    private String categoryName;
    private String departmentName;
    private String submittedByName;
    private String assignedToName;
    private String adminRemarks;
    private String aiCategory;
    private Boolean isDuplicate;
    private LocalDateTime resolvedAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
