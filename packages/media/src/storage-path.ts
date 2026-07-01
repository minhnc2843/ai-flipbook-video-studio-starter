import path from "node:path";

/**
 * Required subdirectories under the storage root.
 * These are created on demand by the studio health check.
 */
export const STORAGE_SUBDIRECTORIES = [
  "originals",
  "generated",
  "previews",
  "renders",
  "temp",
  "logs",
] as const;

/**
 * Check whether a resolved path is safely contained under the given root.
 * Prevents path traversal attacks (e.g., ../../etc/passwd).
 *
 * Both paths are resolved to absolute before comparison.
 */
export function isPathUnderRoot(candidatePath: string, rootPath: string): boolean {
  const resolvedRoot = path.resolve(rootPath);
  const resolvedCandidate = path.resolve(candidatePath);

  // Ensure the candidate starts with root + separator (or is root itself)
  return (
    resolvedCandidate === resolvedRoot || resolvedCandidate.startsWith(resolvedRoot + path.sep)
  );
}

/**
 * Resolve a relative file path against the storage root.
 * Throws if the resulting path escapes the storage root.
 *
 * @param storageRoot — Absolute path to the storage directory
 * @param relativePath — Path segments to join under the root
 * @returns Resolved absolute path guaranteed to be under storageRoot
 */
export function resolveStoragePath(storageRoot: string, ...relativePath: string[]): string {
  const resolved = path.resolve(storageRoot, ...relativePath);

  if (!isPathUnderRoot(resolved, storageRoot)) {
    throw new Error(`Path traversal blocked: resolved path escapes storage root`);
  }

  return resolved;
}
