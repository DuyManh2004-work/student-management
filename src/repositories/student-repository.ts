import { mockStudents } from "@/data/mock-students";
import type { ReadRepository } from "@/repositories/read-repository";
import type { Student } from "@/types/student";

export class StudentRepository implements ReadRepository<Student, string> {
  constructor(private readonly students: readonly Student[] = mockStudents) {}

  findAll(): readonly Student[] {
    return this.students;
  }

  findById(id: string): Student | null {
    return this.students.find((student) => student.id === id) ?? null;
  }
}
