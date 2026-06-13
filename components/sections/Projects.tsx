'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Terminal } from 'lucide-react';
import { GitHubIcon } from '@/components/ui/SocialIcons';
import { projects } from '@/lib/data';
import { fadeUp } from '@/lib/motion';

function TerminalWindow({
  lines,
  active,
}: {
  lines: string[];
  active: boolean;
}) {
  return (
    <div
      className={`rounded-lg overflow-hidden border transition-all duration-500 ${
        active ? 'border-white/15 opacity-100' : 'border-white/5 opacity-60'
      }`}
    >
      <div className="flex items-center gap-1.5 px-3 py-2 bg-black/40">
        <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <div className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <div className="w-2 h-2 rounded-full bg-[#28c840]" />
        <Terminal size={10} className="ml-2 text-muted/50" />
      </div>
      <div className="bg-black/60 p-3 font-mono text-xs space-y-1 min-h-24">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -4 }}
            animate={active ? { opacity: 1, x: 0 } : { opacity: 0.3, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.2 }}
            className={line.startsWith('$') || line.startsWith('>') ? 'text-green' : 'text-muted/70'}
          >
            {line}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: (typeof projects)[0];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * -12;
    setTilt({ x, y });
  };

  const resetTilt = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={resetTilt}
      onMouseMove={handleMouseMove}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: hovered ? 'transform 0.1s ease' : 'transform 0.5s ease',
        willChange: 'transform',
      }}
      className="group relative rounded-2xl overflow-hidden cursor-default"
    >
      {/* Card background with gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40`}
        style={{ transition: 'opacity 0.3s' }}
      />
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background: 'linear-gradient(135deg, rgba(13,17,23,0.9) 0%, rgba(13,17,23,0.7) 100%)',
        }}
      />

      {/* Glow border */}
      <div
        className="absolute inset-0 rounded-2xl transition-all duration-300"
        style={{
          boxShadow: hovered ? `inset 0 0 0 1px ${project.borderGlow}, 0 0 40px ${project.borderGlow}` : `inset 0 0 0 1px rgba(255,255,255,0.06)`,
        }}
      />

      <div className="relative p-6">
        {/* Header row */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              {/* Emoji icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-mono border"
                style={{
                  backgroundColor: `${project.badgeColor}15`,
                  borderColor: `${project.badgeColor}30`,
                }}
              >
                {project.emoji}
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-text leading-none">
                  {project.title}
                </h3>
                <span className="text-xs text-muted font-mono">{project.year}</span>
              </div>
            </div>
          </div>

          {/* Badge */}
          <span
            className="px-2.5 py-1 rounded-full text-xs font-semibold border flex-shrink-0"
            style={{
              backgroundColor: `${project.badgeColor}15`,
              borderColor: `${project.badgeColor}30`,
              color: project.badgeColor,
            }}
          >
            {project.badge}
          </span>
        </div>

        {/* Category chip */}
        <div className="mb-3">
          <span className="text-xs font-mono text-muted/60 px-2 py-0.5 rounded border border-white/5 bg-white/3">
            {project.category}
          </span>
        </div>

        {/* Description */}
        <p className="text-muted text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Terminal window — shows on hover */}
        <div
          className={`mb-5 transition-all duration-300 overflow-hidden ${
            hovered ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <TerminalWindow lines={project.terminalLines} active={hovered} />
        </div>

        {/* Highlights */}
        <ul className="space-y-1.5 mb-5">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-muted">
              <span
                className="w-1 h-1 rounded-full flex-shrink-0"
                style={{ backgroundColor: project.badgeColor }}
              />
              {h}
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-xs font-mono border border-white/5 text-muted/70 bg-white/3"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-muted hover:text-text transition-colors group/link"
          >
            <GitHubIcon size={14} className="group-hover/link:text-cyan transition-colors" />
            Source
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted hover:text-text transition-colors group/link"
            >
              <ExternalLink size={14} className="group-hover/link:text-cyan transition-colors" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple/4 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-cyan/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-cyan font-mono text-sm">04.</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-text">Projects</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-4 mb-12"
        >
          <p className="text-muted max-w-xl">
            A mix of hackathon victories, side experiments, and open source. Hover cards to explore.
          </p>
          <span className="text-xs font-mono text-muted/40 hidden sm:block">
            [ hover to interact ]
          </span>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i + 2} inView={inView} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          variants={fadeUp}
          custom={projects.length + 3}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/Rajshekar723"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-muted hover:text-cyan hover:border-cyan/30 transition-all duration-200 text-sm font-medium group"
          >
            <GitHubIcon size={16} className="group-hover:rotate-12 transition-transform" />
            See all on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
