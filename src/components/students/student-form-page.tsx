import Link from "next/link";
import type {
  StudentFormAction,
  StudentFormValues,
} from "@/validators/student-validator";
import { StudentForm } from "./student-form";
import styles from "./student-form-page.module.css";

interface StudentFormPageProps {
  title: string;
  description: string;
  backHref: string;
  action: StudentFormAction;
  successHref: string;
  submitLabel: string;
  initialValues?: StudentFormValues;
  initialAvatarUrl?: string | null;
}

export function StudentFormPage({
  title,
  description,
  backHref,
  action,
  successHref,
  submitLabel,
  initialValues,
  initialAvatarUrl,
}: StudentFormPageProps) {
  return (
    <main className={styles.page}>
      <Link className={styles.backLink} href={backHref}>
        ← Quay lại
      </Link>

      <section className={styles.card} aria-labelledby="student-form-title">
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Student Management System</p>
          <h1 id="student-form-title">{title}</h1>
          <p className={styles.description}>{description}</p>
        </header>

        <StudentForm
          action={action}
          initialValues={initialValues}
          initialAvatarUrl={initialAvatarUrl}
          submitLabel={submitLabel}
          successHref={successHref}
        />
      </section>
    </main>
  );
}
