import { NextRequest, NextResponse } from 'next/server';
import { searchVectorKnowledge, saveVectorEmbedding } from '../../../lib/vector';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, query, title, content, subject, source, limit } = body;

    if (action === 'index') {
      if (!title || !content) {
        return NextResponse.json({ error: 'Title and content are required to index vector document' }, { status: 400 });
      }
      const result = await saveVectorEmbedding({ title, content, subject, source });
      return NextResponse.json({ success: true, id: result.id });
    }

    // Default: search
    if (!query) {
      return NextResponse.json({ error: 'Query is required for vector search' }, { status: 400 });
    }

    const results = await searchVectorKnowledge(query, limit || 5, subject);
    return NextResponse.json({ results });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
