import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Flame,
  Play,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { buttonVariants } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { AnimatedNumber } from '@/components/animations/AnimatedNumber';
import { Reveal } from '@/components/animations/Reveal';
import { useProgressStats } from '@/hooks/useProgressStats';
import { useProgressStore } from '@/store/progressStore';
import {
  countCompletedInModule,
  findFirstIncompleteLesson,
  modules,
} from '@/content';
import { moduleIcon, accentMap } from '@/lib/moduleVisuals';
import { cn } from '@/lib/utils';

function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  tone,
}: {
  icon: typeof Zap;
  label: string;
  value: number;
  suffix?: string;
  tone: string;
}) {
  return (
    <Card>
      <CardBody className="flex items-center gap-3 p-4">
        <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl', tone)}>
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
          <p className="text-xl font-bold text-slate-900 dark:text-white">
            <AnimatedNumber value={value} />
            {suffix ? <span className="ml-0.5 text-sm font-medium text-slate-400">{suffix}</span> : null}
          </p>
        </div>
      </CardBody>
    </Card>
  );
}

export function DashboardPage() {
  const stats = useProgressStats();
  const completedLessons = useProgressStore((state) => state.completedLessons);
  const nextLesson = findFirstIncompleteLesson(completedLessons);
  const allDone = !nextLesson;

  return (
    <div className="space-y-14">
      <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge tone="brand" className="mb-4">
              <Sparkles className="h-3.5 w-3.5" /> Interactive · Hands-on · Free
            </Badge>
            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Learn TypeScript <span className="text-gradient">by doing.</span>
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-7 text-slate-600 dark:text-slate-300">
              Read short, focused lessons, run real TypeScript in your browser, and prove your
              knowledge with quizzes. No setup, no installs — just open an editor and go.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={
                  nextLesson
                    ? `/learn/${nextLesson.module.id}/${nextLesson.lesson.id}`
                    : '/learn'
                }
                className={buttonVariants({ size: 'lg' })}
              >
                <Play className="h-4 w-4" />
                {allDone ? 'Review lessons' : 'Start learning'}
              </Link>
              <Link to="/playground" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
                <Code2 className="h-4 w-4" />
                Open playground
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-brand-500" /> {stats.totalLessons} lessons
              </span>
              <span className="flex items-center gap-2">
                <Target className="h-4 w-4 text-accent-500" /> {stats.totalQuizzes} quizzes
              </span>
              <span className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-500" /> Live code execution
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <Card className="relative z-10 overflow-hidden">
            <CardBody className="flex items-center gap-6">
              <ProgressRing value={stats.lessonsPct} size={132} strokeWidth={11}>
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  <AnimatedNumber value={stats.lessonsPct} />%
                </span>
                <span className="text-[11px] text-slate-400">completed</span>
              </ProgressRing>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Your level</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">
                    {stats.level} <span className="text-sm font-medium text-slate-400">· {stats.xp} XP</span>
                  </p>
                </div>
                <ProgressBar value={stats.levelInfo.pct} />
                <p className="text-xs text-slate-400">
                  {stats.levelInfo.needed - stats.levelInfo.into} XP to level {stats.level + 1}
                </p>
              </div>
            </CardBody>
          </Card>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-6 -left-4 z-20 hidden rounded-xl border border-slate-200 bg-slate-950 px-4 py-3 font-mono text-xs text-slate-300 shadow-xl sm:block dark:border-white/10"
          >
            <span className="text-accent-400">type</span> Status ={' '}
            <span className="text-emerald-400">'idle'</span> |{' '}
            <span className="text-emerald-400">'loading'</span> |{' '}
            <span className="text-emerald-400">'done'</span>;
          </motion.div>
        </motion.div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={BookOpen}
          label="Lessons done"
          value={stats.completedCount}
          suffix={`/ ${stats.totalLessons}`}
          tone="bg-brand-500/10 text-brand-500"
        />
        <StatCard
          icon={Target}
          label="Quizzes passed"
          value={stats.quizzesPassed}
          suffix={`/ ${stats.totalQuizzes}`}
          tone="bg-accent-500/10 text-accent-500"
        />
        <StatCard
          icon={Zap}
          label="Total XP"
          value={stats.xp}
          tone="bg-amber-500/10 text-amber-500"
        />
        <StatCard
          icon={Flame}
          label="Current level"
          value={stats.level}
          tone="bg-rose-500/10 text-rose-500"
        />
      </section>

      <Reveal>
        <section>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {allDone ? 'All lessons complete' : 'Continue learning'}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {allDone
                  ? 'Nice work! Revisit any module or try a quiz.'
                  : 'Pick up right where you left off.'}
              </p>
            </div>
            <Link
              to="/learn"
              className="hidden items-center gap-1 text-sm font-medium text-brand-600 hover:underline sm:flex dark:text-brand-300"
            >
              Full curriculum <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {nextLesson ? (
            <Card className="overflow-hidden">
              <CardBody className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span
                    className={cn(
                      'grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white',
                      accentMap[nextLesson.module.accent].gradient,
                    )}
                  >
                    {(() => {
                      const Icon = moduleIcon[nextLesson.module.icon];
                      return <Icon className="h-6 w-6" />;
                    })()}
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      {nextLesson.module.title}
                    </p>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {nextLesson.lesson.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                      {nextLesson.lesson.summary}
                    </p>
                  </div>
                </div>
                <Link
                  to={`/learn/${nextLesson.module.id}/${nextLesson.lesson.id}`}
                  className={cn(buttonVariants({ size: 'md' }), 'shrink-0')}
                >
                  Continue <ArrowRight className="h-4 w-4" />
                </Link>
              </CardBody>
            </Card>
          ) : (
            <Card>
              <CardBody className="flex items-center gap-3">
                <Trophy className="h-6 w-6 text-amber-500" />
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  You have completed every lesson. Explore the{' '}
                  <Link to="/learn" className="font-medium text-brand-600 dark:text-brand-300">
                    curriculum
                  </Link>{' '}
                  to review.
                </p>
              </CardBody>
            </Card>
          )}
        </section>
      </Reveal>

      <Reveal>
        <section>
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Your learning path
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {modules.map((module, index) => {
              const Icon = moduleIcon[module.icon];
              const accent = accentMap[module.accent];
              const done = countCompletedInModule(module, completedLessons);
              const pct = Math.round((done / module.lessons.length) * 100);
              return (
                <Reveal key={module.id} delay={index * 0.03}>
                  <Link
                    to={`/learn/${module.id}/${module.lessons[0].id}`}
                    className="group block rounded-2xl border border-slate-200/80 bg-white/60 p-4 transition hover:border-brand-400/40 hover:shadow-lg hover:shadow-brand-500/5 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          'grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white',
                          accent.gradient,
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                            {module.title}
                          </h3>
                          <span className="shrink-0 text-xs text-slate-400">
                            {done}/{module.lessons.length}
                          </span>
                        </div>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {module.tagline}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <ProgressBar value={pct} height="h-1.5" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-brand-500/5 to-accent-500/5 p-6 dark:border-white/10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <Trophy className="h-5 w-5 text-amber-500" /> Achievements
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                You have unlocked {stats.unlockedBadges.length} of {stats.badges.length} badges.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {stats.badges.slice(0, 5).map((badge) => (
                  <span
                    key={badge.id}
                    title={badge.name}
                    className={cn(
                      'grid h-9 w-9 place-items-center rounded-full border-2 border-white text-xs dark:border-slate-900',
                      badge.unlocked
                        ? 'bg-gradient-to-br from-brand-500 to-accent-600 text-white'
                        : 'bg-slate-200 text-slate-400 dark:bg-white/10',
                    )}
                  >
                    {badge.unlocked ? <Sparkles className="h-4 w-4" /> : '?'}
                  </span>
                ))}
              </div>
              <Link to="/achievements" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
