import type { Metadata } from "next";
import Link from "next/link";
import { StudentForm } from "@/components/students/student-form";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Thêm sinh viên | Student Management System",
};

export default function NewStudentPage() {
  return (
    <main className={styles.page}>
      <Link className={styles.backLink} href="/students">
        ← Quay lại danh sách
      </Link>

      <section className={styles.card} aria-labelledby="create-student-title">
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Student Management System</p>
          <h1 id="create-student-title">Thêm sinh viên</h1>
          <p className={styles.description}>
            Nhập thông tin bên dưới để thêm sinh viên vào danh sách.
          </p>
        </header>

        <StudentForm />
      </section>
    </main>
  );
}
