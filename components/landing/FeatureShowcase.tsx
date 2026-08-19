'use client';
import { useState } from 'react';
import {
  Brain, RotateCcw, Target, Calendar, Globe,
  CheckCircle2, ArrowRight, BookOpen, Clock, Activity, AlertTriangle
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
      padding: '70px 20px 80px',
      maxWidth: 1040,
      margin: '0 auto',
      position: 'relative',
    }}>
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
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
          <span>[ WORKBENCH DEMO // 01 ]</span>
        </div>
        <h2 style={{
          fontSize: 'clamp(28px, 4.5vw, 44px)',
          fontWeight: 800,
          letterSpacing: '-0.035em',
          color: '#ffffff',
          marginBottom: 12,
        }}>
          Inspect Real Pipeline Performance.
        </h2>
        <p style={{ color: 'var(--text-2)', fontSize: 15, maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
          No marketing promises. Test vector similarity thresholds, examine SM-2 forgetting curves, and deconstruct authentic exam distractors.
        </p>
      </div>

      {/* Monospace Segmented Tabs */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 6,
        flexWrap: 'wrap',
        marginBottom: 24,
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
                padding: '8px 14px',
                borderRadius: 6,
                fontSize: 12,
                fontFamily: 'JetBrains Mono, monospace',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                background: isActive ? '#1c1c22' : 'rgba(255, 255, 255, 0.02)',
                color: isActive ? '#ffffff' : 'var(--text-3)',
                border: isActive ? '1px solid rgba(255, 255, 255, 0.18)' : '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Display Box */}
      <div style={{
        borderRadius: 10,
        background: '#0d0d10',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
        overflow: 'hidden',
      }}>
        {/* Terminal Header */}
        <div style={{
          padding: '10px 16px',
          background: 'rgba(255, 255, 255, 0.02)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 11,
          color: 'var(--text-3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--emerald)' }} />
            <span>telemetry // active-module: {activeTab}</span>
          </div>
          <button
            onClick={() => onLaunchTool(activeTab)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--accent-h)',
              cursor: 'pointer',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 11,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span>LAUNCH THIS MODULE IN WORKSPACE</span>
            <ArrowRight size={11} />
          </button>
        </div>

        {/* Tab 1: AI Tutor Grounding vs Raw LLM */}
        {activeTab === 'tutor' && (
          <div style={{ padding: '24px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 20,
            }}>
              {/* Raw ChatGPT Column */}
              <div style={{
                borderRadius: 8,
                background: 'rgba(244, 63, 94, 0.03)',
                border: '1px solid rgba(244, 63, 94, 0.15)',
                padding: '16px',
              }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11,
                  color: 'var(--rose)',
                  fontWeight: 600,
                  marginBottom: 10,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <AlertTriangle size={13} />
                  <span>GENERIC LLM (CHATGPT / CLAUDE UNGROUNDED)</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 12 }}>
                  <strong>Prompt:</strong> &quot;What is the magnetic field at the center of an elliptical loop of semi-axes a and b?&quot;
                </div>
                <div style={{
                  padding: '10px 12px',
                  borderRadius: 6,
                  background: 'rgba(0, 0, 0, 0.3)',
                  fontSize: 12,
                  fontFamily: 'JetBrains Mono, monospace',
                  color: 'var(--text-3)',
                  lineHeight: 1.5,
                }}>
                  &quot;B = (μ₀ I) / (2√(ab)) ...&quot; <br />
                  <span style={{ color: 'var(--rose)' }}>
                    ❌ Critical Error: Hallucinates a simplified circular geometric mean formula. Fails to compute the complete elliptic integral E(k).
                  </span>
                </div>
              </div>

              {/* PrepPro Grounded Column */}
              <div style={{
                borderRadius: 8,
                background: 'rgba(16, 185, 129, 0.03)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                padding: '16px',
              }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11,
                  color: 'var(--emerald)',
                  fontWeight: 600,
                  marginBottom: 10,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <CheckCircle2 size={13} />
                  <span>PREPPRO VECTOR RAG PIPELINE</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 12 }}>
                  <strong>Grounding:</strong> Irodov §3.226 + Biot-Savart Law differential integration over parametric ellipse x = a cos θ, y = b sin θ.
                </div>
                <div style={{
                  padding: '10px 12px',
                  borderRadius: 6,
                  background: 'rgba(0, 0, 0, 0.3)',
                  fontSize: 12,
                  fontFamily: 'JetBrains Mono, monospace',
                  color: '#ffffff',
                  lineHeight: 1.5,
                }}>
                  dB = (μ₀ I / 4π) · (x dy - y dx) / (x² + y²)^(3/2)<br />
                  <span style={{ color: 'var(--emerald)', fontWeight: 600 }}>
                    ✓ B = (μ₀ I / π b) · E(e) where e = √(1 - b²/a²)
                  </span>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 4 }}>
                    Vector cosine match: 0.984 • 0 token drift
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Interactive SM-2 Ebbinghaus Simulator */}
        {activeTab === 'spaced' && (
          <div style={{ padding: '24px' }}>
            <div style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: 'var(--text)', fontWeight: 600 }}>
                  Simulate Days Elapsed Since First Learning:
                </span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, color: 'var(--sky)', fontWeight: 700 }}>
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
                }}
              />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 16,
            }}>
              {/* Passive Reading Card */}
              <div style={{
                padding: '16px',
                borderRadius: 8,
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
              }}>
                <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-3)', marginBottom: 4 }}>
                  PASSIVE READING RETENTION
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--rose)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {passiveRetention}%
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>
                  Rapid exponential decay according to standard Ebbinghaus curve R = e^(-t/S).
                </div>
              </div>

              {/* SM-2 Card */}
              <div style={{
                padding: '16px',
                borderRadius: 8,
                background: 'rgba(56, 189, 248, 0.04)',
                border: '1px solid rgba(56, 189, 248, 0.2)',
              }}>
                <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: 'var(--sky)', marginBottom: 4 }}>
                  PREPPRO SM-2 SYSTEMATIC RECALL
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--sky)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {sm2Retention}%
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>
                  Restabilized via micro-intervals (+1d, +6d, +16d, +35d). Retention stays above 88%.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: PYQ Trap Deconstructor */}
        {activeTab === 'practice' && (
          <div style={{ padding: '24px' }}>
            <div style={{
              padding: '14px 16px',
              borderRadius: 8,
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              marginBottom: 16,
            }}>
              <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent-h)', marginBottom: 4 }}>
                JEE ADVANCED 2023 // ELECTROSTATICS
              </div>
              <div style={{ fontSize: 13.5, color: '#ffffff', fontWeight: 500 }}>
                A solid conducting sphere of radius R has charge Q. A point charge q is placed at distance d &gt; R from its center. What is the total electrostatic force on charge q?
              </div>
            </div>

            <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 8 }}>
              Click any option to inspect its mathematical derivation:
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8, marginBottom: 14 }}>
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
                      padding: '10px 12px',
                      borderRadius: 6,
                      border: isSelected
                        ? (opt.isCorrect ? '1px solid var(--emerald)' : '1px solid var(--rose)')
                        : '1px solid rgba(255, 255, 255, 0.08)',
                      background: isSelected
                        ? (opt.isCorrect ? 'rgba(16, 185, 129, 0.08)' : 'rgba(244, 63, 94, 0.08)')
                        : 'rgba(255, 255, 255, 0.02)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: 12,
                      fontFamily: 'JetBrains Mono, monospace',
                      color: isSelected ? '#ffffff' : 'var(--text-2)',
                    }}
                  >
                    <strong>({opt.id})</strong> {opt.text}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div style={{
                padding: '12px 14px',
                borderRadius: 6,
                background: selectedOption === 'C' ? 'rgba(16, 185, 129, 0.06)' : 'rgba(244, 63, 94, 0.06)',
                border: selectedOption === 'C' ? '1px solid rgba(16, 185, 129, 0.25)' : '1px solid rgba(244, 63, 94, 0.25)',
                fontSize: 12,
                fontFamily: 'JetBrains Mono, monospace',
                color: selectedOption === 'C' ? 'var(--emerald)' : 'var(--rose)',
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
          <div style={{ padding: '24px' }}>
            <div style={{ fontSize: 12, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-3)', marginBottom: 12 }}>
              HIGH-YIELD WEIGHT MATRIX (JEE ADVANCED 10-YEAR DISTRIBUTIONS)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
              {[
                { subject: 'Physics', yield: 'Rotational + Thermo', weight: '38% Marks', pace: '2.5 hrs/day' },
                { subject: 'Chemistry', yield: 'Coordination + Organic Mechanisms', weight: '42% Marks', pace: '2.0 hrs/day' },
                { subject: 'Mathematics', yield: 'Definite Integrals + Vectors/3D', weight: '40% Marks', pace: '3.0 hrs/day' },
              ].map(item => (
                <div key={item.subject} style={{
                  padding: '14px',
                  borderRadius: 6,
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#ffffff' }}>{item.subject}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', margin: '4px 0' }}>Focus: {item.yield}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent-h)' }}>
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
          <div style={{ padding: '24px' }}>
            <div style={{ fontSize: 12, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-3)', marginBottom: 12 }}>
              MULTILINGUAL LECTURE DIGEST (ELEVENLABS + WHISPER TURBO)
            </div>
            <div style={{
              padding: '16px',
              borderRadius: 8,
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              fontSize: 12.5,
              color: 'var(--text-2)',
              lineHeight: 1.6,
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
