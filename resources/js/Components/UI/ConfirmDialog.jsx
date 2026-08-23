import Modal from './Modal';

export default function ConfirmDialog({
    open,
    onClose,
    onConfirm,
    title = 'Konfirmasi',
    message = 'Apakah Anda yakin?',
    confirmLabel = 'Ya, Lanjutkan',
    cancelLabel = 'Batal',
    variant = 'error',
    loading = false,
}) {
    return (
        <Modal open={open} onClose={onClose} title={title}>
            <p className="mb-6">{message}</p>
            <div className="flex justify-end gap-2">
                <button onClick={onClose} className="btn btn-ghost" disabled={loading}>
                    {cancelLabel}
                </button>
                <button
                    onClick={onConfirm}
                    className={`btn btn-${variant}`}
                    disabled={loading}
                >
                    {loading ? (
                        <><span className="loading loading-spinner loading-xs"></span> Loading...</>
                    ) : confirmLabel}
                </button>
            </div>
        </Modal>
    );
}
