import type { StudentFormValues } from "@/validators/student-validator";

function getStringField(formData: FormData, name: keyof StudentFormValues) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export function readStudentFormValues(formData: FormData): StudentFormValues {
  return {
    studentCode: getStringField(formData, "studentCode"),
    fullName: getStringField(formData, "fullName"),
    email: getStringField(formData, "email"),
    phone: getStringField(formData, "phone"),
    dateOfBirth: getStringField(formData, "dateOfBirth"),
    gender: getStringField(formData, "gender"),
    address: getStringField(formData, "address"),
  };
}

export function readStudentAvatarPublicId(formData: FormData): string | null {
  const value = formData.get("avatarPublicId");

  if (value === null) {
    return null;
  }

  return typeof value === "string" ? value.trim() : "";
}
