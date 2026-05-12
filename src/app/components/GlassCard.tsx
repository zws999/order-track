import React from 'react';
import { motion } from 'motion/react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({ children, className = '', hover = false, glow = false }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      className={`
        backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl
        ${glow ? 'shadow-[0_0_30px_rgba(99,102,241,0.3)]' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
