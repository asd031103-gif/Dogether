import styles from "./Modal.module.css";

function Modal({
    isOpen,
    onClose,
    title,
    children
}) {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={title}
            >
                <div className={styles.header}>
                    <h2>{title}</h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className={styles.closeButton}
                    >
                        X
                    </button>
                </div>

                <div className={styles.content}>
                    {children}
                </div>
            </div>
        </div>
    );
}


export default Modal;