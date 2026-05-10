'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo, metrics } from '@/lib/data';
import { fadeUp } from '@/lib/motion';

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-pad bg-surface/30 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple/20 to-transparent" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-3 mb-12"
        >
          <span className="text-cyan font-mono text-sm">01.</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-text">About Me</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Bio */}
          <div className="lg:col-span-3 space-y-6">
            <motion.p
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-muted text-lg leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-muted leading-relaxed"
            >
              I thrive at the intersection of{' '}
              <span className="text-cyan font-medium">performance engineering</span> and{' '}
              <span className="text-purple font-medium">cloud-native design</span>. My work spans
              event-driven microservices on AKS, enterprise-grade Adobe plugins in C++, and AI systems
              built on RAG architectures — always with SOLID principles at the core.
            </motion.p>

            <motion.p
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-muted leading-relaxed"
            >
              When I&apos;m not shipping production code at Thomson Reuters, I&apos;m exploring AI agent
              architectures, contributing to open source, or pushing my limits on competitive
              programming challenges.
            </motion.p>

            {/* Code snippet */}
            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="rounded-xl glass border border-white/5 overflow-hidden mt-8"
            >
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161b22] border-b border-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-xs font-mono text-muted">rajshekar.cs</span>
              </div>
              <div className="p-5 font-mono text-sm leading-loose">
                <div className="text-muted/60">// What drives me</div>
                <div>
                  <span className="text-purple">public class</span>{' '}
                  <span className="text-cyan">Rajshekar</span>{' '}
                  <span className="text-text">:</span>{' '}
                  <span className="text-orange">ISoftwareEngineer</span>
                </div>
                <div className="pl-4 space-y-1 text-sm">
                  <div>
                    <span className="text-blue">string</span>{' '}
                    <span className="text-green">Passion</span>{' '}
                    <span className="text-text">= </span>
                    <span className="text-orange">&quot;Distributed Systems&quot;</span>
                    <span className="text-text">;</span>
                  </div>
                  <div>
                    <span className="text-blue">string[]</span>{' '}
                    <span className="text-green">Expertise</span>{' '}
                    <span className="text-text">= [</span>
                    <span className="text-orange">&quot;Cloud&quot;</span>
                    <span className="text-text">, </span>
                    <span className="text-orange">&quot;AI&quot;</span>
                    <span className="text-text">, </span>
                    <span className="text-orange">&quot;Performance&quot;</span>
                    <span className="text-text">];</span>
                  </div>
                  <div>
                    <span className="text-blue">bool</span>{' '}
                    <span className="text-green">Is100XDev</span>{' '}
                    <span className="text-text">= </span>
                    <span className="text-cyan">true</span>
                    <span className="text-text">;</span>
                  </div>
                </div>
                <div className="text-text">{'}'}</div>
              </div>
            </motion.div>
          </div>

          {/* Right: Metrics */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                variants={fadeUp}
                custom={i + 2}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="glass rounded-xl p-5 border border-white/5 hover:border-cyan/20 transition-all group"
              >
                <div className="text-4xl font-display font-bold text-gradient-cyan mb-1">
                  <CountUp target={metric.value} suffix={metric.suffix} />
                </div>
                <div className="text-sm font-medium text-text mb-1">{metric.label}</div>
                <div className="text-xs text-muted leading-tight">{metric.description}</div>
              </motion.div>
            ))}

            {/* Currently working at */}
            <motion.div
              variants={fadeUp}
              custom={6}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="col-span-2 glass rounded-xl p-5 border border-white/5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-muted font-mono mb-1">Currently at</div>
                  <div className="text-lg font-display font-semibold text-text">Thomson Reuters</div>
                  <div className="text-sm text-muted mt-0.5">Software Engineer · Bengaluru</div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green/10 border border-green/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
                  <span className="text-green text-xs font-medium">Active</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
