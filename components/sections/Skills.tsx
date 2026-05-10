'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { skillCategories } from '@/lib/data';
import { fadeUp } from '@/lib/motion';

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="section-pad bg-surface/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan/10 to-transparent" />

      {/* Background grid accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-cyan font-mono text-sm">03.</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-text">Skills</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
        </motion.div>

        <motion.p
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-muted mb-12 max-w-xl"
        >
          My tech stack spans backend systems, cloud infrastructure, and AI — built for scale.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.label}
              variants={fadeUp}
              custom={i + 2}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              onMouseEnter={() => setActiveCategory(cat.label)}
              onMouseLeave={() => setActiveCategory(null)}
              className={`glass rounded-xl p-5 border transition-all duration-300 cursor-default group ${
                activeCategory === cat.label
                  ? 'border-white/15 shadow-lg'
                  : 'border-white/5 hover:border-white/10'
              }`}
              style={
                activeCategory === cat.label
                  ? { boxShadow: `0 0 30px ${cat.color}15` }
                  : {}
              }
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-mono font-bold border"
                  style={{
                    backgroundColor: `${cat.color}15`,
                    borderColor: `${cat.color}30`,
                    color: cat.color,
                  }}
                >
                  {cat.icon}
                </div>
                <h3 className="font-display font-semibold text-text text-sm">{cat.label}</h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: i * 0.08 + j * 0.04 + 0.3, duration: 0.3 }}
                    className="px-2.5 py-1 rounded-md text-xs font-mono border transition-all duration-200"
                    style={
                      activeCategory === cat.label
                        ? {
                            backgroundColor: `${cat.color}12`,
                            borderColor: `${cat.color}30`,
                            color: cat.color,
                          }
                        : {
                            backgroundColor: 'rgba(255,255,255,0.03)',
                            borderColor: 'rgba(255,255,255,0.06)',
                            color: '#64748b',
                          }
                    }
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              {/* Progress bar accent */}
              <div className="mt-4 h-0.5 rounded-full overflow-hidden bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${75 + i * 4}%` } : {}}
                  transition={{ duration: 1, delay: i * 0.1 + 0.5, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom marquee strip */}
        <motion.div
          variants={fadeUp}
          custom={8}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-12 overflow-hidden"
        >
          <div className="flex gap-6 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
            {[
              ...skillCategories.flatMap((c) => c.skills),
              ...skillCategories.flatMap((c) => c.skills),
            ].map((skill, i) => (
              <span key={i} className="text-xs font-mono text-muted/40 flex-shrink-0">
                {skill} ·
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
