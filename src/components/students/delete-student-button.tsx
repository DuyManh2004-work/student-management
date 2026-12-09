"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { deleteStudentAction } from "@/app/students/[id]/actions";
import styles from "./delete-student-button.module.css";

interface DeleteStudentButtonProps {
  studentId: string;
  studentName: string;
}

export function DeleteStudentButton({
  studentId,
  studentName,
}: DeleteStudentButtonProps) {
  const router = useRouter();
  const isDeletingRef = useRef(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleDelete() {
    if (isDeletingRef.current) {
      return;
    }

    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn xóa sinh viên "${studentName}" không?`,
    );

    if (!confirmed) {
      return;
    }

    isDeletingRef.current = true;
    setIsDeleting(true);
    setErrorMessage(null);

    try {
      const result = await deleteStudentAction(studentId);

      if (!result.success) {
        setErrorMessage(result.message);
        return;
      }

      router.push("/students");
    } catch (error) {
      console.error("Unable to delete student.", error);
      setErrorMessage("Không thể xóa sinh viên lúc này. Vui lòng thử lại.");
    } finally {
      isDeletingRef.current = false;
      setIsDeleting(false);
    }
  }

  return (
    <div className={styles.container}>
      <button
        className={styles.button}
        type="button"
        disabled={isDeleting}
        onClick={handleDelete}
      >
        {isDeleting ? "Đang xóa..." : "Xóa sinh viên"}
      </button>
      {errorMessage ? (
        <p className={styles.error} role="alert">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
