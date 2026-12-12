import type { ReactNode } from 'react';
import { CircleCheck, Info, Lightbulb, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

export type CalloutTone = 'tip' | 'warning' | 'info' | 'success';

const toneConfig: Record<
  CalloutTone,
  { wrapper: string; icon: string; Icon: typeof Lightbulb }
> = {
  tip: {
    wrapper: 'border-emerald-500/30 bg-emerald-500/5',
    icon: 'text-emerald-500',
    Icon: Lightbulb,
  },
  warning: {
    wrapper: 'border-amber-500/30 bg-amber-500/5',
    icon: 'text-amber-500',
    Icon: TriangleAlert,
  },
  info: {
    wrapper: 'border-brand-500/30 bg-brand-500/5',
    icon: 'text-brand-500',
    Icon: Info,
  },
  success: {
    wrapper: 'border-emerald-500/30 bg-emerald-500/5',
    icon: 'text-emerald-500',
    Icon: CircleCheck,
  },
};

export interface CalloutProps {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Callout({ tone = 'info', title, children, className }: CalloutProps) {
  const { wrapper, icon, Icon } = toneConfig[tone];
  return (
    <div className={cn('flex gap-3 rounded-xl border px-4 py-3.5', wrapper, className)}>
      <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', icon)} aria-hidden />
      <div className="min-w-0 text-sm leading-6 text-slate-700 dark:text-slate-300">
        {title ? (
          <p className="mb-1 font-semibold text-slate-900 dark:text-white">{title}</p>
        ) : null}
        {children}
      </div>
    </div>
  );
}
