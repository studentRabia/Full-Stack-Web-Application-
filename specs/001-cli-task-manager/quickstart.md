# Quickstart: CLI Task Manager

**Feature**: 001-cli-task-manager
**Date**: 2026-01-02

## Prerequisites

- Python 3.11+
- Neon PostgreSQL account (free tier available)
- pip or uv package manager

## Setup

### 1. Clone and Install

```bash
# Navigate to project root
cd todo-app-ph2

# Create virtual environment
python -m venv .venv

# Activate (Windows)
.venv\Scripts\activate

# Activate (macOS/Linux)
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Configure Database

Create a `.env` file in the project root:

```env
# Neon PostgreSQL connection string
DATABASE_URL=postgresql+asyncpg://user:password@host.neon.tech/dbname?sslmode=require

# Optional: Default user ID for single-user mode
DEFAULT_USER_ID=1
```

Get your connection string from the Neon dashboard:
1. Go to https://console.neon.tech
2. Select your project (or create one)
3. Copy the connection string from the dashboard
4. Replace `postgresql://` with `postgresql+asyncpg://`

### 3. Initialize Database

```bash
# Run database migrations (creates Task table)
python -m src.db.init
```

## Running the Application

```bash
# Start the CLI application
python -m src.cli.main
```

You will see the main menu:

```
═══════════════════════════════════════
        TODO TASK MANAGER
═══════════════════════════════════════

1. Add Task
2. View All Tasks
3. Update Task
4. Delete Task
5. Toggle Completion
6. Sort Tasks
7. Search / Filter Tasks
8. Exit Application

Select option:
```

## Basic Operations

### Add a Task

1. Select option `1`
2. Enter task title (required)
3. Enter description (optional, press Enter to skip)
4. Receive confirmation with task ID

### View All Tasks

1. Select option `2`
2. View task list with ID, title, and status

```
ID  | Title              | Status
----|--------------------|-----------
1   | Buy groceries      | [ ] Pending
2   | Meeting prep       | [x] Complete
3   | Review code        | [ ] Pending
```

### Update a Task

1. Select option `3`
2. Enter task ID
3. Enter new title (or press Enter to keep current)
4. Enter new description (or press Enter to keep current)

### Delete a Task

1. Select option `4`
2. Enter task ID
3. Receive confirmation

### Toggle Completion

1. Select option `5`
2. Enter task ID
3. Status toggles and displays new state

### Sort Tasks

1. Select option `6`
2. Choose sort criteria:
   - 1: ID (ascending)
   - 2: ID (descending)
   - 3: Title (alphabetical)
   - 4: Completion status

### Search / Filter

1. Select option `7`
2. Choose:
   - 1: Search by keyword
   - 2: Show incomplete only
   - 3: Show complete only
   - 4: Show all

## Running Tests

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=src

# Run specific test file
pytest tests/unit/test_task_model.py

# Run integration tests only
pytest tests/integration/
```

## Project Structure

```
todo-app-ph2/
├── src/
│   ├── models/task.py       # Task SQLModel
│   ├── services/task_service.py
│   ├── cli/main.py          # CLI entry point
│   ├── db/connection.py
│   └── config.py
├── tests/
│   ├── unit/
│   ├── integration/
│   └── contract/
├── specs/001-cli-task-manager/
├── .env                      # Your config (not committed)
├── .env.example             # Template
└── requirements.txt
```

## Troubleshooting

### Connection Errors

**Error**: `could not connect to server`
- Verify DATABASE_URL in `.env`
- Check Neon project is active
- Ensure `?sslmode=require` is in connection string

### Import Errors

**Error**: `ModuleNotFoundError: No module named 'src'`
- Run from project root directory
- Ensure virtual environment is activated
- Check `PYTHONPATH` includes project root

### Table Not Found

**Error**: `relation "task" does not exist`
- Run database initialization: `python -m src.db.init`
- Verify DATABASE_URL points to correct database

## Next Steps

After completing this feature:
- `/sp.tasks` - Generate implementation tasks
- Better Auth integration (Phase II completion)
- AI chatbot integration (Phase III)
