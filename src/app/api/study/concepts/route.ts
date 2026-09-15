import { NextRequest, NextResponse } from 'next/server';
import { getDbConcepts, createDbConcept, updateDbConceptReview, deleteDbConcept } from '@/core/database/db';

export async function GET() {
  try {
    const concepts = await getDbConcepts();
    return NextResponse.json({ concepts });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, subject, topic, notes } = body;
    if (!name || !subject || !topic) {
      return NextResponse.json({ error: 'Name, subject, and topic are required' }, { status: 400 });
    }
    const concept = await createDbConcept({ name, subject, topic, notes });
    return NextResponse.json({ concept });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { conceptId, quality } = body;
    if (!conceptId || typeof quality !== 'number') {
      return NextResponse.json({ error: 'conceptId and quality rating are required' }, { status: 400 });
    }
    const updated = await updateDbConceptReview(conceptId, quality);
    return NextResponse.json({ concept: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Concept ID is required' }, { status: 400 });
    }
    await deleteDbConcept(id);
    return NextResponse.json({ success: true, id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
