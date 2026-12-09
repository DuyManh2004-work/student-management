"use server";

import { revalidatePath } from "next/cache";
import { studentService } from "@/services/student-service";
import type {
  StudentFieldErrors,
  StudentFormActionResult,
} from "@/validators/student-validator";
import { validateStudentForm } from "@/validators/student-validator";
import { readStudentFormValues } from "@/utils/student-form-data";

export async function createStudentAction(
  formData: FormData,
): Promise<StudentFormActionResult> {
  const values = readStudentFormValues(formData);
  const validation = validateStudentForm(values);

  if (!validation.success) {
    return { success: false, fieldErrors: validation.fieldErrors };
  }

  const fieldErrors: StudentFieldErrors = {};

  if (studentService.isStudentCodeTaken(validation.input.studentCode)) {
    fieldErrors.studentCode = "Mã sinh viên này đã được sử dụng.";
  }

  if (studentService.isEmailTaken(validation.input.email)) {
    fieldErrors.email = "Email này đã được sử dụng.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors };
  }

  studentService.createStudent(validation.input);
  revalidatePath("/students");

  return { success: true };
}
