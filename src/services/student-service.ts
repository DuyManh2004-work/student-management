import { StudentRepository } from "@/repositories/student-repository";
import type { ReadRepository } from "@/repositories/read-repository";
import type { Student } from "@/types/student";

export class StudentService {
  constructor(
    private readonly studentRepository: ReadRepository<Student, string>,
  ) {}

  getAllStudents(): readonly Student[] {
    return this.studentRepository.findAll();
  }

  getStudentById(id: string): Student | null {
    return this.studentRepository.findById(id);
  }
}

export const studentService = new StudentService(new StudentRepository());
