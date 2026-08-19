'use client';
import { Check, X, ShieldAlert } from 'lucide-react';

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
      preppro: 'Algorithmic SuperMemo SM-2 interval expansion (1d, 6d, 16d, 35d) based on performance',
      chatbots: 'No retention curve. Pure conversational chat without scheduled recall',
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
      padding: '70px 20px 80px',
      maxWidth: 1040,
      margin: '0 auto',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '4px 12px',
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          color: 'var(--text-2)',
          fontSize: 11,
          fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: '0.04em',
          marginBottom: 16,
        }}>
          <span>[ BENCHMARK AUDIT // 02 ]</span>
        </div>
        <h2 style={{
          fontSize: 'clamp(28px, 4.5vw, 44px)',
          fontWeight: 800,
          letterSpacing: '-0.035em',
          color: '#ffffff',
          marginBottom: 12,
        }}>
          Architectural Differentiation.
        </h2>
        <p style={{ color: 'var(--text-2)', fontSize: 15, maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
          Why generic chat interfaces fail competitive exam candidates, and how PrepPro solves it.
        </p>
      </div>

      {/* Table Container */}
      <div style={{
        borderRadius: 10,
        background: '#0d0d10',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 680 }}>
            <thead>
              <tr style={{
                background: 'rgba(255, 255, 255, 0.02)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11,
                color: 'var(--text-3)',
                letterSpacing: '0.04em',
              }}>
                <th style={{ padding: '14px 18px', width: '22%' }}>CRITERIA</th>
                <th style={{ padding: '14px 18px', width: '34%', color: 'var(--accent-h)', background: 'rgba(109, 94, 245, 0.04)' }}>
                  PREPPRO (GROUNDED ENGINE)
                </th>
                <th style={{ padding: '14px 18px', width: '22%' }}>GENERIC LLMS (GPT-4o)</th>
                <th style={{ padding: '14px 18px', width: '22%' }}>LEGACY TEST SERIES</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.feature} style={{
                  borderBottom: i === rows.length - 1 ? 'none' : '1px solid rgba(255, 255, 255, 0.05)',
                  fontSize: 12.5,
                  lineHeight: 1.5,
                }}>
                  <td style={{ padding: '16px 18px', fontWeight: 600, color: 'var(--text)' }}>
                    {r.feature}
                  </td>
                  <td style={{
                    padding: '16px 18px',
                    color: '#ffffff',
                    background: 'rgba(109, 94, 245, 0.03)',
                    borderLeft: '1px solid rgba(109, 94, 245, 0.12)',
                    borderRight: '1px solid rgba(109, 94, 245, 0.12)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <Check size={14} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{r.preppro}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 18px', color: 'var(--text-3)' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <X size={14} color="var(--rose)" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{r.chatbots}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 18px', color: 'var(--text-3)' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <ShieldAlert size={14} color="var(--amber)" style={{ flexShrink: 0, marginTop: 3 }} />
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
