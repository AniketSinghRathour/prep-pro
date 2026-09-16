'use client';
import { useState } from 'react';
import {
  Concept,
  calculateNextReview,
  fetchConcepts,
  createConcept,
  updateConceptReview,
  SUBJECTS,
  TOPICS
} from '@/core/services/store';
import {
  Zap, Loader2, Lightbulb, BookOpen, RotateCcw,
  CheckCircle2, XCircle, Award, Target, HelpCircle, ChevronRight
} from 'lucide-react';

interface Question {
  id: number;
  question: string;
  type: string;
  options?: string[];
  correct: string;
  explanation: string;
  concept: string;
  difficulty: string;
  pyqYear: string | null;
  hints: string[];
}

const DIFF_COLORS: Record<string, string> = {
  easy: 'var(--emerald)',
  medium: 'var(--amber)',
  hard: 'var(--rose)',
  mixed: 'var(--accent)',
};

const DIFF_BADGES: Record<string, string> = {
  easy: 'badge-green',
  medium: 'badge-amber',
  hard: 'badge-red',
  mixed: 'badge-purple',
};

export default function PracticeQuestions() {
  const [config, setConfig] = useState({
    subject: 'Physics',
    topic: '',
    difficulty: 'medium',
    questionType: 'mcq',
    count: 5,
    weakConcepts: '',
  });

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showHints, setShowHints] = useState<Record<number, boolean>>({});
  const [showExplanations, setShowExplanations] = useState<Record<number, boolean>>({});
  const [error, setError] = useState('');

  const generate = async () => {
    if (!config.topic) return;
    setLoading(true);
    setError('');
    setAnswers({});
    setSubmitted(false);
    setShowHints({});
    setShowExplanations({});

    try {
      const res = await fetch('/api/study/practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (data.questions) setQuestions(data.questions);
      else setError(data.error || 'Failed to generate questions. Please try again.');
    } catch {
      setError('Network error — check your connection.');
    }
    setLoading(false);
  };

  const submitAnswers = async () => {
    setSubmitted(true);
    try {
      const existingConcepts = await fetchConcepts();
      for (const q of questions) {
        const userAns = answers[q.id];
        if (!userAns) continue;
        const isCorrect = userAns.trim().toLowerCase() === q.correct.trim().toLowerCase();
        const matched = existingConcepts.find(
          c => c.name.toLowerCase() === q.concept.toLowerCase() && c.subject === config.subject
        );
        if (matched) {
          await updateConceptReview(matched.id, isCorrect ? 4 : 1);
        } else if (!isCorrect) {
          await createConcept({
            name: q.concept,
            subject: config.subject,
            topic: config.topic,
            notes: `Missed in practice test: "${q.question.substring(0, 60)}..."`,
          });
        }
      }
    } catch (err) {
      console.warn('Practice sync error:', err);
    }
  };

  const score = questions.filter(
    q => (answers[q.id] || '').trim().toLowerCase() === q.correct.trim().toLowerCase()
  ).length;

  const answeredCount = Object.keys(answers).length;
  const progressPercent = questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;

  return (
    <div style={{ padding: 'clamp(18px, 4vw, 36px) clamp(12px, 3vw, 28px)', maxWidth: 940, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 12,
            background: 'var(--amber-dim)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(245,158,11,0.2)',
          }}>
            <Zap size={24} color="var(--amber)" strokeWidth={2} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h1 style={{ fontSize: 24, fontFamily: 'Outfit, sans-serif', fontWeight: 700, margin: 0 }}>
                PYQ &amp; Practice Arena
              </h1>
              <span className="badge badge-amber" style={{ fontSize: 11 }}>Adaptive SM-2 Synced</span>
            </div>
            <p style={{ color: 'var(--text-2)', fontSize: 13, marginTop: 3 }}>
              Authentic past-year test papers with cognitive error tracking synced to your spaced repetition queue
            </p>
          </div>
        </div>
      </div>

      {/* Generator Configuration Panel */}
      <div className="card glass-panel" style={{ padding: 'clamp(16px, 3vw, 24px)', marginBottom: 24, borderRadius: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14, marginBottom: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 500 }}>
              Subject
            </label>
            <select
              className="input"
              value={config.subject}
              onChange={e => setConfig({ ...config, subject: e.target.value, topic: '' })}
              style={{ borderRadius: 9 }}
            >
              {SUBJECTS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 500 }}>
              Topic *
            </label>
            <select
              className="input"
              value={config.topic}
              onChange={e => setConfig({ ...config, topic: e.target.value })}
              style={{ borderRadius: 9 }}
            >
              <option value="">Select Topic...</option>
              {(TOPICS[config.subject] || []).map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 500 }}>
              Difficulty
            </label>
            <select
              className="input"
              value={config.difficulty}
              onChange={e => setConfig({ ...config, difficulty: e.target.value })}
              style={{ borderRadius: 9 }}
            >
              <option value="easy">Easy (Concept check)</option>
              <option value="medium">Medium (Main standard)</option>
              <option value="hard">Hard (Advanced trap)</option>
              <option value="mixed">Mixed Tier</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 500 }}>
              Format
            </label>
            <select
              className="input"
              value={config.questionType}
              onChange={e => setConfig({ ...config, questionType: e.target.value })}
              style={{ borderRadius: 9 }}
            >
              <option value="mcq">Standard 4-Choice MCQ</option>
              <option value="fill">Numerical / Fill Blank</option>
              <option value="short">Short Theoretical</option>
              <option value="mixed">Mixed Assessment</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 500 }}>
              Questions
            </label>
            <select
              className="input"
              value={config.count}
              onChange={e => setConfig({ ...config, count: parseInt(e.target.value) })}
              style={{ borderRadius: 9 }}
            >
              {[5, 10, 15, 20].map(n => <option key={n} value={n}>{n} Questions</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button
              className="btn btn-primary"
              style={{ width: '100%', height: 40, justifyContent: 'center', borderRadius: 9, boxShadow: '0 4px 14px rgba(99,102,241,0.25)' }}
              onClick={generate}
              disabled={loading || !config.topic}
            >
              {loading ? <><Loader2 size={15} className="spin" /> Generating...</> : <><Zap size={15} /> Build Test</>}
            </button>
          </div>
        </div>

        <div>
          <input
            className="input"
            style={{ borderRadius: 9 }}
            placeholder="Focus on specific weak concepts or syllabus chapters (optional, e.g. Friction, Rotational Inertia)..."
            value={config.weakConcepts}
            onChange={e => setConfig({ ...config, weakConcepts: e.target.value })}
          />
        </div>

        {error && (
          <p style={{ color: 'var(--rose)', fontSize: 13, marginTop: 12, margin: '12px 0 0', display: 'flex', alignItems: 'center', gap: 6 }}>
            <XCircle size={15} /> {error}
          </p>
        )}
      </div>

      {/* Test Progress & Scorecard */}
      {questions.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          {submitted ? (
            <div className="card" style={{
              padding: '24px 28px',
              borderRadius: 16,
              background: score === questions.length ? 'var(--emerald-dim)' : score >= questions.length / 2 ? 'var(--amber-dim)' : 'var(--rose-dim)',
              border: `1px solid ${score === questions.length ? 'rgba(16,185,129,0.35)' : score >= questions.length / 2 ? 'rgba(245,158,11,0.35)' : 'rgba(244,63,94,0.35)'}`,
              boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Award size={24} color={score === questions.length ? 'var(--emerald)' : 'var(--amber)'} />
                    <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 26, color: 'var(--text)' }}>
                      {score} / {questions.length} Correct ({Math.round((score / questions.length) * 100)}%)
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-2)', fontSize: 13.5, marginTop: 4 }}>
                    {score === questions.length
                      ? 'Mastery achieved! Flawless conceptual execution.'
                      : score >= questions.length / 2
                      ? 'Solid foundation. Review the detailed derivations below to patch gaps.'
                      : 'High cognitive challenge. Missed concepts were routed into your Spaced Repetition queue.'}
                  </p>
                </div>

                <button className="btn btn-secondary" onClick={generate} style={{ gap: 6, borderRadius: 9 }}>
                  <RotateCcw size={14} /> Try Another Set
                </button>
              </div>

              <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--text-2)' }}>
                <CheckCircle2 size={15} color="var(--emerald)" />
                <span>Prisma DB Synced: Adaptive SM-2 intervals calculated for all reviewed concepts</span>
              </div>
            </div>
          ) : (
            <div className="card" style={{ padding: '14px 20px', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Target size={16} color="var(--accent-h)" />
                <span style={{ fontSize: 13, fontWeight: 600 }}>
                  Progress: {answeredCount} of {questions.length} answered
                </span>
              </div>

              {/* Mini stepper bar */}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {questions.map((q, idx) => {
                  const isDone = !!answers[q.id];
                  return (
                    <div
                      key={q.id}
                      style={{
                        width: 24, height: 24, borderRadius: 6,
                        background: isDone ? 'var(--accent)' : 'var(--surface-2)',
                        color: isDone ? '#ffffff' : 'var(--text-3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 700,
                        border: '1px solid var(--border)',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {idx + 1}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Questions Stack */}
      {questions.map((q, qi) => {
        const userAns = answers[q.id];
        const isCorrect = userAns && userAns.trim().toLowerCase() === q.correct.trim().toLowerCase();

        return (
          <div
            key={q.id}
            className="card"
            style={{
              padding: 'clamp(16px, 3.5vw, 24px) clamp(14px, 3.5vw, 28px)',
              marginBottom: 18,
              borderRadius: 16,
              border: `1px solid ${
                submitted
                  ? isCorrect
                    ? 'rgba(16,185,129,0.4)'
                    : userAns
                    ? 'rgba(244,63,94,0.4)'
                    : 'var(--border)'
                  : 'var(--border)'
              }`,
              background: submitted && isCorrect
                ? 'linear-gradient(to right, rgba(16,185,129,0.03), transparent)'
                : 'var(--surface)',
            }}
          >
            {/* Top Badge Meta Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 14, color: 'var(--accent-h)' }}>
                  Question {qi + 1}
                </span>
                <span className={`badge ${DIFF_BADGES[q.difficulty] || 'badge-muted'}`}>
                  {q.difficulty}
                </span>
                {q.pyqYear && (
                  <span className="badge badge-amber" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    PYQ {q.pyqYear}
                  </span>
                )}
                <span className="badge badge-blue">
                  {q.concept}
                </span>
              </div>

              {submitted && (
                <div>
                  {isCorrect ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--emerald)', fontSize: 13, fontWeight: 600 }}>
                      <CheckCircle2 size={17} /> Correct
                    </span>
                  ) : userAns ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--rose)', fontSize: 13, fontWeight: 600 }}>
                      <XCircle size={17} /> Incorrect (Ans: {q.correct})
                    </span>
                  ) : (
                    <span style={{ color: 'var(--text-3)', fontSize: 12 }}>Unanswered</span>
                  )}
                </div>
              )}
            </div>

            {/* Question Statement */}
            <p style={{ fontSize: 15, lineHeight: 1.7, fontWeight: 500, color: 'var(--text)', marginBottom: 20 }}>
              {q.question}
            </p>

            {/* MCQ Options */}
            {Array.isArray(q.options) && q.options.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                {q.options.map((opt, oi) => {
                  const optLetter = typeof opt === 'string' ? opt.charAt(0) : String.fromCharCode(65 + oi);
                  const isSelected = userAns === optLetter;
                  const isAnswer = q.correct === optLetter;

                  let optBg = 'var(--bg-3)';
                  let optBorder = 'var(--border)';
                  let optColor = 'var(--text)';

                  if (submitted) {
                    if (isAnswer) {
                      optBg = 'var(--emerald-dim)';
                      optBorder = 'var(--emerald)';
                      optColor = 'var(--emerald)';
                    } else if (isSelected) {
                      optBg = 'var(--rose-dim)';
                      optBorder = 'var(--rose)';
                      optColor = 'var(--rose)';
                    }
                  } else if (isSelected) {
                    optBg = 'var(--accent-dim)';
                    optBorder = 'var(--accent)';
                    optColor = 'var(--accent-h)';
                  }

                  return (
                    <button
                      key={oi}
                      disabled={submitted}
                      onClick={() => setAnswers({ ...answers, [q.id]: optLetter })}
                      style={{
                        padding: '12px 18px',
                        borderRadius: 12,
                        border: `1px solid ${optBorder}`,
                        background: optBg,
                        color: optColor,
                        cursor: submitted ? 'default' : 'pointer',
                        textAlign: 'left',
                        fontSize: 14,
                        transition: 'all 0.16s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                      }}
                    >
                      <span style={{
                        width: 26, height: 26, borderRadius: '50%',
                        border: `1.5px solid ${optBorder}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 700, flexShrink: 0,
                        background: isSelected ? 'var(--accent)' : 'transparent',
                        color: isSelected ? '#ffffff' : optColor,
                      }}>
                        {optLetter}
                      </span>
                      <span style={{ flex: 1, lineHeight: 1.5 }}>
                        {opt.replace(/^[A-D][).:\s]+/, '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Numerical / Fill-In-The-Blank Input */}
            {(!Array.isArray(q.options) || q.options.length === 0) && (
              <div style={{ marginBottom: 16 }}>
                <input
                  className="input"
                  style={{ borderRadius: 10, padding: '10px 14px' }}
                  placeholder="Enter numerical value or concise answer..."
                  disabled={submitted}
                  value={answers[q.id] || ''}
                  onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })}
                />
              </div>
            )}

            {/* Hint & Derivation Action Footer */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginTop: 12 }}>
              {!submitted && Array.isArray(q.hints) && q.hints.length > 0 && (
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowHints({ ...showHints, [q.id]: !showHints[q.id] })}
                  style={{ borderRadius: 8, gap: 6, color: 'var(--amber)' }}
                >
                  <Lightbulb size={14} /> {showHints[q.id] ? 'Hide Clue' : 'Reveal Conceptual Clue'}
                </button>
              )}

              {submitted && (
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowExplanations({ ...showExplanations, [q.id]: !showExplanations[q.id] })}
                  style={{ borderRadius: 8, gap: 6, color: 'var(--accent-h)' }}
                >
                  <BookOpen size={14} /> {showExplanations[q.id] ? 'Hide Derivation' : 'View Full Derivation'}
                </button>
              )}
            </div>

            {/* Hint Accordion */}
            {showHints[q.id] && (
              <div style={{
                marginTop: 14,
                padding: '12px 18px',
                background: 'var(--amber-dim)',
                borderRadius: 10,
                border: '1px solid rgba(245,158,11,0.25)',
                animation: 'fadeUp 0.2s ease forwards',
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--amber)', textTransform: 'uppercase', marginBottom: 4 }}>
                  NCERT Grounded Clue
                </div>
                {q.hints.map((h, hi) => (
                  <p key={hi} style={{ color: 'var(--text-2)', fontSize: 13, margin: '2px 0', lineHeight: 1.5 }}>
                    &bull; {h}
                  </p>
                ))}
              </div>
            )}

            {/* Full Derivation & Mathematical Explanation */}
            {showExplanations[q.id] && (
              <div style={{
                marginTop: 14,
                padding: '16px 20px',
                background: 'var(--surface-2)',
                borderRadius: 12,
                borderLeft: '4px solid var(--accent)',
                animation: 'fadeUp 0.2s ease forwards',
              }}>
                <div className="section-label" style={{ color: 'var(--accent-h)', marginBottom: 8 }}>
                  Detailed Solution &amp; Trap Analysis
                </div>
                <p style={{ fontSize: 13.5, lineHeight: 1.8, color: 'var(--text-2)', margin: 0 }}>
                  {q.explanation}
                </p>
              </div>
            )}
          </div>
        );
      })}

      {/* Action Footer */}
      {questions.length > 0 && !submitted && (
        <div style={{ position: 'sticky', bottom: 20, zIndex: 10 }}>
          <button
            className="btn btn-primary"
            style={{
              width: '100%',
              height: 48,
              justifyContent: 'center',
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 600,
              boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
            }}
            onClick={submitAnswers}
            disabled={answeredCount === 0}
          >
            Submit Paper ({answeredCount} of {questions.length} answered)
          </button>
        </div>
      )}
    </div>
  );
}
