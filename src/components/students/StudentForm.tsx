"use client";

import { ChangeEvent, FormEvent, useState } from "react";

import { studentSchema, type StudentFormValues } from "@/schemas/student.schema";
import type { CreateStudentInput } from "@/types/student";

import styles from "./StudentForm.module.css";

interface StudentFormProps {
  submitting?: boolean;
  initialValues?: StudentFormValues;
  submitLabel?: string;
  onSubmit: (
    input: CreateStudentInput,
    avatarFile: File | null,
  ) => Promise<void> | void;
}

type StudentFormErrors = Partial<Record<keyof StudentFormValues, string>>;

const initialValues: StudentFormValues = {
  studentCode: "",
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "male",
  address: "",
  avatarUrl: null,
  avatarPublicId: null,
};

export function StudentForm({
  submitting = false,
  initialValues: providedInitialValues,
  submitLabel = "Thêm sinh viên",
  onSubmit,
}: StudentFormProps) {
  const [values, setValues] = useState<StudentFormValues>(
    providedInitialValues ?? initialValues,
  );
  const [errors, setErrors] = useState<StudentFormErrors>({});
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  const handleChange =
    (field: keyof StudentFormValues) =>
    (
      event: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setValues((current) => ({
        ...current,
        [field]: event.target.value,
      }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setAvatarFile(file);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    try {
      const validated = await studentSchema.validate(values, {
        abortEarly: false,
        stripUnknown: true,
      });

      setErrors({});
      await onSubmit(validated as CreateStudentInput, avatarFile);
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "inner" in error &&
        Array.isArray(error.inner)
      ) {
        const nextErrors: StudentFormErrors = {};

        for (const issue of error.inner) {
          if (issue.path && !nextErrors[issue.path as keyof StudentFormValues]) {
            nextErrors[issue.path as keyof StudentFormValues] = issue.message;
          }
        }

        setErrors(nextErrors);
      }
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.fieldGrid}>
        <div className={styles.field}>
          <label htmlFor="studentCode">Mã sinh viên</label>
          <input
            id="studentCode"
            name="studentCode"
            value={values.studentCode}
            onChange={handleChange("studentCode")}
            disabled={submitting}
          />
          {errors.studentCode && (
            <span className={styles.error}>{errors.studentCode}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="fullName">Họ và tên</label>
          <input
            id="fullName"
            name="fullName"
            value={values.fullName}
            onChange={handleChange("fullName")}
            disabled={submitting}
          />
          {errors.fullName && (
            <span className={styles.error}>{errors.fullName}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange("email")}
            disabled={submitting}
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="phone">Số điện thoại</label>
          <input
            id="phone"
            name="phone"
            value={values.phone}
            onChange={handleChange("phone")}
            disabled={submitting}
          />
          {errors.phone && <span className={styles.error}>{errors.phone}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="dateOfBirth">Ngày sinh</label>
          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            value={values.dateOfBirth}
            onChange={handleChange("dateOfBirth")}
            disabled={submitting}
          />
          {errors.dateOfBirth && (
            <span className={styles.error}>{errors.dateOfBirth}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="gender">Giới tính</label>
          <select
            id="gender"
            name="gender"
            value={values.gender}
            onChange={handleChange("gender")}
            disabled={submitting}
          >
            <option value="male">Nam</option>
            <option value="female">Nữ</option>
            <option value="other">Khác</option>
          </select>
          {errors.gender && (
            <span className={styles.error}>{errors.gender}</span>
          )}
        </div>

        <div className={`${styles.field} ${styles.addressField}`}>
          <label htmlFor="address">Địa chỉ</label>
          <textarea
            id="address"
            name="address"
            rows={3}
            value={values.address}
            onChange={handleChange("address")}
            disabled={submitting}
          />
          {errors.address && (
            <span className={styles.error}>{errors.address}</span>
          )}
        </div>

        <div className={`${styles.field} ${styles.avatarField}`}>
          <label htmlFor="avatar">Ảnh đại diện</label>
          <input
            id="avatar"
            name="avatar"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleAvatarChange}
            disabled={submitting}
          />
          {avatarFile && (
            <span className={styles.fileName}>{avatarFile.name}</span>
          )}
        </div>
      </div>

      <button className={styles.submitButton} type="submit" disabled={submitting}>
        {submitting ? "Đang lưu..." : submitLabel}
      </button>
    </form>
  );
}
