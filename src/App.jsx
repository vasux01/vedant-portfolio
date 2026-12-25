import React, { useEffect, useState } from 'react';
import { DIMENSIONS } from './data/portfolioData';
import SpiderVerseCanvas from './components/SpiderVerseCanvas';
import Navbar from './components/Navbar';
import WebScrollIndicator from './components/WebScrollIndicator';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [dimensionKey, setDimensionKey] = useState('crimson-cyan');
  const [flashKey, setFlashKey] = useState(0);

  const activeDimension = DIMENSIONS[dimensionKey] || DIMENSIONS['crimson-cyan'];

  useEffect(() => {
    document.documentElement.setAttribute('data-dimension', dimensionKey);
  }, [dimensionKey]);

  const handleSelectDimension = (nextKey) => {
    if (nextKey === dimensionKey) return;
    setDimensionKey(nextKey);
    setFlashKey((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen bg-[var(--sv-bg)] text-[var(--sv-text)] selection:bg-[var(--sv-primary)] selection:text-white">
      {/* Subtle Halftone Texture */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-45 halftone-overlay"
        aria-hidden="true"
      />

      {/* Soft Ambient Glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at 78% 24%, ${activeDimension.primary}16 0%, transparent 44%), radial-gradient(circle at 18% 76%, ${activeDimension.secondary}14 0%, transparent 48%)`,
        }}
        aria-hidden="true"
      />

      {/* Theme Transition Flash */}
      {flashKey > 0 && (
        <div
          key={flashKey}
          className="fixed inset-0 pointer-events-none z-50 dimension-flash"
          style={{
            background: `linear-gradient(125deg, ${activeDimension.primary}40, transparent 50%, ${activeDimension.secondary}40)`,
          }}
        />
      )}

      {/* Interactive 3D Three.js Scene */}
      <SpiderVerseCanvas dimension={activeDimension} />

      {/* Top Navigation + Named Color Theme Switcher Bar */}
      <Navbar dimensionKey={dimensionKey} onSelectDimension={handleSelectDimension} />

      {/* Side Web-Line Scroll Progress Indicator */}
      <WebScrollIndicator />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
    </div>
  );
}
