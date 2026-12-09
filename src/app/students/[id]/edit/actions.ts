"use server";

import { revalidatePath } from "next/cache";
import { studentService } from "@/services/student-service";
import type { StudentFieldErrors, StudentFormActionResult } from "@/validators/student-validator";
import { validateStudentForm } from "@/validators/student-validator";
import { readStudentFormValues } from "@/utils/student-form-data";

export async function updateStudentAction(
  id: string,
  formData: FormData,
): Promise<StudentFormActionResult> {
  if (!studentService.getStudentById(id)) {
    return {
      success: false,
      fieldErrors: {},
      formError: "Không tìm thấy sinh viên cần cập nhật.",
    };
  }

  const validation = validateStudentForm(readStudentFormValues(formData));

  if (!validation.success) {
    return { success: false, fieldErrors: validation.fieldErrors };
  }

  const fieldErrors: StudentFieldErrors = {};

  if (studentService.isStudentCodeTaken(validation.input.studentCode, id)) {
    fieldErrors.studentCode = "Mã sinh viên này đã được sử dụng.";
  }

  if (studentService.isEmailTaken(validation.input.email, id)) {
    fieldErrors.email = "Email này đã được sử dụng.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors };
  }

  if (!studentService.updateStudent(id, validation.input)) {
    return {
      success: false,
      fieldErrors: {},
      formError: "Không tìm thấy sinh viên cần cập nhật.",
    };
  }

  revalidatePath("/students");
  revalidatePath(`/students/${encodeURIComponent(id)}`);

  return { success: true };
}
