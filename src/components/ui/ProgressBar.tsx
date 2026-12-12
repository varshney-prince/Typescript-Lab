import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export interface ProgressBarProps {
  value: number;
  className?: string;
  barClassName?: string;
  height?: string;
}

export function ProgressBar({ value, className, barClassName, height = 'h-2' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn('w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10', height, className)}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className={cn('h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500', barClassName)}
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  );
}
