"use client";

import { useState } from "react";

import { StudentForm } from "@/components/students/StudentForm";
import { SupabaseStudentRepository } from "@/services/repositories/supabase.student.repository";
import { StudentService } from "@/services/student.service";
import type { CreateStudentInput } from "@/types/student";

const studentService = new StudentService(
  new SupabaseStudentRepository(),
);

export default function CreateStudentPage() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (input: CreateStudentInput) => {
    setSubmitting(true);
    setMessage("");
    setError("");

    try {
      await studentService.create(input);
      setMessage("Thêm sinh viên thành công");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Không thể thêm sinh viên",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <h1>Thêm sinh viên</h1>
      <StudentForm submitting={submitting} onSubmit={handleSubmit} />
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </main>
  );
}
