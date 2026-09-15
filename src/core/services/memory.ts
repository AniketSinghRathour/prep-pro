// Long-term student memory backed by PostgreSQL / Database API (no localStorage)

export interface MemoryItem {
  id: string;
  fact: string;
  subject?: string | null;
  createdAt: string;
}

let cachedMemories: MemoryItem[] = [];

export async function fetchMemories(): Promise<MemoryItem[]> {
  try {
    const res = await fetch('/api/tutor/memories', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      cachedMemories = data.memories || [];
    }
  } catch (err) {
    console.error('fetchMemories error:', err);
  }
  return cachedMemories;
}

export function getCachedMemories(): MemoryItem[] {
  return cachedMemories;
}

export async function addMemories(facts: string[], subject?: string): Promise<MemoryItem[]> {
  const clean = facts.map(f => f.trim()).filter(Boolean);
  if (clean.length === 0) return [];

  try {
    const res = await fetch('/api/tutor/memories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ facts: clean, subject }),
    });
    if (res.ok) {
      const data = await res.json();
      const newItems = data.memories || [];
      cachedMemories = [...newItems, ...cachedMemories];
      return newItems;
    }
  } catch (err) {
    console.error('addMemories error:', err);
  }

  // Graceful fallback
  const fallback = clean.map(fact => ({
    id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    fact,
    subject: subject || null,
    createdAt: new Date().toISOString(),
  }));
  cachedMemories = [...fallback, ...cachedMemories];
  return fallback;
}

export async function deleteMemory(id: string): Promise<void> {
  cachedMemories = cachedMemories.filter(m => m.id !== id);
  try {
    await fetch(`/api/tutor/memories?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch (err) {
    console.error('deleteMemory error:', err);
  }
}

export async function clearAllMemories(): Promise<void> {
  cachedMemories = [];
  try {
    await fetch('/api/tutor/memories?all=true', { method: 'DELETE' });
  } catch (err) {
    console.error('clearAllMemories error:', err);
  }
}

export function formatMemoriesForPrompt(memories: MemoryItem[]): string {
  if (!memories || memories.length === 0) return '';
  const lines = memories.slice(0, 20).map(m => `- ${m.fact}`);
  return `\nKnown facts about this student:\n${lines.join('\n')}`;
}
