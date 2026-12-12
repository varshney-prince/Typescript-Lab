import { useState } from 'react';
import {
  Flame,
  RotateCcw,
  Rocket,
  Sparkles,
  Star,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { AnimatedNumber } from '@/components/animations/AnimatedNumber';
import { useProgressStats } from '@/hooks/useProgressStats';
import { useProgressStore } from '@/store/progressStore';
import { useToastStore } from '@/store/toastStore';
import { cn } from '@/lib/utils';
import type { Badge as BadgeModel } from '@/lib/gamification';

const badgeIcons: Record<BadgeModel['icon'], typeof Sparkles> = {
  sparkles: Sparkles,
  rocket: Rocket,
  target: Target,
  trophy: Trophy,
  flame: Flame,
  star: Star,
};

export function AchievementsPage() {
  const stats = useProgressStats();
  const reset = useProgressStore((state) => state.reset);
  const pushToast = useToastStore((state) => state.push);
  const [confirming, setConfirming] = useState(false);

  const handleReset = () => {
    if (!confirming) {
      setConfirming(true);
      window.setTimeout(() => setConfirming(false), 4000);
      return;
    }
    reset();
    setConfirming(false);
    pushToast({ tone: 'info', title: 'Progress reset', description: 'Start fresh whenever you like.' });
  };

  return (
    <div className="space-y-8">
      <header>
        <Badge tone="accent" className="mb-3">
          <Trophy className="h-3.5 w-3.5" /> Achievements
        </Badge>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Your progress
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
          Earn XP by completing lessons and passing quizzes. Unlock badges as you move through the
          curriculum.
        </p>
      </header>

      <Card className="overflow-hidden bg-gradient-to-br from-brand-500/10 via-transparent to-accent-500/10">
        <CardBody className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
          <div className="flex items-center gap-4">
            <span className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-600 text-white shadow-lg shadow-brand-600/30">
              <Zap className="h-9 w-9" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Current level</p>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                Level {stats.level}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                <AnimatedNumber value={stats.xp} /> XP total
              </p>
            </div>
          </div>
          <div>
            <div className="mb-1.5 flex justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>
                {stats.levelInfo.into} / {stats.levelInfo.needed} XP to level {stats.level + 1}
              </span>
              <span>{stats.levelInfo.pct}%</span>
            </div>
            <ProgressBar value={stats.levelInfo.pct} height="h-2.5" />
          </div>
        </CardBody>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: 'Lessons completed', value: stats.completedCount, total: stats.totalLessons },
          { label: 'Quizzes passed', value: stats.quizzesPassed, total: stats.totalQuizzes },
          { label: 'Badges unlocked', value: stats.unlockedBadges.length, total: stats.badges.length },
        ].map((item) => (
          <Card key={item.label}>
            <CardBody className="p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                <AnimatedNumber value={item.value} />
                <span className="ml-1 text-sm font-medium text-slate-400">/ {item.total}</span>
              </p>
            </CardBody>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">Badges</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stats.badges.map((badge) => {
            const Icon = badgeIcons[badge.icon];
            const pct = Math.round((badge.progress / badge.goal) * 100);
            return (
              <Card
                key={badge.id}
                className={cn(
                  'transition',
                  badge.unlocked
                    ? 'border-brand-500/30 bg-gradient-to-br from-brand-500/5 to-accent-500/5'
                    : 'opacity-80',
                )}
              >
                <CardBody className="space-y-3 p-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'grid h-11 w-11 shrink-0 place-items-center rounded-xl',
                        badge.unlocked
                          ? 'bg-gradient-to-br from-brand-500 to-accent-600 text-white shadow-lg shadow-brand-600/20'
                          : 'bg-slate-200 text-slate-400 dark:bg-white/10',
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {badge.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {badge.unlocked ? 'Unlocked' : `Locked · ${badge.progress}/${badge.goal}`}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                    {badge.description}
                  </p>
                  <ProgressBar value={pct} height="h-1.5" />
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>

      <Card className="border-rose-500/20">
        <CardBody className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Reset progress</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Clear completed lessons, quiz scores and XP. This cannot be undone.
            </p>
          </div>
          <Button
            variant={confirming ? 'danger' : 'outline'}
            size="sm"
            onClick={handleReset}
            className="shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            {confirming ? 'Click again to confirm' : 'Reset progress'}
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
