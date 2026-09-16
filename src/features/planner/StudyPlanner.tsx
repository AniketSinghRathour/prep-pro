'use client';
import { useState } from 'react';
import { SUBJECTS, fetchConcepts, Concept } from '@/core/services/store';
import { CalendarDays, Loader2, RotateCcw, ChevronDown, Clock, Check, Sparkles, BookOpen, Target } from 'lucide-react';

interface PlanDay {
  day: string;
  date: string;
  sessions: {
    subject: string;
    topic: string;
    duration: number;
    type: string;
    priority: string;
    notes: string;
  }[];
  totalHours: number;
  tip: string;
}

interface PlanWeek {
  week: number;
  theme: string;
  days: PlanDay[];
}

interface Plan {
  overview: string;
  weeklyPlan: PlanWeek[];
  strategies: string[];
  milestones: { week: number; goal: string; checkpoints: string[] }[];
}

const TYPE_COLORS: Record<string, string> = {
  study:    'var(--accent)',
  revision: 'var(--amber)',
  practice: 'var(--emerald)',
  test:     'var(--rose)',
};

const PRIORITY_BADGES: Record<string, { bg: string; color: string; label: string }> = {
  high:   { bg: 'var(--rose-dim)', color: 'var(--rose)', label: 'High Priority' },
  medium: { bg: 'var(--amber-dim)', color: 'var(--amber)', label: 'Normal' },
  low:    { bg: 'var(--emerald-dim)', color: 'var(--emerald)', label: 'Reinforce' },
};

export default function StudyPlanner() {
  const [form, setForm] = useState({
    subjects: [] as string[],
    examDate: '',
    hoursPerDay: '6',
    weakAreas: '',
    completedTopics: '',
  });
  const [plan, setPlan] = useState<Plan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeWeek, setActiveWeek] = useState(0);

  const toggleSubject = (s: string) => setForm(f => ({
    ...f,
    subjects: f.subjects.includes(s) ? f.subjects.filter(x => x !== s) : [...f.subjects, s],
  }));

  const generate = async () => {
    if (!form.subjects.length || !form.examDate) return;
    setLoading(true);
    setError('');

    const concepts = await fetchConcepts();
    const weakConcepts = concepts
      .filter(c => form.subjects.includes(c.subject) && c.quality <= 2)
      .map(c => c.name);

    let combinedWeakAreas = form.weakAreas;
    if (weakConcepts.length > 0) {
      const auto = `Auto-detected weak concepts: ${weakConcepts.join(', ')}. `;
      combinedWeakAreas = combinedWeakAreas ? auto + combinedWeakAreas : auto;
    }

    try {
      const res = await fetch('/api/study/planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, weakAreas: combinedWeakAreas }),
      });
      const data = await res.json();
      if (data.plan) setPlan(data.plan);
      else setError(data.error || 'Failed to generate plan. Please try again.');
    } catch {
      setError('Network error. Check your connection.');
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 'clamp(18px, 4vw, 36px) clamp(12px, 3vw, 28px)', maxWidth: 1040, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 12,
          background: 'var(--emerald-dim)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(16,185,129,0.2)',
        }}>
          <CalendarDays size={24} color="var(--emerald)" strokeWidth={2} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h1 style={{ fontSize: 24, fontFamily: 'Outfit, sans-serif', fontWeight: 700, margin: 0 }}>
              AI Schedule Architect
            </h1>
            <span className="badge badge-green" style={{ fontSize: 11 }}>Cognitive Spaced Pacing</span>
          </div>
          <p style={{ color: 'var(--text-2)', fontSize: 13, marginTop: 3 }}>
            Exam-date backwards planner integrating weak syllabus areas with spaced revision cycles
          </p>
        </div>
      </div>

      {!plan ? (
        <div style={{ maxWidth: 680 }}>
          <div className="card glass-panel" style={{ padding: 'clamp(18px, 3.5vw, 32px)', borderRadius: 16 }}>
            <h3 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 700 }}>
              Configure Exam Timeline &amp; Workload
            </h3>
            <p style={{ color: 'var(--text-2)', fontSize: 13, marginBottom: 24, lineHeight: 1.6 }}>
              Select target exam subjects and daily availability. Your weak concepts recorded during quizzes are automatically prioritized.
            </p>

            {/* Target Subjects Multi-Toggle */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 10, fontWeight: 600 }}>
                Target Syllabus Subjects *
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {SUBJECTS.map(s => {
                  const selected = form.subjects.includes(s);
                  return (
                    <button
                      key={s}
                      onClick={() => toggleSubject(s)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 10,
                        border: `1px solid ${selected ? 'var(--accent)' : 'var(--border)'}`,
                        background: selected ? 'var(--accent-dim)' : 'var(--surface-2)',
                        color: selected ? 'var(--accent-h)' : 'var(--text-2)',
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: selected ? 600 : 500,
                        transition: 'all 0.16s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      {selected && <Check size={13} strokeWidth={2.5} />}
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date and Hours per day */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 18 }}>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 600 }}>
                  Target Exam Date *
                </label>
                <input
                  type="date"
                  className="input"
                  style={{ borderRadius: 10 }}
                  value={form.examDate}
                  onChange={e => setForm({ ...form, examDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 600 }}>
                  Daily Dedicated Study Hours
                </label>
                <select
                  className="input"
                  style={{ borderRadius: 10 }}
                  value={form.hoursPerDay}
                  onChange={e => setForm({ ...form, hoursPerDay: e.target.value })}
                >
                  {['2', '3', '4', '5', '6', '7', '8', '10', '12'].map(h => (
                    <option key={h} value={h}>{h} Hours / Day</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Weak Areas and Completed Topics */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 600 }}>
                High-Friction Weak Areas (Optional)
              </label>
              <input
                className="input"
                style={{ borderRadius: 10 }}
                placeholder="e.g. Rotational Dynamics, Organic Reaction Mechanisms, Coordinate Geometry..."
                value={form.weakAreas}
                onChange={e => setForm({ ...form, weakAreas: e.target.value })}
              />
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 600 }}>
                Already Mastered / Completed Chapters (Optional)
              </label>
              <input
                className="input"
                style={{ borderRadius: 10 }}
                placeholder="e.g. Kinematics, Mole Concept, Basic Trigonometry..."
                value={form.completedTopics}
                onChange={e => setForm({ ...form, completedTopics: e.target.value })}
              />
            </div>

            {error && (
              <p style={{ color: 'var(--rose)', fontSize: 13, marginBottom: 16, margin: '0 0 16px' }}>
                {error}
              </p>
            )}

            <button
              className="btn btn-primary"
              style={{
                width: '100%',
                height: 44,
                justifyContent: 'center',
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 600,
                boxShadow: '0 6px 20px rgba(99,102,241,0.3)',
              }}
              onClick={generate}
              disabled={loading || !form.subjects.length || !form.examDate}
            >
              {loading ? (
                <><Loader2 size={16} className="spin" /> Synthesizing Personalized Curriculum...</>
              ) : (
                <><Sparkles size={16} /> Generate Cognitive Study Plan</>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div>
          {/* Overview Banner */}
          <div className="card glass-panel" style={{
            padding: '24px 28px',
            marginBottom: 24,
            borderRadius: 16,
            borderLeft: '4px solid var(--accent)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 20,
            flexWrap: 'wrap',
          }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <div className="section-label" style={{ color: 'var(--accent-h)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Target size={13} /> High-Level Pedagogical Strategy
              </div>
              <p style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                {plan.overview}
              </p>
            </div>
            <button
              className="btn btn-secondary"
              style={{ flexShrink: 0, borderRadius: 9, gap: 6 }}
              onClick={() => setPlan(null)}
            >
              <RotateCcw size={14} /> Adjust Parameters
            </button>
          </div>

          {/* Strategic Insights Cards */}
          {plan.strategies?.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14, marginBottom: 24 }}>
              {plan.strategies.slice(0, 3).map((strat, i) => (
                <div key={i} className="card" style={{ padding: 20, borderRadius: 14 }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 8,
                    background: 'var(--accent-dim)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 12,
                    fontSize: 13, fontWeight: 700, color: 'var(--accent-h)',
                  }}>
                    0{i + 1}
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.6, margin: 0 }}>
                    {strat}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Week Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {plan.weeklyPlan?.map((w, i) => (
              <button
                key={i}
                className={`tab-btn ${activeWeek === i ? 'active' : ''}`}
                onClick={() => setActiveWeek(i)}
                style={{ borderRadius: 10, padding: '8px 16px', fontSize: 13 }}
              >
                Week {w.week}{w.theme ? `: ${w.theme}` : ''}
              </button>
            ))}
          </div>

          {/* Daily Schedule Breakdown */}
          {plan.weeklyPlan?.[activeWeek] && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {plan.weeklyPlan[activeWeek].days?.map((day, di) => (
                <div key={di} className="card" style={{ padding: 'clamp(16px, 3vw, 22px) clamp(14px, 3vw, 26px)', borderRadius: 16 }}>
                  {/* Day Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--text)' }}>
                        {day.day}
                      </span>
                      <span style={{ color: 'var(--text-3)', marginLeft: 10, fontSize: 13 }}>
                        {day.date}
                      </span>
                    </div>
                    <span className="badge badge-purple" style={{ fontSize: 11.5, fontWeight: 600 }}>
                      <Clock size={12} style={{ marginRight: 4, display: 'inline' }} />
                      {day.totalHours} hrs allocated
                    </span>
                  </div>

                  {/* Sessions Stack */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: day.tip ? 14 : 0 }}>
                    {day.sessions?.map((s, si) => {
                      const prio = PRIORITY_BADGES[s.priority] || PRIORITY_BADGES.medium;
                      return (
                        <div
                          key={si}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '12px 16px',
                            background: 'var(--surface-2)',
                            borderRadius: 12,
                            borderLeft: `4px solid ${TYPE_COLORS[s.type] || 'var(--accent)'}`,
                            gap: 16,
                            flexWrap: 'wrap',
                          }}
                        >
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                              <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>
                                {s.subject}: {s.topic}
                              </span>
                              <span style={{
                                fontSize: 11,
                                padding: '2px 8px',
                                borderRadius: 6,
                                background: prio.bg,
                                color: prio.color,
                                fontWeight: 600,
                              }}>
                                {prio.label}
                              </span>
                            </div>
                            {s.notes && (
                              <p style={{ color: 'var(--text-3)', fontSize: 12, margin: '4px 0 0', lineHeight: 1.4 }}>
                                {s.notes}
                              </p>
                            )}
                          </div>

                          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexShrink: 0 }}>
                            <span style={{
                              fontSize: 12,
                              color: TYPE_COLORS[s.type] || 'var(--accent)',
                              fontWeight: 600,
                              textTransform: 'capitalize',
                            }}>
                              {s.type}
                            </span>
                            <span className="badge badge-muted" style={{ fontSize: 11 }}>
                              {s.duration} min
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Daily Cognitive Tip */}
                  {day.tip && (
                    <div style={{
                      fontSize: 12.5,
                      color: 'var(--text-3)',
                      fontStyle: 'italic',
                      borderTop: '1px solid var(--border)',
                      paddingTop: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}>
                      <Sparkles size={13} color="var(--amber)" />
                      <span>{day.tip}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
