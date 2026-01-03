# Quickstart Guide: Full-Stack Todo Application

**Feature**: 002-fullstack-todo-app
**Date**: 2026-01-03

## Prerequisites

- Node.js 18+ and npm/pnpm
- Python 3.11+
- Neon PostgreSQL account (or local PostgreSQL for development)
- Git

## Repository Structure

```
todo-app-ph2/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py         # FastAPI app entry point
│   │   ├── config.py       # Environment configuration
│   │   ├── database.py     # SQLModel database setup
│   │   ├── models/         # SQLModel entities
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   └── task.py
│   │   ├── schemas/        # Pydantic request/response schemas
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   └── task.py
│   │   ├── routers/        # API route handlers
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   └── tasks.py
│   │   ├── services/       # Business logic
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   └── task.py
│   │   └── middleware/     # Auth middleware
│   │       ├── __init__.py
│   │       └── auth.py
│   ├── tests/
│   │   ├── conftest.py
│   │   ├── test_auth.py
│   │   └── test_tasks.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/           # App Router pages
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── dashboard/
│   │   ├── components/    # React components
│   │   │   ├── ui/
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   └── AuthForm.tsx
│   │   ├── lib/           # Utilities
│   │   │   ├── api.ts
│   │   │   └── auth.ts
│   │   └── types/         # TypeScript types
│   │       └── index.ts
│   ├── tests/
│   ├── package.json
│   └── .env.example
│
├── specs/                  # Feature specifications
│   └── 002-fullstack-todo-app/
│
└── README.md
```

## Setup Instructions

### 1. Database Setup (Neon PostgreSQL)

1. Create a Neon project at https://neon.tech
2. Create a database named `todo_app`
3. Copy the connection string

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Copy environment template
cp .env.example .env

# Edit .env with your values:
# DATABASE_URL=postgresql://user:password@host/todo_app
# SECRET_KEY=your-secret-key-here
# ALGORITHM=HS256
# ACCESS_TOKEN_EXPIRE_MINUTES=1440

# Run database migrations
python -m app.database

# Start development server
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
# or
pnpm install

# Copy environment template
cp .env.example .env.local

# Edit .env.local with your values:
# NEXT_PUBLIC_API_URL=http://localhost:8000

# Start development server
npm run dev
# or
pnpm dev
```

### 4. Verify Setup

1. Backend API: http://localhost:8000/docs (Swagger UI)
2. Frontend: http://localhost:3000
3. Health check: http://localhost:8000/health

## Environment Variables

### Backend (.env)

```env
# Database
DATABASE_URL=postgresql://user:password@host/todo_app

# JWT Configuration
SECRET_KEY=your-super-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# CORS
FRONTEND_URL=http://localhost:3000

# Environment
ENVIRONMENT=development
```

### Frontend (.env.local)

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000

# Environment
NODE_ENV=development
```

## Development Workflow

### Running Tests

```bash
# Backend tests
cd backend
pytest -v

# Frontend tests
cd frontend
npm run test
```

### Code Quality

```bash
# Backend linting
cd backend
ruff check .
mypy .

# Frontend linting
cd frontend
npm run lint
npm run type-check
```

### Database Operations

```bash
# Create new migration (if using Alembic)
cd backend
alembic revision --autogenerate -m "Description"

# Apply migrations
alembic upgrade head

# Rollback
alembic downgrade -1
```

## API Quick Reference

### Authentication

```bash
# Signup
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'

# Login
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

### Tasks (requires auth)

```bash
# List tasks
curl http://localhost:8000/tasks \
  -H "Authorization: Bearer <token>"

# Create task
curl -X POST http://localhost:8000/tasks \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title": "My task", "description": "Task details"}'

# Update task
curl -X PUT http://localhost:8000/tasks/<task-id> \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated title", "completed": true}'

# Delete task
curl -X DELETE http://localhost:8000/tasks/<task-id> \
  -H "Authorization: Bearer <token>"
```

## Troubleshooting

### Common Issues

1. **Database connection failed**
   - Verify DATABASE_URL is correct
   - Check Neon project is active
   - Ensure IP is whitelisted (if applicable)

2. **CORS errors**
   - Verify FRONTEND_URL in backend .env
   - Ensure ports match (3000 for frontend, 8000 for backend)

3. **JWT invalid**
   - Check SECRET_KEY is same across instances
   - Verify token hasn't expired
   - Ensure token is passed in Authorization header

4. **Module not found**
   - Re-run `pip install -r requirements.txt`
   - Ensure virtual environment is activated
   - Check Python version (3.11+ required)

## Next Steps

After setup, proceed with:
1. `/sp.tasks` - Generate implementation tasks
2. Follow TDD workflow: write tests → run (red) → implement (green) → refactor
