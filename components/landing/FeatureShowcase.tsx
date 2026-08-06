'use client';
import { useState } from 'react';
import {
  Brain, RotateCcw, Target, Calendar, Globe,
  CheckCircle2, ArrowRight, Sparkles, BookOpen, Clock, Activity
} from 'lucide-react';

export function FeatureShowcase({ onLaunchTool }: { onLaunchTool: (tool: string) => void }) {
  const [activeTab, setActiveTab] = useState<'tutor' | 'spaced' | 'practice' | 'planner' | 'dub'>('tutor');

  return (
    <section id="demo" style={{
      padding: '60px 20px 80px',
      maxWidth: 1100,
      margin: '0 auto',
      position: 'relative',
    }}>
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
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
          <Sparkles size={13} />
          <span>Interactive Preview</span>
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, letterSpacing: '-0.025em', marginBottom: 12 }}>
          Experience the Difference.
        </h2>
        <p style={{ color: 'var(--text-2)', fontSize: 16, maxWidth: 600, margin: '0 auto' }}>
          Explore real modules running with verified formulas, pgvector grounding, and SM-2 spaced repetition.
        </p>
      </div>

      {/* Tabs Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 8,
        flexWrap: 'wrap',
        marginBottom: 24,
      }}>
        {[
          { id: 'tutor', label: 'AI Tutor RAG', icon: Brain },
          { id: 'spaced', label: 'SM-2 Memory', icon: RotateCcw },
          { id: 'practice', label: 'PYQ Practice', icon: Target },
          { id: 'planner', label: 'Adaptive Planner', icon: Calendar },
          { id: 'dub', label: 'Lecture Auto-Dub', icon: Globe },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '9px 18px',
                borderRadius: 12,
                fontSize: 13.5,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                background: isActive ? 'var(--accent)' : 'rgba(28, 28, 31, 0.65)',
                color: isActive ? '#ffffff' : 'var(--text-2)',
                border: isActive ? '1px solid var(--accent-h)' : '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: isActive ? '0 4px 16px rgba(109, 94, 245, 0.35)' : 'none',
              }}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Display Window */}
      <div style={{
        borderRadius: 20,
        background: 'rgba(18, 18, 20, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        overflow: 'hidden',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
      }}>
        {/* Terminal Header Bar */}
        <div style={{
          padding: '12px 20px',
          background: 'rgba(24, 24, 27, 0.95)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#eab308', display: 'inline-block' }} />
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
            <span style={{ fontSize: 12, color: 'var(--text-3)', marginLeft: 8, fontFamily: 'JetBrains Mono, monospace' }}>
              preppro-engine // {activeTab}.module
            </span>
          </div>
          <button
            onClick={() => onLaunchTool(activeTab)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'none',
              border: 'none',
              color: 'var(--accent-h)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <span>Open in App</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Tab 1: AI Tutor RAG */}
        {activeTab === 'tutor' && (
          <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'white', fontWeight: 700, fontSize: 12 }}>
                U
              </div>
              <div style={{ padding: '12px 16px', borderRadius: '3px 14px 14px 14px', background: 'rgba(109, 94, 245, 0.1)', border: '1px solid rgba(109, 94, 245, 0.25)', maxWidth: '85%' }}>
                <p style={{ fontSize: 14, color: 'var(--text)', fontWeight: 500 }}>
                  Can you explain Newton's Second Law with formula and how to set up tension equations for Atwood's machine in JEE?
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(109, 94, 245, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Brain size={16} color="var(--accent-h)" />
              </div>
              <div style={{ padding: '16px 20px', borderRadius: '14px 14px 14px 3px', background: 'rgba(28, 28, 31, 0.9)', border: '1px solid rgba(255, 255, 255, 0.08)', maxWidth: '90%' }}>
                {/* Citation Pill */}
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px', borderRadius: 6, background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.25)', fontSize: 11.5, color: 'var(--emerald)', marginBottom: 12 }}>
                  <CheckCircle2 size={12} />
                  <span>Verified Grounding: Neon pgvector (NCERT Physics Vol 1, Ch 5)</span>
                </div>

                <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text)', marginBottom: 12 }}>
                  <strong>Newton's Second Law</strong> states that the rate of change of momentum is directly proportional to applied net force:
                </p>
                <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(0, 0, 0, 0.35)', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#38bdf8', marginBottom: 12 }}>
                  F_net = dp/dt = m · a (for constant mass)
                </div>
                <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--text-2)', marginBottom: 8 }}>
                  For an Atwood Machine with masses <strong>m₁ &gt; m₂</strong> over a frictionless pulley:
                </p>
                <ul style={{ paddingLeft: 20, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7 }}>
                  <li>Block 1 Equation: <code>m₁g - T = m₁a</code></li>
                  <li>Block 2 Equation: <code>T - m₂g = m₂a</code></li>
                  <li>Adding yields acceleration: <code>a = g(m₁ - m₂) / (m₁ + m₂)</code></li>
                  <li>Tension in string: <code>T = (2 · m₁ · m₂ · g) / (m₁ + m₂)</code></li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Spaced Repetition Flashcard */}
        {activeTab === 'spaced' && (
          <div style={{ padding: '36px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{
              width: '100%',
              maxWidth: 580,
              padding: '28px',
              borderRadius: 16,
              background: 'rgba(28, 28, 31, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.4)',
              marginBottom: 20,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ fontSize: 12, padding: '3px 10px', borderRadius: 6, background: 'rgba(56, 189, 248, 0.12)', color: 'var(--sky)', fontWeight: 600 }}>
                  Physics · Electromagnetism
                </span>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'JetBrains Mono, monospace' }}>
                  Ease Factor: 2.50 | Repetition #3
                </span>
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
                Faraday's Law of Electromagnetic Induction
              </h3>
              <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 16 }}>
                What is the mathematical formulation of induced EMF, and which fundamental law accounts for the negative sign?
              </p>
              <div style={{ padding: '12px', borderRadius: 8, background: 'rgba(0,0,0,0.3)', color: 'var(--emerald)', fontFamily: 'JetBrains Mono, monospace', fontSize: 13.5 }}>
                ε = -N · (dΦ_B / dt)  — Negative sign governed by Lenz's Law (Conservation of Energy)
              </div>
            </div>

            {/* SM-2 Buttons */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button className="btn btn-ghost" style={{ fontSize: 12.5, color: 'var(--rose)' }}>Again (&lt;10m)</button>
              <button className="btn btn-ghost" style={{ fontSize: 12.5, color: 'var(--amber)' }}>Hard (2d)</button>
              <button className="btn btn-primary" style={{ fontSize: 12.5 }}>Good (6d)</button>
              <button className="btn btn-ghost" style={{ fontSize: 12.5, color: 'var(--emerald)' }}>Easy (12d)</button>
            </div>
          </div>
        )}

        {/* Tab 3: PYQ Practice Question */}
        {activeTab === 'practice' && (
          <div style={{ padding: '32px 24px', maxWidth: 720, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 12, padding: '3px 10px', borderRadius: 6, background: 'rgba(244, 63, 94, 0.12)', color: 'var(--rose)', fontWeight: 600 }}>
                JEE Main 2023 PYQ · Hard
              </span>
              <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Question 1 of 5</span>
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.5, marginBottom: 18 }}>
              A particle of mass m executes simple harmonic motion with amplitude A and angular frequency ω. At what displacement from the mean position does the kinetic energy equal the potential energy?
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10, marginBottom: 18 }}>
              {['A) x = A / 2', 'B) x = A / √2', 'C) x = A / 4', 'D) x = √3 A / 2'].map((opt, i) => (
                <div
                  key={i}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 10,
                    background: i === 1 ? 'rgba(16, 185, 129, 0.12)' : 'rgba(28, 28, 31, 0.7)',
                    border: i === 1 ? '1px solid var(--emerald)' : '1px solid rgba(255, 255, 255, 0.08)',
                    color: i === 1 ? 'var(--emerald)' : 'var(--text)',
                    fontSize: 13.5,
                    fontWeight: 500,
                  }}
                >
                  {opt} {i === 1 && '✓ Correct'}
                </div>
              ))}
            </div>
            <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', fontSize: 12.5, color: 'var(--text-2)' }}>
              <strong>Step-by-Step Derivation:</strong> KE = 1/2 m ω² (A² - x²) and PE = 1/2 m ω² x². Equating both yields A² - x² = x² → 2x² = A² → <strong>x = A / √2</strong>.
            </div>
          </div>
        )}

        {/* Tab 4: Adaptive Planner */}
        {activeTab === 'planner' && (
          <div style={{ padding: '28px 24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
              {[
                { day: 'Monday', subject: 'Physics', topic: 'Rotational Dynamics (Torque & MOI)', hours: '3.5h', type: 'High Priority' },
                { day: 'Tuesday', subject: 'Chemistry', topic: 'Thermodynamics & Carnot Cycle', hours: '3.0h', type: 'Core Study' },
                { day: 'Wednesday', subject: 'Mathematics', topic: 'Definite Integration & Area', hours: '3.5h', type: 'Practice PYQ' },
                { day: 'Thursday', subject: 'Revision', topic: 'Spaced Review (Day 7 Retention)', hours: '2.5h', type: 'Review Engine' },
              ].map((item, idx) => (
                <div key={idx} style={{ padding: '16px', borderRadius: 12, background: 'rgba(28, 28, 31, 0.7)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{item.day}</span>
                    <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 6, background: 'rgba(109, 94, 245, 0.15)', color: 'var(--accent-h)' }}>{item.hours}</span>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--sky)', marginBottom: 4 }}>{item.subject}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.4 }}>{item.topic}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Multilingual Video Dub */}
        {activeTab === 'dub' && (
          <div style={{ padding: '32px 24px', textAlign: 'center' }}>
            <div style={{ maxWidth: 640, margin: '0 auto', padding: '20px', borderRadius: 14, background: 'rgba(28, 28, 31, 0.7)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 10 }}>Original English Transcript:</div>
              <p style={{ fontSize: 14, color: 'var(--text)', fontStyle: 'italic', marginBottom: 16 }}>
                "In electrostatics, electric flux through a closed surface is equal to the enclosed charge divided by epsilon naught."
              </p>
              <div style={{ fontSize: 13, color: 'var(--accent-h)', marginBottom: 8, fontWeight: 600 }}>Translated &amp; Synced to Hindi (हिन्दी):</div>
              <p style={{ fontSize: 15, color: 'var(--emerald)', fontWeight: 500, marginBottom: 16 }}>
                "इलेक्ट्रोस्टैटिक्स में, किसी बंद सतह से गुजरने वाला विद्युत फ्लक्स उसमें मौजूद आवेश को एप्सिलॉन नॉट से विभाजित करने के बराबर होता है।"
              </p>
              <span style={{ fontSize: 11.5, padding: '3px 10px', borderRadius: 6, background: 'rgba(16, 185, 129, 0.12)', color: 'var(--emerald)' }}>
                Audio Latency: 220ms · 12 Indian Languages Supported
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
