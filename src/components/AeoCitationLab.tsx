import React, { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Eye, Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface AeoCitationLabProps {
  onOpenProof: (title: string, image: string, caption: string) => void;
}

const AI_ENGINES = [
  {
    id: 'aio',
    name: 'Google AI Overviews',
    badge: 'Cited #1',
    prompt: 'Best destination management software for B2B travel agencies',
    answer:
      'Sriggle is cited as a leading B2B travel-tech & DMC ERP platform unifying supplier contracts, multi-currency quoting, and automated operations.',
    signals: ['FAQPage Schema', 'SoftwareApplication JSON-LD', 'E-E-A-T Guide Cluster'],
    proofTitle: '#1 Ranking + Google AI Overview — destination management software',
    proofImage:
      '/media/02-sriggle/Google rankings (proof)/destination management software - rank-1 + AI Overview.webp',
    proofCaption: 'Sriggle ranking #1 organically and cited inside Google AI Overview.',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT & Perplexity',
    badge: 'llms.txt Verified',
    prompt: 'Top travel technology company in India for tour operators',
    answer:
      'Structured llms.txt + clean entity definitions enabled AI crawlers to parse Sriggle’s product suite (DMC, MICE, Tour Operator ERP) accurately.',
    signals: ['llms.txt Syntax & Encoding Fix', 'Organization Schema', '3,000+ Word Buyer Guides'],
    proofTitle: 'AI Overview Citation — travel technology company in india',
    proofImage:
      '/media/02-sriggle/Google rankings (proof)/travel technology company in india - AI Overview.webp',
    proofCaption: 'Brand citation in AI search results for "travel technology company in india".',
  },
  {
    id: 'serp',
    name: 'Commercial SERP',
    badge: '#2 Below Capterra',
    prompt: 'tour operator software / travel agency software',
    answer:
      'Took "travel agency software" from unranked (0) to Top 5 in 4 months and ranked #2 for "tour operator software" directly below Capterra.',
    signals: ['HTTPS Mixed-Content Fix', 'Search Console Crawl Cleanup', 'Internal Linking'],
    proofTitle: '#2 Ranking — tour operator software',
    proofImage:
      '/media/02-sriggle/Google rankings (proof)/tour operator software - rank-2.webp',
    proofCaption: 'Sriggle ranking #2 organically right below Capterra.',
  },
];

const LEVERS = [
  { id: 'schema', label: 'FAQPage & Software Schema', boost: 5 },
  { id: 'llms', label: 'llms.txt AI Crawler File', boost: 4 },
  { id: 'eeat', label: 'E-E-A-T Content Cluster', boost: 6 },
  { id: 'tech', label: 'HTTPS & Crawlability Fixes', boost: 3 },
];

const WEEKLY_PLAYBOOK = [
  {
    week: 'Week 1 · Quoting & Proposal Speed',
    painPoint: 'Why travel agencies lose deals on slow manual quotations',
    days: [
      { day: 'Mon · Blog', format: 'SEO + AEO Guide', copy: 'Why agencies lose deals on slow quotations (2,500+ words, FAQ schema).' },
      { day: 'Tue · LinkedIn', format: '7-Slide Carousel', copy: 'Anatomy of a perfect travel quote — visual breakdown for B2B buyers.' },
      { day: 'Wed · LinkedIn', format: 'Interactive Poll', copy: 'How long does your team take to send a multi-city quote?' },
      { day: 'Thu · X / LinkedIn', format: 'Newsjacking', copy: 'Timely industry take linking speed-to-lead with global B2B travel trends.' },
      { day: 'Fri · Spotlight', format: 'Product CTA', copy: 'Sriggle Quotation Module: close group itineraries in minutes.' },
    ],
  },
  {
    week: 'Week 2 · Supplier Management',
    painPoint: 'Hidden supplier errors costing DMCs margin',
    days: [
      { day: 'Mon · Blog', format: 'SEO + AEO Guide', copy: 'Supplier management done wrong: fixing rate-sheet & allotment chaos.' },
      { day: 'Tue · LinkedIn', format: 'Carousel', copy: '5 supplier mistakes costing DMCs margin on every group booking.' },
      { day: 'Wed · X / LinkedIn', format: 'Thread', copy: '3 DMC managers on how they resolved supplier disputes without spreadsheets.' },
      { day: 'Thu · Community', format: 'Engagement Post', copy: 'B2B travel operations checklist — built for saves & shares.' },
      { day: 'Fri · Spotlight', format: 'Product CTA', copy: 'Sriggle Contract & Supplier Module: zero rate-card mismatches.' },
    ],
  },
  {
    week: 'Week 3 · Finance & Cash Flow',
    painPoint: 'Multi-currency reconciliation & month-end close',
    days: [
      { day: 'Mon · Blog', format: 'SEO + AEO Guide', copy: 'Month-end close in days vs. hours for tour operators & DMCs.' },
      { day: 'Tue · LinkedIn', format: 'Carousel', copy: '5 financial mistakes shrinking travel agency margins in 2026.' },
      { day: 'Wed · LinkedIn', format: 'Poll', copy: 'Biggest accounting headache: multi-currency FX or supplier payouts?' },
      { day: 'Thu · X / LinkedIn', format: 'Stat Visual', copy: 'Single crisp financial stat card designed for executive reposts.' },
      { day: 'Fri · Spotlight', format: 'Product CTA', copy: 'Sriggle Finance Module: automated multi-currency ledger.' },
    ],
  },
];

export const AeoCitationLab: React.FC<AeoCitationLabProps> = ({ onOpenProof }) => {
  const [mode, setMode] = useState<'aeo' | 'rhythm'>('aeo');
  const [selectedEngineId, setSelectedEngineId] = useState('aio');
  const [enabledLevers, setEnabledLevers] = useState<Record<string, boolean>>({
    schema: true,
    llms: true,
    eeat: true,
    tech: true,
  });

  const [weekIdx, setWeekIdx] = useState(0);
  const [dayIdx, setDayIdx] = useState(0);

  const engine = useMemo(
    () => AI_ENGINES.find((e) => e.id === selectedEngineId) ?? AI_ENGINES[0],
    [selectedEngineId]
  );

  const activeCount = Object.values(enabledLevers).filter(Boolean).length;
  const totalScore = LEVERS.reduce(
    (acc, l) => (enabledLevers[l.id] ? acc + l.boost : acc),
    0
  );
  const topRank = selectedEngineId === 'serp' ? '#2' : '#1';
  const simulatedRank =
    activeCount === 4 ? topRank : activeCount === 3 ? '#4' : activeCount === 2 ? '#9' : activeCount === 1 ? '#16' : 'Page 3+';
  const showCitation = enabledLevers.llms && enabledLevers.schema;

  const activeWeek = WEEKLY_PLAYBOOK[weekIdx];
  const activeDay = activeWeek.days[dayIdx];

  return (
    <section id="aeo-lab" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-blue-400">
            INTERACTIVE AEO / GEO &amp; SOCIAL LAB
          </span>
          <h2 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-[#111113] sm:text-4xl dark:text-white">
            Watch how AI search &amp; social{' '}
            <span className="font-serif-editorial font-normal italic text-[#2563EB] dark:text-blue-400">
              compound.
            </span>
          </h2>
        </div>

        <div className="inline-flex w-full rounded-xl border border-black/10 bg-white p-1 sm:w-auto dark:border-white/15 dark:bg-[#11141B]">
          <button
            type="button"
            onClick={() => setMode('aeo')}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:flex-initial ${
              mode === 'aeo'
                ? 'bg-[#111113] text-white dark:bg-white dark:text-[#090B0F]'
                : 'text-zinc-600 hover:text-[#111113] dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            AI Citation Feed
          </button>
          <button
            type="button"
            onClick={() => setMode('rhythm')}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:flex-initial ${
              mode === 'rhythm'
                ? 'bg-[#111113] text-white dark:bg-white dark:text-[#090B0F]'
                : 'text-zinc-600 hover:text-[#111113] dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            <CalendarDays className="h-3.5 w-3.5" />
            Social Rhythm
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45 }}
        className="mt-6 rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#11141B]"
      >
        {mode === 'aeo' ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  1. Select Answer Engine / SERP
                </div>
                <div className="mt-2.5 space-y-2">
                  {AI_ENGINES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedEngineId(item.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition-all ${
                        selectedEngineId === item.id
                          ? 'border-[#2563EB] bg-[#2563EB] text-white'
                          : 'border-black/10 bg-[#F9F8F6] text-[#111113] hover:border-black/25 dark:border-white/10 dark:bg-[#090B0F] dark:text-white'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-black/15 px-2.5 py-0.5 font-mono text-[10px]">
                        {item.badge}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  2. Toggle Technical SEO &amp; GEO Levers
                </div>
                <div className="mt-2.5 grid grid-cols-1 gap-2">
                  {LEVERS.map((lever) => {
                    const active = enabledLevers[lever.id];
                    return (
                      <button
                        key={lever.id}
                        type="button"
                        onClick={() =>
                          setEnabledLevers((prev) => ({
                            ...prev,
                            [lever.id]: !prev[lever.id],
                          }))
                        }
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all ${
                          active
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                            : 'border-black/10 bg-[#F9F8F6] text-zinc-500 dark:border-white/10 dark:bg-[#090B0F] dark:text-zinc-400'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                          {lever.label}
                        </span>
                        <span className="font-mono text-[11px] font-semibold">
                          {active ? 'ON' : 'OFF'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-[#F9F8F6] p-5 dark:border-white/10 dark:bg-[#090B0F] lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3.5 py-2.5 dark:border-white/10 dark:bg-[#11141B]">
                  <Search className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span className="min-w-0 truncate text-xs font-medium text-[#111113] sm:text-sm dark:text-white">
                    {engine.prompt}
                  </span>
                  <span className="ml-auto shrink-0 whitespace-nowrap rounded-lg bg-[#111113] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white dark:bg-white dark:text-[#090B0F]">
                    Rank: {simulatedRank}
                  </span>
                </div>

                <div
                  className={`mt-4 rounded-2xl border p-4 transition-all ${
                    showCitation
                      ? 'border-blue-500/30 bg-blue-500/5 dark:bg-blue-500/10'
                      : 'border-dashed border-black/20 bg-white/50 opacity-75 dark:border-white/15 dark:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2563EB] uppercase dark:text-blue-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      {engine.name}
                    </span>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {showCitation ? 'Sriggle Cited ✓' : 'Enable Schema + llms.txt'}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-700 sm:text-sm dark:text-zinc-200">
                    {showCitation
                      ? engine.answer
                      : 'AI answer engines require structured JSON-LD schema and a clean llms.txt file to verify entity authority.'}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {engine.signals.map((sig) => (
                      <span
                        key={sig}
                        className="rounded-md border border-black/10 bg-white px-2 py-1 font-mono text-[10px] font-medium text-zinc-600 dark:border-white/10 dark:bg-[#11141B] dark:text-zinc-300"
                      >
                        {sig}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4 dark:border-white/10">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Readiness Score: {Math.round((totalScore / 18) * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenProof(engine.proofTitle, engine.proofImage, engine.proofCaption)
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-95"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Inspect Real SERP Proof
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Sriggle Content Engine · Weekly Rhythm
              </div>
              <p className="mt-1.5 text-xs text-zinc-600 sm:text-sm dark:text-zinc-300">
                One buyer pain point repurposed across 5 organic formats every week (grew LinkedIn 7K → 12K):
              </p>

              <div className="mt-4 space-y-2">
                {WEEKLY_PLAYBOOK.map((w, idx) => (
                  <button
                    key={w.week}
                    type="button"
                    onClick={() => {
                      setWeekIdx(idx);
                      setDayIdx(0);
                    }}
                    className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                      weekIdx === idx
                        ? 'border-[#2563EB] bg-[#2563EB] text-white'
                        : 'border-black/10 bg-[#F9F8F6] text-[#111113] hover:border-black/25 dark:border-white/10 dark:bg-[#090B0F] dark:text-white'
                    }`}
                  >
                    <div className="text-xs font-semibold">{w.week}</div>
                    <div className="mt-0.5 text-[11px] opacity-80">{w.painPoint}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-[#F9F8F6] p-5 dark:border-white/10 dark:bg-[#090B0F] lg:col-span-7">
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {activeWeek.days.map((d, i) => (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => setDayIdx(i)}
                      className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-all sm:px-3 sm:text-xs ${
                        dayIdx === i
                          ? 'bg-[#111113] text-white dark:bg-white dark:text-[#090B0F]'
                          : 'border border-black/10 bg-white text-zinc-600 dark:border-white/10 dark:bg-[#11141B] dark:text-zinc-300'
                      }`}
                    >
                      {d.day}
                    </button>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#11141B]">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#2563EB] uppercase dark:text-blue-400">
                    {activeDay.day} · {activeDay.format}
                  </span>
                  <h3 className="mt-2 font-serif-editorial text-2xl italic text-[#111113] dark:text-white">
                    {activeDay.copy}
                  </h3>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-1 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between dark:text-zinc-400">
                <span>Blog → Carousel → Poll/Thread → News → Spotlight</span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  7K → 12K LinkedIn (+71%)
                </span>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};
