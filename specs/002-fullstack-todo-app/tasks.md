# Tasks: Full-Stack Todo Application

**Feature**: 002-fullstack-todo-app
**Input**: Design documents from `/specs/002-fullstack-todo-app/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/openapi.yaml

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1-US7)
- Paths use web app structure: `backend/` and `frontend/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure for both backend and frontend

- [X] T001 Create project directory structure per implementation plan (backend/, frontend/)
- [X] T002 [P] Initialize backend Python project with FastAPI in backend/pyproject.toml
- [X] T003 [P] Initialize frontend Next.js project with TypeScript in frontend/package.json
- [X] T004 [P] Create backend requirements.txt with dependencies (fastapi, sqlmodel, python-jose, passlib, asyncpg, uvicorn)
- [X] T005 [P] Create backend .env.example with DATABASE_URL, SECRET_KEY, ALGORITHM, FRONTEND_URL
- [X] T006 [P] Create frontend .env.example with NEXT_PUBLIC_API_URL
- [X] T007 [P] Configure backend linting with ruff in backend/pyproject.toml
- [X] T008 [P] Configure frontend ESLint and TypeScript in frontend/tsconfig.json

**Checkpoint**: Project scaffolding complete - both projects can be started

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Backend Core

- [X] T009 Create FastAPI application entry point in backend/app/main.py
- [X] T010 Create environment configuration in backend/app/config.py
- [X] T011 Create SQLModel database connection in backend/app/database.py
- [X] T012 Create database migration script in backend/app/migrations/init_db.py (using SQL from data-model.md)
- [X] T013 [P] Create base error response schemas in backend/app/schemas/__init__.py
- [X] T014 [P] Create health check endpoint in backend/app/main.py

### Frontend Core

- [X] T015 [P] Create root layout in frontend/src/app/layout.tsx
- [X] T016 [P] Create landing page in frontend/src/app/page.tsx
- [X] T017 [P] Create TypeScript type definitions in frontend/src/types/index.ts (User, Task, AuthResponse, etc.)
- [X] T018 [P] Create API client utility in frontend/src/lib/api.ts

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - User Registration and Login (Priority: P1) 🎯 MVP

**Goal**: Users can create accounts and log in to access their personal task dashboard

**Independent Test**: Create account with email/password → logout → login again → see dashboard

**Requirements**: FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-023

### Backend Implementation for US1

- [X] T019 [P] [US1] Create User model in backend/app/models/user.py (per data-model.md)
- [X] T020 [P] [US1] Create auth request/response schemas in backend/app/schemas/auth.py (SignupRequest, LoginRequest, AuthResponse, UserResponse)
- [X] T021 [US1] Create password hashing utilities in backend/app/services/auth.py (hash_password, verify_password using passlib bcrypt)
- [X] T022 [US1] Create JWT token utilities in backend/app/services/auth.py (create_access_token, decode_token using python-jose)
- [X] T023 [US1] Create JWT authentication middleware in backend/app/middleware/auth.py (get_current_user dependency)
- [X] T024 [US1] Implement POST /auth/signup endpoint in backend/app/routers/auth.py
- [X] T025 [US1] Implement POST /auth/login endpoint in backend/app/routers/auth.py
- [X] T026 [US1] Implement POST /auth/logout endpoint in backend/app/routers/auth.py
- [X] T027 [US1] Implement GET /auth/me endpoint in backend/app/routers/auth.py
- [X] T028 [US1] Register auth router in backend/app/main.py

### Frontend Implementation for US1

- [X] T029 [P] [US1] Create AuthForm component in frontend/src/components/AuthForm.tsx
- [X] T030 [P] [US1] Create auth service functions in frontend/src/lib/auth.ts (signup, login, logout, getCurrentUser)
- [X] T031 [US1] Create signup page in frontend/src/app/signup/page.tsx
- [X] T032 [US1] Create login page in frontend/src/app/login/page.tsx
- [X] T033 [US1] Create protected dashboard layout in frontend/src/app/dashboard/layout.tsx (redirect if not authenticated)
- [X] T034 [US1] Create dashboard page shell in frontend/src/app/dashboard/page.tsx
- [X] T035 [US1] Add logout functionality to dashboard header

**Checkpoint**: User Story 1 complete - users can register, login, logout, access dashboard

---

## Phase 4: User Story 2 & 3 - Task Creation and Viewing (Priority: P2)

**Goal**: Authenticated users can create tasks and view their task list

**Independent Test**: Login → create task with title → see task in list → verify only own tasks visible

**Requirements**: FR-008, FR-009, FR-010, FR-015, FR-021, FR-022

### Backend Implementation for US2/US3

- [X] T036 [P] [US2] Create Task model in backend/app/models/task.py (per data-model.md)
- [X] T037 [P] [US2] Create task request/response schemas in backend/app/schemas/task.py (CreateTaskRequest, TaskResponse, TaskListResponse)
- [X] T038 [US2] Create TaskService in backend/app/services/task.py (create_task, get_user_tasks)
- [X] T039 [US2] Implement POST /tasks endpoint in backend/app/routers/tasks.py
- [X] T040 [US3] Implement GET /tasks endpoint in backend/app/routers/tasks.py (list with user filter)
- [X] T041 [US3] Implement GET /tasks/{task_id} endpoint in backend/app/routers/tasks.py
- [X] T042 [US2] Register tasks router in backend/app/main.py

### Frontend Implementation for US2/US3

- [X] T043 [P] [US2] Create TaskForm component in frontend/src/components/TaskForm.tsx
- [X] T044 [P] [US3] Create TaskItem component in frontend/src/components/TaskItem.tsx
- [X] T045 [P] [US3] Create TaskList component in frontend/src/components/TaskList.tsx
- [X] T046 [US2] Add task API functions to frontend/src/lib/api.ts (createTask, getTasks, getTask)
- [X] T047 [US3] Integrate TaskList into dashboard page in frontend/src/app/dashboard/page.tsx
- [X] T048 [US2] Integrate TaskForm into dashboard page in frontend/src/app/dashboard/page.tsx
- [X] T049 [US3] Handle empty state in TaskList (no tasks message with create guidance)

**Checkpoint**: User Stories 2 & 3 complete - users can create and view their tasks

---

## Phase 5: User Story 4 - Task Update and Completion (Priority: P3)

**Goal**: Users can edit tasks and toggle completion status

**Independent Test**: Login → create task → edit title → toggle complete → verify changes persist

**Requirements**: FR-011, FR-012, FR-013, FR-021

### Backend Implementation for US4

- [X] T050 [P] [US4] Add UpdateTaskRequest schema to backend/app/schemas/task.py
- [X] T051 [US4] Add update_task method to TaskService in backend/app/services/task.py
- [X] T052 [US4] Add toggle_completion method to TaskService in backend/app/services/task.py
- [X] T053 [US4] Implement PUT /tasks/{task_id} endpoint in backend/app/routers/tasks.py
- [X] T054 [US4] Implement PATCH /tasks/{task_id}/toggle endpoint in backend/app/routers/tasks.py

### Frontend Implementation for US4

- [X] T055 [P] [US4] Add edit mode to TaskItem component in frontend/src/components/TaskItem.tsx
- [X] T056 [US4] Add updateTask and toggleTask functions to frontend/src/lib/api.ts
- [X] T057 [US4] Add checkbox toggle handler in TaskItem component
- [X] T058 [US4] Add inline edit functionality in TaskItem component

**Checkpoint**: User Story 4 complete - users can update tasks and toggle completion

---

## Phase 6: User Story 5 - Task Deletion (Priority: P3)

**Goal**: Users can delete tasks with confirmation

**Independent Test**: Login → create task → delete task → confirm → verify task removed

**Requirements**: FR-013, FR-014

### Backend Implementation for US5

- [X] T059 [US5] Add delete_task method to TaskService in backend/app/services/task.py
- [X] T060 [US5] Implement DELETE /tasks/{task_id} endpoint in backend/app/routers/tasks.py

### Frontend Implementation for US5

- [X] T061 [P] [US5] Create DeleteConfirmation modal component in frontend/src/components/ui/DeleteConfirmation.tsx
- [X] T062 [US5] Add deleteTask function to frontend/src/lib/api.ts
- [X] T063 [US5] Add delete button and confirmation flow to TaskItem component

**Checkpoint**: User Story 5 complete - users can delete tasks with confirmation

---

## Phase 7: User Story 6 - Task Sorting (Priority: P4)

**Goal**: Users can sort tasks by creation date, title, or completion status

**Independent Test**: Login → create multiple tasks → apply different sorts → verify order changes

**Requirements**: FR-016, FR-017, FR-018

### Backend Implementation for US6

- [X] T064 [US6] Add sort_by and sort_order query parameters to GET /tasks in backend/app/routers/tasks.py
- [X] T065 [US6] Update TaskService.get_user_tasks to support sorting in backend/app/services/task.py

### Frontend Implementation for US6

- [X] T066 [P] [US6] Create SortControls component in frontend/src/components/SortControls.tsx
- [X] T067 [US6] Update getTasks API function with sort parameters in frontend/src/lib/api.ts
- [X] T068 [US6] Integrate SortControls into dashboard page
- [X] T069 [US6] Add URL query param handling for sort state persistence

**Checkpoint**: User Story 6 complete - users can sort tasks by various criteria

---

## Phase 8: User Story 7 - Task Search and Filter (Priority: P4)

**Goal**: Users can search tasks by keyword and filter by completion status

**Independent Test**: Login → create tasks with different titles → search → verify matching results

**Requirements**: FR-019, FR-020

### Backend Implementation for US7

- [X] T070 [US7] Add search and filter_completed query parameters to GET /tasks in backend/app/routers/tasks.py
- [X] T071 [US7] Update TaskService.get_user_tasks to support search (ILIKE) and filter in backend/app/services/task.py

### Frontend Implementation for US7

- [X] T072 [P] [US7] Create SearchBar component in frontend/src/components/SearchBar.tsx
- [X] T073 [P] [US7] Create FilterControls component in frontend/src/components/FilterControls.tsx
- [X] T074 [US7] Update getTasks API function with search and filter parameters in frontend/src/lib/api.ts
- [X] T075 [US7] Integrate SearchBar and FilterControls into dashboard page
- [X] T076 [US7] Add debounced search input handling
- [X] T077 [US7] Add clear search/filter functionality

**Checkpoint**: User Story 7 complete - users can search and filter their tasks

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Error handling, validation, and final improvements

- [X] T078 Add CORS configuration in backend/app/main.py (allow frontend origin)
- [X] T079 [P] Add comprehensive input validation error messages across all endpoints
- [X] T080 [P] Add loading states to all frontend components
- [X] T081 [P] Add error handling UI (toast notifications or error boundaries)
- [X] T082 Add session expiry handling in frontend (redirect to login)
- [X] T083 [P] Add responsive styling to all frontend components
- [ ] T084 Run quickstart.md validation (verify both services start correctly)
- [ ] T085 Verify all acceptance scenarios from spec.md pass manually

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ────► Phase 2 (Foundational) ────► User Stories (Phases 3-8) ────► Phase 9 (Polish)
                                                           │
                                                           ├── US1 (P1) - Required first
                                                           │      ↓
                                                           ├── US2/US3 (P2) - Requires US1
                                                           │      ↓
                                                           ├── US4 (P3) - Requires US2/US3
                                                           ├── US5 (P3) - Requires US2/US3
                                                           │      ↓
                                                           ├── US6 (P4) - Requires US2/US3
                                                           └── US7 (P4) - Requires US2/US3
```

### User Story Dependencies

| Story | Priority | Depends On | Description |
|-------|----------|------------|-------------|
| US1 | P1 | Foundational | Auth - required by all others |
| US2 | P2 | US1 | Task Creation - requires auth |
| US3 | P2 | US1 | Task Viewing - requires auth |
| US4 | P3 | US2, US3 | Task Update - requires tasks to exist |
| US5 | P3 | US2, US3 | Task Deletion - requires tasks to exist |
| US6 | P4 | US2, US3 | Task Sorting - requires task list |
| US7 | P4 | US2, US3 | Task Search/Filter - requires task list |

### Within Each User Story

1. Backend models/schemas first (can be parallel)
2. Backend services (depends on models)
3. Backend endpoints (depends on services)
4. Frontend components (can start after schemas defined)
5. Frontend integration (depends on both backend endpoints and components)

---

## Parallel Opportunities

### Phase 1 (Setup) - All Parallel

```
T002 (backend init) ─┐
T003 (frontend init) ├── All can run in parallel
T004 (requirements)  │
T005 (backend env)   │
T006 (frontend env)  │
T007 (backend lint)  │
T008 (frontend lint) ┘
```

### Phase 3 (US1) - Backend Parallel

```
T019 (User model) ────┐
T020 (auth schemas) ──┴── Parallel, then T021-T028 sequential
```

### Phase 3 (US1) - Frontend Parallel

```
T029 (AuthForm) ──┬── Parallel
T030 (auth lib) ──┘
```

### Phase 4 (US2/US3) - Models and Components Parallel

```
T036 (Task model) ────┬── Parallel
T037 (task schemas) ──┘

T043 (TaskForm) ──────┬── Parallel
T044 (TaskItem) ──────│
T045 (TaskList) ──────┘
```

---

## Implementation Strategy

### MVP Scope (User Story 1 Only)

Complete: Phase 1 → Phase 2 → Phase 3
Result: Working auth system with dashboard shell

### Core Feature Scope (US1 + US2 + US3)

Complete: Phase 1 → Phase 2 → Phase 3 → Phase 4
Result: Users can register, login, create and view tasks

### Full Phase II Scope

Complete: All phases
Result: Complete todo application with all features

---

## Task Summary

| Phase | Tasks | Parallel Tasks |
|-------|-------|----------------|
| Phase 1: Setup | 8 | 7 |
| Phase 2: Foundational | 10 | 5 |
| Phase 3: US1 (P1) | 17 | 4 |
| Phase 4: US2/US3 (P2) | 14 | 6 |
| Phase 5: US4 (P3) | 9 | 2 |
| Phase 6: US5 (P3) | 5 | 1 |
| Phase 7: US6 (P4) | 6 | 1 |
| Phase 8: US7 (P4) | 8 | 2 |
| Phase 9: Polish | 8 | 4 |
| **Total** | **85** | **32** |

---

## Notes

- [P] tasks can run in parallel (different files, no dependencies)
- [USn] labels map tasks to user stories for traceability
- US1 (Authentication) MUST complete before any other user story
- US2/US3 share a phase because Task Creation and Viewing are tightly coupled
- US4 and US5 can proceed in parallel after US2/US3 complete
- US6 and US7 can proceed in parallel after US2/US3 complete
- Commit after each completed task or logical group
- Stop at any checkpoint to validate independently
