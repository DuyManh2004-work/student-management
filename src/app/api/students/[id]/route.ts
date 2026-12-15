import { NextRequest, NextResponse } from "next/server";

import {
  deleteAvatar,
  uploadAvatar,
} from "@/services/cloudinary/cloudinary.service";
import { SupabaseStudentRepository } from "@/services/repositories/supabase.student.repository";
import { StudentService } from "@/services/student.service";
import type { UpdateStudentInput } from "@/types/student";

const studentService = new StudentService(
  new SupabaseStudentRepository(),
);

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  let uploadedPublicId: string | null = null;

  try {
    const { id } = await context.params;
    const existing = await studentService.getById(id);

    if (!existing) {
      return NextResponse.json(
        { message: "Không tìm thấy sinh viên" },
        { status: 404 },
      );
    }

    const formData = await request.formData();
    const avatar = formData.get("avatar");
    let avatarUrl = existing.avatarUrl;
    let avatarPublicId = existing.avatarPublicId;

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
      const uploaded = await uploadAvatar(
        buffer,
        `avatar-${id}-${Date.now()}`,
      );
      uploadedPublicId = uploaded.publicId;
      avatarUrl = uploaded.secureUrl;
      avatarPublicId = uploaded.publicId;
    }

    const input: UpdateStudentInput = {
      studentCode: String(formData.get("studentCode") ?? ""),
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      dateOfBirth: String(formData.get("dateOfBirth") ?? ""),
      gender: String(formData.get("gender") ?? "") as UpdateStudentInput["gender"],
      address: String(formData.get("address") ?? ""),
      avatarUrl,
      avatarPublicId,
    };

    try {
      await studentService.update(id, input);
    } catch (error) {
      if (uploadedPublicId) {
        await deleteAvatar(uploadedPublicId);
      }
      throw error;
    }

    if (
      uploadedPublicId &&
      existing.avatarPublicId &&
      existing.avatarPublicId !== uploadedPublicId
    ) {
      try {
        await deleteAvatar(existing.avatarPublicId);
      } catch {
        return NextResponse.json(
          {
            message:
              "Đã cập nhật sinh viên nhưng không thể xóa avatar cũ. Vui lòng thử xóa avatar cũ lại.",
            avatarPublicId: existing.avatarPublicId,
          },
          { status: 207 },
        );
      }
    }

    return NextResponse.json({ message: "Cập nhật sinh viên thành công" });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Không thể cập nhật sinh viên",
      },
      { status: 400 },
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const existing = await studentService.getById(id);

    if (!existing) {
      return NextResponse.json(
        { message: "Không tìm thấy sinh viên" },
        { status: 404 },
      );
    }

    await studentService.delete(id);

    if (existing.avatarPublicId) {
      try {
        await deleteAvatar(existing.avatarPublicId);
      } catch {
        return NextResponse.json(
          {
            message:
              "Đã xóa dữ liệu sinh viên nhưng không thể xóa avatar. Vui lòng thử xóa avatar lại.",
            avatarPublicId: existing.avatarPublicId,
          },
          { status: 207 },
        );
      }
    }

    return NextResponse.json({ message: "Xóa sinh viên thành công" });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Không thể xóa sinh viên",
      },
      { status: 400 },
    );
  }
}
