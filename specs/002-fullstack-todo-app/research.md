# Research: Full-Stack Todo Application

**Feature**: 002-fullstack-todo-app
**Date**: 2026-01-03
**Status**: Complete

## Technology Stack Decisions

### 1. Frontend Framework

**Decision**: Next.js 14+ with App Router

**Rationale**:
- App Router provides React Server Components for improved performance
- Built-in API routes can proxy to FastAPI backend
- TypeScript-first approach aligns with project requirements
- File-based routing simplifies page organization
- Built-in optimizations for production (code splitting, prefetching)

**Alternatives Considered**:
- React + Vite: Faster dev startup but lacks SSR and API routes
- Remix: Good alternative but smaller ecosystem
- SvelteKit: Different paradigm, less TypeScript tooling

### 2. Authentication Strategy

**Decision**: Better Auth for frontend + Custom JWT on FastAPI backend

**Rationale**:
- Better Auth provides a modern, type-safe auth library for Next.js
- Session management handled on frontend with Better Auth
- FastAPI backend issues and validates JWTs for API protection
- Clear separation: frontend handles auth UI, backend validates tokens
- Supports email/password authentication as specified

**Alternatives Considered**:
- NextAuth.js: More complex, designed for OAuth primarily
- Clerk/Auth0: External service dependency, not specified
- Pure JWT client-side: Less secure for session management

### 3. Backend Framework

**Decision**: FastAPI with SQLModel

**Rationale**:
- FastAPI provides automatic OpenAPI documentation
- Async support for database operations with Neon
- SQLModel combines SQLAlchemy ORM with Pydantic validation
- Type hints throughout for IDE support and validation
- High performance for REST API requirements

**Alternatives Considered**:
- Django REST Framework: Heavier, more opinionated
- Flask: Less structure, manual validation needed
- Express.js: Would break Python requirement

### 4. Database

**Decision**: Neon PostgreSQL (serverless)

**Rationale**:
- Serverless PostgreSQL scales automatically
- PostgreSQL provides robust UUID, timestamp support
- Connection pooling handled by Neon
- Compatible with SQLModel/SQLAlchemy
- No server management required

**Alternatives Considered**:
- Supabase: Additional features not needed, adds complexity
- PlanetScale: MySQL-based, PostgreSQL specified
- Local PostgreSQL: Requires infrastructure management

### 5. Password Hashing

**Decision**: bcrypt via passlib

**Rationale**:
- Industry standard for password hashing
- Automatic salt generation
- Configurable work factor for future-proofing
- Well-tested, widely deployed
- passlib provides clean Python API

**Alternatives Considered**:
- Argon2: Slightly more secure but less portable
- scrypt: Good but less tooling support
- SHA-256 with salt: Not suitable for passwords (too fast)

### 6. JWT Implementation

**Decision**: python-jose with HS256 algorithm

**Rationale**:
- Lightweight JWT library
- HS256 sufficient for single-service architecture
- Easy secret rotation
- Compatible with Better Auth expectations

**Alternatives Considered**:
- RS256: Overkill for single-service, adds key management
- PyJWT: Similar capability, python-jose has better JOSE support
- Paseto: Less ecosystem support

### 7. Testing Strategy

**Decision**: pytest (backend) + Vitest (frontend)

**Rationale**:
- pytest is Python standard with excellent async support
- Vitest is fast, Vite-native testing for Next.js
- Both support coverage reporting
- pytest-asyncio for async FastAPI tests
- React Testing Library for component tests

**Alternatives Considered**:
- Jest: Slower than Vitest for modern React
- unittest: Less ergonomic than pytest
- Playwright: E2E only, not unit testing

## Integration Patterns

### Frontend-Backend Communication

**Pattern**: REST API with Bearer Token Authentication

```
Frontend (Next.js)
    ↓ HTTP requests with Authorization header
Backend (FastAPI)
    ↓ SQLModel queries
Database (Neon PostgreSQL)
```

**Token Flow**:
1. User submits credentials to frontend
2. Frontend calls backend `/auth/login` endpoint
3. Backend validates, returns JWT
4. Frontend stores token (httpOnly cookie via Better Auth)
5. Subsequent requests include Bearer token
6. Backend middleware validates JWT on protected routes

### CORS Configuration

- Backend allows frontend origin only
- Credentials enabled for cookie-based auth
- Specific methods: GET, POST, PUT, DELETE
- Headers: Authorization, Content-Type

### Error Handling

**Backend**: HTTP status codes with JSON error bodies
```json
{
  "detail": "Human-readable message",
  "code": "ERROR_CODE"
}
```

**Frontend**: Centralized error handling with user-friendly messages

## Security Considerations

### Password Requirements
- Minimum 8 characters (spec requirement)
- Hashed with bcrypt, work factor 12
- Never logged or returned in responses

### Token Security
- JWT expiry: 24 hours (configurable)
- Refresh token pattern not required for Phase II
- Tokens stored in httpOnly cookies
- CSRF protection via SameSite=Strict

### Data Isolation
- All queries filter by user_id
- Backend validates user ownership on every operation
- No endpoint exposes other users' data

## Performance Targets

Based on success criteria from spec:
- Login + task list load: < 5 seconds (SC-002)
- Task creation: < 10 seconds (SC-003)
- Search results: < 2 seconds for 500 tasks (SC-006)

### Database Optimization
- Index on tasks.user_id for ownership queries
- Index on tasks.created_at for sorting
- Full-text search on title, description for search

## Open Questions Resolved

| Question | Resolution |
|----------|------------|
| Session duration | 24-hour JWT expiry, re-login required |
| Password complexity | Minimum 8 chars only (as specified) |
| Search implementation | PostgreSQL ILIKE for simplicity |
| Sort persistence | Session-only, via URL query params |
| Pagination approach | Simple list for Phase II (no pagination MVP) |
