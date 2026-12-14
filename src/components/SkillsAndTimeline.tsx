import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  ExternalLink,
} from 'lucide-react';
import {
  EXPERIENCE,
  PROFILE,
  SEO_ARTICLES,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { AppleIcon } from './AppleIcon';

export const SkillsAndTimeline: React.FC = () => {
  const [showArticles, setShowArticles] = useState(false);
  const [openRoleIndex, setOpenRoleIndex] = useState<number>(0);

  return (
    <>
      {/* Skills & SEO Writing Bento Section */}
      <section id="skills" className="mx-auto max-w-6xl px-4 py-14">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
            04 · Capabilities &amp; Stack
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            Full-Funnel Organic Skillset.
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Organized in a clean Bento grid with Apple-style capability icons.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="bento-card flex flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90"
            >
              <div>
                <div className="flex items-center gap-3">
                  <AppleIcon name={group.iconName} gradient={group.gradient} size="md" />
                  <div>
                    <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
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
                      <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Progressive-Disclosure SEO Writing Library */}
        <div className="mt-4 rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <AppleIcon name="code" gradient="from-indigo-500 to-blue-600" size="md" />
              <div>
                <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                  Sriggle Long-Form SEO &amp; AI-Search Writing (6 Commercial Guides)
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  2,200–4,000 word guides with question-led H2s, FAQs &amp; internal product links.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowArticles((prev) => !prev)}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-bold text-zinc-700 transition-all hover:bg-zinc-100 active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 sm:self-auto"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{showArticles ? 'Hide Articles' : 'Expand 6 Guides'}</span>
              {showArticles ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {showArticles && (
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {SEO_ARTICLES.map((art) => (
                <div
                  key={art.keyword}
                  className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300">
                      KW: {art.keyword}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">{art.slug}</span>
                  </div>
                  <h4 className="mt-2 text-sm font-bold text-zinc-950 dark:text-white">
                    {art.title}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {art.highlights}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Experience & Strengths Bento */}
      <section id="experience" className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Experience Accordion (7 cols) */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
              05 · Experience
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
              5+ Years of Compounding Growth.
            </h2>

            <div className="mt-5 space-y-3">
              {EXPERIENCE.map((item, idx) => {
                const isOpen = openRoleIndex === idx;
                return (
                  <div
                    key={item.company}
                    className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all dark:border-zinc-800 dark:bg-zinc-900/90"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenRoleIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                            {item.role} · {item.company}
                          </h3>
                          <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                            {item.highlightStat}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                          {item.type} · {item.location} · {item.period}
                        </p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-zinc-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
                      )}
                    </button>

                    {isOpen && (
                      <ul className="space-y-2 border-t border-zinc-100 px-4 pt-3 pb-4 dark:border-zinc-800">
                        {item.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strengths & Education (5 cols) */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90">
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                How I Work
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {PROFILE.strengths.map((s) => (
                  <div
                    key={s.title}
                    className="rounded-2xl border border-zinc-100 bg-zinc-50/80 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                  >
                    <h4 className="text-xs font-bold text-zinc-950 dark:text-white">
                      {s.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90">
              <div className="flex items-center gap-2 text-sm font-bold text-zinc-950 dark:text-white">
                <GraduationCap className="h-4 w-4 text-blue-500" />
                Education &amp; Certifications
              </div>
              <div className="mt-3 space-y-3">
                {PROFILE.education.map((edu) => (
                  <div key={edu.degree} className="text-xs">
                    <div className="font-bold text-zinc-900 dark:text-zinc-100">
                      {edu.degree}
                    </div>
                    <div className="text-zinc-500 dark:text-zinc-400">
                      {edu.school} · {edu.year}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-zinc-950 p-8 text-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Let&rsquo;s Talk
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Hiring for SEO, GEO or Digital Marketing?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-zinc-300">
                I’d love to hear about the role and share how I can scale your organic search, AI citations, and social community. I usually reply within a day.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-zinc-950 transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                <Mail className="h-4 w-4" />
                Email Mohan
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-800/80 px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-800/80 px-4 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                <Phone className="h-4 w-4" />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-8 flex flex-col justify-between gap-2 border-t border-zinc-800 pt-6 text-xs text-zinc-400 sm:flex-row">
            <span>© {new Date().getFullYear()} {PROFILE.name} · Faridabad, Delhi NCR, India</span>
            <span>SEO, GEO &amp; Social Media Portfolio</span>
          </div>
        </div>
      </footer>
    </>
  );
};
