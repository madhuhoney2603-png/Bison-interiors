import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageSquare } from 'lucide-react';
import { BRAND } from '../data/bisonData';
import { PRESS_TAP, triggerTactilePulse } from '../utils/springs';

export default function Footer() {
  return (
    <>
      <footer className="border-t border-[#C87A32]/20 bg-[#080605] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 overflow-hidden rounded-xl border border-[#C87A32]/40 bg-white p-1">
              <img
                src={BRAND.logos.mark}
                alt="Bison Interiors"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="font-display text-lg font-extrabold tracking-tight text-[#FAF7F2]">
                {BRAND.fullTitle}
              </div>
              <div className="text-xs tracking-[0.2em] text-[#A69D91]">{BRAND.tagline}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[#CFC6BA]">
            <motion.a
              href={`tel:${BRAND.phoneRaw}`}
              whileTap={PRESS_TAP}
              className="inline-flex items-center gap-2 hover:text-[#E29D52]"
            >
              <Phone className="h-4 w-4 text-[#E29D52]" />
              <span>{BRAND.phoneDisplay}</span>
            </motion.a>
            <motion.a
              href={`mailto:${BRAND.email}`}
              whileTap={PRESS_TAP}
              className="inline-flex items-center gap-2 hover:text-[#E29D52]"
            >
              <Mail className="h-4 w-4 text-[#E29D52]" />
              <span>{BRAND.email}</span>
            </motion.a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/5 px-4 pt-6 text-center text-xs text-[#7C746A] sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Bison Interiors — Wood &amp; Aluminium Works. Crafted for
          enduring homes.
        </div>
      </footer>

      {/* Floating Quick-Contact Dock */}
      <div className="fixed right-5 bottom-5 z-40 flex flex-col gap-2.5">
        <motion.a
          href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
            'Hi Bison Interiors, I would like a quote for carpentry & interior work.'
          )}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          whileTap={PRESS_TAP}
          onPointerDown={() => triggerTactilePulse(6)}
          className="glass-obsidian flex h-12 w-12 items-center justify-center rounded-full border border-[#E29D52]/50 text-[#E29D52] shadow-[0_8px_25px_rgba(0,0,0,0.6)] transition-transform hover:scale-105"
        >
          <MessageSquare className="h-5 w-5" />
        </motion.a>
        <motion.a
          href={`tel:${BRAND.phoneRaw}`}
          aria-label="Call Bison Interiors"
          whileTap={PRESS_TAP}
          onPointerDown={() => triggerTactilePulse(8)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#E29D52] to-[#B86B26] text-[#0B0907] shadow-[0_8px_25px_rgba(200,122,50,0.45)] transition-transform hover:scale-105"
        >
          <Phone className="h-5 w-5" />
        </motion.a>
      </div>
    </>
  );
}
