"""Tasks router with CRUD endpoints."""

from typing import Annotated, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlmodel.ext.asyncio.session import AsyncSession

from app.database import get_session
from app.middleware.auth import get_current_user
from app.models.user import User
from app.schemas.task import (
    CreateTaskRequest,
    TaskListResponse,
    TaskResponse,
    UpdateTaskRequest,
)
from app.services.task import (
    create_task,
    delete_task,
    get_task_by_id,
    get_user_tasks,
    toggle_completion,
    update_task,
)

router = APIRouter()


@router.post("", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
async def create_new_task(
    task_data: CreateTaskRequest,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[AsyncSession, Depends(get_session)],
) -> TaskResponse:
    """Create a new task for the authenticated user."""
    task = await create_task(session, current_user.id, task_data)
    return TaskResponse.model_validate(task)


@router.get("", response_model=TaskListResponse)
async def list_tasks(
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[AsyncSession, Depends(get_session)],
    sort_by: str = Query(
        default="created_at",
        regex="^(created_at|title|completed)$",
        description="Field to sort by",
    ),
    sort_order: str = Query(
        default="desc",
        regex="^(asc|desc)$",
        description="Sort order",
    ),
    search: Optional[str] = Query(
        default=None,
        max_length=200,
        description="Search in title and description",
    ),
    filter_completed: Optional[bool] = Query(
        default=None,
        description="Filter by completion status",
    ),
) -> TaskListResponse:
    """List all tasks for the authenticated user with optional sorting, search, and filtering."""
    tasks = await get_user_tasks(
        session,
        current_user.id,
        sort_by=sort_by,
        sort_order=sort_order,
        search=search,
        filter_completed=filter_completed,
    )

    return TaskListResponse(
        tasks=[TaskResponse.model_validate(task) for task in tasks],
        total=len(tasks),
    )


@router.get("/{task_id}", response_model=TaskResponse)
async def get_task(
    task_id: UUID,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[AsyncSession, Depends(get_session)],
) -> TaskResponse:
    """Get a specific task by ID."""
    task = await get_task_by_id(session, task_id, current_user.id)

    if task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )

    return TaskResponse.model_validate(task)


@router.put("/{task_id}", response_model=TaskResponse)
async def update_existing_task(
    task_id: UUID,
    update_data: UpdateTaskRequest,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[AsyncSession, Depends(get_session)],
) -> TaskResponse:
    """Update an existing task."""
    task = await get_task_by_id(session, task_id, current_user.id)

    if task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )

    updated_task = await update_task(session, task, update_data)
    return TaskResponse.model_validate(updated_task)


@router.patch("/{task_id}/toggle", response_model=TaskResponse)
async def toggle_task_completion(
    task_id: UUID,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[AsyncSession, Depends(get_session)],
) -> TaskResponse:
    """Toggle the completion status of a task."""
    task = await get_task_by_id(session, task_id, current_user.id)

    if task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )

    toggled_task = await toggle_completion(session, task)
    return TaskResponse.model_validate(toggled_task)


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_existing_task(
    task_id: UUID,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[AsyncSession, Depends(get_session)],
) -> None:
    """Delete an existing task."""
    task = await get_task_by_id(session, task_id, current_user.id)

    if task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )

    await delete_task(session, task)
