import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export const BentoHero: React.FC = () => {
  const [copied, setCopied] = useState(false);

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
    <section id="overview" className="mx-auto max-w-6xl px-4 pt-8 pb-10">
      {/* Top Hello! Pill + Radial Sparks */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center"
      >
        <div className="relative inline-flex items-center">
          {/* Doodle sparks */}
          <svg
            width="24"
            height="22"
            viewBox="0 0 24 22"
            fill="none"
            className="absolute -top-4 -right-5 text-[#FB4D1E]"
          >
            <path d="M4 16L10 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M11 18L19 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M1 10L3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1F1F1F]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[#1F1F1F] shadow-xs dark:border-white/25 dark:bg-[#1E1E1E] dark:text-white">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Open to Full-Time Roles · Currently at Sriggle
          </span>
        </div>

        <h1 className="mt-4 text-4xl leading-[1.1] font-bold tracking-tight text-[#1F1F1F] sm:text-6xl lg:text-[64px] dark:text-white">
          I&rsquo;m <span className="text-[#FB4D1E]">{PROFILE.name},</span>
          <span className="block">SEO, AEO &amp; GEO Growth Lead</span>
        </h1>
      </motion.div>

      {/* 3-Column Hero Stage */}
      <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Quote + Stat */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="order-2 flex flex-col justify-between gap-6 lg:order-1 lg:col-span-3"
        >
          <div>
            <span className="font-serif-brand text-5xl leading-none text-[#1F1F1F] dark:text-white">
              &ldquo;
            </span>
            <p className="-mt-2 text-sm leading-relaxed font-medium text-[#555555] dark:text-zinc-300">
              Search tells me what buyers want, social tells me how they hear it, and AI decides who gets quoted.
            </p>
          </div>

          <div className="border-t border-black/10 pt-4 dark:border-white/10">
            <div className="text-3xl font-extrabold text-[#1F1F1F] dark:text-white">7x</div>
            <div className="text-xs font-medium text-[#666666] dark:text-zinc-400">
              Organic Traffic Growth (Rasayanam)
            </div>
          </div>
        </motion.div>

        {/* Center Portrait + #FB4D1E Semi-Circle + Floating Dual Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 flex flex-col items-center lg:order-2 lg:col-span-6"
        >
          {/* Floating doodle star */}
          <motion.svg
            animate={{ rotate: [0, 12, 0], y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute top-6 right-10 z-10 text-[#FB4D1E]"
          >
            <path
              d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </motion.svg>

          <div className="relative flex w-full max-w-[380px] flex-col items-center pt-4">
            {/* Bottom-anchored #FB4D1E Semi-Circle */}
            <div className="absolute bottom-0 h-56 w-full rounded-t-full bg-[#FB4D1E] shadow-xl shadow-[#FB4D1E]/25 sm:h-64" />

            {/* Portrait Cutout (transparent PNG standing in front of #FB4D1E semi-circle) */}
            <div className="relative z-10 flex h-80 w-72 items-end justify-center sm:h-92 sm:w-80">
              <img
                src={PROFILE.cutout}
                alt={PROFILE.name}
                className="h-full w-auto object-contain object-bottom drop-shadow-xl"
              />
            </div>

            {/* Bottom Dual-Pill Capsule */}
            <div className="relative z-20 -mt-7 flex items-center gap-2 rounded-full border border-black/10 bg-white/95 p-1.5 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#212121]/95">
              <a
                href="#case-studies"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FB4D1E] px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-105 active:scale-95"
              >
                <span>Case Studies</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-[#1F1F1F] transition-colors hover:bg-[#F2F2F2] dark:text-white dark:hover:bg-[#2D2D2D]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right 5-Star Rating + 5+ Years */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="order-3 flex flex-col justify-between gap-6 text-left lg:col-span-3 lg:text-right"
        >
          <div className="flex flex-col lg:items-end">
            <div className="flex items-center gap-1 text-[#FB4D1E]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <div className="mt-2 text-3xl font-extrabold text-[#1F1F1F] dark:text-white">
              5+ Years
            </div>
            <div className="text-xs font-medium text-[#666666] dark:text-zinc-400">
              SEO · AEO · GEO · AI Workflows
            </div>
            <div className="mt-3 h-0.5 w-20 bg-[#FB4D1E]" />
          </div>

          <div className="border-t border-black/10 pt-4 dark:border-white/10">
            <div className="text-3xl font-extrabold text-[#1F1F1F] dark:text-white">
              2K → 50K
            </div>
            <div className="text-xs font-medium text-[#666666] dark:text-zinc-400">
              Organic LinkedIn Scale (₹0 Ads)
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
