import {
  STUDENT_AVATAR_FORMATS,
  STUDENT_AVATAR_MAX_SIZE_BYTES,
  type CloudinaryAvatarUploadSignature,
} from "@/types/student-avatar";
import { isCloudinaryAvatarPublicId } from "@/utils/cloudinary-avatar";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isUploadSignature(
  value: unknown,
): value is CloudinaryAvatarUploadSignature {
  return (
    isRecord(value) &&
    typeof value.cloudName === "string" &&
    typeof value.apiKey === "string" &&
    typeof value.timestamp === "number" &&
    typeof value.signature === "string" &&
    typeof value.publicId === "string" &&
    isCloudinaryAvatarPublicId(value.publicId) &&
    typeof value.assetFolder === "string" &&
    value.allowedFormats === STUDENT_AVATAR_FORMATS.join(",")
  );
}

function isExpectedUploadResponse(
  value: unknown,
  signature: CloudinaryAvatarUploadSignature,
): boolean {
  if (
    !isRecord(value) ||
    value.public_id !== signature.publicId ||
    value.resource_type !== "image" ||
    typeof value.format !== "string" ||
    !STUDENT_AVATAR_FORMATS.some((format) => format === value.format) ||
    typeof value.bytes !== "number" ||
    value.bytes > STUDENT_AVATAR_MAX_SIZE_BYTES ||
    typeof value.secure_url !== "string"
  ) {
    return false;
  }

  try {
    const url = new URL(value.secure_url);
    return (
      url.protocol === "https:" &&
      url.hostname === "res.cloudinary.com" &&
      url.pathname.startsWith(
        `/${signature.cloudName}/image/upload/`,
      ) &&
      url.pathname.endsWith(`/${signature.publicId}.${value.format}`)
    );
  } catch {
    return false;
  }
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function deleteStudentAvatar(publicId: string): Promise<void> {
  const response = await fetch("/api/cloudinary/avatar", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ publicId }),
  });

  if (!response.ok) {
    throw new Error("Không thể dọn ảnh tạm khỏi Cloudinary.");
  }
}

async function cleanUpFailedUpload(publicId: string): Promise<void> {
  try {
    await deleteStudentAvatar(publicId);
  } catch (error) {
    console.error(
      "Could not clean up an unsuccessful Cloudinary upload.",
      error instanceof Error ? error.message : "Unknown error.",
    );
    throw new Error(
      "Không thể xác nhận trạng thái tải ảnh và cũng không thể dọn ảnh tạm khỏi Cloudinary.",
    );
  }
}

export async function uploadStudentAvatar(file: File): Promise<string> {
  const signatureResponse = await fetch("/api/cloudinary/signature", {
    method: "POST",
  });
  const signatureBody = await readJson(signatureResponse);

  if (!signatureResponse.ok || !isUploadSignature(signatureBody)) {
    throw new Error("Không thể khởi tạo yêu cầu tải ảnh lên.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", signatureBody.apiKey);
  formData.append("timestamp", String(signatureBody.timestamp));
  formData.append("signature", signatureBody.signature);
  formData.append("public_id", signatureBody.publicId);
  formData.append("asset_folder", signatureBody.assetFolder);
  formData.append("allowed_formats", signatureBody.allowedFormats);
  formData.append("overwrite", "false");

  let uploadResponse: Response;

  try {
    uploadResponse = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(signatureBody.cloudName)}/image/upload`,
      { method: "POST", body: formData },
    );
  } catch (error) {
    await cleanUpFailedUpload(signatureBody.publicId);
    throw error instanceof Error
      ? error
      : new Error("Không thể tải ảnh lên Cloudinary.");
  }

  if (!uploadResponse.ok) {
    throw new Error(
      "Cloudinary từ chối ảnh. Hãy kiểm tra CLOUDINARY_CLOUD_NAME, API key và chữ ký upload.",
    );
  }

  const uploadBody = await readJson(uploadResponse);

  if (!isExpectedUploadResponse(uploadBody, signatureBody)) {
    await cleanUpFailedUpload(signatureBody.publicId);
    throw new Error("Cloudinary trả về dữ liệu ảnh không hợp lệ.");
  }

  return signatureBody.publicId;
}
