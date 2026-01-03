'use client';

import { useState, FormEvent } from 'react';
import type { Task, UpdateTaskRequest } from '@/types';

interface TaskItemProps {
  task: Task;
  onToggle: (taskId: string) => Promise<void>;
  onUpdate: (taskId: string, data: UpdateTaskRequest) => Promise<void>;
  onDelete: (taskId: string) => Promise<void>;
}

export default function TaskItem({
  task,
  onToggle,
  onUpdate,
  onDelete,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      await onToggle(task.id);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedTitle = editTitle.trim();
    if (!trimmedTitle) return;

    setLoading(true);
    try {
      await onUpdate(task.id, {
        title: trimmedTitle,
        description: editDescription.trim() || null,
      });
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await onDelete(task.id);
    } finally {
      setLoading(false);
      setShowDeleteConfirm(false);
    }
  };

  if (isEditing) {
    return (
      <div style={styles.item} className="card">
        <form onSubmit={handleSave} style={styles.editForm}>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="input"
            maxLength={200}
            disabled={loading}
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="input"
            rows={2}
            maxLength={2000}
            disabled={loading}
            placeholder="Description (optional)"
            style={styles.textarea}
          />
          <div style={styles.editActions}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !editTitle.trim()}
            >
              Save
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancelEdit}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div style={styles.item} className="card">
      <div style={styles.content}>
        <div style={styles.checkbox}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggle}
            disabled={loading}
            aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
          />
        </div>
        <div style={styles.details}>
          <h3
            style={{
              ...styles.title,
              textDecoration: task.completed ? 'line-through' : 'none',
              opacity: task.completed ? 0.6 : 1,
            }}
          >
            {task.title}
          </h3>
          {task.description && (
            <p style={styles.description}>{task.description}</p>
          )}
          <p style={styles.meta}>
            Created: {new Date(task.created_at).toLocaleDateString()}
          </p>
        </div>
        <div style={styles.actions}>
          <button
            onClick={handleEdit}
            className="btn btn-secondary"
            disabled={loading}
            style={styles.actionButton}
          >
            Edit
          </button>
          {showDeleteConfirm ? (
            <div style={styles.confirmDelete}>
              <button
                onClick={handleDelete}
                className="btn btn-danger"
                disabled={loading}
                style={styles.actionButton}
              >
                Confirm
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn btn-secondary"
                disabled={loading}
                style={styles.actionButton}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="btn btn-danger"
              disabled={loading}
              style={styles.actionButton}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  item: {
    marginBottom: '1rem',
  },
  content: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start',
  },
  checkbox: {
    paddingTop: '0.25rem',
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: '1rem',
    fontWeight: '500',
    marginBottom: '0.25rem',
  },
  description: {
    color: 'var(--secondary)',
    fontSize: '0.875rem',
    marginBottom: '0.25rem',
  },
  meta: {
    fontSize: '0.75rem',
    color: 'var(--secondary)',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  actionButton: {
    padding: '0.25rem 0.5rem',
    fontSize: '0.75rem',
  },
  confirmDelete: {
    display: 'flex',
    gap: '0.25rem',
  },
  editForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  editActions: {
    display: 'flex',
    gap: '0.5rem',
  },
  textarea: {
    resize: 'vertical',
    minHeight: '60px',
  },
};
