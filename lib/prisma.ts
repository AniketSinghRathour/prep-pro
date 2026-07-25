import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

let isDbReachable: boolean | null = null;
let lastCheckTime = 0;

/**
 * Validates whether the PostgreSQL database is reachable.
 * Cached for 10 seconds to avoid flooding the DB on high frequency requests.
 */
export async function isDatabaseAvailable(): Promise<boolean> {
  const now = Date.now();
  if (isDbReachable !== null && now - lastCheckTime < 10000) {
    return isDbReachable;
  }

  try {
    // Quick probe query
    await prisma.$queryRaw`SELECT 1`;
    isDbReachable = true;
    lastCheckTime = now;
    return true;
  } catch (err) {
    isDbReachable = false;
    lastCheckTime = now;
    return false;
  }
}
