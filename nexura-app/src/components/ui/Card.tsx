'use client';

import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', featured, hover = true, onClick }: CardProps) {
  return (
    <motion.div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      whileHover={hover ? { scale: 1.005, boxShadow: '0 8px 24px rgba(26, 86, 219, 0.2)' } : undefined}
      whileTap={hover ? { scale: 0.98 } : undefined}
      className={`
        rounded-2xl p-4
        bg-[var(--color-surface-1)] border border-[var(--color-border)]
        ${featured ? 'card-glow border-l-4 border-l-[var(--color-brand-blue)]' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
