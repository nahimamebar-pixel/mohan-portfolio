import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const MOBILE_LINKS = [
  { label: 'Home', href: '#overview' },
  { label: 'Competencies', href: '#competencies' },
  { label: 'Experience', href: '#experience' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Creative', href: '#creative-vault' },
  { label: 'Rank Lab', href: '#playground' },
];

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-3 z-40 mx-auto max-w-6xl px-4">
      <motion.nav
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        className="flex items-center justify-between gap-2 rounded-full bg-[#0D0D0D] px-3 py-2 text-white shadow-xl shadow-black/15 dark:border dark:border-white/15 dark:bg-[#161616]"
      >
        {/* Left Links (Desktop) */}
        <div className="hidden items-center gap-1 md:flex">
          <a
            href="#overview"
            className="rounded-full bg-[#FB4D1E] px-4 py-1.5 text-xs font-semibold text-white transition-transform active:scale-95"
          >
            Home
          </a>
          <a
            href="#competencies"
            className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Competencies
          </a>
          <a
            href="#experience"
            className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Experience
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2D2D2D] text-white md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>

        {/* Center Brand Mark */}
        <a href="#overview" className="flex items-center gap-2 px-1">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FB4D1E] font-serif-brand text-base font-bold text-white">
            m
          </span>
          <span className="font-serif-brand text-lg font-bold tracking-tight text-white">
            {PROFILE.name.split(' ')[0]}
          </span>
        </a>

        {/* Right Links + Theme Toggle */}
        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1 md:flex">
            <a
              href="#case-studies"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
            >
              Case Studies
            </a>
            <a
              href="#creative-vault"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
            >
              Creative
            </a>
            <a
              href="#playground"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
            >
              Rank Lab
            </a>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-8 items-center gap-1.5 rounded-full bg-[#2D2D2D] px-2.5 sm:px-3 text-xs font-medium text-zinc-200 transition-colors hover:bg-[#383838] active:scale-95"
          >
            {isDark ? <Sun className="h-3.5 w-3.5 text-[#FB4D1E]" /> : <Moon className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center rounded-full bg-white px-3 sm:px-3.5 text-xs font-semibold text-[#0D0D0D] transition-transform hover:scale-105 active:scale-95"
          >
            Resume
          </a>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-3xl border border-white/15 bg-[#0D0D0D]/95 p-3 text-white shadow-2xl backdrop-blur-xl md:hidden">
          {MOBILE_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl bg-[#1E1E1E] px-3.5 py-2.5 text-center text-xs font-semibold text-zinc-200 transition-colors hover:bg-[#FB4D1E] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
