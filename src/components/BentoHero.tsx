import React, { useRef, useState } from 'react';
import { ArrowDownRight, Check, Copy, FileDown, Sparkles } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export const BentoHero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const xRight = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [7, -7]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-8, 8]), { stiffness: 180, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="overview"
      ref={heroRef}
      className="relative overflow-hidden border-b border-black/10 bg-[#F9F8F6] pt-8 pb-16 dark:border-white/10 dark:bg-[#090B0F] sm:pt-12 sm:pb-24"
    >
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-[110px]"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute top-24 right-1/4 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]"
      />

      <div className="pointer-events-none absolute inset-x-0 top-24 hidden select-none overflow-hidden lg:block">
        <motion.div
          style={{ x: xLeft }}
          className="whitespace-nowrap font-mono text-[11vw] leading-none font-bold tracking-tighter text-black/[0.035] dark:text-white/[0.04]"
        >
          FINDABLE · CITED · FOLLOWABLE ·
        </motion.div>
        <motion.div
          style={{ x: xRight }}
          className="mt-2 whitespace-nowrap font-serif-editorial text-[10vw] leading-none italic text-blue-600/[0.05] dark:text-blue-400/[0.06]"
        >
          SEO · AEO · GEO · SOCIAL GROWTH ·
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-2xl border border-black/10 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold text-[#111113] shadow-xs backdrop-blur sm:rounded-full dark:border-white/15 dark:bg-[#11141B]/90 dark:text-white"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Open to Full-Time SEO, AEO &amp; GEO Roles
              </span>
              <span className="hidden text-zinc-300 sm:inline dark:text-zinc-600">|</span>
              <span className="font-mono text-[#2563EB] dark:text-blue-400">Leading SEO @ Sriggle</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[2.65rem] leading-[1.02] font-semibold tracking-[-0.04em] text-[#111113] sm:text-6xl lg:text-[4.35rem] dark:text-white"
            >
              Turn search into{' '}
              <span className="font-serif-editorial font-normal italic text-[#2563EB] dark:text-blue-400">
                pipeline,
              </span>{' '}
              AI into{' '}
              <span className="font-serif-editorial font-normal italic text-emerald-600 dark:text-emerald-400">
                citations,
              </span>{' '}
              and feeds into{' '}
              <span className="underline decoration-[#2563EB]/40 decoration-4 underline-offset-8">
                fans.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300"
            >
              I&rsquo;m <strong className="text-[#111113] dark:text-white">{PROFILE.name}</strong> — 5+ years scaling organic search (<strong className="font-mono text-[#111113] dark:text-white">7x</strong>), Google AI Overviews (<strong className="font-mono text-[#2563EB] dark:text-blue-400">#1</strong>), and organic LinkedIn (<strong className="font-mono text-emerald-600 dark:text-emerald-400">2K → 50K</strong>) using Search Console data, Claude AI &amp; AI Studio workflows.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            >
              <a
                href="#growth-diff"
                className="group col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#111113] px-6 text-xs font-semibold text-white shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5 hover:bg-[#2563EB] active:scale-95 dark:bg-white dark:text-[#090B0F] dark:hover:bg-blue-400"
              >
                <span>See Interactive Proof</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#aeo-lab"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-2xl border border-blue-600/30 bg-blue-600/10 px-3 text-xs font-semibold text-[#2563EB] transition-all hover:bg-blue-600/15 active:scale-95 sm:h-12 sm:px-5 dark:border-blue-400/30 dark:text-blue-400"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>AI Citation Lab</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-2xl border border-black/10 bg-white px-3 text-xs font-semibold text-[#111113] transition-all hover:border-black/30 active:scale-95 sm:h-12 sm:px-4 dark:border-white/15 dark:bg-[#11141B] dark:text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="col-span-2 inline-flex h-11 items-center justify-center gap-1.5 rounded-2xl border border-black/10 bg-white px-4 text-xs font-semibold text-[#111113] transition-all hover:border-black/30 active:scale-95 sm:hidden dark:border-white/15 dark:bg-[#11141B] dark:text-white"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Resume PDF</span>
              </a>
            </motion.div>
          </div>

          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1000 }}
            className="relative flex justify-center lg:col-span-5"
          >
            <motion.div
              style={{ rotateX, rotateY, y: portraitY }}
              className="relative flex h-[360px] w-full max-w-[360px] items-end justify-center overflow-hidden rounded-[32px] border border-black/10 bg-gradient-to-b from-[#0D0F14] via-[#131926] to-[#0D0F14] pt-6 shadow-2xl sm:h-[420px] dark:border-white/15"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(37,99,235,0.32),transparent_65%)]" />

              <img
                src={PROFILE.cutout}
                alt={PROFILE.name}
                className="relative z-10 h-[92%] w-auto object-contain object-bottom grayscale contrast-110 drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)]"
              />

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 left-4 z-20 rounded-2xl border border-white/15 bg-black/65 px-3 py-2 text-white backdrop-blur-md"
              >
                <div className="font-mono text-xs font-bold text-emerald-400">#1 + AI Overview</div>
                <div className="text-[10px] text-zinc-300">Sriggle · SaaS</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute top-14 right-4 z-20 rounded-2xl border border-white/15 bg-black/65 px-3 py-2 text-white backdrop-blur-md"
              >
                <div className="font-mono text-xs font-bold text-blue-400">7x Organic</div>
                <div className="text-[10px] text-zinc-300">Rasayanam · D2C</div>
              </motion.div>

              <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between rounded-2xl border border-white/15 bg-black/75 px-4 py-2.5 text-white backdrop-blur-xl">
                <div>
                  <div className="text-xs font-semibold">{PROFILE.name}</div>
                  <div className="text-[10px] text-zinc-400">Delhi NCR · 5+ Yrs Experience</div>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                  2K → 50K LinkedIn
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
