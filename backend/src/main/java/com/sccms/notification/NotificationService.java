package com.sccms.notification;

import com.sccms.complaint.Complaint;
import com.sccms.complaint.ComplaintStatus;
import com.sccms.exception.ResourceNotFoundException;
import com.sccms.user.Role;
import com.sccms.user.User;
import com.sccms.user.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @Async
    @Transactional
    public void notifyAdminsNewComplaint(Complaint complaint) {
        List<User> admins = userRepository.findAll().stream()
            .filter(u -> u.getRole() == Role.ADMIN || u.getRole() == Role.SUPER_ADMIN)
            .toList();

        for (User admin : admins) {
            Notification notif = Notification.builder()
                .user(admin)
                .complaint(complaint)
                .type(NotificationType.SYSTEM)
                .title("New Complaint: " + complaint.getTicketNumber())
                .message("A new complaint \"" + complaint.getTitle() + "\" has been submitted.")
                .build();
            notificationRepository.save(notif);
            sendRealTime(admin.getId(), notif);
        }
        log.debug("Notified {} admins about complaint {}", admins.size(), complaint.getTicketNumber());
    }

    @Async
    @Transactional
    public void notifyComplaintStatusChange(Complaint complaint, ComplaintStatus previousStatus) {
        User submitter = complaint.getSubmittedBy();
        Notification notif = Notification.builder()
            .user(submitter)
            .complaint(complaint)
            .type(NotificationType.STATUS_UPDATE)
            .title("Status Updated: " + complaint.getTicketNumber())
            .message(String.format("Your complaint status changed from %s to %s.",
                previousStatus, complaint.getStatus()))
            .build();
        notificationRepository.save(notif);
        sendRealTime(submitter.getId(), notif);

        // If assigned, also notify assignee
        if (complaint.getAssignedTo() != null &&
            !complaint.getAssignedTo().getId().equals(submitter.getId())) {
            Notification assigneeNotif = Notification.builder()
                .user(complaint.getAssignedTo())
                .complaint(complaint)
                .type(NotificationType.ASSIGNMENT)
                .title("Complaint Assigned: " + complaint.getTicketNumber())
                .message("You have been assigned to complaint: " + complaint.getTitle())
                .build();
            notificationRepository.save(assigneeNotif);
            sendRealTime(complaint.getAssignedTo().getId(), assigneeNotif);
        }
    }

    @Transactional(readOnly = true)
    public Page<Notification> getMyNotifications(UUID userId, Pageable pageable) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId, pageable);
    }

    @Transactional
    public Notification markAsRead(UUID notificationId, UUID userId) {
        Notification notif = notificationRepository.findById(notificationId)
            .orElseThrow(() -> new ResourceNotFoundException("Notification", "id", notificationId));

        if (!notif.getUser().getId().equals(userId)) {
            throw new ResourceNotFoundException("Notification", "id", notificationId);
        }

        notif.setIsRead(true);
        notif.setReadAt(LocalDateTime.now());
        return notificationRepository.save(notif);
    }

    @Transactional
    public void markAllAsRead(UUID userId) {
        notificationRepository.markAllAsRead(userId);
    }

    @Transactional(readOnly = true)
    public long getUnreadCount(UUID userId) {
        return notificationRepository.countByUserIdAndIsReadFalse(userId);
    }

    private void sendRealTime(UUID userId, Notification notification) {
        try {
            messagingTemplate.convertAndSendToUser(
                userId.toString(),
                "/queue/notifications",
                notification
            );
        } catch (Exception ex) {
            log.warn("Failed to send real-time notification: {}", ex.getMessage());
        }
    }
}
