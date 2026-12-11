import { randomUUID } from "node:crypto";
import { v2 as cloudinary } from "cloudinary";
import {
  STUDENT_AVATAR_FORMATS,
  STUDENT_AVATAR_MAX_SIZE_BYTES,
  type CloudinaryAvatarUploadSignature,
  type StudentAvatarAsset,
} from "@/types/student-avatar";
import { isCloudinaryAvatarPublicId } from "@/utils/cloudinary-avatar";

const avatarAssetFolder = "student-management/avatars";
const allowedAvatarFormats = STUDENT_AVATAR_FORMATS.join(",");

export class CloudinaryConfigurationError extends Error {
  constructor() {
    super("Cloudinary server credentials are not configured.");
    this.name = "CloudinaryConfigurationError";
  }
}

export class CloudinaryAvatarValidationError extends Error {
  constructor() {
    super("The uploaded avatar is invalid or exceeds the size limit.");
    this.name = "CloudinaryAvatarValidationError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStudentAvatarFormat(
  value: unknown,
): value is (typeof STUDENT_AVATAR_FORMATS)[number] {
  return (
    typeof value === "string" &&
    STUDENT_AVATAR_FORMATS.some((format) => format === value)
  );
}

function isExpectedAvatarUrl(
  value: string,
  cloudName: string,
  publicId: string,
  format: string,
): boolean {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      url.hostname === "res.cloudinary.com" &&
      url.pathname.startsWith(`/${cloudName}/image/upload/`) &&
      url.pathname.endsWith(`/${publicId}.${format}`)
    );
  } catch {
    return false;
  }
}

export class CloudinaryService {
  createAvatarUploadSignature(): CloudinaryAvatarUploadSignature {
    const { cloudName, apiKey, apiSecret } = this.getCredentials();

    const timestamp = Math.floor(Date.now() / 1000);
    const publicId = randomUUID();
    const parametersToSign = {
      allowed_formats: allowedAvatarFormats,
      asset_folder: avatarAssetFolder,
      overwrite: false,
      public_id: publicId,
      timestamp,
    };

    return {
      cloudName,
      apiKey,
      timestamp,
      signature: cloudinary.utils.api_sign_request(
        parametersToSign,
        apiSecret,
      ),
      publicId,
      assetFolder: avatarAssetFolder,
      allowedFormats: allowedAvatarFormats,
    };
  }

  async getAvatar(publicId: string): Promise<StudentAvatarAsset> {
    if (!isCloudinaryAvatarPublicId(publicId)) {
      throw new CloudinaryAvatarValidationError();
    }

    const { cloudName } = this.configureCloudinary();
    const resource: unknown = await cloudinary.api.resource(publicId, {
      resource_type: "image",
      type: "upload",
    });

    if (!isRecord(resource)) {
      throw new CloudinaryAvatarValidationError();
    }

    const format = resource.format;
    const secureUrl = resource.secure_url;
    const assetFolder = resource.asset_folder;
    const isValidAvatar =
      resource.public_id === publicId &&
      resource.resource_type === "image" &&
      isStudentAvatarFormat(format) &&
      typeof resource.bytes === "number" &&
      resource.bytes <= STUDENT_AVATAR_MAX_SIZE_BYTES &&
      typeof secureUrl === "string" &&
      isExpectedAvatarUrl(secureUrl, cloudName, publicId, format) &&
      (typeof assetFolder !== "string" || assetFolder === avatarAssetFolder);

    if (!isValidAvatar) {
      await this.deleteAvatar(publicId);
      throw new CloudinaryAvatarValidationError();
    }

    return { publicId, secureUrl };
  }

  async deleteAvatar(publicId: string): Promise<void> {
    if (!isCloudinaryAvatarPublicId(publicId)) {
      throw new CloudinaryAvatarValidationError();
    }

    this.configureCloudinary();

    const result: unknown = await cloudinary.uploader.destroy(publicId, {
      invalidate: true,
      resource_type: "image",
      type: "upload",
    });

    if (
      !isRecord(result) ||
      (result.result !== "ok" && result.result !== "not found")
    ) {
      throw new Error("Cloudinary did not confirm avatar deletion.");
    }
  }

  private getCredentials() {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      throw new CloudinaryConfigurationError();
    }

    return { cloudName, apiKey, apiSecret };
  }

  private configureCloudinary() {
    const credentials = this.getCredentials();

    cloudinary.config({
      cloud_name: credentials.cloudName,
      api_key: credentials.apiKey,
      api_secret: credentials.apiSecret,
      secure: true,
    });

    return credentials;
  }
}

export const cloudinaryService = new CloudinaryService();
