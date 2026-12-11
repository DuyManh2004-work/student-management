import type { CreateStudentInput, Gender } from "@/types/student";

export type StudentFormValues = Record<keyof CreateStudentInput, string>;
export type StudentFieldErrors = Partial<
  Record<keyof StudentFormValues, string>
>;

export type StudentFormValidationResult =
  | { success: true; input: CreateStudentInput }
  | { success: false; fieldErrors: StudentFieldErrors };

export type StudentFormActionResult =
  | { success: true; warning?: string }
  | {
      success: false;
      fieldErrors: StudentFieldErrors;
      formError?: string;
    };
export type StudentFormAction = (
  formData: FormData,
) => Promise<StudentFormActionResult>;

const genders: readonly Gender[] = ["Male", "Female", "Other"];

export function isGender(value: string): value is Gender {
  return genders.some((gender) => gender === value);
}

export function validateStudentCode(value: string): string | null {
  return value.trim() ? null : "Vui lòng nhập mã sinh viên.";
}

export function validateFullName(value: string): string | null {
  return value.trim() ? null : "Vui lòng nhập họ và tên.";
}

export function validateEmail(value: string): string | null {
  const email = value.trim();

  if (!email) {
    return "Vui lòng nhập email.";
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? null
    : "Vui lòng nhập email hợp lệ.";
}

export function validatePhone(value: string): string | null {
  const phone = value.trim();
  const digitCount = phone.replace(/\D/g, "").length;

  if (!phone) {
    return "Vui lòng nhập số điện thoại.";
  }

  return /^\+?[\d\s().-]+$/.test(phone) &&
    digitCount >= 8 &&
    digitCount <= 15
    ? null
    : "Số điện thoại phải có từ 8 đến 15 chữ số.";
}

export function validateDateOfBirth(value: string): string | null {
  const date = new Date(`${value}T00:00:00.000Z`);
  const isValidDate =
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;

  if (!value || !isValidDate) {
    return "Vui lòng nhập ngày sinh hợp lệ.";
  }

  return value <= new Date().toISOString().slice(0, 10)
    ? null
    : "Ngày sinh không thể ở trong tương lai.";
}

export function validateGender(value: string): string | null {
  return isGender(value) ? null : "Vui lòng chọn giới tính.";
}

export function validateAddress(value: string): string | null {
  return value.trim() ? null : "Vui lòng nhập địa chỉ.";
}

export function validateStudentForm(
  values: StudentFormValues,
): StudentFormValidationResult {
  const fieldErrors: StudentFieldErrors = {};
  const validationErrors = {
    studentCode: validateStudentCode(values.studentCode),
    fullName: validateFullName(values.fullName),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    dateOfBirth: validateDateOfBirth(values.dateOfBirth),
    gender: validateGender(values.gender),
    address: validateAddress(values.address),
  } satisfies Record<keyof StudentFormValues, string | null>;

  if (validationErrors.studentCode) {
    fieldErrors.studentCode = validationErrors.studentCode;
  }
  if (validationErrors.fullName) {
    fieldErrors.fullName = validationErrors.fullName;
  }
  if (validationErrors.email) {
    fieldErrors.email = validationErrors.email;
  }
  if (validationErrors.phone) {
    fieldErrors.phone = validationErrors.phone;
  }
  if (validationErrors.dateOfBirth) {
    fieldErrors.dateOfBirth = validationErrors.dateOfBirth;
  }
  if (validationErrors.gender) {
    fieldErrors.gender = validationErrors.gender;
  }
  if (validationErrors.address) {
    fieldErrors.address = validationErrors.address;
  }

  if (Object.keys(fieldErrors).length > 0 || !isGender(values.gender)) {
    return { success: false, fieldErrors };
  }

  return {
    success: true,
    input: {
      studentCode: values.studentCode.trim().toLocaleUpperCase("en-US"),
      fullName: values.fullName.trim(),
      email: values.email.trim().toLocaleLowerCase("en-US"),
      phone: values.phone.trim(),
      dateOfBirth: values.dateOfBirth,
      gender: values.gender,
      address: values.address.trim(),
    },
  };
}
