'use client';
import { useState } from 'react';
import { ArrowRight, Terminal, CheckCircle2, AlertTriangle, RotateCcw, Cpu, Database, Sparkles, BookOpen, Layers } from 'lucide-react';
import { GoogleIcon } from './Navbar';
import { Show, SignUpButton } from '@clerk/nextjs';

interface HeroSectionProps {
  onEnterApp: () => void;
}

interface SampleQuery {
  id: string;
  tag: string;
  subject: string;
  exam: string;
  question: string;
  retrieval: {
    cosine: string;
    source: string;
    tokens: string;
  };
  derivation: {
    steps: { label: string; math: string }[];
    finalAnswer: string;
    trapWarning: string;
  };
  sm2: {
    easeFactor: number;
    interval: string;
    repetition: number;
  };
}

const SAMPLE_QUERIES: SampleQuery[] = [
  {
    id: 'physics',
    tag: 'PHYSICS // MECHANICS',
    subject: 'Physics',
    exam: 'JEE Advanced 2024',
    question: 'A particle moves along the x-axis with velocity v² = 4(x - 2). Derive the acceleration and state of motion.',
    retrieval: {
      cosine: '0.982 (High Grounding)',
      source: 'HC Verma Vol 1, Ch 3 (Kinematics) §3.4, Eq 3.12',
      tokens: '418 retrieved tokens',
    },
    derivation: {
      steps: [
        { label: 'Step 1: Differentiate implicitly with respect to x', math: 'd/dx (v²) = d/dx [4(x - 2)]  ⟹  2v (dv/dx) = 4' },
        { label: 'Step 2: Recognize acceleration relation a = v(dv/dx)', math: 'a = v (dv/dx)  ⟹  2a = 4  ⟹  a = 2 m/s² (Constant)' },
        { label: 'Step 3: Establish physical validity boundary', math: 'Since v² ≥ 0, 4(x - 2) ≥ 0  ⟹  Motion exists only for x ≥ 2 m' },
      ],
      finalAnswer: 'a = 2 m/s² (Constant rectilinear acceleration for x ≥ 2 m)',
      trapWarning: 'Common trap: Assuming variable acceleration because v depends on x. Differentiating implicitly reveals a is strictly constant.',
    },
    sm2: { easeFactor: 2.50, interval: '+6 days', repetition: 3 },
  },
  {
    id: 'chemistry',
    tag: 'CHEMISTRY // COORDINATION',
    subject: 'Chemistry',
    exam: 'NEET 2024',
    question: 'Determine Crystal Field Stabilization Energy (CFSE) for high-spin d⁶ octahedral complex in terms of Δ₀ and P.',
    retrieval: {
      cosine: '0.974 (High Grounding)',
      source: 'NCERT Chemistry Class 12, Vol 1, Ch 9 (Coordination) p.254',
      tokens: '392 retrieved tokens',
    },
    derivation: {
      steps: [
        { label: 'Step 1: Determine electron orbital filling', math: 'High-spin octahedral: Δ₀ < P. Configuration: t₂g⁴ eg²' },
        { label: 'Step 2: Energy contribution per orbital', math: 'CFSE = [-0.4 × 4 + 0.6 × 2] Δ₀ = [-1.6 + 1.2] Δ₀ = -0.4 Δ₀' },
        { label: 'Step 3: Count pairing energy differential', math: 'Free ion d⁶ has 1 pair. Complex t₂g⁴ has 1 pair. Net change = 0P' },
      ],
      finalAnswer: 'CFSE = -0.4 Δ₀ (with 0 net pairing energy correction)',
      trapWarning: 'Common trap: Adding +1P to CFSE. Since free Fe²⁺ already contains one paired electron in d⁶, extra pairing energy is zero.',
    },
    sm2: { easeFactor: 2.60, interval: '+10 days', repetition: 4 },
  },
  {
    id: 'math',
    tag: 'MATH // CALCULUS',
    subject: 'Mathematics',
    exam: 'JEE Main 2024',
    question: 'Evaluate I = ∫₀^(π/2) [√sin(x) / (√sin(x) + √cos(x))] dx using King\'s Property.',
    retrieval: {
      cosine: '0.991 (High Grounding)',
      source: 'NCERT Mathematics Class 12, Part 2, Ch 7 §7.11 (Property P4)',
      tokens: '310 retrieved tokens',
    },
    derivation: {
      steps: [
        { label: 'Step 1: Apply King\'s Property f(a+b-x)', math: 'I = ∫₀^(π/2) [√sin(π/2 - x) / (√sin(π/2 - x) + √cos(π/2 - x))] dx = ∫₀^(π/2) [√cos(x) / (√cos(x) + √sin(x))] dx' },
        { label: 'Step 2: Sum the two symmetrical equations', math: '2I = ∫₀^(π/2) [(√sin(x) + √cos(x)) / (√sin(x) + √cos(x))] dx = ∫₀^(π/2) 1 dx' },
        { label: 'Step 3: Integrate trivial identity', math: '2I = [x]₀^(π/2) = π/2  ⟹  I = π/4' },
      ],
      finalAnswer: 'I = π/4 ≈ 0.785398',
      trapWarning: 'Common trap: Attempting substitution (t = tan(x/2)) which results in a grueling rational integral instead of exploiting symmetry.',
    },
    sm2: { easeFactor: 2.70, interval: '+14 days', repetition: 5 },
  },
];

export function HeroSection({ onEnterApp }: HeroSectionProps) {
  const [selectedQuery, setSelectedQuery] = useState<SampleQuery>(SAMPLE_QUERIES[0]);
  const [simulatedInterval, setSimulatedInterval] = useState<string>(SAMPLE_QUERIES[0].sm2.interval);

  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  const handleSelectQuery = (q: SampleQuery) => {
    setSelectedQuery(q);
    setSimulatedInterval(q.sm2.interval);
  };

  return (
    <section style={{
      position: 'relative',
      padding: 'clamp(44px, 7vw, 72px) 16px clamp(48px, 8vw, 88px)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      overflow: 'hidden',
    }}>
      {/* Ambient Top Light Beam */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 800,
        height: 380,
        background: 'radial-gradient(ellipse 600px 240px at 50% 10%, rgba(99, 102, 241, 0.18) 0%, rgba(139, 92, 246, 0.05) 55%, transparent 75%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Main Content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1040, width: '100%', margin: '0 auto' }}>
        
        {/* Telemetry Pill */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          padding: '6px 14px',
          borderRadius: 99,
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 11,
          color: 'var(--text-2)',
          marginBottom: 24,
          letterSpacing: '0.02em',
          boxShadow: 'var(--shadow-sm)',
          flexWrap: 'wrap',
          maxWidth: '100%',
        }}>
          <span style={{
            display: 'inline-block',
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: 'var(--emerald)',
            boxShadow: '0 0 8px var(--emerald)',
          }} />
          <span>NEON PGVECTOR // 768d</span>
          <span style={{ color: 'var(--border-2)' }}>•</span>
          <span>LANGGRAPH MEMORY</span>
          <span style={{ color: 'var(--border-2)' }}>•</span>
          <span style={{ color: 'var(--accent-light)', fontWeight: 600 }}>JEE &amp; NEET 2026</span>
        </div>

        {/* Master Headline */}
        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: '-0.04em',
          marginBottom: 22,
        }}>
          The Precision Exam Engine. <br />
          <span className="text-gradient">
            Engineered for Severe Competitive Ranks.
          </span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(15px, 1.8vw, 17.5px)',
          lineHeight: 1.65,
          color: 'var(--text-2)',
          maxWidth: 700,
          margin: '0 auto 36px',
          fontWeight: 400,
        }}>
          Generic LLMs hallucinate formulas and forget your weaknesses. PrepPro couples{' '}
          <strong style={{ color: 'var(--text)' }}>textbook-grounded vector retrieval</strong>,{' '}
          <strong style={{ color: 'var(--text)' }}>verified calculus derivations</strong>, and{' '}
          <strong style={{ color: 'var(--text)' }}>SuperMemo SM-2 interval expansion</strong>.
        </p>

        {/* Action CTAs */}
        <div style={{
          display: 'flex',
          gap: 14,
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: 56,
        }}>
          {hasClerk ? (
            <>
              <Show when="signed-out">
                <SignUpButton mode="modal">
                  <button
                    className="btn btn-primary"
                    style={{
                      height: 48,
                      padding: '0 26px',
                      fontSize: 14.5,
                      fontWeight: 650,
                      borderRadius: 10,
                    }}
                  >
                    <span>Start Preparing Free</span>
                    <ArrowRight size={16} />
                  </button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <button
                  onClick={onEnterApp}
                  className="btn btn-primary"
                  style={{
                    height: 48,
                    padding: '0 26px',
                    fontSize: 14.5,
                    fontWeight: 650,
                    borderRadius: 10,
                  }}
                >
                  <span>Launch Workspace</span>
                  <ArrowRight size={16} />
                </button>
              </Show>
            </>
          ) : (
            <a
              href="/sign-in"
              className="btn btn-primary"
              style={{
                height: 48,
                padding: '0 26px',
                fontSize: 14.5,
                fontWeight: 650,
                borderRadius: 10,
                color: '#ffffff',
              }}
            >
              <span>Start Preparing Free</span>
              <ArrowRight size={16} />
            </a>
          )}

          <a
            href="#live-engine"
            className="btn btn-secondary"
            style={{
              height: 48,
              padding: '0 20px',
              fontSize: 14,
              fontWeight: 550,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Terminal size={15} color="var(--text-2)" />
            <span>Inspect Live Retrieval Console</span>
          </a>
        </div>

        {/* ========================================================
            THE CENTERPIECE: Live Interactive Vector Engine Console
            ======================================================== */}
        <div
          id="live-engine"
          className="glass-panel"
          style={{
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            textAlign: 'left',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          {/* Console Header Bar */}
          <div style={{
            padding: '12px 20px',
            background: 'var(--surface-2)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56', opacity: 0.85 }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e', opacity: 0.85 }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f', opacity: 0.85 }} />
              </div>
              <span style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 12,
                color: 'var(--text-2)',
                marginLeft: 6,
                fontWeight: 500,
              }}>
                engine/retrieval-telemetry.ts
              </span>
            </div>

            {/* Subject Tabs */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {SAMPLE_QUERIES.map(q => {
                const isSelected = selectedQuery.id === q.id;
                return (
                  <button
                    key={q.id}
                    onClick={() => handleSelectQuery(q)}
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 11.5,
                      padding: '5px 12px',
                      borderRadius: 6,
                      border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
                      background: isSelected ? 'var(--accent-dim)' : 'var(--surface)',
                      color: isSelected ? 'var(--accent-light)' : 'var(--text-3)',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease',
                      fontWeight: isSelected ? 700 : 500,
                    }}
                  >
                    {q.subject}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Question Prompt Bar */}
          <div style={{
            padding: '16px 20px',
            background: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 14,
          }}>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 11.5,
              fontWeight: 700,
              padding: '3px 10px',
              borderRadius: 6,
              background: 'var(--accent-dim)',
              color: 'var(--accent-light)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              whiteSpace: 'nowrap',
              marginTop: 1,
            }}>
              {selectedQuery.exam}
            </span>
            <div style={{ flex: 1, fontSize: 14, color: 'var(--text)', fontWeight: 550, lineHeight: 1.55 }}>
              {selectedQuery.question}
            </div>
          </div>

          {/* Console Body: 2-Column Split */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}>
            {/* Left: Mathematical Derivation */}
            <div style={{ padding: 'clamp(14px, 4vw, 22px)' }}>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11,
                color: 'var(--text-3)',
                marginBottom: 16,
                letterSpacing: '0.04em',
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                fontWeight: 600,
              }}>
                <CheckCircle2 size={14} color="var(--emerald)" />
                <span>VERIFIED MATHEMATICAL PROOF (ZERO HALLUCINATION)</span>
              </div>

              {/* Steps */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
                {selectedQuery.derivation.steps.map((s, idx) => (
                  <div key={idx} style={{
                    padding: '12px 14px',
                    borderRadius: 8,
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                  }}>
                    <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 4, fontWeight: 550 }}>{s.label}</div>
                    <code style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 12.5,
                      color: 'var(--text)',
                      display: 'block',
                      whiteSpace: 'pre-wrap',
                      lineHeight: 1.5,
                    }}>
                      {s.math}
                    </code>
                  </div>
                ))}
              </div>

              {/* Boxed Final Answer */}
              <div style={{
                padding: '14px 16px',
                borderRadius: 8,
                background: 'var(--emerald-dim)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                marginBottom: 14,
              }}>
                <div style={{ fontSize: 11, color: 'var(--emerald)', fontWeight: 700, letterSpacing: '0.04em', marginBottom: 3 }}>
                  EXACT GROUNDED RESULT
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text)' }}>
                  {selectedQuery.derivation.finalAnswer}
                </div>
              </div>

              {/* Trap Warning */}
              <div style={{
                padding: '12px 14px',
                borderRadius: 8,
                background: 'var(--amber-dim)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
              }}>
                <AlertTriangle size={16} color="var(--amber)" style={{ flexShrink: 0, marginTop: 1 }} />
                <div style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.5 }}>
                  {selectedQuery.derivation.trapWarning}
                </div>
              </div>
            </div>

            {/* Right: Real-time Vector Grounding & SM-2 Feedback */}
            <div style={{ padding: '22px', background: 'var(--surface-card)' }}>
              {/* Vector Grounding Box */}
              <div style={{ marginBottom: 24 }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11,
                  color: 'var(--text-3)',
                  marginBottom: 12,
                  letterSpacing: '0.04em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontWeight: 600,
                }}>
                  <Database size={14} color="var(--accent-light)" />
                  <span>PGVECTOR RETRIEVAL AUDIT</span>
                </div>

                <div style={{
                  padding: '14px',
                  borderRadius: 8,
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  fontSize: 12.5,
                  fontFamily: 'JetBrains Mono, monospace',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-3)' }}>Cosine Match:</span>
                    <span style={{ color: 'var(--emerald)', fontWeight: 700 }}>{selectedQuery.retrieval.cosine}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-3)' }}>Context Source:</span>
                    <span style={{ color: 'var(--text)', textAlign: 'right', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {selectedQuery.retrieval.source}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-3)' }}>Embedding Engine:</span>
                    <span style={{ color: 'var(--text-2)' }}>gemini text-embedding-004</span>
                  </div>
                </div>
              </div>

              {/* SM-2 Spaced Repetition Forecaster */}
              <div>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11,
                  color: 'var(--text-3)',
                  marginBottom: 12,
                  letterSpacing: '0.04em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontWeight: 600,
                }}>
                  <RotateCcw size={14} color="var(--sky)" />
                  <span>SUPERMEMO SM-2 INTERVAL FORECASTER</span>
                </div>

                <div style={{
                  padding: '16px',
                  borderRadius: 8,
                  background: 'var(--sky-dim)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  marginBottom: 16,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 12.5, color: 'var(--text-2)' }}>Projected Next Review:</span>
                    <span style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 16,
                      fontWeight: 800,
                      color: 'var(--sky)',
                    }}>
                      {simulatedInterval}
                    </span>
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.5 }}>
                    Ease Factor: {selectedQuery.sm2.easeFactor.toFixed(2)} • Repetition: #{selectedQuery.sm2.repetition}
                  </div>
                </div>

                {/* Simulated Feedback Buttons */}
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 10, fontWeight: 550 }}>
                  Simulate SM-2 rating on this concept:
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(64px, 1fr))', gap: 6 }}>
                  {[
                    { label: 'Again', next: '<10m', color: 'var(--rose)' },
                    { label: 'Hard', next: '+1d', color: 'var(--amber)' },
                    { label: 'Good', next: selectedQuery.sm2.interval, color: 'var(--emerald)' },
                    { label: 'Easy', next: '+18d', color: 'var(--sky)' },
                  ].map(b => (
                    <button
                      key={b.label}
                      onClick={() => setSimulatedInterval(b.next)}
                      style={{
                        padding: '8px 4px',
                        borderRadius: 6,
                        border: '1px solid var(--border)',
                        background: 'var(--surface-2)',
                        color: b.color,
                        fontSize: 11.5,
                        fontFamily: 'JetBrains Mono, monospace',
                        fontWeight: 700,
                        cursor: 'pointer',
                        textAlign: 'center',
                        transition: 'all 0.18s ease',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = b.color;
                        e.currentTarget.style.transform = 'translateY(-1px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--border)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div>{b.label}</div>
                      <div style={{ fontSize: 10.5, color: 'var(--text-3)', fontWeight: 500 }}>{b.next}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
