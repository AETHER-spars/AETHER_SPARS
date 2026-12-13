export const MAX_RESUME_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export const RESUME_FILE_SIZE_ERROR =
  'File size exceeds the 5 MB limit. Please upload a smaller file.';

export function validateResumeFileSize(file: { size: number }): string | null {
  if (file.size > MAX_RESUME_FILE_SIZE_BYTES) {
    return RESUME_FILE_SIZE_ERROR;
  }
  return null;
}

export function validateResumeFilesSize(
  files: ReadonlyArray<{ size: number }>
): string | null {
  for (const file of files) {
    const error = validateResumeFileSize(file);
    if (error) return error;
  }
  return null;
}
