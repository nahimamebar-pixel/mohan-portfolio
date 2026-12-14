import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, Play, Sparkles } from 'lucide-react';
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

  // When pointer is inside the rail, wheel down/up smoothly scrolls horizontally right-to-left;
  // outside the rail, normal vertical page scroll applies.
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

  const tabs: { id: VaultTab; label: string; count: number }[] = [
    { id: 'carousels', label: 'LinkedIn Decks', count: CAROUSEL_DECKS.length },
    { id: 'videos', label: 'Reels & Influencers', count: VIDEO_PIECES.length },
    { id: 'posts', label: 'Social Creatives', count: SOCIAL_POSTS.length },
  ];

  const slideRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section id="creative-vault" className="mx-auto max-w-6xl px-4 py-14">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#FB4D1E] uppercase">
            CREATIVE VAULT
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#1F1F1F] sm:text-4xl dark:text-white">
            Shipped Carousels, Reels &amp; Brand Posts
          </h2>
          <p className="mt-1.5 text-sm text-[#555555] dark:text-zinc-400">
            Switch tabs to inspect real B2B LinkedIn decks, 2.5x ROAS influencer reels, and social creatives.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-black/10 bg-[#F2F2F2] p-1 dark:border-white/15 dark:bg-[#1E1E1E]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  if (railRef.current) railRef.current.scrollLeft = 0;
                }}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all active:scale-95 sm:px-3.5 sm:text-xs ${
                  activeTab === tab.id
                    ? 'bg-[#FB4D1E] !text-white'
                    : 'text-[#555555] hover:text-[#1F1F1F] dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={() => slideRail(-1)}
              aria-label="Scroll creative rail left"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2D2D2D] text-white transition-all hover:bg-[#1F1F1F] active:scale-90"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideRail(1)}
              aria-label="Scroll creative rail right"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FB4D1E] text-white transition-all hover:bg-[#e03e12] active:scale-90"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Compact Horizontal Swipe Rail with translucent edge fade + hover wheel scroll */}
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
              className="group flex w-[270px] shrink-0 snap-start cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border border-black/10 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:w-[290px] dark:border-white/12 dark:bg-[#1E1E1E]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F2F2F2] dark:bg-[#2D2D2D]">
                <img
                  src={deck.slides[0]}
                  alt={deck.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#212121]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  <Layers className="h-3 w-3 text-[#FB4D1E]" />
                  {deck.slides.length} Slides
                </div>
                <span className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FB4D1E] text-white shadow-lg transition-transform group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4">
                <span className="rounded-full bg-[#F2F2F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FB4D1E] uppercase dark:bg-[#2D2D2D]">
                  {deck.brand} · Carousel
                </span>
                <h3 className="mt-2 line-clamp-1 text-sm font-bold text-[#1F1F1F] dark:text-white">
                  {deck.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#666666] dark:text-zinc-400">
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
              className="group flex w-[260px] shrink-0 snap-start cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border border-black/10 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:w-[280px] dark:border-white/12 dark:bg-[#1E1E1E]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/35">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FB4D1E] text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </div>
                </div>
                {video.roasOrStat && (
                  <div className="absolute top-3 right-3 rounded-full bg-[#FB4D1E] px-2.5 py-1 text-[11px] font-bold text-white shadow">
                    {video.roasOrStat}
                  </div>
                )}
                <div className="absolute top-3 left-3 rounded-full bg-[#212121]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                  {video.category}
                </div>
              </div>
              <div className="p-4">
                <span className="rounded-full bg-[#F2F2F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FB4D1E] uppercase dark:bg-[#2D2D2D]">
                  {video.brand} · Reel
                </span>
                <h3 className="mt-2 line-clamp-1 text-sm font-bold text-[#1F1F1F] dark:text-white">
                  {video.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#666666] dark:text-zinc-400">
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
              className="group flex w-[260px] shrink-0 snap-start cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border border-black/10 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:w-[280px] dark:border-white/12 dark:bg-[#1E1E1E]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F2F2F2] dark:bg-[#2D2D2D]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#212121]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                  <Sparkles className="h-3 w-3 text-[#FB4D1E]" />
                  {post.category}
                </div>
                <span className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#212121] text-white shadow-lg transition-transform group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4">
                <span className="rounded-full bg-[#F2F2F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#555555] uppercase dark:bg-[#2D2D2D] dark:text-zinc-300">
                  {post.brand}
                </span>
                <h3 className="mt-2 line-clamp-1 text-sm font-bold text-[#1F1F1F] dark:text-white">
                  {post.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#666666] dark:text-zinc-400">
                  {post.whyItWorks}
                </p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};
