# Tasks: CLI Task Manager

**Input**: Design documents from `/specs/001-cli-task-manager/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/task-service.md

**Tests**: Constitution specifies TDD (Principle VI). Tests included per Red-Green-Refactor cycle.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root (per plan.md)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project directory structure per plan.md (src/models/, src/services/, src/cli/, src/db/, tests/)
- [ ] T002 Initialize Python project with pyproject.toml and requirements.txt
- [ ] T003 [P] Create .env.example with DATABASE_URL template
- [ ] T004 [P] Create .gitignore for Python project (venv, .env, __pycache__, etc.)
- [ ] T005 [P] Configure pytest in pyproject.toml with asyncio mode

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 Create environment configuration in src/config.py (load DATABASE_URL from .env)
- [ ] T007 Create async database connection manager in src/db/connection.py
- [ ] T008 Create Task SQLModel entity in src/models/task.py per data-model.md schema
- [ ] T009 Create database initialization script in src/db/init.py (create tables)
- [ ] T010 [P] Create base exception classes in src/exceptions.py (TaskNotFoundError, ValidationError)
- [ ] T011 [P] Create CLI app skeleton with Typer in src/cli/main.py (menu structure only)

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Add and View Tasks (Priority: P1) MVP

**Goal**: Users can add new tasks with title/description and view all tasks

**Independent Test**: Add 2-3 tasks, view the list. Delivers immediate value as basic task tracker.

### Tests for User Story 1

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T012 [P] [US1] Unit test for Task model validation in tests/unit/test_task_model.py
- [ ] T013 [P] [US1] Contract test for TaskService.create() in tests/contract/test_task_service_contract.py
- [ ] T014 [P] [US1] Contract test for TaskService.get_all() in tests/contract/test_task_service_contract.py
- [ ] T015 [P] [US1] Integration test for add task flow in tests/integration/test_task_crud.py

### Implementation for User Story 1

- [ ] T016 [US1] Implement TaskService.create() in src/services/task_service.py
- [ ] T017 [US1] Implement TaskService.get_all() in src/services/task_service.py
- [ ] T018 [US1] Implement "Add Task" CLI command in src/cli/main.py (menu option 1)
- [ ] T019 [US1] Implement "View All Tasks" CLI command in src/cli/main.py (menu option 2)
- [ ] T020 [US1] Add title validation (required, max 200 chars) in TaskService.create()
- [ ] T021 [US1] Add task display formatting (ID, title, status) in src/cli/main.py

**Checkpoint**: User Story 1 complete - can add and view tasks independently

---

## Phase 4: User Story 2 - Update and Delete Tasks (Priority: P2)

**Goal**: Users can update task title/description and delete tasks by ID

**Independent Test**: Create a task, update its title/description, then delete it.

### Tests for User Story 2

- [ ] T022 [P] [US2] Contract test for TaskService.update() in tests/contract/test_task_service_contract.py
- [ ] T023 [P] [US2] Contract test for TaskService.delete() in tests/contract/test_task_service_contract.py
- [ ] T024 [P] [US2] Contract test for TaskService.get_by_id() in tests/contract/test_task_service_contract.py
- [ ] T025 [P] [US2] Integration test for update/delete flow in tests/integration/test_task_crud.py

### Implementation for User Story 2

- [ ] T026 [US2] Implement TaskService.get_by_id() in src/services/task_service.py
- [ ] T027 [US2] Implement TaskService.update() in src/services/task_service.py
- [ ] T028 [US2] Implement TaskService.delete() in src/services/task_service.py
- [ ] T029 [US2] Implement "Update Task" CLI command in src/cli/main.py (menu option 3)
- [ ] T030 [US2] Implement "Delete Task" CLI command in src/cli/main.py (menu option 4)
- [ ] T031 [US2] Add "Task not found" error handling for invalid IDs in src/cli/main.py

**Checkpoint**: User Stories 1 AND 2 complete - full CRUD except completion toggle

---

## Phase 5: User Story 3 - Toggle Task Completion (Priority: P3)

**Goal**: Users can mark tasks as complete/incomplete

**Independent Test**: Create a task, toggle to complete, toggle back to incomplete.

### Tests for User Story 3

- [ ] T032 [P] [US3] Contract test for TaskService.toggle_completed() in tests/contract/test_task_service_contract.py
- [ ] T033 [P] [US3] Integration test for toggle completion flow in tests/integration/test_task_crud.py

### Implementation for User Story 3

- [ ] T034 [US3] Implement TaskService.toggle_completed() in src/services/task_service.py
- [ ] T035 [US3] Implement "Toggle Completion" CLI command in src/cli/main.py (menu option 5)
- [ ] T036 [US3] Update task display to show completion status clearly ([ ] vs [x])

**Checkpoint**: User Stories 1-3 complete - full task lifecycle management

---

## Phase 6: User Story 4 - Sort Tasks (Priority: P4)

**Goal**: Users can sort task list by ID, title, or completion status

**Independent Test**: Create 3+ tasks, sort by each criterion, verify order.

### Tests for User Story 4

- [ ] T037 [P] [US4] Contract test for TaskService.get_sorted() in tests/contract/test_task_service_contract.py
- [ ] T038 [P] [US4] Integration test for sort functionality in tests/integration/test_task_crud.py

### Implementation for User Story 4

- [ ] T039 [US4] Implement TaskService.get_sorted() in src/services/task_service.py
- [ ] T040 [US4] Implement "Sort Tasks" CLI command in src/cli/main.py (menu option 6)
- [ ] T041 [US4] Add sort options submenu (ID asc/desc, title, status) in src/cli/main.py

**Checkpoint**: User Stories 1-4 complete - organized task management

---

## Phase 7: User Story 5 - Search and Filter Tasks (Priority: P5)

**Goal**: Users can search by keyword and filter by completion status

**Independent Test**: Create 5+ tasks, search by keyword, filter by status.

### Tests for User Story 5

- [ ] T042 [P] [US5] Contract test for TaskService.search() in tests/contract/test_task_service_contract.py
- [ ] T043 [P] [US5] Contract test for TaskService.filter_by_status() in tests/contract/test_task_service_contract.py
- [ ] T044 [P] [US5] Integration test for search/filter functionality in tests/integration/test_task_crud.py

### Implementation for User Story 5

- [ ] T045 [US5] Implement TaskService.search() with ILIKE in src/services/task_service.py
- [ ] T046 [US5] Implement TaskService.filter_by_status() in src/services/task_service.py
- [ ] T047 [US5] Implement "Search/Filter" CLI command in src/cli/main.py (menu option 7)
- [ ] T048 [US5] Add search/filter submenu (keyword, incomplete, complete, all) in src/cli/main.py

**Checkpoint**: All user stories complete - full feature set

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T049 Implement "Exit Application" CLI command in src/cli/main.py (menu option 8)
- [ ] T050 [P] Add input validation for non-numeric IDs in src/cli/main.py
- [ ] T051 [P] Add Rich library formatting for better table display in src/cli/main.py
- [ ] T052 Run all tests and verify passing (pytest tests/)
- [ ] T053 Validate quickstart.md instructions work end-to-end
- [ ] T054 [P] Create requirements.txt with pinned versions

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3 → P4 → P5)
- **Polish (Phase 8)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Uses get_by_id from US1 implementation
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Uses get_by_id, shares display logic with US1
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - Uses get_all pattern from US1
- **User Story 5 (P5)**: Can start after Foundational (Phase 2) - Independent implementation

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD per constitution)
- Models before services
- Services before CLI commands
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T003, T004, T005)
- Foundational tasks T010, T011 can run in parallel after T006-T009
- All tests for a user story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Unit test for Task model validation in tests/unit/test_task_model.py"
Task: "Contract test for TaskService.create() in tests/contract/test_task_service_contract.py"
Task: "Contract test for TaskService.get_all() in tests/contract/test_task_service_contract.py"
Task: "Integration test for add task flow in tests/integration/test_task_crud.py"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T005)
2. Complete Phase 2: Foundational (T006-T011)
3. Complete Phase 3: User Story 1 (T012-T021)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready - users can add and view tasks

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo (CRUD complete)
4. Add User Story 3 → Test independently → Deploy/Demo (completion tracking)
5. Add User Story 4 → Test independently → Deploy/Demo (sorting)
6. Add User Story 5 → Test independently → Deploy/Demo (search/filter)
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together (T001-T011)
2. Once Foundational is done:
   - Developer A: User Story 1 (T012-T021)
   - Developer B: User Story 2 (T022-T031) - after US1 service methods available
   - Developer C: User Story 4 (T037-T041) - independent of US2/US3
3. Stories complete and integrate independently

---

## Summary

| Phase | Tasks | Parallel Tasks |
|-------|-------|----------------|
| Setup | 5 | 3 |
| Foundational | 6 | 2 |
| US1 (P1) | 10 | 4 |
| US2 (P2) | 10 | 4 |
| US3 (P3) | 5 | 2 |
| US4 (P4) | 5 | 2 |
| US5 (P5) | 7 | 3 |
| Polish | 6 | 3 |
| **Total** | **54** | **23** |

**MVP Scope**: Phases 1-3 (21 tasks) delivers working add/view functionality
