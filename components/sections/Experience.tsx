'use client';

import { Reveal, RevealFade } from '@/components/ui/Reveal';
import { experiences } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-[var(--border)]">
      <div className="container-xl px-6 md:px-10">

        {/* Section label */}
        <RevealFade delay={0}>
          <div className="flex items-center gap-4 mb-16">
            <span className="section-num">02</span>
            <div className="h-px flex-1 max-w-16 bg-[var(--border)]" />
            <span className="text-xs font-mono text-muted uppercase tracking-widest">Experience</span>
          </div>
        </RevealFade>

        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              className="group border-t border-[var(--border)] py-10 last:border-b grid md:grid-cols-[200px_1fr_auto] gap-6 md:gap-12 items-start hover:bg-surface/50 transition-colors px-2 -mx-2"
            >
              {/* Period */}
              <RevealFade delay={i * 0.1}>
                <div className="text-xs font-mono text-muted uppercase tracking-widest leading-relaxed">
                  {exp.period.replace('–', '—')}
                </div>
              </RevealFade>

              {/* Content */}
              <div>
                <Reveal delay={i * 0.1 + 0.05}>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-display font-bold text-xl md:text-2xl text-text uppercase tracking-wide">
                      {exp.company}
                    </h3>
                    {exp.current && (
                      <span className="flex items-center gap-1.5 text-[10px] font-mono text-accent uppercase tracking-widest">
                        <span className="dot-accent" style={{ width: '4px', height: '4px' }} />
                        Now
                      </span>
                    )}
                  </div>
                </Reveal>

                <RevealFade delay={i * 0.1 + 0.1}>
                  <div className="text-sm text-muted mb-4">{exp.role} · {exp.location}</div>
                </RevealFade>

                <RevealFade delay={i * 0.1 + 0.15}>
                  <ul className="space-y-2">
                    {exp.achievements.map((ach, j) => (
                      <li key={j} className="flex gap-3 text-sm text-muted leading-relaxed">
                        <span className="text-accent mt-1 flex-shrink-0">—</span>
                        {ach}
                      </li>
                    ))}
                  </ul>
                </RevealFade>
              </div>

              {/* Tech stack */}
              <RevealFade delay={i * 0.1 + 0.2}>
                <div className="flex flex-wrap gap-1.5 md:justify-end">
                  {exp.tech.slice(0, 6).map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </RevealFade>
            </div>
          ))}

          {/* Education */}
          <div className="border-t border-[var(--border)] py-10 last:border-b grid md:grid-cols-[200px_1fr_auto] gap-6 md:gap-12 items-start hover:bg-surface/50 transition-colors px-2 -mx-2">
            <RevealFade>
              <div className="text-xs font-mono text-muted uppercase tracking-widest">2020 — 2024</div>
            </RevealFade>
            <div>
              <Reveal>
                <h3 className="font-display font-bold text-xl md:text-2xl text-text uppercase tracking-wide mb-1">
                  Reva University
                </h3>
              </Reveal>
              <RevealFade delay={0.05}>
                <div className="text-sm text-muted">B.Tech Electronics & Computer Engineering · Bengaluru</div>
              </RevealFade>
            </div>
            <RevealFade>
              <div className="text-right">
                <div className="font-display font-bold text-3xl text-accent">8.41</div>
                <div className="text-xs font-mono text-muted">CGPA</div>
              </div>
            </RevealFade>
          </div>
        </div>
      </div>
    </section>
  );
}
