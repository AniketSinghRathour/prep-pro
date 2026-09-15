export interface Concept {
  id: string;
  name: string;       // human-readable concept name
  subject: string;
  topic: string;
  notes?: string;
  lastStudied: Date;
  nextReview: Date;
  interval: number;
  easeFactor: number;
  repetitions: number;
  quality: number;
}

export interface StudySession {
  id: string;
  subject: string;
  duration: number; // in seconds
  quality?: number;
  date: Date | string;
}

// SM-2 Spaced Repetition Algorithm
export function calculateNextReview(concept: Concept, quality: number): Concept {
  let { interval, easeFactor, repetitions } = concept;
  if (quality < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  }
  easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + interval);
  return {
    ...concept,
    interval,
    easeFactor,
    repetitions,
    quality,
    nextReview,
    lastStudied: new Date(),
  };
}

// ---------------------------------------------------------------------------
// Database API Accessors (replaces browser localStorage with PostgreSQL DB)
// ---------------------------------------------------------------------------

export async function fetchConcepts(): Promise<Concept[]> {
  try {
    const res = await fetch('/api/study/concepts', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch concepts');
    const data = await res.json();
    return (data.concepts || []).map((c: any) => ({
      ...c,
      lastStudied: new Date(c.lastStudied),
      nextReview: new Date(c.nextReview),
    }));
  } catch (err) {
    console.error('fetchConcepts error:', err);
    return [];
  }
}

export async function createConcept(input: {
  name: string;
  subject: string;
  topic: string;
  notes?: string;
}): Promise<Concept | null> {
  try {
    const res = await fetch('/api/study/concepts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error('Failed to create concept');
    const data = await res.json();
    return {
      ...data.concept,
      lastStudied: new Date(data.concept.lastStudied),
      nextReview: new Date(data.concept.nextReview),
    };
  } catch (err) {
    console.error('createConcept error:', err);
    return null;
  }
}

export async function updateConceptReview(
  conceptId: string,
  quality: number
): Promise<Concept | null> {
  try {
    const res = await fetch('/api/study/concepts', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conceptId, quality }),
    });
    if (!res.ok) throw new Error('Failed to update review');
    const data = await res.json();
    return {
      ...data.concept,
      lastStudied: new Date(data.concept.lastStudied),
      nextReview: new Date(data.concept.nextReview),
    };
  } catch (err) {
    console.error('updateConceptReview error:', err);
    return null;
  }
}

export async function deleteConcept(conceptId: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/study/concepts?id=${encodeURIComponent(conceptId)}`, {
      method: 'DELETE',
    });
    return res.ok;
  } catch (err) {
    console.error('deleteConcept error:', err);
    return false;
  }
}

export async function fetchSessions(): Promise<StudySession[]> {
  try {
    const res = await fetch('/api/study/sessions', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch sessions');
    const data = await res.json();
    return (data.sessions || []).map((s: any) => ({
      ...s,
      date: new Date(s.date),
    }));
  } catch (err) {
    console.error('fetchSessions error:', err);
    return [];
  }
}

export async function recordSession(session: {
  subject: string;
  duration: number;
  quality?: number;
  date?: string | Date;
}): Promise<StudySession | null> {
  try {
    const res = await fetch('/api/study/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(session),
    });
    if (!res.ok) throw new Error('Failed to record session');
    const data = await res.json();
    return {
      ...data.session,
      date: new Date(data.session.date),
    };
  } catch (err) {
    console.error('recordSession error:', err);
    return null;
  }
}

export const SUBJECTS = [
  'Physics',
  'Chemistry',
  'Mathematics',
  'Biology',
  'History',
  'Geography',
  'English',
  'Computer Science',
  'Economics',
];

export const TOPICS: Record<string, string[]> = {
  Physics: ['Mechanics', 'Thermodynamics', 'Electrostatics', 'Magnetism', 'Optics', 'Modern Physics', 'Waves & Sound'],
  Chemistry: ['Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Electrochemistry', 'Chemical Kinetics'],
  Mathematics: ['Algebra', 'Calculus', 'Coordinate Geometry', 'Trigonometry', 'Probability & Statistics', 'Vectors', 'Complex Numbers'],
  Biology: ['Cell Biology', 'Genetics', 'Ecology', 'Human Physiology', 'Plant Biology', 'Evolution', 'Biotechnology'],
  History: ['Ancient India', 'Medieval India', 'Modern India', 'World History', 'Indian Independence'],
  Geography: ['Physical Geography', 'Human Geography', 'Indian Geography', 'World Geography', 'Climatology'],
  English: ['Grammar', 'Literature', 'Writing Skills', 'Reading Comprehension', 'Vocabulary'],
  'Computer Science': ['Programming Fundamentals', 'Data Structures', 'Algorithms', 'Database Management', 'Networking', 'OOP'],
  Economics: ['Microeconomics', 'Macroeconomics', 'Indian Economy', 'Statistics', 'Development Economics'],
};
