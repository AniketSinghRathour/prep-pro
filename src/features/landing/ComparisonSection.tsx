'use client';
import { Check, X, ShieldAlert, Sparkles } from 'lucide-react';

export function ComparisonSection() {
  const rows = [
    {
      feature: 'Mathematical Accuracy & Grounding',
      preppro: 'Neon pgvector semantic cosine retrieval with verified textbook derivations (Zero hallucination)',
      chatbots: 'Prone to sign errors, hallucinated constants, and fake calculus steps on multi-concept JEE questions',
      legacy: 'Static PDF solution manuals with no interactive interrogation or step breakdown',
    },
    {
      feature: 'Context Window & Memory',
      preppro: 'LangGraph stateful conversation threads + Neon StudentMemory across all sessions',
      chatbots: 'Resets or degrades after long derivations; forgets your specific weak sub-topics',
      legacy: 'Only stores test scores; cannot track conceptual knowledge graph over time',
    },
    {
      feature: 'Memory Retention Algorithm',
      preppro: 'Algorithmic SuperMemo SM-2 interval expansion (1d, 6d, 16d, 35d) based on recall quality',
      chatbots: 'No retention curve. Pure conversational chat without scheduled spaced repetition',
      legacy: 'Manual revision schedules or static non-adaptive flashcard decks',
    },
    {
      feature: 'Exam Distractor Deconstruction',
      preppro: 'Deconstructs wrong options into specific conceptual misconceptions (e.g., sign conventions, field bounds)',
      chatbots: 'Simply flags right vs wrong without explaining why the test maker designed that specific trap',
      legacy: 'Generic single-line answer key ("Answer is C")',
    },
    {
      feature: 'Operational Efficiency',
      preppro: 'Fast LPU inference via Gemini 3.5 Flash-Lite & Groq fallback (<4.2s latency)',
      chatbots: '$20/month subscription required for top-tier reasoning models',
      legacy: '₹30,000–₹1,50,000 yearly coaching subscriptions',
    },
  ];

  return (
    <section id="comparison" style={{
      padding: 'clamp(44px, 7vw, 76px) 16px clamp(48px, 8vw, 88px)',
      maxWidth: 1060,
      margin: '0 auto',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '4px 14px',
          borderRadius: 99,
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          color: 'var(--accent-light)',
          fontSize: 11,
          fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: '0.04em',
          marginBottom: 16,
          fontWeight: 600,
        }}>
          <span>[ BENCHMARK AUDIT // 02 ]</span>
        </div>
        <h2 style={{
          fontSize: 'clamp(28px, 4.5vw, 44px)',
          fontWeight: 800,
          letterSpacing: '-0.035em',
          color: 'var(--text)',
          marginBottom: 14,
        }}>
          Architectural Differentiation.
        </h2>
        <p style={{ color: 'var(--text-2)', fontSize: 15, maxWidth: 620, margin: '0 auto', lineHeight: 1.6 }}>
          Why generic chat interfaces fail competitive exam candidates, and how PrepPro solves it.
        </p>
      </div>

      {/* Table Container */}
      <div
        className="glass-panel"
        style={{
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 700 }}>
            <thead>
              <tr style={{
                background: 'var(--surface-2)',
                borderBottom: '1px solid var(--border)',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11.5,
                color: 'var(--text-3)',
                letterSpacing: '0.04em',
              }}>
                <th style={{ padding: '16px 20px', width: '22%' }}>CRITERIA</th>
                <th style={{ padding: '16px 20px', width: '34%', color: 'var(--accent-light)', background: 'var(--accent-dim)' }}>
                  PREPPRO (GROUNDED ENGINE)
                </th>
                <th style={{ padding: '16px 20px', width: '22%' }}>GENERIC LLMS (GPT-4o)</th>
                <th style={{ padding: '16px 20px', width: '22%' }}>LEGACY TEST SERIES</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.feature} style={{
                  borderBottom: i === rows.length - 1 ? 'none' : '1px solid var(--border)',
                  fontSize: 13,
                  lineHeight: 1.55,
                }}>
                  <td style={{ padding: '18px 20px', fontWeight: 650, color: 'var(--text)' }}>
                    {r.feature}
                  </td>
                  <td style={{
                    padding: '18px 20px',
                    color: 'var(--text)',
                    background: 'var(--accent-dim)',
                    borderLeft: '1px solid rgba(99, 102, 241, 0.2)',
                    borderRight: '1px solid rgba(99, 102, 241, 0.2)',
                    fontWeight: 500,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <Check size={16} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} strokeWidth={2.5} />
                      <span>{r.preppro}</span>
                    </div>
                  </td>
                  <td style={{ padding: '18px 20px', color: 'var(--text-3)' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <X size={16} color="var(--rose)" style={{ flexShrink: 0, marginTop: 2 }} strokeWidth={2} />
                      <span>{r.chatbots}</span>
                    </div>
                  </td>
                  <td style={{ padding: '18px 20px', color: 'var(--text-3)' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <ShieldAlert size={16} color="var(--amber)" style={{ flexShrink: 0, marginTop: 2 }} strokeWidth={2} />
                      <span>{r.legacy}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
export default ComparisonSection;
