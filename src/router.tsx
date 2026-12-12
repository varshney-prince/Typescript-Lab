import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';

const DashboardPage = lazy(() =>
  import('@/features/dashboard/DashboardPage').then((module) => ({
    default: module.DashboardPage,
  })),
);
const CurriculumPage = lazy(() =>
  import('@/features/curriculum/CurriculumPage').then((module) => ({
    default: module.CurriculumPage,
  })),
);
const LessonPage = lazy(() =>
  import('@/features/lessons/LessonPage').then((module) => ({ default: module.LessonPage })),
);
const PlaygroundPage = lazy(() =>
  import('@/features/playground/PlaygroundPage').then((module) => ({
    default: module.PlaygroundPage,
  })),
);
const QuizPage = lazy(() =>
  import('@/features/quiz/QuizPage').then((module) => ({ default: module.QuizPage })),
);
const AchievementsPage = lazy(() =>
  import('@/features/achievements/AchievementsPage').then((module) => ({
    default: module.AchievementsPage,
  })),
);
const PatternsPage = lazy(() =>
  import('@/features/patterns/PatternsPage').then((module) => ({
    default: module.PatternsPage,
  })),
);
const GitPage = lazy(() =>
  import('@/features/git/GitPage').then((module) => ({
    default: module.GitPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('@/features/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'learn', element: <CurriculumPage /> },
      { path: 'learn/:moduleId/:lessonId', element: <LessonPage /> },
      { path: 'patterns', element: <PatternsPage /> },
      { path: 'git', element: <GitPage /> },
      { path: 'playground', element: <PlaygroundPage /> },
      { path: 'quiz/:quizId', element: <QuizPage /> },
      { path: 'achievements', element: <AchievementsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
