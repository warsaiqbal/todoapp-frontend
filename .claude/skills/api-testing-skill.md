# API Testing Skill

## Description
Endpoints test (e.g., Postman-like, check 401 unauthorized).

## Used by
Integration Tester.

## Purpose
This skill enables agents to effectively test API endpoints to ensure they function correctly, handle errors appropriately, and maintain security. It ensures that APIs behave as expected under various conditions and with different types of inputs.

## Key Capabilities
- Test API endpoints with various HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Verify correct HTTP status codes (200, 201, 400, 401, 403, 404, 500, etc.)
- Validate request and response payloads
- Test authentication and authorization flows
- Check proper error handling and error message formatting
- Verify data validation and sanitization
- Test rate limiting and other security measures
- Validate API responses against expected schemas
- Test edge cases and boundary conditions

## Guidelines
- Always test both authenticated and unauthenticated requests
- Verify that protected endpoints return 401 Unauthorized when no token is provided
- Check that endpoints return appropriate error codes for different failure scenarios
- Test with malformed or invalid data to ensure proper validation
- Verify that user-specific data is properly isolated between users
- Test API endpoints with different user roles/permissions if applicable
- Document test cases and expected outcomes
- Verify response times are within acceptable limits
- Test concurrent requests to identify potential race conditions
- Validate that sensitive data is not exposed inappropriately
- Ensure proper content-type headers in responses
- Test API behavior under load when possible