# Services & Infrastructure

## Relational Database & Vector Search
- **PostgreSQL 16 + pgvector** via Prisma 6 ORM
  - Full relational schema for Users, Concepts, StudySessions, StudyPlans, PracticeQuizzes, Conversations, and Memories.
  - Native pgvector cosine distance (`<=>`) embeddings for semantic search & RAG grounding.
  - Local setup via `docker compose up -d` or cloud providers (Neon, Supabase).

## LLM & Intelligence
- **OpenRouter & Stepfun / Groq** - Primary reasoning, tutor dialogue, MCQ generation, and study plan synthesis.
- **Google Gemini API** (gemini-2.5-flash-lite & text-embedding-004) - PDF multimodal extraction and 768-dim vector embeddings.

## Voice & Dubbing
- **ElevenLabs AI Dubbing** - Multi-language speech translation preserving original speaker voice.
- **Web Speech API** - Browser built-in TTS for Hindi/Hinglish audio narration.

## Video Digest
- **youtube-transcript** & YouTube oEmbed - Transcript extraction and lecture notes structuring.

## Spaced Repetition
- **SM-2 Algorithm** - Database-persisted intervals, ease factors, repetition counts, and due-date tracking.

## Environment Setup
Create `.env.local` using `.env.example`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/preppro?schema=public"
OPENROUTER_API_KEY=your_openrouter_api_key
GEMINI_API_KEY=your_gemini_api_key
ELEVENLABS_API_KEY=your_elevenlabs_api_key
```
