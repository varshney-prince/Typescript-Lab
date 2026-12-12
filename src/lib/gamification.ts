export const XP_PER_LEVEL = 100;

export function levelFromXp(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function levelProgress(xp: number): { level: number; into: number; needed: number; pct: number } {
  const into = xp % XP_PER_LEVEL;
  return {
    level: levelFromXp(xp),
    into,
    needed: XP_PER_LEVEL,
    pct: Math.round((into / XP_PER_LEVEL) * 100),
  };
}

export interface BadgeStats {
  completedLessons: number;
  totalLessons: number;
  quizzesPassed: number;
  totalQuizzes: number;
  hasPerfectQuiz: boolean;
  xp: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: 'sparkles' | 'rocket' | 'target' | 'trophy' | 'flame' | 'star';
  unlocked: boolean;
  progress: number;
  goal: number;
}

export function computeBadges(stats: BadgeStats): Badge[] {
  const lessons = (goal: number) => ({
    progress: Math.min(stats.completedLessons, goal),
    goal,
  });
  const quizzes = (goal: number) => ({
    progress: Math.min(stats.quizzesPassed, goal),
    goal,
  });

  return [
    {
      id: 'first-steps',
      name: 'First Steps',
      description: 'Complete your very first lesson.',
      icon: 'sparkles',
      unlocked: stats.completedLessons >= 1,
      progress: Math.min(stats.completedLessons, 1),
      goal: 1,
    },
    {
      id: 'type-explorer',
      name: 'Type Explorer',
      description: 'Complete 5 lessons on your journey.',
      icon: 'rocket',
      unlocked: stats.completedLessons >= 5,
      ...lessons(5),
    },
    {
      id: 'quiz-rookie',
      name: 'Quiz Rookie',
      description: 'Pass your first quiz.',
      icon: 'target',
      unlocked: stats.quizzesPassed >= 1,
      ...quizzes(1),
    },
    {
      id: 'perfectionist',
      name: 'Perfectionist',
      description: 'Score 100% on any quiz.',
      icon: 'star',
      unlocked: stats.hasPerfectQuiz,
      progress: stats.hasPerfectQuiz ? 1 : 0,
      goal: 1,
    },
    {
      id: 'half-way',
      name: 'Half Way There',
      description: 'Complete half of all lessons.',
      icon: 'flame',
      unlocked: stats.completedLessons >= Math.ceil(stats.totalLessons / 2),
      progress: Math.min(stats.completedLessons, Math.ceil(stats.totalLessons / 2)),
      goal: Math.max(1, Math.ceil(stats.totalLessons / 2)),
    },
    {
      id: 'ts-master',
      name: 'TypeScript Master',
      description: 'Complete every lesson and pass every quiz.',
      icon: 'trophy',
      unlocked:
        stats.totalLessons > 0 &&
        stats.completedLessons >= stats.totalLessons &&
        stats.quizzesPassed >= stats.totalQuizzes,
      progress: Math.min(
        stats.completedLessons + stats.quizzesPassed,
        stats.totalLessons + stats.totalQuizzes,
      ),
      goal: Math.max(1, stats.totalLessons + stats.totalQuizzes),
    },
  ];
}
