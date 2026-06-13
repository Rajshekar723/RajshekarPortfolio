'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/SocialIcons';
import { Reveal, RevealFade } from '@/components/ui/Reveal';
import { personalInfo } from '@/lib/data';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact" className="section-pad border-t border-[var(--border)]">
      <div className="container-xl px-6 md:px-10">

        {/* Section label */}
        <RevealFade delay={0}>
          <div className="flex items-center gap-4 mb-16">
            <span className="section-num">04</span>
            <div className="h-px flex-1 max-w-16 bg-[var(--border)]" />
            <span className="text-xs font-mono text-muted uppercase tracking-widest">Contact</span>
          </div>
        </RevealFade>

        {/* Big headline */}
        <div className="space-y-1 mb-16">
          {["Got an interesting", "problem? Let's talk."].map((line, i) => (
            <Reveal key={i} delay={i * 0.12} className="pb-[0.2em]">
              <h2
                className="font-display font-extrabold uppercase leading-none text-text"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 8rem)' }}
              >
                {line}
              </h2>
            </Reveal>
          ))}
        </div>

        {/* Email link — huge */}
        <RevealFade delay={0.3}>
          <button
            onClick={copyEmail}
            className="group block mb-16"
            data-cursor-grow
          >
            <div className="flex items-end gap-4">
              <span
                className="font-display font-bold text-accent link-underline leading-none"
                style={{ fontSize: 'clamp(1rem, 3.5vw, 3rem)' }}
              >
                {copied ? 'Copied!' : personalInfo.email}
              </span>
              <span className="text-xs font-mono text-muted mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {copied ? '✓' : 'click to copy'}
              </span>
            </div>
          </button>
        </RevealFade>

        {/* Bottom row */}
        <RevealFade delay={0.4}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-[var(--border)]">

            {/* Social links */}
            <div className="flex items-center gap-6">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-mono text-muted hover:text-text transition-colors group"
              >
                <GitHubIcon size={14} />
                <span className="link-underline">GitHub</span>
                <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-mono text-muted hover:text-text transition-colors group"
              >
                <LinkedInIcon size={14} />
                <span className="link-underline">LinkedIn</span>
                <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="text-xs font-mono text-muted hover:text-text transition-colors link-underline"
              >
                {personalInfo.phone}
              </a>
            </div>

            {/* Location */}
            <div className="text-xs font-mono text-muted">
              {personalInfo.location}
            </div>
          </div>
        </RevealFade>
      </div>
    </section>
  );
}
