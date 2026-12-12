import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface QuizResult {
  bestScore: number;
  total: number;
  attempts: number;
  passed: boolean;
  perfect: boolean;
  lastAt: number;
}

interface ProgressState {
  xp: number;
  completedLessons: Record<string, number>;
  quizResults: Record<string, QuizResult>;
  lastLessonId: string | null;
  markLessonComplete: (lessonId: string, xpReward?: number) => boolean;
  setCurrentLesson: (lessonId: string) => void;
  recordQuiz: (quizId: string, score: number, total: number, passingScore: number) => QuizResult;
  reset: () => void;
}

const initialData = {
  xp: 0,
  completedLessons: {} as Record<string, number>,
  quizResults: {} as Record<string, QuizResult>,
  lastLessonId: null as string | null,
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialData,
      markLessonComplete: (lessonId, xpReward = 20) => {
        const { completedLessons, xp } = get();
        if (completedLessons[lessonId]) return false;
        set({
          completedLessons: { ...completedLessons, [lessonId]: Date.now() },
          xp: xp + xpReward,
        });
        return true;
      },
      setCurrentLesson: (lessonId) => set({ lastLessonId: lessonId }),
      recordQuiz: (quizId, score, total, passingScore) => {
        const { quizResults, xp } = get();
        const existing = quizResults[quizId];
        const passedNow = score >= passingScore;
        const perfectNow = score === total;
        const wasPassed = existing?.passed ?? false;
        const wasPerfect = existing?.perfect ?? false;

        let gained = 0;
        if (passedNow && !wasPassed) gained += 50;
        if (perfectNow && !wasPerfect) gained += 25;

        const result: QuizResult = {
          bestScore: Math.max(existing?.bestScore ?? 0, score),
          total,
          attempts: (existing?.attempts ?? 0) + 1,
          passed: wasPassed || passedNow,
          perfect: wasPerfect || perfectNow,
          lastAt: Date.now(),
        };

        set({
          quizResults: { ...quizResults, [quizId]: result },
          xp: xp + gained,
        });

        return result;
      },
      reset: () => set({ ...initialData }),
    }),
    { name: 'ts-lab-progress' },
  ),
);
