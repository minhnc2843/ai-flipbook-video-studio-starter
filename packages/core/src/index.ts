/**
 * @flipbook/core — Domain types, validation schemas, and business rules.
 *
 * Phase 1: Only health-related schemas are exported.
 * Domain models (Channel, Project, Scene, etc.) will be added in later phases.
 */

export { HealthResponseSchema, type HealthResponse, type ServiceStatus } from "./health.js";
