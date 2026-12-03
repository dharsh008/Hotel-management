import { AlertTriangle, CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, variant = 'success', onClose }) {
  if (!message) {
    return null;
  }

  const isWarning = variant === 'warning' || variant === 'error';

  return (
    <div
      className={`toast ${isWarning ? 'toast-warning' : 'toast-success'}`}
      role={isWarning ? 'alert' : 'status'}
      aria-live="polite"
    >
      <span className="toast-icon" aria-hidden="true">
        {isWarning ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
      </span>
      <span className="toast-text">{message}</span>
      {onClose && (
        <button
          type="button"
          className="toast-close-btn"
          onClick={onClose}
          aria-label="Dismiss notification"
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
