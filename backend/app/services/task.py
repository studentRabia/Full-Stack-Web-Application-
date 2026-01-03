"""Task service for CRUD operations."""

from datetime import datetime
from typing import Optional
from uuid import UUID

from sqlmodel import select
from sqlmodel.ext.asyncio.session import AsyncSession

from app.models.task import Task
from app.schemas.task import CreateTaskRequest, UpdateTaskRequest


async def create_task(
    session: AsyncSession,
    user_id: UUID,
    task_data: CreateTaskRequest,
) -> Task:
    """Create a new task for a user."""
    task = Task(
        user_id=user_id,
        title=task_data.title,
        description=task_data.description,
    )

    session.add(task)
    await session.commit()
    await session.refresh(task)
    return task


async def get_user_tasks(
    session: AsyncSession,
    user_id: UUID,
    sort_by: str = "created_at",
    sort_order: str = "desc",
    search: Optional[str] = None,
    filter_completed: Optional[bool] = None,
) -> list[Task]:
    """Get all tasks for a user with optional sorting, search, and filtering."""
    statement = select(Task).where(Task.user_id == user_id)

    # Apply search filter (case-insensitive ILIKE)
    if search:
        search_pattern = f"%{search}%"
        statement = statement.where(
            Task.title.ilike(search_pattern)  # type: ignore
            | Task.description.ilike(search_pattern)  # type: ignore
        )

    # Apply completion filter
    if filter_completed is not None:
        statement = statement.where(Task.completed == filter_completed)

    # Apply sorting
    sort_column = getattr(Task, sort_by, Task.created_at)
    if sort_order == "asc":
        statement = statement.order_by(sort_column.asc())  # type: ignore
    else:
        statement = statement.order_by(sort_column.desc())  # type: ignore

    result = await session.execute(statement)
    return list(result.scalars().all())


async def get_task_by_id(
    session: AsyncSession,
    task_id: UUID,
    user_id: UUID,
) -> Optional[Task]:
    """Get a specific task by ID, ensuring it belongs to the user."""
    statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    result = await session.execute(statement)
    return result.scalar_one_or_none()


async def update_task(
    session: AsyncSession,
    task: Task,
    update_data: UpdateTaskRequest,
) -> Task:
    """Update a task with new data."""
    update_dict = update_data.model_dump(exclude_unset=True)

    for key, value in update_dict.items():
        setattr(task, key, value)

    task.updated_at = datetime.utcnow()

    session.add(task)
    await session.commit()
    await session.refresh(task)
    return task


async def toggle_completion(
    session: AsyncSession,
    task: Task,
) -> Task:
    """Toggle the completion status of a task."""
    task.completed = not task.completed
    task.updated_at = datetime.utcnow()

    session.add(task)
    await session.commit()
    await session.refresh(task)
    return task


async def delete_task(
    session: AsyncSession,
    task: Task,
) -> None:
    """Delete a task."""
    await session.delete(task)
    await session.commit()
