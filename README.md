# 🎓 PrepPro — Production AI-Powered Learning Platform

PrepPro is an enterprise-grade, AI-powered study platform engineered for competitive exam students (CBSE, JEE, NEET, UPSC). It combines cognitive learning principles (spaced repetition, adaptive testing) with advanced retrieval-augmented generation (RAG) using **PostgreSQL** and **pgvector** through **Prisma ORM**.

---

## ✨ Core Features

### 🧠 Memory Engine (Spaced Repetition with SM-2)
- Database-persisted **SuperMemo SM-2 Algorithm** calculating optimal review intervals, ease factors, and due dates.
- AI card generation for definitions, formulas, mnemonics, and common misconceptions.
- Real-time tracking of retention curves, upcoming reviews, and subject-level mastery.

### 🤖 Context-Aware AI Tutor & pgvector RAG Grounding
- Intelligent tutor powered by **OpenRouter** and **Gemini**.
- **pgvector Semantic Search:** Automatically indexes notes and uploaded PDFs into 768-dimensional vector embeddings to ground tutoring answers.
- **Persistent Long-Term Student Memory:** Extracts and persists weak topics, exam targets, and learning habits across conversations.
- **Multimodal Document Uploads:** High-accuracy PDF processing with diagram descriptions.

### 🎙️ Auto-Dub & Video Digest
- **ElevenLabs Integration:** Dubs educational YouTube videos into 30+ regional and international languages while cloning the original speaker's tone.
- Structures YouTube transcripts into summarized notes, formulas, and flashcards.

### 📊 Dashboard & Analytics
- Study streaks, session tracking, and GitHub-style activity heatmaps backed by relational database tables.
- Performance insights diagnosing strengths and recommended focus areas.

### 📋 Study Planner & Adaptive Practice Tests
- Adaptive study schedule generator factoring in exam dates, daily available hours, and weak concepts.
- Timed practice tests with PYQ (Previous Year Question) matching and step-by-step solution breakdowns that sync directly back to the Memory Engine.

---

## 🛠️ Technology Stack

- **Framework:** Next.js 16 (React 19, App Router)
- **Database:** Serverless PostgreSQL (Neon) with native `pgvector`
- **ORM:** Prisma 6.4.1
- **Styling:** Curated Vanilla CSS Variables & Modern Glassmorphism Design System
- **Icons:** Lucide React
- **AI Integrations:** OpenRouter API, Google Gemini API, ElevenLabs API

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+ or v20+ recommended)
- A Neon PostgreSQL database with `pgvector` enabled

### 2. Quick Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
# Copy template and add your Neon DATABASE_URL and API keys
cp .env.example .env.local

# 3. Generate Prisma Client & Push Schema to Neon
npx prisma generate
npx prisma db push

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to access the platform.

---

## 🗄️ Database Schema & pgvector Architecture

```
User (1) ──────────< (N) Concept ─────── (1) CardContent
 │
 ├───< (N) StudySession
 ├───< (N) StudyPlan
 ├───< (N) PracticeQuiz ────< (N) PracticeQuestion
 ├───< (N) Conversation ────< (N) ChatMessage
 │                       └──< (N) ChatAttachment
 ├───< (N) StudentMemory
 ├───< (N) VideoDigest
 └───< (N) KnowledgeVector (Unsupported("vector(768)"))
```

---

## 🎨 UI/UX Design

PrepPro implements an adaptive dark/light design system with modern typography, micro-animations, glassmorphic floating widgets, and responsive layouts.

---

## 📝 License

This project is licensed under the MIT License.
