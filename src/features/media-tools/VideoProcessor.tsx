'use client';
import { useState } from 'react';
import { SUBJECTS } from '@/core/services/store';
import { exportToMarkdown, downloadAsMarkdown, downloadAsJSON } from '@/core/services/export';
import { speak, stopSpeaking } from '@/core/ai/tts';
import {
  Video, Loader2, Download, X, ChevronLeft, ChevronRight,
  Volume2, VolumeX, RotateCcw, BookOpen, LayoutList, FileQuestion, Map,
  Sparkles, Layers, ArrowRight, PlayCircle
} from 'lucide-react';

interface VideoNotes {
  title: string;
  subject: string;
  duration: string;
  summary: string;
  keyTopics: string[];
  conceptMap: { concept: string; definition: string; examples: string[]; relatedConcepts: string[] }[];
  structuredNotes: { section: string; timestamp: string; content: string; keyPoints: string[]; formulas: string[] }[];
  flashcards: { front: string; back: string }[];
  practiceQuestions: string[];
  furtherReading: string[];
  hindiSummary: string;
}

export default function VideoProcessor() {
  const [url, setUrl]             = useState('');
  const [title, setTitle]         = useState('');
  const [subject, setSubject]     = useState('Auto-detect');
  const [notes, setNotes]         = useState<VideoNotes | null>(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [activeTab, setActiveTab] = useState<'notes' | 'flashcards' | 'concepts' | 'practice'>('notes');
  const [flashcardIdx, setFlashcardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [speaking, setSpeaking]   = useState(false);
  const [history, setHistory]     = useState<{ url: string; title: string; subject: string }[]>([]);

  const process = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/media/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl: url, videoTitle: title, subject }),
      });
      const data = await res.json();
      if (data.notes) {
        setNotes(data.notes);
        setActiveTab('notes');
        setHistory(prev => [{ url, title: data.notes.title, subject: data.notes.subject }, ...prev.slice(0, 4)]);
      } else {
        setError(data.error || 'Failed to process lecture video. Please verify the URL.');
      }
    } catch {
      setError('Network error — check your connection.');
    }
    setLoading(false);
  };

  const handleSpeak = (text: string) => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      speak(text, 'en-IN');
      setSpeaking(true);
      setTimeout(() => setSpeaking(false), text.length * 65);
    }
  };

  const TABS = [
    { id: 'notes',      label: 'Structured Notes', icon: LayoutList,   count: notes?.structuredNotes?.length },
    { id: 'flashcards', label: 'Flashcards',       icon: BookOpen,     count: notes?.flashcards?.length },
    { id: 'concepts',   label: 'Concept Map',      icon: Map,          count: notes?.conceptMap?.length },
    { id: 'practice',   label: 'PYQ Drill',        icon: FileQuestion, count: notes?.practiceQuestions?.length },
  ] as const;

  return (
    <div style={{ padding: 'clamp(18px, 4vw, 36px) clamp(12px, 3vw, 28px)', maxWidth: 1040, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 12,
          background: 'var(--rose-dim)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(244,63,94,0.2)',
        }}>
          <Video size={24} color="var(--rose)" strokeWidth={2} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h1 style={{ fontSize: 24, fontFamily: 'Outfit, sans-serif', fontWeight: 700, margin: 0 }}>
              Lecture Digest &amp; Video Engine
            </h1>
            <span className="badge badge-red" style={{ fontSize: 11 }}>Transcript Grounded</span>
          </div>
          <p style={{ color: 'var(--text-2)', fontSize: 13, marginTop: 3 }}>
            Transform long STEM video lectures into interactive notes, flashcard decks, and concept maps
          </p>
        </div>
      </div>

      {/* Input Card */}
      <div className="card glass-panel" style={{ padding: 'clamp(16px, 3.5vw, 26px)', marginBottom: 24, borderRadius: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 600 }}>
              YouTube Lecture Video URL *
            </label>
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                style={{ borderRadius: 10, paddingLeft: 38 }}
                placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                value={url}
                onChange={e => setUrl(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && process()}
              />
              <PlayCircle size={18} color="var(--text-3)" style={{ position: 'absolute', left: 12, top: 11 }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 600 }}>
                Lecture Topic / Chapter (Helps prompt precision)
              </label>
              <input
                className="input"
                style={{ borderRadius: 10 }}
                placeholder="e.g. Work, Energy and Power — JEE Advanced One-Shot"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 600 }}>
                Domain Subject
              </label>
              <select
                className="input"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                style={{ width: '100%', borderRadius: 10 }}
              >
                <option>Auto-detect</option>
                {SUBJECTS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {error && (
            <div style={{ padding: '10px 16px', background: 'var(--rose-dim)', borderRadius: 10, color: 'var(--rose)', fontSize: 13, border: '1px solid rgba(244,63,94,0.25)' }}>
              {error}
            </div>
          )}

          <button
            className="btn btn-primary"
            onClick={process}
            disabled={loading || !url.trim()}
            style={{
              justifyContent: 'center',
              height: 42,
              borderRadius: 11,
              fontWeight: 600,
              boxShadow: '0 4px 16px rgba(99,102,241,0.25)',
            }}
          >
            {loading ? (
              <><Loader2 size={16} className="spin" /> Extracting Real Transcripts &amp; Synthesizing Notes...</>
            ) : (
              <><Sparkles size={16} /> Process &amp; Digest Lecture</>
            )}
          </button>
        </div>
      </div>

      {/* Recent History */}
      {history.length > 0 && !notes && (
        <div style={{ marginBottom: 24 }}>
          <div className="section-label" style={{ marginBottom: 10 }}>Recent Digests</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {history.map((h, i) => (
              <button
                key={i}
                onClick={() => { setUrl(h.url); setTitle(h.title); setSubject(h.subject); }}
                className="card-interactive"
                style={{
                  padding: '6px 14px',
                  borderRadius: 100,
                  border: '1px solid var(--border)',
                  background: 'var(--surface)',
                  color: 'var(--text-2)',
                  cursor: 'pointer',
                  fontSize: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Video size={13} color="var(--rose)" />
                <span>{h.title.slice(0, 36)}...</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Synthesized Notes Arena */}
      {notes && (
        <div>
          {/* Lecture Meta Banner */}
          <div className="card glass-panel" style={{ padding: 'clamp(16px, 3.5vw, 26px)', marginBottom: 22, borderRadius: 16 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'var(--rose-dim)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, border: '1px solid rgba(244,63,94,0.3)',
              }}>
                <Video size={22} color="var(--rose)" strokeWidth={2} />
              </div>

              <div style={{ flex: 1, minWidth: 260 }}>
                <h2 style={{ fontSize: 20, fontFamily: 'Outfit, sans-serif', fontWeight: 700, margin: '0 0 8px' }}>
                  {notes.title}
                </h2>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                  <span className="badge badge-blue">{notes.subject}</span>
                  <span className="badge badge-purple">{notes.duration}</span>
                  {notes.keyTopics?.slice(0, 4).map((t, i) => (
                    <span key={i} className="badge badge-green" style={{ fontSize: 11 }}>{t}</span>
                  ))}
                </div>
                <p style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                  {notes.summary}
                </p>

                {notes.hindiSummary && (
                  <div style={{
                    marginTop: 12,
                    padding: '10px 16px',
                    background: 'var(--amber-dim)',
                    borderRadius: 10,
                    fontSize: 13.5,
                    color: 'var(--text-2)',
                    border: '1px solid rgba(245,158,11,0.25)',
                  }}>
                    <strong style={{ color: 'var(--amber)', marginRight: 6 }}>हिंदी सारांश:</strong>
                    {notes.hindiSummary}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ borderRadius: 8, gap: 6 }}
                  onClick={() => downloadAsMarkdown(exportToMarkdown(notes), `${notes.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_notes.md`)}
                >
                  <Download size={13} /> Export .md
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ borderRadius: 8, gap: 6 }}
                  onClick={() => downloadAsJSON(notes, `${notes.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_notes.json`)}
                >
                  <Download size={13} /> Export .json
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  style={{ border: '1px solid var(--border)', borderRadius: 8, gap: 6 }}
                  onClick={() => setNotes(null)}
                >
                  <X size={13} /> Close
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {TABS.map(t => (
              <button
                key={t.id}
                className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                style={{ display: 'flex', alignItems: 'center', gap: 8, borderRadius: 10, padding: '8px 16px', fontSize: 13 }}
              >
                <t.icon size={14} strokeWidth={2} />
                <span>{t.label}</span>
                {t.count !== undefined && t.count > 0 && (
                  <span style={{ fontSize: 11, background: 'var(--accent-dim)', color: 'var(--accent-h)', borderRadius: 100, padding: '1px 7px', fontWeight: 600 }}>
                    {t.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Structured Notes Tab */}
          {activeTab === 'notes' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {notes.structuredNotes?.map((section, idx) => (
                <div key={idx} className="card" style={{ padding: 'clamp(16px, 3.5vw, 24px) clamp(14px, 3.5vw, 28px)', borderRadius: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <h3 style={{ fontSize: 16, fontFamily: 'Outfit, sans-serif', fontWeight: 700, margin: 0 }}>
                        {section.section}
                      </h3>
                      {section.timestamp && (
                        <span className="badge badge-purple" style={{ fontSize: 11 }}>
                          {section.timestamp}
                        </span>
                      )}
                    </div>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleSpeak(section.content)}
                      style={{ gap: 6, borderRadius: 8 }}
                    >
                      {speaking ? <><VolumeX size={14} /> Stop</> : <><Volume2 size={14} /> Read Aloud</>}
                    </button>
                  </div>

                  <p style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.8, marginBottom: 16 }}>
                    {section.content}
                  </p>

                  {section.keyPoints?.length > 0 && (
                    <div style={{ marginBottom: 14 }}>
                      <div className="section-label" style={{ color: 'var(--accent-h)', marginBottom: 8 }}>
                        Crucial Takeaways
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {section.keyPoints.map((pt, pi) => (
                          <div
                            key={pi}
                            style={{
                              padding: '8px 14px',
                              background: 'var(--surface-2)',
                              borderRadius: 8,
                              fontSize: 13,
                              color: 'var(--text-2)',
                              borderLeft: '3px solid var(--accent)',
                            }}
                          >
                            {pt}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {section.formulas?.filter(f => f).length > 0 && (
                    <div>
                      <div className="section-label" style={{ color: 'var(--emerald)', marginBottom: 8 }}>
                        Formulas &amp; Definitions
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {section.formulas.filter(f => f).map((form, fi) => (
                          <div
                            key={fi}
                            style={{
                              padding: '8px 14px',
                              background: 'var(--emerald-dim)',
                              borderRadius: 8,
                              fontSize: 13,
                              fontFamily: 'JetBrains Mono, monospace',
                              color: 'var(--emerald)',
                              border: '1px solid rgba(16,185,129,0.2)',
                            }}
                          >
                            {form}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Flashcards Tab with 3D Flip */}
          {activeTab === 'flashcards' && notes.flashcards && notes.flashcards.length > 0 && (
            <div style={{ maxWidth: 640, margin: '0 auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 600 }}>
                  Card {flashcardIdx + 1} of {notes.flashcards.length}
                </span>
                <span style={{ fontSize: 12, color: 'var(--text-3)' }}>
                  Click card to flip
                </span>
              </div>

              {/* 3D Flip Card Container */}
              <div
                className="perspective-1000"
                onClick={() => setIsFlipped(f => !f)}
                style={{ height: 280, cursor: 'pointer', marginBottom: 20 }}
              >
                <div className={`flip-card-inner ${isFlipped ? 'flipped' : ''}`}>
                  {/* Front Card */}
                  <div className="flip-card-front card glass-panel" style={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                    padding: 32, borderRadius: 20, textAlign: 'center', border: '1px solid var(--border)',
                  }}>
                    <span className="badge badge-purple" style={{ marginBottom: 16 }}>Concept Prompt</span>
                    <p style={{ fontSize: 18, fontWeight: 600, color: 'var(--text)', lineHeight: 1.6, margin: 0 }}>
                      {notes.flashcards[flashcardIdx]?.front}
                    </p>
                  </div>

                  {/* Back Card */}
                  <div className="flip-card-back card glass-panel" style={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                    padding: 32, borderRadius: 20, textAlign: 'center',
                    background: 'var(--accent-dim)', border: '1px solid var(--accent)',
                  }}>
                    <span className="badge badge-green" style={{ marginBottom: 16 }}>Explanation &amp; Formula</span>
                    <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', lineHeight: 1.7, margin: 0 }}>
                      {notes.flashcards[flashcardIdx]?.back}
                    </p>
                  </div>
                </div>
              </div>

              {/* Navigation Controls */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                <button
                  className="btn btn-secondary"
                  disabled={flashcardIdx === 0}
                  onClick={() => { setFlashcardIdx(i => Math.max(0, i - 1)); setIsFlipped(false); }}
                  style={{ borderRadius: 10, padding: '8px 16px', gap: 6 }}
                >
                  <ChevronLeft size={16} /> Previous
                </button>
                <button
                  className="btn btn-secondary"
                  disabled={flashcardIdx === notes.flashcards.length - 1}
                  onClick={() => { setFlashcardIdx(i => Math.min(notes.flashcards.length - 1, i + 1)); setIsFlipped(false); }}
                  style={{ borderRadius: 10, padding: '8px 16px', gap: 6 }}
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Concept Map Tab */}
          {activeTab === 'concepts' && notes.conceptMap && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              {notes.conceptMap.map((c, i) => (
                <div key={i} className="card" style={{ padding: 22, borderRadius: 16 }}>
                  <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent-h)', margin: '0 0 8px' }}>
                    {c.concept}
                  </h4>
                  <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 12 }}>
                    {c.definition}
                  </p>
                  {c.examples?.length > 0 && (
                    <div style={{ marginBottom: 10 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase' }}>Examples: </span>
                      <span style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{c.examples.join(', ')}</span>
                    </div>
                  )}
                  {c.relatedConcepts?.length > 0 && (
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
                      {c.relatedConcepts.map((r, ri) => (
                        <span key={ri} className="badge badge-muted" style={{ fontSize: 11 }}>
                          {r}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Practice Tab */}
          {activeTab === 'practice' && notes.practiceQuestions && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {notes.practiceQuestions.map((q, i) => (
                <div key={i} className="card" style={{ padding: '18px 22px', borderRadius: 14, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <span style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: 'var(--accent-dim)', color: 'var(--accent-h)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 700, flexShrink: 0,
                  }}>
                    {i + 1}
                  </span>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text)', margin: 0 }}>
                    {q}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
