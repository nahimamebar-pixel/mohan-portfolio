import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const ITEMS = [
  '#1 GOOGLE RANKINGS',
  'GOOGLE AI OVERVIEWS',
  '7X ORGANIC TRAFFIC',
  '2K → 50K LINKEDIN',
  'LLMS.TXT & SCHEMA',
  '2.5X INFLUENCER ROAS',
  'CLAUDE AI WORKFLOWS',
];

export const VelocityMarquee: React.FC = () => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 60, stiffness: 300 });
  const velocityFactor = useTransform(smoothVelocity, [-1500, 0, 1500], [-1.5, 0, 1.5], {
    clamp: true,
  });
  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * -4 * (delta / 1000);
    if (velocityFactor.get() < 0) directionFactor.current = -1;
    else if (velocityFactor.get() > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.abs(velocityFactor.get());
    let next = baseX.get() + moveBy;
    if (next <= -50) next = 0;
    if (next > 0) next = -50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="overflow-hidden border-y border-black/10 bg-[#0D0F14] py-4 text-white dark:border-white/10">
      <motion.div style={{ x }} className="flex w-max items-center gap-8 whitespace-nowrap">
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-6 font-mono text-xs font-semibold tracking-[0.18em] text-zinc-200 uppercase"
          >
            <span>{item}</span>
            <span className="text-blue-400">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};
