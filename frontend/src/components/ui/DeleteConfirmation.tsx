'use client';

interface DeleteConfirmationProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function DeleteConfirmation({
  message,
  onConfirm,
  onCancel,
  loading = false,
}: DeleteConfirmationProps) {
  return (
    <div style={styles.overlay}>
      <div style={styles.modal} className="card">
        <p style={styles.message}>{message}</p>
        <div style={styles.actions}>
          <button
            onClick={onConfirm}
            className="btn btn-danger"
            disabled={loading}
          >
            {loading ? 'Deleting...' : 'Delete'}
          </button>
          <button
            onClick={onCancel}
            className="btn btn-secondary"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  modal: {
    maxWidth: '400px',
    width: '90%',
    textAlign: 'center',
  },
  message: {
    marginBottom: '1.5rem',
    fontSize: '1rem',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
    justifyContent: 'center',
  },
};
