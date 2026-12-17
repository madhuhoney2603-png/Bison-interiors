import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
  animate,
} from 'framer-motion';
import { MoveHorizontal, Compass } from 'lucide-react';
import { BlueprintMeasurements } from './VisualEffects';
import { BEFORE_AFTER_PRIMARY, BLUEPRINT_TRANSFORMATIONS } from '../data/bisonData';
import {
  SPRING_REPOSITION,
  SPRING_FLICK,
  PRESS_TAP,
  rubberBand,
  triggerTactilePulse,
} from '../utils/springs';

const cadStroke = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
};

function CadWireframeOverlay({ variant }) {
  const prefersReduced = useReducedMotion();
  return (
    <div className="bg-blueprint-grid relative h-full w-full overflow-hidden p-6">
      <div className="flex items-center justify-between border-b border-[#C87A32]/30 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E29D52]">
        <span>CAD // {variant === 0 ? 'A-104' : 'B-208'}</span>
        <span>1:25 MM</span>
      </div>

      <motion.svg
        viewBox="0 0 600 380"
        className="mt-3 h-[82%] w-full stroke-[#E29D52]/80"
        fill="none"
        strokeWidth="1.4"
        initial={prefersReduced ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
      >
        {variant === 0 ? (
          <>
            <motion.rect variants={cadStroke} x="60" y="35" width="480" height="295" stroke="#FAF7F2" strokeWidth="2" />
            <motion.line variants={cadStroke} x1="156" y1="35" x2="156" y2="330" />
            <motion.line variants={cadStroke} x1="252" y1="35" x2="252" y2="330" />
            <motion.line variants={cadStroke} x1="348" y1="35" x2="348" y2="330" />
            <motion.line variants={cadStroke} x1="444" y1="35" x2="444" y2="330" />
            <line x1="60" y1="245" x2="540" y2="245" strokeDasharray="6 4" />
            {[170, 182, 194, 206, 218, 230, 242, 362, 374, 386, 398, 410, 422, 434].map((x) => (
              <motion.line variants={cadStroke} key={x} x1={x} y1="35" x2={x} y2="330" stroke="#C87A32" strokeOpacity="0.45" />
            ))}
            <text x="255" y="366" fill="#E29D52" fontSize="11" fontFamily="monospace" stroke="none">
              3200 MM SPAN
            </text>
          </>
        ) : (
          <>
            <motion.rect variants={cadStroke} x="45" y="30" width="510" height="285" stroke="#FAF7F2" strokeWidth="2" />
            <motion.rect variants={cadStroke} x="65" y="45" width="110" height="250" stroke="#C87A32" />
            <motion.rect variants={cadStroke} x="185" y="45" width="110" height="250" stroke="#C87A32" />
            <motion.rect variants={cadStroke} x="305" y="45" width="110" height="250" stroke="#C87A32" />
            <motion.rect variants={cadStroke} x="425" y="45" width="110" height="250" stroke="#C87A32" />
            <motion.rect variants={cadStroke}
              x="195"
              y="195"
              width="210"
              height="115"
              fill="#0B0907"
              fillOpacity="0.7"
              stroke="#FAF7F2"
              strokeWidth="2"
            />
            <text x="220" y="355" fill="#E29D52" fontSize="11" fontFamily="monospace" stroke="none">
              4100 × 3400 MM
            </text>
          </>
        )}
      </motion.svg>
    </div>
  );
}

function GpuSplitLayer({ percentMV, children }) {
  const outerX = useTransform(percentMV, (p) => `${Math.max(0, Math.min(100, p)) - 100}%`);
  const innerX = useTransform(percentMV, (p) => `${100 - Math.max(0, Math.min(100, p))}%`);

  return (
    <motion.div style={{ x: outerX }} className="absolute inset-0 overflow-hidden will-change-transform">
      <motion.div style={{ x: innerX }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </motion.div>
  );
}

function BlueprintRevealCard({ item, index }) {
  const prefersReduced = useReducedMotion();
  const frameRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, committed: false, lastX: 0, lastT: 0, velPct: 0 });
  const percentMV = useMotionValue(56);
  const dividerLeft = useTransform(percentMV, (p) => `${Math.max(2, Math.min(98, p))}%`);

  const onPointerDown = (e) => {
    if (!frameRef.current) return;
    frameRef.current.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      committed: false,
      lastX: e.clientX,
      lastT: performance.now(),
      velPct: 0,
    };
  };

  const onPointerMove = (e) => {
    const st = dragRef.current;
    if (!st.active || !frameRef.current) return;
    if (!st.committed && Math.abs(e.clientX - st.startX) < 10) return;
    if (!st.committed) {
      st.committed = true;
      triggerTactilePulse(5);
    }

    const rect = frameRef.current.getBoundingClientRect();
    const rawPct = ((e.clientX - rect.left) / rect.width) * 100;
    const bounded =
      rawPct < 0
        ? rubberBand(rawPct, 12)
        : rawPct > 100
        ? 100 + rubberBand(rawPct - 100, 12)
        : rawPct;

    const now = performance.now();
    const dt = Math.max(1, now - st.lastT);
    st.velPct = (((e.clientX - st.lastX) / rect.width) * 100 / dt) * 1000;
    st.lastX = e.clientX;
    st.lastT = now;
    percentMV.set(bounded);
  };

  const onPointerUp = (e) => {
    const st = dragRef.current;
    if (!st.active) return;
    st.active = false;
    try {
      frameRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }

    const rect = frameRef.current?.getBoundingClientRect();
    if (!st.committed && rect) {
      const tapPct = Math.max(6, Math.min(94, ((e.clientX - rect.left) / rect.width) * 100));
      animate(percentMV, tapPct, prefersReduced ? { duration: 0.16 } : SPRING_REPOSITION);
      return;
    }

    const projected = percentMV.get() + st.velPct * 0.08;
    const target = Math.max(5, Math.min(95, projected));
    animate(percentMV, target, {
      ...(prefersReduced ? { duration: 0.15 } : SPRING_FLICK),
      velocity: st.velPct,
    });
  };

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      onViewportEnter={() => {
        if (!prefersReduced) {
          animate(percentMV, 74, { ...SPRING_REPOSITION, delay: 0.12 });
        }
      }}
      transition={prefersReduced ? { duration: 0.2 } : { ...SPRING_REPOSITION, delay: index * 0.08 }}
      className="rounded-3xl border border-white/10 bg-[#14100D]/90 p-3.5 shadow-2xl"
    >
      <div
        ref={frameRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative aspect-[16/10] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl"
      >
        <CadWireframeOverlay variant={index} />
        <GpuSplitLayer percentMV={percentMV}>
          <img src={item.image} alt={item.title} className="h-full w-full object-cover" draggable={false} />
        </GpuSplitLayer>
        <BlueprintMeasurements />

        <motion.div
          style={{ left: dividerLeft }}
          className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-[#E29D52] shadow-[0_0_20px_rgba(226,157,82,0.9)]"
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF7F2] bg-[#C87A32] text-[#0B0907] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </motion.div>
      </div>

      <div className="mt-3 flex items-center justify-between px-1">
        <h3 className="font-display text-base font-bold tracking-tight text-[#FAF7F2]">
          {item.title}
        </h3>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A69D91]">
          <Compass className="h-3.5 w-3.5 text-[#E29D52]" />
          {item.dimensions}
        </span>
      </div>
    </motion.div>
  );
}

export default function BeforeAfterScrollSection() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, committed: false, lastX: 0, lastT: 0, velPct: 0 });
  const [hasAnimatedIn, setHasAnimatedIn] = useState(false);

  const percentMV = useMotionValue(28);
  const dividerLeft = useTransform(percentMV, (p) => `${Math.max(1, Math.min(99, p))}%`);
  const reducedAfterOpacity = useTransform(percentMV, [10, 90], [0.05, 1]);

  const snapToPreset = (targetPct) => {
    triggerTactilePulse(6);
    animate(percentMV, targetPct, prefersReduced ? { duration: 0.18 } : SPRING_REPOSITION);
  };

  const handleStagePointerDown = (e) => {
    if (!stageRef.current) return;
    stageRef.current.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      committed: false,
      lastX: e.clientX,
      lastT: performance.now(),
      velPct: 0,
    };
  };

  const handleStagePointerMove = (e) => {
    const st = dragRef.current;
    if (!st.active || !stageRef.current) return;
    if (!st.committed && Math.abs(e.clientX - st.startX) < 10) return;
    if (!st.committed) {
      st.committed = true;
      triggerTactilePulse(5);
    }

    const rect = stageRef.current.getBoundingClientRect();
    const rawPct = ((e.clientX - rect.left) / rect.width) * 100;
    const clampedWithRubber =
      rawPct < 0
        ? rubberBand(rawPct, 14)
        : rawPct > 100
        ? 100 + rubberBand(rawPct - 100, 14)
        : rawPct;

    const now = performance.now();
    const dt = Math.max(1, now - st.lastT);
    st.velPct = (((e.clientX - st.lastX) / rect.width) * 100 / dt) * 1000;
    st.lastX = e.clientX;
    st.lastT = now;
    percentMV.set(clampedWithRubber);
  };

  const handleStagePointerUp = (e) => {
    const st = dragRef.current;
    if (!st.active) return;
    st.active = false;
    try {
      stageRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }

    const rect = stageRef.current?.getBoundingClientRect();
    if (!st.committed && rect) {
      const tapPct = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100));
      snapToPreset(tapPct);
      return;
    }

    const projected = percentMV.get() + st.velPct * 0.085;
    const target = Math.max(3, Math.min(97, projected));
    animate(percentMV, target, {
      ...(prefersReduced ? { duration: 0.15 } : SPRING_FLICK),
      velocity: st.velPct,
    });
  };

  return (
    <section id="transformations" className="relative bg-[#0B0907] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Minimal Header + Preset Controls */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={prefersReduced ? { duration: 0.2 } : SPRING_REPOSITION}
          className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E29D52]">
              Before &amp; After
            </span>
            <h2 className="type-display-lg mt-2 font-display text-3xl font-extrabold text-[#FAF7F2] sm:text-5xl">
              Concrete to{' '}
              <span className="font-editorial italic tracking-[-0.02em] text-[#E29D52]">
                Craft.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'Before', pct: 8 },
              { label: '50 / 50', pct: 50 },
              { label: 'After', pct: 95 },
            ].map((preset) => (
              <motion.button
                key={preset.label}
                type="button"
                whileTap={PRESS_TAP}
                onClick={() => snapToPreset(preset.pct)}
                className="rounded-full border border-white/15 bg-[#16110D] px-4 py-1.5 text-xs font-semibold text-[#E5DFD5] transition-colors hover:border-[#E29D52]"
              >
                {preset.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Clean 1:1 Interactive Before / After Frame (animates smoothly once on enter, no scroll lock) */}
        <motion.div
          ref={stageRef}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          onViewportEnter={() => {
            if (!hasAnimatedIn && !prefersReduced) {
              setHasAnimatedIn(true);
              animate(percentMV, 62, { ...SPRING_REPOSITION, delay: 0.15 });
            }
          }}
          transition={prefersReduced ? { duration: 0.2 } : SPRING_REPOSITION}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          className="relative mt-8 aspect-[16/9] max-h-[72vh] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-3xl border border-[#C87A32]/30 bg-[#14100D] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        >
          <img
            src={BEFORE_AFTER_PRIMARY.beforeImage}
            alt="Before Renovation"
            className="h-full w-full object-cover"
            draggable={false}
          />

          {prefersReduced ? (
            <motion.div
              style={{ opacity: reducedAfterOpacity }}
              className="pointer-events-none absolute inset-0"
            >
              <img
                src={BEFORE_AFTER_PRIMARY.afterImage}
                alt="After Bison Carpentry"
                className="h-full w-full object-cover"
                draggable={false}
              />
            </motion.div>
          ) : (
            <GpuSplitLayer percentMV={percentMV}>
              <img
                src={BEFORE_AFTER_PRIMARY.afterImage}
                alt="After Bison Carpentry"
                className="h-full w-full object-cover"
                draggable={false}
              />
            </GpuSplitLayer>
          )}

          <div className="pointer-events-none absolute top-4 left-4 z-20 theme-photo rounded-full bg-[#0B0907]/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E29D52]">
            After
          </div>
          <div className="pointer-events-none absolute top-4 right-4 z-20 theme-photo rounded-full bg-[#0B0907]/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#CFC6BA]">
            Before
          </div>

          {!prefersReduced && (
            <motion.div
              style={{ left: dividerLeft }}
              className="pointer-events-none absolute inset-y-0 z-30 w-[2px] -translate-x-1/2 bg-[#E29D52] shadow-[0_0_24px_rgba(226,157,82,0.95)] will-change-transform"
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF7F2] bg-[#C87A32] text-[#0B0907] shadow-[0_0_28px_rgba(200,122,50,0.75)]">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Secondary CAD -> Reality Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {BLUEPRINT_TRANSFORMATIONS.map((item, idx) => (
            <BlueprintRevealCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
