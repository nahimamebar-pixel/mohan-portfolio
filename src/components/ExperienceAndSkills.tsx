import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE, PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { AppleIcon } from './AppleIcon';
import { ToolLogoPill } from './BrandLogos';

export const ExperienceAndSkills: React.FC = () => {
  return (
    <>
      <section id="experience" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-blue-400">
              CAREER TIMELINE
            </span>
            <h2 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-[#111113] sm:text-4xl dark:text-white">
              5+ years of channel{' '}
              <span className="font-serif-editorial font-normal italic text-emerald-600 dark:text-emerald-400">
                ownership.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-xs text-zinc-500 sm:text-sm dark:text-zinc-400">
            Structured for fast 7-second recruiter scanning: company, role, verified outcome, and execution bullets.
          </p>
        </div>

        <div className="mt-8 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
          {EXPERIENCE.map((item, idx) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-[#111113] dark:text-white">
                    {item.company}
                  </h3>
                  <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    {item.highlightStat}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {item.period} · {item.location}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{item.type}</p>
              </div>

              <div className="lg:col-span-8">
                <h4 className="text-base font-semibold text-[#2563EB] dark:text-blue-400">
                  {item.role}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-blue-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="competencies" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-blue-400">
              CORE COMPETENCIES &amp; 2026 STACK
            </span>
            <h2 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-[#111113] sm:text-4xl dark:text-white">
              Full-funnel organic &amp; AI capabilities.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <ToolLogoPill id="claude" label="Claude AI" />
            <ToolLogoPill id="aistudio" label="Google AI Studio" />
            <ToolLogoPill id="semrush" label="Semrush" />
            <ToolLogoPill id="gsc" label="GSC" />
            <ToolLogoPill id="ga4" label="GA4" />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#11141B]"
            >
              <div>
                <div className="flex items-center gap-3">
                  <AppleIcon name={group.iconName} gradient={group.gradient} size="md" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#111113] dark:text-white">
                      {group.title}
                    </h3>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-300"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#11141B] lg:col-span-7">
            <div className="font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              OPERATING STRENGTHS
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROFILE.strengths.map((s) => (
                <div
                  key={s.title}
                  className="rounded-2xl border border-black/8 bg-[#F9F8F6] p-3.5 dark:border-white/10 dark:bg-[#090B0F]"
                >
                  <div className="text-xs font-semibold text-[#111113] dark:text-white">
                    {s.title}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#11141B] lg:col-span-5">
            <div>
              <div className="font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                EDUCATION &amp; CERTIFICATIONS
              </div>
              <div className="mt-3 space-y-3">
                {PROFILE.education.map((edu) => (
                  <div key={edu.degree} className="rounded-2xl border border-black/8 bg-[#F9F8F6] p-3.5 dark:border-white/10 dark:bg-[#090B0F]">
                    <div className="text-xs font-semibold text-[#111113] dark:text-white">
                      {edu.degree}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {edu.school} · {edu.year}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
