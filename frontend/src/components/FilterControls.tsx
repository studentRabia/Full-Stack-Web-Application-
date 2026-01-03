'use client';

interface FilterControlsProps {
  filterCompleted: boolean | undefined;
  onFilterChange: (value: boolean | undefined) => void;
}

export default function FilterControls({
  filterCompleted,
  onFilterChange,
}: FilterControlsProps) {
  const handleChange = (value: string) => {
    if (value === 'all') {
      onFilterChange(undefined);
    } else if (value === 'completed') {
      onFilterChange(true);
    } else {
      onFilterChange(false);
    }
  };

  const currentValue =
    filterCompleted === undefined
      ? 'all'
      : filterCompleted
      ? 'completed'
      : 'active';

  return (
    <div style={styles.container}>
      <span style={styles.label}>Show:</span>
      <div style={styles.buttons}>
        <button
          onClick={() => handleChange('all')}
          className="btn"
          style={{
            ...styles.button,
            ...(currentValue === 'all' ? styles.active : {}),
          }}
        >
          All
        </button>
        <button
          onClick={() => handleChange('active')}
          className="btn"
          style={{
            ...styles.button,
            ...(currentValue === 'active' ? styles.active : {}),
          }}
        >
          Active
        </button>
        <button
          onClick={() => handleChange('completed')}
          className="btn"
          style={{
            ...styles.button,
            ...(currentValue === 'completed' ? styles.active : {}),
          }}
        >
          Completed
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.875rem',
    color: 'var(--secondary)',
  },
  buttons: {
    display: 'flex',
    gap: '0.25rem',
  },
  button: {
    padding: '0.375rem 0.75rem',
    fontSize: '0.875rem',
    backgroundColor: 'transparent',
    border: '1px solid var(--border)',
    color: 'var(--foreground)',
  },
  active: {
    backgroundColor: 'var(--primary)',
    borderColor: 'var(--primary)',
    color: 'white',
  },
};
