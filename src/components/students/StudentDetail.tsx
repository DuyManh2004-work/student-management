"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { DeleteStudentModal } from "@/components/students/DeleteStudentModal";
import type { Student } from "@/types/student";

import styles from "./StudentDetail.module.css";

interface StudentDetailProps {
  student: Student | null;
  loading?: boolean;
  error?: string;
}

function formatGender(gender: Student["gender"]): string {
  if (gender === "male") return "Nam";
  if (gender === "female") return "Nữ";
  return "Khác";
}

export function StudentDetail({
  student,
  loading = false,
  error,
}: StudentDetailProps) {
  const router = useRouter();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  if (loading) {
    return <p className={styles.state}>Đang tải thông tin sinh viên...</p>;
  }

  if (error) {
    return <p className={styles.errorState} role="alert">{error}</p>;
  }

  if (!student) {
    return <p className={styles.state}>Không tìm thấy sinh viên.</p>;
  }

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError("");

    try {
      const response = await fetch(`/api/students/${student.id}`, {
        method: "DELETE",
      });
      const result = (await response.json()) as { message?: string };

      if (response.status !== 200 && response.status !== 207) {
        throw new Error(result.message ?? "Không thể xóa sinh viên");
      }

      router.push("/students");
    } catch (deleteError) {
      setDeleteError(
        deleteError instanceof Error
          ? deleteError.message
          : "Không thể xóa sinh viên",
      );
      setDeleting(false);
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.avatarSection}>
        {student.avatarUrl ? (
          <Image
            className={styles.avatar}
            src={student.avatarUrl}
            alt={`Avatar của ${student.fullName}`}
            width={160}
            height={160}
            loading="eager"
          />
        ) : (
          <span className={styles.avatarFallback} aria-label="Không có avatar">
            {student.fullName.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <dl className={styles.details}>
        <div><dt>Mã sinh viên</dt><dd>{student.studentCode}</dd></div>
        <div><dt>Họ và tên</dt><dd>{student.fullName}</dd></div>
        <div><dt>Email</dt><dd>{student.email}</dd></div>
        <div><dt>Số điện thoại</dt><dd>{student.phone}</dd></div>
        <div><dt>Ngày sinh</dt><dd>{student.dateOfBirth}</dd></div>
        <div><dt>Giới tính</dt><dd>{formatGender(student.gender)}</dd></div>
        <div className={styles.address}><dt>Địa chỉ</dt><dd>{student.address}</dd></div>
      </dl>

      <div className={styles.actions}>
        <Link className={styles.backLink} href="/students">Quay lại danh sách</Link>
        <Link className={styles.editLink} href={`/students/${student.id}/edit`}>
          Chỉnh sửa hồ sơ
        </Link>
        <button
          className={styles.deleteButton}
          type="button"
          onClick={() => {
            setDeleteError("");
            setDeleteOpen(true);
          }}
        >
          Xóa sinh viên
        </button>
      </div>
      {deleteError && <p className={styles.deleteError} role="alert">{deleteError}</p>}
      <DeleteStudentModal
        open={deleteOpen}
        studentName={student.fullName}
        deleting={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </article>
  );
}
