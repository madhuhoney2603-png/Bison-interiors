import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import './VisualEffects.css';

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 1.05, ease: 'easeOut' } },
};

// The existing CAD drawings are still visible and interactive; these edge guides
// trace the same frame like a designer laying out a technical drawing.
export function BlueprintMeasurements() {
  const reduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 600 380"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="bison-measurements"
      initial={reduced ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.18 } } }}
    >
      <motion.path variants={draw} d="M30 52V30H104 M496 30H570V52 M30 328V350H104 M496 350H570V328" />
      <motion.path variants={draw} d="M112 21H488 M112 12V30 M488 12V30 M112 21l9 -5 M112 21l9 5 M488 21l-9 -5 M488 21l-9 5" />
      <motion.path variants={draw} d="M579 68V312 M570 68H588 M570 312H588 M579 68l-5 9 M579 68l5 9 M579 312l-5 -9 M579 312l5 -9" />
      <motion.path variants={draw} d="M84 350H516 M84 342V358 M516 342V358" />
      <motion.path variants={draw} className="bison-measure-dash" d="M30 190H44 M556 190H570 M300 30V42 M300 338V350" />
    </motion.svg>
  );
}

export function WoodPanelReveal() {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.18 });
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div ref={ref} className="bison-wood-reveal" aria-hidden="true">
      <motion.div
        className="bison-wood-panel bison-wood-left"
        initial={{ x: '0%' }}
        animate={visible ? { x: '-103%' } : { x: '0%' }}
        transition={{ delay: 0.12, duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="bison-wood-panel bison-wood-right"
        initial={{ x: '0%' }}
        animate={visible ? { x: '103%' } : { x: '0%' }}
        transition={{ delay: 0.12, duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
      />
    </div>
  );
}

export function tiltPortfolioCard(event) {
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
  card.style.setProperty('--tilt-x', (0.5 - y) * 9 + 'deg');
  card.style.setProperty('--tilt-y', (x - 0.5) * 9 + 'deg');
  card.style.setProperty('--glare-x', x * 100 + '%');
  card.style.setProperty('--glare-y', y * 100 + '%');
  card.style.setProperty('--glare-opacity', '1');
  card.style.setProperty('--lift', '-4px');
}

export function resetPortfolioCard(event) {
  const card = event.currentTarget;
  card.style.setProperty('--tilt-x', '0deg');
  card.style.setProperty('--tilt-y', '0deg');
  card.style.setProperty('--glare-opacity', '0');
  card.style.setProperty('--lift', '0px');
}
