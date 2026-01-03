# Feature Specification: CLI Task Manager

**Feature Branch**: `001-cli-task-manager`
**Created**: 2026-01-02
**Status**: Draft
**Input**: User description: "CLI-based task manager with CRUD operations, sorting, filtering, and completion tracking"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Add and View Tasks (Priority: P1)

As a user, I want to add new tasks with a title and optional description, then view all my tasks so I can keep track of what needs to be done.

**Why this priority**: Core functionality - without adding and viewing tasks, no other features are usable. This is the MVP foundation.

**Independent Test**: Can be fully tested by adding 2-3 tasks and viewing the list. Delivers immediate value as a basic task tracker.

**Acceptance Scenarios**:

1. **Given** the application is running, **When** user selects "Add Task" and provides title "Buy groceries", **Then** system generates a unique ID, saves the task, and displays success message with the task ID.

2. **Given** the application is running, **When** user selects "Add Task" and provides title "Meeting prep" with description "Prepare slides for Monday", **Then** system saves both title and description with auto-generated ID.

3. **Given** no tasks exist, **When** user selects "View All Tasks", **Then** system displays "No tasks found" message.

4. **Given** 3 tasks exist, **When** user selects "View All Tasks", **Then** system displays all tasks showing ID, title, and completion status (incomplete by default).

5. **Given** the application is running, **When** user selects "Add Task" but provides no title, **Then** system displays error "Title is required" and does not save the task.

---

### User Story 2 - Update and Delete Tasks (Priority: P2)

As a user, I want to update existing tasks or delete tasks I no longer need so I can keep my task list accurate and relevant.

**Why this priority**: Enables task list maintenance. Users need to correct mistakes and remove completed/irrelevant tasks.

**Independent Test**: Can be tested by creating a task, updating its title/description, then deleting it. Delivers value as a maintainable task system.

**Acceptance Scenarios**:

1. **Given** task with ID 1 exists with title "Old title", **When** user selects "Update Task", enters ID 1, and provides new title "New title", **Then** system updates the task and displays confirmation.

2. **Given** task with ID 1 exists, **When** user selects "Update Task", enters ID 1, and provides only a new description, **Then** system updates description while preserving original title.

3. **Given** no task with ID 999 exists, **When** user selects "Update Task" and enters ID 999, **Then** system displays error "Task not found".

4. **Given** task with ID 1 exists, **When** user selects "Delete Task" and enters ID 1, **Then** system removes the task and displays confirmation message.

5. **Given** no task with ID 999 exists, **When** user selects "Delete Task" and enters ID 999, **Then** system displays error "Task not found".

---

### User Story 3 - Toggle Task Completion (Priority: P3)

As a user, I want to mark tasks as complete or incomplete so I can track my progress on tasks.

**Why this priority**: Completion tracking is essential for task management but requires tasks to exist first (depends on P1).

**Independent Test**: Can be tested by creating a task, toggling it to complete, then toggling back to incomplete. Delivers progress tracking value.

**Acceptance Scenarios**:

1. **Given** task with ID 1 exists and is incomplete, **When** user selects "Toggle Completion" and enters ID 1, **Then** system marks task as complete and displays updated status.

2. **Given** task with ID 1 exists and is complete, **When** user selects "Toggle Completion" and enters ID 1, **Then** system marks task as incomplete and displays updated status.

3. **Given** no task with ID 999 exists, **When** user selects "Toggle Completion" and enters ID 999, **Then** system displays error "Task not found".

---

### User Story 4 - Sort Tasks (Priority: P4)

As a user, I want to sort my task list by different criteria so I can organize and prioritize my work effectively.

**Why this priority**: Organizational feature that enhances usability but not critical for basic task management.

**Independent Test**: Can be tested by creating 3+ tasks with different IDs/titles/statuses, then sorting by each criterion. Delivers organizational value.

**Acceptance Scenarios**:

1. **Given** tasks with IDs 3, 1, 2 exist, **When** user selects "Sort Tasks" and chooses "ID ascending", **Then** system displays tasks ordered 1, 2, 3.

2. **Given** tasks with IDs 1, 2, 3 exist, **When** user selects "Sort Tasks" and chooses "ID descending", **Then** system displays tasks ordered 3, 2, 1.

3. **Given** tasks with titles "Zebra", "Apple", "Mango" exist, **When** user selects "Sort Tasks" and chooses "Title alphabetical", **Then** system displays tasks ordered Apple, Mango, Zebra.

4. **Given** tasks with mixed completion status exist, **When** user selects "Sort Tasks" and chooses "Completion status", **Then** system displays incomplete tasks first, then complete tasks.

---

### User Story 5 - Search and Filter Tasks (Priority: P5)

As a user, I want to search for tasks by keyword or filter by completion status so I can quickly find specific tasks.

**Why this priority**: Convenience feature that becomes valuable as task list grows. Lower priority as small lists don't need search.

**Independent Test**: Can be tested by creating 5+ tasks, then searching by keyword and filtering by status. Delivers discovery value.

**Acceptance Scenarios**:

1. **Given** tasks exist with titles containing "meeting", **When** user selects "Search/Filter" and enters keyword "meeting", **Then** system displays only tasks with "meeting" in title or description.

2. **Given** tasks exist with mixed completion status, **When** user selects "Search/Filter" and chooses "Show incomplete only", **Then** system displays only incomplete tasks.

3. **Given** tasks exist with mixed completion status, **When** user selects "Search/Filter" and chooses "Show complete only", **Then** system displays only complete tasks.

4. **Given** no tasks match search term "xyz123", **When** user searches for "xyz123", **Then** system displays "No matching tasks found".

---

### Edge Cases

- What happens when user enters non-numeric ID? System displays "Invalid ID format" error.
- What happens when task title exceeds reasonable length? System accepts titles up to 200 characters; longer titles are truncated with warning.
- What happens when user tries to exit during unsaved operation? System confirms exit without data loss (all operations are immediately persisted).
- How does system handle special characters in title/description? System accepts all printable characters including unicode.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to add tasks with a required title and optional description.
- **FR-002**: System MUST auto-generate unique sequential IDs for each task.
- **FR-003**: System MUST display all tasks showing ID, title, and completion status.
- **FR-004**: System MUST allow users to update task title and/or description by ID.
- **FR-005**: System MUST allow users to delete tasks by ID.
- **FR-006**: System MUST allow users to toggle task completion status by ID.
- **FR-007**: System MUST display appropriate error messages when task ID does not exist.
- **FR-008**: System MUST support sorting tasks by ID (ascending/descending), title (alphabetical), and completion status.
- **FR-009**: System MUST support searching tasks by keyword (matching title or description).
- **FR-010**: System MUST support filtering tasks by completion status (complete/incomplete/all).
- **FR-011**: System MUST provide a menu-driven interface with numbered options.
- **FR-012**: System MUST provide an "Exit Application" option.
- **FR-013**: System MUST persist tasks between sessions.
- **FR-014**: System MUST display confirmation messages for successful operations.
- **FR-015**: System MUST validate that task title is non-empty before saving.

### Key Entities

- **Task**: Represents a single todo item. Attributes: ID (unique, auto-generated integer), Title (required string, max 200 chars), Description (optional string), Completed (boolean, default false), CreatedAt (timestamp).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can add a new task in under 30 seconds from menu selection to confirmation.
- **SC-002**: Users can view their complete task list in under 2 seconds regardless of list size (up to 1000 tasks).
- **SC-003**: Users can find a specific task using search in under 10 seconds.
- **SC-004**: 95% of users can complete all basic operations (add, view, update, delete, toggle) without encountering errors on first attempt.
- **SC-005**: All data persists correctly across application restarts with zero data loss.
- **SC-006**: Error messages clearly indicate the problem and required action in user-friendly language.

## Assumptions

- Users interact via command-line text input/output (no GUI required for Phase II).
- Task data will be persisted to Neon PostgreSQL per constitution (Phase II stack).
- Single-user mode initially; user data isolation will apply when authentication is added.
- Task IDs are sequential integers starting from 1, scoped per user.
- Search is case-insensitive substring matching.
- Sort order is not persisted; defaults to ID ascending on each session start.
