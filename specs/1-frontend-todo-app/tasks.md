---

description: "Task list template for feature implementation"
---

# Tasks: Frontend Todo Application

**Input**: Design documents from `/specs/1-frontend-todo-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Constitution Compliance Check**:
- [x] All tasks derive from /specs directory as source of truth
- [x] Feature is within Phase II scope (Full-Stack Web Application)
- [x] Architecture follows prescribed boundaries (Next.js frontend, FastAPI backend, Neon PostgreSQL)
- [x] Authentication uses JWT as mandated
- [x] API contracts follow spec-defined endpoints
- [x] Data rules align with database schema requirements
- [x] No MCP tools or AI chat features included (Phase II restriction)

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

<!--
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.

  The /sp.tasks command MUST replace these with actual tasks based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Endpoints from contracts/

  Tasks MUST be organized by user story so each story can be:
  - Implemented independently
  - Tested independently
  - Delivered as an MVP increment

  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project structure per implementation plan in frontend/ directory
- [X] T002 Initialize Next.js 16+ project with TypeScript dependencies in frontend/
- [X] T003 [P] Configure Tailwind CSS and globals.css in frontend/
- [X] T004 [P] Configure tsconfig.json with TypeScript 5.3+ settings in frontend/
- [X] T005 [P] Set up package.json with required dependencies (Next.js, React, Tailwind, Better Auth)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [X] T006 Setup centralized API client module in frontend/src/lib/api-client.ts
- [X] T007 [P] Implement authentication state management hook in frontend/src/hooks/use-auth.ts
- [X] T008 [P] Create AuthGuard component for route protection in frontend/src/components/auth-guard.tsx
- [X] T009 Create reusable UI base components in frontend/src/components/ui/
- [X] T010 Setup environment configuration for API base URL in frontend/
- [X] T011 Configure Next.js App Router root layout in frontend/src/app/layout.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Registration and Login (Priority: P1) 🎯 MVP

**Goal**: Enable new users to register for an account and existing users to log in to access their tasks

**Independent Test**: Can be fully tested by navigating to the signup/login pages, registering a new account, and verifying access to protected routes. The authentication flow delivers the core value of securing user data.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T012 [P] [US1] Contract test for authentication endpoints in frontend/tests/contract/test_auth.py
- [ ] T013 [P] [US1] Integration test for registration/login flow in frontend/tests/integration/test_auth_flow.py

### Implementation for User Story 1

- [X] T014 [P] [US1] Create login page component in frontend/src/app/(auth)/login/page.tsx
- [X] T015 [P] [US1] Create signup page component in frontend/src/app/(auth)/signup/page.tsx
- [X] T016 [US1] Implement Better Auth integration in frontend/src/lib/auth.ts
- [X] T017 [US1] Create clean centered auth card component in frontend/src/components/auth-card.tsx
- [X] T018 [US1] Add clear error message handling in frontend/src/components/error-display.tsx
- [X] T019 [US1] Implement loading states for submission in frontend/src/components/loader.tsx
- [X] T020 [US1] Add input validation feedback for signup/login forms in frontend/src/components/input-validator.tsx
- [X] T021 [US1] Configure automatic redirection to /login for unauthenticated users in frontend/src/app/page.tsx

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - View and Manage Tasks Dashboard (Priority: P1)

**Goal**: Allow authenticated users to view their tasks in a clean, organized dashboard that allows them to see, filter, and manage their tasks efficiently

**Independent Test**: Can be fully tested by logging in and navigating to the tasks dashboard. Users can see their tasks, filter them, and navigate to individual task views. This delivers the primary value of the application.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T022 [P] [US2] Contract test for GET /api/tasks endpoint in frontend/tests/contract/test_tasks_api.py
- [ ] T023 [P] [US2] Integration test for tasks dashboard flow in frontend/tests/integration/test_dashboard.py

### Implementation for User Story 2

- [X] T024 [P] [US2] Create tasks dashboard page in frontend/src/app/tasks/page.tsx
- [X] T025 [P] [US2] Create TaskCard component for clean card-based layout in frontend/src/components/task-card.tsx
- [X] T026 [US2] Create TaskList component for responsive grid/list in frontend/src/components/task-list.tsx
- [X] T027 [US2] Implement empty-state UI when no tasks exist in frontend/src/components/empty-state.tsx
- [X] T028 [US2] Add filters with visual indicators in frontend/src/components/task-filters.tsx
- [X] T029 [US2] Connect dashboard to GET /api/tasks endpoint via API client
- [X] T030 [US2] Implement task fetching with loading states in frontend/src/hooks/use-tasks.ts

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Create and Edit Tasks (Priority: P2)

**Goal**: Allow users to create new tasks and edit existing tasks with a clean, focused interface that guides them through the process

**Independent Test**: Can be fully tested by navigating to the new task form, creating a task, and then editing that task. This delivers the ability to actively manage tasks.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T031 [P] [US3] Contract test for POST /api/tasks endpoint in frontend/tests/contract/test_create_task.py
- [ ] T032 [P] [US3] Contract test for PUT /api/tasks/{id} endpoint in frontend/tests/contract/test_update_task.py
- [ ] T033 [P] [US3] Integration test for create/edit task flow in frontend/tests/integration/test_task_management.py

### Implementation for User Story 3

- [X] T034 [P] [US3] Create new task form page in frontend/src/app/tasks/new/page.tsx
- [X] T035 [P] [US3] Create TaskForm component with well-spaced inputs in frontend/src/components/task-form.tsx
- [X] T036 [US3] Create task detail/edit page in frontend/src/app/tasks/[id]/page.tsx
- [X] T037 [US3] Implement clear call-to-action buttons in frontend/src/components/button.tsx
- [X] T038 [US3] Connect form to POST /api/tasks endpoint via API client
- [X] T039 [US3] Connect detail page to GET/PUT /api/tasks/{id} endpoints via API client
- [X] T040 [US3] Implement save and cancel actions with proper navigation in frontend/src/components/task-actions.tsx

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: User Story 4 - Logout and Session Management (Priority: P3)

**Goal**: Allow users to securely log out of the application and have their sessions properly managed, including handling expired sessions gracefully

**Independent Test**: Can be fully tested by logging in, performing actions, logging out, and verifying access is restricted. This delivers security and privacy for users.

### Tests for User Story 4 (OPTIONAL - only if tests requested) ⚠️

- [ ] T041 [P] [US4] Contract test for logout functionality in frontend/tests/contract/test_logout.py
- [ ] T042 [P] [US4] Integration test for session management in frontend/tests/integration/test_session_mgmt.py

### Implementation for User Story 4

- [X] T043 [P] [US4] Create Navbar component with brand, user info, logout in frontend/src/components/navbar.tsx
- [X] T044 [US4] Implement logout functionality in use-auth hook in frontend/src/hooks/use-auth.ts
- [X] T045 [US4] Add session expiration handling with UI feedback in frontend/src/components/session-manager.tsx
- [X] T046 [US4] Create appropriate feedback for session status in frontend/src/components/session-status.tsx

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T047 [P] Documentation updates in frontend/README.md
- [X] T048 Implement responsive design for mobile/tablet in frontend/src/styles/responsive.css
- [X] T049 Add accessibility features (keyboard nav, screen reader) in frontend/src/components/accessibility.tsx
- [X] T050 [P] Add skeleton UI for async states in frontend/src/components/skeleton.tsx
- [X] T051 Implement consistent typography hierarchy in frontend/src/styles/typography.css
- [X] T052 Add hover, focus, and loading states for interactions in frontend/src/styles/interactions.css
- [X] T053 Run quickstart.md validation in frontend/

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Contract test for authentication endpoints in frontend/tests/contract/test_auth.py"
Task: "Integration test for registration/login flow in frontend/tests/integration/test_auth_flow.py"

# Launch all components for User Story 1 together:
Task: "Create login page component in frontend/src/app/(auth)/login/page.tsx"
Task: "Create signup page component in frontend/src/app/(auth)/signup/page.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
   - Developer D: User Story 4
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence