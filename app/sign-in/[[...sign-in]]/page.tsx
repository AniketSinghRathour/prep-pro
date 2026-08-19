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
      padding: '40px 20px',
    }}>
      <div style={{ marginBottom: 24, textAlign: 'center' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#ffffff', marginBottom: 6 }}>
          Sign In to PrepPro
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-2)' }}>
          Continue to your personalized exam workspace and spaced repetition schedule.
        </p>
      </div>
      <SignIn routing="path" path="/sign-in" fallbackRedirectUrl="/?app=true" />
    </div>
  );
}
