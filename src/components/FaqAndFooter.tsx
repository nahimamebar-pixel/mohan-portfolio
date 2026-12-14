import React, { useState } from 'react';
import { Check, Copy, ExternalLink, FileDown, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const FaqAndFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="mx-auto max-w-6xl px-4 pt-8 pb-14 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl bg-[#0D0F14] p-7 text-white shadow-2xl dark:border dark:border-white/10 sm:p-12">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              OPEN TO FULL-TIME ROLES
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Looking for an{' '}
              <span className="font-serif-editorial font-normal italic text-blue-400">
                SEO, AEO &amp; GEO
              </span>{' '}
              owner?
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-300">
              I’d love to share how I can scale your organic rankings, AI Overview citations, and B2B/D2C social channels. I usually reply within a day.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2563EB] px-5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <Mail className="h-4 w-4" />
              Email Mohan
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy Email'}
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              LinkedIn
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-xs font-semibold text-[#0D0F14] transition-transform hover:-translate-y-0.5"
            >
              <FileDown className="h-4 w-4" />
              Resume PDF
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:flex-row">
          <span>© {new Date().getFullYear()} {PROFILE.name} · Faridabad, Delhi NCR, India</span>
          <span>SEO · AEO · GEO · Social Growth Portfolio</span>
        </div>
      </div>
    </footer>
  );
};
