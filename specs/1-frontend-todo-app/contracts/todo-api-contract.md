# API Contract: Todo Application Frontend-Backend Interface

## Overview
This document defines the API contracts between the frontend and backend for the Todo application. These contracts specify the expected request/response formats and behaviors.

## Authentication Headers
All authenticated requests must include the following header:
```
Authorization: Bearer <JWT_TOKEN>
```

## API Endpoints

### 1. Get User's Tasks
**Endpoint**: `GET /api/tasks`
**Description**: Retrieves all tasks belonging to the authenticated user
**Authentication Required**: Yes

#### Request
- Method: GET
- Headers:
  - Authorization: Bearer `<JWT_TOKEN>`
- Query Parameters:
  - status (optional): Filter by completion status (all|completed|pending)
  - priority (optional): Filter by priority (all|low|medium|high)
  - search (optional): Search term for title/description
  - sort (optional): Sort field (createdAt|updatedAt|dueDate|priority)
  - order (optional): Sort order (asc|desc)
  - page (optional): Page number for pagination
  - limit (optional): Number of items per page

#### Response
- Success: 200 OK
- Body:
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-string",
      "title": "Task title",
      "description": "Task description",
      "completed": false,
      "createdAt": "2023-01-01T00:00:00.000Z",
      "updatedAt": "2023-01-01T00:00:00.000Z",
      "dueDate": "2023-12-31T23:59:59.000Z",
      "priority": "medium",
      "userId": "user-uuid"
    }
  ],
  "message": "Tasks retrieved successfully",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

- Error: 401 Unauthorized (invalid/expired token)
- Error: 403 Forbidden (attempting to access another user's data)
- Error: 500 Internal Server Error (server error)

### 2. Create New Task
**Endpoint**: `POST /api/tasks`
**Description**: Creates a new task for the authenticated user
**Authentication Required**: Yes

#### Request
- Method: POST
- Headers:
  - Content-Type: application/json
  - Authorization: Bearer `<JWT_TOKEN>`
- Body:
```json
{
  "title": "New task title",
  "description": "Task description (optional)",
  "dueDate": "2023-12-31T23:59:59.000Z (optional)",
  "priority": "medium (optional, default: medium)"
}
```

#### Response
- Success: 201 Created
- Body:
```json
{
  "success": true,
  "data": {
    "id": "new-task-uuid",
    "title": "New task title",
    "description": "Task description",
    "completed": false,
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z",
    "dueDate": "2023-12-31T23:59:59.000Z",
    "priority": "medium",
    "userId": "user-uuid"
  },
  "message": "Task created successfully"
}
```

- Error: 400 Bad Request (validation error)
- Error: 401 Unauthorized (invalid/expired token)
- Error: 403 Forbidden (attempting to create task for another user)
- Error: 500 Internal Server Error (server error)

### 3. Get Specific Task
**Endpoint**: `GET /api/tasks/{id}`
**Description**: Retrieves a specific task by ID
**Authentication Required**: Yes

#### Request
- Method: GET
- Headers:
  - Authorization: Bearer `<JWT_TOKEN>`
- Path Parameter:
  - id: Task UUID

#### Response
- Success: 200 OK
- Body:
```json
{
  "success": true,
  "data": {
    "id": "task-uuid",
    "title": "Task title",
    "description": "Task description",
    "completed": false,
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z",
    "dueDate": "2023-12-31T23:59:59.000Z",
    "priority": "medium",
    "userId": "user-uuid"
  },
  "message": "Task retrieved successfully"
}
```

- Error: 401 Unauthorized (invalid/expired token)
- Error: 403 Forbidden (attempting to access another user's task)
- Error: 404 Not Found (task doesn't exist)
- Error: 500 Internal Server Error (server error)

### 4. Update Task
**Endpoint**: `PUT /api/tasks/{id}`
**Description**: Updates a specific task by ID
**Authentication Required**: Yes

#### Request
- Method: PUT
- Headers:
  - Content-Type: application/json
  - Authorization: Bearer `<JWT_TOKEN>`
- Path Parameter:
  - id: Task UUID
- Body:
```json
{
  "title": "Updated task title",
  "description": "Updated task description",
  "dueDate": "2023-12-31T23:59:59.000Z",
  "priority": "high",
  "completed": false
}
```

#### Response
- Success: 200 OK
- Body:
```json
{
  "success": true,
  "data": {
    "id": "task-uuid",
    "title": "Updated task title",
    "description": "Updated task description",
    "completed": false,
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z",
    "dueDate": "2023-12-31T23:59:59.000Z",
    "priority": "high",
    "userId": "user-uuid"
  },
  "message": "Task updated successfully"
}
```

- Error: 400 Bad Request (validation error)
- Error: 401 Unauthorized (invalid/expired token)
- Error: 403 Forbidden (attempting to update another user's task)
- Error: 404 Not Found (task doesn't exist)
- Error: 500 Internal Server Error (server error)

### 5. Toggle Task Completion
**Endpoint**: `PATCH /api/tasks/{id}/complete`
**Description**: Toggles the completion status of a specific task
**Authentication Required**: Yes

#### Request
- Method: PATCH
- Headers:
  - Content-Type: application/json
  - Authorization: Bearer `<JWT_TOKEN>`
- Path Parameter:
  - id: Task UUID
- Body:
```json
{
  "completed": true
}
```

#### Response
- Success: 200 OK
- Body:
```json
{
  "success": true,
  "data": {
    "id": "task-uuid",
    "title": "Task title",
    "description": "Task description",
    "completed": true,
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z",
    "dueDate": "2023-12-31T23:59:59.000Z",
    "priority": "medium",
    "userId": "user-uuid"
  },
  "message": "Task completion status updated"
}
```

- Error: 400 Bad Request (validation error)
- Error: 401 Unauthorized (invalid/expired token)
- Error: 403 Forbidden (attempting to update another user's task)
- Error: 404 Not Found (task doesn't exist)
- Error: 500 Internal Server Error (server error)

### 6. Delete Task
**Endpoint**: `DELETE /api/tasks/{id}`
**Description**: Deletes a specific task by ID
**Authentication Required**: Yes

#### Request
- Method: DELETE
- Headers:
  - Authorization: Bearer `<JWT_TOKEN>`
- Path Parameter:
  - id: Task UUID

#### Response
- Success: 200 OK
- Body:
```json
{
  "success": true,
  "data": {
    "id": "deleted-task-uuid"
  },
  "message": "Task deleted successfully"
}
```

- Error: 401 Unauthorized (invalid/expired token)
- Error: 403 Forbidden (attempting to delete another user's task)
- Error: 404 Not Found (task doesn't exist)
- Error: 500 Internal Server Error (server error)

## Error Response Format
All error responses follow this format:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {} // Optional additional error details
  }
}
```

## Common Error Codes
- `AUTHENTICATION_REQUIRED`: Missing or invalid authentication token
- `FORBIDDEN_ACCESS`: Attempting to access resources without proper permissions
- `VALIDATION_ERROR`: Request data doesn't meet validation requirements
- `RESOURCE_NOT_FOUND`: Requested resource doesn't exist
- `INTERNAL_SERVER_ERROR`: Unexpected server error