# Error Handling Skill

## Description
Bugs debug, HTTPExceptions handle.

## Used by
Tester, Backend.

## Purpose
This skill enables agents to properly identify, handle, and resolve errors in the application. It ensures robust error handling, appropriate error responses, and effective debugging practices to maintain application stability and provide good user experience.

## Key Capabilities
- Identify and categorize different types of errors (client-side, server-side, network, etc.)
- Implement proper exception handling with try/catch blocks
- Create meaningful error messages for different error scenarios
- Handle HTTP exceptions with appropriate status codes
- Debug code to identify root causes of issues
- Log errors appropriately for troubleshooting
- Implement graceful degradation when errors occur
- Validate input data to prevent errors before they happen

## Guidelines
- Use appropriate HTTP status codes (400, 401, 403, 404, 500, etc.) for different error types
- Never expose sensitive internal information in error messages sent to clients
- Implement consistent error response formats across the application
- Log sufficient information for debugging without exposing sensitive data
- Handle errors at the appropriate level in the application stack
- Implement retry mechanisms for transient failures when appropriate
- Use specific exception types to enable targeted error handling
- Validate all user inputs to prevent common error scenarios
- Test error handling paths to ensure they work as expected
- Follow security best practices to prevent information disclosure through errors
- Implement circuit breakers for external service calls when appropriate
- Provide user-friendly error messages while maintaining security