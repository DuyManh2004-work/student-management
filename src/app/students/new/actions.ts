"use server";

import { revalidatePath } from "next/cache";
import {
  CloudinaryAvatarValidationError,
  cloudinaryService,
} from "@/services/cloudinary-service";
import { studentService } from "@/services/student-service";
import { isCloudinaryAvatarPublicId } from "@/utils/cloudinary-avatar";
import type { StudentAvatarAsset } from "@/types/student-avatar";
import type {
  StudentFieldErrors,
  StudentFormActionResult,
} from "@/validators/student-validator";
import { validateStudentForm } from "@/validators/student-validator";
import {
  readStudentAvatarPublicId,
  readStudentFormValues,
} from "@/utils/student-form-data";

export async function createStudentAction(
  formData: FormData,
): Promise<StudentFormActionResult> {
  const values = readStudentFormValues(formData);
  const validation = validateStudentForm(values);
  const avatarPublicId = readStudentAvatarPublicId(formData);

  if (!validation.success) {
    return { success: false, fieldErrors: validation.fieldErrors };
  }

  if (
    avatarPublicId !== null &&
    !isCloudinaryAvatarPublicId(avatarPublicId)
  ) {
    return {
      success: false,
      fieldErrors: {},
      formError: "Ảnh đại diện không hợp lệ. Vui lòng chọn ảnh lại.",
    };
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

  let avatar: StudentAvatarAsset | undefined;

  if (avatarPublicId) {
    try {
      avatar = await cloudinaryService.getAvatar(avatarPublicId);
    } catch (error) {
      console.error(
        "Unable to verify uploaded student avatar.",
        error instanceof Error ? error.message : "Unknown error.",
      );
      return {
        success: false,
        fieldErrors: {},
        formError:
          error instanceof CloudinaryAvatarValidationError
            ? "Ảnh đại diện không hợp lệ hoặc vượt quá 10 MB."
            : "Không thể xác minh ảnh đại diện với Cloudinary.",
      };
    }
  }

  studentService.createStudent(validation.input, avatar);
  revalidatePath("/students");

  return { success: true };
}
