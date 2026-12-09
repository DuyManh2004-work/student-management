import { StudentRepository } from "@/repositories/student-repository";
import type { CreateRepository } from "@/repositories/create-repository";
import type { DeleteRepository } from "@/repositories/delete-repository";
import type { ReadRepository } from "@/repositories/read-repository";
import type { UpdateRepository } from "@/repositories/update-repository";
import type { CreateStudentInput, Student } from "@/types/student";
import type { StudentAvatarAsset } from "@/types/student-avatar";

export class StudentService {
  constructor(
    private readonly studentRepository: ReadRepository<Student, string> &
      CreateRepository<Student> &
      UpdateRepository<Student, string> &
      DeleteRepository<Student, string>,
  ) {}

  getAllStudents(): readonly Student[] {
    return this.studentRepository.findAll();
  }

  getStudentById(id: string): Student | null {
    return this.studentRepository.findById(id);
  }

  isStudentCodeTaken(
    studentCode: string,
    excludedStudentId?: string,
  ): boolean {
    const normalizedCode = studentCode.trim().toLocaleUpperCase("en-US");

    return this.studentRepository
      .findAll()
      .some(
        (student) =>
          student.id !== excludedStudentId &&
          student.studentCode.trim().toLocaleUpperCase("en-US") ===
            normalizedCode,
      );
  }

  isEmailTaken(email: string, excludedStudentId?: string): boolean {
    const normalizedEmail = email.trim().toLocaleLowerCase("en-US");

    return this.studentRepository
      .findAll()
      .some(
        (student) =>
          student.id !== excludedStudentId &&
          student.email.trim().toLocaleLowerCase("en-US") === normalizedEmail,
      );
  }

  createStudent(
    input: CreateStudentInput,
    avatar?: StudentAvatarAsset,
  ): Student {
    const now = new Date();
    const student: Student = {
      ...input,
      id: crypto.randomUUID(),
      avatarUrl: avatar?.secureUrl ?? null,
      avatarPublicId: avatar?.publicId ?? null,
      createdAt: now,
      updatedAt: now,
    };

    return this.studentRepository.create(student);
  }

  updateStudent(
    id: string,
    input: CreateStudentInput,
    avatar?: StudentAvatarAsset,
  ): Student | null {
    const currentStudent = this.studentRepository.findById(id);

    if (!currentStudent) {
      return null;
    }

    const updatedStudent: Student = {
      ...currentStudent,
      ...input,
      avatarUrl: avatar?.secureUrl ?? currentStudent.avatarUrl,
      avatarPublicId: avatar?.publicId ?? currentStudent.avatarPublicId,
      updatedAt: new Date(),
    };

    return this.studentRepository.update(id, updatedStudent);
  }

  deleteStudent(id: string): Student | null {
    return this.studentRepository.delete(id);
  }
}

export const studentService = new StudentService(new StudentRepository());
