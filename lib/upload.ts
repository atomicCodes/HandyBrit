export const MAX_IMAGE_FILES = 5;
export const MAX_IMAGE_SIZE_MB = 5;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
] as const;

export function validateImageFiles(files: File[]): string | null {
  if (files.length === 0) return null;

  if (files.length > MAX_IMAGE_FILES) {
    return `Please attach no more than ${MAX_IMAGE_FILES} images.`;
  }

  for (const file of files) {
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number])) {
      return "Please use JPEG, PNG, or WebP images only.";
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      return `Each image must be under ${MAX_IMAGE_SIZE_MB} MB.`;
    }
  }

  return null;
}
