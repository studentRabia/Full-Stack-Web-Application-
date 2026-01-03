# Implementation Plan: CLI Task Manager

**Branch**: `001-cli-task-manager` | **Date**: 2026-01-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-cli-task-manager/spec.md`

## Summary

Build a command-line task management application with full CRUD operations, sorting, filtering, and completion tracking. The application provides a menu-driven interface for users to manage their tasks with persistent storage to Neon PostgreSQL via SQLModel ORM.

## Technical Context

**Language/Version**: Python 3.11+
**Primary Dependencies**: SQLModel, asyncpg, python-dotenv, typer (CLI framework)
**Storage**: Neon PostgreSQL (serverless)
**Testing**: pytest, pytest-asyncio
**Target Platform**: Cross-platform CLI (Windows, macOS, Linux)
**Project Type**: Single project (CLI application)
**Performance Goals**: <2s task list display for up to 1000 tasks (per SC-002)
**Constraints**: Stateless design per constitution; all state in PostgreSQL
**Scale/Scope**: Single-user initially; user isolation ready for auth integration

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Verification |
|-----------|--------|--------------|
| I. Stateless Services | ✅ PASS | All state stored in Neon PostgreSQL; no local file persistence |
| II. User Data Isolation | ✅ PASS | user_id field on Task model; queries scoped by user (placeholder until auth) |
| III. Cloud-Native Design | ✅ PASS | Environment-based config; no hardcoded connection strings |
| IV. Separation of Concerns | ✅ PASS | CLI layer → Service layer → Data layer architecture |
| V. Phase-Appropriate Complexity | ✅ PASS | Phase II stack only: SQLModel + PostgreSQL; no Kubernetes, no message queues |
| VI. Test-First Development | ✅ PASS | TDD approach with pytest; contract tests for service layer |
| VII. Security by Default | ✅ PASS | Parameterized queries via SQLModel; secrets in .env |

**Result**: All gates PASS. Proceed to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/001-cli-task-manager/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── task-service.md  # Service contract
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
src/
├── models/
│   └── task.py          # SQLModel Task entity
├── services/
│   └── task_service.py  # Business logic layer
├── cli/
│   └── main.py          # Typer CLI application
├── db/
│   └── connection.py    # Database connection management
└── config.py            # Environment configuration

tests/
├── contract/
│   └── test_task_service_contract.py
├── integration/
│   └── test_task_crud.py
└── unit/
    └── test_task_model.py
```

**Structure Decision**: Single project structure selected. This is a CLI application without frontend/backend separation. The structure follows separation of concerns with distinct layers for CLI, services, models, and database.

## Complexity Tracking

> No constitution violations. All complexity is phase-appropriate.

| Principle | Compliance | Notes |
|-----------|------------|-------|
| Phase-Appropriate Complexity | ✅ | Using only Phase II stack (SQLModel, PostgreSQL) |
| Separation of Concerns | ✅ | 3-layer architecture: CLI → Service → Data |
| Stateless Services | ✅ | All state externalized to PostgreSQL |
