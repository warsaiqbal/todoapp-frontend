# JWT Handling Skill

## Description
Token generation, verification, and header attachment (using libraries like PyJWT for backend).

## Used by
Authentication Agent.

## Purpose
This skill enables agents to properly handle JWT (JSON Web Tokens) for authentication and authorization purposes. It ensures secure token creation, validation, and transmission between frontend and backend systems.

## Key Capabilities
- Generate JWT tokens with appropriate claims and expiration times
- Verify JWT signatures to ensure token authenticity
- Decode and validate token payload contents
- Attach JWT tokens to HTTP request headers (Authorization: Bearer <token>)
- Handle token expiration and refresh mechanisms
- Extract user information from validated tokens
- Implement proper token storage and retrieval on both frontend and backend
- Handle token invalidation and logout procedures

## Guidelines
- Always use strong secret keys for signing JWT tokens (stored securely as environment variables)
- Set appropriate expiration times for tokens (not too long, not too short)
- Validate token signature before trusting any token contents
- Verify token expiration (exp claim) and issue time (iat claim) when validating
- Store tokens securely on the frontend (preferably in httpOnly cookies or secure local storage)
- Never store sensitive information directly in tokens that could be decoded without verification
- Implement proper error handling for invalid or expired tokens
- Follow security best practices to prevent token hijacking and replay attacks
- Use HTTPS in production to protect tokens in transit
- Include appropriate user identification information in the token payload