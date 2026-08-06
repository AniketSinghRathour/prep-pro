'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Sidebar from '@/components/dashboard/Sidebar';
import Dashboard from '@/components/dashboard/Dashboard';
import SpacedRepetition from '@/components/spaced/SpacedRepetition';
import StudyPlanner from '@/components/planner/StudyPlanner';
import PracticeQuestions from '@/components/practice/PracticeQuestions';
import AITutor from '@/components/tutor/AITutor';
import VideoProcessor from '@/components/tools/VideoProcessor';
import AutoDub from '@/components/tools/AutoDub';
import Settings from '@/components/settings/Settings';
import ErrorBoundary from '@/components/shared/ErrorBoundary';
import LandingPage from '@/components/landing/LandingPage';
import { Timer } from 'lucide-react';

const StudyTimer = dynamic(() => import('@/components/dashboard/StudyTimer'), { ssr: false });

const MODULE_SUBJECTS: Record<string, string> = {
  spaced:   'Memory Engine',
  planner:  'Schedule Builder',
  practice: 'Practice',
  tutor:    'AI Tutor',
  video:    'Lecture Digest',
  autodub:  'Auto-Dub',
};

export default function Home() {
  const [inApp, setInApp] = useState(false);
  const [activeModule, setActiveModule] = useState('dashboard');
  const [showTimer, setShowTimer] = useState(true);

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
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        onExitToLanding={() => setInApp(false)}
      />

      <main style={{
        flex: 1,
        overflowY: isTutor ? 'hidden' : 'auto',
        background: 'var(--bg)',
        position: 'relative',
        height: '100%',
      }}>
        {/* Ambient radial gradient */}
        <div style={{
          position: 'fixed', top: 0, right: 0,
          width: 600, height: 600,
          background: 'radial-gradient(ellipse at top right, rgba(109,94,245,0.04) 0%, transparent 65%)',
          pointerEvents: 'none', zIndex: 0,
        }} />

        {/* Timer toggle — icon only */}
        {activeModule !== 'dashboard' && activeModule !== 'settings' && (
          <button
            onClick={() => setShowTimer(v => !v)}
            title={showTimer ? 'Hide timer' : 'Show focus timer'}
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
        <StudyTimer subject={MODULE_SUBJECTS[activeModule] || 'Study'} />
      )}
    </div>
  );
}
