import React from 'react';
import { FileDown } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { AppleIcon } from './AppleIcon';

const CORE_PRINCIPLES = [
  {
    num: '01',
    title: 'Search tells me what they want',
    desc: 'Every campaign begins in Search Console, GA4 and Semrush—mapping real commercial buyer questions before writing a single word.',
  },
  {
    num: '02',
    title: 'Social tells me how they hear it',
    desc: 'LinkedIn carousels, short-form reels and newsjacking test positioning in real time, turning dry SaaS or D2C features into shareable stories.',
  },
  {
    num: '03',
    title: 'AI decides who gets quoted',
    desc: 'Structured FAQPage & SoftwareApplication schema plus clean llms.txt architecture ensure brands win citations inside Google AI Overviews.',
  },
  {
    num: '04',
    title: 'Owner-level execution',
    desc: 'Comfortable running channels solo from strategy and creative briefing to technical WordPress fixes and 2-minute executive ROI reports.',
  },
];

export const EditorialSections: React.FC = () => {
  return (
    <>
      {/* (02) Core Principles — Inset Dark Rounded #121210 Block */}
      <section className="px-3 py-8 sm:px-5 lg:px-6">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-[#121210] p-7 text-[#f7f5f0] sm:p-12 dark:border dark:border-white/10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#cfddb8] uppercase">
                (02) CORE PRINCIPLES
              </span>
              <h2 className="mt-2 text-3xl leading-[1.06] font-semibold tracking-[-0.03em] sm:text-5xl">
                Built for{' '}
                <span className="font-serif-editorial font-normal italic text-[#cfddb8]">
                  compounding
                </span>{' '}
                organic growth.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm leading-relaxed text-[#b5b0a6] sm:text-base">
                Four operating principles that took Sriggle to #1, scaled Rasayanam’s organic traffic 7x, and grew Right Advisors’ LinkedIn 25x with zero ad spend.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PRINCIPLES.map((p) => (
              <div
                key={p.num}
                className="flex flex-col justify-between rounded-[24px] border border-white/10 bg-[#1a1a18] p-6 transition-colors hover:border-[#cfddb8]/40"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-serif-editorial text-4xl italic text-[#cfddb8]">
                      {p.num}
                    </span>
                    <div className="h-[1px] flex-1 bg-white/15" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#b5b0a6]">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* (03) About / Strategist Perspective */}
      <section id="about" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Circular Portrait with Frosted Glass Nameplate */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative h-72 w-72 sm:h-80 sm:w-80">
              <div className="h-full w-full overflow-hidden rounded-full border border-[#121210]/15 bg-[#f4f1ea] shadow-xl dark:border-white/15 dark:bg-[#1a1a18]">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-3 left-1/2 w-[90%] -translate-x-1/2 rounded-full border border-white/25 bg-[#121210]/85 px-5 py-2.5 text-center text-[#f7f5f0] shadow-xl backdrop-blur-xl dark:border-white/20 dark:bg-[#1a1a18]/90">
                <div className="text-xs font-semibold">{PROFILE.name}</div>
                <div className="text-[11px] text-[#cfddb8]">
                  Senior SEO, GEO &amp; Social Strategist
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Bio + Pull Quote */}
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#6e6b64] uppercase dark:text-[#8c887e]">
              (03) PERSPECTIVE
            </span>
            <h2 className="mt-2 text-3xl leading-[1.06] font-semibold tracking-[-0.03em] text-[#121210] sm:text-5xl dark:text-[#f7f5f0]">
              Data brain,{' '}
              <span className="font-serif-editorial font-normal italic">
                creator heart.
              </span>
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#3a3934] dark:text-[#c9c5bc]">
              <p>{PROFILE.aboutBody[0]}</p>
              <p>{PROFILE.aboutBody[1]}</p>
            </div>

            <div className="my-6 h-[1px] bg-[#121210]/12 dark:bg-white/12" />

            <blockquote className="font-serif-editorial text-2xl italic leading-snug text-[#121210] sm:text-3xl dark:text-[#f7f5f0]">
              &ldquo;Outside work I run two blogs (15% MoM) and two Instagram pages reaching 2M+ weekly organic impressions—my live lab for testing ideas before scaling them for employers.&rdquo;
            </blockquote>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#121210]/20 bg-[#f7f5f0] px-5 py-2.5 text-xs font-semibold text-[#121210] transition-all hover:border-[#121210] active:scale-95 dark:border-white/20 dark:bg-[#1a1a18] dark:text-[#f7f5f0] dark:hover:border-white"
              >
                <FileDown className="h-3.5 w-3.5" />
                Download Full Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* (04) Services & Apple-Style Capability Bento */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#6e6b64] uppercase dark:text-[#8c887e]">
              (04) CAPABILITIES &amp; STACK
            </span>
            <h2 className="mt-2 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#121210] sm:text-4xl dark:text-[#f7f5f0]">
              Services built around{' '}
              <span className="font-serif-editorial font-normal italic">
                measurable
              </span>{' '}
              growth.
            </h2>
          </div>
          <a
            href="#playground"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#121210]/20 px-4 py-2 text-xs font-medium text-[#121210] transition-colors hover:bg-[#121210] hover:text-[#f7f5f0] dark:border-white/20 dark:text-[#f7f5f0] dark:hover:bg-[#f7f5f0] dark:hover:text-[#121210] sm:self-auto"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Test Live Rank Lab
          </a>
        </div>

        {/* Horizontal Editorial Rows with Apple Squircle Icons */}
        <div className="mt-8 divide-y divide-[#121210]/12 border-y border-[#121210]/12 dark:divide-white/12 dark:border-white/12">
          {SKILL_GROUPS.map((group, i) => (
            <div
              key={group.id}
              className="grid grid-cols-1 items-center gap-4 py-6 lg:grid-cols-12"
            >
              <div className="flex items-center gap-4 lg:col-span-4">
                <span className="font-mono text-xs text-[#6e6b64] dark:text-[#8c887e]">
                  (0{i + 1})
                </span>
                <AppleIcon name={group.iconName} gradient={group.gradient} size="md" />
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#121210] dark:text-[#f7f5f0]">
                    {group.title}
                  </h3>
                  <p className="text-xs text-[#6e6b64] dark:text-[#8c887e]">
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 lg:col-span-8 lg:justify-end">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#121210]/12 bg-[#f7f5f0] px-3.5 py-1.5 text-xs font-medium text-[#3a3934] dark:border-white/12 dark:bg-[#181815] dark:text-[#c9c5bc]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
