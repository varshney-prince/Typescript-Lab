import { useMemo } from 'react';
import { totalLessons, totalQuizzes } from '@/content';
import { useProgressStore } from '@/store/progressStore';
import { computeBadges, levelFromXp, levelProgress } from '@/lib/gamification';
import { percentage } from '@/lib/utils';

export function useProgressStats() {
  const completedLessons = useProgressStore((state) => state.completedLessons);
  const quizResults = useProgressStore((state) => state.quizResults);
  const xp = useProgressStore((state) => state.xp);

  return useMemo(() => {
    const completedCount = Object.keys(completedLessons).length;
    const results = Object.values(quizResults);
    const quizzesPassed = results.filter((result) => result.passed).length;
    const hasPerfectQuiz = results.some((result) => result.perfect);
    const level = levelFromXp(xp);
    const levelInfo = levelProgress(xp);

    const badges = computeBadges({
      completedLessons: completedCount,
      totalLessons,
      quizzesPassed,
      totalQuizzes,
      hasPerfectQuiz,
      xp,
    });

    return {
      xp,
      level,
      levelInfo,
      completedCount,
      totalLessons,
      quizzesPassed,
      totalQuizzes,
      hasPerfectQuiz,
      lessonsPct: percentage(completedCount, totalLessons),
      quizzesPct: percentage(quizzesPassed, totalQuizzes),
      badges,
      unlockedBadges: badges.filter((badge) => badge.unlocked),
    };
  }, [completedLessons, quizResults, xp]);
}
