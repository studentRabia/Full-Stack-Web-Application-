'use client';

import TaskItem from '@/components/TaskItem';
import type { Task, UpdateTaskRequest } from '@/types';

interface TaskListProps {
  tasks: Task[];
  onToggle: (taskId: string) => Promise<void>;
  onUpdate: (taskId: string, data: UpdateTaskRequest) => Promise<void>;
  onDelete: (taskId: string) => Promise<void>;
  loading?: boolean;
}

export default function TaskList({
  tasks,
  onToggle,
  onUpdate,
  onDelete,
  loading = false,
}: TaskListProps) {
  if (loading) {
    return (
      <div style={styles.loading}>
        <p>Loading tasks...</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div style={styles.empty}>
        <p style={styles.emptyText}>No tasks yet</p>
        <p style={styles.emptyHint}>
          Create your first task using the form above.
        </p>
      </div>
    );
  }

  return (
    <div style={styles.list}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  list: {
    display: 'flex',
    flexDirection: 'column',
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    color: 'var(--secondary)',
  },
  empty: {
    textAlign: 'center',
    padding: '3rem',
    border: '2px dashed var(--border)',
    borderRadius: '0.5rem',
  },
  emptyText: {
    fontSize: '1.25rem',
    fontWeight: '500',
    marginBottom: '0.5rem',
  },
  emptyHint: {
    color: 'var(--secondary)',
  },
};
