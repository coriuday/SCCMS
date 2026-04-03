package com.sccms.complaint;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, UUID> {

    Page<Complaint> findBySubmittedById(UUID userId, Pageable pageable);

    @Query("""
        SELECT c FROM Complaint c
        WHERE (:status IS NULL OR c.status = :status)
        AND (:priority IS NULL OR c.priority = :priority)
        AND (:departmentId IS NULL OR c.department.id = :departmentId)
        AND (:search IS NULL OR LOWER(c.title) LIKE LOWER(CONCAT('%', :search, '%'))
             OR LOWER(c.description) LIKE LOWER(CONCAT('%', :search, '%')))
        """)
    Page<Complaint> findAllWithFilters(
        @Param("status") ComplaintStatus status,
        @Param("priority") Priority priority,
        @Param("departmentId") UUID departmentId,
        @Param("search") String search,
        Pageable pageable
    );

    @Query("""
        SELECT c FROM Complaint c
        WHERE LOWER(c.title) LIKE LOWER(CONCAT('%', :title, '%'))
        AND c.submittedBy.id = :userId
        AND c.createdAt > :since
        """)
    Optional<Complaint> findSimilarComplaints(
        @Param("title") String title,
        @Param("userId") UUID userId,
        @Param("since") LocalDateTime since
    );

    default Optional<Complaint> findSimilarComplaints(String title, UUID userId) {
        return findSimilarComplaints(title, userId, LocalDateTime.now().minusDays(7));
    }

    // Analytics queries
    long countByStatus(ComplaintStatus status);

    @Query("SELECT COUNT(c) FROM Complaint c WHERE c.status = :status")
    long countByStatus(@Param("status") String status);

    long countByPriority(Priority priority);

    @Query("SELECT COUNT(c) FROM Complaint c WHERE c.priority = :priority")
    long countByPriority(@Param("priority") String priority);

    @Query("SELECT COUNT(c) FROM Complaint c WHERE c.createdAt >= :today")
    long countCreatedSince(@Param("today") LocalDateTime today);

    default long countCreatedToday() {
        return countCreatedSince(LocalDateTime.now().toLocalDate().atStartOfDay());
    }

    @Query("""
        SELECT CAST(c.createdAt AS date) AS day, COUNT(c)
        FROM Complaint c
        WHERE c.createdAt BETWEEN :from AND :to
        GROUP BY CAST(c.createdAt AS date)
        ORDER BY day
        """)
    List<Object[]> countByDayBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    @Query("""
        SELECT d.name, AVG((EXTRACT(EPOCH FROM c.resolvedAt) - EXTRACT(EPOCH FROM c.createdAt)) / 3600), COUNT(c)
        FROM Complaint c JOIN c.department d
        WHERE c.resolvedAt IS NOT NULL
        AND c.createdAt BETWEEN :from AND :to
        GROUP BY d.name
        """)
    List<Object[]> avgResolutionByDepartment(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    @Query("""
        SELECT COALESCE(c.category.name, 'Uncategorized'), COUNT(c)
        FROM Complaint c
        GROUP BY c.category.name
        """)
    List<Object[]> countByCategory();

    @Query("SELECT AVG((EXTRACT(EPOCH FROM c.resolvedAt) - EXTRACT(EPOCH FROM c.createdAt)) / 3600) FROM Complaint c WHERE c.resolvedAt IS NOT NULL")
    Double avgResolutionTimeHours();

    @Query(value = """
        SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY EXTRACT(EPOCH FROM (resolved_at - created_at)) / 3600)
        FROM complaints WHERE resolved_at IS NOT NULL
        """, nativeQuery = true)
    Double medianResolutionTimeHours();

    @Query("SELECT MIN((EXTRACT(EPOCH FROM c.resolvedAt) - EXTRACT(EPOCH FROM c.createdAt)) / 3600) FROM Complaint c WHERE c.resolvedAt IS NOT NULL")
    Double minResolutionTimeHours();

    @Query("SELECT MAX((EXTRACT(EPOCH FROM c.resolvedAt) - EXTRACT(EPOCH FROM c.createdAt)) / 3600) FROM Complaint c WHERE c.resolvedAt IS NOT NULL")
    Double maxResolutionTimeHours();
}
