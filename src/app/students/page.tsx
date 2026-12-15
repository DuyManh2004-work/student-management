"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { StudentTable } from "@/components/students/StudentTable";
import { DeleteStudentModal } from "@/components/students/DeleteStudentModal";
import { StudentSearch } from "@/components/students/StudentSearch";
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
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteMessage, setDeleteMessage] = useState("");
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

  const handleDelete = async () => {
    if (!selectedStudent) return;

    setDeleting(true);
    setDeleteMessage("");

    try {
      const response = await fetch(`/api/students/${selectedStudent.id}`, {
        method: "DELETE",
      });
      const result = (await response.json()) as { message?: string };

      if (response.status !== 200 && response.status !== 207) {
        throw new Error(result.message ?? "Không thể xóa sinh viên");
      }

      if (response.status === 207) {
        setDeleteMessage(result.message ?? "Đã xóa dữ liệu sinh viên");
      } else {
        setDeleteMessage("Xóa sinh viên thành công");
      }

      setStudents((current) =>
        current.filter((student) => student.id !== selectedStudent.id),
      );
      setSelectedStudent(null);
    } catch (deleteError) {
      setDeleteMessage(
        deleteError instanceof Error
          ? deleteError.message
          : "Không thể xóa sinh viên",
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main>
      <h1>Danh sách sinh viên</h1>
      <Link href="/students/create">Thêm sinh viên</Link>
      {deleteMessage && <p role="status">{deleteMessage}</p>}
      <StudentSearch value={searchQuery} onChange={setSearchQuery} />
      <StudentTable
        students={students}
        loading={loading}
        error={error}
        onDelete={setSelectedStudent}
      />
      <DeleteStudentModal
        open={selectedStudent !== null}
        studentName={selectedStudent?.fullName ?? ""}
        deleting={deleting}
        onConfirm={handleDelete}
        onCancel={() => setSelectedStudent(null)}
      />
    </main>
  );
}
