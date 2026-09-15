'use client';
import React from 'react';
import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { useTheme } from './ThemeProvider';

export function ClerkAuthProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

  if (!publishableKey || publishableKey.includes('your_')) {
    return <>{children}</>;
  }

  const isDark = theme === 'dark';

  return (
    <ClerkProvider
      publishableKey={publishableKey}
      appearance={{
        ...(isDark ? (dark as any) : {}),
        variables: {
          colorPrimary: '#6d5ef5',
          colorBackground: isDark ? '#121215' : '#ffffff',
          colorForeground: isDark ? '#ffffff' : '#09090b',
          colorMutedForeground: isDark ? '#a1a1aa' : '#52525b',
          colorInput: isDark ? '#18181c' : '#f9f9fb',
          colorInputForeground: isDark ? '#ffffff' : '#09090b',
          borderRadius: '8px',
        },
        elements: {
          card: {
            boxShadow: isDark
              ? '0 24px 64px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.08)'
              : '0 12px 32px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.06)',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
            backgroundColor: isDark ? '#121215' : '#ffffff',
          },
          socialButtonsBlockButton: {
            backgroundColor: isDark ? '#1c1c22' : '#f4f4f5',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)',
            height: '42px',
          },
          socialButtonsBlockButtonText: {
            color: isDark ? '#ffffff' : '#09090b',
            fontWeight: 600,
            fontSize: '13.5px',
          },
        },
      }}
    >
      {children}
    </ClerkProvider>
  );
}
export default ClerkAuthProvider;
