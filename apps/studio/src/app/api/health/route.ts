import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getStorageRoot, ensureStorageDirectories, checkStorageHealth } from "@/lib/storage";
import type { HealthResponse } from "@/lib/health-types";

/**
 * GET /api/health
 *
 * Returns application health status including database and storage checks.
 * Never exposes secrets, file paths, or system internals.
 */
export async function GET(): Promise<NextResponse<HealthResponse>> {
  let dbStatus: "ok" | "degraded" | "unavailable" = "unavailable";
  let storageStatus: "ok" | "degraded" | "unavailable" = "unavailable";

  // Check database connectivity
  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = "ok";
  } catch {
    dbStatus = "unavailable";
  }

  // Ensure and check storage directories
  try {
    const storageRoot = getStorageRoot();
    ensureStorageDirectories(storageRoot);
    storageStatus = checkStorageHealth(storageRoot) ? "ok" : "degraded";
  } catch {
    storageStatus = "unavailable";
  }

  // Overall status
  const allOk = dbStatus === "ok" && storageStatus === "ok";
  const anyUnavailable = dbStatus === "unavailable" || storageStatus === "unavailable";

  let overallStatus: "ok" | "degraded" | "unavailable";
  if (allOk) {
    overallStatus = "ok";
  } else if (anyUnavailable) {
    overallStatus = "unavailable";
  } else {
    overallStatus = "degraded";
  }

  const response: HealthResponse = {
    status: overallStatus,
    timestamp: new Date().toISOString(),
    services: {
      database: dbStatus,
      storage: storageStatus,
    },
    version: "0.1.0",
  };

  const httpStatus = overallStatus === "ok" ? 200 : 503;

  return NextResponse.json(response, { status: httpStatus });
}
