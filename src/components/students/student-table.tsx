import Image from "next/image";
import Link from "next/link";
import type { Student } from "@/types/student";
import styles from "./student-table.module.css";

interface StudentTableProps {
  students: readonly Student[];
}

function getInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((word) => word.charAt(0))
    .join("")
    .toLocaleUpperCase("vi");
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
                <div
                  className={styles.avatar}
                  role="img"
                  aria-label={`Ảnh đại diện của ${student.fullName}`}
                >
                  {student.avatarUrl ? (
                    <Image
                      src={student.avatarUrl}
                      alt=""
                      width={44}
                      height={44}
                      unoptimized
                    />
                  ) : (
                    <span aria-hidden="true">
                      {getInitials(student.fullName)}
                    </span>
                  )}
                </div>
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
