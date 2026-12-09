import type { Metadata } from "next";
import { connection } from "next/server";
import { StudentTable } from "@/components/students/student-table";
import { studentService } from "@/services/student-service";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Danh sách sinh viên | Student Management System",
};

export default async function StudentsPage() {
  await connection();
  const students = studentService.getAllStudents();

  return (
    <main className={styles.page} aria-labelledby="students-title">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>Student Management System</p>
        <h1 id="students-title">Danh sách sinh viên</h1>
        <p className={styles.description}>
          Thông tin cơ bản của các sinh viên trong hệ thống.
        </p>
      </header>

      <StudentTable students={students} />
      <p className={styles.count}>Tổng số: {students.length} sinh viên</p>
    </main>
  );
}
