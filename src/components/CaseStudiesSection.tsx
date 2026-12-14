import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { ScrollHorizontalTrack } from './ScrollHorizontalTrack';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onSelectCaseStudy,
}) => {
  return (
    <ScrollHorizontalTrack
      id="case-studies"
      eyebrow="VERIFIED CASE STUDIES"
      title="Outcome-first growth stories"
      subtitle="Scroll down to swipe right-to-left — click any card for Semrush metrics & Google SERP proof."
      itemCount={CASE_STUDIES.length}
    >
      {CASE_STUDIES.map((study, index) => (
        <article
          key={study.id}
          onClick={() => onSelectCaseStudy(study)}
          className="group flex w-[calc(100vw-2.5rem)] max-w-[330px] shrink-0 cursor-pointer flex-col justify-between rounded-3xl border border-black/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl sm:w-[420px] sm:max-w-none dark:border-white/10 dark:bg-[#11141B]"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg bg-[#F9F8F6] px-2.5 py-1 text-[11px] font-semibold text-[#111113] dark:bg-[#090B0F] dark:text-zinc-200">
                {study.industry}
              </span>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {study.period}
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-black/8 bg-[#F9F8F6] p-4 dark:border-white/10 dark:bg-[#090B0F]">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-bold text-zinc-400">
                  0{index + 1}
                </span>
                <span className="font-mono text-xl font-bold tracking-tight text-[#2563EB] dark:text-blue-400">
                  {study.heroMetric}
                </span>
              </div>
              <div className="mt-0.5 text-right text-[11px] text-zinc-500 dark:text-zinc-400">
                {study.heroMetricLabel}
              </div>
              <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#111113] dark:text-white">
                {study.company}: {study.headline}
              </h3>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-300">
              {study.shortSummary}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {study.keyResults.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-black/8 bg-[#F9F8F6] px-2.5 py-2 dark:border-white/10 dark:bg-[#090B0F]"
                >
                  <div className="font-mono text-sm font-bold text-[#111113] dark:text-white">
                    {kpi.value}
                  </div>
                  <div className="text-[11px] leading-tight text-zinc-500 dark:text-zinc-400">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-black/8 pt-3 dark:border-white/10">
            <div>
              {study.proofs.length > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  {study.proofs.length} Verified Proof
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] transition-transform group-hover:translate-x-0.5 dark:text-blue-400">
              Read Case
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </article>
      ))}
    </ScrollHorizontalTrack>
  );
};
