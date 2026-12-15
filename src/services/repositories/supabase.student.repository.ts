import type {
  PostgrestError,
  PostgrestSingleResponse,
} from "@supabase/supabase-js";

import type { StudentRepository } from "@/services/interfaces/student.repository";
import { getSupabaseClient } from "@/services/supabase/client";
import type {
  CreateStudentInput,
  Student,
  UpdateStudentInput,
} from "@/types/student";

interface StudentRow {
  id: string;
  student_code: string;
  full_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  gender: "male" | "female" | "other";
  address: string;
  avatar_url: string | null;
  avatar_public_id: string | null;
  created_at: string;
  updated_at: string;
}

function toStudent(row: StudentRow): Student {
  return {
    id: row.id,
    studentCode: row.student_code,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    dateOfBirth: row.date_of_birth,
    gender: row.gender,
    address: row.address,
    avatarUrl: row.avatar_url,
    avatarPublicId: row.avatar_public_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toCreateRow(input: CreateStudentInput): Partial<StudentRow> {
  return {
    student_code: input.studentCode,
    full_name: input.fullName,
    email: input.email,
    phone: input.phone,
    date_of_birth: input.dateOfBirth,
    gender: input.gender,
    address: input.address,
    avatar_url: input.avatarUrl,
    avatar_public_id: input.avatarPublicId,
  };
}

function toUpdateRow(input: UpdateStudentInput): Partial<StudentRow> {
  const row: Partial<StudentRow> = {};

  if (input.studentCode !== undefined) row.student_code = input.studentCode;
  if (input.fullName !== undefined) row.full_name = input.fullName;
  if (input.email !== undefined) row.email = input.email;
  if (input.phone !== undefined) row.phone = input.phone;
  if (input.dateOfBirth !== undefined) row.date_of_birth = input.dateOfBirth;
  if (input.gender !== undefined) row.gender = input.gender;
  if (input.address !== undefined) row.address = input.address;
  if (input.avatarUrl !== undefined) row.avatar_url = input.avatarUrl;
  if (input.avatarPublicId !== undefined) {
    row.avatar_public_id = input.avatarPublicId;
  }

  return row;
}

function getError(error: PostgrestError): Error {
  return new Error(error.message);
}

export class SupabaseStudentRepository implements StudentRepository {
  async findAll(): Promise<Student[]> {
    const { data, error } = await getSupabaseClient()
      .from("students")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw getError(error);
    return ((data ?? []) as StudentRow[]).map(toStudent);
  }

  async findById(id: string): Promise<Student | null> {
    const { data, error } = await getSupabaseClient()
      .from("students")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) throw getError(error);
    return data ? toStudent(data as StudentRow) : null;
  }

  async findByStudentCode(studentCode: string): Promise<Student | null> {
    const { data, error } = await getSupabaseClient()
      .from("students")
      .select("*")
      .eq("student_code", studentCode)
      .maybeSingle();

    if (error) throw getError(error);
    return data ? toStudent(data as StudentRow) : null;
  }

  async findByEmail(email: string): Promise<Student | null> {
    const { data, error } = await getSupabaseClient()
      .from("students")
      .select("*")
      .eq("email", email)
      .maybeSingle();

    if (error) throw getError(error);
    return data ? toStudent(data as StudentRow) : null;
  }

  async search(query: string): Promise<Student[]> {
    const value = query.trim();

    if (!value) {
      return this.findAll();
    }

    const { data, error } = await getSupabaseClient()
      .from("students")
      .select("*")
      .or(`student_code.ilike.%${value}%,full_name.ilike.%${value}%`)
      .order("full_name", { ascending: true });

    if (error) throw getError(error);
    return ((data ?? []) as StudentRow[]).map(toStudent);
  }

  async existsByStudentCode(
    studentCode: string,
    excludedId?: string,
  ): Promise<boolean> {
    let query = getSupabaseClient()
      .from("students")
      .select("id", { count: "exact", head: true })
      .eq("student_code", studentCode);

    if (excludedId) {
      query = query.neq("id", excludedId);
    }

    const { count, error } = await query;
    if (error) throw getError(error);
    return (count ?? 0) > 0;
  }

  async existsByEmail(
    email: string,
    excludedId?: string,
  ): Promise<boolean> {
    let query = getSupabaseClient()
      .from("students")
      .select("id", { count: "exact", head: true })
      .eq("email", email);

    if (excludedId) {
      query = query.neq("id", excludedId);
    }

    const { count, error } = await query;
    if (error) throw getError(error);
    return (count ?? 0) > 0;
  }

  async create(input: CreateStudentInput): Promise<Student> {
    const { data, error }: PostgrestSingleResponse<StudentRow> =
      await getSupabaseClient()
        .from("students")
        .insert(toCreateRow(input))
        .select("*")
        .single();

    if (error) throw getError(error);
    return toStudent(data);
  }

  async update(id: string, input: UpdateStudentInput): Promise<Student> {
    const { data, error }: PostgrestSingleResponse<StudentRow> =
      await getSupabaseClient()
        .from("students")
        .update(toUpdateRow(input))
        .eq("id", id)
        .select("*")
        .single();

    if (error) throw getError(error);
    return toStudent(data);
  }

  async delete(id: string): Promise<void> {
    const { error } = await getSupabaseClient()
      .from("students")
      .delete()
      .eq("id", id);

    if (error) throw getError(error);
  }
}
