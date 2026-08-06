'use client';
import { ArrowRight, Sparkles, ShieldCheck, Database, Zap, Cpu } from 'lucide-react';
import { GoogleIcon } from './Navbar';
import { SignedIn, SignedOut, SignUpButton } from '@clerk/nextjs';

interface HeroSectionProps {
  onEnterApp: () => void;
}

export function HeroSection({ onEnterApp }: HeroSectionProps) {
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  return (
    <section style={{
      position: 'relative',
      padding: '72px 20px 60px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      overflow: 'hidden',
    }}>
      {/* Targeted Focal Glow (Strictly behind hero center, not covering the whole page) */}
      <div style={{
        position: 'absolute',
        top: '15%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 720,
        height: 420,
        background: 'radial-gradient(ellipse 650px 360px at 50% 50%, rgba(109, 94, 245, 0.22) 0%, rgba(109, 94, 245, 0.05) 55%, transparent 75%)',
        pointerEvents: 'none',
        zIndex: 0,
        filter: 'blur(30px)',
      }} />

      {/* Hero Content Container */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 900, margin: '0 auto' }}>
        {/* Top Announcement Pill */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 14px',
          borderRadius: 30,
          background: 'rgba(28, 28, 31, 0.8)',
          border: '1px solid rgba(109, 94, 245, 0.3)',
          backdropFilter: 'blur(8px)',
          marginBottom: 26,
          boxShadow: '0 4px 18px rgba(0, 0, 0, 0.35)',
        }}>
          <Sparkles size={14} color="var(--accent-h)" />
          <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-2)' }}>
            Grounded by <strong style={{ color: 'var(--accent-h)' }}>Neon pgvector</strong> &amp; <strong style={{ color: 'var(--emerald)' }}>Gemini 3.5 Flash Lite</strong>
          </span>
        </div>

        {/* Primary Headline (Centered, High Impact) */}
        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: '-0.035em',
          marginBottom: 20,
          color: 'var(--text)',
        }}>
          Master Hard Concepts. <br />
          <span style={{
            background: 'linear-gradient(135deg, #c4b5fd 0%, #8b5cf6 50%, #38bdf8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Retain Forever.
          </span>{' '}
          Ace Every PYQ.
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(15px, 2vw, 18px)',
          lineHeight: 1.6,
          color: 'var(--text-2)',
          maxWidth: 720,
          margin: '0 auto 36px',
        }}>
          A serious, stateful study engine built for <strong>JEE Main &amp; Advanced, NEET-UG, and CBSE</strong>.
          Grounded semantic RAG, mathematically verified derivations, and automated SM-2 spaced repetition.
          Zero hallucinations, zero memory loss.
        </p>

        {/* Centered CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: 12,
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: 44,
        }}>
          {hasClerk ? (
            <>
              <SignedOut>
                <SignUpButton mode="modal">
                  <button
                    className="btn btn-primary"
                    style={{
                      height: 48,
                      padding: '0 24px',
                      fontSize: 15,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      borderRadius: 12,
                      boxShadow: '0 8px 24px rgba(109, 94, 245, 0.35)',
                    }}
                  >
                    <GoogleIcon size={18} />
                    <span>Continue with Google</span>
                  </button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <button
                  onClick={onEnterApp}
                  className="btn btn-primary"
                  style={{
                    height: 48,
                    padding: '0 24px',
                    fontSize: 15,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    borderRadius: 12,
                    boxShadow: '0 8px 24px rgba(109, 94, 245, 0.35)',
                  }}
                >
                  <span>Launch Workspace</span>
                  <ArrowRight size={16} />
                </button>
              </SignedIn>
            </>
          ) : (
            <button
              onClick={onEnterApp}
              className="btn btn-primary"
              style={{
                height: 48,
                padding: '0 24px',
                fontSize: 15,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                borderRadius: 12,
                boxShadow: '0 8px 24px rgba(109, 94, 245, 0.35)',
              }}
            >
              <GoogleIcon size={18} />
              <span>Continue with Google</span>
            </button>
          )}

          <button
            onClick={onEnterApp}
            className="btn btn-ghost"
            style={{
              height: 48,
              padding: '0 22px',
              fontSize: 14.5,
              fontWeight: 500,
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.12)',
              background: 'rgba(28, 28, 31, 0.6)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span>Explore Live Demo</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Engine Specs Box (Selective targeted background card with grid, not whole page) */}
        <div style={{
          maxWidth: 780,
          margin: '0 auto',
          padding: '16px 20px',
          borderRadius: 16,
          background: 'rgba(24, 24, 27, 0.75)',
          border: '1px solid rgba(255, 255, 255, 0.09)',
          backdropFilter: 'blur(16px)',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.45)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(16, 185, 129, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={16} color="var(--emerald)" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>4.2s Latency</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Gemini 3.5 Flash Lite</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(109, 94, 245, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Database size={16} color="var(--accent-h)" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>768-Dim Vectors</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Neon pgvector Cosine</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(56, 189, 248, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Cpu size={16} color="var(--sky)" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>LangGraph Agent</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Stateful Thread Memory</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(245, 158, 11, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={16} color="var(--amber)" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>SM-2 Algorithm</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Optimized Retention Curve</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
