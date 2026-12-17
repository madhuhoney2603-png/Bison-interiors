import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { WoodPanelReveal } from './VisualEffects';
import { SPRING_REPOSITION } from '../utils/springs';

const MARQUEE_ITEMS = [
  'BURMESE TEAK',
  'SLIM ALUMINIUM',
  'FLUTED GLASS',
  'BWP MARINE PLY',
  'MODULAR KITCHENS',
  'DIRECT WORKSHOP',
];

export default function CraftShowcase() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['0%', '-18%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.6], prefersReduced ? [1, 1] : [1.12, 1]);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-white/10 bg-[#120E0B] py-20 sm:py-24"
    >
      {/* Minimal Kinetic Marquee */}
      <div className="mb-14 overflow-hidden py-1">
        <motion.div style={{ x: xLeft }} className="flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`m1-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-2xl font-bold tracking-tight text-[#FAF7F2]/80 sm:text-4xl">
                {item}
              </span>
              <span className="h-2 w-2 rotate-45 bg-[#C87A32]" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Clean Split */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={prefersReduced ? { duration: 0.2 } : SPRING_REPOSITION}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
          >
            <motion.img
              style={{ scale: imgScale }}
              src="/images/portfolio/craft-workshop.jpg"
              alt="Bison Workshop Chisel Joinery"
              className="h-full w-full object-cover will-change-transform"
            />
            <WoodPanelReveal />
          </motion.div>
        </div>

        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={prefersReduced ? { duration: 0.2 } : SPRING_REPOSITION}
          className="lg:col-span-6 lg:pl-6"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E29D52]">
            Direct Workshop
          </span>
          <h2 className="type-display-lg mt-2.5 font-display text-3xl font-extrabold text-[#FAF7F2] sm:text-4xl">
            Hand-fitted in our workshop. Zero middlemen.
          </h2>
          <p className="mt-4 max-w-lg text-base text-[#A69D91]">
            Every wardrobe, kitchen, and aluminium frame is cut, mitred, and pre-fitted by our own
            master carpenters before installation.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-[#E5DFD5]">
            {['IS:710 Marine Ply', 'Blum & Hettich Hardware', '10-Yr Structural Warranty'].map(
              (pt) => (
                <span key={pt} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#E29D52]" />
                  {pt}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
