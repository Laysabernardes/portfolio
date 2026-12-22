import React from "react";

const ConfirmModal = ({
    isOpen,
    title,
    message,
    confirmLabel = "Excluir",
    cancelLabel = "Cancelar",
    isLoading = false,
    onConfirm,
    onCancel,
}) => {
    if (!isOpen) return null;

    return (
        <div className="admin-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="confirm-modal-title">
            <div className="admin-modal admin-modal-sm">
                <div className="admin-modal-header">
                    <h2 id="confirm-modal-title">{title}</h2>
                </div>
                <div className="admin-modal-body">
                    <p className="admin-confirm-text">{message}</p>
                </div>
                <div className="admin-modal-footer">
                    <button
                        type="button"
                        className="admin-btn admin-btn-ghost"
                        onClick={onCancel}
                        disabled={isLoading}
                    >
                        {cancelLabel}
                    </button>
                    <button
                        type="button"
                        className="admin-btn admin-btn-danger"
                        onClick={onConfirm}
                        disabled={isLoading}
                    >
                        {isLoading ? "Excluindo..." : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
