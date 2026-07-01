import { PrismaClient } from "@prisma/client";

/**
 * Singleton Prisma client instance.
 * In development, reuse the client across hot reloads to avoid
 * exhausting database connections.
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
