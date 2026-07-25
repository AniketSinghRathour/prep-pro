import { NextResponse } from 'next/server';
import { isDatabaseAvailable, prisma } from '../../../../lib/prisma';

export async function GET() {
  try {
    const isConnected = await isDatabaseAvailable();
    let pgvectorSupported = false;

    if (isConnected) {
      try {
        const ext: any[] = await prisma.$queryRaw`
          SELECT extname FROM pg_extension WHERE extname = 'vector'
        `;
        pgvectorSupported = ext.length > 0;
      } catch {
        pgvectorSupported = false;
      }
    }

    return NextResponse.json({
      database: isConnected ? 'connected' : 'offline_fallback',
      engine: 'PostgreSQL',
      orm: 'Prisma 6.4.1',
      pgvector: pgvectorSupported ? 'active' : isConnected ? 'extension_not_installed' : 'offline',
      databaseUrlConfigured: Boolean(process.env.DATABASE_URL),
    });
  } catch (error: any) {
    return NextResponse.json({
      database: 'offline_fallback',
      engine: 'PostgreSQL',
      error: error.message,
    });
  }
}
