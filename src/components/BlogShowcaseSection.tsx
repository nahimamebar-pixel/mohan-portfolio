import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SEO_ARTICLES } from '../data/portfolioData';

export const BlogShowcaseSection: React.FC = () => {
  return (
    <section id="blogs" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-blue-400">
            SEO · AEO · GEO EDITORIAL
          </p>
          <h2 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-[#111113] sm:text-4xl dark:text-white">
            Featured Blog &amp; AI-Search Guides
          </h2>
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            Long-form commercial guides from Sriggle &amp; MVP guest-author articles from AYAN Insights (Mohit Bansal) built to rank #1 and earn AI Overview citations.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SEO_ARTICLES.map((art, idx) => (
          <motion.a
            key={art.keyword}
            href={art.url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2563EB]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#11141B]"
          >
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                <img
                  src={art.image}
                  alt={art.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg transition-transform group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#F9F8F6] px-2.5 py-1 text-[11px] font-semibold text-[#111113] dark:bg-[#090B0F] dark:text-zinc-200">
                    {art.brand}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#2563EB] dark:text-blue-400">
                    KW: {art.keyword}
                  </span>
                </div>

                <h3 className="mt-3 line-clamp-2 text-base font-semibold leading-snug text-[#111113] dark:text-white">
                  {art.title}
                </h3>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                  {art.highlights}
                </p>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};
