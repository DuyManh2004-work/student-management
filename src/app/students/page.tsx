"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { StudentTable } from "@/components/students/StudentTable";
import { StudentSearch } from "@/components/students/StudentSearch";
import { SupabaseStudentRepository } from "@/services/repositories/supabase.student.repository";
import { StudentService } from "@/services/student.service";
import type { Student } from "@/types/student";

import styles from "./students.module.css";

const studentService = new StudentService(new SupabaseStudentRepository());

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;

    const loadSearchResults = async () => {
      setLoading(true);
      setError("");

      try {
        const result = searchQuery
          ? await studentService.search(searchQuery)
          : await studentService.getAll();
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

    void loadSearchResults();
    return () => {
      active = false;
    };
  }, [searchQuery]);

  return (
    <main className={styles.page}>
      <header className={styles.pageHeading}>
        <div>
          <p className={styles.eyebrow}>TỔNG QUAN</p>
          <h1>Quản lý sinh viên</h1>
          <p className={styles.subtitle}>
            Theo dõi và quản lý thông tin sinh viên trong hệ thống.
          </p>
        </div>
        <Link className={styles.primaryAction} href="/students/create">
          <span aria-hidden="true">+</span>
          Thêm sinh viên
        </Link>
      </header>
      <section className={styles.listCard} aria-labelledby="student-list-heading">
        <header className={styles.listHeader}>
          <div>
            <h2 id="student-list-heading">Danh sách sinh viên</h2>
            <p>Thông tin các sinh viên đã được thêm vào hệ thống.</p>
          </div>
          <span className={styles.resultCount}>
            {loading ? "Đang tải" : `${students.length} sinh viên`}
          </span>
        </header>
        <div className={styles.toolbar}>
          <StudentSearch value={searchQuery} onChange={setSearchQuery} />
        </div>
        <StudentTable students={students} loading={loading} error={error} />
      </section>
    </main>
  );
}
