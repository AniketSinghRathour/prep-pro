'use client';
import { useState } from 'react';
import { Brain, Sparkles, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../shared/ThemeProvider';
import { SignedIn, SignedOut, UserButton, SignInButton, SignUpButton } from '@clerk/nextjs';

// SVG Google Icon
export function GoogleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

interface NavbarProps {
  onEnterApp: () => void;
}

export function Navbar({ onEnterApp }: NavbarProps) {
  const { theme, toggle } = useTheme();
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(16px)',
      background: 'rgba(9, 9, 11, 0.82)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      padding: '0 24px',
      height: 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          background: 'linear-gradient(135deg, var(--accent), #9061f9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 16px rgba(109, 94, 245, 0.35)',
        }}>
          <Brain size={19} color="#ffffff" strokeWidth={2.2} />
        </div>
        <span style={{
          fontFamily: 'Outfit, sans-serif',
          fontWeight: 800,
          fontSize: 18,
          letterSpacing: '-0.03em',
          color: 'var(--text)',
        }}>
          Prep<span style={{ color: 'var(--accent-h)' }}>Pro</span>
        </span>
        <span style={{
          fontSize: 11,
          fontWeight: 600,
          padding: '2px 8px',
          borderRadius: 12,
          background: 'rgba(109, 94, 245, 0.12)',
          border: '1px solid rgba(109, 94, 245, 0.25)',
          color: 'var(--accent-h)',
          marginLeft: 4,
        }}>
          AI 2.0
        </span>
      </div>

      {/* Nav Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 13.5, color: 'var(--text-2)' }} className="hidden-mobile">
        <a href="#features" style={{ transition: 'color 0.15s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>
          Features
        </a>
        <a href="#demo" style={{ transition: 'color 0.15s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>
          Interactive Preview
        </a>
        <a href="#architecture" style={{ transition: 'color 0.15s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>
          Architecture
        </a>
        <a href="#comparison" style={{ transition: 'color 0.15s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>
          Why PrepPro
        </a>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Theme Toggle */}
        <button
          onClick={toggle}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-2)',
            cursor: 'pointer',
            padding: 7,
            display: 'flex',
            borderRadius: 8,
          }}
          title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {hasClerk ? (
          <>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="btn btn-ghost" style={{ fontSize: 13, height: 36, padding: '0 12px' }}>
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button
                  className="btn btn-primary"
                  style={{
                    fontSize: 13,
                    height: 36,
                    padding: '0 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <GoogleIcon size={14} />
                  <span>Continue with Google</span>
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <button
                onClick={onEnterApp}
                className="btn btn-primary"
                style={{ fontSize: 13, height: 36, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <span>Open Workspace</span>
                <ArrowRight size={14} />
              </button>
              <UserButton />
            </SignedIn>
          </>
        ) : (
          <button
            onClick={onEnterApp}
            className="btn btn-primary"
            style={{
              fontSize: 13,
              height: 36,
              padding: '0 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <GoogleIcon size={14} />
            <span>Sign In with Google</span>
          </button>
        )}
      </div>
    </nav>
  );
}
