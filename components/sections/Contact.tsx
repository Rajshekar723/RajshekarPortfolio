'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/SocialIcons';
import { personalInfo } from '@/lib/data';
import { fadeUp } from '@/lib/motion';

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={copy}
      className="p-1.5 rounded-md hover:bg-white/5 transition-colors text-muted hover:text-cyan"
      title="Copy to clipboard"
    >
      {copied ? <Check size={13} className="text-green" /> : <Copy size={13} />}
    </button>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const contactLinks = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      color: '#22d3ee',
      copyable: true,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/Rajshekar',
      href: personalInfo.linkedin,
      icon: LinkedInIcon,
      color: '#60a5fa',
      copyable: false,
    },
    {
      label: 'GitHub',
      value: 'github.com/Rajshekar',
      href: personalInfo.github,
      icon: GitHubIcon,
      color: '#a78bfa',
      copyable: false,
    },
    {
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      icon: Phone,
      color: '#4ade80',
      copyable: true,
    },
  ];

  return (
    <section id="contact" className="section-pad bg-surface/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-cyan font-mono text-sm">05.</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-text">Contact</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
        </motion.div>

        <motion.p
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-muted text-lg mb-16 max-w-lg"
        >
          Open to interesting problems, collaboration, and conversations about distributed systems or AI.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: CTA */}
          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <h3 className="text-2xl font-display font-bold text-text mb-4">
              Let&apos;s build something{' '}
              <span className="text-gradient-cyan">remarkable</span>.
            </h3>
            <p className="text-muted leading-relaxed mb-8">
              Whether you have a role, a project, or just want to talk architecture — my inbox
              is always open. I respond within 24 hours.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-3 px-8 py-4 bg-cyan text-bg font-semibold rounded-xl hover:bg-cyan/90 transition-all duration-200 shadow-lg shadow-cyan/20 hover:shadow-cyan/30 hover:-translate-y-0.5 text-sm pulse-glow"
            >
              <Mail size={16} />
              Send me an email
            </a>

            <div className="flex items-center gap-2 mt-6 text-xs text-muted">
              <MapPin size={12} />
              <span>{personalInfo.location}</span>
            </div>
          </motion.div>

          {/* Right: Contact links */}
          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-3"
          >
            {contactLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="glass rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all group flex items-center justify-between"
                >
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 flex-1 min-w-0"
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border"
                      style={{
                        backgroundColor: `${link.color}15`,
                        borderColor: `${link.color}25`,
                      }}
                    >
                      <Icon size={15} style={{ color: link.color }} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-muted mb-0.5">{link.label}</div>
                      <div className="text-sm text-text font-medium truncate group-hover:text-cyan transition-colors">
                        {link.value}
                      </div>
                    </div>
                  </a>
                  {link.copyable && <CopyButton text={link.value} />}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
