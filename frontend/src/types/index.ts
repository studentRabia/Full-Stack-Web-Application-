/**
 * TypeScript type definitions for the Todo application.
 */

/** User entity */
export interface User {
  id: string;
  email: string;
  created_at: string;
}

/** Task entity */
export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

/** Authentication response */
export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

/** Signup request */
export interface SignupRequest {
  email: string;
  password: string;
}

/** Login request */
export interface LoginRequest {
  email: string;
  password: string;
}

/** Create task request */
export interface CreateTaskRequest {
  title: string;
  description?: string | null;
}

/** Update task request */
export interface UpdateTaskRequest {
  title?: string;
  description?: string | null;
  completed?: boolean;
}

/** Task list response */
export interface TaskListResponse {
  tasks: Task[];
  total: number;
}

/** API error response */
export interface ApiError {
  detail: string;
}

/** Sort options for tasks */
export type SortBy = 'created_at' | 'title' | 'completed';
export type SortOrder = 'asc' | 'desc';

/** Task filter options */
export interface TaskFilters {
  sort_by?: SortBy;
  sort_order?: SortOrder;
  search?: string;
  filter_completed?: boolean;
}
