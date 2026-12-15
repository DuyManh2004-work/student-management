import type {
  CreateStudentInput,
  Student,
  UpdateStudentInput,
} from "@/types/student";

import type { CrudRepository } from "./crud.repository";

export interface StudentRepository
  extends CrudRepository<
    Student,
    CreateStudentInput,
    UpdateStudentInput,
    string
  > {
  findByStudentCode(studentCode: string): Promise<Student | null>;
  findByEmail(email: string): Promise<Student | null>;
  search(query: string): Promise<Student[]>;
  existsByStudentCode(studentCode: string, excludedId?: string): Promise<boolean>;
  existsByEmail(email: string, excludedId?: string): Promise<boolean>;
}
