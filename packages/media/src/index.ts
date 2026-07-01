/**
 * @flipbook/media — Media path utilities and FFmpeg command builders.
 *
 * Phase 1: Only storage path validation is exported.
 * FFmpeg/ffprobe command builders will be added in Phase 6.
 */

export { isPathUnderRoot, resolveStoragePath, STORAGE_SUBDIRECTORIES } from "./storage-path.js";
