'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import SearchBar from '@/components/SearchBar';
import SortControls from '@/components/SortControls';
import FilterControls from '@/components/FilterControls';
import {
  getTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
} from '@/lib/api';
import type {
  Task,
  CreateTaskRequest,
  UpdateTaskRequest,
  SortBy,
  SortOrder,
} from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get initial filter state from URL
  const [sortBy, setSortBy] = useState<SortBy>(
    (searchParams.get('sort_by') as SortBy) || 'created_at'
  );
  const [sortOrder, setSortOrder] = useState<SortOrder>(
    (searchParams.get('sort_order') as SortOrder) || 'desc'
  );
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [filterCompleted, setFilterCompleted] = useState<boolean | undefined>(
    searchParams.get('filter_completed') === 'true'
      ? true
      : searchParams.get('filter_completed') === 'false'
      ? false
      : undefined
  );

  // Update URL when filters change
  const updateUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (sortBy !== 'created_at') params.set('sort_by', sortBy);
    if (sortOrder !== 'desc') params.set('sort_order', sortOrder);
    if (search) params.set('search', search);
    if (filterCompleted !== undefined)
      params.set('filter_completed', String(filterCompleted));

    const query = params.toString();
    router.replace(`/dashboard${query ? `?${query}` : ''}`, { scroll: false });
  }, [sortBy, sortOrder, search, filterCompleted, router]);

  // Fetch tasks
  const fetchTasks = useCallback(async () => {
    try {
      setError(null);
      const response = await getTasks({
        sort_by: sortBy,
        sort_order: sortOrder,
        search: search || undefined,
        filter_completed: filterCompleted,
      });
      setTasks(response.tasks);
    } catch {
      setError('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [sortBy, sortOrder, search, filterCompleted]);

  // Load tasks on mount and when filters change
  useEffect(() => {
    fetchTasks();
    updateUrl();
  }, [fetchTasks, updateUrl]);

  // Handle task creation
  const handleCreateTask = async (data: CreateTaskRequest) => {
    setCreating(true);
    try {
      await createTask(data);
      await fetchTasks();
    } finally {
      setCreating(false);
    }
  };

  // Handle task toggle
  const handleToggleTask = async (taskId: string) => {
    try {
      const updatedTask = await toggleTask(taskId);
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? updatedTask : task))
      );
    } catch {
      setError('Failed to update task. Please try again.');
    }
  };

  // Handle task update
  const handleUpdateTask = async (
    taskId: string,
    data: UpdateTaskRequest
  ) => {
    try {
      const updatedTask = await updateTask(taskId, data);
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? updatedTask : task))
      );
    } catch {
      setError('Failed to update task. Please try again.');
    }
  };

  // Handle task deletion
  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteTask(taskId);
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
    } catch {
      setError('Failed to delete task. Please try again.');
    }
  };

  // Handle filter reset
  const handleClearFilters = () => {
    setSortBy('created_at');
    setSortOrder('desc');
    setSearch('');
    setFilterCompleted(undefined);
  };

  const hasActiveFilters =
    sortBy !== 'created_at' ||
    sortOrder !== 'desc' ||
    search ||
    filterCompleted !== undefined;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>My Tasks</h2>

      <section style={styles.section}>
        <h3 style={styles.sectionTitle}>Add New Task</h3>
        <TaskForm onSubmit={handleCreateTask} loading={creating} />
      </section>

      <section style={styles.section}>
        <div style={styles.controls}>
          <SearchBar value={search} onChange={setSearch} />
          <SortControls
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSortByChange={setSortBy}
            onSortOrderChange={setSortOrder}
          />
          <FilterControls
            filterCompleted={filterCompleted}
            onFilterChange={setFilterCompleted}
          />
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="btn btn-secondary"
              style={styles.clearButton}
            >
              Clear Filters
            </button>
          )}
        </div>
      </section>

      {error && (
        <div style={styles.error}>
          <p>{error}</p>
          <button onClick={fetchTasks} className="btn btn-primary">
            Retry
          </button>
        </div>
      )}

      <section>
        <div style={styles.listHeader}>
          <h3 style={styles.sectionTitle}>
            Tasks ({tasks.length})
          </h3>
        </div>
        <TaskList
          tasks={tasks}
          onToggle={handleToggleTask}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          loading={loading}
        />
      </section>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
  },
  section: {
    marginBottom: '2rem',
  },
  sectionTitle: {
    fontSize: '1rem',
    fontWeight: '500',
    marginBottom: '1rem',
    color: 'var(--secondary)',
  },
  controls: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  listHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clearButton: {
    alignSelf: 'flex-start',
  },
  error: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid var(--danger)',
    borderRadius: '0.5rem',
    padding: '1rem',
    marginBottom: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
};
