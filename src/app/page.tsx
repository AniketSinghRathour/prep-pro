'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Sidebar, Dashboard } from '@/features/dashboard';
import { SpacedRepetition } from '@/features/spaced-repetition';
import { StudyPlanner } from '@/features/planner';
import { PracticeQuestions } from '@/features/practice';
import { AITutor } from '@/features/tutor';
import { VideoProcessor, AutoDub } from '@/features/media-tools';
import { Settings } from '@/features/settings';
import { ErrorBoundary } from '@/core/providers';
import { LandingPage } from '@/features/landing';
import {
  Timer, Menu, LayoutDashboard, BrainCircuit, Zap,
  MessageSquare, MoreHorizontal, Home as HomeIcon, Sparkles
} from 'lucide-react';

const StudyTimer = dynamic<{ subject?: string }>(() => import('@/features/dashboard').then(m => m.StudyTimer), { ssr: false });

const MODULE_SUBJECTS: Record<string, string> = {
  spaced:   'Memory Engine',
  planner:  'Schedule Builder',
  practice: 'Practice',
  tutor:    'AI Tutor',
  video:    'Lecture Digest',
  autodub:  'Auto-Dub',
};

const MODULE_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  spaced:    'Memory Engine',
  planner:   'Schedule Builder',
  practice:  'Practice Arena',
  tutor:     'AI STEM Tutor',
  video:     'Lecture Digest',
  autodub:   'Auto-Dub Studio',
  settings:  'Settings & Telemetry',
};

export default function Home() {
  const [inApp, setInApp] = useState(false);
  const [activeModule, setActiveModule] = useState('dashboard');
  const [showTimer, setShowTimer] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Check URL hash or search params on mount to allow deep-linking
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('app') === 'true' || window.location.hash === '#app' || window.location.hash === '#workspace') {
        setInApp(true);
      }
    }
  }, []);

  const handleLaunchTool = (tool: string) => {
    const target = tool === 'dub' ? 'autodub' : tool;
    setActiveModule(target);
    setInApp(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!inApp) {
    return (
      <LandingPage
        onEnterApp={() => setInApp(true)}
        onLaunchTool={handleLaunchTool}
      />
    );
  }

  const isTutor = activeModule === 'tutor';

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard': return <Dashboard setActiveModule={setActiveModule} />;
      case 'spaced':    return <SpacedRepetition />;
      case 'planner':   return <StudyPlanner />;
      case 'practice':  return <PracticeQuestions />;
      case 'tutor':     return <AITutor />;
      case 'video':     return <VideoProcessor />;
      case 'autodub':   return <AutoDub />;
      case 'settings':  return <Settings />;
      default:          return <Dashboard setActiveModule={setActiveModule} />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      {/* Mobile Top Header Bar (Only visible on screens <= 768px) */}
      <header
        className="mobile-only"
        style={{
          height: 54,
          padding: '0 14px',
          background: 'var(--surface)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          zIndex: 40,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={() => setMobileDrawerOpen(true)}
            style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              cursor: 'pointer',
              padding: '6px 8px',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="Open navigation menu"
          >
            <Menu size={18} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 26, height: 26, borderRadius: 7,
              background: 'var(--accent-grad)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Sparkles size={13} color="#ffffff" strokeWidth={2.4} />
            </div>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--text)' }}>
              PrepPro
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            fontSize: 11,
            fontFamily: 'JetBrains Mono, monospace',
            padding: '2px 8px',
            borderRadius: 6,
            background: 'var(--accent-dim)',
            color: 'var(--accent-light)',
            fontWeight: 600,
            maxWidth: 130,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {MODULE_TITLES[activeModule] || 'Workspace'}
          </span>

          <button
            onClick={() => setInApp(false)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-3)',
              cursor: 'pointer',
              padding: 6,
              display: 'flex',
              alignItems: 'center',
            }}
            title="Back to Landing Page"
          >
            <HomeIcon size={16} />
          </button>
        </div>
      </header>

      {/* Main Layout Area */}
      <div style={{ display: 'flex', flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden' }}>
        <Sidebar
          activeModule={activeModule}
          setActiveModule={setActiveModule}
          onExitToLanding={() => setInApp(false)}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
        />

        <main className={`app-main-viewport ${isTutor ? 'is-tutor' : ''}`}>
          {/* Ambient radial gradient */}
          <div style={{
            position: 'fixed', top: 0, right: 0,
            width: 600, height: 600,
            background: 'radial-gradient(ellipse at top right, rgba(109,94,245,0.04) 0%, transparent 65%)',
            pointerEvents: 'none', zIndex: 0,
          }} />

          {/* Floating Timer Toggle button */}
          {activeModule !== 'dashboard' && activeModule !== 'settings' && (
            <button
              onClick={() => setShowTimer(v => !v)}
              title={showTimer ? 'Hide timer' : 'Show focus timer'}
              className="hidden-mobile"
              style={{
                position: 'fixed',
                bottom: showTimer ? 228 : 24,
                right: 24,
                zIndex: 200,
                width: 36, height: 36,
                borderRadius: '50%',
                background: 'var(--surface-2)',
                border: '1px solid var(--border-2)',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
                transition: 'bottom 0.3s cubic-bezier(0.16,1,0.3,1)',
                color: 'var(--text-2)',
              }}
            >
              <Timer size={15} strokeWidth={2} />
            </button>
          )}

          <div style={{ position: 'relative', zIndex: 1, height: isTutor ? '100%' : 'auto', minHeight: isTutor ? '100%' : undefined }}>
            <ErrorBoundary>
              {renderModule()}
            </ErrorBoundary>
          </div>
        </main>

        {showTimer && activeModule !== 'dashboard' && activeModule !== 'settings' && (
          <div className="hidden-mobile">
            <StudyTimer subject={MODULE_SUBJECTS[activeModule] || 'Study'} />
          </div>
        )}
      </div>

      {/* Mobile Bottom Navigation Bar (Fixed bottom for screens <= 768px) */}
      <nav
        className="mobile-only"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: 56,
          background: 'var(--surface)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border)',
          zIndex: 150,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '0 6px',
        }}
      >
        {[
          { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
          { id: 'spaced',    icon: BrainCircuit,   label: 'Memory' },
          { id: 'practice', icon: Zap,            label: 'Practice' },
          { id: 'tutor',    icon: MessageSquare,  label: 'AI Tutor' },
        ].map(item => {
          const isActive = activeModule === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => { setActiveModule(item.id); setMobileDrawerOpen(false); }}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                cursor: 'pointer',
                color: isActive ? 'var(--accent-light)' : 'var(--text-3)',
                padding: '6px 0',
                transition: 'color 0.16s ease',
              }}
            >
              <Icon size={18} strokeWidth={isActive ? 2.3 : 1.8} />
              <span style={{ fontSize: 10.5, fontWeight: isActive ? 600 : 500, fontFamily: 'Inter, sans-serif' }}>
                {item.label}
              </span>
            </button>
          );
        })}

        {/* More / Menu Drawer trigger */}
        <button
          onClick={() => setMobileDrawerOpen(true)}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 3,
            cursor: 'pointer',
            color: (activeModule === 'planner' || activeModule === 'video' || activeModule === 'autodub' || activeModule === 'settings') ? 'var(--accent-light)' : 'var(--text-3)',
            padding: '6px 0',
          }}
        >
          <MoreHorizontal size={18} strokeWidth={2} />
          <span style={{ fontSize: 10.5, fontWeight: 500, fontFamily: 'Inter, sans-serif' }}>
            More
          </span>
        </button>
      </nav>
    </div>
  );
}
