# Task Management Application

A full-stack Task Management Application built using **Java, Spring Boot, React, and MySQL**. It allows users to register, log in, manage their personal tasks, track progress, and monitor deadlines through a dashboard.

## Features

### User Authentication

- User registration and login.
- Logout functionality.
- Session-based authentication using HTTP Session.
- Users can access only their own tasks.

### Task Management

- Create new tasks.
- View all personal tasks.
- View individual task details.
- Update existing tasks.
- Delete tasks.
- Assign due dates and task descriptions.
- Manage task status:
  - TODO
  - IN_PROGRESS
  - COMPLETED

### Search and Filtering

- Search tasks by title.
- Filter tasks by status.
- Reset search and filters.

### Dashboard

- Display total tasks.
- Display pending tasks.
- Display in-progress tasks.
- Display completed tasks.
- Display overdue tasks.
- Task completion percentage.
- Visual progress bar.
- Motivational messages based on completion progress.

## Technologies Used

| Area              | Technologies                      |
| ----------------- | --------------------------------- |
| Frontend          | React.js, JavaScript, HTML        |
| Styling           | Tailwind CSS                      |
| Routing           | React Router                      |
| Backend           | Java 21, Spring Boot              |
| ORM               | Spring Data JPA, Hibernate        |
| Database          | MySQL                             |
| API Testing       | Postman                           |
| Build Tool        | Maven                             |
| Development Tools | VS Code, Eclipse, MySQL Workbench |

## Project Architecture

The application follows a client-server architecture.

```text
              React Frontend
                    |
                    | REST API
                    |
              Spring Boot
                    |
              Service Layer
                    |
             Repository Layer
                    |
                 MySQL
```

### Frontend

Handles the user interface, navigation, authentication state, task operations, and dashboard.

### Backend

Handles REST API requests, business logic, session management, validation, and database operations.

### Database

Stores user information and task details.

## Database Design

Database name: `task_management`

### Users Table

| Column     | Description           |
| ---------- | --------------------- |
| id         | Primary key           |
| name       | User name             |
| email      | Unique email address  |
| password   | User password         |
| created_at | Account creation date |

### Tasks Table

| Column      | Description                   |
| ----------- | ----------------------------- |
| id          | Primary key                   |
| title       | Task title                    |
| description | Task description              |
| due_date    | Task deadline                 |
| status      | Task status                   |
| created_at  | Task creation date            |
| user_id     | Foreign key referencing users |

### Relationship

- One user can have multiple tasks.
- Each task belongs to one user.
- Relationship: One-to-Many.

## Project Structure

### Backend

```text
task-management-backend/
├── src/main/java/com/taskmanagement/backend/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── entity/
│   ├── dto/
│   ├── exception/
│   ├── config/
│   └── TaskmangementApplication.java
│
├── src/main/resources/
│   └── application.properties
│
└── pom.xml
```

### Frontend

```text
task-management-frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── AppLayout.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── StatusBadge.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Tasks.jsx
│   │   ├── TaskDetails.jsx
│   │   └── NotFound.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── vite.config.js
```

## REST API Endpoints

Base URL:

```text
http://localhost:8081/api
```

### Authentication APIs

| Method | Endpoint         | Description                |
| ------ | ---------------- | -------------------------- |
| POST   | `/auth/register` | Register a new user        |
| POST   | `/auth/login`    | Login user                 |
| POST   | `/auth/logout`   | Logout user                |
| GET    | `/auth/me`       | Get current logged-in user |

### Task APIs

| Method | Endpoint           | Description              |
| ------ | ------------------ | ------------------------ |
| POST   | `/tasks`           | Create a task            |
| GET    | `/tasks`           | Get all user tasks       |
| GET    | `/tasks/{taskId}`  | Get task by ID           |
| PUT    | `/tasks/{taskId}`  | Update a task            |
| DELETE | `/tasks/{taskId}`  | Delete a task            |
| GET    | `/tasks/dashboard` | Get dashboard statistics |

### Search and Filter Examples

Search by title:

```text
GET /api/tasks?title=Spring
```

Filter by status:

```text
GET /api/tasks?status=TODO
```

Search and filter together:

```text
GET /api/tasks?title=Spring&status=TODO
```

## Installation and Setup

### Prerequisites

Install the following:

- Java 21
- Node.js and npm
- MySQL 8.0+
- Maven
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd YOUR_PROJECT_FOLDER
```

### 2. Create MySQL Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE task_management;
```

### 3. Configure Backend

Open the backend project and update `application.properties`:

```properties
server.port=8081

spring.datasource.url=jdbc:mysql://localhost:3306/task_management
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Use your own MySQL credentials.

### 4. Run Backend

Open a terminal in the backend project directory:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8081
```

### 5. Install Frontend Dependencies

Open another terminal in the frontend directory:

```bash
npm install
```

### 6. Run Frontend

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

## Application Workflow

1. A new user registers an account.
2. The user logs in.
3. The backend creates an authenticated HTTP session.
4. The user accesses the dashboard.
5. The user creates, views, updates, searches, filters, and deletes tasks.
6. Dashboard statistics update based on task information.
7. The user logs out, invalidating the session.

## Key Concepts Implemented

- RESTful API development.
- Spring Boot layered architecture.
- Dependency Injection.
- Spring Data JPA and Hibernate.
- Entity relationships.
- MySQL database integration.
- HTTP Session-based authentication.
- React functional components and hooks.
- React Context API.
- React Router and protected routes.
- API integration using Fetch.
- Form validation and exception handling.
- Search and filtering.
- Dashboard statistics.

## Future Enhancements

- Password hashing and stronger authentication.
- Task priority levels.
- Task categories.
- Notifications and reminders.
- Task sorting.
- Deployment to cloud platforms.
- Unit and integration testing.

## Security Note

This project uses HTTP Session-based authentication for learning purposes. The current password implementation is not suitable for production. Password hashing, such as BCrypt, HTTPS, secure cookie settings, and appropriate CSRF protection should be implemented before real-world deployment.

## Author

## Mahesh

**Software Developer**

Developed as a full-stack project to practice Java backend development, Spring Boot, React.js, REST APIs, and MySQL database integration.
