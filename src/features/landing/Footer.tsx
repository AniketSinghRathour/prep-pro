'use client';
import { Brain, Heart, Sparkles, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--surface)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      padding: 'clamp(36px, 6vw, 56px) 16px 36px',
      color: 'var(--text-2)',
      fontSize: 13,
      transition: 'background-color 0.25s ease, border-color 0.25s ease',
    }}>
      <div style={{
        maxWidth: 1060,
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 32,
        marginBottom: 40,
      }}>
        {/* Brand Column */}
        <div style={{ maxWidth: 340 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'var(--accent-grad)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 10px rgba(99, 102, 241, 0.35)',
            }}>
              <Brain size={18} color="#ffffff" strokeWidth={2.4} />
            </div>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 18, color: 'var(--text)' }}>
              Prep<span style={{ color: 'var(--accent-light)' }}>Pro</span>
            </span>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.65, color: 'var(--text-3)' }}>
            Intelligent exam preparation engine engineered for JEE Main &amp; Advanced, NEET-UG, and CBSE. Powered by Neon pgvector and LangGraph.
          </p>
        </div>

        {/* Modules Column */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 750, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>
            Core Modules
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13, color: 'var(--text-2)' }}>
            <span>LangGraph AI Tutor</span>
            <span>SM-2 Memory Engine</span>
            <span>PYQ Practice Engine</span>
            <span>Adaptive Scheduler</span>
            <span>Multilingual Auto-Dub</span>
          </div>
        </div>

        {/* Technologies Column */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 750, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>
            Infrastructure
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13, color: 'var(--text-2)' }}>
            <span>Neon Serverless pgvector</span>
            <span>LangGraph StateGraph</span>
            <span>Google Gemini 3.5 Flash Lite</span>
            <span>Groq LPU (llama-3.3)</span>
            <span>Clerk Core 3 Identity</span>
          </div>
        </div>

        {/* Target Exams Column */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 750, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>
            Target Syllabi
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13, color: 'var(--text-2)' }}>
            <span>JEE Main &amp; Advanced</span>
            <span>NEET-UG (Medical)</span>
            <span>CBSE Class 11 &amp; 12</span>
            <span>UPSC Foundation</span>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: 1060,
        margin: '0 auto',
        paddingTop: 24,
        borderTop: '1px solid var(--border)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        fontSize: 12,
        color: 'var(--text-3)',
      }}>
        <div>
          &copy; {new Date().getFullYear()} PrepPro. All rights reserved. Built with precision for serious aspirants.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--emerald)' }} />
          <span>Neon PostgreSQL &amp; pgvector Active</span>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
