import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { WoodPanelReveal, tiltPortfolioCard, resetPortfolioCard } from './VisualEffects';
import { PORTFOLIO_ITEMS } from '../data/bisonData';
import {
  SPRING_REPOSITION,
  SPRING_SHEET,
  SPRING_UI,
  PRESS_TAP,
  triggerTactilePulse,
} from '../utils/springs';

const CATEGORIES = ['All', 'Woodwork', 'Wardrobes', 'Aluminium & Glass', 'Workshop'];

export default function PortfolioGallery() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const currentIdx = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const showPrev = () => {
    if (currentIdx === -1) return;
    triggerTactilePulse(5);
    setLightboxItem(filteredItems[(currentIdx - 1 + filteredItems.length) % filteredItems.length]);
  };

  const showNext = () => {
    if (currentIdx === -1) return;
    triggerTactilePulse(5);
    setLightboxItem(filteredItems[(currentIdx + 1) % filteredItems.length]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem, currentIdx]);

  return (
    <section id="portfolio" className="relative bg-[#100C09] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E29D52]">
              Portfolio
            </span>
            <h2 className="type-display-lg mt-2 font-display text-3xl font-extrabold text-[#FAF7F2] sm:text-5xl">
              Selected{' '}
              <span className="font-editorial italic tracking-[-0.02em] text-[#E29D52]">
                Works
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-[#16110D] p-1.5">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileTap={PRESS_TAP}
                  onPointerDown={() => triggerTactilePulse(5)}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-[#0B0907]' : 'text-[#A69D91] hover:text-[#FAF7F2]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      transition={prefersReduced ? { duration: 0.15 } : SPRING_UI}
                      className="absolute inset-0 rounded-full bg-[#E29D52]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout={!prefersReduced}
                key={item.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  prefersReduced
                    ? { duration: 0.18 }
                    : { ...SPRING_REPOSITION, delay: idx * 0.04 }
                }
                whileTap={PRESS_TAP}
                role="button"
                tabIndex={0}
                aria-label={`Preview ${item.title}`}
                onPointerDown={(event) => {
                  triggerTactilePulse(5);
                  if (!prefersReduced) tiltPortfolioCard(event);
                }}
                onPointerMove={(event) => {
                  if (!prefersReduced && event.pointerType !== 'touch') tiltPortfolioCard(event);
                }}
                onPointerLeave={resetPortfolioCard}
                onPointerUp={resetPortfolioCard}
                onPointerCancel={resetPortfolioCard}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setLightboxItem(item);
                  }
                }}
                onClick={() => setLightboxItem(item)}
                className={`group bison-portfolio-card cursor-pointer will-change-transform ${
                  idx === 0 && activeCategory === 'All' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="bison-tilt-surface h-full overflow-hidden rounded-3xl border border-white/10 bg-[#17120E]">
                <div
                  className={`relative overflow-hidden ${
                    idx === 0 && activeCategory === 'All' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/90 via-transparent to-transparent" />
                  <WoodPanelReveal />
                  <div className="bison-card-glare" aria-hidden="true" />

                  <div className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center theme-photo rounded-full bg-[#0B0907]/80 text-[#E29D52] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </div>

                  <div className="theme-photo absolute bottom-0 left-0 right-0 z-10 p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E29D52]">
                      {item.category}
                    </span>
                    <h3 className="mt-0.5 font-display text-xl font-bold tracking-tight text-[#FAF7F2]">
                      {item.title}
                    </h3>
                  </div>
                </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interruptible Drag-to-Dismiss Lightbox Sheet */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={prefersReduced ? { duration: 0.16 } : SPRING_UI}
            onClick={() => setLightboxItem(null)}
            className="glass-obsidian fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              key="lightbox-sheet"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.96 }}
              transition={prefersReduced ? { duration: 0.16 } : SPRING_SHEET}
              drag={prefersReduced ? false : 'y'}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.55, bottom: 0.55 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 100 || info.velocity.y > 380) {
                  setLightboxItem(null);
                }
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#14100D] shadow-2xl will-change-transform"
            >
              <div className="flex justify-center pt-2.5 pb-1">
                <div className="h-1 w-12 rounded-full bg-white/20" />
              </div>

              <motion.button
                type="button"
                whileTap={PRESS_TAP}
                onClick={() => setLightboxItem(null)}
                aria-label="Close Preview"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center theme-photo rounded-full border border-white/20 bg-[#0B0907]/90 text-[#FAF7F2] hover:border-[#E29D52]"
              >
                <X className="h-5 w-5" />
              </motion.button>

              <div className="relative aspect-[16/10] bg-black">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={lightboxItem.id}
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={prefersReduced ? { duration: 0.15 } : SPRING_UI}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </AnimatePresence>

                <motion.button
                  type="button"
                  whileTap={PRESS_TAP}
                  onClick={showPrev}
                  aria-label="Previous"
                  className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center theme-photo rounded-full bg-[#0B0907]/85 text-[#FAF7F2] hover:text-[#E29D52]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={PRESS_TAP}
                  onClick={showNext}
                  aria-label="Next"
                  className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center theme-photo rounded-full bg-[#0B0907]/85 text-[#FAF7F2] hover:text-[#E29D52]"
                >
                  <ChevronRight className="h-5 w-5" />
                </motion.button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <h4 className="font-display text-xl font-bold tracking-tight text-[#FAF7F2]">
                  {lightboxItem.title}
                </h4>
                <span className="text-xs font-medium text-[#E29D52]">{lightboxItem.materials}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
