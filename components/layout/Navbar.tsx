'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { EASE_EXPO } from '@/lib/motion';
import { useTheme } from '@/components/ui/ThemeProvider';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE_EXPO }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-10 h-14 flex items-center justify-between transition-colors duration-500 ${
          scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-[var(--border)]' : ''
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display font-bold text-sm tracking-[0.2em] uppercase text-text hover:text-accent transition-colors"
        >
          RS
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {['About', 'Work', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="text-xs font-mono tracking-widest uppercase text-muted hover:text-text transition-colors link-underline"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Right side: status + theme + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-muted">
            <span className="dot-accent" />
            Available
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="w-8 h-8 flex items-center justify-center text-muted hover:text-text transition-colors border border-[var(--border)] hover:border-accent"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun size={14} />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon size={14} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href="mailto:raj18p1723@gmail.com"
            className="text-xs font-mono tracking-widest uppercase px-4 py-2 border border-[var(--border)] text-text hover:border-accent hover:text-accent transition-all"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile: theme toggle + menu */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="text-muted hover:text-text transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-xs font-mono tracking-widest uppercase text-muted hover:text-text transition-colors"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: EASE_EXPO }}
            className="fixed inset-0 z-40 bg-bg flex flex-col items-start justify-end p-8 pb-16 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {['About', 'Work', 'Contact'].map((item, i) => (
                <motion.button
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, ease: EASE_EXPO }}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-4xl font-display font-bold text-text hover:text-accent transition-colors text-left"
                >
                  {item}
                </motion.button>
              ))}
              <a
                href="mailto:raj18p1723@gmail.com"
                className="mt-4 text-sm font-mono text-muted hover:text-accent transition-colors"
              >
                raj18p1723@gmail.com
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
