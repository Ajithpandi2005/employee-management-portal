import { CheckCircle2, AlertCircle, X } from 'lucide-react';

function Notification({ notification, onClose }) {
  if (!notification) return null;

  const isError = notification.type === 'error';

  return (
    <div
      className={`toast-banner ${isError ? 'toast-error' : 'toast-success'}`}
      role="status"
      aria-live="polite"
    >
      <div className="toast-content">
        {isError ? (
          <AlertCircle size={18} aria-hidden="true" />
        ) : (
          <CheckCircle2 size={18} aria-hidden="true" />
        )}
        <span>{notification.message}</span>
      </div>
      <button
        type="button"
        className="toast-close-btn"
        onClick={onClose}
        aria-label="Dismiss notification"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

export default Notification;
