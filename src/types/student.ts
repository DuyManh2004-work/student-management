export type Gender = "Male" | "Female" | "Other";

export interface Student {
  readonly id: string;
  readonly studentCode: string;
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly dateOfBirth: string;
  readonly gender: Gender;
  readonly address: string;
  readonly avatarUrl: string | null;
  readonly avatarPublicId: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type CreateStudentInput = Pick<
  Student,
  | "studentCode"
  | "fullName"
  | "email"
  | "phone"
  | "dateOfBirth"
  | "gender"
  | "address"
>;
