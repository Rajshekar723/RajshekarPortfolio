'use client';

import { Download, FileText, ArrowUpRight } from 'lucide-react';
import { Reveal, RevealFade } from '@/components/ui/Reveal';

export default function Resume() {
  return (
    <section id="resume" className="section-pad border-t border-[var(--border)]">
      <div className="container-xl px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">

          {/* Left: headline */}
          <div>
            <RevealFade delay={0}>
              <div className="flex items-center gap-3 mb-12">
                <FileText size={13} className="text-muted" />
                <span className="text-xs font-mono text-muted uppercase tracking-widest">Resume</span>
              </div>
            </RevealFade>

            <div className="space-y-1 mb-8">
              {['Everything on', 'one page.'].map((line, i) => (
                <Reveal key={line} delay={i * 0.1}>
                  <h2
                    className="font-display font-extrabold uppercase leading-none text-text"
                    style={{ fontSize: 'clamp(2.5rem, 7vw, 7rem)' }}
                  >
                    {line}
                  </h2>
                </Reveal>
              ))}
            </div>

            <RevealFade delay={0.3}>
              <p className="text-muted text-sm max-w-sm leading-relaxed">
                Two years at Thomson Reuters building distributed systems, cloud-native
                microservices, and AI-powered backends — all in one PDF.
              </p>
            </RevealFade>
          </div>

          {/* Right: download CTA */}
          <RevealFade delay={0.35}>
            <div className="flex flex-col items-start lg:items-end gap-5">

              {/* File meta */}
              <div className="flex items-center gap-4 text-xs font-mono text-muted">
                <span>Software Engineer</span>
                <span className="opacity-30">|</span>
                <span>Thomson Reuters</span>
                <span className="opacity-30">|</span>
                <span>PDF</span>
              </div>

              {/* Primary download button */}
              <a
                href="/Rajshekar_Resume.pdf"
                download="Rajshekar_Resume.pdf"
                data-cursor-grow
                className="group flex items-center gap-4 bg-accent text-white px-8 py-5 font-display font-bold uppercase tracking-widest text-sm hover:bg-accent/90 active:scale-[0.98] transition-all"
              >
                <Download size={15} />
                <span>Download Resume</span>
                <ArrowUpRight
                  size={13}
                  className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>

              {/* Open in browser fallback */}
              <a
                href="/Rajshekar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-muted hover:text-text transition-colors link-underline"
              >
                Open in browser ↗
              </a>
            </div>
          </RevealFade>
        </div>
      </div>
    </section>
  );
}
