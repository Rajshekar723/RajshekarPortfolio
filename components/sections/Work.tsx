'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data';
import { Reveal, RevealFade } from '@/components/ui/Reveal';
import { EASE_EXPO } from '@/lib/motion';

const previewContent: Record<string, { lines: string[]; bg: string; accent: string }> = {
  kryptozon: {
    lines: [
      '$ npx hardhat compile',
      '> Compiled 3 Solidity files',
      '$ npx hardhat deploy --network mainnet',
      '> Kryptozon deployed: 0x4a2b...',
      '$ node server.js',
      '> Marketplace live on :3000',
    ],
    bg: 'linear-gradient(135deg, #1a0533 0%, #0a0a0a 100%)',
    accent: '#8B5CF6',
  },
  neuraldocs: {
    lines: [
      '$ python -m uvicorn main:app',
      '> Loading embedding model...',
      '> FAISS index ready (12k vectors)',
      '> FastAPI running on :8000',
      'POST /query { "q": "summarize" }',
      '< "answer": "Based on section..."',
    ],
    bg: 'linear-gradient(135deg, #002a1a 0%, #0a0a0a 100%)',
    accent: '#10B981',
  },
  solidauth: {
    lines: [
      '$ dotnet run --project API',
      '> Clean Architecture: loaded',
      '> JWT service: active',
      '> Redis cache: connected',
      '> EF migrations: applied',
      '> Listening on :5001 ✓',
    ],
    bg: 'linear-gradient(135deg, #2a1500 0%, #0a0a0a 100%)',
    accent: '#F59E0B',
  },
  cloudpulse: {
    lines: [
      '$ kubectl get pods -n production',
      '> 24/24 running ✓  0 errors',
      '$ az monitor metrics list',
      '> CPU avg: 34%  Mem: 61%',
      '> SignalR: 847 connections',
      '> Anomaly threshold: clear ✓',
    ],
    bg: 'linear-gradient(135deg, #001a2a 0%, #0a0a0a 100%)',
    accent: '#0EA5E9',
  },
};

function ProjectPreview({ id, visible }: { id: string; visible: boolean }) {
  const preview = previewContent[id];
  if (!preview) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.25, ease: EASE_EXPO }}
          className="fixed right-10 top-1/2 -translate-y-1/2 z-30 w-72 rounded-none overflow-hidden pointer-events-none hidden xl:block"
          style={{ border: `1px solid ${preview.accent}30` }}
        >
          {/* Preview header */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ background: `${preview.accent}15`, borderBottom: `1px solid ${preview.accent}20` }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: preview.accent }} />
            <span className="text-xs font-mono" style={{ color: preview.accent }}>
              terminal
            </span>
          </div>
          {/* Terminal lines */}
          <div className="p-4 font-mono text-xs space-y-1.5" style={{ background: preview.bg }}>
            {preview.lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, ease: EASE_EXPO }}
                className={
                  line.startsWith('$')
                    ? 'text-text/90'
                    : line.startsWith('>')
                    ? 'text-text/50'
                    : line.startsWith('<')
                    ? 'text-accent/80'
                    : 'text-text/70'
                }
              >
                {line}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Work() {
  const [hovered, setHovered] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="work" className="section-pad border-t border-[var(--border)]">
      <div className="container-xl px-6 md:px-10" ref={containerRef}>

        {/* Section label */}
        <RevealFade delay={0}>
          <div className="flex items-center gap-4 mb-16">
            <span className="section-num">03</span>
            <div className="h-px flex-1 max-w-16 bg-[var(--border)]" />
            <span className="text-xs font-mono text-muted uppercase tracking-widest">Selected Work</span>
          </div>
        </RevealFade>

        {/* Column headers */}
        <RevealFade>
          <div className="hidden md:grid grid-cols-[40px_1fr_140px_80px_40px] gap-4 pb-3 border-b border-[var(--border)] mb-0">
            {['No.', 'Project', 'Category', 'Year', ''].map((h) => (
              <span key={h} className="text-[10px] font-mono text-dim uppercase tracking-widest">{h}</span>
            ))}
          </div>
        </RevealFade>

        {/* Project rows */}
        <div>
          {projects.map((project, i) => (
            <RevealFade key={project.id} delay={i * 0.08}>
              <motion.div
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
                data-cursor-grow
                className={`group relative border-b border-[var(--border)] transition-all duration-200 ${
                  hovered === project.id ? 'bg-accent' : 'bg-transparent hover:bg-surface/60'
                }`}
              >
                <div className="grid grid-cols-[40px_1fr] md:grid-cols-[40px_1fr_140px_80px_40px] gap-4 items-center py-6 px-2 -mx-2">

                  {/* Number */}
                  <span
                    className={`text-xs font-mono transition-colors ${
                      hovered === project.id ? 'text-bg/50' : 'text-dim'
                    }`}
                  >
                    0{i + 1}
                  </span>

                  {/* Title + description */}
                  <div>
                    <div className="overflow-hidden">
                      <h3
                        className={`font-display font-bold uppercase tracking-tight leading-none transition-colors ${
                          hovered === project.id ? 'text-bg' : 'text-text'
                        }`}
                        style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)' }}
                      >
                        {project.title}
                      </h3>
                    </div>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed max-w-lg transition-colors ${
                        hovered === project.id ? 'text-bg/60' : 'text-muted'
                      }`}
                    >
                      {project.description}
                    </p>
                    {/* Tech pills on mobile */}
                    <div className="flex flex-wrap gap-1.5 mt-2 md:hidden">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className={`text-[10px] font-mono px-2 py-0.5 border uppercase tracking-wide transition-colors ${
                            hovered === project.id
                              ? 'border-bg/20 text-bg/60'
                              : 'border-[var(--border)] text-muted'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Category */}
                  <span
                    className={`hidden md:block text-xs font-mono uppercase tracking-widest transition-colors ${
                      hovered === project.id ? 'text-bg/60' : 'text-muted'
                    }`}
                  >
                    {project.category}
                  </span>

                  {/* Year */}
                  <span
                    className={`hidden md:block text-xs font-mono transition-colors ${
                      hovered === project.id ? 'text-bg/50' : 'text-dim'
                    }`}
                  >
                    {project.year}
                  </span>

                  {/* Arrow */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`flex items-center justify-center w-8 h-8 border transition-all ${
                      hovered === project.id
                        ? 'border-bg/30 text-bg'
                        : 'border-[var(--border)] text-muted hover:border-accent hover:text-accent'
                    }`}
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.div>

              {/* Hover preview (desktop fixed) */}
              <ProjectPreview id={project.id} visible={hovered === project.id} />
            </RevealFade>
          ))}
        </div>

        {/* CTA */}
        <RevealFade delay={0.4}>
          <div className="mt-12 flex items-center gap-4">
            <a
              href="https://github.com/Rajshekar723"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-mono text-muted hover:text-accent transition-colors group"
            >
              <span className="link-underline">View all on GitHub</span>
              <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </RevealFade>
      </div>
    </section>
  );
}
