import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, Play } from 'lucide-react';
import {
  CAROUSEL_DECKS,
  SOCIAL_POSTS,
  VIDEO_PIECES,
  type CarouselDeck,
  type SocialPost,
  type VideoPiece,
} from '../data/portfolioData';

type VaultTab = 'carousels' | 'videos' | 'posts';

interface CreativeVaultSectionProps {
  onOpenCarousel: (deck: CarouselDeck) => void;
  onOpenVideo: (video: VideoPiece) => void;
  onOpenImage: (title: string, image: string, caption: string) => void;
}

export const CreativeVaultSection: React.FC<CreativeVaultSectionProps> = ({
  onOpenCarousel,
  onOpenVideo,
  onOpenImage,
}) => {
  const [activeTab, setActiveTab] = useState<VaultTab>('carousels');
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      const atLeft = el.scrollLeft <= 0 && e.deltaY < 0;
      const atRight = el.scrollLeft >= maxScroll - 1 && e.deltaY > 0;
      if (atLeft || atRight) return;

      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [activeTab]);

  const tabs: { id: VaultTab; label: string; shortLabel: string; count: number }[] = [
    { id: 'carousels', label: 'LinkedIn Decks', shortLabel: 'Decks', count: CAROUSEL_DECKS.length },
    { id: 'videos', label: 'Reels & Influencers', shortLabel: 'Reels', count: VIDEO_PIECES.length },
    { id: 'posts', label: 'Social Creatives', shortLabel: 'Posts', count: SOCIAL_POSTS.length },
  ];

  const slideRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section id="creative-vault" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-blue-400">
            CREATIVE &amp; SOCIAL VAULT
          </p>
          <h2 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-[#111113] sm:text-4xl dark:text-white">
            Shipped Carousels, Reels &amp; Posts
          </h2>
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            Hover inside the rail to scroll horizontally right-to-left, or swipe on mobile.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="grid w-full grid-cols-3 gap-1 rounded-xl border border-black/10 bg-white p-1 sm:inline-flex sm:w-auto dark:border-white/15 dark:bg-[#11141B]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  if (railRef.current) railRef.current.scrollLeft = 0;
                }}
                className={`whitespace-nowrap rounded-lg px-2 py-2 text-center text-[11px] font-semibold transition-all active:scale-95 sm:px-3.5 sm:text-xs ${
                  activeTab === tab.id
                    ? 'bg-[#2563EB] !text-white'
                    : 'text-zinc-600 hover:text-[#111113] dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel} ({tab.count})</span>
                <span className="hidden sm:inline">{tab.label} ({tab.count})</span>
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={() => slideRail(-1)}
              aria-label="Scroll creative rail left"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white text-[#111113] transition-all hover:bg-zinc-100 active:scale-90 dark:border-white/15 dark:bg-[#11141B] dark:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideRail(1)}
              aria-label="Scroll creative rail right"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white transition-all hover:bg-[#1D4ED8] active:scale-90"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 3%, black 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 3%, black 92%, transparent 100%)',
        }}
        className="no-scrollbar mt-7 flex gap-5 overflow-x-auto px-4 pt-2 pb-5"
      >
        {activeTab === 'carousels' &&
          CAROUSEL_DECKS.map((deck) => (
            <div
              key={deck.id}
              onClick={() => onOpenCarousel(deck)}
              className="group flex w-[270px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:w-[290px] dark:border-white/10 dark:bg-[#11141B]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                <img
                  src={deck.slides[0]}
                  alt={deck.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  <Layers className="h-3 w-3 text-blue-400" />
                  {deck.slides.length} Slides
                </div>
                <span className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg transition-transform group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4">
                <span className="rounded-md bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2563EB] uppercase dark:text-blue-400">
                  {deck.brand} · Carousel
                </span>
                <h3 className="mt-2 line-clamp-1 text-sm font-semibold text-[#111113] dark:text-white">
                  {deck.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
                  {deck.angle}
                </p>
              </div>
            </div>
          ))}

        {activeTab === 'videos' &&
          VIDEO_PIECES.map((video) => (
            <div
              key={video.id}
              onClick={() => onOpenVideo(video)}
              className="group flex w-[260px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:w-[280px] dark:border-white/10 dark:bg-[#11141B]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/35">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </div>
                </div>
                {video.roasOrStat && (
                  <div className="absolute top-3 right-3 rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-white shadow">
                    {video.roasOrStat}
                  </div>
                )}
                <div className="absolute top-3 left-3 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                  {video.category}
                </div>
              </div>
              <div className="p-4">
                <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 uppercase dark:text-emerald-300">
                  {video.brand} · Reel
                </span>
                <h3 className="mt-2 line-clamp-1 text-sm font-semibold text-[#111113] dark:text-white">
                  {video.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
                  {video.note}
                </p>
              </div>
            </div>
          ))}

        {activeTab === 'posts' &&
          SOCIAL_POSTS.map((post: SocialPost) => (
            <div
              key={post.id}
              onClick={() => onOpenImage(post.title, post.image, post.whyItWorks)}
              className="group flex w-[260px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:w-[280px] dark:border-white/10 dark:bg-[#11141B]"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-zinc-100 p-2 dark:bg-zinc-900">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full rounded-2xl object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-black/5 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-600 uppercase dark:bg-white/10 dark:text-zinc-300">
                    {post.brand} · {post.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-blue-400" />
                </div>
                <h3 className="mt-2 line-clamp-1 text-sm font-semibold text-[#111113] dark:text-white">
                  {post.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
                  {post.whyItWorks}
                </p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};
