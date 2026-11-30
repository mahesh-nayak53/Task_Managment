package com.taskmanagement.backend.controller;
import com.taskmanagement.backend.dto.DashboardResponse;
import com.taskmanagement.backend.dto.TaskRequest;
import com.taskmanagement.backend.dto.TaskResponse;
import com.taskmanagement.backend.entity.TaskStatus;
import com.taskmanagement.backend.service.TaskService;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TaskResponse createTask(
            @Valid @RequestBody TaskRequest request,
            HttpSession session) {

        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Please login first"
            );
        }

        return taskService.createTask(request, userId);
    }
    

@GetMapping("/{taskId}")
public TaskResponse getTaskById(
        @PathVariable Long taskId,
        HttpSession session) {

    Long userId = (Long) session.getAttribute("userId");

    if (userId == null) {
        throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Please login first"
        );
    }

    return taskService.getTaskById(taskId, userId);
}


@PutMapping("/{taskId}")
public TaskResponse updateTask(
        @PathVariable Long taskId,
        @Valid @RequestBody TaskRequest request,
        HttpSession session) {

    Long userId = (Long) session.getAttribute("userId");

    if (userId == null) {
        throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Please login first"
        );
    }

    return taskService.updateTask(taskId, userId, request);
}


@DeleteMapping("/{taskId}")
@ResponseStatus(HttpStatus.NO_CONTENT)
public void deleteTask(
        @PathVariable Long taskId,
        HttpSession session) {

    Long userId = (Long) session.getAttribute("userId");

    if (userId == null) {
        throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Please login first"
        );
    }

    taskService.deleteTask(taskId, userId);
}

@GetMapping
public List<TaskResponse> searchTasks(
        @RequestParam(required = false) TaskStatus status,
        @RequestParam(required = false) String title,
        HttpSession session) {

    Long userId = (Long) session.getAttribute("userId");

    if (userId == null) {
        throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED, "Please login first");
    }

    return taskService.searchTasks(userId, status, title);
}

@GetMapping("/dashboard")
public DashboardResponse getDashboardStats(HttpSession session) {

    Long userId = (Long) session.getAttribute("userId");

    if (userId == null) {
        throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED, "Please login first");
    }

    return taskService.getDashboardStats(userId);
}
}
