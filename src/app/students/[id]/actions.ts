"use server";

import { revalidatePath } from "next/cache";
import { studentService } from "@/services/student-service";

export type DeleteStudentActionResult =
  | { success: true }
  | { success: false; message: string };

export async function deleteStudentAction(
  id: string,
): Promise<DeleteStudentActionResult> {
  if (typeof id !== "string" || !id.trim()) {
    return {
      success: false,
      message: "Không tìm thấy sinh viên cần xóa.",
    };
  }

  const deletedStudent = studentService.deleteStudent(id);

  if (!deletedStudent) {
    return {
      success: false,
      message: "Không tìm thấy sinh viên cần xóa.",
    };
  }

  revalidatePath("/students");
  revalidatePath(`/students/${encodeURIComponent(id)}`);

  return { success: true };
}
