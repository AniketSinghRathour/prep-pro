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
      padding: '40px 20px',
    }}>
      <div style={{ marginBottom: 24, textAlign: 'center' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#ffffff', marginBottom: 6 }}>
          Create your PrepPro Account
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-2)' }}>
          Start with grounded AI tutoring, SM-2 retention curves, and verified PYQs.
        </p>
      </div>
      <SignUp routing="path" path="/sign-up" fallbackRedirectUrl="/?app=true" />
    </div>
  );
}
