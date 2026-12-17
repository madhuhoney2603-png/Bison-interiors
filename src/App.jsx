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
  const [themeMode, setThemeMode] = useState(() => document.documentElement.dataset.themeMode || 'system');
  const [systemTheme, setSystemTheme] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const theme = themeMode === 'system' ? systemTheme : themeMode;
  const [showIntro, setShowIntro] = useState(() =>
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    (!window.location.hash || window.location.hash === '#hero')
  );
  const finishIntro = useCallback(() => setShowIntro(false), []);

  useLayoutEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setSystemTheme(media.matches ? 'dark' : 'light');
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themeMode = themeMode;
    try {
      if (themeMode === 'system') localStorage.removeItem('bison-theme-override');
      else localStorage.setItem('bison-theme-override', themeMode);
    } catch {}
  }, [theme, themeMode]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0907] text-[#F5EFE6]" inert={showIntro ? true : undefined}>
        <Navbar theme={theme} themeMode={themeMode} onToggleTheme={() => setThemeMode(theme === 'light' ? 'dark' : 'light')} onUseSystemTheme={() => setThemeMode('system')} />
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
