import * as yup from "yup";

import type { StudentGender } from "@/types/student";

export interface StudentFormValues {
  studentCode: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: StudentGender;
  address: string;
  avatarUrl: string | null;
  avatarPublicId: string | null;
}

export const studentSchema = yup.object({
  studentCode: yup
    .string()
    .trim()
    .required("Mã sinh viên là bắt buộc")
    .max(20, "Mã sinh viên tối đa 20 ký tự"),
  fullName: yup
    .string()
    .trim()
    .required("Họ tên là bắt buộc")
    .max(100, "Họ tên tối đa 100 ký tự"),
  email: yup
    .string()
    .trim()
    .required("Email là bắt buộc")
    .email("Email không đúng định dạng")
    .max(255, "Email tối đa 255 ký tự"),
  phone: yup
    .string()
    .trim()
    .required("Số điện thoại là bắt buộc")
    .matches(
      /^[0-9+\-\s()]{8,20}$/,
      "Số điện thoại không đúng định dạng",
    ),
  dateOfBirth: yup
    .string()
    .required("Ngày sinh là bắt buộc")
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Ngày sinh không đúng định dạng"),
  gender: yup
    .mixed<StudentGender>()
    .oneOf(["male", "female", "other"], "Giới tính không hợp lệ")
    .required("Giới tính là bắt buộc"),
  address: yup
    .string()
    .trim()
    .required("Địa chỉ là bắt buộc")
    .max(255, "Địa chỉ tối đa 255 ký tự"),
  avatarUrl: yup.string().trim().nullable().defined(),
  avatarPublicId: yup.string().trim().nullable().defined(),
});
