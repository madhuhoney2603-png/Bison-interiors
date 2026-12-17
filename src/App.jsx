import React, { useState, useLayoutEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BeforeAfterScrollSection from './components/BeforeAfterScrollSection';
import CraftShowcase from './components/CraftShowcase';
import ServicesSection from './components/ServicesSection';
import PortfolioGallery from './components/PortfolioGallery';
import ProcessTimeline from './components/ProcessTimeline';
import EstimateAndContact from './components/EstimateAndContact';
import Footer from './components/Footer';
import OpeningAnimation from './components/OpeningAnimation';

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const [showIntro, setShowIntro] = useState(() =>
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    (!window.location.hash || window.location.hash === '#hero')
  );
  const finishIntro = useCallback(() => setShowIntro(false), []);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('bison-theme', theme); } catch {}
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0907] text-[#F5EFE6]" inert={showIntro ? true : undefined}>
        <Navbar theme={theme} onToggleTheme={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')} />
        <main>
          <HeroSection />
          <BeforeAfterScrollSection />
          <CraftShowcase />
          <ServicesSection />
          <PortfolioGallery />
          <ProcessTimeline />
          <EstimateAndContact />
        </main>
        <Footer />
      </div>
      {showIntro && <OpeningAnimation onFinish={finishIntro} />}
    </MotionConfig>
  );
}
