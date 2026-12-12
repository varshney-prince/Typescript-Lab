import { beforeEach, describe, expect, it } from 'vitest';
import { useProgressStore } from '@/store/progressStore';

beforeEach(() => {
  useProgressStore.getState().reset();
});

describe('progressStore', () => {
  it('awards XP once when a lesson is completed', () => {
    const first = useProgressStore.getState().markLessonComplete('lesson-1');
    expect(first).toBe(true);
    expect(useProgressStore.getState().xp).toBe(20);

    const second = useProgressStore.getState().markLessonComplete('lesson-1');
    expect(second).toBe(false);
    expect(useProgressStore.getState().xp).toBe(20);
    expect(useProgressStore.getState().completedLessons['lesson-1']).toBeGreaterThan(0);
  });

  it('awards XP for the first pass and first perfect score only', () => {
    useProgressStore.getState().recordQuiz('quiz-1', 3, 4, 3);
    expect(useProgressStore.getState().xp).toBe(50);

    useProgressStore.getState().recordQuiz('quiz-1', 4, 4, 3);
    expect(useProgressStore.getState().xp).toBe(75);

    useProgressStore.getState().recordQuiz('quiz-1', 4, 4, 3);
    expect(useProgressStore.getState().xp).toBe(75);

    const result = useProgressStore.getState().quizResults['quiz-1'];
    expect(result.attempts).toBe(3);
    expect(result.bestScore).toBe(4);
    expect(result.passed).toBe(true);
    expect(result.perfect).toBe(true);
  });

  it('keeps the best score across attempts', () => {
    useProgressStore.getState().recordQuiz('quiz-2', 4, 5, 3);
    useProgressStore.getState().recordQuiz('quiz-2', 2, 5, 3);
    expect(useProgressStore.getState().quizResults['quiz-2'].bestScore).toBe(4);
  });

  it('resets all progress', () => {
    useProgressStore.getState().markLessonComplete('lesson-1');
    useProgressStore.getState().recordQuiz('quiz-1', 4, 4, 3);
    useProgressStore.getState().reset();
    const state = useProgressStore.getState();
    expect(state.xp).toBe(0);
    expect(state.completedLessons).toEqual({});
    expect(state.quizResults).toEqual({});
  });
});
