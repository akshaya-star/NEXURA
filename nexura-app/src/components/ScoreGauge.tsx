'use client';

import { motion } from 'framer-motion';

interface ScoreGaugeProps {
  value: number;
  size?: number;
  label?: string;
}

export function ScoreGauge({ value, size = 140, label = 'Employability Score' }: ScoreGaugeProps) {
  const circumference = 2 * Math.PI * (size / 2 - 7);
  const offset = circumference - (value / 100) * circumference;
  const color =
    value < 40 ? 'var(--color-error)' : value < 70 ? 'var(--color-warning)' : 'var(--color-success)';

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative"
        style={{ width: size, height: size }}
      >
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 7}
            fill="none"
            stroke="var(--color-surface-3)"
            strokeWidth="14"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 7}
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-4xl font-bold font-[Poppins] tabular-nums"
            style={{ color }}
          >
            {Math.round(value)}
          </motion.span>
          <span className="text-xs text-[var(--color-text-secondary)]">{label}</span>
        </div>
      </motion.div>
    </div>
  );
}
