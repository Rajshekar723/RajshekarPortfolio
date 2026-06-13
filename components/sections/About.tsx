'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Reveal, RevealFade } from '@/components/ui/Reveal';

const metrics = [
  { value: '30%', label: 'API Latency\nReduced', color: 'var(--accent)' },
  { value: '40%', label: 'Production Debug\nTime Cut', color: 'var(--text)' },
  { value: '20%', label: 'System Latency\nOptimized', color: 'var(--text)' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-pad border-t border-[var(--border)]">
      <div className="container-xl px-6 md:px-10" ref={ref}>

        {/* Section label */}
        <RevealFade delay={0}>
          <div className="flex items-center gap-4 mb-16">
            <span className="section-num">01</span>
            <div className="h-px flex-1 max-w-16 bg-[var(--border)]" />
            <span className="text-xs font-mono text-muted uppercase tracking-widest">About</span>
          </div>
        </RevealFade>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: statement */}
          <div>
            <div className="space-y-2 mb-12">
              {[
                'Building systems that',
                'scale. From event-driven',
                'microservices to AI-powered',
                'backends — I architect',
                'solutions that live in',
                'production.',
              ].map((line, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p
                    className="font-display font-semibold leading-tight text-text"
                    style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
                  >
                    {line}
                  </p>
                </Reveal>
              ))}
            </div>

            <RevealFade delay={0.4}>
              <p className="text-muted leading-relaxed max-w-md text-sm md:text-base">
                Currently a Software Engineer at Thomson Reuters, I work across
                the full stack of distributed systems — from AKS-deployed .NET Core
                microservices to C++ Adobe plugins, and AI systems built on RAG
                architectures. SOLID principles and clean code are non-negotiable.
              </p>
            </RevealFade>
          </div>

          {/* Right: details + metrics */}
          <div className="space-y-8">

            {/* Current role card */}
            <RevealFade delay={0.3}>
              <div className="border border-[var(--border)] p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-xs font-mono text-muted uppercase tracking-widest mb-1">Currently</div>
                    <div className="font-display font-bold text-xl text-text uppercase tracking-wider">
                      Thomson Reuters
                    </div>
                    <div className="text-sm text-muted mt-1">Software Engineer · Bengaluru, India</div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="dot-accent" />
                    <span className="text-muted">Active</span>
                  </div>
                </div>
                <div className="h-px bg-[var(--border)] my-4" />
                <div className="text-xs font-mono text-muted">
                  B.Tech Electronics & CS · Reva University · CGPA 8.41
                </div>
              </div>
            </RevealFade>

            {/* Metrics row */}
            <div className="grid grid-cols-3 border border-[var(--border)] divide-x divide-[var(--border)]">
              {metrics.map((m, i) => (
                <RevealFade key={m.value} delay={0.4 + i * 0.1}>
                  <div className="p-4 md:p-6">
                    <div
                      className="font-display font-extrabold text-3xl md:text-4xl mb-2"
                      style={{ color: m.color }}
                    >
                      {m.value}
                    </div>
                    <div className="text-xs font-mono text-muted leading-snug whitespace-pre-line">
                      {m.label}
                    </div>
                  </div>
                </RevealFade>
              ))}
            </div>

            {/* Skills inline */}
            <RevealFade delay={0.6}>
              <div className="border border-[var(--border)] p-5">
                <div className="text-xs font-mono text-muted uppercase tracking-widest mb-3">Core Stack</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    'C#', '.NET Core', 'C++', 'React', 'Python',
                    'Azure AKS', 'Docker', 'Kubernetes', 'RAG / AI',
                    'MSSQL', 'MongoDB',
                  ].map((s) => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                </div>
              </div>
            </RevealFade>
          </div>
        </div>
      </div>
    </section>
  );
}
