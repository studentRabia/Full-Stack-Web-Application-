'use client';

import type { SortBy, SortOrder } from '@/types';

interface SortControlsProps {
  sortBy: SortBy;
  sortOrder: SortOrder;
  onSortByChange: (sortBy: SortBy) => void;
  onSortOrderChange: (sortOrder: SortOrder) => void;
}

export default function SortControls({
  sortBy,
  sortOrder,
  onSortByChange,
  onSortOrderChange,
}: SortControlsProps) {
  return (
    <div style={styles.container}>
      <label style={styles.label}>
        Sort by:
        <select
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value as SortBy)}
          className="input"
          style={styles.select}
        >
          <option value="created_at">Date Created</option>
          <option value="title">Title</option>
          <option value="completed">Status</option>
        </select>
      </label>

      <label style={styles.label}>
        Order:
        <select
          value={sortOrder}
          onChange={(e) => onSortOrderChange(e.target.value as SortOrder)}
          className="input"
          style={styles.select}
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </label>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.875rem',
    color: 'var(--secondary)',
  },
  select: {
    width: 'auto',
    padding: '0.375rem 0.5rem',
    fontSize: '0.875rem',
  },
};
