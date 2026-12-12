import { Link } from 'react-router-dom';
import { ArrowRight, Check, Circle, Clock, Target } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Reveal } from '@/components/animations/Reveal';
import { modules, countCompletedInModule, getModuleQuiz } from '@/content';
import { useProgressStore } from '@/store/progressStore';
import { useProgressStats } from '@/hooks/useProgressStats';
import { moduleIcon, accentMap } from '@/lib/moduleVisuals';
import { cn } from '@/lib/utils';

export function CurriculumPage() {
  const completedLessons = useProgressStore((state) => state.completedLessons);
  const quizResults = useProgressStore((state) => state.quizResults);
  const stats = useProgressStats();

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="brand" className="mb-3">
              Curriculum
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              The learning path
            </h1>
            <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
              {modules.length} modules, from your first annotation to type-safe APIs — and
              everything in between. Work through them in order, or jump to whatever you need.
            </p>
          </div>
          <div className="w-full max-w-xs">
            <div className="mb-1.5 flex justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Overall progress</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {stats.completedCount}/{stats.totalLessons} lessons
              </span>
            </div>
            <ProgressBar value={stats.lessonsPct} />
          </div>
        </div>
      </header>

      <div className="space-y-5">
        {modules.map((module, moduleIndex) => {
          const Icon = moduleIcon[module.icon];
          const accent = accentMap[module.accent];
          const done = countCompletedInModule(module, completedLessons);
          const pct = Math.round((done / module.lessons.length) * 100);
          const quiz = getModuleQuiz(module.id);
          const quizResult = quiz ? quizResults[quiz.id] : undefined;

          return (
            <Reveal key={module.id} delay={moduleIndex * 0.03}>
              <Card className="overflow-hidden">
                <div className="flex flex-col gap-4 border-b border-slate-200/80 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
                  <div className="flex items-start gap-3.5">
                    <span
                      className={cn(
                        'grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg',
                        accent.gradient,
                      )}
                    >
                      <Icon className="h-5.5 w-5.5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                          {module.title}
                        </h2>
                        <Badge tone="neutral">Module {moduleIndex + 1}</Badge>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {module.description}
                      </p>
                    </div>
                  </div>
                  <div className="w-full shrink-0 sm:w-40">
                    <div className="mb-1 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        {done}/{module.lessons.length}
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <ProgressBar value={pct} height="h-1.5" />
                  </div>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-white/5">
                  {module.lessons.map((lesson, lessonIndex) => {
                    const isDone = Boolean(completedLessons[lesson.id]);
                    return (
                      <Link
                        key={lesson.id}
                        to={`/learn/${module.id}/${lesson.id}`}
                        className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50 dark:hover:bg-white/[0.03]"
                      >
                        <span
                          className={cn(
                            'grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold',
                            isDone
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : 'bg-slate-100 text-slate-400 dark:bg-white/10',
                          )}
                        >
                          {isDone ? <Check className="h-4 w-4" /> : lessonIndex + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-slate-800 group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-brand-300">
                            {lesson.title}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {lesson.summary}
                          </p>
                        </div>
                        <div className="hidden items-center gap-3 text-xs text-slate-400 sm:flex">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {lesson.minutes}m
                          </span>
                          <Badge
                            tone={
                              lesson.level === 'beginner'
                                ? 'success'
                                : lesson.level === 'intermediate'
                                  ? 'warning'
                                  : 'danger'
                            }
                          >
                            {lesson.level}
                          </Badge>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand-500" />
                      </Link>
                    );
                  })}

                  {quiz ? (
                    <Link
                      to={`/quiz/${quiz.id}`}
                      className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50 dark:hover:bg-white/[0.03]"
                    >
                      <span
                        className={cn(
                          'grid h-7 w-7 shrink-0 place-items-center rounded-full',
                          quizResult?.passed
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : 'bg-accent-500/15 text-accent-500',
                        )}
                      >
                        {quizResult?.passed ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Target className="h-4 w-4" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-800 group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-brand-300">
                          {quiz.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {quiz.questions.length} questions
                          {quizResult
                            ? ` · Best ${quizResult.bestScore}/${quizResult.total}`
                            : ' · Not attempted'}
                        </p>
                      </div>
                      <Circle className="h-2 w-2 fill-accent-500 text-accent-500" />
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand-500" />
                    </Link>
                  ) : null}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
