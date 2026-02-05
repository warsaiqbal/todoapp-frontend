# Data Model: Frontend Todo Application

## Overview
This document defines the frontend data models for the Todo Full-Stack Web Application. These models represent the data structures used in the frontend layer, including how data is received from the backend API and managed in the frontend state.

## Entity: User Session
Represents the authenticated state of a user in the frontend application.

### Properties
- **userId** (string): Unique identifier for the authenticated user
- **token** (string): JWT token for API authentication
- **email** (string): User's email address
- **name** (string): User's display name (optional)
- **expiresAt** (Date): Expiration timestamp for the JWT token
- **isLoggedIn** (boolean): Current authentication status

### Relationships
- Associated with multiple Task entities owned by the user

### Validation Rules
- userId must be a valid UUID format
- token must be a valid JWT format
- email must be a valid email format
- expiresAt must be a future date

## Entity: Task
Represents a user's task item as handled by the frontend application.

### Properties
- **id** (string): Unique identifier for the task (UUID)
- **title** (string): Task title (required, max 255 characters)
- **description** (string): Detailed task description (optional, max 1000 characters)
- **completed** (boolean): Completion status (default: false)
- **createdAt** (Date): Creation timestamp
- **updatedAt** (Date): Last update timestamp
- **dueDate** (Date): Optional deadline for the task
- **priority** (string): Task priority level (enum: low, medium, high)
- **userId** (string): Foreign key linking to the owning user

### Relationships
- Belongs to one User Session (via userId)

### Validation Rules
- title is required and must be 1-255 characters
- description, if provided, must be 0-1000 characters
- completed defaults to false
- createdAt and updatedAt are automatically managed
- dueDate, if provided, must be a future date
- priority must be one of the allowed values
- userId must match the authenticated user's ID

### State Transitions
- **Created**: When a new task is added
- **Updated**: When task properties are modified
- **Completed**: When the task completion status is toggled to true
- **Deleted**: When the task is removed

## Entity: API Response
Standardized response format for API communications.

### Properties
- **success** (boolean): Indicates if the request was successful
- **data** (any): The response payload (varies by endpoint)
- **message** (string): Human-readable message about the response
- **errors** (array): Array of error objects if success is false
- **timestamp** (Date): When the response was generated

### Validation Rules
- success must be boolean
- data format depends on the specific endpoint
- message should be present for both success and error responses
- errors array should contain detailed error information when success is false

## Entity: Filter Criteria
Defines the parameters for filtering tasks on the frontend.

### Properties
- **status** (string): Filter by completion status (enum: all, completed, pending)
- **priority** (string): Filter by priority level (enum: all, low, medium, high)
- **searchTerm** (string): Text search in title or description
- **dueDateRange** (object): Date range filter with startDate and endDate
- **sortBy** (string): Sorting criteria (enum: createdAt, updatedAt, dueDate, priority)
- **sortOrder** (string): Sort direction (enum: asc, desc)

### Validation Rules
- status must be one of the allowed values
- priority must be one of the allowed values
- searchTerm, if provided, must be 1-100 characters
- dueDateRange.startDate must be before endDate if both are provided
- sortBy and sortOrder must be valid values

## Entity: Form State
Manages the state of forms in the frontend application.

### Properties
- **values** (object): Current form field values
- **errors** (object): Field-specific error messages
- **isSubmitting** (boolean): Whether the form is currently submitting
- **isValid** (boolean): Whether the form is in a valid state
- **touched** (object): Tracks which fields have been touched by the user

### Validation Rules
- values object must match the expected form structure
- errors object keys must correspond to form field names
- isValid is computed based on field validations
- touched tracks user interaction with fields

## Entity: Loading State
Manages loading states for different operations in the application.

### Properties
- **isLoading** (boolean): Overall loading state
- **loadingOperations** (object): Specific loading states for different operations
- **progress** (number): Progress percentage for long-running operations (0-100)

### Validation Rules
- isLoading reflects the overall application loading state
- loadingOperations keys must correspond to specific operations
- progress must be between 0 and 100 when applicable

## Entity: Error State
Manages error states for different operations in the application.

### Properties
- **hasError** (boolean): Overall error state
- **error** (object): Error details including message and code
- **errorOperations** (object): Specific error states for different operations

### Validation Rules
- hasError indicates if there's a general error state
- error object should include message and error code
- errorOperations keys must correspond to specific operations