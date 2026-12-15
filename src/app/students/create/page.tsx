"use client";

import Link from "next/link";
import { useState } from "react";

import { StudentForm } from "@/components/students/StudentForm";
import type { CreateStudentInput } from "@/types/student";

import styles from "../students.module.css";

export default function CreateStudentPage() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (
    input: CreateStudentInput,
    avatarFile: File | null,
  ) => {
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

      const response = await fetch("/api/students/create", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Không thể thêm sinh viên");
      }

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
      <header className={styles.pageHeader}>
        <h1>Thêm sinh viên</h1>
        <Link className={styles.secondaryAction} href="/students">
          Quay lại
        </Link>
      </header>
      <StudentForm submitting={submitting} onSubmit={handleSubmit} />
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </main>
  );
}
