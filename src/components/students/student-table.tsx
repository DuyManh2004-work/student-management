import Link from "next/link";
import type { Student } from "@/types/student";
import { StudentAvatar } from "@/components/students/student-avatar";
import styles from "./student-table.module.css";

interface StudentTableProps {
  students: readonly Student[];
}

export function StudentTable({ students }: StudentTableProps) {
  if (students.length === 0) {
    return (
      <p className={styles.emptyState}>
        Chưa có sinh viên nào trong danh sách.
      </p>
    );
  }

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <caption className={styles.visuallyHidden}>
          Danh sách sinh viên
        </caption>
        <thead>
          <tr>
            <th scope="col">Ảnh</th>
            <th scope="col">Mã sinh viên</th>
            <th scope="col">Họ và tên</th>
            <th scope="col">Email</th>
            <th scope="col">Số điện thoại</th>
            <th scope="col">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <StudentAvatar student={student} size="small" />
              </td>
              <td>{student.studentCode}</td>
              <td className={styles.name}>{student.fullName}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>
                <Link
                  className={styles.detailsLink}
                  href={`/students/${encodeURIComponent(student.id)}`}
                >
                  Xem chi tiết
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
