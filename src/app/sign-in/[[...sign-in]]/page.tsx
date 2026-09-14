import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
      padding: '24px 20px',
      position: 'relative',
    }}>
      <div style={{ position: 'absolute', top: 24, left: 24 }}>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
            fontWeight: 500,
            color: 'var(--text-2)',
            textDecoration: 'none',
            padding: '6px 12px',
            borderRadius: 'var(--radius)',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            transition: 'all 0.2s',
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to PrepPro</span>
        </Link>
      </div>

      <SignIn routing="path" path="/sign-in" fallbackRedirectUrl="/?app=true" />
    </div>
  );
}
