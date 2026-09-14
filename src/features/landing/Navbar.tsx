'use client';
import { useState } from 'react';
import { Brain, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/core/components/ThemeProvider';
import { Show, UserButton, SignInButton, SignUpButton } from '@clerk/nextjs';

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
      background: 'rgba(9, 9, 11, 0.85)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      padding: '0 24px',
      height: 56,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 28,
          height: 28,
          borderRadius: 6,
          background: '#18181b',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Brain size={16} color="var(--accent-h)" strokeWidth={2.2} />
        </div>
        <span style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: 15,
          letterSpacing: '-0.02em',
          color: '#ffffff',
        }}>
          PrepPro
        </span>
        <span style={{
          fontSize: 10,
          fontFamily: 'JetBrains Mono, monospace',
          color: 'var(--text-3)',
          padding: '2px 6px',
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          v2.4
        </span>
      </div>

      {/* Nav Links */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        fontSize: 13,
        fontFamily: 'JetBrains Mono, monospace',
        color: 'var(--text-2)',
      }} className="hidden-mobile">
        <a href="#live-engine" style={{ transition: 'color 0.15s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>
          // Live Engine
        </a>
        <a href="#demo" style={{ transition: 'color 0.15s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>
          // Workbench
        </a>
        <a href="#comparison" style={{ transition: 'color 0.15s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>
          // Benchmark
        </a>
        <a href="#architecture" style={{ transition: 'color 0.15s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>
          // Architecture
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
            padding: 6,
            display: 'flex',
            borderRadius: 6,
          }}
          title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {hasClerk ? (
          <>
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-2)',
                    fontSize: 12.5,
                    fontFamily: 'JetBrains Mono, monospace',
                    cursor: 'pointer',
                    padding: '0 8px',
                  }}
                >
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button
                  style={{
                    fontSize: 12.5,
                    height: 32,
                    padding: '0 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    borderRadius: 6,
                    background: 'var(--accent)',
                    border: 'none',
                    color: '#ffffff',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  <span>Get Started</span>
                  <ArrowRight size={13} />
                </button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <button
                onClick={onEnterApp}
                style={{
                  fontSize: 12.5,
                  height: 32,
                  padding: '0 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  borderRadius: 6,
                  background: 'var(--accent)',
                  border: 'none',
                  color: '#ffffff',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                <span>Workspace</span>
                <ArrowRight size={13} />
              </button>
              <UserButton />
            </Show>
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <a
              href="/sign-in"
              style={{
                fontSize: 12.5,
                height: 32,
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                borderRadius: 6,
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                color: '#ffffff',
                textDecoration: 'none',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              <span>Sign In</span>
            </a>
            <button
              onClick={onEnterApp}
              style={{
                fontSize: 12.5,
                height: 32,
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                borderRadius: 6,
                background: 'var(--accent)',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              <span>Workspace</span>
              <ArrowRight size={13} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
export default Navbar;
