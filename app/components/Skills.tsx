'use client';

import { stackProduction, stackWorking } from '@/app/data/portfolio';
import { motion, useReducedMotion } from 'motion/react';
import type { Variants } from 'motion/react';
import { EASE_OUT, fadeUpChild, fadeUpStaggerParent, VIEWPORT_ONCE } from '@/lib/motion';

// Gaya animasi khas section ini: bukti kerja masuk baris demi baris seperti
// ledger yang sedang diarsir, bukan fade-up grid standar.
const rowVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: EASE_OUT },
  },
};

const rowRuleVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.5, ease: EASE_OUT, delay: 0.12 },
  },
};

const headRuleVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export default function Skills() {
  const reduceMotion = useReducedMotion();
  // Saat pengguna meminta gerakan minimum, tampilkan langsung tanpa reveal.
  const revealProps = reduceMotion
    ? { initial: false as const, whileInView: undefined }
    : { initial: 'hidden' as const, whileInView: 'visible' as const };
  const noVariants = reduceMotion ? undefined : true;

  return (
    <section id="skills" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <motion.div
          {...(reduceMotion
            ? { initial: false as const, whileInView: undefined }
            : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 } })}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <p className="font-ledger text-[11px] uppercase tracking-[0.3em] text-[var(--emerald)]">02 · Stack, proven in production</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display max-w-xl text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
              Tools I trust with real money and real ops.
            </h2>
            <p className="font-ledger max-w-xs text-[11px] leading-relaxed text-[var(--muted-ink)]">
              The ledger lists only tools with shipped work behind them. The right rail is working knowledge.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
          {/* Production ledger: tiap baris membawa bukti kerja, bukan centang kosong */}
          <motion.div {...revealProps} variants={fadeUpStaggerParent} viewport={VIEWPORT_ONCE}>
            <motion.div variants={noVariants && fadeUpChild} className="relative pb-3">
              <div className="hidden gap-6 sm:grid sm:grid-cols-[10.5rem_minmax(0,1fr)]">
                <span className="font-ledger text-[10px] uppercase tracking-[0.2em] text-[var(--muted-ink)]">Tool</span>
                <span className="font-ledger text-[10px] uppercase tracking-[0.2em] text-[var(--muted-ink)]">Proof of work</span>
              </div>
              <motion.span
                aria-hidden
                variants={noVariants && headRuleVariants}
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[var(--ink)]"
              />
            </motion.div>
            <motion.dl className="mt-1">
              {stackProduction.map((entry) => (
                <motion.div
                  key={entry.name}
                  variants={noVariants && rowVariants}
                  className="relative grid gap-1 py-3.5 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
                >
                  <dt className="font-display text-lg font-semibold leading-snug text-[var(--ink)]">
                    {entry.name}
                  </dt>
                  <dd className="font-ledger text-xs leading-relaxed text-[var(--muted-ink)]">
                    {entry.note}
                  </dd>
                  <motion.span
                    aria-hidden
                    variants={noVariants && rowRuleVariants}
                    className="absolute inset-x-0 bottom-0 h-px origin-left bg-[var(--line)]"
                  />
                </motion.div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Working knowledge: daftar polos tanpa pil atau kotak, sesuai klaim */}
          <motion.aside {...revealProps} variants={fadeUpStaggerParent} viewport={VIEWPORT_ONCE} className="space-y-6">
            <motion.div variants={noVariants && fadeUpChild} className="relative pb-3">
              <span className="font-ledger text-[10px] uppercase tracking-[0.2em] text-[var(--muted-ink)]">Working knowledge</span>
              <motion.span
                aria-hidden
                variants={noVariants && headRuleVariants}
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[var(--ink)]"
              />
            </motion.div>
            {stackWorking.map((group) => (
              <motion.div key={group.category} variants={noVariants && fadeUpChild}>
                <h3 className="font-ledger text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--ink)]">
                  {group.category}
                </h3>
                <p className="font-ledger mt-2 text-xs leading-relaxed text-[var(--muted-ink)]">
                  {group.items.join(' · ')}
                </p>
              </motion.div>
            ))}
          </motion.aside>
        </div>

        <motion.div
          {...(reduceMotion
            ? { initial: false as const, whileInView: undefined }
            : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 } })}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center pt-2"
        >
          <div className="font-ledger inline-flex items-center gap-2 rounded-full border border-[var(--emerald)]/40 bg-[var(--emerald)]/10 px-4 py-2 text-xs text-[var(--ink)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--emerald)] opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald)]" />
            </span>
            Open to full-time & freelance ledger work
          </div>
        </motion.div>
      </div>
    </section>
  );
}
