package com.taskmanagement.backend.repository;

import com.taskmanagement.backend.entity.Task;
import com.taskmanagement.backend.entity.TaskStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findAllByUserId(Long userId);

    Optional<Task> findByIdAndUserId(Long taskId, Long userId);
    
    @Query("""
            SELECT t FROM Task t
            WHERE t.user.id = :userId
            AND (:status IS NULL OR t.status = :status)
            AND (:title IS NULL OR LOWER(t.title) LIKE LOWER(CONCAT('%', :title, '%')))
        """)
        List<Task> searchTasks(
                @Param("userId") Long userId,
                @Param("status") TaskStatus status,
                @Param("title") String title
        );
    
    long countByUserId(Long userId);

    long countByUserIdAndStatus(Long userId, TaskStatus status);

    long countByUserIdAndDueDateBeforeAndStatusNot(
            Long userId, LocalDate date, TaskStatus status);
}
