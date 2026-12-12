import { useEffect, useState } from 'react';
import { Lightbulb, Play, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CodeEditor } from '@/components/editor/CodeEditor';
import { OutputConsole } from '@/components/editor/OutputConsole';
import { useCodeRunner } from '@/lib/runner/useCodeRunner';
import { cn } from '@/lib/utils';

export interface LiveEditorProps {
  initialCode: string;
  solutionCode?: string;
  title?: string;
  height?: number;
  className?: string;
  language?: string;
}

export function LiveEditor({
  initialCode,
  solutionCode,
  title = 'Try it yourself',
  height = 300,
  className,
  language = 'typescript',
}: LiveEditorProps) {
  const [code, setCode] = useState(initialCode);
  const { output, status, durationMs, run, clear } = useCodeRunner();

  useEffect(() => {
    setCode(initialCode);
    clear();
  }, [initialCode, clear]);

  return (
    <Card className={cn('overflow-hidden', className)}>
      <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-2.5 dark:border-white/10">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
          <Sparkles className="h-4 w-4 text-brand-500" />
          {title}
        </div>
        <div className="flex items-center gap-2">
          {solutionCode ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCode(solutionCode)}
              className="text-xs"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              Solution
            </Button>
          ) : null}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setCode(initialCode);
              clear();
            }}
            className="text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      <div className="p-3">
        <CodeEditor
          value={code}
          onChange={setCode}
          language={language}
          height={height}
          onRun={() => run(code)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-3">
        <p className="text-xs text-slate-400">
          Tip: press{' '}
          <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/15 dark:bg-white/10 dark:text-slate-300">
            Ctrl
          </kbd>{' '}
          +{' '}
          <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/15 dark:bg-white/10 dark:text-slate-300">
            Enter
          </kbd>{' '}
          to run
        </p>
        <Button onClick={() => run(code)} disabled={status === 'running'} size="sm">
          <Play className="h-4 w-4" />
          {status === 'running' ? 'Running…' : 'Run code'}
        </Button>
      </div>

      <div className="px-3 pb-3">
        <OutputConsole
          output={output}
          status={status}
          durationMs={durationMs}
          onClear={clear}
          height={180}
        />
      </div>
    </Card>
  );
}
