import Link from "next/link";
import Image from "next/image";

import type { Student } from "@/types/student";

import styles from "./StudentTable.module.css";

interface StudentTableProps {
  students: Student[];
  loading?: boolean;
  error?: string;
  onDelete?: (student: Student) => void;
}

export function StudentTable({
  students,
  loading = false,
  error,
  onDelete,
}: StudentTableProps) {
  if (loading) {
    return <p className={styles.state}>Đang tải danh sách sinh viên...</p>;
  }

  if (error) {
    return (
      <p className={styles.errorState} role="alert">
        {error}
      </p>
    );
  }

  if (students.length === 0) {
    return <p className={styles.state}>Chưa có sinh viên nào.</p>;
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Avatar</th>
            <th>Mã sinh viên</th>
            <th>Họ và tên</th>
            <th>Email</th>
            <th>Giới tính</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                {student.avatarUrl ? (
                  <Image
                    className={styles.avatar}
                    src={student.avatarUrl}
                    alt={`Avatar của ${student.fullName}`}
                    width={44}
                    height={44}
                  />
                ) : (
                  <span className={styles.avatarFallback} aria-label="Không có avatar">
                    {student.fullName.charAt(0).toUpperCase()}
                  </span>
                )}
              </td>
              <td>{student.studentCode}</td>
              <td>{student.fullName}</td>
              <td>{student.email}</td>
              <td>
                {student.gender === "male"
                  ? "Nam"
                  : student.gender === "female"
                    ? "Nữ"
                    : "Khác"}
              </td>
              <td>
                <Link
                  className={styles.detailLink}
                  href={`/students/${student.id}`}
                >
                  Xem chi tiết
                </Link>
                {onDelete && (
                  <button
                    className={styles.deleteButton}
                    type="button"
                    onClick={() => onDelete(student)}
                  >
                    Xóa
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
