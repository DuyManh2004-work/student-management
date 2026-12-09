import { cloudinaryService } from "@/services/cloudinary-service";
import { isCloudinaryAvatarPublicId } from "@/utils/cloudinary-avatar";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function DELETE(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Yêu cầu xóa ảnh không hợp lệ." },
      { status: 400 },
    );
  }

  if (
    !isRecord(body) ||
    typeof body.publicId !== "string" ||
    !isCloudinaryAvatarPublicId(body.publicId)
  ) {
    return Response.json(
      { error: "Mã ảnh đại diện không hợp lệ." },
      { status: 400 },
    );
  }

  try {
    await cloudinaryService.deleteAvatar(body.publicId);
    return Response.json({ success: true });
  } catch (error) {
    console.error(
      "Unable to delete temporary Cloudinary avatar.",
      error instanceof Error ? error.message : "Unknown error.",
    );

    return Response.json(
      { error: "Không thể dọn ảnh tạm khỏi Cloudinary." },
      { status: 500 },
    );
  }
}
