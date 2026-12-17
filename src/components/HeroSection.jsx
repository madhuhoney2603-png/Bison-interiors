import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDownRight, Phone } from 'lucide-react';
import { BRAND } from '../data/bisonData';
import {
  SPRING_REPOSITION,
  SPRING_UI,
  PRESS_TAP,
  triggerTactilePulse,
} from '../utils/springs';

export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [1.03, 1.18]);
  const bgY = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 160, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 160, damping: 24 });

  const handleMouseMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24 pb-16"
    >

      {/* Parallax Hero Image */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="hero-background pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/portfolio/hero-carpentry.jpg"
          alt="Bison Interiors Teak & Aluminium Craftsmanship"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0907] via-[#0B0907]/75 to-[#0B0907]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907] via-transparent to-[#0B0907]/55" />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8"
      >
        <div className="hero-copy lg:col-span-7">
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={prefersReduced ? { duration: 0.2 } : { ...SPRING_UI, delay: 0.1 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#E29D52]"
          >
            Wood &amp; Aluminium Works
          </motion.div>

          <motion.h1
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={prefersReduced ? { duration: 0.2 } : { ...SPRING_REPOSITION, delay: 0.16 }}
            className="type-display-xl font-display text-5xl font-extrabold text-[#FAF7F2] sm:text-6xl lg:text-[4.6rem]"
          >
            Precision Carpentry.
            <span className="mt-1 block font-editorial text-5xl font-normal italic tracking-[-0.02em] text-[#E29D52] sm:text-6xl lg:text-[4.9rem]">
              Built for Living.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={prefersReduced ? { duration: 0.2 } : { ...SPRING_UI, delay: 0.24 }}
            className="mt-5 max-w-md text-base text-[#CFC6BA] sm:text-lg"
          >
            Bespoke teak joinery, fluted glass partitions, and turnkey modular interiors — direct from
            our workshop.
          </motion.p>

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={prefersReduced ? { duration: 0.2 } : { ...SPRING_UI, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href="#transformations"
              whileTap={PRESS_TAP}
              onPointerDown={() => triggerTactilePulse(8)}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C87A32] to-[#B86B26] px-7 py-3.5 text-sm font-bold text-[#0B0907] shadow-[0_10px_35px_rgba(200,122,50,0.4)] hover:brightness-105"
            >
              <span>Before &amp; After</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>

            <motion.a
              href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                'Hello Bison Interiors, I would like to discuss a project.'
              )}`}
              target="_blank"
              rel="noreferrer"
              whileTap={PRESS_TAP}
              onPointerDown={() => triggerTactilePulse(6)}
              className="glass-obsidian inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] hover:border-[#E29D52]"
            >
              <Phone className="h-4 w-4 text-[#E29D52]" />
              <span>{BRAND.phoneDisplay}</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Clean 3D Photo Card */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={prefersReduced ? { duration: 0.22 } : { ...SPRING_REPOSITION, delay: 0.22 }}
          style={prefersReduced ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
          className="lg:col-span-5"
        >
          <div className="hero-card relative overflow-hidden rounded-3xl border border-white/15 bg-[#14100D] p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <motion.img
                src="/images/portfolio/aluminium-partition.jpg"
                alt="Bison Aluminium & Oak Partition"
                animate={prefersReduced ? undefined : { scale: [1, 1.04, 1] }}
                transition={
                  prefersReduced ? undefined : { duration: 16, repeat: Infinity, ease: 'easeInOut' }
                }
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="font-display text-base font-bold text-[#FAF7F2]">
                  Aluminium + Oak Louvers
                </span>
                <span className="text-xs font-medium text-[#E29D52]">Turnkey Craft</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
