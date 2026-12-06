import { useEffect, useRef } from 'react';

function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = 'Delete',
  isProcessing = false,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleCancel(e) {
    e.preventDefault();
    if (!isProcessing) {
      onCancel();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog confirm-dialog"
      aria-labelledby="confirm-dialog-title"
      onCancel={handleCancel}
    >
      <div className="modal-header">
        <h2 id="confirm-dialog-title">{title}</h2>
      </div>
      <p className="confirm-message">{message}</p>
      <div className="modal-actions">
        <button
          type="button"
          className="btn btn-secondary"
          autoFocus
          disabled={isProcessing}
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-danger"
          disabled={isProcessing}
          onClick={onConfirm}
        >
          {isProcessing ? 'Deleting...' : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
