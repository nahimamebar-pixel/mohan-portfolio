import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ToolLogoPill } from './BrandLogos';

export const FaqAndFooter: React.FC = () => {
  const [emailInput, setEmailInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleBookCall = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = `mailto:${PROFILE.email}?subject=Let's%20Discuss%20a%20Role%20or%20Project&body=Hi%20Mohan%2C%20I'd%20love%20to%20connect%20(${encodeURIComponent(emailInput || 'via portfolio')}).`;
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      {/* Recruiter Interview CTA Section */}
      <section className="mx-auto max-w-4xl px-5 py-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-[#1F1F1F] sm:text-5xl dark:text-white">
          Hiring an <span className="text-[#FB4D1E]">SEO, AEO &amp; GEO</span> Lead?
          <span className="block text-[#FB4D1E]">Let&rsquo;s Connect</span>
        </h2>

        <form
          onSubmit={handleBookCall}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-2 rounded-3xl border border-black/12 bg-white p-2.5 shadow-md sm:flex-row sm:items-center sm:rounded-full sm:p-2 dark:border-white/15 dark:bg-[#1E1E1E]"
        >
          <div className="flex flex-1 items-center gap-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFE8E0] text-[#FB4D1E]">
              <Mail className="h-4 w-4" />
            </span>
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Recruiter or hiring manager email"
              className="w-full min-w-0 bg-transparent px-1 text-sm text-[#1F1F1F] outline-none placeholder:text-[#888888] dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="w-full shrink-0 rounded-full bg-[#FB4D1E] px-5 py-3 text-xs font-bold text-white transition-transform hover:scale-105 active:scale-95 sm:w-auto sm:py-2.5"
          >
            {submitted ? 'Opening Mail...' : 'Request Interview'}
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#555555] dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#FB4D1E]" />
            #1 Google &amp; AI Overviews
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#FB4D1E]" />
            7x Organic Traffic Growth
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#FB4D1E]" />
            2.5x Influencer ROAS
          </span>
        </div>
      </section>

      {/* Rounded-Top Charcoal #212121 Footer ("Let's Connect there") */}
      <footer id="contact" className="rounded-t-[40px] bg-[#212121] px-5 pt-12 pb-8 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Join Your <span className="text-[#FB4D1E]">Growth Team</span>
            </h2>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#FB4D1E] px-6 py-3 text-xs font-bold text-white transition-transform hover:scale-105 active:scale-95 sm:self-auto"
            >
              Email Mohan
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-8 border-b border-white/10 py-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FB4D1E] font-serif-brand text-base font-bold text-white">
                  m
                </span>
                <span className="font-serif-brand text-xl font-bold">{PROFILE.name}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#B8B8B8]">
                Senior Digital Marketer · 5+ years driving SEO, AI search (GEO), and high-converting social communities.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ToolLogoPill id="claude" label="Claude AI" />
                <ToolLogoPill id="aistudio" label="AI Studio" />
                <ToolLogoPill id="semrush" label="Semrush" />
                <ToolLogoPill id="gsc" label="GSC" />
                <ToolLogoPill id="ga4" label="GA4" />
                <ToolLogoPill id="linkedin" label="LinkedIn" />
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-sm font-bold text-[#FB4D1E]">Navigation</h3>
              <ul className="mt-3 space-y-2 text-xs text-[#B8B8B8]">
                <li><a href="#overview" className="hover:text-white">Home</a></li>
                <li><a href="#competencies" className="hover:text-white">Competencies</a></li>
                <li><a href="#experience" className="hover:text-white">Experience</a></li>
                <li><a href="#case-studies" className="hover:text-white">Case Studies</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-bold text-[#FB4D1E]">Contact</h3>
              <ul className="mt-3 space-y-2 text-xs text-[#B8B8B8]">
                <li>{PROFILE.phone}</li>
                <li>{PROFILE.email}</li>
                <li>{PROFILE.location}</li>
                <li>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="text-[#FB4D1E] hover:underline">
                    linkedin.com/in/mohanyadav20 ↗
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Resume / Connect */}
            <div>
              <h3 className="text-sm font-bold text-[#FB4D1E]">Credentials</h3>
              <p className="mt-3 text-xs text-[#B8B8B8]">
                BCA · Kalinga University (2024) &amp; Full Mastery in Digital Marketing (2020).
              </p>
              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2D2D2D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FB4D1E]"
              >
                <Send className="h-3.5 w-3.5" />
                Download Resume PDF
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2 pt-6 text-xs text-[#888888] sm:flex-row">
            <span>Copyright © {new Date().getFullYear()} {PROFILE.name}. All Rights Reserved.</span>
            <span>SEO · AEO · GEO · AI-Assisted Growth</span>
          </div>
        </div>
      </footer>
    </>
  );
};
