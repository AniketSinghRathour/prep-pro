import { NextRequest, NextResponse } from 'next/server';
import { HumanMessage, AIMessage, BaseMessage } from '@langchain/core/messages';
import { tutorAgentGraph } from '@/features/tutor/agent/tutorGraph';
import { openrouter } from '@/core/ai/openrouter';

export async function POST(req: NextRequest) {
  try {
    const { messages, subject, fileContext, userId, conversationId } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    // Convert raw message objects into LangChain BaseMessage instances
    const lcMessages: BaseMessage[] = messages.map((m: any) => {
      const content = typeof m.content === 'string' ? m.content : JSON.stringify(m.content);
      return m.role === 'user' ? new HumanMessage(content) : new AIMessage(content);
    });

    try {
      // Execute the LangGraph Agent workflow with native thread persistence
      const threadId = conversationId || (userId ? `user_${userId}` : 'default_thread');
      const result = await tutorAgentGraph.invoke(
        {
          messages: lcMessages,
          subject: subject !== 'Auto-detect' ? subject : undefined,
          fileContext: fileContext || undefined,
          userId: userId || 'default_user',
        },
        {
          configurable: { thread_id: threadId },
        }
      );

      return NextResponse.json({
        reply: result.response,
        vectorDocs: result.vectorDocs || [],
        memories: result.longTermMemories || [],
        newMemories: result.newExtractedMemories || [],
      });
    } catch (graphError: any) {
      console.warn('LangGraph invocation notice, falling back to direct OpenRouter:', graphError);
      // Resilient fallback
      const lastMsg = messages[messages.length - 1]?.content || '';
      const reply = await openrouter(lastMsg, 'You are an expert AI tutor for competitive exam students (CBSE, JEE, NEET).');
      return NextResponse.json({ reply });
    }
  } catch (e: any) {
    console.error('Tutor route error:', e);
    return NextResponse.json({ error: e.message || 'Failed to process tutoring request' }, { status: 500 });
  }
}
