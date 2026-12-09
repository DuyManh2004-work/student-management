"use server";

import { revalidatePath } from "next/cache";
import { studentService } from "@/services/student-service";
import type {
  StudentFieldErrors,
  StudentFormValues,
} from "@/validators/student-validator";
import { validateStudentForm } from "@/validators/student-validator";

export type CreateStudentActionResult =
  | { success: true }
  | { success: false; fieldErrors: StudentFieldErrors };

function getStringField(formData: FormData, name: keyof StudentFormValues) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function createStudentAction(
  formData: FormData,
): Promise<CreateStudentActionResult> {
  const values: StudentFormValues = {
    studentCode: getStringField(formData, "studentCode"),
    fullName: getStringField(formData, "fullName"),
    email: getStringField(formData, "email"),
    phone: getStringField(formData, "phone"),
    dateOfBirth: getStringField(formData, "dateOfBirth"),
    gender: getStringField(formData, "gender"),
    address: getStringField(formData, "address"),
  };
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
