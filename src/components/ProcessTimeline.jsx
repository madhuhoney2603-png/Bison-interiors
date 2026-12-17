import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/bisonData';
import { SPRING_REPOSITION } from '../utils/springs';

export default function ProcessTimeline() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <section id="process" className="relative bg-[#0B0907] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={prefersReduced ? { duration: 0.2 } : SPRING_REPOSITION}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E29D52]">
            Workflow
          </span>
          <h2 className="type-display-lg mt-2 font-display text-3xl font-extrabold text-[#FAF7F2] sm:text-5xl">
            6 Steps to{' '}
            <span className="font-editorial italic tracking-[-0.02em] text-[#E29D52]">
              Handover
            </span>
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative mt-14">
          <div className="absolute top-0 bottom-0 left-6 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            style={{ scaleY: prefersReduced ? 1 : lineScaleY }}
            className="absolute top-0 bottom-0 left-6 w-[2px] origin-top bg-gradient-to-b from-[#E29D52] via-[#C87A32] to-[#FAF7F2] will-change-transform md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-6">
            {PROCESS_STEPS.map((item, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <motion.div
                  key={item.step}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={prefersReduced ? { duration: 0.2 } : SPRING_REPOSITION}
                  className={`relative flex items-center gap-6 ${
                    isRight ? 'md:flex-row-reverse' : 'md:flex-row'
                  }`}
                >
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E29D52] bg-[#14100D] font-mono text-xs font-bold text-[#E29D52] md:absolute md:left-1/2 md:-translate-x-1/2">
                    {item.step}
                  </div>

                  <div
                    className={`flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#14100D] px-5 py-4 md:w-[calc(50%-3rem)] ${
                      isRight ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <h3 className="font-display text-base font-bold tracking-tight text-[#FAF7F2]">
                      {item.title}
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-[#E29D52]">{item.duration}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
