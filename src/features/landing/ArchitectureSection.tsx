'use client';
import { Database, GitBranch, Zap, ShieldCheck, Layers, Cpu, Server, Lock } from 'lucide-react';

export function ArchitectureSection() {
  const steps = [
    {
      num: 'LAYER // 01',
      icon: Database,
      title: 'Neon Serverless PostgreSQL & pgvector (HNSW)',
      desc: 'Stores student knowledge embeddings as native 768-dimensional float vectors. Fast cosine distance (<=>) retrieval provides verified formula grounding directly from syllabus sources.',
      meta: 'EXT: pgvector • DIM: 768 • POOL: Neon Serverless',
      color: 'var(--accent-light)',
    },
    {
      num: 'LAYER // 02',
      icon: GitBranch,
      title: 'LangGraph StateGraph & Multi-Turn Memory Loops',
      desc: 'Orchestrates 4 deterministic graph nodes: retrieve_context ➔ manage_context_window ➔ reason_and_generate ➔ extract_memories with native thread session checkpointing.',
      meta: 'PACKAGE: @langchain/langgraph • CHECKPOINT: MemorySaver',
      color: 'var(--emerald)',
    },
    {
      num: 'LAYER // 03',
      icon: Zap,
      title: 'Dual-Provider Multi-Engine High-Speed Failover',
      desc: 'Executes through Google Gemini 3.5 Flash Lite as primary reasoning engine with seamless Runnable.withFallbacks() to Groq (llama-3.3-70b). Under 4.2s response latency.',
      meta: 'PRIMARY: gemini-3.5-flash-lite • FALLBACK: groq llama-3.3',
      color: 'var(--amber)',
    },
    {
      num: 'LAYER // 04',
      icon: Lock,
      title: 'Clerk Authentication & Route-Level Edge Security',
      desc: 'High-contrast Google OAuth login with robust JWT session token management and route-level protection via Next.js proxy middleware.',
      meta: 'AUTH: Google OAuth 2.0 • PROXY: proxy.ts • PROVIDER: Clerk',
      color: 'var(--sky)',
    },
  ];

  return (
    <section id="architecture" style={{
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
          <span>[ PIPELINE ARCHITECTURE // 03 ]</span>
        </div>
        <h2 style={{
          fontSize: 'clamp(28px, 4.5vw, 44px)',
          fontWeight: 800,
          letterSpacing: '-0.035em',
          color: 'var(--text)',
          marginBottom: 14,
        }}>
          Engineered for Zero Downtime &amp; Exact Proofs.
        </h2>
        <p style={{ color: 'var(--text-2)', fontSize: 15, maxWidth: 620, margin: '0 auto', lineHeight: 1.6 }}>
          A deterministic pipeline connecting serverless vector embeddings, stateful graph memory, and fast failover inference.
        </p>
      </div>

      {/* Grid of Technical Specs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: 16,
      }}>
        {steps.map(s => {
          const Icon = s.icon;
          return (
            <div
              key={s.title}
              className="card card-interactive"
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 11,
                    color: s.color,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                  }}>
                    {s.num}
                  </div>
                  <div style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: `${s.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Icon size={16} color={s.color} strokeWidth={2} />
                  </div>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 10, lineHeight: 1.35 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 18 }}>
                  {s.desc}
                </p>
              </div>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11,
                color: 'var(--text-3)',
                padding: '8px 12px',
                borderRadius: 6,
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                fontWeight: 500,
              }}>
                {s.meta}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
export default ArchitectureSection;
