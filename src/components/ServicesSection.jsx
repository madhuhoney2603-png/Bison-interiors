import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, MATERIAL_SWATCHES } from '../data/bisonData';
import {
  SPRING_REPOSITION,
  SPRING_UI,
  PRESS_TAP,
  triggerTactilePulse,
} from '../utils/springs';

function ServiceSpotlightCard({ service, index, prefersReduced }) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.a
      href="#estimate"
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        prefersReduced ? { duration: 0.2 } : { ...SPRING_REPOSITION, delay: (index % 3) * 0.05 }
      }
      whileTap={PRESS_TAP}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#14100D] transition-colors hover:border-[#C87A32]/50"
    >
      <div
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}% ${coords.y}%, rgba(200, 122, 50, 0.16), transparent 60%)`,
        }}
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
      />

      <div className="relative h-52 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14100D] via-transparent to-transparent" />
      </div>

      <div className="relative z-20 flex flex-1 items-center justify-between gap-3 p-5">
        <div>
          <span className="font-mono text-[11px] font-semibold text-[#E29D52]">
            {service.number} • {service.category}
          </span>
          <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#FAF7F2]">
            {service.title}
          </h3>
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A69D91] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E29D52]" />
      </div>
    </motion.a>
  );
}

export default function ServicesSection() {
  const prefersReduced = useReducedMotion();
  const [selectedSwatch, setSelectedSwatch] = useState(MATERIAL_SWATCHES[0]);

  return (
    <section id="services" className="relative bg-[#0B0907] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={prefersReduced ? { duration: 0.2 } : SPRING_REPOSITION}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E29D52]">
            Services
          </span>
          <h2 className="type-display-lg mt-2 font-display text-3xl font-extrabold text-[#FAF7F2] sm:text-5xl">
            Wood &amp; Aluminium Systems
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <ServiceSpotlightCard
              key={service.id}
              service={service}
              index={idx}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>

        {/* Minimal Finish Lab */}
        <div className="mt-16 grid grid-cols-1 items-center gap-6 rounded-3xl border border-white/10 bg-[#14100D] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E29D52]">
              Finishes
            </span>
            <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#FAF7F2]">
              Material Swatches
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {MATERIAL_SWATCHES.map((swatch) => {
                const active = swatch.id === selectedSwatch.id;
                return (
                  <motion.button
                    key={swatch.id}
                    type="button"
                    whileTap={PRESS_TAP}
                    onPointerDown={() => triggerTactilePulse(6)}
                    onClick={() => setSelectedSwatch(swatch)}
                    className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-[#E29D52] bg-[#221A13]'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <span
                      style={{ background: swatch.swatchGradient }}
                      className="h-9 w-9 shrink-0 rounded-lg border border-white/20"
                    />
                    <span className="text-xs font-semibold text-[#FAF7F2]">{swatch.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={selectedSwatch.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={prefersReduced ? { duration: 0.16 } : SPRING_UI}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0907]"
              >
                <div
                  style={{ background: selectedSwatch.swatchGradient }}
                  className={`flex h-32 w-full items-end p-5 ${
                    selectedSwatch.grain ? 'wood-grain-overlay' : ''
                  }`}
                >
                  <div className="font-display text-xl font-bold text-white drop-shadow">
                    {selectedSwatch.name}
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 p-4 text-xs text-[#CFC6BA]">
                  <span>{selectedSwatch.specs.thickness}</span>
                  <span className="text-[#E29D52]">{selectedSwatch.specs.finish}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
