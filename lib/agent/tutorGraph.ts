import { Annotation, StateGraph, START, END } from '@langchain/langgraph';
import { BaseMessage, HumanMessage, AIMessage, SystemMessage } from '@langchain/core/messages';
import { ChatOpenAI } from '@langchain/openai';
import { searchVectorKnowledge } from '../vector';
import { getDbMemories, addDbMemories } from '../db';
import { openrouterJSON } from '../openrouter';

export interface RetrievedDoc {
  id: string;
  title: string;
  content: string;
  subject?: string;
  similarity: number;
}

// ---------------------------------------------------------------------------
// 1. LangGraph State Definition
// ---------------------------------------------------------------------------

export const TutorAgentState = Annotation.Root({
  // Short-term conversational message history
  messages: Annotation<BaseMessage[]>({
    reducer: (x, y) => y ?? x,
    default: () => [],
  }),
  userId: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => 'default_user',
  }),
  subject: Annotation<string | undefined>({
    reducer: (x, y) => y ?? x,
    default: () => undefined,
  }),
  fileContext: Annotation<string | undefined>({
    reducer: (x, y) => y ?? x,
    default: () => undefined,
  }),
  // Retrieved semantic RAG context from Neon pgvector
  vectorDocs: Annotation<RetrievedDoc[]>({
    reducer: (x, y) => y ?? x,
    default: () => [],
  }),
  // Long-term persistent memories from Neon DB
  longTermMemories: Annotation<string[]>({
    reducer: (x, y) => y ?? x,
    default: () => [],
  }),
  // Dynamic summary of older conversation turns (context window management)
  contextSummary: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => '',
  }),
  // Final response text
  response: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => '',
  }),
  // New student facts extracted for long-term memory
  newExtractedMemories: Annotation<string[]>({
    reducer: (x, y) => y ?? x,
    default: () => [],
  }),
});

export type TutorStateType = typeof TutorAgentState.State;

// ---------------------------------------------------------------------------
// 2. LLM Client Factory (OpenRouter primary, Groq fallback)
// ---------------------------------------------------------------------------

export function getGeminiLLM(temperature = 0.6) {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey || geminiKey.includes('your_')) return null;

  return new ChatOpenAI({
    apiKey: geminiKey,
    model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
    temperature,
    configuration: {
      baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
    },
  });
}

export function getGroqLLM(temperature = 0.6) {
  const groqKey = process.env.GROQ_API_KEY;
  if (!groqKey || groqKey.includes('your_')) return null;

  return new ChatOpenAI({
    apiKey: groqKey,
    model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
    temperature,
    configuration: {
      baseURL: 'https://api.groq.com/openai/v1',
    },
  });
}

export function getOpenRouterLLM(temperature = 0.6) {
  const openrouterKey = process.env.OPENROUTER_API_KEY;
  if (!openrouterKey || openrouterKey.includes('your_')) return null;

  return new ChatOpenAI({
    apiKey: openrouterKey,
    model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3.5-lightning:free',
    temperature,
    configuration: {
      baseURL: 'https://openrouter.ai/api/v1',
      defaultHeaders: {
        'HTTP-Referer': 'https://preppro.app',
        'X-Title': 'PrepPro AI Tutor',
      },
    },
  });
}

/**
 * Returns prioritized LLM clients:
 * 1. Gemini (Latest supported best free model: gemini-3-flash-preview)
 * 2. Groq (Fast high-capacity fallback: openai/gpt-oss-120b)
 * 3. OpenRouter (Tertiary fallback: nvidia/nemotron-3.5-lightning:free)
 */
export function getTutorLLMs(temperature = 0.6): ChatOpenAI[] {
  const list: ChatOpenAI[] = [];

  // Primary: Gemini
  const gemini = getGeminiLLM(temperature);
  if (gemini) list.push(gemini);

  // Fallback: Groq
  const groq = getGroqLLM(temperature);
  if (groq) list.push(groq);

  // Tertiary: OpenRouter
  const or = getOpenRouterLLM(temperature);
  if (or) list.push(or);

  // Default fallback client if no keys configured
  if (list.length === 0) {
    list.push(new ChatOpenAI({
      apiKey: 'dummy_key',
      model: 'gemini-3.5-flash-lite',
      configuration: { baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/' },
    }));
  }

  return list;
}

export function getTutorLLM(temperature = 0.6) {
  return getTutorLLMs(temperature)[0];
}

// ---------------------------------------------------------------------------
// 3. Node 1: Context Retrieval (Neon pgvector RAG + Long-term Memory)
// ---------------------------------------------------------------------------

async function retrieveContextNode(state: TutorStateType): Promise<Partial<TutorStateType>> {
  const lastUserMsg = [...state.messages].reverse().find(m => m._getType() === 'human');
  const query = typeof lastUserMsg?.content === 'string' ? lastUserMsg.content : '';

  let vectorDocs: RetrievedDoc[] = [];
  if (query) {
    try {
      vectorDocs = await searchVectorKnowledge(query, 4, state.subject);
    } catch (err) {
      console.warn('[LangGraph] pgvector retrieval error:', err);
    }
  }

  let longTermMemories: string[] = [];
  try {
    const mems = await getDbMemories(state.userId);
    longTermMemories = mems.map(m => m.fact);
  } catch (err) {
    console.warn('[LangGraph] Memory retrieval error:', err);
  }

  return { vectorDocs, longTermMemories };
}

// ---------------------------------------------------------------------------
// 4. Node 2: Context Window Management & Dialogue Compression
// ---------------------------------------------------------------------------

async function manageContextWindowNode(state: TutorStateType): Promise<Partial<TutorStateType>> {
  const msgs = state.messages;
  const SUMMARY_THRESHOLD = 8;
  const RECENT_KEEP = 4;

  if (msgs.length <= SUMMARY_THRESHOLD) {
    return { contextSummary: '' };
  }

  // Split older messages from recent focal window
  const older = msgs.slice(0, -RECENT_KEEP);
  const textToSummarize = older
    .map(m => `${m._getType() === 'human' ? 'Student' : 'Tutor'}: ${String(m.content).slice(0, 400)}`)
    .join('\n');

  const llms = getTutorLLMs(0.2);
  const summaryPrompt = `Summarize this tutoring discussion concisely in 2-3 sentences. Focus on concepts covered and student problem points:\n\n${textToSummarize.slice(0, 3000)}`;

  for (const llm of llms) {
    try {
      const res = await llm.invoke([new HumanMessage(summaryPrompt)]);
      const summary = typeof res.content === 'string' ? res.content : '';
      return { contextSummary: summary };
    } catch (err: any) {
      console.warn('[LangGraph] Summarization failover notice:', err.message || err);
    }
  }

  // Quick heuristic summary fallback
  const first = older[0]?.content ? String(older[0].content).slice(0, 100) : '';
  const last = older[older.length - 1]?.content ? String(older[older.length - 1].content).slice(0, 100) : '';
  return { contextSummary: `Earlier context: Student asked about "${first}..." and discussed "${last}..."` };
}

// ---------------------------------------------------------------------------
// 5. Node 3: Reason & Generate (Pedagogical Tutor Generation)
// ---------------------------------------------------------------------------

async function reasonAndGenerateNode(state: TutorStateType): Promise<Partial<TutorStateType>> {
  let systemPrompt = `You are an expert AI tutor for Indian students preparing for competitive exams (CBSE, JEE, NEET, UPSC).
Rules:
- Never hallucinate. Use bold for key terms, numbered steps for solutions.
- Give concrete Indian context examples where relevant.
- For math/physics problems, show every step and formula clearly.
- You may respond in Hinglish if the student addresses you in Hindi or Hinglish.
- Insert visual description tags like [IMAGE: detailed description] when a diagram/reaction/flowchart is helpful.`;

  if (state.subject && state.subject !== 'Auto-detect') {
    systemPrompt += `\nFocus Subject: ${state.subject}`;
  }

  // Inject long-term student memory
  if (state.longTermMemories && state.longTermMemories.length > 0) {
    const facts = state.longTermMemories.slice(0, 10).map(f => `- ${f}`).join('\n');
    systemPrompt += `\n\n[Persistent Long-Term Student Memory]:\n${facts}\n(Use these facts to personalize your guidance).`;
  }

  // Inject pgvector RAG retrieved grounding context
  if (state.vectorDocs && state.vectorDocs.length > 0) {
    const passages = state.vectorDocs
      .map(doc => `[Source: ${doc.title} (${Math.round(doc.similarity * 100)}% match)]\n${doc.content}`)
      .join('\n\n---\n\n');
    systemPrompt += `\n\n[pgvector Knowledge Grounding - Neon Database]:\n${passages}\n(Anchor your response using the verified facts above).`;
  }

  // Inject uploaded document context
  if (state.fileContext) {
    systemPrompt += `\n\n[Uploaded Document Context]:\n${state.fileContext.slice(0, 3500)}\n(Reference specific sections when helpful).`;
  }

  // Inject compressed history summary if available
  if (state.contextSummary) {
    systemPrompt += `\n\n[Summary of Prior Dialogue]:\n${state.contextSummary}`;
  }

  const recentMessages = state.messages.slice(-6);
  const promptMessages: BaseMessage[] = [
    new SystemMessage(systemPrompt),
    ...recentMessages,
  ];

  const llms = getTutorLLMs(0.7);
  let lastError: any = null;

  for (const llm of llms) {
    try {
      const result = await llm.invoke(promptMessages);
      const responseText = typeof result.content === 'string' ? result.content : JSON.stringify(result.content);
      return { response: responseText };
    } catch (err: any) {
      console.warn('[LangGraph] Tutor LLM invocation notice, trying fallback provider:', err.message || err);
      lastError = err;
    }
  }

  return {
    response: `I encountered an issue processing your request: ${lastError?.message || 'All LLM providers unavailable'}. Please verify your API keys in .env.local.`,
  };
}

// ---------------------------------------------------------------------------
// 6. Node 4: Continuous Memory Extraction
// ---------------------------------------------------------------------------

async function extractMemoriesNode(state: TutorStateType): Promise<Partial<TutorStateType>> {
  const msgs = state.messages;
  if (msgs.length < 2) return { newExtractedMemories: [] };

  const recentTurns = msgs.slice(-4).map(m =>
    `${m._getType() === 'human' ? 'Student' : 'Tutor'}: ${String(m.content).slice(0, 250)}`
  ).join('\n');

  const extractionPrompt = `Extract key persistent facts about this student from this conversation snippet (e.g., target exam, weak concepts, grade level, learning pace).
Return ONLY a valid JSON array of short strings, e.g. ["Preparing for JEE 2026", "Struggles with Rotational Dynamics"]. If none, return [].

Conversation:
${recentTurns}`;

  const llms = getTutorLLMs(0.1);
  for (const llm of llms) {
    try {
      const res = await llm.invoke([new HumanMessage(extractionPrompt)]);
      const text = typeof res.content === 'string' ? res.content : '';
      const cleaned = text.replace(/```(?:json)?\s*\n?/gi, '').replace(/\n?```\s*$/gi, '').trim();
      const facts = JSON.parse(cleaned);
      if (Array.isArray(facts) && facts.length > 0) {
        await addDbMemories(facts, state.subject, state.userId);
        return { newExtractedMemories: facts };
      }
      return { newExtractedMemories: [] };
    } catch {
      // try next provider
    }
  }

  try {
    const facts = await openrouterJSON<string[]>(
      extractionPrompt,
      'You are a student fact extraction agent. Return ONLY a JSON array.'
    );
    if (Array.isArray(facts) && facts.length > 0) {
      await addDbMemories(facts, state.subject, state.userId);
      return { newExtractedMemories: facts };
    }
  } catch {}

  return { newExtractedMemories: [] };
}

// ---------------------------------------------------------------------------
// 7. Graph Compilation & Export
// ---------------------------------------------------------------------------

const workflow = new StateGraph(TutorAgentState)
  .addNode('retrieve_context', retrieveContextNode)
  .addNode('manage_context_window', manageContextWindowNode)
  .addNode('reason_and_generate', reasonAndGenerateNode)
  .addNode('extract_memories', extractMemoriesNode)
  .addEdge(START, 'retrieve_context')
  .addEdge('retrieve_context', 'manage_context_window')
  .addEdge('manage_context_window', 'reason_and_generate')
  .addEdge('reason_and_generate', 'extract_memories')
  .addEdge('extract_memories', END);

export const tutorAgentGraph = workflow.compile();
