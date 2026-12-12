import type { Answer, Quiz, QuizQuestion } from '@/content/types';
import { normalizeWhitespace } from '@/lib/utils';

function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function isQuestionCorrect(
  question: QuizQuestion,
  answer: Answer | undefined,
): boolean {
  if (!answer || answer.type !== question.type) return false;

  switch (question.type) {
    case 'multiple-choice':
      return answer.type === 'multiple-choice' && answer.selectedId === question.correctId;
    case 'multi-select': {
      if (answer.type !== 'multi-select') return false;
      const selected = new Set(answer.selectedIds);
      const correct = new Set(question.correctIds);
      if (selected.size !== correct.size) return false;
      for (const id of correct) if (!selected.has(id)) return false;
      return true;
    }
    case 'true-false':
      return answer.type === 'true-false' && answer.value === question.answer;
    case 'code-output':
      return (
        answer.type === 'code-output' &&
        normalizeWhitespace(answer.text).toLowerCase() ===
          normalizeWhitespace(question.expected).toLowerCase()
      );
    case 'fill-blank': {
      if (answer.type !== 'fill-blank') return false;
      if (answer.values.length !== question.answers.length) return false;
      return question.answers.every((acceptable, index) => {
        const options = acceptable.split('|').map(normalizeText);
        return options.includes(normalizeText(answer.values[index] ?? ''));
      });
    }
    default:
      return false;
  }
}

export interface QuizGrade {
  score: number;
  total: number;
  passed: boolean;
  perfect: boolean;
  correctQuestionIds: string[];
  wrongQuestionIds: string[];
}

export function gradeQuiz(quiz: Quiz, answers: Record<string, Answer>): QuizGrade {
  const correctQuestionIds: string[] = [];
  const wrongQuestionIds: string[] = [];

  for (const question of quiz.questions) {
    if (isQuestionCorrect(question, answers[question.id])) {
      correctQuestionIds.push(question.id);
    } else {
      wrongQuestionIds.push(question.id);
    }
  }

  const score = correctQuestionIds.length;
  const total = quiz.questions.length;
  return {
    score,
    total,
    passed: score >= quiz.passingScore,
    perfect: score === total,
    correctQuestionIds,
    wrongQuestionIds,
  };
}
