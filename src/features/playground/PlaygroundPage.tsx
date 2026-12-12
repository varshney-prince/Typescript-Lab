import { useState } from 'react';
import { Code2, Lightbulb, MousePointerClick } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card, CardBody } from '@/components/ui/Card';
import { LiveEditor } from '@/components/editor/LiveEditor';
import { cn } from '@/lib/utils';

interface Sample {
  id: string;
  name: string;
  description: string;
  code: string;
}

const samples: Sample[] = [
  {
    id: 'narrowing',
    name: 'Discriminated unions',
    description: 'Narrow a tagged union with a switch.',
    code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2;
    case 'square':
      return shape.side ** 2;
  }
}

console.log(area({ kind: 'circle', radius: 2 }).toFixed(2));
console.log(area({ kind: 'square', side: 5 }));`,
  },
  {
    id: 'generics',
    name: 'Generic groupBy',
    description: 'Reusable, type-safe grouping.',
    code: `function groupBy<T, K extends string>(
  items: T[],
  key: (item: T) => K,
): Record<K, T[]> {
  const result = {} as Record<K, T[]>;
  for (const item of items) {
    const k = key(item);
    (result[k] ??= []).push(item);
  }
  return result;
}

const words = ['apple', 'avocado', 'banana', 'blueberry'];
console.log(groupBy(words, (w) => w[0]));`,
  },
  {
    id: 'narrow-primitive',
    name: 'typeof narrowing',
    description: 'Safely handle string | number | boolean.',
    code: `function describe(value: string | number | boolean): string {
  if (typeof value === 'string') {
    return 'String of length ' + value.length;
  }
  if (typeof value === 'number') {
    return 'Number: ' + value.toFixed(2);
  }
  return 'Boolean: ' + value;
}

console.log(describe('hello'));
console.log(describe(3.14159));
console.log(describe(true));`,
  },
  {
    id: 'async',
    name: 'Async & Promise.all',
    description: 'Run independent work concurrently.',
    code: `function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function main(): Promise<void> {
  console.log('Loading...');
  const [a, b] = await Promise.all([
    delay('hello', 100),
    delay('world', 100),
  ]);
  console.log(a, b);
}

main();`,
  },
  {
    id: 'utility',
    name: 'Utility types',
    description: 'Derive new types from an existing one.',
    code: `interface User {
  id: number;
  name: string;
  email: string;
}

type Draft = Partial<User>;
type Preview = Pick<User, 'id' | 'name'>;

const draft: Draft = { name: 'Ada' };
const preview: Preview = { id: 1, name: 'Ada' };

console.log(draft);
console.log(preview);`,
  },
  {
    id: 'exhaustive',
    name: 'Exhaustive switch',
    description: 'Use never to guarantee every case is handled.',
    code: `type Status = 'idle' | 'loading' | 'success' | 'error';

function label(status: Status): string {
  switch (status) {
    case 'idle':
      return 'Waiting';
    case 'loading':
      return 'Loading...';
    case 'success':
      return 'Done';
    case 'error':
      return 'Failed';
    default: {
      const exhaustive: never = status;
      return exhaustive;
    }
  }
}

console.log(label('success'));
console.log(label('error'));`,
  },
];

export function PlaygroundPage() {
  const [activeId, setActiveId] = useState(samples[0].id);
  const active = samples.find((sample) => sample.id === activeId) ?? samples[0];

  return (
    <div className="space-y-6">
      <header>
        <Badge tone="brand" className="mb-3">
          <Code2 className="h-3.5 w-3.5" /> Playground
        </Badge>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Write and run TypeScript
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
          A real editor with type-checking and instant execution — all in your browser. Start from
          a sample or clear it and experiment.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
        <LiveEditor
          key={active.id}
          initialCode={active.code}
          title={active.name}
          height={380}
        />

        <div className="space-y-4">
          <Card>
            <CardBody className="p-2">
              <p className="px-2 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Samples
              </p>
              <div className="space-y-0.5">
                {samples.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => setActiveId(sample.id)}
                    className={cn(
                      'flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left text-sm transition',
                      sample.id === activeId
                        ? 'bg-brand-500/10 font-medium text-brand-700 dark:text-brand-300'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5',
                    )}
                  >
                    <MousePointerClick className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" />
                    <span>
                      <span className="block">{sample.name}</span>
                      <span className="block text-xs font-normal text-slate-400">
                        {sample.description}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card className="border-amber-500/30 bg-amber-500/5">
            <CardBody className="flex gap-2.5 p-3.5">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <p className="text-xs leading-5 text-slate-600 dark:text-slate-300">
                Execution is sandboxed in a Web Worker with a 3-second limit, so even an infinite
                loop will not freeze the page.
              </p>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
