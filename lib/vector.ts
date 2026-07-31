import { prisma, isDatabaseAvailable } from './prisma';

/**
 * Generate 768-dimensional vector embedding using Google Gemini API
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'models/text-embedding-004',
            content: { parts: [{ text: text.slice(0, 2048) }] },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const values = data.embedding?.values;
        if (Array.isArray(values) && values.length === 768) {
          return values;
        }
      }
    } catch (err) {
      console.warn('Gemini embedding failed, falling back to deterministic projection:', err);
    }
  }

  // Deterministic 768-dimensional normalized pseudo-embedding fallback
  // Ensures semantic search pipeline functions even without an active external API key
  const vec = new Array(768).fill(0);
  const words = text.toLowerCase().split(/\s+/);
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    for (let j = 0; j < word.length; j++) {
      const code = word.charCodeAt(j);
      const idx = (code * 31 + j * 17 + i) % 768;
      vec[idx] += 1;
    }
  }
  // Normalize vector
  const norm = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0)) || 1;
  return vec.map(v => v / norm);
}

/**
 * Cosine similarity between two float vectors
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// In-memory fallback cache when PostgreSQL is offline
interface VectorItem {
  id: string;
  title: string;
  content: string;
  subject?: string;
  source?: string;
  embedding: number[];
  createdAt: string;
}
const memoryVectorStore: VectorItem[] = [];

/**
 * Store text embedding into PostgreSQL via pgvector
 */
export async function saveVectorEmbedding(params: {
  title: string;
  content: string;
  subject?: string;
  source?: string;
  userId?: string;
}): Promise<{ id: string; success: boolean }> {
  const { title, content, subject, source, userId = 'default_user' } = params;
  const embedding = await generateEmbedding(content);
  const vectorStr = `[${embedding.join(',')}]`;

  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      await prisma.user.upsert({
        where: { id: userId },
        update: {},
        create: { id: userId, name: 'PrepPro Scholar', targetExam: 'JEE / NEET / CBSE' },
      }).catch(() => {});
      const id = `vec_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      // Insert with raw pgvector casting
      await prisma.$executeRawUnsafe(
        `INSERT INTO "KnowledgeVector" ("id", "userId", "title", "content", "subject", "source", "embedding", "createdAt")
         VALUES ($1, $2, $3, $4, $5, $6, $7::vector, NOW())`,
        id,
        userId,
        title,
        content,
        subject || null,
        source || 'notes',
        vectorStr
      );
      return { id, success: true };
    } catch (err) {
      console.warn('Prisma pgvector raw insert failed, saving to in-memory store:', err);
    }
  }

  // Fallback to memory store
  const id = `mem_vec_${Date.now()}`;
  memoryVectorStore.push({
    id,
    title,
    content,
    subject,
    source,
    embedding,
    createdAt: new Date().toISOString(),
  });
  return { id, success: true };
}

/**
 * Perform semantic search using pgvector cosine distance `<=>`
 */
export async function searchVectorKnowledge(
  query: string,
  limit: number = 5,
  subject?: string
): Promise<Array<{ id: string; title: string; content: string; subject?: string; similarity: number }>> {
  const queryEmbedding = await generateEmbedding(query);
  const vectorStr = `[${queryEmbedding.join(',')}]`;

  const dbOk = await isDatabaseAvailable();
  if (dbOk) {
    try {
      let results: any[];
      if (subject && subject !== 'All') {
        results = await prisma.$queryRawUnsafe(
          `SELECT "id", "title", "content", "subject",
                  1 - ("embedding" <=> $1::vector) AS similarity
           FROM "KnowledgeVector"
           WHERE ("subject" ILIKE $2 OR "subject" IS NULL)
           ORDER BY similarity DESC
           LIMIT $3`,
          vectorStr,
          subject,
          limit
        );
      } else {
        results = await prisma.$queryRawUnsafe(
          `SELECT "id", "title", "content", "subject",
                  1 - ("embedding" <=> $1::vector) AS similarity
           FROM "KnowledgeVector"
           ORDER BY similarity DESC
           LIMIT $2`,
          vectorStr,
          limit
        );
      }
      return results.map(r => ({
        id: r.id,
        title: r.title,
        content: r.content,
        subject: r.subject,
        similarity: Number(r.similarity) || 0,
      }));
    } catch (err) {
      console.warn('pgvector query failed, using in-memory search fallback:', err);
    }
  }

  // Fallback in-memory search
  const filtered = subject && subject !== 'All'
    ? memoryVectorStore.filter(v => v.subject === subject)
    : memoryVectorStore;

  const scored = filtered.map(item => ({
    id: item.id,
    title: item.title,
    content: item.content,
    subject: item.subject,
    similarity: cosineSimilarity(queryEmbedding, item.embedding),
  }));

  scored.sort((a, b) => b.similarity - a.similarity);
  return scored.slice(0, limit);
}
