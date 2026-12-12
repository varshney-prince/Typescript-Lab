import { describe, expect, it } from 'vitest';
import { allQuizzes, flatLessons, getLessonContext, modules } from '@/content';
import { transpileTypeScript } from '@/lib/runner/transpile';
import { executeSnippet } from '@/lib/runner/execute';

describe('content integrity', () => {
  it('has unique lesson ids and unique quiz ids', () => {
    const lessonIds = flatLessons.map((entry) => entry.lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);

    const quizIds = allQuizzes.map((quiz) => quiz.id);
    expect(new Set(quizIds).size).toBe(quizIds.length);
  });

  it('wires lesson quizzes to existing quizzes and the right module', () => {
    const quizzesById = new Map(allQuizzes.map((quiz) => [quiz.id, quiz]));
    for (const { lesson, module } of flatLessons) {
      expect(lesson.moduleId).toBe(module.id);
      if (lesson.quizId) {
        const quiz = quizzesById.get(lesson.quizId);
        expect(quiz, `missing quiz ${lesson.quizId}`).toBeDefined();
        expect(quiz?.moduleId).toBe(module.id);
      }
    }
  });

  it('gives each module at least one lesson and a quiz', () => {
    for (const module of modules) {
      expect(module.lessons.length).toBeGreaterThan(0);
      const quiz = allQuizzes.find((item) => item.moduleId === module.id);
      expect(quiz, `module ${module.id} has no quiz`).toBeDefined();
    }
  });

  it('has well-formed questions', () => {
    for (const quiz of allQuizzes) {
      expect(quiz.questions.length).toBeGreaterThan(0);
      expect(quiz.passingScore).toBeGreaterThan(0);
      expect(quiz.passingScore).toBeLessThanOrEqual(quiz.questions.length);

      for (const question of quiz.questions) {
        expect(question.explanation.length).toBeGreaterThan(0);
        if (question.type === 'multiple-choice') {
          expect(question.options.some((option) => option.id === question.correctId)).toBe(true);
        }
        if (question.type === 'multi-select') {
          expect(question.correctIds.length).toBeGreaterThan(0);
          for (const id of question.correctIds) {
            expect(question.options.some((option) => option.id === id)).toBe(true);
          }
        }
        if (question.type === 'fill-blank') {
          const blanks = question.template.split('___').length - 1;
          expect(question.answers.length).toBe(blanks);
        }
        if (question.type === 'code-output') {
          expect(question.expected.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('resolves lesson navigation including cross-module next/previous', () => {
    const first = getLessonContext(modules[0].id, modules[0].lessons[0].id);
    expect(first?.previous).toBeNull();
    expect(first?.next).not.toBeNull();

    const last = flatLessons[flatLessons.length - 1];
    const lastContext = getLessonContext(last.module.id, last.lesson.id);
    expect(lastContext?.next).toBeNull();
    expect(lastContext?.previous).not.toBeNull();

    expect(getLessonContext('does-not-exist', 'nope')).toBeUndefined();
  });

  it('transpiles every runnable snippet and practice starter/solution', () => {
    for (const { module, lesson } of flatLessons) {
      for (const [index, section] of lesson.sections.entries()) {
        if (section.kind === 'code' && section.runnable) {
          const result = transpileTypeScript(section.code);
          expect(
            result.ok,
            `${module.id}/${lesson.id} section ${index}: ${result.diagnostics
              .map((diagnostic) => diagnostic.message)
              .join('; ')}`,
          ).toBe(true);
        }
      }

      const snippets = [
        ['starterCode', lesson.starterCode],
        ['solutionCode', lesson.solutionCode],
      ] as const;
      for (const [label, code] of snippets) {
        if (!code) continue;
        const result = transpileTypeScript(code);
        expect(
          result.ok,
          `${module.id}/${lesson.id} ${label}: ${result.diagnostics
            .map((diagnostic) => diagnostic.message)
            .join('; ')}`,
        ).toBe(true);
      }
    }
  });

  it('executes every runnable snippet without a synchronous error', () => {
    for (const { module, lesson } of flatLessons) {
      for (const [index, section] of lesson.sections.entries()) {
        if (section.kind !== 'code' || !section.runnable) continue;

        const errors: string[] = [];
        const result = executeSnippet(section.code, (stream, text) => {
          if (stream === 'stderr') errors.push(text);
        });
        const where = `${module.id}/${lesson.id} section ${index}`;

        expect(result.succeeded, `${where}: ${errors.join(' | ')}`).toBe(true);
        expect(errors, where).toEqual([]);
      }
    }
  });
});
