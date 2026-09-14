'use client';
import { Brain, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      background: 'rgba(9, 9, 11, 0.95)',
      padding: '48px 20px 36px',
      color: 'var(--text-2)',
      fontSize: 13,
    }}>
      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 28,
        marginBottom: 36,
      }}>
        {/* Brand Column */}
        <div style={{ maxWidth: 320 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'linear-gradient(135deg, var(--accent), #9061f9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Brain size={16} color="#ffffff" strokeWidth={2.2} />
            </div>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--text)' }}>
              Prep<span style={{ color: 'var(--accent-h)' }}>Pro</span>
            </span>
          </div>
          <p style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--text-3)' }}>
            Intelligent exam preparation engine engineered for JEE Main &amp; Advanced, NEET-UG, and CBSE. Powered by Neon pgvector and LangGraph.
          </p>
        </div>

        {/* Modules Column */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
            Core Modules
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: 'var(--text-2)' }}>
            <span>LangGraph AI Tutor</span>
            <span>SM-2 Memory Engine</span>
            <span>PYQ Practice Engine</span>
            <span>Adaptive Scheduler</span>
            <span>Multilingual Auto-Dub</span>
          </div>
        </div>

        {/* Technologies Column */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
            Technology
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: 'var(--text-2)' }}>
            <span>Neon PostgreSQL &amp; pgvector</span>
            <span>LangGraph StateGraph</span>
            <span>Google Gemini 3.5 Flash Lite</span>
            <span>Groq LPU (gpt-oss-120b)</span>
            <span>Clerk Authentication</span>
          </div>
        </div>

        {/* Open Source / Status */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
            Target Exams
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: 'var(--text-2)' }}>
            <span>JEE Main &amp; Advanced</span>
            <span>NEET-UG (Medical)</span>
            <span>CBSE Class 11 &amp; 12</span>
            <span>UPSC Foundation</span>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        paddingTop: 24,
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>Powered by Neon Serverless Cloud</span>
        </div>
      </div>
    </footer>
  );
}
