'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Mic2, Loader2, Volume2, Globe, Sparkles, CheckCircle2, AlertCircle, Clock, Download, Play, Music } from 'lucide-react';

type DubStatus = 'idle' | 'initiating' | 'dubbing' | 'dubbed' | 'failed';

const languageMap: Record<string, string> = {
  'Hindi': 'hi',
  'Bengali': 'bn',
  'Kannada': 'kn',
  'Malayalam': 'ml',
  'Marathi': 'mr',
  'Odia': 'or',
  'Punjabi': 'pa',
  'Tamil': 'ta',
  'Telugu': 'te',
  'Gujarati': 'gu',
  'English': 'en',
  'Spanish': 'es',
  'French': 'fr',
  'German': 'de',
  'Italian': 'it',
  'Portuguese': 'pt',
  'Japanese': 'ja',
  'Korean': 'ko',
  'Chinese': 'zh',
  'Arabic': 'ar',
  'Russian': 'ru',
  'Turkish': 'tr',
  'Dutch': 'nl',
  'Polish': 'pl',
  'Indonesian': 'id',
  'Vietnamese': 'vi',
  'Thai': 'th',
  'Filipino': 'fil',
};

const LANGUAGE_GROUPS = {
  'Indic Languages (Regional)': ['Hindi', 'Bengali', 'Tamil', 'Telugu', 'Marathi', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Odia'],
  'European Languages': ['English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Dutch', 'Polish', 'Russian', 'Turkish'],
  'Asian & Global Languages': ['Japanese', 'Korean', 'Chinese', 'Thai', 'Vietnamese', 'Indonesian', 'Filipino', 'Arabic'],
};

export default function AutoDub() {
  const [url, setUrl] = useState('');
  const [language, setLanguage] = useState('Hindi');
  const [error, setError] = useState('');

  const [dubStatus, setDubStatus] = useState<DubStatus>('idle');
  const [dubbingId, setDubbingId] = useState<string | null>(null);
  const [expectedDuration, setExpectedDuration] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);

  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  const getVideoId = (url: string) => {
    const match = url.match(/[?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?]+)/);
    return match ? match[1] : null;
  };

  const videoId = getVideoId(url);

  useEffect(() => {
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startPolling = useCallback((id: string) => {
    if (pollingRef.current) clearInterval(pollingRef.current);

    pollingRef.current = setInterval(async () => {
      try {
        const res = await fetch(`/api/media/dub/status?id=${id}`);
        const data = await res.json();

        if (data.status === 'dubbed') {
          setDubStatus('dubbed');
          if (pollingRef.current) clearInterval(pollingRef.current);
          if (timerRef.current) clearInterval(timerRef.current);

          const langCode = languageMap[language] || 'hi';
          const audioRes = await fetch(`/api/media/dub/audio?id=${id}&lang=${langCode}`);

          if (audioRes.ok) {
            const blob = await audioRes.blob();
            const blobUrl = URL.createObjectURL(blob);
            setAudioUrl(blobUrl);
          } else {
            const errData = await audioRes.json().catch(() => ({ error: 'Failed to fetch audio' }));
            setError(errData.error || 'Failed to fetch dubbed audio stream.');
            setDubStatus('failed');
          }
        } else if (data.status === 'failed') {
          setDubStatus('failed');
          setError(data.error || 'Dubbing failed. Please check the video URL and try again.');
          if (pollingRef.current) clearInterval(pollingRef.current);
          if (timerRef.current) clearInterval(timerRef.current);
        }
      } catch (e) {
        console.error('Polling error:', e);
      }
    }, 5000);
  }, [language]);

  const handleProcess = async () => {
    if (!url.trim()) return;

    if (pollingRef.current) clearInterval(pollingRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    if (audioUrl) URL.revokeObjectURL(audioUrl);

    setDubStatus('initiating');
    setError('');
    setAudioUrl(null);
    setElapsedTime(0);
    setDubbingId(null);

    try {
      const res = await fetch('/api/media/dub/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl: url, targetLanguage: language }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to initialize dubbing pipeline.');
        setDubStatus('failed');
        return;
      }

      if (data.dubbing_id) {
        setDubbingId(data.dubbing_id);
        setExpectedDuration(data.expected_duration_sec || 60);
        setDubStatus('dubbing');

        startTimeRef.current = Date.now();
        timerRef.current = setInterval(() => {
          setElapsedTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
        }, 1000);

        startPolling(data.dubbing_id);
      } else {
        setError('No dubbing ID received. Check your ELEVENLABS_API_KEY.');
        setDubStatus('failed');
      }
    } catch {
      setError('Network connection error. Please try again.');
      setDubStatus('failed');
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = expectedDuration > 0
    ? Math.min(98, Math.round((elapsedTime / expectedDuration) * 100))
    : 0;

  return (
    <div style={{ padding: 'clamp(18px, 4vw, 36px) clamp(12px, 3vw, 28px)', maxWidth: 1040, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 12,
          background: 'var(--sky-dim)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(14,165,233,0.2)',
        }}>
          <Mic2 size={24} color="var(--sky)" strokeWidth={2} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h1 style={{ fontSize: 24, fontFamily: 'Outfit, sans-serif', fontWeight: 700, margin: 0 }}>
              Auto-Dub Neural Vocalizer
            </h1>
            <span className="badge badge-blue" style={{ fontSize: 11 }}>ElevenLabs AI</span>
          </div>
          <p style={{ color: 'var(--text-2)', fontSize: 13, marginTop: 3 }}>
            Voice cloning translation for international STEM lectures into Hindi, Tamil, Telugu, and 30+ languages
          </p>
        </div>
      </div>

      {/* Info Callout */}
      <div className="card glass-panel" style={{
        padding: '16px 20px',
        borderRadius: 14,
        marginBottom: 24,
        display: 'flex',
        gap: 12,
        alignItems: 'flex-start',
        borderLeft: '4px solid var(--sky)',
      }}>
        <Sparkles size={18} color="var(--sky)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>
          Input any English YouTube lecture (e.g. MIT OCW, 3Blue1Brown, Khan Academy). Our ElevenLabs voice-cloning engine preserves the speaker&apos;s timbre and intonation while translating the dialogue into your native language.
        </div>
      </div>

      {/* Input Controls */}
      <div className="card glass-panel" style={{ padding: 'clamp(16px, 3vw, 24px)', marginBottom: 24, borderRadius: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, alignItems: 'flex-end' }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 600 }}>
              YouTube Video URL *
            </label>
            <input
              className="input"
              style={{ borderRadius: 10 }}
              placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
              value={url}
              onChange={e => setUrl(e.target.value)}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'var(--text-2)', display: 'block', marginBottom: 6, fontWeight: 600 }}>
              Target Language
            </label>
            <select
              className="input"
              value={language}
              onChange={e => setLanguage(e.target.value)}
              style={{ width: '100%', borderRadius: 10 }}
            >
              {Object.entries(LANGUAGE_GROUPS).map(([group, langs]) => (
                <optgroup label={group} key={group}>
                  {langs.map(lang => (
                    <option key={lang}>{lang}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <button
            className="btn btn-primary"
            onClick={handleProcess}
            disabled={dubStatus === 'initiating' || dubStatus === 'dubbing' || !url.trim()}
            style={{
              height: 42,
              borderRadius: 10,
              fontWeight: 600,
              boxShadow: '0 4px 16px rgba(14,165,233,0.3)',
              background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
            }}
          >
            {dubStatus === 'initiating' ? (
              <><Loader2 size={15} className="spin" /> Initializing...</>
            ) : dubStatus === 'dubbing' ? (
              <><Loader2 size={15} className="spin" /> Dubbing...</>
            ) : (
              <><Globe size={15} /> Synthesize Dub</>
            )}
          </button>
        </div>

        {error && (
          <p style={{ color: 'var(--rose)', fontSize: 13, marginTop: 14, margin: '14px 0 0', display: 'flex', alignItems: 'center', gap: 6 }}>
            <AlertCircle size={15} /> {error}
          </p>
        )}
      </div>

      {/* Progress & Live Telemetry Bar */}
      {(dubStatus === 'dubbing' || dubStatus === 'initiating') && (
        <div className="card glass-panel" style={{ padding: 26, marginBottom: 24, borderRadius: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--sky)', boxShadow: '0 0 10px var(--sky)', animation: 'pulseGlow 1.5s infinite' }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>
                {dubStatus === 'initiating' ? 'Spinning up ElevenLabs Neural Voice Model...' : `Translating & Dubbing into ${language}...`}
              </span>
            </div>
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: 13, color: 'var(--sky)' }}>
              {progressPercent}%
            </span>
          </div>

          {/* Progress bar track */}
          <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-3)', overflow: 'hidden', marginBottom: 14 }}>
            <div style={{
              height: '100%',
              borderRadius: 4,
              background: 'linear-gradient(90deg, var(--sky), var(--accent))',
              width: `${progressPercent}%`,
              transition: 'width 1s linear',
            }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-3)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Clock size={13} /> Elapsed Time: {formatTime(elapsedTime)}
            </span>
            <span>Estimated Duration: ~{formatTime(Math.ceil(expectedDuration))}</span>
          </div>
        </div>
      )}

      {/* Dubbed Audio Output & Synchronized Video Player */}
      {dubStatus === 'dubbed' && audioUrl && videoId && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {/* Video & Audio Column */}
          <div>
            <div style={{
              width: '100%',
              aspectRatio: '16/9',
              borderRadius: 16,
              overflow: 'hidden',
              border: '1px solid var(--border)',
              background: '#000000',
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
            }}>
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videoId}?rel=0`}
                title="Lecture Source Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 'none' }}
              />
            </div>

            {/* Custom Dubbed Audio Card */}
            <div className="card glass-panel" style={{ marginTop: 18, padding: 20, borderRadius: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: 'var(--sky)', fontSize: 14, fontWeight: 600 }}>
                <Volume2 size={16} />
                <span>Dubbed Voice Track ({language})</span>
              </div>
              <audio
                controls
                src={audioUrl}
                style={{ width: '100%', borderRadius: 8, outline: 'none' }}
              />
              <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 10, margin: '10px 0 0' }}>
                💡 <strong>Study Pro-Tip:</strong> Mute the YouTube video player above, then start both simultaneously for full audio-visual immersion.
              </p>
            </div>
          </div>

          {/* Metadata Card */}
          <div className="card glass-panel" style={{ padding: 24, borderRadius: 16, display: 'flex', flexDirection: 'column' }}>
            <div className="section-label" style={{ marginBottom: 16, color: 'var(--sky)' }}>
              Synthesis Telemetry
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--emerald)', fontSize: 13.5, fontWeight: 600, marginBottom: 16 }}>
              <CheckCircle2 size={16} /> Cloned Voice Dubbed
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13, color: 'var(--text-2)', marginBottom: 24 }}>
              <div>
                <span style={{ color: 'var(--text-3)', display: 'block', fontSize: 11, textTransform: 'uppercase', marginBottom: 2 }}>Target Dialect</span>
                <strong style={{ color: 'var(--text)', fontSize: 14 }}>{language}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-3)', display: 'block', fontSize: 11, textTransform: 'uppercase', marginBottom: 2 }}>Processed Track Length</span>
                <strong style={{ color: 'var(--text)' }}>{formatTime(Math.ceil(expectedDuration))}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-3)', display: 'block', fontSize: 11, textTransform: 'uppercase', marginBottom: 2 }}>Audio AI Provider</span>
                <strong style={{ color: 'var(--text)' }}>ElevenLabs Dubbing V1</strong>
              </div>
            </div>

            <div style={{ marginTop: 'auto' }}>
              <a
                href={audioUrl}
                download={`dubbed_${language.toLowerCase()}.mp3`}
                className="btn btn-primary"
                style={{
                  textAlign: 'center',
                  textDecoration: 'none',
                  fontSize: 13,
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  borderRadius: 10,
                  height: 40,
                }}
              >
                <Download size={14} /> Download Dubbed MP3
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
