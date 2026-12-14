import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles, ZoomIn } from 'lucide-react';
import { ToolLogoPill, type ToolLogoId } from './BrandLogos';

interface GrowthFunnelSectionProps {
  onOpenProof: (title: string, image: string, caption: string) => void;
}

const FUNNEL_STAGES: {
  stage: string;
  tag: string;
  title: string;
  outcome: string;
  bullets: string[];
  tools: { id: ToolLogoId; label: string }[];
}[] = [
  {
    stage: 'TOFU · Discovery',
    tag: 'Awareness & Reach',
    title: 'Social Engines & Creator Distribution',
    outcome: '2M+ Weekly Reach · 2K → 50K LinkedIn',
    bullets: [
      'Short-form reels & newsjacking for immediate feed velocity',
      'LinkedIn buyer-checklist carousels & executive polls',
      'Influencer sourcing & trackable discount code ROAS (2.5x)',
    ],
    tools: [
      { id: 'linkedin', label: 'LinkedIn' },
      { id: 'instagram', label: 'Instagram' },
      { id: 'meta', label: 'Meta Suite' },
      { id: 'canva', label: 'Canva' },
    ],
  },
  {
    stage: 'MOFU · Consideration',
    tag: 'Search & Authority',
    title: 'E-E-A-T Content Clusters & Outreach',
    outcome: '2x Keywords · 0 → 20 Domain Authority',
    bullets: [
      '2,200–4,000 word commercial buyer guides with FAQ blocks',
      'MVP & expert guest-author outreach (200+ contributions)',
      'Search-intent gap analysis & internal product-page linking',
    ],
    tools: [
      { id: 'semrush', label: 'Semrush' },
      { id: 'gsc', label: 'Search Console' },
      { id: 'screamingfrog', label: 'Screaming Frog' },
    ],
  },
  {
    stage: 'BOFU · Capture & AI',
    tag: 'Conversion & GEO',
    title: 'Technical SEO, AI Overviews & Retention',
    outcome: '#1 Rankings · +18% Retention · +22% Speed',
    bullets: [
      'FAQPage, SoftwareApplication & Organization schema markup',
      'llms.txt architecture for Google AI Overviews & ChatGPT',
      'WordPress Core Web Vitals & email retention calendars',
    ],
    tools: [
      { id: 'ga4', label: 'GA4' },
      { id: 'wordpress', label: 'WordPress' },
      { id: 'aistudio', label: 'Google AI Studio' },
    ],
  },
];

const PINNED_PROOFS = [
  {
    badge: '#1 + AI Overview',
    title: 'Sriggle · Google SERP & AI Citation',
    image:
      '/media/02-sriggle/Google rankings (proof)/destination management software - rank-1 + AI Overview.webp',
    caption: 'Sriggle ranking #1 and cited in Google AI Overview for "destination management software".',
    tilt: '-rotate-2',
  },
  {
    badge: '7x Organic Traffic',
    title: 'Rasayanam · Semrush Traffic Jump',
    image:
      '/media/03-rasayanam/SEO results (proof)/Semrush - organic traffic before vs after.webp',
    caption: 'Organic traffic scaled 7x from 2,436/mo to 17,093/mo in 12 months.',
    tilt: 'rotate-1',
  },
  {
    badge: '2x Ranking Keywords',
    title: 'Rasayanam · Semrush Keyword Growth',
    image:
      '/media/03-rasayanam/SEO results (proof)/Semrush - ranking keywords before vs after.webp',
    caption: 'Ranking keywords doubled (4,032 → 8,137) with Top-3 positions up +95%.',
    tilt: '-rotate-1',
  },
  {
    badge: '0 → 20 DA Community',
    title: 'AYAN Insights · Contributor Ecosystem',
    image:
      '/media/04-ayan/AYAN Insights blog (proof)/AYAN Insights top contributors.webp',
    caption: 'Built a Salesforce MVP contributor hub reaching 200+ guest posts and 2,300+ referring domains.',
    tilt: 'rotate-2',
  },
];

export const GrowthFunnelSection: React.FC<GrowthFunnelSectionProps> = ({
  onOpenProof,
}) => {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      {/* TOFU / MOFU / BOFU System Architecture (Behance-inspired) */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#6e6b64] uppercase dark:text-[#8c887e]">
            (04B) FULL-FUNNEL ACQUISITION SYSTEM
          </span>
          <h2 className="mt-2 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#121210] sm:text-4xl dark:text-[#f7f5f0]">
            How attention turns into{' '}
            <span className="font-serif-editorial font-normal italic">
              organic pipeline.
            </span>
          </h2>
        </div>
        <div className="hidden items-center gap-2 font-mono text-xs text-[#6e6b64] dark:text-[#8c887e] lg:flex">
          <span>TOFU</span>
          <ArrowRight className="h-3.5 w-3.5" />
          <span>MOFU</span>
          <ArrowRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#121210] dark:text-[#cfddb8]">BOFU &amp; AI</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {FUNNEL_STAGES.map((item) => (
          <div
            key={item.stage}
            className="flex flex-col justify-between rounded-[24px] border border-[#121210]/12 bg-[#f7f5f0] p-6 dark:border-white/12 dark:bg-[#181815]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#121210] px-3 py-1 font-mono text-[11px] font-medium text-[#cfddb8] dark:bg-[#cfddb8] dark:text-[#121210]">
                  {item.stage}
                </span>
                <span className="font-mono text-[11px] text-[#6e6b64] dark:text-[#8c887e]">
                  {item.tag}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#121210] dark:text-[#f7f5f0]">
                {item.title}
              </h3>

              <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1c2a21] dark:text-[#cfddb8]">
                <Sparkles className="h-3.5 w-3.5" />
                {item.outcome}
              </div>

              <ul className="mt-4 space-y-2">
                {item.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#3a3934] dark:text-[#c9c5bc]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1c2a21] dark:text-[#cfddb8]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#121210]/10 pt-4 dark:border-white/10">
              {item.tools.map((t) => (
                <ToolLogoPill key={t.id} id={t.id} label={t.label} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tactile Pinned Proof Wall (Behance-inspired annotated screenshots) */}
      <div className="mt-14 rounded-[32px] border border-[#121210]/12 bg-[#f4f1ea] p-6 sm:p-10 dark:border-white/12 dark:bg-[#141412]">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#6e6b64] uppercase dark:text-[#8c887e]">
              VERIFIED DASHBOARD PROOF
            </span>
            <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#121210] sm:text-3xl dark:text-[#f7f5f0]">
              Real Semrush &amp; Google{' '}
              <span className="font-serif-editorial font-normal italic">
                receipts.
              </span>
            </h3>
          </div>
          <span className="font-mono text-xs text-[#6e6b64] dark:text-[#8c887e]">
            Click any pinned screenshot to inspect
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PINNED_PROOFS.map((proof) => (
            <button
              key={proof.title}
              type="button"
              onClick={() => onOpenProof(proof.title, proof.image, proof.caption)}
              className={`group relative flex flex-col rounded-2xl border border-[#121210]/15 bg-white p-3 text-left shadow-md transition-all duration-300 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl dark:border-white/15 dark:bg-[#1a1a18] ${proof.tilt}`}
            >
              {/* Tactile tape strip */}
              <div className="mx-auto -mt-5 mb-2 h-4 w-16 rounded-xs bg-[#d8d3c8]/90 shadow-xs dark:bg-zinc-700/80" />

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#eeebe5] dark:bg-[#121210]">
                <img
                  src={proof.image}
                  alt={proof.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2 left-2 rounded-full bg-[#121210]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#cfddb8]">
                  {proof.badge}
                </div>
                <div className="absolute right-2 bottom-2 rounded-full bg-black/70 p-1.5 text-white opacity-80 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                </div>
              </div>

              <div className="mt-3 px-1">
                <div className="text-xs font-semibold text-[#121210] dark:text-[#f7f5f0]">
                  {proof.title}
                </div>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-[#6e6b64] dark:text-[#8c887e]">
                  {proof.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
