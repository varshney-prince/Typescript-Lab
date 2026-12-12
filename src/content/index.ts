import type { Lesson, Module, Quiz } from '@/content/types';
import { gettingStarted } from '@/content/modules/getting-started';
import { typesBasics } from '@/content/modules/types-basics';
import { functions } from '@/content/modules/functions';
import { objectsInterfaces } from '@/content/modules/objects-interfaces';
import { classesOop } from '@/content/modules/classes-oop';
import { unionsNarrowing } from '@/content/modules/unions-narrowing';
import { generics } from '@/content/modules/generics';
import { utilityTypes } from '@/content/modules/utility-types';
import { advancedTypes } from '@/content/modules/advanced-types';
import { modulesTooling } from '@/content/modules/modules-tooling';
import { errorHandling } from '@/content/modules/error-handling';
import { asyncModule } from '@/content/modules/async';
import { typeSafeApis } from '@/content/modules/type-safe-apis';
import { designPatterns } from '@/content/modules/design-patterns';
import { quizzes } from '@/content/quizzes';

export const modules: Module[] = [
  gettingStarted,
  typesBasics,
  functions,
  objectsInterfaces,
  classesOop,
  unionsNarrowing,
  generics,
  utilityTypes,
  advancedTypes,
  modulesTooling,
  errorHandling,
  asyncModule,
  typeSafeApis,
  designPatterns,
];

export const allQuizzes: Quiz[] = quizzes;

export interface FlatLesson {
  module: Module;
  lesson: Lesson;
  index: number;
  globalIndex: number;
}

export const flatLessons: FlatLesson[] = modules.flatMap((module) =>
  module.lessons.map((lesson, index) => ({ module, lesson, index, globalIndex: 0 })),
).map((entry, globalIndex) => ({ ...entry, globalIndex }));

export const totalLessons = flatLessons.length;
export const totalQuizzes = allQuizzes.length;

export function getModule(moduleId: string): Module | undefined {
  return modules.find((module) => module.id === moduleId);
}

export function getQuiz(quizId: string): Quiz | undefined {
  return allQuizzes.find((quiz) => quiz.id === quizId);
}

export function getModuleQuiz(moduleId: string): Quiz | undefined {
  return allQuizzes.find((quiz) => quiz.moduleId === moduleId);
}

export interface LessonContext {
  module: Module;
  lesson: Lesson;
  index: number;
  total: number;
  previous: FlatLesson | null;
  next: FlatLesson | null;
}

export function getLessonContext(
  moduleId: string,
  lessonId: string,
): LessonContext | undefined {
  const flat = flatLessons.find(
    (entry) => entry.module.id === moduleId && entry.lesson.id === lessonId,
  );
  if (!flat) return undefined;

  return {
    module: flat.module,
    lesson: flat.lesson,
    index: flat.index,
    total: flat.module.lessons.length,
    previous: flatLessons[flat.globalIndex - 1] ?? null,
    next: flatLessons[flat.globalIndex + 1] ?? null,
  };
}

export function findFirstIncompleteLesson(
  completedLessons: Record<string, number>,
): FlatLesson | undefined {
  return flatLessons.find((entry) => !completedLessons[entry.lesson.id]);
}

export function countModuleLessons(module: Module): number {
  return module.lessons.length;
}

export function countCompletedInModule(
  module: Module,
  completedLessons: Record<string, number>,
): number {
  return module.lessons.filter((lesson) => completedLessons[lesson.id]).length;
}

export { quizzes } from '@/content/quizzes';
