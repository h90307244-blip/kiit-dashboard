import type { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

/**
 * Returns a Prisma client only when DATABASE_URL is configured.
 * With no database, every repository transparently uses the JSON store.
 */
export async function getPrisma(): Promise<PrismaClient | null> {
  if (!process.env.DATABASE_URL) return null;

  if (!globalForPrisma.prisma) {
    const { PrismaClient } = await import("@prisma/client");
    globalForPrisma.prisma = new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
    });
  }

  return globalForPrisma.prisma;
}
