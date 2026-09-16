'use client';
import { useState, useEffect, useRef } from 'react';
import { recordSession } from '@/core/services/store';
import { Play, Pause, Square, Timer, Coffee, ChevronDown, Maximize2 } from 'lucide-react';

interface TimerProps { subject?: string; }

export default function StudyTimer({ subject = 'General' }: TimerProps) {
  const [running, setRunning]         = useState(false);
  const [elapsed, setElapsed]         = useState(0);
  const [mode, setMode]               = useState<'pomodoro' | 'stopwatch'>('pomodoro');
  const [pomodoroMins, setPomodoroMins] = useState(25);
  const [breakMins, setBreakMins]     = useState(5);
  const [phase, setPhase]             = useState<'work' | 'break'>('work');
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [minimized, setMinimized]     = useState(false);
  const intervalRef  = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const pomodoroTotal = (phase === 'work' ? pomodoroMins : breakMins) * 60;
  const timeLeft      = mode === 'pomodoro' ? pomodoroTotal - elapsed : elapsed;

  useEffect(() => {
    if (running) {
      startTimeRef.current = Date.now() - elapsed * 1000;
      intervalRef.current  = setInterval(() => {
        const newElapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
        setElapsed(newElapsed);
        if (mode === 'pomodoro' && newElapsed >= pomodoroTotal) {
          if (phase === 'work') {
            logSession(pomodoroMins * 60);
            setPomodoroCount(c => c + 1);
            setPhase('break');
          } else {
            setPhase('work');
          }
          setElapsed(0);
          startTimeRef.current = Date.now();
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(`PrepPro: ${phase === 'work' ? 'Break time!' : 'Back to study!'}`, {
              body: phase === 'work' ? `Take a ${breakMins}m break.` : `Continue with ${subject}`,
            });
          }
        }
      }, 500);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, mode, phase, pomodoroTotal]);

  const logSession = async (durationSeconds: number) => {
    await recordSession({
      subject,
      duration: durationSeconds,
      quality: 4,
      date: new Date().toISOString(),
    });
  };

  const stop = () => {
    setRunning(false);
    if (mode === 'stopwatch' && elapsed > 60) logSession(elapsed);
    setElapsed(0); setPhase('work');
  };

  const fmt = (s: number) => {
    const a = Math.abs(s);
    return `${Math.floor(a / 60).toString().padStart(2, '0')}:${(a % 60).toString().padStart(2, '0')}`;
  };

  const progress     = mode === 'pomodoro' ? (elapsed / pomodoroTotal) * 100 : 0;
  const circ         = 2 * Math.PI * 50;
  const isBreak      = phase === 'break';

  return (
    <div className="study-timer-container">
      {minimized ? (
        <div
          className="card glass-panel"
          onClick={() => setMinimized(false)}
          style={{
            padding: '8px 14px',
            borderRadius: 100,
            border: '1px solid var(--border)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'var(--surface-2)',
            transition: 'all 0.2s ease',
          }}
        >
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            background: running ? 'var(--emerald)' : 'var(--amber)',
            boxShadow: running ? '0 0 8px var(--emerald)' : 'none',
          }} />
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 13, fontWeight: 700, color: 'var(--accent-h)' }}>
            {fmt(timeLeft)}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); setRunning(!running); }}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: running ? 'var(--amber)' : 'var(--emerald)',
              display: 'flex', alignItems: 'center', padding: 2,
            }}
          >
            {running ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <Maximize2 size={12} color="var(--text-3)" style={{ marginLeft: 2 }} />
        </div>
      ) : (
        <div className="card glass-panel" style={{ width: 216, borderRadius: 16, border: '1px solid var(--border)', boxShadow: '0 16px 40px rgba(0,0,0,0.3)', overflow: 'hidden' }}>
          {/* Mode toggle & minimize */}
          <div style={{ display: 'flex', background: 'var(--surface-2)', padding: 4, gap: 4, borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
            {(['pomodoro', 'stopwatch'] as const).map(m => (
              <button key={m} onClick={() => { setMode(m); setElapsed(0); setRunning(false); }} style={{
                flex: 1, padding: '6px 0', borderRadius: 8, border: 'none',
                background: mode === m ? 'var(--accent)' : 'transparent',
                color: mode === m ? '#ffffff' : 'var(--text-3)',
                cursor: 'pointer', fontSize: 11.5, fontWeight: 600, transition: 'all 0.18s ease',
                fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                boxShadow: mode === m ? '0 2px 8px rgba(99,102,241,0.3)' : 'none',
              }}>
                {m === 'pomodoro' ? <><Coffee size={12} />Focus</> : <><Timer size={12} />Timer</>}
              </button>
            ))}
            <button
              onClick={() => setMinimized(true)}
              title="Minimize timer"
              style={{
                width: 26, height: 26, borderRadius: 6, border: 'none',
                background: 'transparent', color: 'var(--text-3)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <ChevronDown size={14} />
            </button>
          </div>

          <div style={{ padding: '16px 18px 16px' }}>
            {/* Timer display */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              {mode === 'pomodoro' ? (
                <div style={{ position: 'relative', width: 112, height: 112 }}>
                  <svg width="112" height="112" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="56" cy="56" r="50" fill="none" stroke="var(--bg-3)" strokeWidth="6" />
                    <circle cx="56" cy="56" r="50" fill="none"
                      stroke={isBreak ? 'var(--emerald)' : 'var(--accent)'}
                      strokeWidth="6" strokeDasharray={circ}
                      strokeDashoffset={circ * (1 - progress / 100)}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-dashoffset 0.5s ease' }} />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: 21, fontWeight: 700, color: isBreak ? 'var(--emerald)' : 'var(--accent-h)' }}>
                      {fmt(timeLeft)}
                    </div>
                    <div className="section-label" style={{ marginTop: 2, color: isBreak ? 'var(--emerald)' : 'var(--text-3)', fontSize: 10 }}>
                      {isBreak ? 'break' : 'focus'}
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 32, fontWeight: 700, color: 'var(--accent-h)', padding: '10px 0' }}>
                  {fmt(elapsed)}
                </div>
              )}
            </div>

            {/* Pomodoro dots */}
            {mode === 'pomodoro' && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 12 }}>
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} style={{
                    width: 7, height: 7, borderRadius: '50%',
                    background: i < (pomodoroCount % 4) ? 'var(--accent)' : 'var(--bg-3)',
                    transition: 'background 0.3s',
                  }} />
                ))}
              </div>
            )}

            {/* Subject */}
            <div style={{ textAlign: 'center', marginBottom: 12 }}>
              <span className="badge badge-purple" style={{ fontSize: 11, fontWeight: 600 }}>{subject}</span>
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => { setRunning(!running); if ('Notification' in window) Notification.requestPermission(); }}
                style={{
                  flex: 1, padding: '9px 0', borderRadius: 9, border: 'none',
                  background: running ? 'var(--amber-dim)' : 'var(--accent-grad)',
                  color: running ? 'var(--amber)' : '#ffffff',
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'all 0.2s',
                  boxShadow: running ? 'none' : '0 4px 14px rgba(99,102,241,0.3)',
                }}>
                {running ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Start</>}
              </button>
              <button onClick={stop} style={{
                padding: '9px 12px', borderRadius: 9, border: '1px solid var(--border)',
                background: 'var(--surface-2)', color: 'var(--text-2)', cursor: 'pointer',
                display: 'flex', alignItems: 'center',
              }}>
                <Square size={14} strokeWidth={2} />
              </button>
            </div>

            {/* Pomodoro settings */}
            {mode === 'pomodoro' && !running && (
              <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                {[
                  { label: 'Focus', value: pomodoroMins, set: setPomodoroMins, max: 60, step: 5 },
                  { label: 'Break', value: breakMins,    set: setBreakMins,     max: 30, step: 5 },
                ].map(({ label, value, set, max, step }) => (
                  <div key={label} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 10, color: 'var(--text-3)', marginBottom: 4 }}>{label} (min)</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'center' }}>
                      <button onClick={() => set(Math.max(step, value - step))} style={{
                        width: 20, height: 20, borderRadius: 5, border: '1px solid var(--border)',
                        background: 'var(--bg-3)', color: 'var(--text-2)', cursor: 'pointer', fontSize: 12,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>−</button>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: 'var(--text)', minWidth: 22, textAlign: 'center' }}>{value}</span>
                      <button onClick={() => set(Math.min(max, value + step))} style={{
                        width: 20, height: 20, borderRadius: 5, border: '1px solid var(--border)',
                        background: 'var(--bg-3)', color: 'var(--text-2)', cursor: 'pointer', fontSize: 12,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>+</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
