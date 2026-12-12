import { describe, expect, it } from 'vitest';
import type { Quiz, QuizQuestion } from '@/content/types';
import { gradeQuiz, isQuestionCorrect } from '@/lib/quiz';

const multipleChoice: QuizQuestion = {
  id: 'mc',
  type: 'multiple-choice',
  prompt: 'pick',
  options: [
    { id: 'a', text: 'A' },
    { id: 'b', text: 'B' },
  ],
  correctId: 'b',
  explanation: 'B is correct.',
};

const multiSelect: QuizQuestion = {
  id: 'ms',
  type: 'multi-select',
  prompt: 'pick many',
  options: [
    { id: 'a', text: 'A' },
    { id: 'b', text: 'B' },
    { id: 'c', text: 'C' },
  ],
  correctIds: ['a', 'c'],
  explanation: 'A and C.',
};

const trueFalse: QuizQuestion = {
  id: 'tf',
  type: 'true-false',
  prompt: 'is it true?',
  answer: true,
  explanation: 'Yes.',
};

const codeOutput: QuizQuestion = {
  id: 'co',
  type: 'code-output',
  prompt: 'output?',
  code: 'console.log(2 + 2)',
  expected: '4',
  explanation: 'Four.',
};

const fillBlank: QuizQuestion = {
  id: 'fb',
  type: 'fill-blank',
  prompt: 'fill',
  template: 'type A = ___ | ___;',
  answers: ['string', 'number|int'],
  explanation: 'string and number.',
};

describe('isQuestionCorrect', () => {
  it('grades multiple choice correctly', () => {
    expect(isQuestionCorrect(multipleChoice, { type: 'multiple-choice', selectedId: 'b' })).toBe(
      true,
    );
    expect(isQuestionCorrect(multipleChoice, { type: 'multiple-choice', selectedId: 'a' })).toBe(
      false,
    );
  });

  it('requires an exact set for multi-select', () => {
    expect(isQuestionCorrect(multiSelect, { type: 'multi-select', selectedIds: ['a', 'c'] })).toBe(
      true,
    );
    expect(isQuestionCorrect(multiSelect, { type: 'multi-select', selectedIds: ['a'] })).toBe(
      false,
    );
    expect(
      isQuestionCorrect(multiSelect, { type: 'multi-select', selectedIds: ['a', 'b', 'c'] }),
    ).toBe(false);
  });

  it('grades true/false', () => {
    expect(isQuestionCorrect(trueFalse, { type: 'true-false', value: true })).toBe(true);
    expect(isQuestionCorrect(trueFalse, { type: 'true-false', value: false })).toBe(false);
  });

  it('normalises whitespace for code output', () => {
    expect(isQuestionCorrect(codeOutput, { type: 'code-output', text: '  4 ' })).toBe(true);
    expect(isQuestionCorrect(codeOutput, { type: 'code-output', text: '5' })).toBe(false);
  });

  it('accepts alternatives for fill-blank and is case-insensitive', () => {
    expect(
      isQuestionCorrect(fillBlank, { type: 'fill-blank', values: ['STRING', 'int'] }),
    ).toBe(true);
    expect(
      isQuestionCorrect(fillBlank, { type: 'fill-blank', values: ['string', 'boolean'] }),
    ).toBe(false);
  });

  it('rejects mismatched answer types', () => {
    expect(isQuestionCorrect(multipleChoice, { type: 'true-false', value: true })).toBe(false);
    expect(isQuestionCorrect(multipleChoice, undefined)).toBe(false);
  });
});

describe('gradeQuiz', () => {
  const quiz: Quiz = {
    id: 'q',
    moduleId: 'm',
    title: 'Quiz',
    passingScore: 2,
    questions: [multipleChoice, trueFalse, codeOutput],
  };

  it('counts correct answers and passes at the threshold', () => {
    const grade = gradeQuiz(quiz, {
      mc: { type: 'multiple-choice', selectedId: 'b' },
      tf: { type: 'true-false', value: true },
      co: { type: 'code-output', text: 'wrong' },
    });
    expect(grade.score).toBe(2);
    expect(grade.total).toBe(3);
    expect(grade.passed).toBe(true);
    expect(grade.perfect).toBe(false);
    expect(grade.correctQuestionIds).toEqual(['mc', 'tf']);
    expect(grade.wrongQuestionIds).toEqual(['co']);
  });

  it('detects perfect scores', () => {
    const grade = gradeQuiz(quiz, {
      mc: { type: 'multiple-choice', selectedId: 'b' },
      tf: { type: 'true-false', value: true },
      co: { type: 'code-output', text: '4' },
    });
    expect(grade.score).toBe(3);
    expect(grade.perfect).toBe(true);
  });
});
