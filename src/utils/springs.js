// Apple WWDC Design Principles — Spring & Physics Tokens
// Damping 1.0, Response 0.3–0.4s (bounce: 0) for standard UI;
// Damping ~0.8 (bounce: 0.2) reserved for flick/sheet momentum.

export const SPRING_UI = {
  type: 'spring',
  bounce: 0,
  visualDuration: 0.34,
};

export const SPRING_REPOSITION = {
  type: 'spring',
  bounce: 0,
  visualDuration: 0.4,
};

export const SPRING_SHEET = {
  type: 'spring',
  bounce: 0.16,
  visualDuration: 0.32,
};

export const SPRING_FLICK = {
  type: 'spring',
  bounce: 0.2,
  visualDuration: 0.42,
};

// Respond on press immediately: scale(0.97) in 100ms
export const PRESS_TAP = {
  scale: 0.97,
  transition: { duration: 0.1, ease: [0.2, 0, 0, 1] },
};

// Rubber-band resistance past edges (constant 0.55)
export function rubberBand(overshoot, max = 48) {
  const sign = overshoot < 0 ? -1 : 1;
  const abs = Math.abs(overshoot);
  return sign * ((1 - 1 / ((abs * 0.55) / max + 1)) * max);
}

// Gentle haptic pulse when supported alongside visual press frame
export function triggerTactilePulse(ms = 6) {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(ms);
    } catch {
      // Ignore on unsupported platforms
    }
  }
}
