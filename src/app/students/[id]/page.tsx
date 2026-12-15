"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { StudentDetail } from "@/components/students/StudentDetail";
import { SupabaseStudentRepository } from "@/services/repositories/supabase.student.repository";
import { StudentService } from "@/services/student.service";
import type { Student } from "@/types/student";

import styles from "../students.module.css";

const studentService = new StudentService(
  new SupabaseStudentRepository(),
);

export default function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadStudent = async () => {
      try {
        const { id } = await params;
        const result = await studentService.getById(id);
        if (active) setStudent(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Không thể tải thông tin sinh viên",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadStudent();
    return () => {
      active = false;
    };
  }, [params]);

  return (
    <main className={styles.page}>
      <header className={styles.pageHeading}>
        <div>
          <p className={styles.eyebrow}>HỒ SƠ SINH VIÊN</p>
          <h1>Thông tin chi tiết</h1>
          <p className={styles.subtitle}>
            Xem thông tin hồ sơ sinh viên trong hệ thống.
          </p>
        </div>
        <Link className={styles.secondaryAction} href="/students">
          Quay lại danh sách
        </Link>
      </header>
      <StudentDetail student={student} loading={loading} error={error} />
    </main>
  );
}
