import type { Metadata } from "next";
import { StudentFormPage } from "@/components/students/student-form-page";
import { createStudentAction } from "./actions";

export const metadata: Metadata = {
  title: "Thêm sinh viên | Student Management System",
};

export default function NewStudentPage() {
  return (
    <StudentFormPage
      title="Thêm sinh viên"
      description="Nhập thông tin bên dưới để thêm sinh viên vào danh sách."
      backHref="/students"
      action={createStudentAction}
      successHref="/students"
      submitLabel="Thêm sinh viên"
    />
  );
}
