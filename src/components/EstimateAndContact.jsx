import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Phone, Mail, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { BRAND } from '../data/bisonData';
import {
  SPRING_REPOSITION,
  SPRING_UI,
  PRESS_TAP,
  triggerTactilePulse,
} from '../utils/springs';

const SCOPE_OPTIONS = [
  { id: 'wardrobe', label: 'Sliding Wardrobe', baseRate: 1650 },
  { id: 'kitchen', label: 'Modular Kitchen', baseRate: 2150 },
  { id: 'living', label: 'Wall Panel & Partition', baseRate: 1450 },
  { id: 'turnkey', label: 'Full Home Turnkey', baseRate: 1850 },
];

const FINISH_TIERS = [
  { id: 'laminate', label: 'Matte Laminate', multiplier: 1.0 },
  { id: 'teak', label: 'Burmese Teak', multiplier: 1.32 },
  { id: 'hybrid', label: 'Teak + Aluminium', multiplier: 1.48 },
];

export default function EstimateAndContact() {
  const prefersReduced = useReducedMotion();
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [finish, setFinish] = useState(FINISH_TIERS[2]);
  const [areaSqft, setAreaSqft] = useState(180);

  const [formState, setFormState] = useState({ name: '', phone: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const lowEstimate =
    Math.round((areaSqft * scope.baseRate * finish.multiplier * 0.92) / 1000) * 1000;
  const highEstimate =
    Math.round((areaSqft * scope.baseRate * finish.multiplier * 1.1) / 1000) * 1000;

  const formatINR = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  const whatsappEstimateLink = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    `Hello Bison Interiors!\nScope: ${scope.label}\nFinish: ${finish.label}\nArea: ${areaSqft} sq.ft.\nEstimate: ${formatINR(
      lowEstimate
    )} – ${formatINR(highEstimate)}`
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    triggerTactilePulse(10);
    setSubmitted(true);
  };

  return (
    <section id="estimate" className="relative bg-[#110D0A] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Minimal Estimator */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={prefersReduced ? { duration: 0.2 } : SPRING_REPOSITION}
          className="rounded-3xl border border-white/10 bg-[#16110D] p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E29D52]">
                Estimator
              </span>
              <h2 className="type-display-lg mt-2 font-display text-3xl font-extrabold text-[#FAF7F2] sm:text-4xl">
                Quick Workshop Quote
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SCOPE_OPTIONS.map((opt) => (
                  <motion.button
                    key={opt.id}
                    type="button"
                    whileTap={PRESS_TAP}
                    onPointerDown={() => triggerTactilePulse(5)}
                    onClick={() => setScope(opt)}
                    className={`rounded-xl border px-3 py-3 text-xs font-semibold transition-colors ${
                      scope.id === opt.id
                        ? 'border-[#E29D52] bg-[#251C14] text-[#FAF7F2]'
                        : 'border-white/10 bg-white/[0.02] text-[#A69D91]'
                    }`}
                  >
                    {opt.label}
                  </motion.button>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {FINISH_TIERS.map((tier) => (
                  <motion.button
                    key={tier.id}
                    type="button"
                    whileTap={PRESS_TAP}
                    onPointerDown={() => triggerTactilePulse(5)}
                    onClick={() => setFinish(tier)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                      finish.id === tier.id
                        ? 'border-[#E29D52] bg-[#251C14] text-[#FAF7F2]'
                        : 'border-white/10 bg-white/[0.02] text-[#A69D91]'
                    }`}
                  >
                    {tier.label}
                  </motion.button>
                ))}
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#A69D91]">Area</span>
                  <span className="font-mono font-bold text-[#E29D52]">{areaSqft} sq.ft.</span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={1200}
                  step={10}
                  value={areaSqft}
                  onChange={(e) => setAreaSqft(Number(e.target.value))}
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#2A2018] accent-[#E29D52]"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0907] p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="text-xs font-medium uppercase tracking-widest text-[#A69D91]">
                  Estimated Range
                </span>
                <div className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#FAF7F2] sm:text-4xl">
                  {formatINR(lowEstimate)}
                  <span className="block text-xl font-bold text-[#E29D52]">
                    – {formatINR(highEstimate)}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <motion.a
                  href={whatsappEstimateLink}
                  target="_blank"
                  rel="noreferrer"
                  whileTap={PRESS_TAP}
                  onPointerDown={() => triggerTactilePulse(8)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C87A32] px-6 py-3.5 text-sm font-bold text-[#0B0907] hover:brightness-105"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </motion.a>
                <motion.a
                  href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                    `Bison Quote — ${scope.label}`
                  )}`}
                  whileTap={PRESS_TAP}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-xs font-semibold text-[#FAF7F2] hover:border-[#E29D52]"
                >
                  <Mail className="h-4 w-4 text-[#E29D52]" />
                  <span>{BRAND.email}</span>
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Minimal Contact */}
        <div id="contact" className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#15110E] p-6 sm:p-8 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-[#FAF7F2] p-4">
              <img
                src={BRAND.logos.full}
                alt="Bison Wood & Aluminium Works"
                className="mx-auto max-h-48 w-full object-contain"
              />
            </div>

            <div className="mt-6 space-y-2.5">
              <motion.a
                href={`tel:${BRAND.phoneRaw}`}
                whileTap={PRESS_TAP}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0B0907] px-4 py-3.5 hover:border-[#E29D52]"
              >
                <Phone className="h-4 w-4 text-[#E29D52]" />
                <span className="font-display text-base font-bold text-[#FAF7F2]">
                  {BRAND.phoneDisplay}
                </span>
              </motion.a>
              <motion.a
                href={`mailto:${BRAND.email}`}
                whileTap={PRESS_TAP}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0B0907] px-4 py-3.5 hover:border-[#E29D52]"
              >
                <Mail className="h-4 w-4 text-[#E29D52]" />
                <span className="truncate font-display text-sm font-semibold text-[#FAF7F2]">
                  {BRAND.email}
                </span>
              </motion.a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#15110E] p-6 sm:p-8 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E29D52]">
              Contact
            </span>
            <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#FAF7F2]">
              Book a Site Visit
            </h3>

            <AnimatePresence mode="popLayout">
              {submitted ? (
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={prefersReduced ? { duration: 0.16 } : SPRING_UI}
                  className="mt-6 rounded-2xl border border-[#C87A32]/40 bg-[#1E1712] p-8 text-center"
                >
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#E29D52]" />
                  <h4 className="mt-3 font-display text-xl font-bold text-[#FAF7F2]">
                    Ready to Send
                  </h4>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <motion.a
                      whileTap={PRESS_TAP}
                      href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                        `Hi Bison Interiors! Name: ${formState.name}\nPhone: ${formState.phone}\nScope: ${formState.notes}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-[#C87A32] px-6 py-3 text-xs font-bold text-[#0B0907]"
                    >
                      Open WhatsApp
                    </motion.a>
                    <motion.button
                      type="button"
                      whileTap={PRESS_TAP}
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-[#FAF7F2]"
                    >
                      Edit
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form-fields"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0907] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#6B6359] focus:border-[#E29D52] focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="Phone / WhatsApp"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0907] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#6B6359] focus:border-[#E29D52] focus:outline-none"
                    />
                  </div>

                  <textarea
                    rows={3}
                    required
                    value={formState.notes}
                    onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                    placeholder="Wardrobes, modular kitchen, aluminium partition, locality..."
                    className="w-full rounded-xl border border-white/10 bg-[#0B0907] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#6B6359] focus:border-[#E29D52] focus:outline-none"
                  />

                  <motion.button
                    type="submit"
                    whileTap={PRESS_TAP}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C87A32] px-6 py-3.5 text-sm font-bold text-[#0B0907] hover:brightness-105"
                  >
                    <Send className="h-4 w-4" />
                    <span>Request Free Visit</span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
