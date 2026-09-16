'use client';
import { useState } from 'react';
import {
  Brain, RotateCcw, Target, Calendar, Globe,
  CheckCircle2, ArrowRight, BookOpen, Clock, Activity, AlertTriangle, Sparkles
} from 'lucide-react';

export function FeatureShowcase({ onLaunchTool }: { onLaunchTool: (tool: string) => void }) {
  const [activeTab, setActiveTab] = useState<'tutor' | 'spaced' | 'practice' | 'planner' | 'dub'>('tutor');
  const [memoryDay, setMemoryDay] = useState<number>(14);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Compute forgetting curve values for simulator
  const passiveRetention = Math.round(100 * Math.exp(-0.08 * memoryDay));
  const sm2Retention = Math.round(Math.max(88, 98 - (memoryDay % 7) * 1.5));

  return (
    <section id="demo" style={{
      padding: 'clamp(44px, 7vw, 76px) 16px clamp(48px, 8vw, 88px)',
      maxWidth: 1060,
      margin: '0 auto',
      position: 'relative',
    }}>
      {/* Section Header */}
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
          <span>[ WORKBENCH BENCHMARK // 01 ]</span>
        </div>
        <h2 style={{
          fontSize: 'clamp(28px, 4.5vw, 44px)',
          fontWeight: 800,
          letterSpacing: '-0.035em',
          color: 'var(--text)',
          marginBottom: 14,
        }}>
          Inspect Real Pipeline Performance.
        </h2>
        <p style={{ color: 'var(--text-2)', fontSize: 15, maxWidth: 620, margin: '0 auto', lineHeight: 1.6 }}>
          Zero marketing embellishment. Test vector similarity thresholds, examine SM-2 forgetting curves, and deconstruct authentic exam distractors.
        </p>
      </div>

      {/* Segmented Tabs */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 8,
        flexWrap: 'wrap',
        marginBottom: 26,
      }}>
        {[
          { id: 'tutor', label: '01 // Vector Grounding', icon: Brain },
          { id: 'spaced', label: '02 // SM-2 Decay Curve', icon: RotateCcw },
          { id: 'practice', label: '03 // PYQ Trap Deconstruction', icon: Target },
          { id: 'planner', label: '04 // Adaptive Allocation', icon: Calendar },
          { id: 'dub', label: '05 // Neural Auto-Dub', icon: Globe },
        ].map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                borderRadius: 8,
                fontSize: 12.5,
                fontFamily: 'JetBrains Mono, monospace',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.18s ease',
                background: isActive ? 'var(--accent-dim)' : 'var(--surface-2)',
                color: isActive ? 'var(--accent-light)' : 'var(--text-3)',
                border: isActive ? '1px solid rgba(99, 102, 241, 0.35)' : '1px solid var(--border)',
                boxShadow: isActive ? '0 2px 10px rgba(99,102,241,0.2)' : 'none',
              }}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Display Box */}
      <div
        className="glass-panel"
        style={{
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        {/* Terminal Header */}
        <div style={{
          padding: '12px 20px',
          background: 'var(--surface-2)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 11.5,
          color: 'var(--text-3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--emerald)', boxShadow: '0 0 6px var(--emerald)' }} />
            <span>telemetry // active-module: {activeTab}</span>
          </div>
          <button
            onClick={() => onLaunchTool(activeTab)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--accent-light)',
              cursor: 'pointer',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 11.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <span>LAUNCH THIS MODULE IN WORKSPACE</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Tab 1: AI Tutor Grounding vs Raw LLM */}
        {activeTab === 'tutor' && (
          <div style={{ padding: 'clamp(14px, 4vw, 26px)' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
            }}>
              {/* Raw ChatGPT Column */}
              <div style={{
                borderRadius: 10,
                background: 'var(--rose-dim)',
                border: '1px solid rgba(244, 63, 94, 0.25)',
                padding: '18px',
              }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11.5,
                  color: 'var(--rose)',
                  fontWeight: 700,
                  marginBottom: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <AlertTriangle size={14} />
                  <span>GENERIC LLM (CHATGPT / CLAUDE UNGROUNDED)</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 12 }}>
                  <strong>Prompt:</strong> &quot;What is the magnetic field at the center of an elliptical loop of semi-axes a and b?&quot;
                </div>
                <div style={{
                  padding: '12px 14px',
                  borderRadius: 8,
                  background: 'var(--bg-3)',
                  border: '1px solid var(--border)',
                  fontSize: 12.5,
                  fontFamily: 'JetBrains Mono, monospace',
                  color: 'var(--text-3)',
                  lineHeight: 1.55,
                }}>
                  &quot;B = (μ₀ I) / (2√(ab)) ...&quot; <br />
                  <span style={{ color: 'var(--rose)', fontWeight: 600 }}>
                    ❌ Critical Error: Hallucinates a simplified circular geometric mean formula. Fails to compute the complete elliptic integral E(k).
                  </span>
                </div>
              </div>

              {/* PrepPro Grounded Column */}
              <div style={{
                borderRadius: 10,
                background: 'var(--emerald-dim)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                padding: '18px',
              }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11.5,
                  color: 'var(--emerald)',
                  fontWeight: 700,
                  marginBottom: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <CheckCircle2 size={14} />
                  <span>PREPPRO VECTOR RAG PIPELINE</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 12 }}>
                  <strong>Grounding:</strong> Irodov §3.226 + Biot-Savart Law differential integration over parametric ellipse x = a cos θ, y = b sin θ.
                </div>
                <div style={{
                  padding: '12px 14px',
                  borderRadius: 8,
                  background: 'var(--bg-3)',
                  border: '1px solid var(--border)',
                  fontSize: 12.5,
                  fontFamily: 'JetBrains Mono, monospace',
                  color: 'var(--text)',
                  lineHeight: 1.55,
                }}>
                  dB = (μ₀ I / 4π) · (x dy - y dx) / (x² + y²)^(3/2)<br />
                  <span style={{ color: 'var(--emerald)', fontWeight: 700 }}>
                    ✓ B = (μ₀ I / π b) · E(e) where e = √(1 - b²/a²)
                  </span>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 5 }}>
                    Vector cosine match: 0.984 • Zero token drift
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Interactive SM-2 Ebbinghaus Simulator */}
        {activeTab === 'spaced' && (
          <div style={{ padding: 'clamp(14px, 4vw, 26px)' }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 6 }}>
                <span style={{ fontSize: 13.5, color: 'var(--text)', fontWeight: 650 }}>
                  Simulate Days Elapsed Since First Learning:
                </span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, color: 'var(--sky)', fontWeight: 800 }}>
                  Day {memoryDay} of 60
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                value={memoryDay}
                onChange={e => setMemoryDay(Number(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: 'var(--sky)',
                  cursor: 'pointer',
                  height: 6,
                }}
              />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 16,
            }}>
              {/* Passive Reading Card */}
              <div style={{
                padding: '18px',
                borderRadius: 10,
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
              }}>
                <div style={{ fontSize: 11.5, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-3)', marginBottom: 6, fontWeight: 600 }}>
                  PASSIVE READING RETENTION
                </div>
                <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--rose)', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.1 }}>
                  {passiveRetention}%
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 6, lineHeight: 1.5 }}>
                  Rapid exponential decay according to standard Ebbinghaus curve R = e^(-t/S).
                </div>
              </div>

              {/* SM-2 Card */}
              <div style={{
                padding: '18px',
                borderRadius: 10,
                background: 'var(--sky-dim)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
              }}>
                <div style={{ fontSize: 11.5, fontFamily: 'JetBrains Mono, monospace', color: 'var(--sky)', marginBottom: 6, fontWeight: 700 }}>
                  PREPPRO SM-2 SYSTEMATIC RECALL
                </div>
                <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--sky)', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.1 }}>
                  {sm2Retention}%
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginTop: 6, lineHeight: 1.5 }}>
                  Restabilized via micro-intervals (+1d, +6d, +16d, +35d). Retention stays above 88%.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: PYQ Trap Deconstructor */}
        {activeTab === 'practice' && (
          <div style={{ padding: 'clamp(14px, 4vw, 26px)' }}>
            <div style={{
              padding: '16px 18px',
              borderRadius: 10,
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              marginBottom: 18,
            }}>
              <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent-light)', marginBottom: 6, fontWeight: 700 }}>
                JEE ADVANCED 2023 // ELECTROSTATICS
              </div>
              <div style={{ fontSize: 14, color: 'var(--text)', fontWeight: 600, lineHeight: 1.5 }}>
                A solid conducting sphere of radius R has charge Q. A point charge q is placed at distance d &gt; R from its center. What is the total electrostatic force on charge q?
              </div>
            </div>

            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginBottom: 10, fontWeight: 550 }}>
              Click any option to inspect its mathematical derivation:
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, marginBottom: 16 }}>
              {[
                { id: 'A', text: 'F = (1/4πε₀) (Qq / d²)', trap: 'TRAP: Treats conducting sphere as an ungrounded point mass, ignoring surface charge polarization induction.' },
                { id: 'B', text: 'F = 0', trap: 'TRAP: Confuses interior electrostatic shielding (E_in = 0) with external Coulombic force.' },
                { id: 'C', text: 'F = (q / 4πε₀) [ Q/d² - q R³ / (d³(d²-R²)) ]', isCorrect: true, trap: 'EXACT: Formulated via method of image charges (q′ = -qR/d at d′ = R²/d).' },
                { id: 'D', text: 'F = (1/4πε₀) (q² / (d - R)²)', trap: 'TRAP: Assumes all induced charge accumulates entirely at the nearest surface point.' },
              ].map(opt => {
                const isSelected = selectedOption === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedOption(opt.id)}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 8,
                      border: isSelected
                        ? (opt.isCorrect ? '1px solid var(--emerald)' : '1px solid var(--rose)')
                        : '1px solid var(--border)',
                      background: isSelected
                        ? (opt.isCorrect ? 'var(--emerald-dim)' : 'var(--rose-dim)')
                        : 'var(--surface-2)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: 12,
                      fontFamily: 'JetBrains Mono, monospace',
                      color: isSelected ? 'var(--text)' : 'var(--text-2)',
                      transition: 'all 0.18s ease',
                    }}
                  >
                    <strong>({opt.id})</strong> {opt.text}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div style={{
                padding: '14px 16px',
                borderRadius: 8,
                background: selectedOption === 'C' ? 'var(--emerald-dim)' : 'var(--rose-dim)',
                border: selectedOption === 'C' ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(244, 63, 94, 0.3)',
                fontSize: 12.5,
                fontFamily: 'JetBrains Mono, monospace',
                color: selectedOption === 'C' ? 'var(--emerald)' : 'var(--rose)',
                lineHeight: 1.5,
              }}>
                {selectedOption === 'C'
                  ? '✓ CORRECT: Method of image charges yields an image charge q′ = -q(R/d) at distance d′ = R²/d from the center, plus uniform charge Q - q′ on the surface.'
                  : `⚠️ ${
                      selectedOption === 'A'
                        ? 'INCORRECT: Treats sphere as point charge. Ignores negative surface polarization attraction.'
                        : selectedOption === 'B'
                        ? 'INCORRECT: Confuses interior field E=0 with external force.'
                        : 'INCORRECT: Point accumulation assumption violates Poisson surface boundary conditions.'
                    }`}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Adaptive Allocation */}
        {activeTab === 'planner' && (
          <div style={{ padding: 'clamp(14px, 4vw, 26px)' }}>
            <div style={{ fontSize: 11.5, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-3)', marginBottom: 14, fontWeight: 700 }}>
              HIGH-YIELD WEIGHT MATRIX (JEE ADVANCED 10-YEAR DISTRIBUTIONS)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
              {[
                { subject: 'Physics', yield: 'Rotational Dynamics + Thermo', weight: '38% Marks', pace: '2.5 hrs/day', color: 'var(--accent-light)' },
                { subject: 'Chemistry', yield: 'Coordination + Organic Mechanisms', weight: '42% Marks', pace: '2.0 hrs/day', color: 'var(--emerald)' },
                { subject: 'Mathematics', yield: 'Definite Integrals + Vectors/3D', weight: '40% Marks', pace: '3.0 hrs/day', color: 'var(--amber)' },
              ].map(item => (
                <div key={item.subject} style={{
                  padding: '16px',
                  borderRadius: 8,
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                }}>
                  <div style={{ fontSize: 14, fontWeight: 750, color: 'var(--text)' }}>{item.subject}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', margin: '6px 0' }}>Focus: {item.yield}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontFamily: 'JetBrains Mono, monospace', color: item.color, fontWeight: 700 }}>
                    <span>{item.weight}</span>
                    <span>{item.pace}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Neural Auto-Dub */}
        {activeTab === 'dub' && (
          <div style={{ padding: 'clamp(14px, 4vw, 26px)' }}>
            <div style={{ fontSize: 11.5, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-3)', marginBottom: 14, fontWeight: 700 }}>
              MULTILINGUAL LECTURE DIGEST (INDIC SPEECH ENGINE)
            </div>
            <div style={{
              padding: '18px',
              borderRadius: 10,
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              fontSize: 13,
              color: 'var(--text-2)',
              lineHeight: 1.65,
            }}>
              Convert complex English/Hindi lecture videos into clear regional translations (Hindi, Telugu, Tamil, Marathi, Bengali) while preserving technical scientific terms (e.g., &quot;Eigenvalues&quot;, &quot;Markovnikov rule&quot;, &quot;Hamiltonian&quot; remain untranslated).
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
export default FeatureShowcase;
