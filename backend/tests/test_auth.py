"""Tests for authentication endpoints."""

import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_signup_success(client: AsyncClient) -> None:
    """Test successful user signup."""
    response = await client.post(
        "/auth/signup",
        json={
            "email": "newuser@example.com",
            "password": "password123",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["email"] == "newuser@example.com"


@pytest.mark.asyncio
async def test_signup_duplicate_email(client: AsyncClient) -> None:
    """Test signup with duplicate email fails."""
    # First signup
    await client.post(
        "/auth/signup",
        json={
            "email": "duplicate@example.com",
            "password": "password123",
        },
    )

    # Duplicate signup
    response = await client.post(
        "/auth/signup",
        json={
            "email": "duplicate@example.com",
            "password": "password456",
        },
    )
    assert response.status_code == 400
    assert "already registered" in response.json()["detail"].lower()


@pytest.mark.asyncio
async def test_signup_short_password(client: AsyncClient) -> None:
    """Test signup with short password fails."""
    response = await client.post(
        "/auth/signup",
        json={
            "email": "user@example.com",
            "password": "short",
        },
    )
    assert response.status_code == 422  # Validation error


@pytest.mark.asyncio
async def test_login_success(client: AsyncClient) -> None:
    """Test successful login."""
    # First create a user
    await client.post(
        "/auth/signup",
        json={
            "email": "logintest@example.com",
            "password": "password123",
        },
    )

    # Then login
    response = await client.post(
        "/auth/login",
        json={
            "email": "logintest@example.com",
            "password": "password123",
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


@pytest.mark.asyncio
async def test_login_wrong_password(client: AsyncClient) -> None:
    """Test login with wrong password fails."""
    # First create a user
    await client.post(
        "/auth/signup",
        json={
            "email": "wrongpw@example.com",
            "password": "password123",
        },
    )

    # Login with wrong password
    response = await client.post(
        "/auth/login",
        json={
            "email": "wrongpw@example.com",
            "password": "wrongpassword",
        },
    )
    assert response.status_code == 401
    assert "invalid" in response.json()["detail"].lower()


@pytest.mark.asyncio
async def test_login_nonexistent_user(client: AsyncClient) -> None:
    """Test login with nonexistent user fails."""
    response = await client.post(
        "/auth/login",
        json={
            "email": "nonexistent@example.com",
            "password": "password123",
        },
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_get_me_authenticated(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test getting current user when authenticated."""
    response = await client.get("/auth/me", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "test@example.com"
    assert "id" in data


@pytest.mark.asyncio
async def test_get_me_unauthenticated(client: AsyncClient) -> None:
    """Test getting current user without authentication fails."""
    response = await client.get("/auth/me")
    assert response.status_code == 403  # No Authorization header


@pytest.mark.asyncio
async def test_logout_authenticated(
    client: AsyncClient,
    auth_headers: dict[str, str],
) -> None:
    """Test logout when authenticated."""
    response = await client.post("/auth/logout", headers=auth_headers)
    assert response.status_code == 200
    assert response.json()["message"] == "Successfully logged out"
