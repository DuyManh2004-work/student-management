"use client";

import styles from "./DeleteStudentModal.module.css";

interface DeleteStudentModalProps {
  open: boolean;
  studentName: string;
  deleting?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteStudentModal({
  open,
  studentName,
  deleting = false,
  onConfirm,
  onCancel,
}: DeleteStudentModalProps) {
  if (!open) return null;

  return (
    <div className={styles.backdrop} role="presentation">
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-student-title"
      >
        <h2 id="delete-student-title">Xóa sinh viên?</h2>
        <p>
          Bạn có chắc muốn xóa <strong>{studentName}</strong>? Hành động này
          không thể hoàn tác.
        </p>
        <div className={styles.actions}>
          <button
            className={styles.cancelButton}
            type="button"
            onClick={onCancel}
            disabled={deleting}
          >
            Hủy
          </button>
          <button
            className={styles.deleteButton}
            type="button"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? "Đang xóa..." : "Xóa"}
          </button>
        </div>
      </section>
    </div>
  );
}
