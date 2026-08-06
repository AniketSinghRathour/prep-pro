'use client';
import { Database, Cpu, ShieldCheck, GitBranch, Layers, Zap } from 'lucide-react';

export function ArchitectureSection() {
  const steps = [
    {
      num: '01',
      title: 'Neon Serverless PostgreSQL & pgvector',
      desc: 'Stores student knowledge embeddings as native 768-dimensional float vectors. Fast cosine distance (<=>) retrieval provides verified formula grounding directly from syllabus sources.',
      badge: 'Database Layer',
      icon: Database,
      color: 'var(--accent-h)',
    },
    {
      num: '02',
      title: 'LangGraph StateGraph & Checkpointer',
      desc: 'Orchestrates 4 deterministic processing nodes: retrieve_context, manage_context_window, reason_and_generate, and extract_memories with native thread session checkpointing.',
      badge: 'Agent Layer',
      icon: GitBranch,
      color: 'var(--sky)',
    },
    {
      num: '03',
      title: 'Multi-Provider Failover Pipeline',
      desc: 'Executes through Google Gemini 3.5 Flash Lite (30 RPM, <4.2s latency) with seamless Runnable.withFallbacks() to Groq (openai/gpt-oss-120b). Zero downtime.',
      badge: 'Inference Layer',
      icon: Zap,
      color: 'var(--emerald)',
    },
    {
      num: '04',
      title: 'Clerk Authentication & Session Sync',
      desc: 'Instant Google OAuth login with zero password hassle. User profiles, study logs, spaced repetition intervals, and memories are secured and tied to the authenticated user ID.',
      badge: 'Security Layer',
      icon: ShieldCheck,
      color: 'var(--amber)',
    },
  ];

  return (
    <section id="architecture" style={{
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
          background: 'rgba(109, 94, 245, 0.1)',
          color: 'var(--accent-h)',
          fontSize: 12,
          fontWeight: 600,
          marginBottom: 12,
        }}>
          <Layers size={13} />
          <span>Under The Hood</span>
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-0.025em', marginBottom: 12 }}>
          Production-Grade AI Architecture
        </h2>
        <p style={{ color: 'var(--text-2)', fontSize: 16, maxWidth: 620, margin: '0 auto' }}>
          Built with exact versioning, true vector databases, and stateful agent graphs. No mocks, no local storage.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: 18,
      }}>
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              style={{
                padding: '24px',
                borderRadius: 16,
                background: 'rgba(24, 24, 27, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'transform 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.borderColor = 'rgba(109, 94, 245, 0.35)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Icon size={19} color={step.color} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 6, background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-3)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {step.num}
                </span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: step.color, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {step.badge}
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, lineHeight: 1.35 }}>
                {step.title}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, flex: 1 }}>
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
