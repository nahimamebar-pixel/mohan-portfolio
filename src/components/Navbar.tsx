import React, { useState } from 'react';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'AI Citation Lab', href: '#aeo-lab' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Creative Vault', href: '#creative-vault' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Experience', href: '#experience' },
];

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/8 bg-[#F9F8F6]/85 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#090B0F]/85">
      <motion.nav
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6"
      >
        <a href="#overview" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#111113] font-mono text-xs font-bold text-white dark:bg-white dark:text-[#090B0F]">
            MY
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 text-sm font-semibold tracking-tight text-[#111113] dark:text-white">
              {PROFILE.name}
              <span
                className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"
                title="Open to Full-Time Roles"
              />
            </div>
            <p className="whitespace-nowrap text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              SEO · AEO · GEO Lead
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-black/5 hover:text-[#111113] dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-8 items-center gap-1.5 rounded-lg border border-black/10 bg-white px-2.5 text-xs font-medium text-[#111113] transition-all hover:border-black/25 active:scale-95 dark:border-white/15 dark:bg-[#11141B] dark:text-white"
          >
            {isDark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-blue-600" />}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#1D4ED8] active:scale-95"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-white text-[#111113] lg:hidden dark:border-white/15 dark:bg-[#11141B] dark:text-white"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {menuOpen && (
        <div className="border-t border-black/8 bg-white px-4 py-3 lg:hidden dark:border-white/10 dark:bg-[#11141B]">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-black/8 bg-[#F9F8F6] px-3 py-2.5 text-center text-xs font-semibold text-[#111113] dark:border-white/10 dark:bg-[#090B0F] dark:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-[#2563EB] px-3 py-2.5 text-center text-xs font-semibold text-white"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
