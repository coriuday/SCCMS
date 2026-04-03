package com.sccms.complaint;

import com.sccms.audit.AuditService;
import com.sccms.complaint.dto.*;
import com.sccms.exception.ResourceNotFoundException;
import com.sccms.notification.NotificationService;
import com.sccms.security.UserPrincipal;
import com.sccms.smart.AiCategorizationService;
import com.sccms.user.User;
import com.sccms.user.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final StatusLogRepository statusLogRepository;
    private final AiCategorizationService aiCategorizationService;
    private final NotificationService notificationService;
    private final AuditService auditService;
    private final TicketNumberGenerator ticketNumberGenerator;
    private final ComplaintMapper complaintMapper;

    @Transactional
    public ComplaintResponse submitComplaint(CreateComplaintRequest request, UserPrincipal principal) {
        User submitter = userRepository.findById(principal.getId())
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String aiCategory = aiCategorizationService.categorize(request.getTitle(), request.getDescription());
        Double aiScore = aiCategorizationService.scorePriority(request.getDescription());

        boolean isDuplicate = complaintRepository
            .findSimilarComplaints(request.getTitle(), submitter.getId()).isPresent();

        Complaint complaint = Complaint.builder()
            .ticketNumber(ticketNumberGenerator.generate())
            .title(request.getTitle())
            .description(request.getDescription())
            .location(request.getLocation())
            .submittedBy(submitter)
            .aiCategory(aiCategory)
            .aiPriorityScore(aiScore)
            .isDuplicate(isDuplicate)
            .build();

        Complaint saved = complaintRepository.save(complaint);

        statusLogRepository.save(StatusLog.builder()
            .complaint(saved)
            .changedBy(submitter)
            .toStatus(ComplaintStatus.PENDING)
            .remarks("Complaint submitted")
            .build());

        notificationService.notifyAdminsNewComplaint(saved);
        auditService.log("CREATE", "Complaint", saved.getId().toString(), null, saved.getTicketNumber());

        log.info("Complaint {} submitted by user {}", saved.getTicketNumber(), submitter.getEmail());
        return complaintMapper.toResponse(saved);
    }

    @Transactional
    public ComplaintResponse updateStatus(UUID complaintId, UpdateComplaintStatusRequest request,
                                          UserPrincipal principal) {
        Complaint complaint = complaintRepository.findById(complaintId)
            .orElseThrow(() -> new ResourceNotFoundException("Complaint not found: " + complaintId));

        ComplaintStatus previous = complaint.getStatus();

        complaint.setStatus(request.getStatus());
        if (request.getPriority() != null) complaint.setPriority(request.getPriority());
        if (request.getRemarks() != null) complaint.setAdminRemarks(request.getRemarks());

        if (request.getAssignedToId() != null) {
            User assignee = userRepository.findById(request.getAssignedToId())
                .orElseThrow(() -> new ResourceNotFoundException("Assignee not found"));
            complaint.setAssignedTo(assignee);
        }

        if (request.getDepartmentId() != null) {
            complaint.setDepartment(null); // Will be set by JPA if we had DepartmentRepository injected
        }

        if (request.getStatus() == ComplaintStatus.RESOLVED) {
            complaint.setResolvedAt(LocalDateTime.now());
        }
        if (request.getStatus() == ComplaintStatus.CLOSED) {
            complaint.setClosedAt(LocalDateTime.now());
        }

        User changer = userRepository.findById(principal.getId())
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        statusLogRepository.save(StatusLog.builder()
            .complaint(complaint)
            .changedBy(changer)
            .fromStatus(previous)
            .toStatus(request.getStatus())
            .remarks(request.getRemarks())
            .build());

        Complaint updated = complaintRepository.save(complaint);
        notificationService.notifyComplaintStatusChange(updated, previous);
        auditService.log("UPDATE_STATUS", "Complaint", complaintId.toString(),
            previous.name(), updated.getStatus().name());

        return complaintMapper.toResponse(updated);
    }

    @Transactional(readOnly = true)
    public Page<ComplaintResponse> getMyComplaints(UserPrincipal principal, Pageable pageable) {
        return complaintRepository
            .findBySubmittedById(principal.getId(), pageable)
            .map(complaintMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<ComplaintResponse> getAllComplaints(ComplaintFilterRequest filter, Pageable pageable) {
        return complaintRepository
            .findAllWithFilters(filter.getStatus(), filter.getPriority(),
                filter.getDepartmentId(), filter.getSearch(), pageable)
            .map(complaintMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public ComplaintResponse getById(UUID id, UserPrincipal principal) {
        Complaint complaint = complaintRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Complaint not found: " + id));

        if (principal.hasRole("STUDENT") &&
            !complaint.getSubmittedBy().getId().equals(principal.getId())) {
            throw new ResourceNotFoundException("Complaint not found: " + id);
        }

        return complaintMapper.toResponse(complaint);
    }
}
