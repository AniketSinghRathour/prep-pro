'use client';
import { Check, X, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';

export function ComparisonSection() {
  const rows = [
    {
      feature: 'Factual Accuracy & Grounding',
      preppro: 'Neon pgvector semantic cosine retrieval with verified formula grounding',
      chatbots: 'Prone to formula and sign hallucinations on hard physics/calculus',
      legacy: 'Static PDF solutions without interactive explanation',
    },
    {
      feature: 'Long-Term Memory',
      preppro: 'Persistent Neon StudentMemory across all sessions & devices',
      chatbots: 'Forgot your weak topics the moment a new chat begins',
      legacy: 'Only stores test scores, cannot adapt to conceptual struggles',
    },
    {
      feature: 'Context Management',
      preppro: 'LangGraph sliding-window dialogue compression (zero token overflow)',
      chatbots: 'Degrades and cuts off history in long deep-dive tutoring sessions',
      legacy: 'N/A',
    },
    {
      feature: 'Algorithmic Retention',
      preppro: 'SM-2 Spaced Repetition engine with mathematical intervals (1d, 6d, 16d)',
      chatbots: 'No memory curve optimization',
      legacy: 'Fixed non-adaptive flashcards',
    },
    {
      feature: 'Cost & Speed',
      preppro: '100% Free with Google Gemini 3.5 Flash Lite & Groq LPUs (<4.5s)',
      chatbots: '$20/month Plus subscription required for high-reasoning models',
      legacy: 'Expensive ₹30,000–₹1,00,000 coaching subscriptions',
    },
  ];

  return (
    <section id="comparison" style={{
      padding: '60px 20px 80px',
      maxWidth: 1100,
      margin: '0 auto',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 44 }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 12px',
          borderRadius: 20,
          background: 'rgba(56, 189, 248, 0.1)',
          color: 'var(--sky)',
          fontSize: 12,
          fontWeight: 600,
          marginBottom: 12,
        }}>
          <Sparkles size={13} />
          <span>Honest Comparison</span>
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-0.025em', marginBottom: 12 }}>
          Why Generic AI Doesn't Cut It for Competitive Exams
        </h2>
        <p style={{ color: 'var(--text-2)', fontSize: 16, maxWidth: 650, margin: '0 auto' }}>
          Standard LLMs hallucinate formulas and forget your weaknesses. PrepPro is purpose-built with pgvector grounding and stateful memory.
        </p>
      </div>

      <div style={{
        borderRadius: 20,
        background: 'rgba(18, 18, 20, 0.7)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(16px)',
        overflowX: 'auto',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 640 }}>
          <thead>
            <tr style={{ background: 'rgba(24, 24, 27, 0.9)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <th style={{ padding: '18px 22px', fontSize: 13, color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', width: '25%' }}>Capability</th>
              <th style={{ padding: '18px 22px', fontSize: 14, color: 'var(--accent-h)', fontWeight: 700, width: '35%', background: 'rgba(109, 94, 245, 0.08)' }}>PrepPro AI Engine</th>
              <th style={{ padding: '18px 22px', fontSize: 13, color: 'var(--text-3)', fontWeight: 600, width: '20%' }}>Generic Chatbots</th>
              <th style={{ padding: '18px 22px', fontSize: 13, color: 'var(--text-3)', fontWeight: 600, width: '20%' }}>Coaching Apps</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} style={{ borderBottom: i < rows.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none' }}>
                <td style={{ padding: '18px 22px', fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>
                  {row.feature}
                </td>
                <td style={{ padding: '18px 22px', fontSize: 13.5, color: 'var(--text)', background: 'rgba(109, 94, 245, 0.04)', fontWeight: 500, lineHeight: 1.5 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <CheckCircle2 size={16} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{row.preppro}</span>
                  </div>
                </td>
                <td style={{ padding: '18px 22px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <X size={15} color="var(--rose)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{row.chatbots}</span>
                  </div>
                </td>
                <td style={{ padding: '18px 22px', fontSize: 13, color: 'var(--text-3)', lineHeight: 1.5 }}>
                  {row.legacy}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
