# Research: CLI Task Manager

**Feature**: 001-cli-task-manager
**Date**: 2026-01-02
**Status**: Complete

## Research Tasks

### 1. SQLModel with Neon PostgreSQL

**Decision**: Use SQLModel with asyncpg driver for async PostgreSQL connections

**Rationale**:
- SQLModel provides type-safe ORM with Pydantic validation built-in
- Native async support via SQLAlchemy 2.0 async engine
- asyncpg is the recommended driver for Neon PostgreSQL (connection pooling aware)
- Neon supports serverless connections with automatic scaling

**Alternatives Considered**:
- Raw asyncpg: More control but loses ORM benefits and type safety
- SQLAlchemy alone: SQLModel wraps it with better Pydantic integration
- psycopg3: Good but asyncpg has better performance benchmarks for async workloads

**Configuration Pattern**:
```python
# Connection string from environment
DATABASE_URL = "postgresql+asyncpg://{user}:{password}@{host}/{database}?sslmode=require"
```

### 2. CLI Framework Selection

**Decision**: Use Typer for CLI framework

**Rationale**:
- Built on Click with modern Python type hints
- Automatic help generation from docstrings
- Built-in support for interactive prompts (needed for menu-driven interface)
- Rich integration for colored output and tables
- Maintained by FastAPI creator (consistent ecosystem)

**Alternatives Considered**:
- Click: Lower-level, more boilerplate for type hints
- argparse: Standard library but verbose, no interactive features
- prompt_toolkit: Powerful but overkill for numbered menu system
- questionary: Good for prompts but Typer's `typer.prompt()` sufficient

**Menu Implementation**:
```python
# Typer supports numbered choice menus via typer.prompt() with choices
choice = typer.prompt("Select option", type=int)
```

### 3. Testing Strategy for Async SQLModel

**Decision**: Use pytest with pytest-asyncio and test database

**Rationale**:
- pytest-asyncio handles async test functions
- Use separate test database or transaction rollback pattern
- SQLModel models testable without database for unit tests
- Contract tests verify service layer input/output contracts

**Test Database Strategy**:
- Option A: Dedicated test database on Neon (free tier supports multiple)
- Option B: SQLite for unit tests, Neon for integration (SQLModel supports both)
- **Selected**: Option A - Same database engine for consistency

**Alternatives Considered**:
- unittest.mock for all DB calls: Loses integration confidence
- Docker PostgreSQL: Adds complexity, conflicts with Phase-Appropriate Complexity principle

### 4. User Isolation Preparation

**Decision**: Include user_id field from start with default placeholder

**Rationale**:
- Constitution requires user data isolation
- Adding user_id later requires migration
- Default user_id = 1 for single-user mode
- When Better Auth added (Phase II completion), user_id comes from JWT

**Implementation**:
```python
class Task(SQLModel, table=True):
    user_id: int = Field(default=1, index=True)  # Placeholder until auth
```

### 5. ID Generation Strategy

**Decision**: Use PostgreSQL SERIAL (auto-increment) for task IDs

**Rationale**:
- Spec requires sequential IDs starting from 1
- SERIAL is PostgreSQL native, no application logic needed
- User-scoped IDs not required (global IDs are fine per spec)
- Simple and predictable for CLI display

**Alternatives Considered**:
- UUID: Better for distributed systems but spec requires sequential integers
- Application-generated: Adds complexity, race condition risks
- Per-user sequential: Over-engineering for current phase

### 6. Search Implementation

**Decision**: Use PostgreSQL ILIKE for case-insensitive search

**Rationale**:
- Spec requires case-insensitive substring matching
- ILIKE is PostgreSQL native, no additional dependencies
- Sufficient performance for <1000 tasks per user
- Full-text search (tsvector) is over-engineering for this scale

**Query Pattern**:
```python
# SQLModel/SQLAlchemy
select(Task).where(
    or_(
        Task.title.ilike(f"%{keyword}%"),
        Task.description.ilike(f"%{keyword}%")
    )
)
```

## Technology Decisions Summary

| Component | Choice | Rationale |
|-----------|--------|-----------|
| ORM | SQLModel | Type-safe, Pydantic integration |
| DB Driver | asyncpg | Best async performance for Neon |
| CLI Framework | Typer | Modern, type hints, Rich integration |
| Testing | pytest + pytest-asyncio | Standard async testing |
| Search | PostgreSQL ILIKE | Native, sufficient for scale |
| ID Generation | SERIAL | Sequential per spec requirement |

## Dependencies (requirements.txt)

```text
sqlmodel>=0.0.14
asyncpg>=0.29.0
typer[all]>=0.9.0
python-dotenv>=1.0.0
pytest>=8.0.0
pytest-asyncio>=0.23.0
```

## Open Questions (None)

All technical decisions resolved. Ready for Phase 1 design.
