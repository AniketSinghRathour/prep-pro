'use client';
import { Database, GitBranch, Zap, ShieldCheck } from 'lucide-react';

export function ArchitectureSection() {
  const steps = [
    {
      num: 'LAYER // 01',
      title: 'Neon Serverless PostgreSQL & pgvector (HNSW)',
      desc: 'Stores student knowledge embeddings as native 768-dimensional float vectors. Fast cosine distance (<=>) retrieval provides verified formula grounding directly from syllabus sources.',
      meta: 'EXT: pgvector • DIM: 768 • POOL: Neon Serverless',
    },
    {
      num: 'LAYER // 02',
      title: 'LangGraph StateGraph & Short-Term Dialogue Compression',
      desc: 'Orchestrates 4 deterministic graph nodes: retrieve_context ➔ manage_context_window ➔ reason_and_generate ➔ extract_memories with native thread session checkpointing.',
      meta: 'PACKAGE: @langchain/langgraph • CHECKPOINT: MemorySaver',
    },
    {
      num: 'LAYER // 03',
      title: 'Dual-Provider Multi-Engine Failover',
      desc: 'Executes through Google Gemini 3.5 Flash Lite as primary reasoning engine with seamless Runnable.withFallbacks() to Groq (openai/gpt-oss-120b). Zero downtime.',
      meta: 'PRIMARY: gemini-3.5-flash-lite • FALLBACK: groq gpt-oss-120b',
    },
    {
      num: 'LAYER // 04',
      title: 'Clerk Authentication & Google OAuth Identity',
      desc: 'Instant Google OAuth login with robust JWT session token management and route-level protection via Next.js proxy middleware.',
      meta: 'AUTH: Google OAuth 2.0 • PROXY: proxy.ts • PROVIDER: Clerk',
    },
  ];

  return (
    <section id="architecture" style={{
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
          <span>[ PIPELINE ARCHITECTURE // 03 ]</span>
        </div>
        <h2 style={{
          fontSize: 'clamp(28px, 4.5vw, 44px)',
          fontWeight: 800,
          letterSpacing: '-0.035em',
          color: '#ffffff',
          marginBottom: 12,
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
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 16,
      }}>
        {steps.map(s => (
          <div
            key={s.title}
            style={{
              padding: '22px',
              borderRadius: 8,
              background: '#0d0d10',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11,
                color: 'var(--accent-h)',
                fontWeight: 600,
                letterSpacing: '0.04em',
                marginBottom: 8,
              }}>
                {s.num}
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#ffffff', marginBottom: 10, lineHeight: 1.3 }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 16 }}>
                {s.desc}
              </p>
            </div>
            <div style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 10.5,
              color: 'var(--text-3)',
              padding: '6px 10px',
              borderRadius: 4,
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.04)',
            }}>
              {s.meta}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default ArchitectureSection;
