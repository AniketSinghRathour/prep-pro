import { NextRequest, NextResponse } from 'next/server';
import { getDbSessions, createDbSession } from '@/core/database/db';

export async function GET() {
  try {
    const sessions = await getDbSessions();
    return NextResponse.json({ sessions });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { subject, duration, quality, date } = body;
    if (!subject || typeof duration !== 'number') {
      return NextResponse.json({ error: 'Subject and duration are required' }, { status: 400 });
    }
    const session = await createDbSession({ subject, duration, quality, date });
    return NextResponse.json({ session });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
