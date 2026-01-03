# Service Contract: TaskService

**Feature**: 001-cli-task-manager
**Date**: 2026-01-02
**Layer**: Service Layer

## Overview

The TaskService provides the business logic layer for task management operations. It sits between the CLI layer and the data layer, enforcing validation rules and business constraints.

## Interface Definition

```python
from typing import Optional, List, Literal
from dataclasses import dataclass
from datetime import datetime

@dataclass
class TaskCreate:
    title: str
    description: Optional[str] = None

@dataclass
class TaskUpdate:
    title: Optional[str] = None
    description: Optional[str] = None

@dataclass
class TaskResponse:
    id: int
    title: str
    description: Optional[str]
    completed: bool
    created_at: datetime
    updated_at: Optional[datetime]

SortField = Literal["id", "title", "completed"]
SortOrder = Literal["asc", "desc"]

class TaskService:
    async def create(self, data: TaskCreate, user_id: int = 1) -> TaskResponse
    async def get_by_id(self, task_id: int, user_id: int = 1) -> Optional[TaskResponse]
    async def get_all(self, user_id: int = 1) -> List[TaskResponse]
    async def update(self, task_id: int, data: TaskUpdate, user_id: int = 1) -> Optional[TaskResponse]
    async def delete(self, task_id: int, user_id: int = 1) -> bool
    async def toggle_completed(self, task_id: int, user_id: int = 1) -> Optional[TaskResponse]
    async def search(self, keyword: str, user_id: int = 1) -> List[TaskResponse]
    async def filter_by_status(self, completed: Optional[bool], user_id: int = 1) -> List[TaskResponse]
    async def get_sorted(self, field: SortField, order: SortOrder, user_id: int = 1) -> List[TaskResponse]
```

## Operations

### create(data: TaskCreate, user_id: int) -> TaskResponse

Creates a new task.

**Inputs**:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| data.title | str | Yes | Non-empty, max 200 chars |
| data.description | str | No | Any string |
| user_id | int | Yes | Positive integer |

**Outputs**:
- Success: `TaskResponse` with generated ID and timestamps
- Validation Error: Raises `ValueError` with message

**Errors**:
| Error | Condition | Message |
|-------|-----------|---------|
| ValueError | Empty title | "Title is required" |
| ValueError | Title too long | "Title must be 200 characters or less" |

---

### get_by_id(task_id: int, user_id: int) -> Optional[TaskResponse]

Retrieves a single task by ID.

**Inputs**:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| task_id | int | Yes | Positive integer |
| user_id | int | Yes | Positive integer |

**Outputs**:
- Found: `TaskResponse`
- Not Found: `None`

---

### get_all(user_id: int) -> List[TaskResponse]

Retrieves all tasks for a user.

**Inputs**:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| user_id | int | Yes | Positive integer |

**Outputs**:
- Success: `List[TaskResponse]` (may be empty)

**Default Sort**: By ID ascending

---

### update(task_id: int, data: TaskUpdate, user_id: int) -> Optional[TaskResponse]

Updates an existing task.

**Inputs**:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| task_id | int | Yes | Positive integer |
| data.title | str | No | Non-empty if provided, max 200 chars |
| data.description | str | No | Any string |
| user_id | int | Yes | Positive integer |

**Outputs**:
- Success: `TaskResponse` with updated fields and `updated_at` timestamp
- Not Found: `None`
- Validation Error: Raises `ValueError`

**Behavior**:
- Only provided fields are updated
- `updated_at` is set to current timestamp
- If title is provided but empty, raises `ValueError`

---

### delete(task_id: int, user_id: int) -> bool

Deletes a task.

**Inputs**:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| task_id | int | Yes | Positive integer |
| user_id | int | Yes | Positive integer |

**Outputs**:
- Success: `True`
- Not Found: `False`

---

### toggle_completed(task_id: int, user_id: int) -> Optional[TaskResponse]

Toggles the completion status of a task.

**Inputs**:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| task_id | int | Yes | Positive integer |
| user_id | int | Yes | Positive integer |

**Outputs**:
- Success: `TaskResponse` with toggled `completed` value
- Not Found: `None`

**Behavior**:
- If `completed` is `False`, sets to `True`
- If `completed` is `True`, sets to `False`
- Updates `updated_at` timestamp

---

### search(keyword: str, user_id: int) -> List[TaskResponse]

Searches tasks by keyword in title or description.

**Inputs**:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| keyword | str | Yes | Non-empty string |
| user_id | int | Yes | Positive integer |

**Outputs**:
- Success: `List[TaskResponse]` matching keyword (may be empty)

**Behavior**:
- Case-insensitive substring matching
- Searches both `title` and `description` fields
- Returns tasks where keyword appears in either field

---

### filter_by_status(completed: Optional[bool], user_id: int) -> List[TaskResponse]

Filters tasks by completion status.

**Inputs**:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| completed | bool | No | `True`, `False`, or `None` (all) |
| user_id | int | Yes | Positive integer |

**Outputs**:
- Success: `List[TaskResponse]` matching filter

**Behavior**:
- `completed=True`: Only completed tasks
- `completed=False`: Only incomplete tasks
- `completed=None`: All tasks

---

### get_sorted(field: SortField, order: SortOrder, user_id: int) -> List[TaskResponse]

Retrieves all tasks sorted by specified field.

**Inputs**:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| field | SortField | Yes | "id", "title", or "completed" |
| order | SortOrder | Yes | "asc" or "desc" |
| user_id | int | Yes | Positive integer |

**Outputs**:
- Success: `List[TaskResponse]` sorted as specified

**Behavior**:
- `field="id"`: Sort by task ID
- `field="title"`: Sort alphabetically by title
- `field="completed"`: Sort by completion status (incomplete first when asc)

## Error Handling

All methods follow this error pattern:

| Scenario | Return/Raise |
|----------|--------------|
| Resource not found | Return `None` or `False` |
| Validation failure | Raise `ValueError` with message |
| Database error | Propagate as `DatabaseError` |

## User Isolation

All methods accept `user_id` parameter and filter results by this value. This ensures:
- Users can only access their own tasks
- Queries are scoped to the authenticated user
- Placeholder `user_id=1` used until auth is implemented
