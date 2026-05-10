'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/SocialIcons';
import { personalInfo } from '@/lib/data';

const roles = [
  'Software Engineer',
  'Cloud-Native Architect',
  'Distributed Systems Builder',
  '.NET Core Specialist',
  '100X Developer',
];

const terminalLines = [
  { text: '> whoami', delay: 0.4, color: '#22d3ee' },
  { text: 'Rajshekar — Software Engineer @ Thomson Reuters', delay: 0.9, color: '#e6edf3' },
  { text: '> cat skills.txt', delay: 1.6, color: '#22d3ee' },
  { text: 'C# · .NET Core · React · Azure · K8s · AI/RAG', delay: 2.1, color: '#4ade80' },
  { text: '> git log --oneline -3', delay: 2.8, color: '#22d3ee' },
  { text: '30% API latency ↓  |  40% debug time ↓', delay: 3.3, color: '#a78bfa' },
  { text: '> _', delay: 3.8, color: '#22d3ee' },
];

const floatingBadges = [
  { label: 'Azure AKS', x: '8%', y: '20%', delay: 0.5 },
  { label: '.NET Core', x: '82%', y: '18%', delay: 0.8 },
  { label: 'Kubernetes', x: '88%', y: '60%', delay: 1.1 },
  { label: 'Docker', x: '5%', y: '65%', delay: 1.4 },
  { label: 'React', x: '75%', y: '82%', delay: 0.6 },
  { label: 'RAG / AI', x: '12%', y: '80%', delay: 1.0 },
];

function TypewriterText({ text, delay }: { text: string; delay: number }) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 28);
    return () => clearInterval(interval);
  }, [started, text]);

  if (!started) return null;
  return <span>{displayed}</span>;
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleText, setRoleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const currentRole = roles[roleIdx];
    const speed = isDeleting ? 40 : 80;

    timeoutRef.current = setTimeout(() => {
      if (!isDeleting) {
        setRoleText(currentRole.slice(0, roleText.length + 1));
        if (roleText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setRoleText(currentRole.slice(0, roleText.length - 1));
        if (roleText.length === 0) {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [roleText, isDeleting, roleIdx]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden dot-grid"
    >
      {/* Radial gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue/5 rounded-full blur-3xl" />
      </div>

      {/* Floating tech badges (desktop only) */}
      {floatingBadges.map((badge, i) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: badge.delay + 2, duration: 0.5 }}
          className="absolute hidden lg:block"
          style={{ left: badge.x, top: badge.y }}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
            className="px-3 py-1.5 rounded-full glass border border-white/10 text-xs font-mono text-muted whitespace-nowrap"
          >
            {badge.label}
          </motion.div>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center pt-20">
        {/* Left: text content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-green/20 text-green text-xs font-mono mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-none mb-4"
          >
            <span className="text-text">Raj</span>
            <span className="text-gradient-cyan">shekar</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted font-display mb-2 h-8 flex items-center gap-2"
          >
            <span className="text-cyan font-mono text-lg">&gt;</span>
            <span className="text-text">{roleText}</span>
            <span className="w-0.5 h-6 bg-cyan cursor-blink" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted text-base leading-relaxed max-w-lg mt-4 mb-8"
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 bg-cyan text-bg font-semibold rounded-lg hover:bg-cyan/90 transition-all duration-200 text-sm shadow-lg shadow-cyan/20 hover:shadow-cyan/30 hover:-translate-y-0.5"
            >
              View My Work
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-lg border border-white/10 text-text hover:border-cyan/40 hover:text-cyan hover:bg-cyan/5 transition-all duration-200 text-sm font-medium"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-4 mt-8"
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-text transition-colors p-2 rounded-lg hover:bg-white/5"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-text transition-colors p-2 rounded-lg hover:bg-white/5"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-muted hover:text-text transition-colors p-2 rounded-lg hover:bg-white/5"
            >
              <Mail size={18} />
            </a>
            <div className="h-4 w-px bg-white/10" />
            <span className="text-xs text-muted font-mono">{personalInfo.location}</span>
          </motion.div>
        </div>

        {/* Right: Terminal window */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="hidden lg:block"
        >
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 glow-cyan">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs font-mono text-muted">rajshekar ~ zsh</span>
            </div>
            {/* Terminal body */}
            <div className="bg-[#0d1117] p-5 font-mono text-sm min-h-56 space-y-2">
              {terminalLines.map((line, i) => (
                <div key={i} style={{ color: line.color }}>
                  <TypewriterText text={line.text} delay={line.delay} />
                  {i === terminalLines.length - 1 && (
                    <span className="cursor-blink">█</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stats below terminal */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { label: 'Latency', value: '-30%', color: '#22d3ee' },
              { label: 'Debug Time', value: '-40%', color: '#4ade80' },
              { label: 'Latency Cut', value: '-20%', color: '#a78bfa' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-lg p-3 text-center border border-white/5"
              >
                <div className="text-2xl font-bold font-display" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-xs text-muted mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
