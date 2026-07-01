import { z } from "zod";

/**
 * Status of an individual service dependency.
 * - "ok" — service is reachable and functional
 * - "degraded" — service is reachable but not fully functional
 * - "unavailable" — service cannot be reached
 */
const ServiceStatusSchema = z.enum(["ok", "degraded", "unavailable"]);
export type ServiceStatus = z.infer<typeof ServiceStatusSchema>;

/**
 * Health check response schema.
 * Returned by the /api/health endpoint.
 * Never includes secrets, file paths, or system internals.
 */
export const HealthResponseSchema = z.object({
  status: ServiceStatusSchema,
  timestamp: z.string().datetime(),
  services: z.object({
    database: ServiceStatusSchema,
    storage: ServiceStatusSchema,
  }),
  version: z.string(),
});

export type HealthResponse = z.infer<typeof HealthResponseSchema>;
