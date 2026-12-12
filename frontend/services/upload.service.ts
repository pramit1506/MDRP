import { createAuthedApi } from "@/lib/api";
import { isAxiosError } from "axios";
import type { PdfParseResponse } from "@/types";

// ─── Upload Service ───────────────────────────────────────────────────────────

export async function parsePdf(
  getToken: (options?: { skipCache: boolean }) => Promise<string | null>,
  file: File,
  onProgress?: (percent: number) => void
): Promise<PdfParseResponse> {
  async function send() {
    const token = await getToken({ skipCache: true });
    if (!token) throw new Error("Session unavailable. Sign in again.");
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await createAuthedApi(token).post<PdfParseResponse>(
      "/api/v1/parse-pdf", formData, {
        onUploadProgress: ({ loaded, total }) => {
          if (total) onProgress?.(Math.round((loaded * 100) / total));
        },
      }
    );
    return data;
  }

  try {
    return await send();
  } catch (error) {
    // Render can wake up after the original Clerk token has expired.
    if (!isAxiosError(error) || error.response?.status !== 401 ||
        error.response.data?.error?.code !== "token_expired") throw error;
    return send();
  }
}

export const MAX_PDF_SIZE_MB = 10;
export const MAX_PDF_SIZE_BYTES = MAX_PDF_SIZE_MB * 1024 * 1024;

export function validatePdfFile(file: File): string | null {
  if (!file.name.toLowerCase().endsWith(".pdf")) {
    return "Only PDF files are accepted.";
  }
  if (file.size === 0) {
    return "File is empty.";
  }
  if (file.size > MAX_PDF_SIZE_BYTES) {
    return `File size must be less than ${MAX_PDF_SIZE_MB}MB.`;
  }
  return null;
}
