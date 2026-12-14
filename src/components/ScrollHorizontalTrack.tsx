import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ScrollHorizontalTrackProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  itemCount: number;
}

export const ScrollHorizontalTrack: React.FC<ScrollHorizontalTrackProps> = ({
  id,
  eyebrow,
  title,
  subtitle,
  headerRight,
  children,
  itemCount,
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  const [outerHeight, setOuterHeight] = useState<number | undefined>(undefined);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkMode = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsDesktop(window.innerWidth >= 768 && !reduced);
    };
    checkMode();
    window.addEventListener('resize', checkMode);
    return () => window.removeEventListener('resize', checkMode);
  }, []);

  useEffect(() => {
    if (!isDesktop) {
      setOuterHeight(undefined);
      setTranslateX(0);
      return;
    }

    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewWidth = viewportRef.current.clientWidth;
      const overflow = Math.max(0, trackWidth - viewWidth);
      setMaxTranslate(overflow);
      const runway = overflow > 0 ? overflow + window.innerHeight * 0.95 : undefined;
      setOuterHeight(runway);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isDesktop, itemCount]);

  useEffect(() => {
    if (!isDesktop || maxTranslate <= 0) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!outerRef.current) return;
        const rect = outerRef.current.getBoundingClientRect();
        const scrollable = outerRef.current.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const raw = -rect.top / scrollable;
        const clamped = Math.min(1, Math.max(0, raw));
        setProgress(clamped);
        setTranslateX(clamped * maxTranslate);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [isDesktop, maxTranslate]);

  const scrollStep = (direction: -1 | 1) => {
    if (!isDesktop && mobileScrollRef.current) {
      mobileScrollRef.current.scrollBy({
        left: direction * 320,
        behavior: 'smooth',
      });
      return;
    }
    if (!outerRef.current) return;
    const scrollable = outerRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const sectionTop = outerRef.current.getBoundingClientRect().top + window.scrollY;
    const targetProgress = Math.min(1, Math.max(0, progress + direction * 0.28));
    window.scrollTo({
      top: sectionTop + targetProgress * scrollable,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id={id}
      ref={outerRef}
      style={isDesktop && outerHeight ? { height: `${outerHeight}px` } : undefined}
      className="relative py-10 md:py-0"
    >
      <div
        className={
          isDesktop
            ? 'sticky top-16 flex flex-col justify-center overflow-x-clip py-6'
            : 'mx-auto max-w-6xl px-4'
        }
      >
        <div className="mx-auto w-full max-w-6xl px-0 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-blue-400">
                {eyebrow}
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-[#111113] sm:text-4xl dark:text-white">
                {title}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {headerRight}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollStep(-1)}
                  aria-label="Scroll left"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white text-[#111113] transition-all hover:bg-zinc-100 active:scale-90 dark:border-white/15 dark:bg-[#11141B] dark:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollStep(1)}
                  aria-label="Scroll right"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white transition-all hover:bg-[#1D4ED8] active:scale-90"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {isDesktop && maxTranslate > 0 && (
            <div className="mt-5 flex items-center gap-3">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-[#2563EB] transition-[width] duration-75"
                  style={{ width: `${Math.max(6, progress * 100)}%` }}
                />
              </div>
              <span className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Scroll down → swipes right to left
              </span>
            </div>
          )}
        </div>

        <div
          ref={isDesktop ? viewportRef : mobileScrollRef}
          className={
            isDesktop
              ? 'mt-5 w-full overflow-x-clip py-2'
              : 'no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4'
          }
        >
          <div
            ref={trackRef}
            style={
              isDesktop
                ? {
                    transform: `translate3d(-${translateX}px, 0, 0)`,
                    willChange: 'transform',
                  }
                : undefined
            }
            className={
              isDesktop
                ? 'flex w-max items-stretch gap-5 px-[max(1rem,calc((100vw-72rem)/2+1rem))]'
                : 'flex w-max items-stretch gap-4'
            }
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
};
