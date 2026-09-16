'use client';
import { useState } from 'react';
import { Brain, ArrowRight, Sun, Moon, Sparkles, Activity, Menu, X } from 'lucide-react';
import { useTheme } from '@/core/providers/ThemeProvider';
import { Show, UserButton, SignInButton, SignUpButton } from '@clerk/nextjs';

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  const navLinks = [
    { href: '#live-engine', label: 'Live Engine' },
    { href: '#demo', label: 'Workbench' },
    { href: '#comparison', label: 'Benchmarks' },
    { href: '#architecture', label: 'Architecture' },
  ];

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(20px) saturate(1.6)',
      WebkitBackdropFilter: 'blur(20px) saturate(1.6)',
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '0 18px',
      height: 60,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'background-color 0.25s ease, border-color 0.25s ease',
    }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: 'var(--accent-grad)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 10px rgba(99, 102, 241, 0.4)',
          position: 'relative',
          flexShrink: 0,
        }}>
          <Brain size={18} color="#ffffff" strokeWidth={2.4} />
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: 18,
            letterSpacing: '-0.03em',
            color: 'var(--text)',
          }}>
            PrepPro
          </span>
          <span style={{
            fontSize: 10,
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: 600,
            color: 'var(--accent-light)',
            padding: '1px 6px',
            borderRadius: 6,
            background: 'var(--accent-dim)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
          }}>
            v2.4
          </span>
        </div>

        {/* Live Status Pill (hidden on very small screens to save space) */}
        <div className="hidden-mobile" style={{
          alignItems: 'center',
          gap: 6,
          padding: '3px 8px',
          borderRadius: 99,
          background: 'var(--emerald-dim)',
          border: '1px solid rgba(16, 185, 129, 0.2)',
          fontSize: 11,
          fontFamily: 'JetBrains Mono, monospace',
          color: 'var(--emerald)',
          fontWeight: 600,
          marginLeft: 4,
        }}>
          <span style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: 'var(--emerald)',
            boxShadow: '0 0 6px var(--emerald)',
          }} />
          <span>768d RAG</span>
        </div>
      </div>

      {/* Desktop Nav Links */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        fontSize: 13.5,
        fontFamily: 'Inter, sans-serif',
        fontWeight: 500,
        color: 'var(--text-2)',
      }} className="hidden-mobile">
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            style={{ transition: 'color 0.18s', textDecoration: 'none', color: 'inherit' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Theme Toggle */}
        <button
          onClick={toggle}
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            color: 'var(--text-2)',
            cursor: 'pointer',
            padding: '7px 9px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            transition: 'all 0.18s ease',
          }}
          title={theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {hasClerk ? (
          <>
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button
                  className="btn btn-secondary btn-sm hidden-mobile"
                  style={{ fontSize: 13, padding: '7px 14px', borderRadius: 8 }}
                >
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button
                  className="btn btn-primary btn-sm"
                  style={{ fontSize: 12.5, padding: '6px 12px', borderRadius: 8 }}
                >
                  <span>Get Started</span>
                  <ArrowRight size={13} />
                </button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <button
                onClick={onEnterApp}
                className="btn btn-primary btn-sm"
                style={{ fontSize: 12.5, padding: '6px 12px', borderRadius: 8 }}
              >
                <span>Launch</span>
                <ArrowRight size={13} />
              </button>
              <UserButton />
            </Show>
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <a
              href="/sign-in"
              className="btn btn-secondary btn-sm hidden-mobile"
              style={{ fontSize: 13, padding: '7px 14px', borderRadius: 8 }}
            >
              Sign In
            </a>
            <button
              onClick={onEnterApp}
              className="btn btn-primary btn-sm"
              style={{ fontSize: 12.5, padding: '6px 12px', borderRadius: 8 }}
            >
              <span>Launch</span>
              <ArrowRight size={13} />
            </button>
          </div>
        )}

        {/* Mobile Hamburger Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-only"
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            color: 'var(--text)',
            cursor: 'pointer',
            padding: '7px 9px',
            borderRadius: 8,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          title="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
        </button>
      </div>

      {/* Mobile Slide-Down Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="mobile-only"
          style={{
            position: 'absolute',
            top: 60,
            left: 0,
            right: 0,
            background: 'var(--surface)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--border)',
            padding: '16px 20px',
            flexDirection: 'column',
            gap: 12,
            boxShadow: '0 16px 32px rgba(0,0,0,0.3)',
            animation: 'fadeUp 0.2s ease forwards',
            zIndex: 99,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'var(--text)',
                  textDecoration: 'none',
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: 'var(--surface-2)',
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div style={{ paddingTop: 8, borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button
              onClick={() => { setMobileMenuOpen(false); onEnterApp(); }}
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', borderRadius: 8 }}
            >
              Enter PrepPro Workspace <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
