# Data Model: CLI Task Manager

**Feature**: 001-cli-task-manager
**Date**: 2026-01-02

## Entities

### Task

Represents a single todo item in the system.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | Integer | PRIMARY KEY, AUTO INCREMENT | Unique task identifier |
| user_id | Integer | NOT NULL, INDEX, DEFAULT 1 | Owner user ID (placeholder for auth) |
| title | String(200) | NOT NULL | Task title, max 200 characters |
| description | Text | NULLABLE | Optional task description |
| completed | Boolean | NOT NULL, DEFAULT FALSE | Completion status |
| created_at | DateTime | NOT NULL, DEFAULT NOW() | Creation timestamp |
| updated_at | DateTime | NULLABLE | Last update timestamp |

### Entity Relationships

```
┌─────────────────────────────────────────┐
│                 Task                     │
├─────────────────────────────────────────┤
│ id: int (PK, AUTO)                      │
│ user_id: int (FK→User, INDEX)           │
│ title: varchar(200) NOT NULL            │
│ description: text NULL                  │
│ completed: bool DEFAULT false           │
│ created_at: timestamp DEFAULT now()     │
│ updated_at: timestamp NULL              │
└─────────────────────────────────────────┘
         │
         │ (Future: FK to User table)
         ▼
┌─────────────────────────────────────────┐
│                 User                     │
│         (Phase II - Better Auth)         │
├─────────────────────────────────────────┤
│ id: int (PK)                            │
│ email: varchar                          │
│ ...                                     │
└─────────────────────────────────────────┘
```

## Validation Rules

### Task

| Rule | Field | Validation |
|------|-------|------------|
| VR-001 | title | Required, non-empty string |
| VR-002 | title | Max length 200 characters |
| VR-003 | title | Trim leading/trailing whitespace |
| VR-004 | description | Optional, no max length |
| VR-005 | user_id | Must be positive integer |
| VR-006 | completed | Boolean only (true/false) |

## State Transitions

### Task Completion State

```
┌─────────────┐   toggle    ┌─────────────┐
│ Incomplete  │ ──────────► │  Complete   │
│ (default)   │ ◄────────── │             │
└─────────────┘   toggle    └─────────────┘
```

- New tasks start in `Incomplete` state (completed = false)
- Toggle operation flips between states
- No other states exist (no "in progress", "archived", etc.)

## Indexes

| Index | Fields | Purpose |
|-------|--------|---------|
| pk_task | id | Primary key lookup |
| idx_task_user | user_id | Filter tasks by user |
| idx_task_user_completed | user_id, completed | Filter by user + status |

## SQLModel Schema

```python
from datetime import datetime
from typing import Optional
from sqlmodel import SQLModel, Field

class Task(SQLModel, table=True):
    """Task entity for todo items."""

    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(default=1, index=True)
    title: str = Field(max_length=200)
    description: Optional[str] = Field(default=None)
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = Field(default=None)
```

## Migration Strategy

### Initial Schema (V1)

```sql
CREATE TABLE task (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL DEFAULT 1,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP
);

CREATE INDEX idx_task_user ON task(user_id);
CREATE INDEX idx_task_user_completed ON task(user_id, completed);
```

### Future Migrations

- **V2**: Add foreign key constraint when User table exists (Better Auth integration)
- **V3**: Add full-text search index if search performance degrades at scale
