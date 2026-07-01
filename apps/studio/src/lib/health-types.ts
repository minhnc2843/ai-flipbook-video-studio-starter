/**
 * Health response types for the studio app.
 * Mirrors @flipbook/core HealthResponse but without requiring
 * the package import in the Next.js app (avoids module resolution issues).
 */

export type ServiceStatus = "ok" | "degraded" | "unavailable";

export interface HealthResponse {
  status: ServiceStatus;
  timestamp: string;
  services: {
    database: ServiceStatus;
    storage: ServiceStatus;
  };
  version: string;
}
