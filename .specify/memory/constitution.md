<!-- SYNC IMPACT REPORT
Version change: N/A -> 1.0.0
Modified principles: N/A (new constitution)
Added sections: All sections (new constitution)
Removed sections: None
Templates requiring updates:
- .specify/templates/plan-template.md ✅ updated
- .specify/templates/spec-template.md ✅ updated
- .specify/templates/tasks-template.md ✅ updated
- .specify/templates/commands/*.md ✅ reviewed
Deferred items: None
-->

# Hackathon-2-phase-2 Constitution

## Core Principles

### I. Source of Truth
All behavior, structure, and logic must be derived from specs in the /specs directory. If something is not written in specs, it does not exist. Code, assumptions, or conventions must never override specs. Priority order: Constitution → Specs → Agent scope definitions → Implementation.

### II. Phase Control
Current phase: Phase II (Full-Stack Web Application). Phase II focuses on Frontend + Backend + Database, Authentication, and User-isolated task management. Explicitly disallowed in Phase II: AI chat features, autonomous AI agents in production, MCP tools, background workers, real-time subscriptions, analytics/logging pipelines, or monitoring tools, and Phase III features of any kind. Any attempt to reference later phases must be rejected.

### III. Architecture Boundaries
Frontend: Next.js (App Router), TypeScript, Tailwind CSS - responsible for UI rendering + API consumption only.
Backend: FastAPI, Python - responsible for business logic, validation, authorization - must remain stateless at all times.
Database: Neon Serverless PostgreSQL, SQLModel - responsible for data persistence only.
Each layer must remain independent; no layer may leak responsibilities into another.

### IV. Authentication & Security
Authentication is mandatory for all protected operations. JWT is the only authentication mechanism, provided using: Authorization: Bearer <token>. Backend rules: JWT must be validated on every request, user identity must be derived only from JWT, no session storage is allowed, no cookies for auth, no frontend-side authorization decisions. Security constraints: A user may only access their own data, user_id filtering is mandatory at query level, unauthorized access must return 401, forbidden access must return 403.

### V. API Contract Enforcement
All APIs must strictly follow @specs/api/rest-endpoints.md. Endpoint names, HTTP verbs, request/response shapes must not be changed or extended. No hidden parameters, undocumented fields, or silent behavior. If an endpoint is missing in specs, it must not be implemented.

### VI. Data & Database Rules
Database schema must match @specs/database/schema.md. Tasks must always be associated with a user_id. Cross-user data access is strictly forbidden. No soft deletes unless specified. No schema changes without spec updates.

## Additional Constraints

### Frontend Rules
Frontend must call backend only via defined API client. Frontend must never decode or verify JWT. Frontend must not assume backend behavior. UI must reflect spec-defined states only. For error handling: Display errors returned by backend, do not invent UI states not defined in specs.

### Backend Rules
Backend must enforce authentication, authorization, and validation. Use Pydantic for all request/response models. Use HTTPException with proper status codes. Do not return raw database objects.

### Agent Governance
Each agent has a fixed scope. Agents must not overlap responsibilities. Agents must not edit files outside their scope. Agents must not bypass specs or constitution. If a conflict occurs: Agent must stop execution, report the conflict, and not resolve conflicts independently.

## Development Workflow

### Failure & Uncertainty Handling
If specs are unclear or incomplete: Do not guess, do not auto-complete, request clarification. If a task violates specs, phase rules, or architecture boundaries, the task must be rejected.

### Goal
The goal is to build a predictable, secure, testable, and judge-friendly Full-Stack Todo Application that strictly adheres to specifications and demonstrates professional spec-driven engineering practices.

## Governance

This constitution is the highest authority. All agents, skills, and implementations must comply with this document. All behavior, structure, and logic must be derived from specs. If something is not written in specs, it does not exist. Code, assumptions, or conventions must never override specs. Amendments require documentation, approval, and migration plan when applicable. All PRs/reviews must verify compliance with these principles.

**Version**: 1.0.0 | **Ratified**: 2026-02-03 | **Last Amended**: 2026-02-03
