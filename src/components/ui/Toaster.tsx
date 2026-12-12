import { AnimatePresence, motion } from 'motion/react';
import { CircleCheck, Info, X, TriangleAlert } from 'lucide-react';
import { useToastStore, type ToastTone } from '@/store/toastStore';
import { cn } from '@/lib/utils';

const toneStyles: Record<ToastTone, string> = {
  success: 'border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
  info: 'border-brand-500/30 text-brand-600 dark:text-brand-400',
  error: 'border-rose-500/30 text-rose-600 dark:text-rose-400',
};

const toneIcon = {
  success: CircleCheck,
  info: Info,
  error: TriangleAlert,
};

export function Toaster() {
  const { toasts, dismiss } = useToastStore();

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = toneIcon[toast.tone];
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-900/95"
            >
              <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', toneStyles[toast.tone])} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {toast.title}
                </p>
                {toast.description ? (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {toast.description}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
