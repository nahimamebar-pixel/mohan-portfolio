import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

const COMPARISONS = [
  {
    id: 'rasayanam',
    label: 'Rasayanam · 7x Organic Traffic',
    beforeTitle: 'July 2023 Baseline',
    beforeStat: '2,436 visits/mo · 4,032 keywords',
    afterTitle: 'July 2024 Outcome',
    afterStat: '17,093 visits/mo (7x) · 8,137 keywords (2x)',
    image:
      '/media/03-rasayanam/SEO results (proof)/Semrush - organic traffic before vs after.webp',
  },
  {
    id: 'sriggle',
    label: 'Sriggle · #1 + Google AI Overview',
    beforeTitle: 'Before (Jan 2026)',
    beforeStat: 'Unranked · Disconnected service pages',
    afterTitle: 'After (4 Months)',
    afterStat: '#1 DMC Software + Cited in AI Overview',
    image:
      '/media/02-sriggle/Google rankings (proof)/destination management software - rank-1-ai-overview.webp',
  },
];

export const GrowthDiffSlider: React.FC = () => {
  const [selectedId, setSelectedId] = useState('rasayanam');
  const [sliderPos, setSliderPos] = useState(52);

  const active = COMPARISONS.find((c) => c.id === selectedId) ?? COMPARISONS[0];

  return (
    <section id="growth-diff" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-blue-400">
            INTERACTIVE BEFORE / AFTER PROOF
          </span>
          <h2 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-[#111113] sm:text-4xl dark:text-white">
            Drag to inspect the{' '}
            <span className="font-serif-editorial font-normal italic text-emerald-600 dark:text-emerald-400">
              organic lift.
            </span>
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-black/10 bg-white p-1 dark:border-white/15 dark:bg-[#11141B]">
          {COMPARISONS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                selectedId === c.id
                  ? 'bg-[#111113] text-white dark:bg-white dark:text-[#090B0F]'
                  : 'text-zinc-600 hover:text-[#111113] dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45 }}
        className="mt-6 overflow-hidden rounded-3xl border border-black/10 bg-[#0D0F14] p-4 text-white shadow-xl sm:p-6 dark:border-white/15"
      >
        <div className="relative mx-auto aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-2xl bg-white select-none">
          <img
            src={active.image}
            alt={active.afterTitle}
            className="h-full w-full object-cover object-center"
          />

          {/* BEFORE Layer clipped via clipPath so image never squishes or misaligns at corners */}
          <div
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            className="pointer-events-none absolute inset-0 bg-[#0D0F14]/80"
          >
            <img
              src={active.image}
              alt={active.beforeTitle}
              className="h-full w-full object-cover object-center opacity-25 grayscale"
            />
          </div>

          {/* Vertical Divider Line */}
          <div
            style={{ left: `${sliderPos}%` }}
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_10px_rgba(0,0,0,0.4)]"
          />

          <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-xl border border-white/20 bg-black/80 px-2.5 py-1.5 backdrop-blur-md sm:top-4 sm:left-4 sm:px-3 sm:py-2">
            <div className="whitespace-nowrap font-mono text-[10px] font-semibold text-zinc-200 uppercase">
              {active.beforeTitle}
            </div>
            <div className="hidden text-xs font-semibold text-zinc-300 sm:block">
              {active.beforeStat}
            </div>
          </div>

          <div className="pointer-events-none absolute top-3 right-3 z-10 rounded-xl border border-emerald-400/30 bg-black/80 px-2.5 py-1.5 text-right backdrop-blur-md sm:top-4 sm:right-4 sm:px-3 sm:py-2">
            <div className="whitespace-nowrap font-mono text-[10px] font-semibold text-emerald-400 uppercase">
              {active.afterTitle}
            </div>
            <div className="hidden text-xs font-semibold text-white sm:block">{active.afterStat}</div>
          </div>

          <input
            type="range"
            min={10}
            max={90}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="Drag before and after growth comparison slider"
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />

          <div
            style={{ left: `${sliderPos}%` }}
            className="pointer-events-none absolute top-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#2563EB] text-white shadow-xl"
          >
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-1.5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-zinc-300 sm:hidden">
            {active.beforeStat} → <strong className="text-emerald-400">{active.afterStat}</strong>
          </span>
          <span className="hidden sm:inline">Drag the blue handle left or right to compare Before vs. After</span>
          <span className="font-mono text-emerald-400">100% Real Semrush &amp; Google Proof</span>
        </div>
      </motion.div>
    </section>
  );
};
