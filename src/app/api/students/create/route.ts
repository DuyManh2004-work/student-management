import { NextRequest, NextResponse } from "next/server";

import {
  deleteAvatar,
  uploadAvatar,
} from "@/services/cloudinary/cloudinary.service";
import { SupabaseStudentRepository } from "@/services/repositories/supabase.student.repository";
import { StudentService } from "@/services/student.service";
import type { CreateStudentInput } from "@/types/student";

const studentService = new StudentService(
  new SupabaseStudentRepository(),
);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const avatar = formData.get("avatar");

    let avatarUrl: string | null = null;
    let avatarPublicId: string | null = null;

    if (avatar instanceof File) {
      if (avatar.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { message: "Avatar tối đa 5MB" },
          { status: 400 },
        );
      }

      if (!["image/jpeg", "image/png", "image/webp"].includes(avatar.type)) {
        return NextResponse.json(
          { message: "Avatar phải là JPEG, PNG hoặc WebP" },
          { status: 400 },
        );
      }

      const buffer = Buffer.from(await avatar.arrayBuffer());
      const fileName = `avatar-${Date.now()}`;
      const uploaded = await uploadAvatar(buffer, fileName);
      avatarUrl = uploaded.secureUrl;
      avatarPublicId = uploaded.publicId;
    }

    const input: CreateStudentInput = {
      studentCode: String(formData.get("studentCode") ?? ""),
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      dateOfBirth: String(formData.get("dateOfBirth") ?? ""),
      gender: String(formData.get("gender") ?? "") as CreateStudentInput["gender"],
      address: String(formData.get("address") ?? ""),
      avatarUrl,
      avatarPublicId,
    };

    try {
      await studentService.create(input);
    } catch (error) {
      if (avatarPublicId) {
        try {
          await deleteAvatar(avatarPublicId);
        } catch {
          // Keep the original database or validation error as the response.
        }
      }
      throw error;
    }

    return NextResponse.json({ message: "Thêm sinh viên thành công" });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Không thể thêm sinh viên",
      },
      { status: 400 },
    );
  }
}
