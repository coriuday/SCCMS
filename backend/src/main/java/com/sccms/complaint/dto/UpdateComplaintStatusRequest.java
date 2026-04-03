package com.sccms.complaint.dto;

import com.sccms.complaint.ComplaintStatus;
import com.sccms.complaint.Priority;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class UpdateComplaintStatusRequest {

    @NotNull(message = "Status is required")
    private ComplaintStatus status;

    private Priority priority;

    private UUID assignedToId;

    private UUID departmentId;

    private String remarks;
}
