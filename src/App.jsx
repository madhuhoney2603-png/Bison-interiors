import React, { useState, useLayoutEffect } from 'react';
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

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('bison-theme', theme); } catch {}
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0907] text-[#F5EFE6]">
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
    </MotionConfig>
  );
}
