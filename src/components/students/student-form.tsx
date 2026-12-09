"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import type {
  StudentFieldErrors,
  StudentFormAction,
  StudentFormValues,
} from "@/validators/student-validator";
import styles from "./student-form.module.css";

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) {
    return null;
  }

  return (
    <p className={styles.fieldError} id={id} aria-live="polite">
      {message}
    </p>
  );
}

interface StudentFormProps {
  action: StudentFormAction;
  initialValues?: StudentFormValues;
  submitLabel: string;
  successHref: string;
}

export function StudentForm({
  action,
  initialValues,
  submitLabel,
  successHref,
}: StudentFormProps) {
  const router = useRouter();
  const isSubmittingRef = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<StudentFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setFieldErrors({});
    setFormError(null);

    try {
      const result = await action(new FormData(event.currentTarget));

      if (!result.success) {
        setFieldErrors(result.fieldErrors);
        setFormError(result.formError ?? null);
        return;
      }

      router.push(successHref);
    } catch (error) {
      console.error("Unable to create student.", error);
      setFormError("Không thể lưu sinh viên lúc này. Vui lòng thử lại.");
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
      {formError ? (
        <p className={styles.formError} role="alert">
          {formError}
        </p>
      ) : null}

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="studentCode">Mã sinh viên</label>
          <input
            autoComplete="off"
            id="studentCode"
            name="studentCode"
            type="text"
            required
            defaultValue={initialValues?.studentCode ?? ""}
            aria-invalid={Boolean(fieldErrors.studentCode)}
            aria-describedby={
              fieldErrors.studentCode ? "studentCode-error" : undefined
            }
          />
          <FieldError
            id="studentCode-error"
            message={fieldErrors.studentCode}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="fullName">Họ và tên</label>
          <input
            autoComplete="name"
            id="fullName"
            name="fullName"
            type="text"
            required
            defaultValue={initialValues?.fullName ?? ""}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "fullName-error" : undefined
            }
          />
          <FieldError id="fullName-error" message={fieldErrors.fullName} />
        </div>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            autoComplete="email"
            id="email"
            name="email"
            type="email"
            required
            defaultValue={initialValues?.email ?? ""}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
          />
          <FieldError id="email-error" message={fieldErrors.email} />
        </div>

        <div className={styles.field}>
          <label htmlFor="phone">Số điện thoại</label>
          <input
            autoComplete="tel"
            id="phone"
            name="phone"
            type="tel"
            required
            defaultValue={initialValues?.phone ?? ""}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
          />
          <FieldError id="phone-error" message={fieldErrors.phone} />
        </div>

        <div className={styles.field}>
          <label htmlFor="dateOfBirth">Ngày sinh</label>
          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            required
            defaultValue={initialValues?.dateOfBirth ?? ""}
            aria-invalid={Boolean(fieldErrors.dateOfBirth)}
            aria-describedby={
              fieldErrors.dateOfBirth ? "dateOfBirth-error" : undefined
            }
          />
          <FieldError
            id="dateOfBirth-error"
            message={fieldErrors.dateOfBirth}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="gender">Giới tính</label>
          <select
            id="gender"
            name="gender"
            defaultValue={initialValues?.gender ?? ""}
            required
            aria-invalid={Boolean(fieldErrors.gender)}
            aria-describedby={fieldErrors.gender ? "gender-error" : undefined}
          >
            <option value="" disabled>
              Chọn giới tính
            </option>
            <option value="Male">Nam</option>
            <option value="Female">Nữ</option>
            <option value="Other">Khác</option>
          </select>
          <FieldError id="gender-error" message={fieldErrors.gender} />
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="address">Địa chỉ</label>
          <textarea
            autoComplete="street-address"
            id="address"
            name="address"
            rows={3}
            required
            defaultValue={initialValues?.address ?? ""}
            aria-invalid={Boolean(fieldErrors.address)}
            aria-describedby={
              fieldErrors.address ? "address-error" : undefined
            }
          />
          <FieldError id="address-error" message={fieldErrors.address} />
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.submitButton}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Đang lưu..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
