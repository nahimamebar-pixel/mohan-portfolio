import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';

interface FrentoBrowserExamplesProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export const FrentoBrowserExamples: React.FC<FrentoBrowserExamplesProps> = ({
  onSelectCaseStudy,
}) => {
  const sriggle = CASE_STUDIES[0];
  const rasayanam = CASE_STUDIES[1];

  return (
    <section id="examples" className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
      <div className="space-y-10">
        {/* Browser Mockup 1: Dark Mode (Sriggle B2B SaaS) */}
        <div className="overflow-hidden rounded-[24px] border border-black/12 bg-[#0f0f0f] text-white frento-shadow dark:border-white/15">
          {/* macOS Safari Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1a1a1a] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="text-xs font-medium text-[#999999]">Dark Mode · B2B SaaS</span>
            </div>

            <div className="hidden rounded-full bg-black/50 px-4 py-1 font-mono text-[11px] text-[#999999] sm:block">
              sriggle.com · SEO &amp; GEO
            </div>

            <button
              type="button"
              onClick={() => onSelectCaseStudy(sriggle)}
              className="inline-flex items-center gap-1 rounded-full bg-[#0077e6] px-3.5 py-1 text-xs font-medium text-white transition-transform hover:scale-105"
            >
              Live Case
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 bg-black p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="font-mono text-xs text-[#40a3ff]">SRIGGLE · JAN 2026 – PRESENT</span>
                <h3 className="mt-2 text-3xl font-normal tracking-[-0.03em]">
                  #1 Google &amp; AI Overviews
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#999999]">
                  {sriggle.shortSummary}
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {sriggle.keyResults.map((k) => (
                  <div key={k.label} className="rounded-xl border border-white/10 bg-[#141414] p-3">
                    <div className="font-mono text-base font-bold text-white">{k.value}</div>
                    <div className="text-[11px] text-[#8c8c8c]">{k.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-7">
              <img
                src="/media/02-sriggle/Google rankings (proof)/destination management software - rank-1 + AI Overview.webp"
                alt="Sriggle #1 Ranking"
                className="aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover"
              />
              <img
                src="/media/02-sriggle/Google rankings (proof)/tour operator software - rank-2.webp"
                alt="Sriggle #2 Ranking"
                className="aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Browser Mockup 2: Light Mode (Rasayanam D2C) */}
        <div className="overflow-hidden rounded-[24px] border border-black/12 bg-white text-[#1a1a1a] frento-shadow dark:border-white/15">
          <div className="flex items-center justify-between border-b border-black/10 bg-[#f5f5f5] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="text-xs font-medium text-[#666666]">Light Mode · D2C Wellness</span>
            </div>

            <div className="hidden rounded-full bg-white px-4 py-1 font-mono text-[11px] text-[#666666] sm:block">
              rasayanam.in · 7x Organic Growth
            </div>

            <button
              type="button"
              onClick={() => onSelectCaseStudy(rasayanam)}
              className="inline-flex items-center gap-1 rounded-full bg-[#0077e6] px-3.5 py-1 text-xs font-medium text-white transition-transform hover:scale-105"
            >
              Live Case
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 bg-white p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="font-mono text-xs text-[#0077e6]">RASAYANAM · 2022 – 2024</span>
                <h3 className="mt-2 text-3xl font-normal tracking-[-0.03em] text-black">
                  7x Traffic &amp; 12K Community
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#666666]">
                  {rasayanam.shortSummary}
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {rasayanam.keyResults.map((k) => (
                  <div key={k.label} className="rounded-xl border border-black/10 bg-[#f5f5f5] p-3">
                    <div className="font-mono text-base font-bold text-black">{k.value}</div>
                    <div className="text-[11px] text-[#666666]">{k.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-7">
              <img
                src="/media/03-rasayanam/SEO results (proof)/Semrush - organic traffic before vs after.webp"
                alt="Rasayanam 7x Organic Traffic"
                className="aspect-[4/3] w-full rounded-2xl border border-black/10 object-cover"
              />
              <img
                src="/media/03-rasayanam/SEO results (proof)/Semrush - ranking keywords before vs after.webp"
                alt="Rasayanam 2x Keywords"
                className="aspect-[4/3] w-full rounded-2xl border border-black/10 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
