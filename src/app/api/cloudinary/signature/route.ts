import {
  CloudinaryConfigurationError,
  cloudinaryService,
} from "@/services/cloudinary-service";

export async function POST() {
  try {
    return Response.json(cloudinaryService.createAvatarUploadSignature());
  } catch (error) {
    if (error instanceof CloudinaryConfigurationError) {
      return Response.json(
        { error: "Cloudinary chưa được cấu hình đầy đủ." },
        { status: 503 },
      );
    }

    console.error("Unable to create Cloudinary upload signature.", error);

    return Response.json(
      { error: "Không thể khởi tạo yêu cầu tải ảnh lên." },
      { status: 500 },
    );
  }
}
