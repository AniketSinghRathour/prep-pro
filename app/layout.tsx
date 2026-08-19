import type { Metadata } from 'next';
import './globals.css';
import { ClerkAuthProvider } from '../components/shared/ClerkAuthProvider';
import { ThemeProvider, useTheme } from '../components/shared/ThemeProvider';

export { useTheme };

export const metadata: Metadata = {
  title: 'PrepPro — High-Performance Exam Engine for JEE, NEET & CBSE',
  description: 'Grounded LangGraph AI Tutor, SM-2 Spaced Repetition, and Real PYQ Practice backed by Neon Serverless PostgreSQL & pgvector.',
  keywords: ['JEE 2026', 'NEET', 'CBSE Class 11', 'AI Tutor', 'Spaced Repetition', 'PYQ Practice', 'pgvector RAG'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ClerkAuthProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </ClerkAuthProvider>
      </body>
    </html>
  );
}
