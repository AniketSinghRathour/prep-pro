'use client';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { FeatureShowcase } from './FeatureShowcase';
import { ComparisonSection } from './ComparisonSection';
import { ArchitectureSection } from './ArchitectureSection';
import { Footer } from './Footer';

interface LandingPageProps {
  onEnterApp: () => void;
  onLaunchTool: (tool: string) => void;
}

export function LandingPage({ onEnterApp, onLaunchTool }: LandingPageProps) {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      color: 'var(--text)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <Navbar onEnterApp={onEnterApp} />
      <main style={{ flex: 1 }}>
        <HeroSection onEnterApp={onEnterApp} />
        <FeatureShowcase onLaunchTool={onLaunchTool} />
        <ComparisonSection />
        <ArchitectureSection />
      </main>
      <Footer />
    </div>
  );
}
export default LandingPage;
