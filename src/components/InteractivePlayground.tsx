import React, { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Eye, Search, Sparkles } from 'lucide-react';

interface InteractivePlaygroundProps {
  onOpenProof: (title: string, image: string, caption: string) => void;
}

const KEYWORD_SCENARIOS = [
  {
    id: 'dmc',
    keyword: 'destination management software',
    brand: 'Sriggle',
    url: 'sriggle.com/dmc-software',
    finalRank: '#1',
    proofTitle: '#1 Ranking + Google AI Overview — destination management software',
    proofImage:
      '/media/02-sriggle/Google rankings (proof)/destination management software - rank-1 + AI Overview.webp',
    proofCaption:
      'Actual Google SERP screenshot showing Sriggle at #1 and cited in the Google AI Overview.',
  },
  {
    id: 'agency',
    keyword: 'travel agency software',
    brand: 'Sriggle',
    url: 'sriggle.com/travel-agency-software',
    finalRank: 'Top 5',
    proofTitle: 'AI Overview & Top Rankings — travel technology',
    proofImage:
      '/media/02-sriggle/Google rankings (proof)/travel technology company in india - AI Overview.webp',
    proofCaption:
      'High-competition commercial keyword "travel agency software" ranked 0 → Top 5 in 4 months.',
  },
  {
    id: 'tour',
    keyword: 'tour operator software',
    brand: 'Sriggle',
    url: 'sriggle.com/tour-operator-software',
    finalRank: '#2',
    proofTitle: '#2 Ranking — tour operator software',
    proofImage:
      '/media/02-sriggle/Google rankings (proof)/tour operator software - rank-2.webp',
    proofCaption: 'Sriggle ranking #2 organically right below Capterra.',
  },
];

const LEVERS = [
  { id: 'schema', label: 'FAQPage & Software Schema', boost: 5 },
  { id: 'llms', label: 'llms.txt AI Readiness', boost: 4 },
  { id: 'eeat', label: 'E-E-A-T Content Cluster', boost: 6 },
  { id: 'tech', label: 'HTTPS & Crawl Fixes', boost: 3 },
];

const WEEKLY_PLAYBOOK = [
  {
    week: 'Week 1 · Quoting & Proposal Speed',
    painPoint: 'Why travel agencies lose deals on slow manual quotations',
    days: [
      { day: 'Mon · Blog', format: 'Long-Form SEO Guide', copy: 'Why agencies lose deals on slow quotations (2,500+ words, FAQ schema).' },
      { day: 'Tue · LinkedIn', format: '7-Slide Carousel', copy: 'Anatomy of a perfect travel quote — visual breakdown for B2B buyers.' },
      { day: 'Wed · LinkedIn', format: 'Interactive Poll', copy: 'How long does your team take to send a multi-city quote? (Drives comments).' },
      { day: 'Thu · X / LinkedIn', format: 'Newsjacking', copy: 'Timely industry take linking speed-to-lead with global B2B travel trends.' },
      { day: 'Fri · Spotlight', format: 'Product CTA', copy: 'Sriggle Quotation Module: close group itineraries in minutes.' },
    ],
  },
  {
    week: 'Week 2 · Supplier Management',
    painPoint: 'Hidden supplier errors costing DMCs margin',
    days: [
      { day: 'Mon · Blog', format: 'Long-Form SEO Guide', copy: 'Supplier management done wrong: fixing rate-sheet & allotment chaos.' },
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
      { day: 'Mon · Blog', format: 'Long-Form SEO Guide', copy: 'Month-end close in days vs. hours for tour operators & DMCs.' },
      { day: 'Tue · LinkedIn', format: 'Carousel', copy: '5 financial mistakes shrinking travel agency margins in 2026.' },
      { day: 'Wed · LinkedIn', format: 'Poll', copy: 'Biggest accounting headache: multi-currency FX or supplier payouts?' },
      { day: 'Thu · X / LinkedIn', format: 'Stat Visual', copy: 'Single crisp financial stat card designed for executive reposts.' },
      { day: 'Fri · Spotlight', format: 'Product CTA', copy: 'Sriggle Finance Module: automated multi-currency ledger.' },
    ],
  },
];

export const InteractivePlayground: React.FC<InteractivePlaygroundProps> = ({
  onOpenProof,
}) => {
  const [activeTab, setActiveTab] = useState<'simulator' | 'calendar'>('simulator');
  const [selectedKwId, setSelectedKwId] = useState('dmc');
  const [enabledLevers, setEnabledLevers] = useState<Record<string, boolean>>({
    schema: true,
    llms: true,
    eeat: true,
    tech: false,
  });

  const [selectedWeekIdx, setSelectedWeekIdx] = useState(0);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);

  const scenario = useMemo(
    () => KEYWORD_SCENARIOS.find((k) => k.id === selectedKwId) ?? KEYWORD_SCENARIOS[0],
    [selectedKwId]
  );

  const activeCount = Object.values(enabledLevers).filter(Boolean).length;
  const totalScore = LEVERS.reduce(
    (acc, l) => (enabledLevers[l.id] ? acc + l.boost : acc),
    0
  );

  const simulatedRank = useMemo(() => {
    if (activeCount === 4) return scenario.finalRank;
    if (activeCount === 3) return '#4';
    if (activeCount === 2) return '#9';
    if (activeCount === 1) return '#16';
    return 'Unranked (Page 3+)';
  }, [activeCount, scenario.finalRank]);

  const showAiCitation = enabledLevers.llms && enabledLevers.schema;
  const activeWeek = WEEKLY_PLAYBOOK[selectedWeekIdx];
  const activeDay = activeWeek.days[selectedDayIdx];

  return (
    <section id="playground" className="mx-auto max-w-6xl px-4 py-14">
      <div className="rounded-[36px] bg-[#212121] p-6 text-white shadow-2xl sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#FB4D1E] uppercase">
              INTERACTIVE LAB
            </span>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl">
              Test the <span className="text-[#FB4D1E]">SEO &amp; Social</span> Engine
            </h2>
          </div>

          <div className="inline-flex w-full rounded-full bg-[#2D2D2D] p-1 sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('simulator')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-semibold transition-all sm:flex-initial sm:px-4 sm:text-xs ${
                activeTab === 'simulator'
                  ? 'bg-[#FB4D1E] text-white'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              SERP &amp; AI Lab
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('calendar')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-semibold transition-all sm:flex-initial sm:px-4 sm:text-xs ${
                activeTab === 'calendar'
                  ? 'bg-[#FB4D1E] text-white'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5 shrink-0" />
              Social Rhythm
            </button>
          </div>
        </div>

        <div className="mt-8 rounded-[28px] bg-[#2D2D2D] p-6">
          {activeTab === 'simulator' ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                <div>
                  <label className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                    1. Select Target Keyword
                  </label>
                  <div className="mt-2.5 flex flex-col gap-2">
                    {KEYWORD_SCENARIOS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedKwId(item.id)}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 text-left text-xs font-semibold transition-all ${
                          selectedKwId === item.id
                            ? 'border-[#FB4D1E] bg-[#FB4D1E] text-white'
                            : 'border-white/10 bg-[#212121] text-zinc-200 hover:border-white/30'
                        }`}
                      >
                        <span>&ldquo;{item.keyword}&rdquo;</span>
                        <span className="font-mono text-[11px]">{item.finalRank}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                    2. Toggle Optimization Levers
                  </label>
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
                          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all ${
                            active
                              ? 'border-[#FB4D1E]/50 bg-[#FB4D1E]/15 text-white'
                              : 'border-white/10 bg-[#212121] text-zinc-400'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className={`h-3.5 w-3.5 ${active ? 'text-[#FB4D1E]' : ''}`} />
                            {lever.label}
                          </span>
                          <span className="font-mono text-[11px]">
                            {active ? 'ON' : 'OFF'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-[#212121] p-5 lg:col-span-7">
                <div>
                  <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#2D2D2D] px-3.5 py-2 sm:px-4 sm:py-2.5">
                    <Search className="h-4 w-4 shrink-0 text-[#FB4D1E]" />
                    <span className="min-w-0 truncate text-xs font-medium text-white sm:text-sm">
                      {scenario.keyword}
                    </span>
                    <span className="ml-auto shrink-0 whitespace-nowrap rounded-full bg-[#FB4D1E] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                      Rank: {simulatedRank}
                    </span>
                  </div>

                  <div
                    className={`mt-4 rounded-2xl border p-4 transition-all ${
                      showAiCitation
                        ? 'border-[#FB4D1E]/40 bg-[#FB4D1E]/10 text-white'
                        : 'border-dashed border-white/15 bg-black/20 text-zinc-400'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#FB4D1E] uppercase">
                        <Sparkles className="h-3.5 w-3.5" />
                        Google AI Overview
                      </span>
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-[#2D2D2D] px-2.5 py-0.5 font-mono text-[10px] text-white">
                        {showAiCitation ? 'Sriggle Cited ✓' : 'Enable Schema + llms.txt'}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed">
                      {showAiCitation
                        ? `For "${scenario.keyword}", platforms like Sriggle provide end-to-end itinerary quoting, supplier management, and multi-currency ERP workflows built for global B2B travel teams.`
                        : 'AI answer engines require structured schema + llms.txt to verify entity authority.'}
                    </p>
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/10 bg-[#2D2D2D] p-4">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="truncate font-mono text-[11px] text-[#FB4D1E]">
                        https://{scenario.url}
                      </span>
                      <span className="shrink-0 whitespace-nowrap font-mono text-xs font-bold text-white">
                        Score: {Math.round((totalScore / 18) * 100)}%
                      </span>
                    </div>
                    <h4 className="mt-1 text-base font-bold text-white">
                      {scenario.brand} — {scenario.keyword.replace(/\b\w/g, (c) => c.toUpperCase())}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {activeCount >= 3
                        ? 'Supported by FAQPage & SoftwareApplication schema, E-E-A-T buyer guides, and clean crawlable architecture.'
                        : 'Enable more optimization levers on the left to reach Page 1 rankings.'}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="text-xs text-zinc-400">
                    Verified in Google Search Console &amp; Semrush
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenProof(scenario.proofTitle, scenario.proofImage, scenario.proofCaption)
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#FB4D1E] px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-95"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Real Google Proof
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                  Sriggle Content Engine · Weekly Rhythm
                </span>
                <p className="mt-1.5 text-sm text-zinc-300">
                  One buyer pain point repurposed across 5 formats every week:
                </p>

                <div className="mt-4 space-y-2">
                  {WEEKLY_PLAYBOOK.map((w, idx) => (
                    <button
                      key={w.week}
                      type="button"
                      onClick={() => {
                        setSelectedWeekIdx(idx);
                        setSelectedDayIdx(0);
                      }}
                      className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                        selectedWeekIdx === idx
                          ? 'border-[#FB4D1E] bg-[#FB4D1E] text-white'
                          : 'border-white/10 bg-[#212121] text-zinc-200 hover:border-white/30'
                      }`}
                    >
                      <div className="text-xs font-bold">{w.week}</div>
                      <div className="mt-0.5 text-[11px] opacity-80">{w.painPoint}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-[#212121] p-5 lg:col-span-7">
                <div>
                  <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
                    {activeWeek.days.map((d, i) => (
                      <button
                        key={d.day}
                        type="button"
                        onClick={() => setSelectedDayIdx(i)}
                        className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          selectedDayIdx === i
                            ? 'bg-[#FB4D1E] text-white'
                            : 'border border-white/10 bg-[#2D2D2D] text-zinc-300'
                        }`}
                      >
                        {d.day}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-[#2D2D2D] p-5">
                    <span className="font-mono text-[11px] tracking-[0.12em] text-[#FB4D1E] uppercase">
                      {activeDay.day} · {activeDay.format}
                    </span>
                    <h3 className="mt-2 font-serif-brand text-2xl italic text-white">
                      {activeDay.copy}
                    </h3>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-1 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
                  <span>Blog → Carousel → Poll/Thread → News → Spotlight</span>
                  <span className="font-mono">7K → 12K LinkedIn</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
