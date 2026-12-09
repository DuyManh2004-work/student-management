import { randomUUID } from "node:crypto";
import { v2 as cloudinary } from "cloudinary";

const avatarAssetFolder = "student-management/avatars";
const allowedAvatarFormats = "jpg,jpeg,png,webp";

export interface CloudinaryAvatarUploadSignature {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  signature: string;
  publicId: string;
  assetFolder: string;
  allowedFormats: string;
}

export class CloudinaryConfigurationError extends Error {
  constructor() {
    super("Cloudinary server credentials are not configured.");
    this.name = "CloudinaryConfigurationError";
  }
}

export class CloudinaryService {
  createAvatarUploadSignature(): CloudinaryAvatarUploadSignature {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      throw new CloudinaryConfigurationError();
    }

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
}

export const cloudinaryService = new CloudinaryService();
