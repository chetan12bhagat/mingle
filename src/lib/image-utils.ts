/**
 * Image processing utilities for Device Gallery photo uploads.
 * Handles client-side scaling, aspect ratio preservation, WebP/JPEG compression,
 * and EXIF orientation rendering via HTML5 Canvas.
 */

export interface ProcessedImageResult {
  id: string;
  dataUrl: string;
  originalName: string;
  sizeBytes: number;
  width: number;
  height: number;
}

const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB max raw upload
const MAX_DIMENSION_PX = 1600; // Optimal for mobile & retina display
const COMPRESSION_QUALITY = 0.85; // 85% high-quality JPEG

/**
 * Validates whether the uploaded file is a supported image
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  if (!file.type.startsWith("image/")) {
    return { valid: false, error: `${file.name} is not a valid image file.` };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: `${file.name} exceeds the maximum size limit of 25MB.` };
  }
  return { valid: true };
}

/**
 * Reads and compresses an image from the user's gallery using HTML5 Canvas
 */
export function compressImageFile(
  file: File,
  maxDimension = MAX_DIMENSION_PX,
  quality = COMPRESSION_QUALITY
): Promise<ProcessedImageResult> {
  return new Promise((resolve, reject) => {
    const validation = validateImageFile(file);
    if (!validation.valid) {
      reject(new Error(validation.error));
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      const src = e.target?.result as string;
      if (!src) {
        reject(new Error("Failed to read image file."));
        return;
      }

      const img = new Image();
      img.onload = () => {
        let { width, height } = img;

        // Calculate scaling ratio
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas context is unavailable."));
          return;
        }

        // Smooth high quality scaling
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/jpeg", quality);

        resolve({
          id: `img_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
          dataUrl,
          originalName: file.name,
          sizeBytes: Math.round((dataUrl.length * 3) / 4),
          width,
          height,
        });
      };

      img.onerror = () => {
        reject(new Error("Failed to load and decode image."));
      };

      img.src = src;
    };

    reader.onerror = () => {
      reject(new Error("Error reading image file from device storage."));
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Batch processes multiple files selected from device gallery
 */
export async function processGalleryFiles(
  files: FileList | File[],
  maxAllowed = 6,
  currentCount = 0
): Promise<{ successful: ProcessedImageResult[]; errors: string[] }> {
  const fileArray = Array.from(files);
  const remainingSlots = Math.max(0, maxAllowed - currentCount);
  const filesToProcess = fileArray.slice(0, remainingSlots);

  const successful: ProcessedImageResult[] = [];
  const errors: string[] = [];

  if (fileArray.length > remainingSlots) {
    errors.push(`You can only have up to ${maxAllowed} photos. ${fileArray.length - remainingSlots} photo(s) were skipped.`);
  }

  for (const file of filesToProcess) {
    try {
      const processed = await compressImageFile(file);
      successful.push(processed);
    } catch (err: any) {
      errors.push(err.message || `Failed to process ${file.name}`);
    }
  }

  return { successful, errors };
}
