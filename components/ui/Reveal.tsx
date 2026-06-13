'use client';

import { useRef, ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { EASE_EXPO } from '@/lib/motion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
}

export function Reveal({ children, delay = 0, className = '', once = true }: RevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: '-20px' });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '106%', opacity: 0 }}
        animate={inView ? { y: '0%', opacity: 1 } : {}}
        transition={{ duration: 0.85, delay, ease: EASE_EXPO }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface RevealFadeProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealFade({ children, delay = 0, className = '' }: RevealFadeProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
