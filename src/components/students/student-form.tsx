"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  deleteStudentAvatar,
  uploadStudentAvatar,
} from "@/utils/cloudinary-avatar-upload";
import { validateStudentAvatarFile } from "@/validators/student-avatar-validator";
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
  initialAvatarUrl?: string | null;
  submitLabel: string;
  successHref: string;
}

export function StudentForm({
  action,
  initialValues,
  initialAvatarUrl,
  submitLabel,
  successHref,
}: StudentFormProps) {
  const router = useRouter();
  const isSubmittingRef = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<StudentFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | null>(
    initialAvatarUrl ?? null,
  );
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [uploadedAvatar, setUploadedAvatar] = useState<{
    file: File;
    publicId: string;
  } | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const avatarPreviewObjectUrlRef = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (avatarPreviewObjectUrlRef.current) {
        URL.revokeObjectURL(avatarPreviewObjectUrlRef.current);
      }
    },
    [],
  );

  function releaseAvatarPreviewObjectUrl() {
    if (avatarPreviewObjectUrlRef.current) {
      URL.revokeObjectURL(avatarPreviewObjectUrlRef.current);
      avatarPreviewObjectUrlRef.current = null;
    }
  }

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];

    if (!file) {
      return;
    }

    releaseAvatarPreviewObjectUrl();
    const objectUrl = URL.createObjectURL(file);
    avatarPreviewObjectUrlRef.current = objectUrl;
    setAvatarFile(file);
    setAvatarPreviewUrl(objectUrl);
    setAvatarError(null);
  }

  function clearAvatarSelection() {
    releaseAvatarPreviewObjectUrl();
    setAvatarFile(null);
    setAvatarPreviewUrl(initialAvatarUrl ?? null);
    setAvatarError(null);

    if (avatarInputRef.current) {
      avatarInputRef.current.value = "";
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setFieldErrors({});
    setFormError(null);
    setAvatarError(null);

    try {
      const formElement = event.currentTarget;
      let avatarPublicId: string | null = null;

      if (avatarFile) {
        const validationError = validateStudentAvatarFile(avatarFile);

        if (validationError) {
          setAvatarError(validationError);
          return;
        }

        if (uploadedAvatar?.file === avatarFile) {
          avatarPublicId = uploadedAvatar.publicId;
        } else {
          avatarPublicId = await uploadStudentAvatar(avatarFile);
          setUploadedAvatar({ file: avatarFile, publicId: avatarPublicId });
        }
      }

      const formData = new FormData(formElement);

      if (avatarPublicId) {
        formData.set("avatarPublicId", avatarPublicId);
      }

      const result = await action(formData);

      if (!result.success) {
        setFieldErrors(result.fieldErrors);
        setFormError(result.formError ?? null);

        if (avatarPublicId) {
          try {
            await deleteStudentAvatar(avatarPublicId);
            setUploadedAvatar(null);
          } catch (error) {
            console.error(
              "Could not clean up an avatar after student validation failed.",
              error instanceof Error ? error.message : "Unknown error.",
            );
            setFormError(
              "Không thể lưu sinh viên và không thể dọn ảnh tạm khỏi Cloudinary.",
            );
          }
        }

        return;
      }

      if (result.warning) {
        setFormError(result.warning);
        return;
      }

      router.push(successHref);
    } catch (error) {
      console.error(
        "Unable to save student.",
        error instanceof Error ? error.message : "Unknown error.",
      );
      setFormError(
        error instanceof Error
          ? error.message
          : "Không thể lưu sinh viên lúc này. Vui lòng thử lại.",
      );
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

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="avatarFile">Ảnh đại diện</label>
          <input
            ref={avatarInputRef}
            accept="image/jpeg,image/png,image/webp"
            disabled={isSubmitting}
            id="avatarFile"
            type="file"
            onChange={handleAvatarChange}
            aria-invalid={Boolean(avatarError)}
            aria-describedby={avatarError ? "avatar-error" : "avatar-help"}
          />
          <p className={styles.helpText} id="avatar-help">
            JPG, JPEG, PNG hoặc WebP; dung lượng tối đa 10 MB. Không bắt buộc.
          </p>
          <FieldError id="avatar-error" message={avatarError ?? undefined} />
          <div className={styles.avatarPreview}>
            {avatarPreviewUrl ? (
              <Image
                src={avatarPreviewUrl}
                alt="Xem trước ảnh đại diện"
                width={128}
                height={128}
                unoptimized
              />
            ) : (
              <span>Chưa có ảnh</span>
            )}
          </div>
          {avatarFile ? (
            <button
              className={styles.clearAvatarButton}
              type="button"
              onClick={clearAvatarSelection}
              disabled={isSubmitting}
            >
              Bỏ ảnh đã chọn
            </button>
          ) : null}
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.submitButton}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Đang tải ảnh và lưu..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
