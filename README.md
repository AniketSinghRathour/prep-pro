# 🎓 PrepPro — AI-Powered Learning Platform

PrepPro is a comprehensive, AI-powered learning platform engineered for competitive exam preparation (CBSE, JEE, NEET, UPSC). It combines cognitive science (SuperMemo SM-2 spaced repetition, active recall) with retrieval-augmented generation (RAG) powered by **PostgreSQL**, **pgvector**, and **LangGraph**.

---

## ✨ Core Features

### 🧠 Memory Engine (Spaced Repetition with SM-2)
- **SuperMemo SM-2 Algorithm:** Mathematically calculates optimal review intervals, repetition counts, and ease factors based on recall quality (0–5).
- **AI Card Generation:** Automatically extracts definitions, key formulas, mnemonics, and common pitfalls directly from topics or syllabus notes.
- **Retention Tracking:** Tracks memory retention curves, upcoming review schedules, and subject-level mastery in real time.

### 🤖 Context-Aware AI Tutor & pgvector RAG
- **LangGraph StateGraph Workflow:** Multi-step reasoning loops orchestrating conversational dialogue, memory extraction, and vector retrieval.
- **pgvector Semantic Search:** Chunks and indexes syllabus documents and uploaded PDFs into 768-dimensional dense vector embeddings queried via cosine similarity.
- **Persistent Student Memory:** Automatically detects and saves student weaknesses, exam targets, and learning habits across sessions for personalized tutoring.
- **Multimodal Document Uploads:** Ingests PDFs and text documents for grounded syllabus Q&A.

### 📝 Practice Arena & PYQ Diagnostics
- **Adaptive Test Generator:** Generates topic-wise authentic exam questions (MCQ, short answer, numerical) calibrated to difficulty levels.
- **NCERT Grounded Hints & Derivations:** Step-by-step solution derivations, trap analysis, and conceptual clues.
- **Automated Review Sync:** Incorrect diagnostic questions automatically feed back into the student's Spaced Repetition queue for scheduled review.

### 📅 AI Study Planner & Analytics
- **Backwards Exam-Date Pacing:** Dynamically builds weekly study timetables backwards from target exam milestones and daily available hours.
- **Study Heatmap & Metrics:** GitHub-style 13-week study activity visualization, session time logging, active streaks, and subject progress tracking.

### 🎙️ Video Digest & Auto-Dub
- **Lecture Notes Extraction:** Converts YouTube video lecture transcripts into structured summaries, key takeaways, and flashcards.
- **Voice-Cloning Neural Dubbing:** Integrates with ElevenLabs to translate and dub lectures into 30+ languages while preserving the original speaker's vocal characteristics.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (React 19, Turbopack, App Router) |
| **Authentication** | [Clerk](https://clerk.com/) (Google OAuth, Email/Password, Session Management) |
| **Database** | [Neon](https://neon.tech/) Serverless PostgreSQL with native `pgvector` |
| **ORM** | [Prisma 6](https://www.prisma.io/) |
| **Agent & RAG** | [LangGraph](https://langchain-ai.github.io/langgraphjs/) & LangChain (`@langchain/google-genai`, `@langchain/groq`) |
| **AI Models** | Google Gemini (`gemini-3.5-flash-lite`, `text-embedding-004`), Groq fallback, OpenRouter |
| **Audio & Dubbing** | [ElevenLabs API](https://elevenlabs.io/) & Web Speech API |
| **Icons & Charts** | [Lucide React](https://lucide.dev/), Recharts |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js:** `v18.17+` (v20+ recommended)
- **Package Manager:** `npm` (comes with Node.js)
- **Database:** A [Neon PostgreSQL](https://neon.tech) database instance with `pgvector` support

---

### 1. Clone the Repository

```bash
git clone https://github.com/AniketSinghRathour/prep-pro.git
cd prep-pro
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create your local environment file by copying the example template:

```bash
cp .env.example .env.local
```

Populate the required credentials in `.env.local`:

```env
# Database (Neon Serverless PostgreSQL with pgvector)
DATABASE_URL="postgresql://user:password@endpoint-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require"
DIRECT_URL="postgresql://user:password@endpoint.us-east-2.aws.neon.tech/neondb?sslmode=require"

# Authentication (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# AI Inference (Google Gemini, Groq, or OpenRouter)
GEMINI_API_KEY=your_gemini_api_key_here
GROQ_API_KEY=your_groq_api_key_here
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Video Dubbing (ElevenLabs - Optional)
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```



### 4. Initialize Database & Push Schema

Generate the Prisma client and push the schema definitions along with the `vector` extension to your PostgreSQL instance:

```bash
# Generate Prisma Client
npx prisma generate

# Push models and pgvector extension to database
npx prisma db push
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

### 📦 Production Build

To validate and run the production build:

```bash
npm run build
npm run start
```

---

## 📡 Core API Reference

| Route | Method | Description |
| :--- | :--- | :--- |
| `/api/tutor` | `POST` | LangGraph multi-step tutoring loop with streaming response |
| `/api/tutor/chat` | `GET` / `POST` / `DELETE` | List, save, and delete chat conversations |
| `/api/tutor/upload` | `POST` | Ingests PDF/text files and indexes into `pgvector` |
| `/api/tutor/vector` | `POST` | Cosine similarity semantic search over indexed syllabus chunks |
| `/api/tutor/memory` | `POST` | Automatic extraction of student learning habits & weak concepts |
| `/api/study/concepts` | `GET` / `POST` / `PUT` / `DELETE` | CRUD for SM-2 spaced repetition concept cards |
| `/api/study/card` | `POST` | AI generation of definition, formula, and explanation cards |
| `/api/study/sessions` | `GET` / `POST` | Log and retrieve study timer sessions |
| `/api/study/planner` | `POST` | Generates backwards exam-paced weekly study schedules |
| `/api/study/practice` | `POST` | Diagnostic PYQ practice question generator |
| `/api/media/video` | `POST` | Parses YouTube transcripts into structured notes & flashcards |
| `/api/media/dub/translate` | `POST` | Triggers ElevenLabs neural voice dubbing pipeline |

---

## 📝 License

This project is licensed under the [MIT License](LICENSE).