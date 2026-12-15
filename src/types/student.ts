export type StudentGender = "male" | "female" | "other";

export interface Student {
  id: string;
  studentCode: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: StudentGender;
  address: string;
  avatarUrl: string | null;
  avatarPublicId: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CreateStudentInput = Omit<
  Student,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateStudentInput = Partial<
  Omit<Student, "id" | "createdAt" | "updatedAt">
>;
