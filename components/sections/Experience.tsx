'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { experiences } from '@/lib/data';
import { fadeUpSlow as fadeUp } from '@/lib/motion';

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="section-pad relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-3 mb-16"
        >
          <span className="text-cyan font-mono text-sm">02.</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-text">Experience</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan/40 via-purple/20 to-transparent hidden md:block" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              variants={fadeUp}
              custom={i + 1}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className={`relative grid md:grid-cols-2 gap-8 mb-16 last:mb-0 ${
                i % 2 === 0 ? '' : 'md:flex md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 top-6 hidden md:block"
                style={{ borderColor: exp.color, boxShadow: `0 0 12px ${exp.color}60` }}
              >
                <div className="absolute inset-0.5 rounded-full" style={{ backgroundColor: exp.color }} />
              </div>

              {/* Content card */}
              <div className={`md:col-span-1 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:col-start-2'}`}>
                <div className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all group gradient-border">
                  {/* Header */}
                  <div className={`flex items-start justify-between mb-4 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className={i % 2 === 0 ? 'md:text-right' : ''}>
                      <div className="flex items-center gap-2 mb-1" style={{ justifyContent: i % 2 === 0 ? 'flex-end' : 'flex-start' }}>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green/10 border border-green/20 text-green">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-display font-bold text-text">{exp.role}</h3>
                      <div className="text-base font-medium mt-0.5" style={{ color: exp.color }}>
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center">
                      <Briefcase size={16} className="text-muted" />
                    </div>
                  </div>

                  {/* Meta */}
                  <div className={`flex flex-wrap gap-4 mb-5 text-xs text-muted ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <span className="flex items-center gap-1">
                      <Calendar size={11} />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={11} />
                      {exp.location}
                    </span>
                  </div>

                  {/* Achievements */}
                  <ul className={`space-y-2 mb-5 ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                    {exp.achievements.map((ach, j) => (
                      <li key={j} className={`flex gap-2 text-sm text-muted leading-relaxed ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        <ChevronRight size={14} className="text-cyan flex-shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono border border-white/5 text-muted bg-white/3 hover:border-white/10 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Empty column for alternating layout */}
              <div className="hidden md:block md:col-span-1" />
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-16 glass rounded-2xl p-6 border border-white/5 gradient-border"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-mono text-muted mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple" />
                Education
              </div>
              <h3 className="text-lg font-display font-bold text-text">
                B.Tech in Electronics & Computer Engineering
              </h3>
              <p className="text-purple mt-0.5 font-medium">Reva University, Bengaluru</p>
              <p className="text-muted text-sm mt-1">2020 – 2024 · CGPA: 8.413 / 10</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-display font-bold text-gradient-purple">8.41</div>
              <div className="text-xs text-muted">CGPA</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
