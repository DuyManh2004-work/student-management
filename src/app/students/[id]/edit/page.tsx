import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudentFormPage } from "@/components/students/student-form-page";
import { studentService } from "@/services/student-service";
import { updateStudentAction } from "./actions";

export const metadata: Metadata = {
  title: "Chỉnh sửa sinh viên | Student Management System",
};

export default async function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const student = studentService.getStudentById(id);

  if (!student) {
    notFound();
  }

  return (
    <StudentFormPage
      title="Chỉnh sửa sinh viên"
      description={`Cập nhật thông tin của ${student.fullName}.`}
      backHref={`/students/${encodeURIComponent(id)}`}
      action={updateStudentAction.bind(null, id)}
      successHref={`/students/${encodeURIComponent(id)}`}
      submitLabel="Lưu thay đổi"
      initialValues={{
        studentCode: student.studentCode,
        fullName: student.fullName,
        email: student.email,
        phone: student.phone,
        dateOfBirth: student.dateOfBirth,
        gender: student.gender,
        address: student.address,
      }}
      initialAvatarUrl={student.avatarUrl}
    />
  );
}
