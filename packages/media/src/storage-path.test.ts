import { describe, it, expect } from "vitest";
import path from "node:path";
import { isPathUnderRoot, resolveStoragePath, STORAGE_SUBDIRECTORIES } from "./storage-path.js";

describe("isPathUnderRoot", () => {
  const root = path.resolve("/app/storage");

  it("accepts a path directly under root", () => {
    expect(isPathUnderRoot(path.join(root, "originals"), root)).toBe(true);
  });

  it("accepts nested paths under root", () => {
    expect(isPathUnderRoot(path.join(root, "generated", "proj1", "scene2"), root)).toBe(true);
  });

  it("accepts root itself", () => {
    expect(isPathUnderRoot(root, root)).toBe(true);
  });

  it("rejects a path outside root via traversal", () => {
    expect(isPathUnderRoot(path.join(root, "..", "secrets"), root)).toBe(false);
  });

  it("rejects a completely different path", () => {
    expect(isPathUnderRoot("/etc/passwd", root)).toBe(false);
  });

  it("rejects a path that is a prefix but not a child", () => {
    // /app/storage-backup is not under /app/storage
    expect(isPathUnderRoot(root + "-backup", root)).toBe(false);
  });
});

describe("resolveStoragePath", () => {
  const root = path.resolve("/app/storage");

  it("resolves a valid relative path", () => {
    const result = resolveStoragePath(root, "originals", "image.png");
    expect(result).toBe(path.join(root, "originals", "image.png"));
  });

  it("throws on path traversal attempt", () => {
    expect(() => resolveStoragePath(root, "..", "..", "etc", "passwd")).toThrow(
      "Path traversal blocked",
    );
  });
});

describe("STORAGE_SUBDIRECTORIES", () => {
  it("includes all required directories from architecture", () => {
    expect(STORAGE_SUBDIRECTORIES).toContain("originals");
    expect(STORAGE_SUBDIRECTORIES).toContain("generated");
    expect(STORAGE_SUBDIRECTORIES).toContain("previews");
    expect(STORAGE_SUBDIRECTORIES).toContain("renders");
    expect(STORAGE_SUBDIRECTORIES).toContain("temp");
    expect(STORAGE_SUBDIRECTORIES).toContain("logs");
  });
});
