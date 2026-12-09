import Image from "next/image";
import type { Student } from "@/types/student";
import styles from "./student-avatar.module.css";

interface StudentAvatarProps {
  student: Pick<Student, "avatarUrl" | "fullName">;
  size: "small" | "large";
}

function getInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((word) => word.charAt(0))
    .join("")
    .toLocaleUpperCase("vi");
}

export function StudentAvatar({ student, size }: StudentAvatarProps) {
  const dimension = size === "small" ? 44 : 128;
  const sizeClass = size === "small" ? styles.small : styles.large;

  return (
    <div
      className={`${styles.avatar} ${sizeClass}`}
      role="img"
      aria-label={`Ảnh đại diện của ${student.fullName}`}
    >
      {student.avatarUrl ? (
        <Image
          src={student.avatarUrl}
          alt=""
          width={dimension}
          height={dimension}
          unoptimized
        />
      ) : (
        <span aria-hidden="true">{getInitials(student.fullName)}</span>
      )}
    </div>
  );
}
