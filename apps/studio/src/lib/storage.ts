import fs from "node:fs";
import path from "node:path";

/**
 * Required subdirectories under the storage root.
 * Matches ARCHITECTURE.md section 6.
 */
const STORAGE_SUBDIRECTORIES = [
  "originals",
  "generated",
  "previews",
  "renders",
  "temp",
  "logs",
] as const;

/**
 * Resolve the storage root from environment or default.
 */
export function getStorageRoot(): string {
  const envRoot = process.env.STORAGE_ROOT;
  if (envRoot) {
    return path.resolve(envRoot);
  }
  // Default: <project root>/storage
  return path.resolve(process.cwd(), "..", "..", "storage");
}

/**
 * Ensure all required storage subdirectories exist.
 * Creates them recursively if missing.
 *
 * @returns true if all directories exist or were created successfully
 */
export function ensureStorageDirectories(storageRoot: string): boolean {
  try {
    for (const subdir of STORAGE_SUBDIRECTORIES) {
      const dirPath = path.join(storageRoot, subdir);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if storage root and all subdirectories are accessible.
 */
export function checkStorageHealth(storageRoot: string): boolean {
  try {
    if (!fs.existsSync(storageRoot)) {
      return false;
    }
    for (const subdir of STORAGE_SUBDIRECTORIES) {
      const dirPath = path.join(storageRoot, subdir);
      if (!fs.existsSync(dirPath)) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}
