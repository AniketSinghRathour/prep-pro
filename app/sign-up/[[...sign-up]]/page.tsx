import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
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

      <SignUp routing="path" path="/sign-up" fallbackRedirectUrl="/?app=true" />
    </div>
  );
}
