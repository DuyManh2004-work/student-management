"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { StudentTable } from "@/components/students/StudentTable";
import { SupabaseStudentRepository } from "@/services/repositories/supabase.student.repository";
import { StudentService } from "@/services/student.service";
import type { Student } from "@/types/student";

const studentService = new StudentService(
  new SupabaseStudentRepository(),
);

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadStudents = async () => {
      try {
        const result = await studentService.getAll();
        if (active) setStudents(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Không thể tải danh sách sinh viên",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadStudents();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h1>Danh sách sinh viên</h1>
      <Link href="/students/create">Thêm sinh viên</Link>
      <StudentTable students={students} loading={loading} error={error} />
    </main>
  );
}
