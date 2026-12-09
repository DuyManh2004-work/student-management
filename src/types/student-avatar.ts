export const STUDENT_AVATAR_MAX_SIZE_BYTES = 10 * 1024 * 1024;
export const STUDENT_AVATAR_FORMATS = ["jpg", "jpeg", "png", "webp"] as const;
export const STUDENT_AVATAR_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export interface StudentAvatarAsset {
  readonly publicId: string;
  readonly secureUrl: string;
}

export interface CloudinaryAvatarUploadSignature {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  signature: string;
  publicId: string;
  assetFolder: string;
  allowedFormats: string;
}
