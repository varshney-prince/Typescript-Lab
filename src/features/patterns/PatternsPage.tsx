import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Boxes,
  Building2,
  Check,
  Copy,
  Eye,
  Factory,
  Feather,
  FileText,
  FolderTree,
  GitMerge,
  Hammer,
  History,
  Languages,
  Layers,
  LayoutGrid,
  Link2,
  MessagesSquare,
  Plug,
  Repeat,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Workflow,
} from 'lucide-react';
import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { Card, CardBody } from '@/components/ui/Card';
import { buttonVariants } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Infographic } from '@/components/infographics/Infographic';
import { Reveal } from '@/components/animations/Reveal';
import { getModule } from '@/content';
import { useProgressStore } from '@/store/progressStore';
import { cn } from '@/lib/utils';

type PatternCategory = 'Creational' | 'Structural' | 'Behavioral';
type PatternFilter = 'All' | PatternCategory;

interface PatternEntry {
  lessonId: string;
  name: string;
  category: PatternCategory;
  intent: string;
  tsTip: string;
  Icon: typeof Boxes;
  tone: BadgeTone;
}

const filters: PatternFilter[] = ['All', 'Creational', 'Structural', 'Behavioral'];

const categoryTone: Record<PatternCategory, BadgeTone> = {
  Creational: 'warning',
  Structural: 'accent',
  Behavioral: 'brand',
};

const patterns: PatternEntry[] = [
  {
    lessonId: 'dp-singleton',
    name: 'Singleton',
    category: 'Creational',
    intent: 'Guarantee one shared instance with a single access point.',
    tsTip: 'A module-level const is often the whole pattern. Keep global state at the application edge.',
    Icon: Boxes,
    tone: 'brand',
  },
  {
    lessonId: 'dp-factory',
    name: 'Factory',
    category: 'Creational',
    intent: 'Move object construction behind a function so callers depend on a contract.',
    tsTip: 'Return a discriminated union and let the compiler flag every switch that misses a variant.',
    Icon: Factory,
    tone: 'brand',
  },
  {
    lessonId: 'dp-builder',
    name: 'Builder',
    category: 'Creational',
    intent: 'Assemble a complex object step by step with named, fluent operations.',
    tsTip: 'Return a fresh object from build() so later builder calls cannot mutate a finished value.',
    Icon: Hammer,
    tone: 'brand',
  },
  {
    lessonId: 'dp-abstract-factory',
    name: 'Abstract Factory',
    category: 'Creational',
    intent: 'Create a matched family of related products behind one factory interface.',
    tsTip: 'Depend on the factory contract so a theme or platform can be swapped as a unit.',
    Icon: LayoutGrid,
    tone: 'brand',
  },
  {
    lessonId: 'dp-prototype',
    name: 'Prototype',
    category: 'Creational',
    intent: 'Clone a configured object instead of rebuilding it from scratch.',
    tsTip: 'Copy nested mutable state deliberately: spread syntax only clones one level.',
    Icon: Copy,
    tone: 'brand',
  },
  {
    lessonId: 'dp-adapter',
    name: 'Adapter',
    category: 'Structural',
    intent: 'Translate a foreign or legacy API into the interface your app already uses.',
    tsTip: 'Keep vendor types at the boundary. The adapter is also a clean seam for tests.',
    Icon: Plug,
    tone: 'accent',
  },
  {
    lessonId: 'dp-decorator',
    name: 'Decorator',
    category: 'Structural',
    intent: 'Wrap an object to add behaviour while keeping the same interface.',
    tsTip: 'A wrapper function with the same function type composes cleanly. Order changes the result.',
    Icon: Layers,
    tone: 'accent',
  },
  {
    lessonId: 'dp-facade',
    name: 'Facade',
    category: 'Structural',
    intent: 'Give callers one simple entrance to a group of related services.',
    tsTip: 'Name the facade method after the use case, not after the subsystem internals.',
    Icon: Building2,
    tone: 'accent',
  },
  {
    lessonId: 'dp-proxy',
    name: 'Proxy',
    category: 'Structural',
    intent: 'Control access to an object with a same-interface stand-in.',
    tsTip: 'Caching, lazy loading, and permission checks belong behind the proxy.',
    Icon: ShieldCheck,
    tone: 'accent',
  },
  {
    lessonId: 'dp-composite',
    name: 'Composite',
    category: 'Structural',
    intent: 'Treat a single item and a group of items through one recursive interface.',
    tsTip: 'Leaves and containers answer the same question; recursion lives inside the composite.',
    Icon: FolderTree,
    tone: 'accent',
  },
  {
    lessonId: 'dp-bridge',
    name: 'Bridge',
    category: 'Structural',
    intent: 'Separate an abstraction from its implementation so both vary independently.',
    tsTip: 'Compose two hierarchies instead of multiplying subclasses for every combination.',
    Icon: GitMerge,
    tone: 'accent',
  },
  {
    lessonId: 'dp-flyweight',
    name: 'Flyweight',
    category: 'Structural',
    intent: 'Share the heavy intrinsic state across many objects and pass the varying state in.',
    tsTip: 'Cache immutable flyweights by key; keep position, colour, and other per-use data outside.',
    Icon: Feather,
    tone: 'accent',
  },
  {
    lessonId: 'dp-strategy',
    name: 'Strategy',
    category: 'Behavioral',
    intent: 'Make interchangeable algorithms selectable at runtime.',
    tsTip: 'A function type is usually enough: take the varying behaviour as a parameter.',
    Icon: Route,
    tone: 'success',
  },
  {
    lessonId: 'dp-observer',
    name: 'Observer',
    category: 'Behavioral',
    intent: 'Publish events without knowing who subscribes to them.',
    tsTip: 'Model events with a typed map and return an unsubscribe function from every subscription.',
    Icon: Bell,
    tone: 'success',
  },
  {
    lessonId: 'dp-command',
    name: 'Command',
    category: 'Behavioral',
    intent: 'Package an action as a value so it can be queued, logged, or undone.',
    tsTip: 'An execute/undo interface plus a history stack gives you undo without coupling the invoker.',
    Icon: Terminal,
    tone: 'success',
  },
  {
    lessonId: 'dp-template-method',
    name: 'Template Method',
    category: 'Behavioral',
    intent: 'Fix the order of an algorithm in a base class and vary only the steps.',
    tsTip: 'Keep protected hooks narrow; deep inheritance is harder to change than composition.',
    Icon: FileText,
    tone: 'success',
  },
  {
    lessonId: 'dp-chain-of-responsibility',
    name: 'Chain of Responsibility',
    category: 'Behavioral',
    intent: 'Pass a request along handlers until one of them deals with it.',
    tsTip: 'Make terminal behaviour explicit and keep the chain acyclic.',
    Icon: Link2,
    tone: 'success',
  },
  {
    lessonId: 'dp-mediator',
    name: 'Mediator',
    category: 'Behavioral',
    intent: 'Coordinate components through a hub instead of direct peer references.',
    tsTip: 'Centralised rules reduce coupling, but watch for the mediator becoming a god object.',
    Icon: MessagesSquare,
    tone: 'success',
  },
  {
    lessonId: 'dp-memento',
    name: 'Memento',
    category: 'Behavioral',
    intent: 'Capture and restore state through an opaque snapshot.',
    tsTip: 'History should store snapshots, not read their internals. Cap depth when state is large.',
    Icon: History,
    tone: 'success',
  },
  {
    lessonId: 'dp-visitor',
    name: 'Visitor',
    category: 'Behavioral',
    intent: 'Add operations to a stable set of node types without editing every node.',
    tsTip: 'Great when operations change often; expensive when node types do.',
    Icon: Eye,
    tone: 'success',
  },
  {
    lessonId: 'dp-iterator',
    name: 'Iterator',
    category: 'Behavioral',
    intent: 'Traverse a collection without exposing how it stores its data.',
    tsTip: 'Implement Iterable<T> with a generator so for...of, spread, and Array.from all work.',
    Icon: Repeat,
    tone: 'success',
  },
  {
    lessonId: 'dp-state',
    name: 'State',
    category: 'Behavioral',
    intent: 'Let an object change behaviour when its internal mode changes.',
    tsTip: 'State objects own transitions; guard invalid moves instead of relying on boolean flags.',
    Icon: Workflow,
    tone: 'success',
  },
  {
    lessonId: 'dp-interpreter',
    name: 'Interpreter',
    category: 'Behavioral',
    intent: 'Evaluate a small language as a tree of composable expression objects.',
    tsTip: 'Great for tiny stable DSLs; move to a real parser when grammar complexity grows.',
    Icon: Languages,
    tone: 'success',
  },
];

const module = getModule('design-patterns');

export function PatternsPage() {
  const completedLessons = useProgressStore((state) => state.completedLessons);
  const [filter, setFilter] = useState<PatternFilter>('All');

  const visiblePatterns =
    filter === 'All' ? patterns : patterns.filter((pattern) => pattern.category === filter);
  const completedCount = patterns.filter((pattern) => completedLessons[pattern.lessonId]).length;
  const completionPct = Math.round((completedCount / patterns.length) * 100);

  return (
    <div className="space-y-8">
      <header className="overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-amber-500/10 via-transparent to-brand-500/10 p-6 sm:p-8 dark:border-white/10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Badge tone="warning" className="mb-3">
              <Sparkles className="h-3.5 w-3.5" /> Pattern library
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Design patterns, typed
            </h1>
            <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
              A field guide to the patterns that show up in real TypeScript code. Each card gives
              you the intent and the TypeScript angle, then links to a hands-on lesson.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                to="/learn/design-patterns/dp-intro"
                className={buttonVariants({ variant: 'primary', size: 'lg' })}
              >
                Start with the intro <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/quiz/quiz-design-patterns"
                className={buttonVariants({ variant: 'outline', size: 'lg' })}
              >
                <Target className="h-4 w-4" /> Test yourself
              </Link>
            </div>
          </div>

          <div className="w-full rounded-xl border border-slate-200/80 bg-white/60 p-4 lg:w-56 dark:border-white/10 dark:bg-white/5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Patterns explored
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {completedCount}
              <span className="text-sm font-medium text-slate-400"> / {patterns.length}</span>
            </p>
            <div className="mt-3">
              <ProgressBar value={completionPct} height="h-1.5" />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {completedCount === patterns.length
                ? 'Every pattern explored.'
                : 'Finish a lesson to mark it here.'}
            </p>
          </div>
        </div>
      </header>

      <Infographic id="pattern-taxonomy" />

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Browse by family</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {module?.tagline ?? 'Reusable solutions, typed'}
            </p>
          </div>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter patterns by category"
          >
            {filters.map((category) => {
              const active = filter === category;
              const count =
                category === 'All'
                  ? patterns.length
                  : patterns.filter((pattern) => pattern.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={active}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition',
                    active
                      ? 'border-brand-500 bg-brand-500 text-white shadow-sm'
                      : 'border-slate-200 bg-white/70 text-slate-600 hover:border-brand-300 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-brand-300',
                  )}
                >
                  {category}
                  <span
                    className={cn(
                      'rounded-full px-1.5 text-[10px]',
                      active ? 'bg-white/20' : 'bg-slate-100 dark:bg-white/10',
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {visiblePatterns.map((pattern, index) => {
            const lesson = module?.lessons.find((item) => item.id === pattern.lessonId);
            const isComplete = Boolean(completedLessons[pattern.lessonId]);
            const Icon = pattern.Icon;

            return (
              <Reveal key={pattern.lessonId} delay={index * 0.03}>
                <Card className="group h-full transition hover:-translate-y-0.5 hover:border-brand-500/30 hover:shadow-md">
                  <CardBody className="flex h-full flex-col gap-3 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          'grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-lg',
                          pattern.tone === 'brand' &&
                            'bg-gradient-to-br from-brand-500 to-brand-700 shadow-brand-600/20',
                          pattern.tone === 'accent' &&
                            'bg-gradient-to-br from-accent-500 to-accent-700 shadow-accent-600/20',
                          pattern.tone === 'success' &&
                            'bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-emerald-600/20',
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        {isComplete ? (
                          <Badge tone="success">
                            <Check className="h-3 w-3" /> Done
                          </Badge>
                        ) : null}
                        <Badge tone={categoryTone[pattern.category]}>{pattern.category}</Badge>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {pattern.name}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {pattern.intent}
                      </p>
                    </div>

                    <p className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5 text-xs leading-5 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                      <Sparkles className="mr-1 inline h-3 w-3 text-accent-500" />
                      {pattern.tsTip}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-white/10">
                      <span className="text-xs text-slate-400">
                        {lesson ? `${lesson.minutes} min · ${lesson.level}` : 'Lesson'}
                      </span>
                      <Link
                        to={`/learn/design-patterns/${pattern.lessonId}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 transition group-hover:gap-1.5 dark:text-brand-300"
                      >
                        Open lesson <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </CardBody>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Card className="overflow-hidden border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-brand-500/5">
        <CardBody className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Patterns are vocabulary, not a checklist
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Start with the problem, then choose the smallest pattern that removes the coupling.
            </p>
          </div>
          <Link
            to="/learn/design-patterns/dp-intro"
            className={buttonVariants({ variant: 'secondary', size: 'md' })}
          >
            Read the intro <ArrowRight className="h-4 w-4" />
          </Link>
        </CardBody>
      </Card>
    </div>
  );
}
