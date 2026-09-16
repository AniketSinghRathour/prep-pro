'use client';
import { useState } from 'react';
import {
  LayoutDashboard, BrainCircuit, CalendarDays, Zap,
  MessageSquare, Video, Settings, ChevronLeft, ChevronRight, Sparkles, Home,
  Flame, CheckCircle2, X
} from 'lucide-react';
import { Show, UserButton } from '@clerk/nextjs';

interface SidebarProps {
  activeModule: string;
  setActiveModule: (m: string) => void;
  onExitToLanding?: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const NAV = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', badge: undefined },
  { id: 'spaced',    icon: BrainCircuit,   label: 'Memory Engine', badge: 'SM-2' },
  { id: 'planner',  icon: CalendarDays,   label: 'Schedule Builder', badge: undefined },
  { id: 'practice', icon: Zap,            label: 'Practice Tests', badge: 'PYQ' },
  { id: 'tutor',    icon: MessageSquare,  label: 'AI Tutor', badge: 'RAG' },
  { id: 'video',    icon: Video,          label: 'Lecture Digest', badge: undefined },
  { id: 'autodub',  icon: Sparkles,       label: 'Auto-Dub', badge: '10+' },
];

export default function Sidebar({
  activeModule,
  setActiveModule,
  onExitToLanding,
  mobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  const handleSelect = (id: string) => {
    setActiveModule(id);
    if (onCloseMobile) onCloseMobile();
  };

  const navContent = (isMobile: boolean = false) => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}>
      {/* Brand & Home */}
      <div
        style={{
          padding: (collapsed && !isMobile) ? '16px 0' : '16px 18px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          justifyContent: (collapsed && !isMobile) ? 'center' : 'space-between',
          minHeight: 62,
          flexShrink: 0,
        }}
      >
        <div
          onClick={onExitToLanding}
          style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: onExitToLanding ? 'pointer' : 'default' }}
          title={onExitToLanding ? 'Back to Landing Page' : 'PrepPro Workspace'}
        >
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 9,
            background: 'var(--accent-grad)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 2px 10px rgba(99,102,241,0.45)',
          }}>
            <Sparkles size={16} color="#ffffff" strokeWidth={2.4} />
          </div>
          {(!collapsed || isMobile) && (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 800,
                fontSize: 17,
                color: 'var(--text)',
                letterSpacing: '-0.03em',
                whiteSpace: 'nowrap',
                lineHeight: 1.15,
              }}>
                PrepPro
              </span>
              <span style={{
                fontSize: 10.5,
                fontFamily: 'JetBrains Mono, monospace',
                color: 'var(--text-3)',
                fontWeight: 500,
              }}>
                Exam Studio
              </span>
            </div>
          )}
        </div>

        {isMobile && onCloseMobile && (
          <button
            onClick={onCloseMobile}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', padding: 6 }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
        {onExitToLanding && (
          <button
            className="nav-item"
            onClick={onExitToLanding}
            title={(collapsed && !isMobile) ? 'Landing Page' : ''}
            style={{
              justifyContent: (collapsed && !isMobile) ? 'center' : 'flex-start',
              padding: (collapsed && !isMobile) ? '10px' : '9px 12px',
              color: 'var(--text-2)',
              marginBottom: 4,
            }}
          >
            <Home size={18} strokeWidth={1.8} />
            {(!collapsed || isMobile) && <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Home</span>}
          </button>
        )}

        {(!collapsed || isMobile) && (
          <div className="section-label" style={{ padding: '8px 10px 4px', fontSize: 10.5, letterSpacing: '0.08em' }}>
            Workspaces
          </div>
        )}

        {NAV.map(({ id, icon: Icon, label, badge }) => {
          const isActive = activeModule === id;
          return (
            <button
              key={id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => handleSelect(id)}
              title={(collapsed && !isMobile) ? label : ''}
              style={{
                justifyContent: (collapsed && !isMobile) ? 'center' : 'flex-start',
                padding: (collapsed && !isMobile) ? '10px' : '9px 12px',
                position: 'relative',
              }}
            >
              {isActive && (
                <div style={{
                  position: 'absolute',
                  left: 0,
                  top: '20%',
                  bottom: '20%',
                  width: 3,
                  borderRadius: '0 4px 4px 0',
                  background: 'var(--accent)',
                  boxShadow: '0 0 8px var(--accent)',
                }} />
              )}
              <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
              {(!collapsed || isMobile) && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>
                  {badge && (
                    <span style={{
                      fontSize: 9.5,
                      fontFamily: 'JetBrains Mono, monospace',
                      padding: '1px 5px',
                      borderRadius: 4,
                      background: isActive ? 'rgba(99,102,241,0.2)' : 'var(--surface-3)',
                      color: isActive ? 'var(--accent-light)' : 'var(--text-3)',
                      fontWeight: 600,
                    }}>
                      {badge}
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Profile & Settings */}
      <div style={{ padding: '10px 8px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {hasClerk && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: (collapsed && !isMobile) ? 'center' : 'space-between',
            padding: '6px 8px',
            borderRadius: 8,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            marginBottom: 4,
          }}>
            <Show when="signed-in">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <UserButton />
                {(!collapsed || isMobile) && (
                  <span style={{ fontSize: 12, fontWeight: 550, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    Account
                  </span>
                )}
              </div>
            </Show>
          </div>
        )}

        <button
          className={`nav-item ${activeModule === 'settings' ? 'active' : ''}`}
          onClick={() => handleSelect('settings')}
          title={(collapsed && !isMobile) ? 'Settings' : ''}
          style={{ justifyContent: (collapsed && !isMobile) ? 'center' : 'flex-start', padding: (collapsed && !isMobile) ? '10px' : '9px 12px' }}
        >
          <Settings size={18} strokeWidth={1.8} />
          {(!collapsed || isMobile) && <span>Settings</span>}
        </button>

        {!isMobile && (
          <button
            className="nav-item"
            onClick={() => setCollapsed((c: boolean) => !c)}
            style={{ justifyContent: 'center', padding: '9px', marginTop: 2 }}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed
              ? <ChevronRight size={16} strokeWidth={2} style={{ color: 'var(--text-3)' }} />
              : <ChevronLeft  size={16} strokeWidth={2} style={{ color: 'var(--text-3)' }} />
            }
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className="hidden-mobile"
        style={{
          width: collapsed ? 64 : 'var(--sidebar-w)',
          minHeight: '100vh',
          background: 'var(--bg-2)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          transition: 'width 0.28s cubic-bezier(0.16,1,0.3,1)',
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          zIndex: 30,
          overflow: 'hidden',
        }}
      >
        {navContent(false)}
      </aside>

      {/* Mobile Off-Canvas Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="mobile-only"
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 7, 12, 0.7)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            zIndex: 300,
            display: 'flex',
            animation: 'fadeIn 0.2s ease forwards',
          }}
        >
          {/* Slide-in Drawer Container */}
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: 280,
              maxWidth: '85vw',
              height: '100%',
              background: 'var(--surface)',
              borderRight: '1px solid var(--border)',
              boxShadow: '0 20px 48px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column',
              animation: 'slideInLeft 0.25s cubic-bezier(0.16,1,0.3,1) forwards',
            }}
          >
            {navContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
