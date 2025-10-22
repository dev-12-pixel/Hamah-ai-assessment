export const MAX_FILE_BYTES = 5 * 1024 * 1024;

const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
]);

const ALLOWED_EXTENSIONS = [".pdf", ".xlsx", ".docx", ".doc"];

export const ACCEPT_ATTRIBUTE = ALLOWED_EXTENSIONS.join(",");

// Browsers leave file.type empty when the OS has no MIME mapping (common for
// .doc on Linux), so the extension is the fallback rather than a rejection.
function hasAllowedType(file: File): boolean {
  if (ALLOWED_TYPES.has(file.type)) return true;
  if (file.type !== "") return false;
  const name = file.name.toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));
}

export interface FileCheck {
  accepted: File[];
  errors: string[];
}

export function checkFiles(files: Iterable<File>): FileCheck {
  const accepted: File[] = [];
  const errors: string[] = [];

  for (const file of files) {
    if (!hasAllowedType(file)) {
      errors.push(`${file.name}: only PDF, XLSX and Word files are allowed`);
    } else if (file.size > MAX_FILE_BYTES) {
      errors.push(`${file.name}: file must be smaller than 5 MB`);
    } else {
      accepted.push(file);
    }
  }

  return { accepted, errors };
}

export function fileKey(file: File): string {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

// Re-adding a file that is already in the list should not duplicate it.
export function mergeFiles(existing: File[], incoming: File[]): File[] {
  const seen = new Set(existing.map(fileKey));
  const merged = [...existing];
  for (const file of incoming) {
    if (!seen.has(fileKey(file))) {
      seen.add(fileKey(file));
      merged.push(file);
    }
  }
  return merged;
}
