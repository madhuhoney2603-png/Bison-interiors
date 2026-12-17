import React, { useEffect, useRef } from 'react';
import './OpeningAnimation.css';

const sparks = Array.from({ length: 48 }, (_, i) => {
  const angle = i * 137.508 * Math.PI / 180;
  const distance = 125 + (i % 13) * 22;
  return {
    '--x': Math.cos(angle) * distance + 'px',
    '--y': Math.sin(angle) * distance * 0.72 + 'px',
    '--delay': (i % 7) * 34 + 'ms',
    '--size': (i % 3 + 1) + 'px',
  };
});

export default function OpeningAnimation({ onFinish }) {
  const skipButton = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(onFinish, 4300);
    const onKey = (event) => {
      if (event.key === 'Escape') onFinish();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onFinish]);

  const logo = import.meta.env.BASE_URL + 'favicon.png';

  return (
    <div className="bison-intro" role="dialog" aria-modal="true" aria-label="Bison Interiors opening animation">
      <div className="intro-grid" aria-hidden="true" />
      <div className="intro-horizon" aria-hidden="true" />
      <div className="intro-spotlight" aria-hidden="true" />
      <div className="intro-streak intro-streak-one" aria-hidden="true" />
      <div className="intro-streak intro-streak-two" aria-hidden="true" />
      <div className="intro-speedlines" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => <i key={i} style={{ '--line': i }} />)}
      </div>
      <div className="intro-scene" aria-hidden="true">
        <div className="intro-drafting">
          <svg viewBox="0 0 500 500" fill="none">
            <defs>
              <filter id="bison-knockout-white" colorInterpolationFilters="sRGB">
                <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.3333 -0.3333 -0.3334 0 1" />
                <feComponentTransfer result="inkMask">
                  <feFuncA type="linear" slope="10" intercept="-0.28" />
                </feComponentTransfer>
                <feComposite in="SourceGraphic" in2="inkMask" operator="in" />
              </filter>
            </defs>
            <path className="intro-draft-path" pathLength="1" d="M35 250H465 M250 35V465 M70 70H430V430H70Z M70 70L430 430 M430 70L70 430" />
            <path className="intro-roof-path" pathLength="1" d="M210 279L335 164L462 279 M241 250V354H438V251 M328 257H373V302H328Z M350 257V302 M328 279H373" />
            <path className="intro-tick-path" pathLength="1" d="M18 35H66M35 18V66M434 35H482M465 18V66M18 465H66M35 434V482M434 465H482M465 434V482" />
          </svg>
        </div>
        <div className="intro-orbit intro-orbit-a" />
        <div className="intro-orbit intro-orbit-b" />
        <div className="intro-orbit intro-orbit-c" />
        <div className="intro-shockwave" />
        <div className="intro-embers">
          {sparks.map((style, i) => <i key={i} style={style} />)}
        </div>
        <div className="intro-mark">
          <div className="intro-piece intro-bison">
            <img src={logo} alt="" fetchPriority="high" decoding="async" />
          </div>
          <div className="intro-piece intro-house">
            <img src={logo} alt="" fetchPriority="high" decoding="async" />
          </div>
          <div className="intro-piece intro-complete">
            <img src={logo} alt="" fetchPriority="high" decoding="async" />
          </div>
        </div>
        <div className="intro-glint" />
      </div>
      <div className="intro-title">
        <span className="intro-eyebrow">Crafted with precision</span>
        <div className="intro-wordmark">BISON <span>INTERIORS</span></div>
        <div className="intro-rule" />
        <span className="intro-subtitle">WOOD &amp; ALUMINIUM WORKS</span>
      </div>
      <div className="intro-progress" aria-hidden="true"><span /></div>
      <button ref={skipButton} type="button" autoFocus className="intro-skip" onClick={onFinish}>Skip intro <span aria-hidden="true">↗</span></button>
    </div>
  );
}
