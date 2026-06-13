'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Zap } from 'lucide-react';
import { EASE_EXPO } from '@/lib/motion';

const NAME_LETTERS = ['R', 'A', 'J', 'S', 'H', 'E', 'K', 'A', 'R'];
const ROLES = [
  'DISTRIBUTED SYSTEMS',
  'CLOUD-NATIVE ARCHITECT',
  'MICROSERVICES EXPERT',
  '.NET CORE DEVELOPER',
  'AZURE AKS ENGINEER',
];
const METRICS = [
  { target: 30, suffix: '%', label: 'API Latency Cut' },
  { target: 40, suffix: '%', label: 'Debug Time Saved' },
  { target: 20, suffix: '%', label: 'Deploy Frequency' },
  { target: 2, suffix: '+', label: 'Yrs at Thomson Reuters' },
];

function CountUp({ target, suffix, startDelay }: { target: number; suffix: string; startDelay: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const steps = 40;
      const interval = 1000 / steps;
      let step = 0;
      const timer = setInterval(() => {
        step++;
        setCount(Math.round((target / steps) * step));
        if (step >= steps) clearInterval(timer);
      }, interval);
    }, startDelay);
    return () => window.clearTimeout(id);
  }, [target, startDelay]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between px-6 md:px-10 pt-28 pb-10 overflow-hidden hero-grid"
    >
      {/* Red radial glow backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 70%, rgba(229,52,42,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Scan line — sweeps top to bottom on load */}
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none z-10"
        style={{ background: 'var(--accent)', top: 0 }}
        initial={{ top: 0, opacity: 0.7 }}
        animate={{ top: '100%', opacity: 0 }}
        transition={{ duration: 1.4, delay: 0.05, ease: 'linear' }}
      />

      {/* Top-right: current position */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 1.4, ease: EASE_EXPO }}
        className="absolute top-28 right-6 md:right-10 text-right hidden md:block"
      >
        <div className="text-[10px] font-mono text-muted uppercase tracking-[0.2em] mb-1">Currently at</div>
        <div className="text-sm font-display font-bold text-text uppercase tracking-widest">Thomson Reuters</div>
        <div className="flex items-center justify-end gap-1 mt-1">
          <MapPin size={10} className="text-muted" />
          <span className="text-[10px] font-mono text-muted">Bengaluru · India</span>
        </div>
      </motion.div>

      {/* Center content */}
      <div className="flex-1 flex flex-col justify-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE_EXPO }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="dot-accent" />
          <span className="text-xs font-mono text-muted uppercase tracking-[0.2em]">Software Engineer</span>
          <span className="text-xs font-mono text-muted opacity-30">—</span>
          <Zap size={11} className="text-accent" />
          <span className="text-xs font-mono text-accent uppercase tracking-[0.15em]">100X Developer</span>
        </motion.div>

        {/* Giant name — letter by letter stagger */}
        <div className="flex" aria-label="Rajshekar" style={{ marginLeft: '-0.02em' }}>
          {NAME_LETTERS.map((letter, i) => (
            <div key={i} className="overflow-hidden" style={{ lineHeight: 0.9 }}>
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.38 + i * 0.055, ease: EASE_EXPO }}
                className="block font-display font-extrabold uppercase text-text"
                style={{
                  fontSize: 'clamp(3rem, 12vw, 13rem)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.02em',
                }}
              >
                {letter}
              </motion.span>
            </div>
          ))}
        </div>

        {/* Red underline — draws left to right after name */}
        <motion.div
          className="h-[3px] origin-left mt-3 mb-6"
          style={{ background: 'var(--accent)' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.75, delay: 1.05, ease: EASE_EXPO }}
        />

        {/* Typewriter role strip */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="h-px w-16 bg-[var(--border)]" />
          <div className="overflow-hidden h-6">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIdx}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE_EXPO }}
                className="block text-sm md:text-base font-display text-muted uppercase tracking-widest"
              >
                {ROLES[roleIdx]}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="text-muted opacity-30 text-sm">×</span>
          <span className="text-sm font-mono text-accent uppercase tracking-widest">Thomson Reuters</span>
          <div className="h-px w-16 bg-[var(--border)]" />
        </div>
      </div>

      {/* Bottom row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.5, ease: EASE_EXPO }}
        className="flex items-end justify-between mt-10"
      >
        {/* Count-up metrics */}
        <div className="hidden md:flex items-end gap-10">
          {METRICS.map((m, i) => (
            <div key={m.label}>
              <div className="text-2xl font-display font-bold text-accent tabular-nums">
                <CountUp target={m.target} suffix={m.suffix} startDelay={1600 + i * 120} />
              </div>
              <div className="text-[10px] font-mono text-muted mt-1 uppercase tracking-[0.1em]">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 ml-auto">
          <div className="relative h-12 w-px overflow-hidden" style={{ background: 'var(--border)' }}>
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{ height: '50%', background: 'var(--accent)' }}
              animate={{ y: ['0%', '200%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
          </div>
          <span className="text-[10px] font-mono text-muted uppercase tracking-[0.2em]">Scroll</span>
        </div>
      </motion.div>

      {/* Tech tags — bottom left, large screens */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-12 left-6 md:left-10 hidden lg:flex gap-2 flex-wrap max-w-xs"
      >
        {['DISTRIBUTED SYSTEMS', 'CLOUD-NATIVE', 'MICROSERVICES', '.NET CORE', 'AZURE AKS'].map((w, i) => (
          <span key={w} className="tag" style={{ opacity: 1 - i * 0.15 }}>
            {w}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
