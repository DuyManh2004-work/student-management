"use server";

import { revalidatePath } from "next/cache";
import { cloudinaryService } from "@/services/cloudinary-service";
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

  const student = studentService.getStudentById(id);

  if (!student) {
    return {
      success: false,
      message: "Không tìm thấy sinh viên cần xóa.",
    };
  }

  if (student.avatarPublicId) {
    try {
      await cloudinaryService.deleteAvatar(student.avatarPublicId);
    } catch (error) {
      console.error(
        "Unable to delete Cloudinary avatar before deleting student.",
        error instanceof Error ? error.message : "Unknown error.",
      );
      return {
        success: false,
        message:
          "Không thể xóa ảnh đại diện khỏi Cloudinary. Sinh viên chưa bị xóa; vui lòng thử lại.",
      };
    }
  }

  if (!studentService.deleteStudent(id)) {
    return {
      success: false,
      message: "Không tìm thấy sinh viên cần xóa.",
    };
  }

  revalidatePath("/students");
  revalidatePath(`/students/${encodeURIComponent(id)}`);

  return { success: true };
}
