import type { LessonSection } from '@/content/types';
import { Markdown } from '@/components/markdown/Markdown';
import { CodeBlock } from '@/components/markdown/CodeBlock';
import { Callout } from '@/components/ui/Callout';
import { Infographic } from '@/components/infographics/Infographic';
import { LiveEditor } from '@/components/editor/LiveEditor';
import { cn } from '@/lib/utils';

function CompareBlock({
  good,
  bad,
}: {
  good: { title: string; code: string; note?: string };
  bad: { title: string; code: string; note?: string };
}) {
  const columns = [
    { key: 'bad', label: bad.title, code: bad.code, note: bad.note, tone: 'rose' },
    { key: 'good', label: good.title, code: good.code, note: good.note, tone: 'emerald' },
  ] as const;

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {columns.map((column) => (
        <div
          key={column.key}
          className={cn(
            'rounded-xl border p-1',
            column.tone === 'rose'
              ? 'border-rose-500/30 bg-rose-500/5'
              : 'border-emerald-500/30 bg-emerald-500/5',
          )}
        >
          <div className="flex items-center gap-2 px-3 py-2">
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                column.tone === 'rose' ? 'bg-rose-500' : 'bg-emerald-500',
              )}
            />
            <p
              className={cn(
                'text-xs font-semibold',
                column.tone === 'rose'
                  ? 'text-rose-600 dark:text-rose-300'
                  : 'text-emerald-600 dark:text-emerald-300',
              )}
            >
              {column.label}
            </p>
          </div>
          <CodeBlock code={column.code} className="border-0 bg-transparent" />
          {column.note ? (
            <p className="px-3 pb-2.5 text-xs text-slate-500 dark:text-slate-400">{column.note}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function LessonSectionView({ section }: { section: LessonSection }) {
  switch (section.kind) {
    case 'prose':
      return <Markdown>{section.markdown}</Markdown>;
    case 'code':
      return section.runnable ? (
        <LiveEditor initialCode={section.code} title={section.caption ?? 'Run this example'} />
      ) : (
        <CodeBlock code={section.code} language={section.language ?? 'ts'} caption={section.caption} />
      );
    case 'callout':
      return (
        <Callout tone={section.tone} title={section.title}>
          <Markdown>{section.markdown}</Markdown>
        </Callout>
      );
    case 'infographic':
      return <Infographic id={section.id} />;
    case 'compare':
      return <CompareBlock good={section.good} bad={section.bad} />;
    default:
      return null;
  }
}
