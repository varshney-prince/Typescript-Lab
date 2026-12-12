import { describe, expect, it } from 'vitest';
import { computeBadges, levelFromXp, levelProgress } from '@/lib/gamification';

describe('gamification', () => {
  it('computes levels from XP', () => {
    expect(levelFromXp(0)).toBe(1);
    expect(levelFromXp(99)).toBe(1);
    expect(levelFromXp(100)).toBe(2);
    expect(levelFromXp(250)).toBe(3);
  });

  it('reports progress inside the current level', () => {
    const progress = levelProgress(150);
    expect(progress.level).toBe(2);
    expect(progress.into).toBe(50);
    expect(progress.pct).toBe(50);
  });

  it('unlocks badges based on stats', () => {
    const badges = computeBadges({
      completedLessons: 5,
      totalLessons: 14,
      quizzesPassed: 1,
      totalQuizzes: 7,
      hasPerfectQuiz: true,
      xp: 120,
    });

    const byId = Object.fromEntries(badges.map((badge) => [badge.id, badge]));
    expect(byId['first-steps'].unlocked).toBe(true);
    expect(byId['type-explorer'].unlocked).toBe(true);
    expect(byId['quiz-rookie'].unlocked).toBe(true);
    expect(byId['perfectionist'].unlocked).toBe(true);
    expect(byId['half-way'].unlocked).toBe(false);
    expect(byId['ts-master'].unlocked).toBe(false);
  });
});
