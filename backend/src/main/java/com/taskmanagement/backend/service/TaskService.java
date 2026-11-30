package com.taskmanagement.backend.service;

import com.taskmanagement.backend.dto.DashboardResponse;
import com.taskmanagement.backend.dto.TaskRequest;
import com.taskmanagement.backend.dto.TaskResponse;
import com.taskmanagement.backend.entity.Task;
import com.taskmanagement.backend.entity.TaskStatus;
import com.taskmanagement.backend.entity.User;
import com.taskmanagement.backend.repository.TaskRepository;
import com.taskmanagement.backend.repository.UserRepository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskService(TaskRepository taskRepository,
                       UserRepository userRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    public TaskResponse createTask(TaskRequest request, Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Task task = new Task();

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setDueDate(request.getDueDate());
        task.setUser(user);

        Task savedTask = taskRepository.save(task);

        return new TaskResponse(
                savedTask.getId(),
                savedTask.getTitle(),
                savedTask.getDescription(),
                savedTask.getDueDate(),
                savedTask.getStatus()
        );
    }
    
    

public List<TaskResponse> getAllTasks(Long userId) {

    List<Task> tasks = taskRepository.findAllByUserId(userId);

    return tasks.stream()
            .map(task -> new TaskResponse(
                    task.getId(),
                    task.getTitle(),
                    task.getDescription(),
                    task.getDueDate(),
                    task.getStatus()
            ))
            .toList();
}


public TaskResponse getTaskById(Long taskId, Long userId) {

    Task task = taskRepository.findByIdAndUserId(taskId, userId).orElseThrow(() ->
    new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Task not found"
    ));
//            .orElseThrow(() ->
//                    new RuntimeException("Task not found"));

    return new TaskResponse(
            task.getId(),
            task.getTitle(),
            task.getDescription(),
            task.getDueDate(),
            task.getStatus()
    );
}


public TaskResponse updateTask(
        Long taskId, Long userId, TaskRequest request) {

    Task task = taskRepository.findByIdAndUserId(taskId, userId)
            .orElseThrow(() ->
                    new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Task not found"
                    ));

    task.setTitle(request.getTitle());
    task.setDescription(request.getDescription());
    task.setDueDate(request.getDueDate());

    if (request.getStatus() != null) {
        task.setStatus(request.getStatus());
    }

    Task updatedTask = taskRepository.save(task);

    return new TaskResponse(
            updatedTask.getId(),
            updatedTask.getTitle(),
            updatedTask.getDescription(),
            updatedTask.getDueDate(),
            updatedTask.getStatus()
    );
}

public void deleteTask(Long taskId, Long userId) {

    Task task = taskRepository.findByIdAndUserId(taskId, userId)
            .orElseThrow(() ->
                    new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Task not found"
                    ));

    taskRepository.delete(task);
}

public List<TaskResponse> searchTasks(
        Long userId, TaskStatus status, String title) {

    if (title != null && title.isBlank()) {
        title = null;
    }

    List<Task> tasks = taskRepository.searchTasks(userId, status, title);

    return tasks.stream()
            .map(task -> new TaskResponse(
                    task.getId(),
                    task.getTitle(),
                    task.getDescription(),
                    task.getDueDate(),
                    task.getStatus()
            ))
            .toList();
}

public DashboardResponse getDashboardStats(Long userId) {

    long total = taskRepository.countByUserId(userId);

    long pending = taskRepository.countByUserIdAndStatus(
            userId, TaskStatus.TODO);

    long inProgress = taskRepository.countByUserIdAndStatus(
            userId, TaskStatus.IN_PROGRESS);

    long completed = taskRepository.countByUserIdAndStatus(
            userId, TaskStatus.COMPLETED);

    long overdue = taskRepository.countByUserIdAndDueDateBeforeAndStatusNot(
            userId, LocalDate.now(), TaskStatus.COMPLETED);

    return new DashboardResponse(
            total, pending, inProgress, completed, overdue);
}


}
