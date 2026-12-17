import React, { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';
import { Phone, Mail, Menu, X, Sun, Moon, Monitor } from 'lucide-react';
import { BRAND } from '../data/bisonData';
import { SPRING_SHEET, SPRING_UI, PRESS_TAP, triggerTactilePulse } from '../utils/springs';

const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'transformations', label: 'Before & After', href: '#transformations' },
  { id: 'craft', label: 'Craft', href: '#craft' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'estimate', label: 'Estimate', href: '#estimate' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, themeMode, onToggleTheme, onUseSystemTheme }) {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track which section is in view so the floating pill indicator glides automatically
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    triggerTactilePulse(5);
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={prefersReduced ? { opacity: 0 } : { y: -48, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={prefersReduced ? { duration: 0.2 } : SPRING_UI}
        className="pointer-events-none fixed top-3 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          {/* Left Compact Brand Pill */}
          <motion.a
            href="#hero"
            onClick={() => handleLinkClick('hero')}
            whileTap={PRESS_TAP}
            className="glass-obsidian pointer-events-auto flex items-center gap-1.5 sm:gap-2.5 rounded-full border border-white/10 py-1 pr-2.5 sm:pr-4 pl-1 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-colors hover:border-[#C87A32]/40"
          >
            <div className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full border border-[#C87A32]/50 bg-white">
              <img
                src={BRAND.logos.mark}
                alt="Bison Interiors"
                className="h-full w-full object-contain scale-[1.12]"
              />
            </div>
            <div className="leading-none">
              <span className="font-display text-xs sm:text-sm font-bold tracking-tight text-[#FAF7F2]">
                Bison <span className="text-[#E29D52]">Interiors</span>
              </span>
            </div>
          </motion.a>

          {/* Center Floating Pill Capsule Nav (Matching Reference Style) */}
          <nav
            aria-label="Primary Navigation"
            className="glass-obsidian pointer-events-auto hidden items-center gap-1 rounded-full border border-white/[0.09] p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.6)] lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <motion.a
                  key={link.id}
                  href={link.href}
                  whileTap={PRESS_TAP}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative rounded-full px-3 py-2 text-[13px] xl:px-4 font-medium tracking-[-0.01em] transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-[#E5E7EB]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={prefersReduced ? { duration: 0.15 } : SPRING_UI}
                      className="absolute inset-0 rounded-full border border-white/[0.08] bg-[#2B2F3B]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.a>
              );
            })}
          </nav>

          {/* Right Compact Call Capsule */}
          <div className="pointer-events-auto flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={PRESS_TAP}
              onClick={onToggleTheme}
              aria-label="Dark mode"
              aria-pressed={theme === 'dark'}
              title={themeMode === 'system' ? 'Following device theme; click to override' : theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="glass-obsidian flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#F5EFE6] shadow-lg transition-colors hover:border-[#E29D52] focus-visible:outline-2 focus-visible:outline-[#E29D52]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </motion.button>

            {themeMode !== 'system' && (
              <motion.button
                type="button"
                whileTap={PRESS_TAP}
                onClick={onUseSystemTheme}
                aria-label="Use device theme"
                title="Use device theme"
                className="glass-obsidian flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#F5EFE6] shadow-lg transition-colors hover:border-[#E29D52] focus-visible:outline-2 focus-visible:outline-[#E29D52]"
              >
                <Monitor className="h-4 w-4" />
              </motion.button>
            )}
            <motion.a
              href={`tel:${BRAND.phoneRaw}`}
              whileTap={PRESS_TAP}
              onPointerDown={() => triggerTactilePulse(6)}
              className="glass-obsidian hidden items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-[#FAF7F2] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-colors hover:border-[#E29D52]/50 sm:flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#E29D52]" />
              <span>{BRAND.phoneDisplay}</span>
            </motion.a>

            <motion.button
              type="button"
              whileTap={PRESS_TAP}
              onPointerDown={() => triggerTactilePulse(6)}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="glass-obsidian flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-[#F5EFE6] shadow-lg lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Interruptible Drag-to-Dismiss Mobile Pill Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -24, scale: 0.98 }}
            transition={prefersReduced ? { duration: 0.18 } : SPRING_SHEET}
            drag={prefersReduced ? false : 'y'}
            dragConstraints={{ top: -240, bottom: 0 }}
            dragElastic={{ top: 0.15, bottom: 0.55 }}
            onDragEnd={(_, info) => {
              if (info.offset.y < -50 || info.velocity.y < -350) {
                setMobileOpen(false);
              }
            }}
            className="glass-obsidian mobile-nav fixed inset-x-4 top-[68px] z-40 rounded-3xl border border-white/12 p-4 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    whileTap={PRESS_TAP}
                    onClick={() => handleLinkClick(link.id)}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2B2F3B]/90 text-white'
                        : 'text-[#CFC6BA] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <motion.a
                  href={`tel:${BRAND.phoneRaw}`}
                  whileTap={PRESS_TAP}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-3 text-xs font-semibold text-[#F5EFE6]"
                >
                  <Phone className="h-4 w-4 text-[#E29D52]" />
                  <span>Call Now</span>
                </motion.a>
                <motion.a
                  href={`mailto:${BRAND.email}`}
                  whileTap={PRESS_TAP}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#C87A32] py-3 text-xs font-bold text-[#0B0907]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Us</span>
                </motion.a>
              </div>
              <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-white/20" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
