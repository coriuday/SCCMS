package com.sccms.complaint;

import com.sccms.complaint.dto.ComplaintResponse;
import org.springframework.stereotype.Component;

@Component
public class ComplaintMapper {

    public ComplaintResponse toResponse(Complaint complaint) {
        return ComplaintResponse.builder()
            .id(complaint.getId())
            .ticketNumber(complaint.getTicketNumber())
            .title(complaint.getTitle())
            .description(complaint.getDescription())
            .location(complaint.getLocation())
            .status(complaint.getStatus())
            .priority(complaint.getPriority())
            .categoryName(complaint.getCategory() != null ? complaint.getCategory().getName() : null)
            .departmentName(complaint.getDepartment() != null ? complaint.getDepartment().getName() : null)
            .submittedByName(complaint.getSubmittedBy().getFullName())
            .assignedToName(complaint.getAssignedTo() != null ? complaint.getAssignedTo().getFullName() : null)
            .adminRemarks(complaint.getAdminRemarks())
            .aiCategory(complaint.getAiCategory())
            .isDuplicate(complaint.getIsDuplicate())
            .resolvedAt(complaint.getResolvedAt())
            .createdAt(complaint.getCreatedAt())
            .updatedAt(complaint.getUpdatedAt())
            .build();
    }
}
