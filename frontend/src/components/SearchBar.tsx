'use client';

import { useState, useEffect, useCallback } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search tasks...',
}: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);

  // Debounce the search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [localValue, value, onChange]);

  // Sync with external value changes
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleClear = useCallback(() => {
    setLocalValue('');
    onChange('');
  }, [onChange]);

  return (
    <div style={styles.container}>
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        className="input"
        placeholder={placeholder}
        aria-label="Search tasks"
        style={styles.input}
      />
      {localValue && (
        <button
          onClick={handleClear}
          style={styles.clearButton}
          aria-label="Clear search"
        >
          &times;
        </button>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  input: {
    paddingRight: '2.5rem',
  },
  clearButton: {
    position: 'absolute',
    right: '0.5rem',
    background: 'none',
    border: 'none',
    fontSize: '1.25rem',
    color: 'var(--secondary)',
    cursor: 'pointer',
    padding: '0.25rem',
    lineHeight: 1,
  },
};
