"use client";

import { useState } from "react";

import { StudentForm } from "@/components/students/StudentForm";
export default function CreateStudentPage() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);

    try {
      await Promise.resolve();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <h1>Thêm sinh viên</h1>
      <StudentForm submitting={submitting} onSubmit={handleSubmit} />
    </main>
  );
}
