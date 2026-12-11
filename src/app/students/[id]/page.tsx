import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteStudentButton } from "@/components/students/delete-student-button";
import { StudentAvatar } from "@/components/students/student-avatar";
import { studentService } from "@/services/student-service";
import type { Gender } from "@/types/student";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Thông tin sinh viên | Student Management System",
};

const genderLabels: Record<Gender, string> = {
  Male: "Nam",
  Female: "Nữ",
  Other: "Khác",
};

function formatDate(value: Date | string): string {
  const date =
    typeof value === "string" ? new Date(`${value}T00:00:00.000Z`) : value;

  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date);
}

function DetailField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const student = studentService.getStudentById(id);

  if (!student) {
    notFound();
  }

  return (
    <main className={styles.page}>
      <Link className={styles.backLink} href="/students">
        ← Quay lại danh sách
      </Link>

      <article className={styles.card}>
        <header className={styles.studentHeader}>
          <StudentAvatar student={student} size="large" />
          <div>
            <p className={styles.studentCode}>{student.studentCode}</p>
            <h1>{student.fullName}</h1>
          </div>
        </header>

        <dl className={styles.details}>
          <DetailField label="ID hệ thống" value={student.id} />
          <DetailField label="Mã sinh viên" value={student.studentCode} />
          <DetailField label="Họ và tên" value={student.fullName} />
          <DetailField label="Email" value={student.email} />
          <DetailField label="Số điện thoại" value={student.phone} />
          <DetailField
            label="Ngày sinh"
            value={formatDate(student.dateOfBirth)}
          />
          <DetailField label="Giới tính" value={genderLabels[student.gender]} />
          <DetailField label="Địa chỉ" value={student.address} />
          <DetailField
            label="Ngày tạo"
            value={formatDate(student.createdAt)}
          />
          <DetailField
            label="Cập nhật lần cuối"
            value={formatDate(student.updatedAt)}
          />
        </dl>

        <div className={styles.actions}>
          <Link
            className={styles.editLink}
            href={`/students/${encodeURIComponent(student.id)}/edit`}
          >
            Chỉnh sửa thông tin
          </Link>
          <DeleteStudentButton
            studentId={student.id}
            studentName={student.fullName}
          />
        </div>
      </article>
    </main>
  );
}
