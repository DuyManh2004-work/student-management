"use client";

import { useEffect, useState } from "react";

import { StudentForm } from "@/components/students/StudentForm";
import type { StudentFormValues } from "@/schemas/student.schema";
import { SupabaseStudentRepository } from "@/services/repositories/supabase.student.repository";
import { StudentService } from "@/services/student.service";
import type { CreateStudentInput, Student } from "@/types/student";

const studentService = new StudentService(
  new SupabaseStudentRepository(),
);

export default function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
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

  const handleSubmit = async (
    input: CreateStudentInput,
    avatarFile: File | null,
  ) => {
    if (!student) return;

    setSubmitting(true);
    setMessage("");
    setError("");

    try {
      const formData = new FormData();
      formData.set("studentCode", input.studentCode);
      formData.set("fullName", input.fullName);
      formData.set("email", input.email);
      formData.set("phone", input.phone);
      formData.set("dateOfBirth", input.dateOfBirth);
      formData.set("gender", input.gender);
      formData.set("address", input.address);

      if (avatarFile) {
        formData.set("avatar", avatarFile);
      }

      const response = await fetch(`/api/students/${student.id}`, {
        method: "PUT",
        body: formData,
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok && response.status !== 207) {
        throw new Error(result.message ?? "Không thể cập nhật sinh viên");
      }

      setMessage(
        result.message ?? "Cập nhật sinh viên thành công",
      );
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Không thể cập nhật sinh viên",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Đang tải thông tin sinh viên...</p>;
  if (!student) return <p>Không tìm thấy sinh viên.</p>;

  const initialValues: StudentFormValues = {
    studentCode: student.studentCode,
    fullName: student.fullName,
    email: student.email,
    phone: student.phone,
    dateOfBirth: student.dateOfBirth,
    gender: student.gender,
    address: student.address,
    avatarUrl: student.avatarUrl,
    avatarPublicId: student.avatarPublicId,
  };

  return (
    <main>
      <h1>Cập nhật sinh viên</h1>
      {error && <p role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}
      <StudentForm
        initialValues={initialValues}
        submitLabel="Cập nhật sinh viên"
        submitting={submitting}
        onSubmit={handleSubmit}
      />
    </main>
  );
}
