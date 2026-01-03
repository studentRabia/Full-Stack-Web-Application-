# Implementation Plan: Full-Stack Todo Application

**Branch**: `002-fullstack-todo-app` | **Date**: 2026-01-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-fullstack-todo-app/spec.md`

## Summary

Build a full-stack, multi-user Todo web application where authenticated users can create, view, update, delete, sort, search, and filter their personal tasks. The application uses Next.js with App Router for the frontend, FastAPI with SQLModel for the backend, and Neon PostgreSQL for persistent storage. Authentication is handled via Better Auth on the frontend with JWT tokens validated by the FastAPI backend.

## Technical Context

**Language/Version**: Python 3.11+ (backend), TypeScript 5.x (frontend)
**Primary Dependencies**: FastAPI, SQLModel, Better Auth, Next.js 14+, python-jose, passlib
**Storage**: Neon PostgreSQL (serverless)
**Testing**: pytest (backend), Vitest (frontend)
**Target Platform**: Web application (modern browsers)
**Project Type**: Web application (frontend + backend)
**Performance Goals**: < 5s login+list, < 2s search for 500 tasks
**Constraints**: JWT 24hr expiry, 200 char title limit, 2000 char description limit
**Scale/Scope**: Multi-user, ~500 tasks per user typical, Phase II features only

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Note**: Project constitution is currently a template. The following standard gates are applied:

| Gate | Status | Notes |
|------|--------|-------|
| Security: No hardcoded secrets | PASS | All secrets via .env files |
| Security: Password hashing | PASS | bcrypt with passlib |
| Security: Data isolation | PASS | All queries filter by user_id |
| Testing: Unit + Integration | PASS | pytest (backend), Vitest (frontend) |
| Simplicity: Minimal viable solution | PASS | No over-engineering, Phase II scope only |

## Project Structure

### Documentation (this feature)

```text
specs/002-fullstack-todo-app/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output - technology decisions
├── data-model.md        # Phase 1 output - database schema
├── quickstart.md        # Phase 1 output - setup guide
├── contracts/           # Phase 1 output - API contracts
│   └── openapi.yaml     # OpenAPI 3.1 specification
├── checklists/          # Quality checklists
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI application entry point
│   ├── config.py            # Environment configuration
│   ├── database.py          # SQLModel database connection
│   ├── models/              # SQLModel entity definitions
│   │   ├── __init__.py
│   │   ├── user.py          # User model
│   │   └── task.py          # Task model
│   ├── schemas/             # Pydantic request/response schemas
│   │   ├── __init__.py
│   │   ├── auth.py          # Auth request/response schemas
│   │   └── task.py          # Task request/response schemas
│   ├── routers/             # API route handlers
│   │   ├── __init__.py
│   │   ├── auth.py          # /auth/* endpoints
│   │   └── tasks.py         # /tasks/* endpoints
│   ├── services/            # Business logic layer
│   │   ├── __init__.py
│   │   ├── auth.py          # Authentication service
│   │   └── task.py          # Task service
│   └── middleware/          # Request middleware
│       ├── __init__.py
│       └── auth.py          # JWT validation middleware
├── tests/
│   ├── conftest.py          # Test fixtures
│   ├── test_auth.py         # Auth endpoint tests
│   └── test_tasks.py        # Task endpoint tests
├── requirements.txt
├── .env.example
└── pyproject.toml

frontend/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Landing page
│   │   ├── login/
│   │   │   └── page.tsx     # Login page
│   │   ├── signup/
│   │   │   └── page.tsx     # Signup page
│   │   └── dashboard/
│   │       └── page.tsx     # Task dashboard
│   ├── components/          # React components
│   │   ├── ui/              # Base UI components
│   │   ├── TaskList.tsx     # Task list container
│   │   ├── TaskItem.tsx     # Individual task display
│   │   ├── TaskForm.tsx     # Create/edit task form
│   │   ├── SearchBar.tsx    # Search and filter controls
│   │   └── AuthForm.tsx     # Login/signup form
│   ├── lib/                 # Utilities
│   │   ├── api.ts           # API client
│   │   └── auth.ts          # Better Auth configuration
│   └── types/               # TypeScript type definitions
│       └── index.ts
├── tests/
│   ├── components/          # Component tests
│   └── lib/                 # Utility tests
├── package.json
├── tsconfig.json
├── next.config.js
└── .env.example
```

**Structure Decision**: Web application pattern selected (frontend + backend) based on the multi-user, authenticated architecture requirements. Clear separation of concerns with backend handling data persistence and authentication, frontend handling UI and user interactions.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                  Next.js (App Router)                     │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │   │
│  │  │   Pages     │  │ Components  │  │   Services  │      │   │
│  │  │ (login,     │  │ (TaskList,  │  │  (api.ts,   │      │   │
│  │  │  dashboard) │  │  TaskForm)  │  │   auth.ts)  │      │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘      │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP + JWT Bearer Token
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         Backend                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                     FastAPI                               │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │   │
│  │  │   Routers   │  │  Services   │  │   Models    │      │   │
│  │  │ (auth.py,   │  │ (auth.py,   │  │ (user.py,   │      │   │
│  │  │  tasks.py)  │  │  task.py)   │  │  task.py)   │      │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘      │   │
│  │                                           │               │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │              SQLModel + asyncpg                      │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Neon PostgreSQL                               │
│  ┌─────────────┐  ┌─────────────┐                               │
│  │    users    │  │    tasks    │                               │
│  └─────────────┘  └─────────────┘                               │
└─────────────────────────────────────────────────────────────────┘
```

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Frontend Framework | Next.js 14+ App Router | Server components, file-based routing, built-in optimizations |
| Auth Library | Better Auth + Custom JWT | Better Auth for frontend UX, JWT for stateless API auth |
| Backend Framework | FastAPI | Async support, automatic OpenAPI, type hints |
| ORM | SQLModel | Combines SQLAlchemy + Pydantic, great FastAPI integration |
| Password Hashing | bcrypt (passlib) | Industry standard, configurable work factor |
| Token Format | JWT with HS256 | Simple, stateless, sufficient for single-service |
| Database | Neon PostgreSQL | Serverless, auto-scaling, managed |

## Implementation Phases

### Phase 1: Project Setup & Database
- Initialize backend (FastAPI, SQLModel)
- Initialize frontend (Next.js, TypeScript)
- Set up Neon PostgreSQL connection
- Create database migrations
- Configure environment variables

### Phase 2: Authentication (P1 Priority)
- Implement User model
- Create signup endpoint (FR-001, FR-002)
- Create login endpoint (FR-003, FR-004)
- Create logout endpoint (FR-006)
- Implement JWT middleware (FR-005)
- Build frontend auth forms
- Configure Better Auth integration

### Phase 3: Task CRUD (P2 Priority)
- Implement Task model
- Create task endpoint (FR-008, FR-009)
- List tasks endpoint (FR-010)
- Update task endpoint (FR-011, FR-012)
- Delete task endpoint (FR-014)
- Build frontend task components
- Implement ownership validation (FR-013)

### Phase 4: Task Organization (P4 Priority)
- Sorting functionality (FR-016, FR-017, FR-018)
- Search functionality (FR-019)
- Filter functionality (FR-020)
- Update frontend with controls

### Phase 5: Polish & Testing
- Comprehensive test coverage
- Error handling improvements
- UI/UX refinements
- Performance validation against SC-* criteria

## Complexity Tracking

No constitution violations identified. The architecture follows standard web application patterns with appropriate separation of concerns.

## Dependencies

| Component | Dependency | Reason |
|-----------|------------|--------|
| Task CRUD | Authentication | Tasks require authenticated user context |
| Frontend dashboard | Backend API | Dashboard consumes task API |
| Search/Filter | Task CRUD | Builds on existing task listing |

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Neon cold starts | Slow first request | Connection pooling, keep-alive |
| JWT token theft | Account compromise | httpOnly cookies, short expiry, HTTPS only |
| CORS misconfiguration | API inaccessible | Test across origins in development |

## Success Validation

| Criterion | How to Validate |
|-----------|-----------------|
| SC-001: Registration < 60s | Manual timing test |
| SC-002: Login + list < 5s | Browser DevTools timing |
| SC-003: Create task < 10s | Manual timing test |
| SC-004: Zero cross-user access | Automated tests with multiple users |
| SC-005: Data persistence | Refresh tests, session recovery tests |
| SC-006: Search < 2s | Performance tests with 500 tasks |
| SC-007: 95% first-attempt success | User testing (future) |
| SC-008: No plaintext passwords | Code review, database inspection |

## Next Steps

1. Run `/sp.tasks` to generate implementation tasks
2. Follow TDD workflow for each task
3. Commit after each completed task
