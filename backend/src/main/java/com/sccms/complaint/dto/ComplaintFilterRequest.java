package com.sccms.complaint.dto;

import com.sccms.complaint.ComplaintStatus;
import com.sccms.complaint.Priority;
import lombok.Data;

import java.util.UUID;

@Data
public class ComplaintFilterRequest {

    private ComplaintStatus status;
    private Priority priority;
    private UUID departmentId;
    private String search;
}
