'use client';

import { useState, FormEvent } from 'react';
import type { CreateTaskRequest } from '@/types';

interface TaskFormProps {
  onSubmit: (data: CreateTaskRequest) => Promise<void>;
  loading?: boolean;
}

export default function TaskForm({ onSubmit, loading = false }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Title is required');
      return;
    }

    if (trimmedTitle.length > 200) {
      setError('Title must be 200 characters or less');
      return;
    }

    const trimmedDescription = description.trim();
    if (trimmedDescription.length > 2000) {
      setError('Description must be 2000 characters or less');
      return;
    }

    try {
      await onSubmit({
        title: trimmedTitle,
        description: trimmedDescription || null,
      });
      setTitle('');
      setDescription('');
    } catch {
      setError('Failed to create task. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.field}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input"
          placeholder="What needs to be done?"
          maxLength={200}
          disabled={loading}
          aria-label="Task title"
        />
      </div>

      <div style={styles.field}>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input"
          placeholder="Add a description (optional)"
          rows={2}
          maxLength={2000}
          disabled={loading}
          style={styles.textarea}
          aria-label="Task description"
        />
      </div>

      {error && <p className="error">{error}</p>}

      <button
        type="submit"
        className="btn btn-primary"
        disabled={loading || !title.trim()}
      >
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}

const styles: Record<string, React.CSSProperties> = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
  },
  textarea: {
    resize: 'vertical',
    minHeight: '60px',
  },
};
