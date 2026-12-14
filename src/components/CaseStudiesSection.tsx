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
      eyebrow="PORTFOLIO SHOWCASE"
      title="Let's Have a Look at My Portfolio"
      subtitle="Scroll down to swipe right-to-left — click any card for Semrush metrics & SERP proof."
      itemCount={CASE_STUDIES.length}
    >
      {CASE_STUDIES.map((study, index) => (
        <article
          key={study.id}
          onClick={() => onSelectCaseStudy(study)}
          className="group flex w-[305px] shrink-0 cursor-pointer flex-col justify-between rounded-[28px] border border-black/10 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#FB4D1E]/50 hover:shadow-xl sm:w-[420px] dark:border-white/12 dark:bg-[#1E1E1E]"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#F2F2F2] px-3 py-1 text-[11px] font-semibold text-[#1F1F1F] dark:bg-[#2D2D2D] dark:text-white">
                {study.industry}
              </span>
              <span className="font-mono text-[11px] text-[#666666] dark:text-zinc-400">
                {study.period}
              </span>
            </div>

            <div className="mt-4 rounded-2xl bg-[#F2F2F2] p-3.5 dark:bg-[#2D2D2D]">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#666666] dark:text-zinc-400">
                  0{index + 1}
                </span>
                <span className="font-mono text-xl font-extrabold tracking-tight text-[#FB4D1E]">
                  {study.heroMetric}
                </span>
              </div>
              <div className="mt-0.5 text-right text-[11px] text-[#666666] dark:text-zinc-400">
                {study.heroMetricLabel}
              </div>
              <h3 className="mt-1.5 text-base font-bold leading-snug text-[#1F1F1F] dark:text-white">
                {study.company}: {study.headline}
              </h3>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#555555] sm:text-sm dark:text-zinc-300">
              {study.shortSummary}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {study.keyResults.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl bg-[#F2F2F2]/80 px-2.5 py-2 dark:bg-[#2A2A2A]"
                >
                  <div className="font-mono text-sm font-bold text-[#1F1F1F] dark:text-white">
                    {kpi.value}
                  </div>
                  <div className="text-[11px] leading-tight text-[#666666] dark:text-zinc-400">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3 dark:border-white/10">
            <div>
              {study.proofs.length > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE8E0] px-2.5 py-1 text-[11px] font-semibold text-[#FB4D1E] dark:bg-[#FB4D1E]/20">
                  <CheckCircle2 className="h-3 w-3" />
                  {study.proofs.length} Verified Proof
                </span>
              )}
            </div>

            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FB4D1E] text-white transition-transform group-hover:scale-110">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </article>
      ))}
    </ScrollHorizontalTrack>
  );
};
