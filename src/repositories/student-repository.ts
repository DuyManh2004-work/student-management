import { mockStudents } from "@/data/mock-students";
import type { CreateRepository } from "@/repositories/create-repository";
import type { DeleteRepository } from "@/repositories/delete-repository";
import type { ReadRepository } from "@/repositories/read-repository";
import type { UpdateRepository } from "@/repositories/update-repository";
import type { Student } from "@/types/student";

export class StudentRepository
  implements
    ReadRepository<Student, string>,
    CreateRepository<Student>,
    UpdateRepository<Student, string>,
    DeleteRepository<Student, string>
{
  private readonly students: Student[];

  constructor(students: readonly Student[] = mockStudents) {
    this.students = [...students];
  }

  findAll(): readonly Student[] {
    return this.students;
  }

  findById(id: string): Student | null {
    return this.students.find((student) => student.id === id) ?? null;
  }

  create(student: Student): Student {
    this.students.push(student);
    return student;
  }

  update(id: string, student: Student): Student | null {
    const index = this.students.findIndex((current) => current.id === id);

    if (index === -1) {
      return null;
    }

    this.students[index] = student;
    return student;
  }

  delete(id: string): Student | null {
    const index = this.students.findIndex((student) => student.id === id);

    if (index === -1) {
      return null;
    }

    const [deletedStudent] = this.students.splice(index, 1);
    return deletedStudent ?? null;
  }
}
