import {
  STUDENT_AVATAR_MAX_SIZE_BYTES,
  STUDENT_AVATAR_MIME_TYPES,
} from "@/types/student-avatar";

export function validateStudentAvatarFile(file: File): string | null {
  if (!STUDENT_AVATAR_MIME_TYPES.some((mimeType) => mimeType === file.type)) {
    return "Ảnh phải có định dạng JPG, JPEG, PNG hoặc WebP.";
  }

  if (file.size > STUDENT_AVATAR_MAX_SIZE_BYTES) {
    return "Dung lượng ảnh không được vượt quá 10 MB.";
  }

  return null;
}
