import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { EXPERIENCE, PROFILE } from '../data/portfolioData';
import { AppleIcon } from './AppleIcon';

const COMPETENCIES = [
  {
    title: 'SEO, AEO & GEO Ownership',
    desc: 'End-to-end technical audits, FAQPage/Software schema, llms.txt & Google AI Overviews / ChatGPT citations.',
    image: '/media/02-sriggle/Google rankings (proof)/destination management software - rank-1 + AI Overview.webp',
    icon: 'search' as const,
    highlighted: false,
    href: '#playground',
  },
  {
    title: 'Organic Social & LinkedIn Scale',
    desc: 'Owned corporate LinkedIn & Instagram channels—scaling B2B pages 2K → 50K and D2C 0 → 12K with ₹0 ad spend.',
    image: '/media/02-sriggle/LinkedIn carousels/1 - Most travel software isn\'t an ERP/Slide 01.webp',
    icon: 'megaphone' as const,
    highlighted: true,
    href: '#creative-vault',
  },
  {
    title: 'AI Content & Creator Pipelines',
    desc: 'Claude & AI Studio content clusters, 2.5x avg ROAS influencer programs & fast WordPress Core Web Vitals.',
    image: '/media/03-rasayanam/Videos/Thumbnails/Influencer campaign compilation.jpg',
    icon: 'sparkles' as const,
    highlighted: false,
    href: '#case-studies',
  },
];

const MARQUEE_TAGS = [
  'TECHNICAL SEO',
  'AEO & ANSWER ENGINES',
  'GEO & AI OVERVIEWS',
  'CLAUDE AI WORKFLOWS',
  'LLMS.TXT & SCHEMA',
  'LINKEDIN 2K → 50K',
  '2.5X INFLUENCER ROAS',
];

export const ServicesAndTimeline: React.FC = () => {
  return (
    <>
      {/* 1. CORE COMPETENCIES — Dark Charcoal #212121 Rounded Block */}
      <section id="competencies" className="px-3 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-[36px] bg-[#212121] p-7 text-white shadow-2xl sm:p-12">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Core <span className="text-[#FB4D1E]">Competencies</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#B8B8B8]">
              Channel ownership across technical SEO, AI answer engines (AEO/GEO), and high-retention social ecosystems—built for cross-functional growth teams.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMPETENCIES.map((svc, idx) => (
              <motion.a
                key={svc.title}
                href={svc.href}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col justify-between rounded-[28px] p-6 transition-colors ${
                  svc.highlighted
                    ? 'bg-[#FB4D1E] text-white shadow-xl shadow-[#FB4D1E]/25'
                    : 'border border-white/10 bg-[#2D2D2D] text-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-bold">{svc.title}</h3>
                    <AppleIcon
                      name={svc.icon}
                      gradient={svc.highlighted ? 'from-white/25 to-white/10' : 'from-[#FB4D1E] to-[#d9380e]'}
                      size="sm"
                    />
                  </div>
                  <div className="my-4 h-[1px] bg-white/15" />
                  <p className={`text-xs leading-relaxed ${svc.highlighted ? 'text-white/90' : 'text-[#B8B8B8]'}`}>
                    {svc.desc}
                  </p>
                </div>

                {/* 3-Layer Stacked Card Depth Preview */}
                <div className="relative mt-6 pt-4">
                  <div className="mx-4 h-3 rounded-t-2xl bg-white/15" />
                  <div className="mx-2 h-3 rounded-t-2xl bg-white/25" />
                  <div className="relative overflow-hidden rounded-2xl bg-black/20">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute right-3 bottom-3 flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110 ${
                        svc.highlighted
                          ? 'bg-[#212121] text-white'
                          : 'bg-[#FB4D1E] text-white'
                      }`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. MY WORK EXPERIENCE — Vertical Dashed Timeline */}
      <section id="experience" className="mx-auto max-w-5xl px-5 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#1F1F1F] sm:text-4xl dark:text-white">
            My <span className="text-[#FB4D1E]">Work Experience</span>
          </h2>
          <p className="mt-2 text-sm text-[#666666] dark:text-zinc-400">
            5+ years scaling organic traffic, AI citations &amp; social communities
          </p>
        </div>

        <div className="relative mt-12 space-y-10">
          {/* Center vertical dashed line (desktop) */}
          <div className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-px -translate-x-1/2 border-l-2 border-dashed border-black/20 md:block dark:border-white/20" />

          {EXPERIENCE.map((item, idx) => {
            const isOrange = idx % 2 === 0;
            return (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="grid grid-cols-1 items-start gap-4 md:grid-cols-11 md:items-center"
              >
                {/* Left: Company + Dates */}
                <div className="md:col-span-5 md:text-right">
                  <h3 className="text-lg font-bold text-[#1F1F1F] dark:text-white">
                    {item.company}
                  </h3>
                  <p className="font-mono text-xs text-[#666666] dark:text-zinc-400">
                    {item.period} · {item.location}
                  </p>
                </div>

                {/* Center: Dashed-ring Node */}
                <div className="hidden justify-center md:col-span-1 md:flex">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-black/30 bg-white dark:border-white/30 dark:bg-[#0D0D0D]">
                    <span
                      className={`h-4 w-4 rounded-full ${
                        isOrange ? 'bg-[#FB4D1E]' : 'bg-[#2D2D2D] dark:bg-white'
                      }`}
                    />
                  </div>
                </div>

                {/* Right: Role + Summary */}
                <div className="rounded-2xl border border-black/8 bg-[#F2F2F2]/70 p-4 md:col-span-5 dark:border-white/10 dark:bg-[#1A1A1A]">
                  <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                    <h4 className="text-base font-bold text-[#1F1F1F] dark:text-white">
                      {item.role}
                    </h4>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FB4D1E]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FB4D1E]">
                      {item.highlightStat}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#555555] dark:text-zinc-300">
                    {item.bullets[0]} {item.bullets[1]}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. WHY HIRE ME — Soft Neutral Gray #F2F2F2 Rounded Block */}
      <section className="px-3 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-[36px] bg-[#F2F2F2] p-7 sm:p-12 dark:border dark:border-white/10 dark:bg-[#181818]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Portrait + #FB4D1E Circle */}
            <div className="relative flex justify-center lg:col-span-5">
              <div className="relative flex h-76 w-76 items-end justify-center sm:h-84 sm:w-84">
                <div className="absolute inset-4 rounded-full bg-[#FB4D1E] shadow-xl shadow-[#FB4D1E]/25" />
                <img
                  src={PROFILE.cutout}
                  alt={PROFILE.name}
                  className="relative z-10 h-76 w-auto object-contain object-bottom drop-shadow-xl sm:h-84"
                />
              </div>
            </div>

            {/* Right Stats + Copy */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl leading-tight font-bold tracking-tight text-[#1F1F1F] sm:text-4xl dark:text-white">
                How I Drive <span className="text-[#FB4D1E]">Team Impact</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#555555] sm:text-base dark:text-zinc-300">
                {PROFILE.aboutBody[0]}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-extrabold text-[#1F1F1F] dark:text-white">
                    2M+
                  </div>
                  <div className="text-xs font-medium text-[#666666] dark:text-zinc-400">
                    Weekly Organic IG Impressions (Personal Lab)
                  </div>
                </div>
                <div>
                  <div className="whitespace-nowrap text-2xl font-extrabold text-[#1F1F1F] sm:text-3xl dark:text-white">
                    15% MoM
                  </div>
                  <div className="text-xs font-medium text-[#666666] dark:text-zinc-400">
                    Compounding Growth on Owned Blogs
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#FB4D1E] px-6 py-2.5 text-xs font-bold text-[#FB4D1E] transition-colors hover:bg-[#FB4D1E] hover:text-white"
                >
                  Schedule an Interview
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#212121] px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-black dark:bg-white dark:text-black"
                >
                  Download Resume PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TILTED DUAL-LAYER MARQUEE RIBBON (#FB4D1E + White Strip) */}
      <div className="relative my-10 overflow-hidden bg-[#FB4D1E] py-6">
        <div className="-rotate-2 bg-white py-3.5 shadow-lg dark:bg-[#141414]">
          <div className="animate-marquee-fast items-center gap-8">
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className="inline-flex items-center gap-6 text-sm font-bold tracking-wider text-[#1F1F1F] uppercase dark:text-white"
              >
                <span>{tag}</span>
                <span className="text-lg text-[#FB4D1E]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
