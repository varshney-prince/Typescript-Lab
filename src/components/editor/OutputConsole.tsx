import { useEffect, useRef } from 'react';
import { CircleCheck, Loader2, Terminal, Timer, TriangleAlert } from 'lucide-react';
import type { OutputLine, RunStatus } from '@/lib/runner/useCodeRunner';
import { cn } from '@/lib/utils';

export interface OutputConsoleProps {
  output: OutputLine[];
  status: RunStatus;
  durationMs: number | null;
  onClear?: () => void;
  className?: string;
  height?: number;
}

const statusConfig: Record<RunStatus, { label: string; tone: string }> = {
  idle: { label: 'Ready', tone: 'text-slate-400' },
  running: { label: 'Running…', tone: 'text-brand-500' },
  done: { label: 'Finished', tone: 'text-emerald-500' },
  timeout: { label: 'Timed out', tone: 'text-amber-500' },
  error: { label: 'Error', tone: 'text-rose-500' },
};

export function OutputConsole({
  output,
  status,
  durationMs,
  onClear,
  className,
  height = 200,
}: OutputConsoleProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [output.length, status]);

  const config = statusConfig[status];

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-200 dark:border-white/10',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
          <Terminal className="h-3.5 w-3.5" />
          Console
          <span className={cn('flex items-center gap-1', config.tone)}>
            {status === 'running' ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : status === 'done' ? (
              <CircleCheck className="h-3 w-3" />
            ) : status === 'error' || status === 'timeout' ? (
              <TriangleAlert className="h-3 w-3" />
            ) : null}
            · {config.label}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {durationMs !== null ? (
            <span className="flex items-center gap-1 text-[11px] text-slate-500">
              <Timer className="h-3 w-3" />
              {durationMs.toFixed(1)} ms
            </span>
          ) : null}
          {onClear ? (
            <button
              type="button"
              onClick={onClear}
              className="rounded-md px-2 py-0.5 text-[11px] text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>
      <div
        ref={scrollRef}
        className="scrollbar-thin overflow-auto p-3 font-mono text-[13px] leading-6"
        style={{ maxHeight: height, minHeight: 96 }}
        aria-live="polite"
      >
        {output.length === 0 ? (
          <p className="text-slate-500">
            {status === 'running' ? 'Executing…' : 'Run the code to see output here.'}
          </p>
        ) : (
          output.map((line) => (
            <div
              key={line.id}
              className={cn(
                'whitespace-pre-wrap break-words',
                line.stream === 'stderr' && 'text-rose-400',
                line.stream === 'system' && 'text-amber-400',
                line.stream === 'stdout' && 'text-slate-200',
              )}
            >
              {line.stream === 'stderr' ? '✗ ' : line.stream === 'system' ? '⚠ ' : ''}
              {line.text}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
