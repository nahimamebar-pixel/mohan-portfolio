import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
} from 'lucide-react';
import type { CarouselDeck, CaseStudy, VideoPiece } from '../data/portfolioData';

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
  onOpenProof: (title: string, image: string, caption: string) => void;
}

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({
  study,
  onClose,
  onOpenProof,
}) => {
  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative h-full w-full max-w-2xl overflow-y-auto bg-white p-6 shadow-2xl dark:bg-zinc-950 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 -mx-6 -mt-6 mb-4 flex items-center justify-between border-b border-zinc-200/80 bg-white/95 px-6 py-3.5 backdrop-blur-md sm:-mx-8 sm:-mt-8 sm:px-8 dark:border-zinc-800 dark:bg-zinc-950/95">
          <span
            className="inline-block rounded-full px-3 py-1 font-mono text-[11px] font-bold text-white"
            style={{ backgroundColor: study.accentColor }}
          >
            {study.company} · {study.industry}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition-transform hover:scale-105 active:scale-95 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            {study.headline}
          </h2>
          <p className="mt-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            {study.role} · {study.period} · Channels: {study.channels.join(', ')}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {study.keyResults.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="font-mono text-lg font-extrabold text-zinc-950 dark:text-white">
                {kpi.value}
              </div>
              <div className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-300">
                {kpi.label}
              </div>
              {kpi.sublabel && (
                <div className="text-[10px] text-zinc-400">{kpi.sublabel}</div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <div>
            <h3 className="text-xs font-bold tracking-wider text-zinc-950 uppercase dark:text-white">
              The Challenge
            </h3>
            <p className="mt-1.5">{study.challenge}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-zinc-950 uppercase dark:text-white">
              My Role
            </h3>
            <p className="mt-1.5">{study.myRole}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-zinc-950 uppercase dark:text-white">
              What I Executed
            </h3>
            <div className="mt-2.5 space-y-2.5">
              {study.whatIDid.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/70"
                >
                  <div className="font-bold text-zinc-950 dark:text-white">
                    {i + 1}. {step.title}
                  </div>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {study.semrushTable && (
            <div>
              <h3 className="text-xs font-bold tracking-wider text-zinc-950 uppercase dark:text-white">
                Semrush SEO Results (Jul 2023 → Jul 2024)
              </h3>
              <div className="mt-2 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                    <tr>
                      <th className="px-3.5 py-2.5 font-semibold">Metric</th>
                      <th className="px-3.5 py-2.5 font-semibold">Before</th>
                      <th className="px-3.5 py-2.5 font-semibold">After</th>
                      <th className="px-3.5 py-2.5 font-semibold">Change</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {study.semrushTable.map((row) => (
                      <tr key={row.metric}>
                        <td className="px-3.5 py-2.5 font-semibold text-zinc-900 dark:text-zinc-100">
                          {row.metric}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono">{row.before}</td>
                        <td className="px-3.5 py-2.5 font-mono font-bold text-zinc-950 dark:text-white">
                          {row.after}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          {row.change}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-xs font-bold tracking-wider text-zinc-950 uppercase dark:text-white">
              Verified Outcomes
            </h3>
            <ul className="mt-2 space-y-1.5">
              {study.outcomes.map((out) => (
                <li key={out} className="flex items-start gap-2 text-xs">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>

          {study.proofs.length > 0 && (
            <div>
              <h3 className="text-xs font-bold tracking-wider text-zinc-950 uppercase dark:text-white">
                Proof Screenshots (Click to Zoom)
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {study.proofs.map((proof) => (
                  <button
                    key={proof.title}
                    type="button"
                    onClick={() => onOpenProof(proof.title, proof.image, proof.caption)}
                    className="group overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 text-left transition-all hover:border-blue-500 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div className="relative aspect-video w-full overflow-hidden">
                      <img
                        src={proof.image}
                        alt={proof.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute right-2 bottom-2 rounded-full bg-black/70 p-1.5 text-white">
                        <ZoomIn className="h-3.5 w-3.5" />
                      </div>
                    </div>
                    <div className="p-2.5 text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      {proof.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface CarouselModalProps {
  deck: CarouselDeck | null;
  onClose: () => void;
}

export const CarouselModal: React.FC<CarouselModalProps> = ({ deck, onClose }) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    setSlideIdx(0);
  }, [deck]);

  useEffect(() => {
    if (!deck) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setSlideIdx((p) => Math.min(deck.slides.length - 1, p + 1));
      if (e.key === 'ArrowLeft') setSlideIdx((p) => Math.max(0, p - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck, onClose]);

  if (!deck) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-bold text-blue-400 uppercase">
              {deck.brand} · Slide {slideIdx + 1} of {deck.slides.length}
            </span>
            <h3 className="mt-0.5 text-base font-bold">{deck.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close deck"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-4 aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-900">
          <img
            src={deck.slides[slideIdx]}
            alt={`${deck.title} slide ${slideIdx + 1}`}
            className="h-full w-full object-contain"
          />

          <button
            type="button"
            disabled={slideIdx === 0}
            onClick={() => setSlideIdx((p) => Math.max(0, p - 1))}
            className="hidden sm:block absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white backdrop-blur transition hover:bg-black disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            disabled={slideIdx === deck.slides.length - 1}
            onClick={() => setSlideIdx((p) => Math.min(deck.slides.length - 1, p + 1))}
            className="hidden sm:block absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white backdrop-blur transition hover:bg-black disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={slideIdx === 0}
            onClick={() => setSlideIdx((p) => Math.max(0, p - 1))}
            aria-label="Previous slide"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-white disabled:opacity-30 sm:hidden"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex flex-1 items-center justify-center gap-1.5">
            {deck.slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === slideIdx ? 'w-6 bg-blue-500' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            disabled={slideIdx === deck.slides.length - 1}
            onClick={() => setSlideIdx((p) => Math.min(deck.slides.length - 1, p + 1))}
            aria-label="Next slide"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-white disabled:opacity-30 sm:hidden"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface VideoModalProps {
  video: VideoPiece | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-4 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-bold text-emerald-400 uppercase">
              {video.brand} · {video.category}
            </span>
            <h3 className="text-sm font-bold">{video.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <video
          src={video.videoUrl}
          poster={video.thumbnailUrl}
          controls
          autoPlay
          playsInline
          className="max-h-[70vh] w-full rounded-2xl bg-black"
        />

        <p className="mt-3 text-xs text-zinc-400">{video.note}</p>
      </div>
    </div>
  );
};

interface ImageLightboxProps {
  data: { title: string; image: string; caption: string } | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ data, onClose }) => {
  useEffect(() => {
    if (!data) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-4 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold">{data.title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <img
          src={data.image}
          alt={data.title}
          className="max-h-[75vh] w-full rounded-2xl bg-zinc-900 object-contain"
        />

        <p className="mt-3 text-xs text-zinc-400">{data.caption}</p>
      </div>
    </div>
  );
};
