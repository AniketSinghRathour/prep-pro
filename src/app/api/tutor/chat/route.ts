import { NextRequest, NextResponse } from 'next/server';
import {
  getDbConversations,
  createDbConversation,
  saveDbChatMessage,
  deleteDbConversation,
} from '@/core/database/db';

export async function GET() {
  try {
    const conversations = await getDbConversations();
    return NextResponse.json({ conversations });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, title, conversationId, role, content } = body;

    if (action === 'create') {
      const convo = await createDbConversation(title);
      return NextResponse.json({ conversation: convo });
    }

    if (action === 'message') {
      if (!conversationId || !role || !content) {
        return NextResponse.json({ error: 'Missing conversationId, role, or content' }, { status: 400 });
      }
      const message = await saveDbChatMessage(conversationId, role, content);
      return NextResponse.json({ message });
    }

    return NextResponse.json({ error: 'Invalid action. Supported: create, message' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Conversation ID is required' }, { status: 400 });
    }
    await deleteDbConversation(id);
    return NextResponse.json({ success: true, id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
