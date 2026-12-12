import { motion } from 'motion/react';
import { ArrowRight, Check, Minus, Plus, X } from 'lucide-react';
import type { InfographicId } from '@/content/types';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

function Pill({
  children,
  tone = 'neutral',
  className,
}: {
  children: React.ReactNode;
  tone?: 'neutral' | 'brand' | 'accent' | 'success' | 'danger';
  className?: string;
}) {
  const tones = {
    neutral: 'border-slate-200 bg-white text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300',
    brand: 'border-brand-500/30 bg-brand-500/10 text-brand-700 dark:text-brand-300',
    accent: 'border-accent-500/30 bg-accent-500/10 text-accent-700 dark:text-accent-300',
    success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    danger: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  } as const;
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

function TypeHierarchy() {
  const primitives = ['string', 'number', 'boolean', 'null', 'undefined'];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-xl border border-brand-500/30 bg-brand-500/5 p-3"
      >
        <p className="font-mono text-sm font-semibold text-brand-600 dark:text-brand-300">
          unknown
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Safe top type — you must narrow it before use.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.08 }}
        className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-3"
      >
        <p className="font-mono text-sm font-semibold text-rose-600 dark:text-rose-300">any</p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Unsafe — disables type checking entirely.
        </p>
      </motion.div>
      <div className="sm:col-span-2">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Primitives
        </p>
        <div className="flex flex-wrap gap-2">
          {primitives.map((type, index) => (
            <motion.div
              key={type}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <Pill tone="brand">{type}</Pill>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="sm:col-span-2">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Object types
        </p>
        <div className="flex flex-wrap gap-2">
          {['Array<T>', 'interface', 'function', 'object', 'Tuple'].map((type) => (
            <Pill key={type} tone="accent">
              {type}
            </Pill>
          ))}
        </div>
      </div>
    </div>
  );
}

function UnionNarrowing() {
  return (
    <div className="space-y-4">
      <div className="flex justify-center">
        <Pill tone="brand">value: string | number</Pill>
      </div>
      <div className="flex justify-center text-slate-400">
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-xs font-medium">typeof value === 'number' ?</span>
          <ArrowRight className="h-4 w-4 rotate-90" />
        </motion.div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-xl border border-brand-500/30 bg-brand-500/5 p-3"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-300">
            <Check className="h-3.5 w-3.5" /> true → number
          </span>
          <code className="mt-1 block text-xs text-slate-500 dark:text-slate-400">value.toFixed(2)</code>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-xl border border-accent-500/30 bg-accent-500/5 p-3"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold text-accent-600 dark:text-accent-300">
            <X className="h-3.5 w-3.5" /> false → string
          </span>
          <code className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
            value.toUpperCase()
          </code>
        </motion.div>
      </div>
    </div>
  );
}

function GenericsViz() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 font-mono text-xs dark:border-white/10 dark:bg-white/5">
        <span className="text-accent-500">function</span> identity
        <span className="text-brand-500">&lt;T&gt;</span>(value: <span className="text-brand-500">T</span>):{' '}
        <span className="text-brand-500">T</span>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {[
          { arg: "'hi'", type: 'string', color: 'brand' as const },
          { arg: '42', type: 'number', color: 'accent' as const },
        ].map((row, index) => (
          <motion.div
            key={row.type}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 dark:border-white/10"
          >
            <Pill>{row.arg}</Pill>
            <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            <motion.div
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
            >
              <Pill tone={row.color}>T = {row.type}</Pill>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function EventLoop() {
  const lanes = [
    { name: 'Call Stack', detail: 'sync code', color: 'bg-brand-500', tint: 'border-brand-500/30' },
    { name: 'Microtasks', detail: 'Promise.then', color: 'bg-accent-500', tint: 'border-accent-500/30' },
    { name: 'Macrotasks', detail: 'setTimeout', color: 'bg-amber-500', tint: 'border-amber-500/30' },
  ];
  return (
    <div className="space-y-2.5">
      {lanes.map((lane, index) => (
        <div
          key={lane.name}
          className={cn('relative overflow-hidden rounded-xl border p-2.5', lane.tint)}
        >
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {lane.name}
            </span>
            <span className="font-mono text-[11px] text-slate-400">{lane.detail}</span>
          </div>
          <motion.span
            className={cn('absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full', lane.color)}
            animate={{ left: ['8%', '88%'] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.4,
              repeatDelay: 0.6,
            }}
          />
        </div>
      ))}
      <p className="text-center text-[11px] text-slate-400">
        Sync runs first → then microtasks → then macrotasks.
      </p>
    </div>
  );
}

function StructuralTyping() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
        <p className="mb-2 text-xs font-semibold text-slate-500">Expected shape</p>
        <div className="space-y-1.5">
          <Pill tone="brand">name: string</Pill>
        </div>
      </div>
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
        <p className="mb-2 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
          Provided shape
        </p>
        <div className="space-y-1.5">
          <Pill tone="success">
            <Check className="mr-1 h-3 w-3" /> name: string
          </Pill>
          <Pill>age: number</Pill>
        </div>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 sm:col-span-2">
        Compatibility is decided by <strong>members</strong>, not by the type&apos;s name. Extra
        members are fine.
      </p>
    </div>
  );
}

function UtilityTypes() {
  const rows = [
    { name: 'Partial', sign: '?', tone: 'brand' as const, Icon: Plus },
    { name: 'Required', sign: '!', tone: 'accent' as const, Icon: Minus },
    { name: 'Pick', sign: '⊆', tone: 'success' as const, Icon: Check },
    { name: 'Omit', sign: '⊘', tone: 'danger' as const, Icon: X },
  ];
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {rows.map((row, index) => (
        <motion.div
          key={row.name}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.07 }}
          className="flex items-center justify-between rounded-xl border border-slate-200 p-2.5 dark:border-white/10"
        >
          <span className="flex items-center gap-2">
            <row.Icon className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-mono text-xs text-slate-700 dark:text-slate-200">{row.name}</span>
          </span>
          <Pill tone={row.tone}>{row.sign}</Pill>
        </motion.div>
      ))}
    </div>
  );
}

function ClassesOop() {
  const members = [
    { label: 'public name: string', tone: 'brand' as const },
    { label: 'protected age: number', tone: 'accent' as const },
    { label: 'private secret: string', tone: 'danger' as const },
  ];
  return (
    <div className="space-y-4">
      <div className="flex justify-center">
        <div className="rounded-xl border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-center">
          <p className="font-mono text-sm font-semibold text-orange-600 dark:text-orange-300">
            class Animal
          </p>
          <p className="text-[11px] text-slate-400">constructor(name, age)</p>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {members.map((member, index) => (
          <motion.div
            key={member.label}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="rounded-xl border border-slate-200 p-2.5 dark:border-white/10"
          >
            <Pill tone={member.tone}>{member.label}</Pill>
          </motion.div>
        ))}
      </div>
      <div className="flex justify-center text-slate-400">
        <ArrowRight className="h-4 w-4 rotate-90" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {['Dog extends Animal', 'Cat extends Animal'].map((label, index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-2.5 text-center font-mono text-xs text-emerald-600 dark:text-emerald-300"
          >
            {label}
          </motion.div>
        ))}
      </div>
      <p className="text-center text-[11px] text-slate-400">
        Subclasses inherit public and protected members; private stays internal.
      </p>
    </div>
  );
}

function ConditionalTypes() {
  const rows = [
    { input: "IsString<'hi'>", result: '"yes"', ok: true },
    { input: 'IsString<42>', result: '"no"', ok: false },
  ];
  return (
    <div className="space-y-4">
      <code className="block rounded-xl border border-slate-200 bg-slate-50/60 p-3 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
        type IsString&lt;T&gt; = T extends string ? &quot;yes&quot; : &quot;no&quot;
      </code>
      <div className="space-y-2">
        {rows.map((row, index) => (
          <motion.div
            key={row.input}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 p-2.5 dark:border-white/10"
          >
            <Pill>{row.input}</Pill>
            <span className="font-mono text-[11px] text-slate-400">
              T extends string ?
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            <Pill tone={row.ok ? 'success' : 'danger'}>{row.result}</Pill>
          </motion.div>
        ))}
      </div>
      <p className="text-center text-[11px] text-slate-400">
        Each type argument is evaluated independently — this is a type-level if.
      </p>
    </div>
  );
}

function ModuleGraph() {
  const edges = [
    { to: 'utils.ts', code: "import { sum } from './utils'", tone: 'brand' as const },
    { to: 'types.ts', code: "import type { User } from './types'", tone: 'accent' as const },
  ];
  return (
    <div className="space-y-3">
      <div className="flex justify-center">
        <Pill tone="brand">app.ts</Pill>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {edges.map((edge, index) => (
          <motion.div
            key={edge.to}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="rounded-xl border border-slate-200 p-2.5 dark:border-white/10"
          >
            <div className="flex items-center gap-2">
              <Pill>app.ts</Pill>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              <Pill tone={edge.tone}>{edge.to}</Pill>
            </div>
            <code className="mt-2 block text-[11px] text-slate-500 dark:text-slate-400">
              {edge.code}
            </code>
          </motion.div>
        ))}
      </div>
      <p className="text-center text-[11px] text-slate-400">
        `import type` is erased at compile time — it leaves no runtime import.
      </p>
    </div>
  );
}

function RuntimeValidation() {
  const stages = [
    {
      title: 'unknown',
      detail: 'JSON.parse(text)',
      box: 'border-rose-500/30 bg-rose-500/5',
      text: 'text-rose-600 dark:text-rose-300',
    },
    {
      title: 'type guard',
      detail: 'isUser(value)',
      box: 'border-amber-500/30 bg-amber-500/5',
      text: 'text-amber-600 dark:text-amber-300',
    },
    {
      title: 'User',
      detail: 'safe to use',
      box: 'border-emerald-500/30 bg-emerald-500/5',
      text: 'text-emerald-600 dark:text-emerald-300',
    },
  ];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {stages.map((stage, index) => (
          <div key={stage.title} className="flex items-center gap-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className={cn('rounded-xl border px-3 py-2 text-center', stage.box)}
            >
              <p className={cn('font-mono text-xs font-semibold', stage.text)}>{stage.title}</p>
              <p className="text-[10px] text-slate-400">{stage.detail}</p>
            </motion.div>
            {index < stages.length - 1 ? (
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
            ) : null}
          </div>
        ))}
      </div>
      <p className="text-center text-[11px] text-slate-400">
        Data from the outside world starts as <span className="font-mono">unknown</span>. Validate
        it before trusting it.
      </p>
    </div>
  );
}

function PatternTaxonomy() {
  const groups = [
    {
      name: 'Creational',
      tone: 'brand' as const,
      patterns: ['Singleton', 'Factory', 'Abstract Factory', 'Builder', 'Prototype'],
    },
    {
      name: 'Structural',
      tone: 'accent' as const,
      patterns: ['Adapter', 'Bridge', 'Composite', 'Decorator', 'Facade', 'Flyweight', 'Proxy'],
    },
    {
      name: 'Behavioral',
      tone: 'success' as const,
      patterns: [
        'Chain of Responsibility',
        'Command',
        'Interpreter',
        'Iterator',
        'Mediator',
        'Memento',
        'Observer',
        'State',
        'Strategy',
        'Template Method',
        'Visitor',
      ],
    },
  ];

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-3">
        {groups.map((group, index) => (
          <motion.div
            key={group.name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="rounded-xl border border-slate-200 p-3 dark:border-white/10"
          >
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{group.name}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {group.patterns.map((pattern) => (
                <Pill key={pattern} tone={group.tone}>
                  {pattern}
                </Pill>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <p className="text-center text-[11px] text-slate-400">
        Start with the problem, then reach for the smallest pattern that removes the coupling.
      </p>
    </div>
  );
}

const registry: Record<InfographicId, { title: string; Component: () => React.ReactElement }> = {
  'type-hierarchy': { title: 'The TypeScript type universe', Component: TypeHierarchy },
  'union-narrowing': { title: 'How narrowing splits a union', Component: UnionNarrowing },
  generics: { title: 'How a type parameter is filled in', Component: GenericsViz },
  'event-loop': { title: 'The event loop in three lanes', Component: EventLoop },
  'structural-typing': { title: 'Structural typing, not nominal', Component: StructuralTyping },
  'utility-types': { title: 'Reshaping types with utilities', Component: UtilityTypes },
  'classes-oop': { title: 'A class blueprint', Component: ClassesOop },
  'conditional-types': { title: 'Conditional types as a type-level if', Component: ConditionalTypes },
  'module-graph': { title: 'How modules import from each other', Component: ModuleGraph },
  'runtime-validation': { title: 'From unknown to a safe type', Component: RuntimeValidation },
  'pattern-taxonomy': { title: 'The three families of design patterns', Component: PatternTaxonomy },
};

export function Infographic({ id }: { id: InfographicId }) {
  const entry = registry[id];
  if (!entry) return null;
  const { title, Component } = entry;
  return (
    <Card className="overflow-hidden bg-gradient-to-br from-white to-slate-50/80 dark:from-white/[0.04] dark:to-transparent">
      <div className="flex items-center gap-2 border-b border-slate-200/80 px-4 py-2.5 dark:border-white/10">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Diagram · {title}
        </p>
      </div>
      <div className="p-4">
        <Component />
      </div>
    </Card>
  );
}
