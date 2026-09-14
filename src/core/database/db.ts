import { prisma, isDatabaseAvailable } from './prisma';
import { calculateNextReview, Concept, StudySession } from '@/core/services/store';

// Default initial concepts seeded for new students
export const SEED_CONCEPTS = [
  { id: 'c1', name: "Newton's Laws of Motion", subject: 'Physics', topic: 'Mechanics', notes: 'Inertia, F=ma, Action-Reaction', interval: 4, easeFactor: 2.5, repetitions: 2, quality: 4 },
  { id: 'c2', name: "Carnot Engine & Efficiency", subject: 'Physics', topic: 'Thermodynamics', notes: 'eta = 1 - T2/T1 reversible heat engine', interval: 1, easeFactor: 2.3, repetitions: 1, quality: 3 },
  { id: 'c3', name: "Chemical Equilibrium & Le Chatelier", subject: 'Chemistry', topic: 'Physical Chemistry', notes: 'System responds to counteract applied stress', interval: 6, easeFactor: 2.6, repetitions: 3, quality: 5 },
  { id: 'c4', name: "SN1 vs SN2 Mechanisms", subject: 'Chemistry', topic: 'Organic Chemistry', notes: 'Carbocation intermediate vs backside attack inversion', interval: 2, easeFactor: 2.1, repetitions: 1, quality: 2 },
  { id: 'c5', name: "Integration by Parts & ILATE", subject: 'Mathematics', topic: 'Calculus', notes: 'int(u*v dx) = u*int(v dx) - int(u\' * int(v dx))', interval: 5, easeFactor: 2.4, repetitions: 2, quality: 4 },
  { id: 'c6', name: "Mendelian Genetics & Dihybrid Cross", subject: 'Biology', topic: 'Genetics', notes: '9:3:3:1 phenotypic ratio in F2 generation', interval: 7, easeFactor: 2.7, repetitions: 4, quality: 5 },
];

// Fallback in-memory state if database is initializing
const memoryDb = {
  user: { id: 'default_user', name: 'PrepPro Scholar', targetExam: 'JEE / NEET / CBSE', theme: 'light' },
  concepts: SEED_CONCEPTS.map(c => ({
    ...c,
    userId: 'default_user',
    lastStudied: new Date(Date.now() - 86400000 * 2),
    nextReview: new Date(Date.now() + 86400000 * c.interval),
    createdAt: new Date(),
    updatedAt: new Date(),
  })),
  sessions: [
    { id: 's1', userId: 'default_user', subject: 'Physics', duration: 3600, quality: 5, date: new Date(), createdAt: new Date() },
    { id: 's2', userId: 'default_user', subject: 'Chemistry', duration: 2700, quality: 4, date: new Date(Date.now() - 86400000), createdAt: new Date() },
    { id: 's3', userId: 'default_user', subject: 'Mathematics', duration: 4200, quality: 4, date: new Date(Date.now() - 86400000 * 2), createdAt: new Date() },
  ],
  plans: [] as any[],
  quizzes: [] as any[],
  conversations: [] as any[],
  memories: [
    { id: 'm1', userId: 'default_user', fact: 'Focusing on JEE Advanced prep with emphasis on Physics Mechanics', subject: 'Physics', createdAt: new Date().toISOString() },
    { id: 'm2', userId: 'default_user', fact: 'Needs extra revision on Organic Chemistry reaction mechanisms', subject: 'Chemistry', createdAt: new Date().toISOString() },
  ] as Array<{ id: string; userId: string; fact: string; subject?: string | null; createdAt: string }>,
};

export async function ensureDefaultUser(userId = 'default_user') {
  try {
    await prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        name: 'PrepPro Scholar',
        targetExam: 'JEE / NEET / CBSE',
        theme: 'light',
      },
    });
  } catch (err) {
    // Graceful fallback
  }
}

// ----------------------------------------------------
// CONCEPTS (Spaced Repetition)
// ----------------------------------------------------

export async function getDbConcepts(userId = 'default_user') {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      await ensureDefaultUser(userId);
      const items = await prisma.concept.findMany({
        where: { userId },
        orderBy: { nextReview: 'asc' },
        include: { cardContent: true },
      });
      if (items.length > 0) return items;

      // Seed initial concepts if table is empty
      for (const s of SEED_CONCEPTS) {
        await prisma.concept.create({
          data: {
            id: s.id,
            userId,
            name: s.name,
            subject: s.subject,
            topic: s.topic,
            notes: s.notes,
            interval: s.interval,
            easeFactor: s.easeFactor,
            repetitions: s.repetitions,
            quality: s.quality,
            lastStudied: new Date(Date.now() - 86400000 * 2),
            nextReview: new Date(Date.now() + 86400000 * s.interval),
          },
        });
      }
      return await prisma.concept.findMany({
        where: { userId },
        orderBy: { nextReview: 'asc' },
        include: { cardContent: true },
      });
    } catch (e) {
      console.warn('DB getDbConcepts error, falling back to memory:', e);
    }
  }
  return memoryDb.concepts;
}

export async function createDbConcept(data: {
  userId?: string;
  name: string;
  subject: string;
  topic: string;
  notes?: string;
}) {
  const userId = data.userId || 'default_user';
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      await ensureDefaultUser(userId);
      return await prisma.concept.create({
        data: {
          userId,
          name: data.name,
          subject: data.subject,
          topic: data.topic,
          notes: data.notes || '',
          interval: 1,
          easeFactor: 2.5,
          repetitions: 0,
          quality: 0,
          nextReview: new Date(),
          lastStudied: new Date(),
        },
      });
    } catch (e) {
      console.warn('DB createDbConcept error, using memory fallback:', e);
    }
  }

  const newConcept = {
    id: `concept_${Date.now()}`,
    userId,
    name: data.name,
    subject: data.subject,
    topic: data.topic,
    notes: data.notes || '',
    interval: 1,
    easeFactor: 2.5,
    repetitions: 0,
    quality: 0,
    lastStudied: new Date(),
    nextReview: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  memoryDb.concepts.unshift(newConcept);
  return newConcept;
}

export async function updateDbConceptReview(
  conceptId: string,
  quality: number
) {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      const current = await prisma.concept.findUnique({ where: { id: conceptId } });
      if (current) {
        const updated = calculateNextReview(current as any, quality);
        return await prisma.concept.update({
          where: { id: conceptId },
          data: {
            interval: updated.interval,
            easeFactor: updated.easeFactor,
            repetitions: updated.repetitions,
            quality: updated.quality,
            nextReview: updated.nextReview,
            lastStudied: updated.lastStudied,
          },
        });
      }
    } catch (e) {
      console.warn('DB updateDbConceptReview error, using memory fallback:', e);
    }
  }

  const idx = memoryDb.concepts.findIndex(c => c.id === conceptId);
  if (idx !== -1) {
    const updated = calculateNextReview(memoryDb.concepts[idx] as any, quality);
    memoryDb.concepts[idx] = { ...memoryDb.concepts[idx], ...updated };
    return memoryDb.concepts[idx];
  }
  return null;
}

export async function deleteDbConcept(conceptId: string) {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      return await prisma.concept.delete({ where: { id: conceptId } });
    } catch (e) {
      console.warn('DB deleteDbConcept error, using memory fallback:', e);
    }
  }
  memoryDb.concepts = memoryDb.concepts.filter(c => c.id !== conceptId);
  return { id: conceptId };
}

// ----------------------------------------------------
// SESSIONS (Study Timer & Analytics)
// ----------------------------------------------------

export async function getDbSessions(userId = 'default_user') {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      return await prisma.studySession.findMany({
        where: { userId },
        orderBy: { date: 'desc' },
      });
    } catch (e) {
      console.warn('DB getDbSessions error, using memory fallback:', e);
    }
  }
  return memoryDb.sessions;
}

export async function createDbSession(data: {
  userId?: string;
  subject: string;
  duration: number;
  quality?: number;
  date?: string | Date;
}) {
  const userId = data.userId || 'default_user';
  const sessionDate = data.date ? new Date(data.date) : new Date();

  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      await ensureDefaultUser(userId);
      return await prisma.studySession.create({
        data: {
          userId,
          subject: data.subject,
          duration: data.duration,
          quality: data.quality ?? 4,
          date: sessionDate,
        },
      });
    } catch (e) {
      console.warn('DB createDbSession error, using memory fallback:', e);
    }
  }

  const newSession = {
    id: `sess_${Date.now()}`,
    userId,
    subject: data.subject,
    duration: data.duration,
    quality: data.quality ?? 4,
    date: sessionDate,
    createdAt: new Date(),
  };
  memoryDb.sessions.unshift(newSession);
  return newSession;
}

// ----------------------------------------------------
// LONG-TERM MEMORIES (AI Tutor)
// ----------------------------------------------------

export async function getDbMemories(userId = 'default_user') {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      return await prisma.studentMemory.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      });
    } catch (e) {
      console.warn('DB getDbMemories error, using memory fallback:', e);
    }
  }
  return memoryDb.memories;
}

export async function addDbMemories(facts: string[], subject?: string, userId = 'default_user') {
  const cleanFacts = facts.map(f => f.trim()).filter(Boolean);
  if (cleanFacts.length === 0) return [];

  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      await ensureDefaultUser(userId);
      const created = [];
      for (const fact of cleanFacts) {
        const item = await prisma.studentMemory.create({
          data: { userId, fact, subject: subject || null },
        });
        created.push(item);
      }
      return created;
    } catch (e) {
      console.warn('DB addDbMemories error, using memory fallback:', e);
    }
  }

  const newMemories = cleanFacts.map(fact => ({
    id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    userId,
    fact,
    subject,
    createdAt: new Date().toISOString(),
  }));
  memoryDb.memories.unshift(...newMemories);
  return newMemories;
}

export async function deleteDbMemory(id: string) {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      return await prisma.studentMemory.delete({ where: { id } });
    } catch (e) {
      console.warn('DB deleteDbMemory error, using memory fallback:', e);
    }
  }
  memoryDb.memories = memoryDb.memories.filter(m => m.id !== id);
  return { id };
}

export async function clearAllDbMemories(userId = 'default_user') {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      return await prisma.studentMemory.deleteMany({ where: { userId } });
    } catch (e) {
      console.warn('DB clearAllDbMemories error, using memory fallback:', e);
    }
  }
  memoryDb.memories = [];
  return { count: 0 };
}

// ----------------------------------------------------
// CONVERSATIONS & CHAT (AI Tutor)
// ----------------------------------------------------

export async function getDbConversations(userId = 'default_user') {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      return await prisma.conversation.findMany({
        where: { userId },
        orderBy: { updatedAt: 'desc' },
        include: {
          messages: { orderBy: { createdAt: 'asc' } },
          attachments: true,
        },
      });
    } catch (e) {
      console.warn('DB getDbConversations error, using memory fallback:', e);
    }
  }
  return memoryDb.conversations;
}

export async function createDbConversation(title = 'New Conversation', userId = 'default_user') {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      await ensureDefaultUser(userId);
      return await prisma.conversation.create({
        data: { userId, title },
        include: { messages: true, attachments: true },
      });
    } catch (e) {
      console.warn('DB createDbConversation error, using memory fallback:', e);
    }
  }

  const now = new Date().toISOString();
  const convo = {
    id: `convo_${Date.now()}`,
    userId,
    title,
    messages: [],
    attachments: [],
    createdAt: now,
    updatedAt: now,
  };
  memoryDb.conversations.unshift(convo);
  return convo;
}

export async function saveDbChatMessage(
  conversationId: string,
  role: 'user' | 'assistant',
  content: string
) {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      const msg = await prisma.chatMessage.create({
        data: { conversationId, role, content },
      });
      await prisma.conversation.update({
        where: { id: conversationId },
        data: { updatedAt: new Date() },
      });
      return msg;
    } catch (e) {
      console.warn('DB saveDbChatMessage error, using memory fallback:', e);
    }
  }

  const msg = {
    id: `msg_${Date.now()}`,
    conversationId,
    role,
    content,
    createdAt: new Date().toISOString(),
  };
  const convo = memoryDb.conversations.find(c => c.id === conversationId);
  if (convo) {
    convo.messages.push(msg);
    convo.updatedAt = new Date().toISOString();
  }
  return msg;
}

export async function deleteDbConversation(conversationId: string) {
  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      return await prisma.conversation.delete({ where: { id: conversationId } });
    } catch (e) {
      console.warn('DB deleteDbConversation error, using memory fallback:', e);
    }
  }
  memoryDb.conversations = memoryDb.conversations.filter(c => c.id !== conversationId);
  return { id: conversationId };
}
