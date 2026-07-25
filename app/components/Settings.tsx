'use client';
import { useState, useEffect } from 'react';
import { useTheme } from '../layout';
import {
  Sun, Moon, Trash2, Database, Palette, Info,
  CheckCircle2, AlertCircle, RefreshCw, Cpu, Server, Layers
} from 'lucide-react';

interface DbStatus {
  database: string;
  engine: string;
  orm: string;
  pgvector: string;
  databaseUrlConfigured: boolean;
}

export default function Settings() {
  const { theme, toggle } = useTheme();
  const [cleared, setCleared] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [dbStatus, setDbStatus] = useState<DbStatus | null>(null);

  const fetchStatus = async () => {
    setLoadingStatus(true);
    try {
      const res = await fetch('/api/db/status');
      if (res.ok) {
        const data = await res.json();
        setDbStatus(data);
      }
    } catch {
      setDbStatus({
        database: 'offline_fallback',
        engine: 'PostgreSQL',
        orm: 'Prisma 6.4.1',
        pgvector: 'offline',
        databaseUrlConfigured: false,
      });
    }
    setLoadingStatus(false);
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const clearData = async () => {
    if (confirm('This will permanently delete all your concepts, sessions, and memory history. Continue?')) {
      try {
        await fetch('/api/memories?all=true', { method: 'DELETE' });
        setCleared(true);
        setTimeout(() => setCleared(false), 4000);
      } catch (err) {
        console.error('Clear error:', err);
      }
    }
  };

  const isConnected = dbStatus?.database === 'connected';

  return (
    <div style={{ padding: '32px', maxWidth: 760, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 22 }}>Settings & Infrastructure</h1>
        <p style={{ color: 'var(--text-2)', fontSize: 12.5, marginTop: 4 }}>
          Manage preferences, verify PostgreSQL & pgvector health, and manage system data
        </p>
      </div>

      {/* Database & pgvector Status Card */}
      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Database size={16} color="var(--accent)" strokeWidth={2} />
            <h3 style={{ fontSize: 14 }}>PostgreSQL & pgvector Infrastructure</h3>
          </div>
          <button
            onClick={fetchStatus}
            disabled={loadingStatus}
            className="btn btn-ghost btn-sm"
            style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <RefreshCw size={12} className={loadingStatus ? 'spin' : ''} />
            Refresh
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12, marginBottom: 16 }}>
          <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg-3)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
              <Server size={12} /> Database Engine
            </div>
            <div style={{ fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
              PostgreSQL
              <span className={`badge ${isConnected ? 'badge-green' : 'badge-amber'}`} style={{ fontSize: 10 }}>
                {isConnected ? 'Connected' : 'Offline / Dev Fallback'}
              </span>
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg-3)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
              <Cpu size={12} /> pgvector Extension
            </div>
            <div style={{ fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
              Semantic Search
              <span className={`badge ${dbStatus?.pgvector === 'active' ? 'badge-green' : 'badge-purple'}`} style={{ fontSize: 10 }}>
                {dbStatus?.pgvector === 'active' ? 'Vector Active' : 'RAG Pipeline Ready'}
              </span>
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg-3)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
              <Layers size={12} /> ORM & Data Layer
            </div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>
              Prisma 6.4.1
            </div>
          </div>
        </div>

        {!isConnected && (
          <div style={{ padding: '12px 14px', borderRadius: 8, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--amber)' }}>Pro Tip:</strong> Run <code style={{ fontFamily: 'JetBrains Mono', background: 'var(--bg-3)', padding: '2px 6px', borderRadius: 4 }}>docker compose up -d</code> to launch the pre-configured <code style={{ fontFamily: 'JetBrains Mono' }}>pgvector/pgvector:pg16</code> container, or set your production PostgreSQL connection string in <code style={{ fontFamily: 'JetBrains Mono' }}>DATABASE_URL</code>.
          </div>
        )}
      </div>

      {/* Appearance */}
      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
          <Palette size={16} color="var(--text-2)" strokeWidth={2} />
          <h3 style={{ fontSize: 14 }}>Appearance</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontWeight: 500, fontSize: 13.5 }}>Color theme</div>
            <div style={{ color: 'var(--text-3)', fontSize: 12, marginTop: 2 }}>
              Currently using {theme === 'dark' ? 'dark' : 'light'} mode
            </div>
          </div>
          <button
            onClick={toggle}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 16px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border-2)',
              borderRadius: 9, cursor: 'pointer',
              color: 'var(--text)', fontSize: 13, fontWeight: 500,
              transition: 'all 0.2s',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            {theme === 'dark'
              ? <><Sun size={15} strokeWidth={2} /> Switch to Light</>
              : <><Moon size={15} strokeWidth={2} /> Switch to Dark</>
            }
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
          <Database size={16} color="var(--text-2)" strokeWidth={2} />
          <h3 style={{ fontSize: 14 }}>Data & Storage</h3>
        </div>
        <p style={{ color: 'var(--text-2)', fontSize: 13, marginBottom: 16, lineHeight: 1.7 }}>
          All study data is persisted into relational PostgreSQL database tables managed via Prisma ORM with pgvector embeddings for RAG grounding.
        </p>
        {cleared && (
          <div style={{ padding: '10px 14px', background: 'var(--emerald-dim)', borderRadius: 9, fontSize: 13, color: 'var(--emerald)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 7, border: '1px solid rgba(16,185,129,0.2)' }}>
            <CheckCircle2 size={14} /> Data reset successfully completed.
          </div>
        )}
        <button className="btn btn-danger" onClick={clearData}>
          <Trash2 size={14} strokeWidth={2} /> Reset Tutoring Memory Data
        </button>
      </div>

      {/* About */}
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
          <Info size={16} color="var(--text-2)" strokeWidth={2} />
          <h3 style={{ fontSize: 14 }}>About PrepPro</h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { label: 'Version', value: '2.0.0 (Production Architecture)' },
            { label: 'Database', value: 'PostgreSQL + pgvector' },
            { label: 'ORM', value: 'Prisma 6.4.1' },
            { label: 'Memory Algorithm', value: 'SM-2 (SuperMemo 2)' },
            { label: 'AI Reasoning Model', value: 'Stepfun & OpenRouter' },
            { label: 'Embeddings Engine', value: 'Google text-embedding-004' },
            { label: 'Voice Dubbing', value: 'ElevenLabs AI' },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{label}</span>
              <span style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
