import { NextRequest, NextResponse } from 'next/server';
import { getDbMemories, addDbMemories, deleteDbMemory, clearAllDbMemories } from '@/core/database/db';

export async function GET() {
  try {
    const memories = await getDbMemories();
    return NextResponse.json({ memories });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { facts, subject } = body;
    if (!facts || !Array.isArray(facts)) {
      return NextResponse.json({ error: 'facts must be an array of strings' }, { status: 400 });
    }
    const created = await addDbMemories(facts, subject);
    return NextResponse.json({ memories: created });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const all = searchParams.get('all');

    if (all === 'true') {
      await clearAllDbMemories();
      return NextResponse.json({ success: true, cleared: true });
    }

    if (!id) {
      return NextResponse.json({ error: 'Memory ID is required' }, { status: 400 });
    }
    await deleteDbMemory(id);
    return NextResponse.json({ success: true, id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
