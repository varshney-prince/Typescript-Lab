import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  Clock,
  ListChecks,
  Play,
  Target,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button, buttonVariants } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Reveal } from '@/components/animations/Reveal';
import { LessonSectionView } from '@/components/lesson/LessonSectionView';
import { LiveEditor } from '@/components/editor/LiveEditor';
import { getLessonContext, getModuleQuiz, countCompletedInModule } from '@/content';
import { useProgressStore } from '@/store/progressStore';
import { useToastStore } from '@/store/toastStore';
import { moduleIcon, accentMap } from '@/lib/moduleVisuals';
import { cn } from '@/lib/utils';
import { NotFoundPage } from '@/features/NotFoundPage';

export function LessonPage() {
  const { moduleId = '', lessonId = '' } = useParams();
  const context = getLessonContext(moduleId, lessonId);
  const completedLessons = useProgressStore((state) => state.completedLessons);
  const markLessonComplete = useProgressStore((state) => state.markLessonComplete);
  const setCurrentLesson = useProgressStore((state) => state.setCurrentLesson);
  const pushToast = useToastStore((state) => state.push);

  useEffect(() => {
    if (context) setCurrentLesson(context.lesson.id);
  }, [context, setCurrentLesson]);

  if (!context) return <NotFoundPage />;

  const { module, lesson, index, total, previous, next } = context;
  const isComplete = Boolean(completedLessons[lesson.id]);
  const Icon = moduleIcon[module.icon];
  const accent = accentMap[module.accent];
  const quiz = getModuleQuiz(module.id);
  const done = countCompletedInModule(module, completedLessons);
  const pct = Math.round((done / total) * 100);

  const handleComplete = () => {
    if (isComplete) {
      pushToast({ tone: 'info', title: 'Already completed', description: 'Nice — keep going!' });
      return;
    }
    markLessonComplete(lesson.id);
    pushToast({
      tone: 'success',
      title: 'Lesson complete',
      description: '+20 XP added to your total.',
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
      <article className="min-w-0">
        <nav className="mb-5 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
          <Link to="/learn" className="transition hover:text-brand-600 dark:hover:text-brand-300">
            Learn
          </Link>
          <span>/</span>
          <span className="truncate font-medium text-slate-700 dark:text-slate-200">
            {module.title}
          </span>
        </nav>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset',
                accent.bg,
                accent.text,
                accent.ring,
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {module.title}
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
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Clock className="h-3.5 w-3.5" />
              {lesson.minutes} min read
            </span>
            <span className="text-xs text-slate-400">
              Lesson {index + 1} of {total}
            </span>
            {isComplete ? (
              <Badge tone="success">
                <CircleCheck className="h-3.5 w-3.5" /> Completed
              </Badge>
            ) : null}
          </div>

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {lesson.title}
            </h1>
            <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">{lesson.summary}</p>
          </div>

          <Card className="bg-gradient-to-br from-brand-500/5 to-accent-500/5">
            <CardBody className="p-4">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <ListChecks className="h-4 w-4 text-brand-500" /> What you will learn
              </p>
              <ul className="grid gap-1.5 sm:grid-cols-2">
                {lesson.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {objective}
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </header>

        <div className="mt-8 space-y-7">
          {lesson.sections.map((section, sectionIndex) => (
            <Reveal key={sectionIndex} delay={0.02}>
              <LessonSectionView section={section} />
            </Reveal>
          ))}
        </div>

        {lesson.starterCode ? (
          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">Practice</h2>
            <LiveEditor initialCode={lesson.starterCode} solutionCode={lesson.solutionCode} />
          </div>
        ) : null}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            onClick={handleComplete}
            variant={isComplete ? 'outline' : 'primary'}
            size="lg"
          >
            <CircleCheck className="h-4 w-4" />
            {isComplete ? 'Completed' : 'Mark as complete (+20 XP)'}
          </Button>

          <div className="flex items-center gap-2">
            {previous ? (
              <Link
                to={`/learn/${previous.module.id}/${previous.lesson.id}`}
                className={buttonVariants({ variant: 'outline', size: 'md' })}
              >
                <ArrowLeft className="h-4 w-4" /> Previous
              </Link>
            ) : null}
            {next ? (
              <Link
                to={`/learn/${next.module.id}/${next.lesson.id}`}
                className={buttonVariants({ variant: 'secondary', size: 'md' })}
              >
                Next <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        </div>

        {quiz ? (
          <Card className="mt-8 overflow-hidden border-accent-500/30 bg-gradient-to-br from-accent-500/10 to-brand-500/5">
            <CardBody className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-500/15 text-accent-500">
                  <Target className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Ready to test yourself?
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {quiz.title} · {quiz.questions.length} questions
                  </p>
                </div>
              </div>
              <Link to={`/quiz/${quiz.id}`} className={buttonVariants({ size: 'md' })}>
                Take quiz <ArrowRight className="h-4 w-4" />
              </Link>
            </CardBody>
          </Card>
        ) : null}
      </article>

      <aside className="hidden lg:block">
        <div className="sticky top-24 space-y-4">
          <Card>
            <CardBody className="p-4">
              <div className="flex items-center gap-2">
                <span className={cn('grid h-8 w-8 place-items-center rounded-lg text-white', 'bg-gradient-to-br', accent.gradient)}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {module.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    {done}/{total} lessons complete
                  </p>
                </div>
              </div>
              <div className="mt-3">
                <ProgressBar value={pct} height="h-1.5" />
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody className="p-2">
              <p className="px-2 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                In this module
              </p>
              <ul className="space-y-0.5">
                {module.lessons.map((item, itemIndex) => {
                  const active = item.id === lesson.id;
                  const completed = Boolean(completedLessons[item.id]);
                  return (
                    <li key={item.id}>
                      <Link
                        to={`/learn/${module.id}/${item.id}`}
                        className={cn(
                          'flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition',
                          active
                            ? 'bg-brand-500/10 font-medium text-brand-700 dark:text-brand-300'
                            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5',
                        )}
                      >
                        <span
                          className={cn(
                            'grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold',
                            completed
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : active
                                ? 'bg-brand-500 text-white'
                                : 'bg-slate-100 text-slate-400 dark:bg-white/10',
                          )}
                        >
                          {completed ? <Check className="h-3 w-3" /> : itemIndex + 1}
                        </span>
                        <span className="truncate">{item.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {quiz ? (
                <Link
                  to={`/quiz/${quiz.id}`}
                  className="mt-1 flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-accent-600 transition hover:bg-accent-500/10 dark:text-accent-300"
                >
                  <Play className="h-3.5 w-3.5" />
                  Module quiz
                </Link>
              ) : null}
            </CardBody>
          </Card>
        </div>
      </aside>
    </div>
  );
}
