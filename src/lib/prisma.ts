import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const client = new PrismaClient({
    log: [
      { emit: 'event', level: 'error' },
      { emit: 'stdout', level: 'warn' },
    ],
  });

  // Handle benign serverless pool connection closures gracefully:
  // Neon's PgBouncer pooler automatically terminates idle TCP sockets after 10-15s of inactivity.
  // When Prisma detects the closed socket, it emits an internal 'Closed, cause: None' notification.
  // Prisma reconnects transparently on the next query.
  (client as any).$on('error', (e: { message?: string }) => {
    if (e.message?.includes('Closed, cause: None') || e.message?.includes('Connection closed')) {
      // Benign remote socket close by Neon PgBouncer
      return;
    }
    console.error('[Prisma Error]:', e.message);
  });

  return client;
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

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
