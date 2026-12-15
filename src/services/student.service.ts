import { studentSchema } from "@/schemas/student.schema";
import type { StudentRepository } from "@/services/interfaces/student.repository";
import type {
  CreateStudentInput,
  Student,
  UpdateStudentInput,
} from "@/types/student";

export class StudentService {
  constructor(private readonly repository: StudentRepository) {}

  async getAll(): Promise<Student[]> {
    return this.repository.findAll();
  }

  async getById(id: string): Promise<Student | null> {
    return this.repository.findById(id);
  }

  async search(query: string): Promise<Student[]> {
    return this.repository.search(query);
  }

  async create(input: CreateStudentInput): Promise<Student> {
    const validated = await studentSchema.validate(input, {
      abortEarly: true,
      stripUnknown: true,
    });

    if (
      await this.repository.existsByStudentCode(validated.studentCode)
    ) {
      throw new Error("Mã sinh viên đã tồn tại");
    }

    if (await this.repository.existsByEmail(validated.email)) {
      throw new Error("Email đã tồn tại");
    }

    return this.repository.create(validated as CreateStudentInput);
  }

  async update(id: string, input: UpdateStudentInput): Promise<Student> {
    const validated = await studentSchema.partial().validate(input, {
      abortEarly: true,
      stripUnknown: true,
    });

    if (
      validated.studentCode &&
      (await this.repository.existsByStudentCode(validated.studentCode, id))
    ) {
      throw new Error("Mã sinh viên đã tồn tại");
    }

    if (
      validated.email &&
      (await this.repository.existsByEmail(validated.email, id))
    ) {
      throw new Error("Email đã tồn tại");
    }

    return this.repository.update(id, validated as UpdateStudentInput);
  }

  async delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}
