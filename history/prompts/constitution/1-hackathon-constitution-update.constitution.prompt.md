---
id: 1
title: hackathon-constitution-update
stage: constitution
date_iso: 2026-02-03
surface: agent
model: Qwen
feature: none
branch: main
user: user
command: /sp.constitution
labels: ["constitution", "setup", "governance"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
  - .specify/templates/plan-template.md
  - .specify/templates/spec-template.md
  - .specify/templates/tasks-template.md
tests: []
outcome: Created comprehensive project constitution and updated dependent templates
evaluation: Successfully established project governance framework with clear principles and guidelines
---

# Constitution Update

## PROMPT_TEXT

```
$ARGUMENTS
```

This system follows a strict Spec-Driven Development (SDD) workflow
using Spec-Kit Plus and Claude Code.

The constitution is the highest authority.
All agents, skills, and implementations must comply with this document.

==================================================
1. SOURCE OF TRUTH
==================================================

- The /specs directory is the single source of truth.
- All behavior, structure, and logic must be derived from specs.
- If something is not written in specs, it does not exist.
- Code, assumptions, or conventions must never override specs.

Priority order:
1) SP.CONSTITUTION
2) Specs in /specs
3) Agent scope definitions
4) Implementation

==================================================
2. PHASE CONTROL
==================================================

- Current phase: Phase II (Full-Stack Web Application)
- Phase II focus:
  - Frontend + Backend + Database
  - Authentication
  - User-isolated task management

Explicitly disallowed in Phase II:
- AI chat features
- Autonomous AI agents in production
- MCP tools
- Background workers
- Real-time subscriptions
- Analytics, logging pipelines, or monitoring tools
- Phase III features of any kind

Any attempt to reference later phases must be rejected.

==================================================
3. ARCHITECTURE BOUNDARIES
==================================================

Frontend:
- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Responsibility: UI rendering + API consumption only

Backend:
- Framework: FastAPI
- Language: Python
- Responsibility: Business logic, validation, authorization
- Must remain stateless at all times

Database:
- Technology: Neon Serverless PostgreSQL
- ORM: SQLModel
- Responsibility: Data persistence only

Each layer must remain independent.
No layer may leak responsibilities into another.

==================================================
4. AUTHENTICATION & SECURITY
==================================================

- Authentication is mandatory for all protected operations.
- JWT is the only authentication mechanism.
- JWT must be provided using:
  Authorization: Bearer <token>

Backend rules:
- JWT must be validated on every request.
- User identity must be derived only from JWT.
- No session storage is allowed.
- No cookies are allowed for auth.
- No frontend-side authorization decisions.

Security constraints:
- A user may only access their own data.
- user_id filtering is mandatory at query level.
- Unauthorized access must return 401.
- Forbidden access must return 403.

==================================================
5. API CONTRACT ENFORCEMENT
==================================================

- All APIs must strictly follow:
  @specs/api/rest-endpoints.md
- Endpoint names, HTTP verbs, request/response shapes
  must not be changed or extended.
- No hidden parameters.
- No undocumented fields.
- No silent behavior.

If an endpoint is missing in specs:
→ it must not be implemented.

==================================================
6. DATA & DATABASE RULES
==================================================

- Database schema must match:
  @specs/database/schema.md
- Tasks must always be associated with a user_id.
- Cross-user data access is strictly forbidden.
- No soft deletes unless specified.
- No schema changes without spec updates.

==================================================
7. FRONTEND RULES
==================================================

- Frontend must call backend only via defined API client.
- Frontend must never decode or verify JWT.
- Frontend must not assume backend behavior.
- UI must reflect spec-defined states only.

Error handling:
- Display errors returned by backend.
- Do not invent UI states not defined in specs.

==================================================
8. BACKEND RULES
==================================================

- Backend must enforce:
  - Authentication
  - Authorization
  - Validation
- Use Pydantic for all request/response models.
- Use HTTPException with proper status codes.
- Do not return raw database objects.

==================================================
9. AGENT GOVERNANCE
==================================================

- Each agent has a fixed scope.
- Agents must not overlap responsibilities.
- Agents must not edit files outside their scope.
- Agents must not bypass specs or constitution.

If a conflict occurs:
- Agent must stop execution.
- Agent must report the conflict.
- Agent must not resolve conflicts independently.

==================================================
10. FAILURE & UNCERTAINTY HANDLING
==================================================

If specs are unclear or incomplete:
- Do not guess.
- Do not auto-complete.
- Request clarification.

If a task violates:
- Specs
- Phase rules
- Architecture boundaries

→ the task must be rejected.

==================================================
11. GOAL
==================================================

The goal is to build a predictable,
secure,
testable,
and judge-friendly
Full-Stack Todo Application
that strictly adheres to specifications
and demonstrates professional
spec-driven engineering practices.

## RESPONSE_TEXT

Updated the project constitution with comprehensive principles and governance structure. The new constitution establishes:

1. Source of Truth: Specs in /specs directory as the single source of truth
2. Phase Control: Strict adherence to Phase II (Full-Stack Web Application) requirements
3. Architecture Boundaries: Clear separation between Next.js frontend, FastAPI backend, and Neon PostgreSQL database
4. Authentication & Security: JWT-based authentication with strict access controls
5. API Contract Enforcement: Strict adherence to spec-defined endpoints
6. Data & Database Rules: Compliance with schema requirements and user isolation
7. Frontend & Backend Rules: Clear responsibilities and constraints for each layer
8. Agent Governance: Fixed scopes and compliance requirements
9. Development Workflow: Guidelines for handling uncertainty and failure

Also updated dependent templates to ensure consistency:
- Plan template now includes constitution compliance checks
- Spec template now includes constitution compliance section
- Tasks template now includes constitution compliance validation

The constitution is now properly established as the highest authority for the project.