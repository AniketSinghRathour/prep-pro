/**
 * PrepPro Domain Type Definitions
 * Centralized schema models for concepts, study sessions, conversations, and AI tools.
 */

// ---------------------------------------------------------------------------
// Subjects & Topics
// ---------------------------------------------------------------------------
export type Subject = 'Physics' | 'Chemistry' | 'Mathematics' | 'Biology';

// ---------------------------------------------------------------------------
// Spaced Repetition (SM-2 Algorithm)
// ---------------------------------------------------------------------------
export type QualityScore = 0 | 1 | 2 | 3 | 4 | 5;

export interface Concept {
  id: string;
  name: string;
  subject: string;
  topic: string;
  notes?: string;
  lastStudied: Date;
  nextReview: Date;
  interval: number;
  easeFactor: number;
  repetitions: number;
  quality: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CardContent {
  id?: string;
  conceptId?: string;
  definition: string;
  explanation: string;
  keyPoints: string[];
  formula?: string | null;
  example?: string | null;
  mnemonics?: string | null;
  commonMistakes: string[];
  relatedConcepts: string[];
  ncertRef?: string | null;
}

// ---------------------------------------------------------------------------
// Study Sessions & Analytics
// ---------------------------------------------------------------------------
export interface StudySession {
  id: string;
  subject: string;
  duration: number; // in seconds
  quality?: number;
  date: Date | string;
}

export interface StudyInsight {
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: { priority: string; action: string; reason: string }[];
  studyPattern: string;
  predictedRetention: string;
  nextMilestone: string;
  motivationalMessage: string;
}

// ---------------------------------------------------------------------------
// AI Tutor & Conversations
// ---------------------------------------------------------------------------
export interface ChatMessage {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
  createdAt?: string;
}

export interface ChatAttachment {
  id?: string;
  filename: string;
  text: string;
  pageCount?: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  attachments: ChatAttachment[];
  createdAt: string;
  updatedAt: string;
}

export interface StudentMemoryItem {
  id: string;
  fact: string;
  subject?: string;
  createdAt?: string;
}

export interface ContentSegment {
  type: 'text' | 'code' | 'image-url' | 'math-block';
  content: string;
  language?: string;
  url?: string;
}

// ---------------------------------------------------------------------------
// Study Planner
// ---------------------------------------------------------------------------
export interface PlanSession {
  subject: string;
  topic: string;
  duration: number;
  type: 'study' | 'revision' | 'practice' | 'test';
  priority: 'high' | 'medium' | 'low';
  notes: string;
}

export interface PlanDay {
  day: string;
  date: string;
  sessions: PlanSession[];
  totalHours: number;
  tip: string;
}

export interface PlanWeek {
  week: number;
  theme: string;
  days: PlanDay[];
}

export interface StudyPlan {
  id?: string;
  overview: string;
  weeklyPlan: PlanWeek[];
  strategies: string[];
  milestones: { week: number; goal: string; checkpoints: string[] }[];
}

// ---------------------------------------------------------------------------
// Practice Tests
// ---------------------------------------------------------------------------
export interface PracticeQuestion {
  id: number;
  question: string;
  type: string;
  options?: string[];
  correct: string;
  explanation: string;
  concept: string;
  difficulty: 'easy' | 'medium' | 'hard';
  pyqYear?: string | null;
  hints: string[];
  userAnswer?: string;
  isCorrect?: boolean;
}

export interface PracticeQuizConfig {
  subject: string;
  topic: string;
  difficulty: string;
  questionType: string;
  count: number;
  weakConcepts?: string;
}

// ---------------------------------------------------------------------------
// Multimodal Tools: Video & AutoDub
// ---------------------------------------------------------------------------
export interface VideoStructuredNote {
  section: string;
  timestamp: string;
  content: string;
  keyPoints: string[];
  formulas: string[];
}

export interface VideoConceptMapItem {
  concept: string;
  definition: string;
  examples: string[];
  relatedConcepts: string[];
}

export interface VideoNotes {
  title: string;
  subject: string;
  duration: string;
  summary: string;
  keyTopics: string[];
  conceptMap: VideoConceptMapItem[];
  structuredNotes: VideoStructuredNote[];
  flashcards: { front: string; back: string }[];
  practiceQuestions: string[];
  furtherReading: string[];
  hindiSummary: string;
}

export type DubStatus = 'idle' | 'initiating' | 'dubbing' | 'dubbed' | 'failed';

export interface DubbingJob {
  id: string;
  videoUrl: string;
  targetLanguage: string;
  dubbingId: string;
  status: DubStatus;
  expectedDurationSec?: number;
  audioUrl?: string;
}

// ---------------------------------------------------------------------------
// System Settings & Database Telemetry
// ---------------------------------------------------------------------------
export interface DbTelemetryStatus {
  database: 'connected' | 'offline_fallback' | 'error';
  engine: string;
  orm: string;
  pgvector: string;
  databaseUrlConfigured: boolean;
}
