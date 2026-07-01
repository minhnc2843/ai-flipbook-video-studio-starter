import { describe, it, expect } from "vitest";
import { HealthResponseSchema } from "./health.js";

describe("HealthResponseSchema", () => {
  it("accepts a valid health response", () => {
    const valid = {
      status: "ok",
      timestamp: new Date().toISOString(),
      services: {
        database: "ok",
        storage: "ok",
      },
      version: "0.1.0",
    };

    const result = HealthResponseSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it("rejects a response with an invalid service status", () => {
    const invalid = {
      status: "ok",
      timestamp: new Date().toISOString(),
      services: {
        database: "broken", // not a valid ServiceStatus
        storage: "ok",
      },
      version: "0.1.0",
    };

    const result = HealthResponseSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("rejects a response missing required fields", () => {
    const incomplete = {
      status: "ok",
    };

    const result = HealthResponseSchema.safeParse(incomplete);
    expect(result.success).toBe(false);
  });

  it("accepts all valid service statuses", () => {
    for (const status of ["ok", "degraded", "unavailable"] as const) {
      const response = {
        status,
        timestamp: new Date().toISOString(),
        services: {
          database: status,
          storage: status,
        },
        version: "0.1.0",
      };

      const result = HealthResponseSchema.safeParse(response);
      expect(result.success).toBe(true);
    }
  });
});
