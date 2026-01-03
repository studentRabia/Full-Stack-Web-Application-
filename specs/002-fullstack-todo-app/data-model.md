# Data Model: Full-Stack Todo Application

**Feature**: 002-fullstack-todo-app
**Date**: 2026-01-03
**Database**: Neon PostgreSQL

## Entity Relationship Diagram

```
┌─────────────────────────────────────┐
│              User                    │
├─────────────────────────────────────┤
│ id: UUID (PK)                       │
│ email: VARCHAR(255) UNIQUE NOT NULL │
│ password_hash: VARCHAR(255) NOT NULL│
│ created_at: TIMESTAMP NOT NULL      │
└─────────────────────────────────────┘
                │
                │ 1:N
                ▼
┌─────────────────────────────────────┐
│              Task                    │
├─────────────────────────────────────┤
│ id: UUID (PK)                       │
│ user_id: UUID (FK → User) NOT NULL  │
│ title: VARCHAR(200) NOT NULL        │
│ description: TEXT (NULL)            │
│ completed: BOOLEAN DEFAULT FALSE    │
│ created_at: TIMESTAMP NOT NULL      │
│ updated_at: TIMESTAMP NOT NULL      │
└─────────────────────────────────────┘
```

## Entity Definitions

### User

Represents an authenticated individual who owns and manages tasks.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique identifier |
| email | VARCHAR(255) | UNIQUE, NOT NULL | User's email address |
| password_hash | VARCHAR(255) | NOT NULL | bcrypt-hashed password |
| created_at | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT NOW() | Account creation time |

**Indexes**:
- `idx_user_email` on `email` (for login lookups)

**Validation Rules** (from FR-002, FR-023):
- Email must be valid format (RFC 5322 basic)
- Email must be unique across all users
- Password must be at least 8 characters (before hashing)

### Task

Represents a work item owned by a user.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique identifier |
| user_id | UUID | FOREIGN KEY → User(id), NOT NULL, ON DELETE CASCADE | Owner reference |
| title | VARCHAR(200) | NOT NULL, CHECK (length(title) > 0) | Task title |
| description | TEXT | NULL | Optional task description |
| completed | BOOLEAN | NOT NULL, DEFAULT FALSE | Completion status |
| created_at | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT NOW() | Task creation time |
| updated_at | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT NOW() | Last modification time |

**Indexes**:
- `idx_task_user_id` on `user_id` (for user's task list)
- `idx_task_user_created` on `(user_id, created_at DESC)` (for sorted listing)
- `idx_task_user_completed` on `(user_id, completed)` (for filter queries)

**Validation Rules** (from FR-008, FR-022):
- Title is required and cannot be empty
- Title maximum 200 characters
- Description maximum 2000 characters (application-level)

**Triggers**:
- `update_task_updated_at`: Set `updated_at = NOW()` on UPDATE

## SQLModel Definitions (Python)

```python
from datetime import datetime
from typing import Optional
from uuid import UUID, uuid4
from sqlmodel import SQLModel, Field, Relationship

class User(SQLModel, table=True):
    __tablename__ = "users"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    email: str = Field(max_length=255, unique=True, index=True)
    password_hash: str = Field(max_length=255)
    created_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship
    tasks: list["Task"] = Relationship(back_populates="user")

class Task(SQLModel, table=True):
    __tablename__ = "tasks"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    user_id: UUID = Field(foreign_key="users.id", index=True)
    title: str = Field(max_length=200)
    description: Optional[str] = Field(default=None)
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship
    user: Optional[User] = Relationship(back_populates="tasks")
```

## State Transitions

### Task Completion State

```
┌──────────────┐     toggle()     ┌──────────────┐
│  Incomplete  │ ───────────────► │  Completed   │
│  completed=  │                  │  completed=  │
│    false     │ ◄─────────────── │    true      │
└──────────────┘     toggle()     └──────────────┘
```

**Transition Rules**:
- Only task owner can toggle completion
- Toggle updates `updated_at` timestamp
- No other state changes required

### User Lifecycle

```
┌──────────────┐   signup()   ┌──────────────┐
│   Visitor    │ ───────────► │    Active    │
│  (no auth)   │              │   (logged    │
└──────────────┘              │     out)     │
                              └──────────────┘
                                     │
                              login() │ logout()
                                     ▼
                              ┌──────────────┐
                              │ Authenticated│
                              │  (session    │
                              │   active)    │
                              └──────────────┘
```

## Data Integrity Rules

### Referential Integrity

1. **User → Task**: CASCADE DELETE
   - When user is deleted, all their tasks are deleted
   - Phase II does not include user deletion, but constraint set for future

### Business Rules (enforced in application layer)

1. **Task ownership** (FR-013):
   - Tasks can only be accessed by their owner
   - All task queries MUST filter by `user_id`

2. **Email uniqueness** (FR-023):
   - Checked at database level (UNIQUE constraint)
   - Application returns friendly error on violation

3. **Title validation** (FR-022):
   - Non-empty check at database level (CHECK constraint)
   - Length limit at application level (Pydantic)

## Migration Strategy

### Initial Migration (Phase II)

1. Enable UUID extension: `CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`
2. Create `users` table with indexes
3. Create `tasks` table with indexes and foreign key
4. Create `updated_at` trigger

### SQL Migration Script

```sql
-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_user_email ON users(email);

-- Tasks table
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL CHECK (length(title) > 0),
    description TEXT,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_task_user_id ON tasks(user_id);
CREATE INDEX idx_task_user_created ON tasks(user_id, created_at DESC);
CREATE INDEX idx_task_user_completed ON tasks(user_id, completed);

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_task_updated_at
    BEFORE UPDATE ON tasks
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```
