"""Tests for task endpoints."""

import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_create_task(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test creating a new task."""
    response = await client.post(
        "/tasks",
        json={
            "title": "Test Task",
            "description": "Test description",
        },
        headers=auth_headers,
    )
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Test Task"
    assert data["description"] == "Test description"
    assert data["completed"] is False
    assert "id" in data


@pytest.mark.asyncio
async def test_create_task_no_description(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test creating a task without description."""
    response = await client.post(
        "/tasks",
        json={"title": "Task without description"},
        headers=auth_headers,
    )
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Task without description"
    assert data["description"] is None


@pytest.mark.asyncio
async def test_create_task_unauthenticated(client: AsyncClient) -> None:
    """Test creating a task without authentication fails."""
    response = await client.post(
        "/tasks",
        json={"title": "Test Task"},
    )
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_list_tasks(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test listing tasks."""
    # Create some tasks
    await client.post(
        "/tasks",
        json={"title": "Task 1"},
        headers=auth_headers,
    )
    await client.post(
        "/tasks",
        json={"title": "Task 2"},
        headers=auth_headers,
    )

    # List tasks
    response = await client.get("/tasks", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 2
    assert len(data["tasks"]) == 2


@pytest.mark.asyncio
async def test_list_tasks_empty(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test listing tasks when none exist."""
    response = await client.get("/tasks", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 0
    assert data["tasks"] == []


@pytest.mark.asyncio
async def test_get_task(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test getting a specific task."""
    # Create a task
    create_response = await client.post(
        "/tasks",
        json={"title": "Get me"},
        headers=auth_headers,
    )
    task_id = create_response.json()["id"]

    # Get the task
    response = await client.get(f"/tasks/{task_id}", headers=auth_headers)
    assert response.status_code == 200
    assert response.json()["title"] == "Get me"


@pytest.mark.asyncio
async def test_get_task_not_found(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test getting a nonexistent task."""
    response = await client.get(
        "/tasks/00000000-0000-0000-0000-000000000000",
        headers=auth_headers,
    )
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_update_task(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test updating a task."""
    # Create a task
    create_response = await client.post(
        "/tasks",
        json={"title": "Original"},
        headers=auth_headers,
    )
    task_id = create_response.json()["id"]

    # Update the task
    response = await client.put(
        f"/tasks/{task_id}",
        json={"title": "Updated", "description": "New description"},
        headers=auth_headers,
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Updated"
    assert data["description"] == "New description"


@pytest.mark.asyncio
async def test_toggle_task(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test toggling task completion."""
    # Create a task
    create_response = await client.post(
        "/tasks",
        json={"title": "Toggle me"},
        headers=auth_headers,
    )
    task_id = create_response.json()["id"]
    assert create_response.json()["completed"] is False

    # Toggle to completed
    response = await client.patch(
        f"/tasks/{task_id}/toggle",
        headers=auth_headers,
    )
    assert response.status_code == 200
    assert response.json()["completed"] is True

    # Toggle back to incomplete
    response = await client.patch(
        f"/tasks/{task_id}/toggle",
        headers=auth_headers,
    )
    assert response.status_code == 200
    assert response.json()["completed"] is False


@pytest.mark.asyncio
async def test_delete_task(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test deleting a task."""
    # Create a task
    create_response = await client.post(
        "/tasks",
        json={"title": "Delete me"},
        headers=auth_headers,
    )
    task_id = create_response.json()["id"]

    # Delete the task
    response = await client.delete(f"/tasks/{task_id}", headers=auth_headers)
    assert response.status_code == 204

    # Verify it's gone
    get_response = await client.get(f"/tasks/{task_id}", headers=auth_headers)
    assert get_response.status_code == 404


@pytest.mark.asyncio
async def test_search_tasks(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test searching tasks."""
    # Create tasks
    await client.post(
        "/tasks",
        json={"title": "Buy groceries", "description": "Milk and eggs"},
        headers=auth_headers,
    )
    await client.post(
        "/tasks",
        json={"title": "Read book", "description": "Chapter 5"},
        headers=auth_headers,
    )

    # Search by title
    response = await client.get(
        "/tasks",
        params={"search": "groceries"},
        headers=auth_headers,
    )
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 1
    assert data["tasks"][0]["title"] == "Buy groceries"


@pytest.mark.asyncio
async def test_filter_tasks_by_completion(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test filtering tasks by completion status."""
    # Create tasks
    create_response = await client.post(
        "/tasks",
        json={"title": "Completed task"},
        headers=auth_headers,
    )
    task_id = create_response.json()["id"]
    await client.patch(f"/tasks/{task_id}/toggle", headers=auth_headers)

    await client.post(
        "/tasks",
        json={"title": "Active task"},
        headers=auth_headers,
    )

    # Filter completed
    response = await client.get(
        "/tasks",
        params={"filter_completed": "true"},
        headers=auth_headers,
    )
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 1
    assert data["tasks"][0]["title"] == "Completed task"

    # Filter active
    response = await client.get(
        "/tasks",
        params={"filter_completed": "false"},
        headers=auth_headers,
    )
    assert data["total"] == 1


@pytest.mark.asyncio
async def test_sort_tasks(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test sorting tasks."""
    # Create tasks
    await client.post(
        "/tasks",
        json={"title": "Alpha"},
        headers=auth_headers,
    )
    await client.post(
        "/tasks",
        json={"title": "Beta"},
        headers=auth_headers,
    )

    # Sort by title ascending
    response = await client.get(
        "/tasks",
        params={"sort_by": "title", "sort_order": "asc"},
        headers=auth_headers,
    )
    assert response.status_code == 200
    data = response.json()
    assert data["tasks"][0]["title"] == "Alpha"
    assert data["tasks"][1]["title"] == "Beta"

    # Sort by title descending
    response = await client.get(
        "/tasks",
        params={"sort_by": "title", "sort_order": "desc"},
        headers=auth_headers,
    )
    data = response.json()
    assert data["tasks"][0]["title"] == "Beta"
    assert data["tasks"][1]["title"] == "Alpha"
