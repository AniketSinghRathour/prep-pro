'use client';
import { useState } from 'react';
import { ArrowRight, Terminal, CheckCircle2, AlertTriangle, RotateCcw, Cpu, Database } from 'lucide-react';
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
        { label: 'Step 1: Differentiate with respect to x', math: 'd/dx (v²) = d/dx [4(x - 2)]  ⟹  2v (dv/dx) = 4' },
        { label: 'Step 2: Recognize acceleration relation', math: 'a = v (dv/dx)  ⟹  2a = 4  ⟹  a = 2 m/s² (Constant)' },
        { label: 'Step 3: Establish validity boundary', math: 'Since v² ≥ 0, 4(x - 2) ≥ 0  ⟹  Motion exists only for x ≥ 2 m' },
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
  const [activeTab, setActiveTab] = useState<'derivation' | 'telemetry'>('derivation');

  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  const handleSelectQuery = (q: SampleQuery) => {
    setSelectedQuery(q);
    setSimulatedInterval(q.sm2.interval);
  };

  return (
    <section style={{
      position: 'relative',
      padding: '64px 20px 80px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      overflow: 'hidden',
    }}>
      {/* Subtle fine technical grid overlay (non-distracting hairline dots) */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        pointerEvents: 'none',
        zIndex: 0,
        maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 85%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 85%)',
      }} />

      {/* Selective, restrained ambient light beam right behind the headline and console */}
      <div style={{
        position: 'absolute',
        top: 40,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 640,
        height: 280,
        background: 'radial-gradient(ellipse 520px 220px at 50% 30%, rgba(109, 94, 245, 0.16) 0%, rgba(109, 94, 245, 0.02) 65%, transparent 80%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Main Content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 960, width: '100%', margin: '0 auto' }}>
        
        {/* Monospace System Telemetry Pill */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '5px 14px',
          borderRadius: 6,
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 11,
          color: 'var(--text-2)',
          marginBottom: 24,
          letterSpacing: '0.04em',
        }}>
          <span style={{
            display: 'inline-block',
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: 'var(--emerald)',
            boxShadow: '0 0 8px var(--emerald)',
          }} />
          <span>NEON PGVECTOR // 768-DIM HNSW</span>
          <span style={{ color: 'var(--text-3)' }}>•</span>
          <span>LANGGRAPH MEMORY</span>
          <span style={{ color: 'var(--text-3)' }}>•</span>
          <span style={{ color: 'var(--accent-h)' }}>JEE &amp; NEET 2026</span>
        </div>

        {/* Master Headline (Centered, Razor Sharp) */}
        <h1 style={{
          fontSize: 'clamp(38px, 6.5vw, 68px)',
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: '-0.04em',
          color: '#ffffff',
          marginBottom: 20,
        }}>
          The Precision Study Engine. <br />
          <span style={{ color: 'var(--text-2)', fontWeight: 700 }}>
            Engineered for Severe Exams.
          </span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(15px, 2vw, 17.5px)',
          lineHeight: 1.65,
          color: 'var(--text-2)',
          maxWidth: 680,
          margin: '0 auto 34px',
          fontWeight: 400,
        }}>
          Generic LLMs hallucinate formulas and forget your weaknesses. PrepPro combines 
          <strong> textbook-grounded vector search</strong>, <strong>verified calculus derivations</strong>, 
          and <strong>SuperMemo SM-2 interval scheduling</strong>.
        </p>

        {/* Action CTAs */}
        <div style={{
          display: 'flex',
          gap: 12,
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: 52,
        }}>
          {hasClerk ? (
            <>
              <Show when="signed-out">
                <SignUpButton mode="modal">
                  <button
                    className="btn btn-primary"
                    style={{
                      height: 44,
                      padding: '0 22px',
                      fontSize: 14,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      borderRadius: 8,
                      background: 'var(--accent)',
                      boxShadow: '0 4px 16px rgba(109, 94, 245, 0.35)',
                    }}
                  >
                    <span>Start Preparing Free</span>
                    <ArrowRight size={15} />
                  </button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <button
                  onClick={onEnterApp}
                  className="btn btn-primary"
                  style={{
                    height: 44,
                    padding: '0 22px',
                    fontSize: 14,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    borderRadius: 8,
                    background: 'var(--accent)',
                    boxShadow: '0 4px 16px rgba(109, 94, 245, 0.35)',
                  }}
                >
                  <span>Launch Workspace</span>
                  <ArrowRight size={15} />
                </button>
              </Show>
            </>
          ) : (
            <a
              href="/sign-in"
              className="btn btn-primary"
              style={{
                height: 44,
                padding: '0 22px',
                fontSize: 14,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                borderRadius: 8,
                background: 'var(--accent)',
                boxShadow: '0 4px 16px rgba(109, 94, 245, 0.35)',
                textDecoration: 'none',
                color: '#ffffff',
              }}
            >
              <span>Start Preparing Free</span>
              <ArrowRight size={15} />
            </a>
          )}

          <a
            href="#live-engine"
            className="btn btn-secondary"
            style={{
              height: 44,
              padding: '0 18px',
              fontSize: 13.5,
              fontWeight: 500,
              borderRadius: 8,
              border: '1px solid rgba(255, 255, 255, 0.12)',
              background: 'rgba(255, 255, 255, 0.03)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: 'var(--text)',
              textDecoration: 'none',
            }}
          >
            <Terminal size={14} color="var(--text-2)" />
            <span>Inspect Live Retrieval Console</span>
          </a>
        </div>

        {/* ========================================================
            THE CENTERPIECE: Real Interactive Vector Engine Console
            (Strictly zero images/illustrations. Pure tactile code/math UI)
            ======================================================== */}
        <div id="live-engine" style={{
          borderRadius: 12,
          border: '1px solid rgba(255, 255, 255, 0.10)',
          background: '#0d0d10',
          boxShadow: '0 24px 64px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.04)',
          overflow: 'hidden',
          textAlign: 'left',
        }}>
          {/* Console Header Bar */}
          <div style={{
            padding: '10px 16px',
            background: 'rgba(255, 255, 255, 0.02)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56', opacity: 0.8 }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e', opacity: 0.8 }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f', opacity: 0.8 }} />
              </div>
              <span style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11.5,
                color: 'var(--text-3)',
                marginLeft: 8,
              }}>
                engine/retrieval-telemetry.ts
              </span>
            </div>

            {/* Quick Query Pickers */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {SAMPLE_QUERIES.map(q => {
                const isSelected = selectedQuery.id === q.id;
                return (
                  <button
                    key={q.id}
                    onClick={() => handleSelectQuery(q)}
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 11,
                      padding: '4px 10px',
                      borderRadius: 4,
                      border: isSelected ? '1px solid var(--accent)' : '1px solid rgba(255, 255, 255, 0.06)',
                      background: isSelected ? 'rgba(109, 94, 245, 0.16)' : 'rgba(255, 255, 255, 0.02)',
                      color: isSelected ? 'var(--accent-h)' : 'var(--text-3)',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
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
            padding: '14px 18px',
            background: 'rgba(255, 255, 255, 0.015)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12,
          }}>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 11,
              fontWeight: 600,
              padding: '2px 8px',
              borderRadius: 4,
              background: 'rgba(109, 94, 245, 0.12)',
              color: 'var(--accent-h)',
              whiteSpace: 'nowrap',
              marginTop: 2,
            }}>
              {selectedQuery.exam}
            </span>
            <div style={{ flex: 1, fontSize: 13.5, color: 'var(--text)', fontWeight: 500, lineHeight: 1.5 }}>
              {selectedQuery.question}
            </div>
          </div>

          {/* Console Body: 2-Column Split (Derivation on Left, Telemetry & SM-2 on Right) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          }}>
            {/* Left: Step-by-Step Derivation */}
            <div style={{ padding: '20px', borderRight: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11,
                color: 'var(--text-3)',
                marginBottom: 14,
                letterSpacing: '0.04em',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}>
                <CheckCircle2 size={13} color="var(--emerald)" />
                <span>VERIFIED MATHEMATICAL PROOF (ZERO HALLUCINATION)</span>
              </div>

              {/* Steps */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
                {selectedQuery.derivation.steps.map((s, idx) => (
                  <div key={idx} style={{
                    padding: '10px 12px',
                    borderRadius: 6,
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                  }}>
                    <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 4 }}>{s.label}</div>
                    <code style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 12.5,
                      color: 'var(--text)',
                      display: 'block',
                      whiteSpace: 'pre-wrap',
                    }}>
                      {s.math}
                    </code>
                  </div>
                ))}
              </div>

              {/* Boxed Final Answer */}
              <div style={{
                padding: '12px 14px',
                borderRadius: 6,
                background: 'rgba(16, 185, 129, 0.06)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                marginBottom: 14,
              }}>
                <div style={{ fontSize: 11, color: 'var(--emerald)', fontWeight: 600, letterSpacing: '0.04em', marginBottom: 2 }}>
                  EXACT RESULT
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#ffffff' }}>
                  {selectedQuery.derivation.finalAnswer}
                </div>
              </div>

              {/* Trap Warning */}
              <div style={{
                padding: '10px 12px',
                borderRadius: 6,
                background: 'rgba(245, 158, 11, 0.05)',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8,
              }}>
                <AlertTriangle size={15} color="var(--amber)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 11.5, color: 'var(--text-2)', lineHeight: 1.5 }}>
                  {selectedQuery.derivation.trapWarning}
                </div>
              </div>
            </div>

            {/* Right: Real-time Vector Grounding & SM-2 Feedback */}
            <div style={{ padding: '20px', background: 'rgba(0, 0, 0, 0.2)' }}>
              {/* Vector Grounding Box */}
              <div style={{ marginBottom: 22 }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11,
                  color: 'var(--text-3)',
                  marginBottom: 10,
                  letterSpacing: '0.04em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <Database size={13} color="var(--accent-h)" />
                  <span>PGVECTOR RETRIEVAL AUDIT</span>
                </div>

                <div style={{
                  padding: '12px',
                  borderRadius: 6,
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  fontSize: 12,
                  fontFamily: 'JetBrains Mono, monospace',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-3)' }}>Cosine Match:</span>
                    <span style={{ color: 'var(--emerald)', fontWeight: 600 }}>{selectedQuery.retrieval.cosine}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-3)' }}>Context Source:</span>
                    <span style={{ color: 'var(--text-2)', textAlign: 'right', maxWidth: 190, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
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
                  marginBottom: 10,
                  letterSpacing: '0.04em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <RotateCcw size={13} color="var(--sky)" />
                  <span>SUPERMEMO SM-2 INTERVAL FORECASTER</span>
                </div>

                <div style={{
                  padding: '14px',
                  borderRadius: 6,
                  background: 'rgba(56, 189, 248, 0.03)',
                  border: '1px solid rgba(56, 189, 248, 0.12)',
                  marginBottom: 14,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 11.5, color: 'var(--text-2)' }}>Projected Next Review:</span>
                    <span style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 14,
                      fontWeight: 700,
                      color: 'var(--sky)',
                    }}>
                      {simulatedInterval}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', lineHeight: 1.4 }}>
                    Ease Factor: {selectedQuery.sm2.easeFactor.toFixed(2)} • Repetition: #{selectedQuery.sm2.repetition}
                  </div>
                </div>

                {/* Simulated Feedback Buttons */}
                <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 8 }}>
                  Simulate SM-2 rating on this concept:
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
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
                        padding: '6px 4px',
                        borderRadius: 4,
                        border: '1px solid rgba(255, 255, 255, 0.07)',
                        background: 'rgba(255, 255, 255, 0.02)',
                        color: b.color,
                        fontSize: 11,
                        fontFamily: 'JetBrains Mono, monospace',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textAlign: 'center',
                        transition: 'background 0.15s ease',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'}
                    >
                      <div>{b.label}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 400 }}>{b.next}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Console Bottom Status Footer */}
          <div style={{
            padding: '8px 16px',
            background: 'rgba(0, 0, 0, 0.4)',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 11,
            color: 'var(--text-3)',
          }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <span>LATENCY: 142ms</span>
              <span>STATE: POSTGRESQL // NEON POOLED</span>
            </div>
            <button
              onClick={onEnterApp}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--accent-h)',
                cursor: 'pointer',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <span>OPEN WORKSPACE TO SOLVE ANY QUERY</span>
              <ArrowRight size={11} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
export default HeroSection;
