export type Level = 'beginner' | 'intermediate' | 'advanced';

export type InfographicId =
  | 'type-hierarchy'
  | 'union-narrowing'
  | 'generics'
  | 'event-loop'
  | 'structural-typing'
  | 'utility-types'
  | 'classes-oop'
  | 'conditional-types'
  | 'module-graph'
  | 'runtime-validation'
  | 'pattern-taxonomy';

export type LessonSection =
  | { kind: 'prose'; markdown: string }
  | { kind: 'code'; language?: 'ts' | 'js'; code: string; runnable?: boolean; caption?: string }
  | { kind: 'callout'; tone: 'tip' | 'warning' | 'info' | 'success'; title?: string; markdown: string }
  | { kind: 'infographic'; id: InfographicId }
  | {
      kind: 'compare';
      good: { title: string; code: string; note?: string };
      bad: { title: string; code: string; note?: string };
    };

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  summary: string;
  level: Level;
  minutes: number;
  objectives: string[];
  sections: LessonSection[];
  starterCode?: string;
  solutionCode?: string;
  quizId?: string;
}

export interface Module {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon:
    | 'rocket'
    | 'layers'
    | 'puzzle'
    | 'boxes'
    | 'git-branch'
    | 'zap'
    | 'sparkles'
    | 'component'
    | 'sliders'
    | 'braces'
    | 'package'
    | 'shield'
    | 'waypoints';
  accent:
    | 'blue'
    | 'violet'
    | 'emerald'
    | 'amber'
    | 'rose'
    | 'cyan'
    | 'indigo'
    | 'orange'
    | 'fuchsia'
    | 'sky'
    | 'teal'
    | 'lime';
  lessons: Lesson[];
}

export interface QuizOption {
  id: string;
  text: string;
}

export type QuizQuestion =
  | {
      id: string;
      type: 'multiple-choice';
      prompt: string;
      code?: string;
      options: QuizOption[];
      correctId: string;
      explanation: string;
    }
  | {
      id: string;
      type: 'multi-select';
      prompt: string;
      code?: string;
      options: QuizOption[];
      correctIds: string[];
      explanation: string;
    }
  | {
      id: string;
      type: 'true-false';
      prompt: string;
      code?: string;
      answer: boolean;
      explanation: string;
    }
  | {
      id: string;
      type: 'code-output';
      prompt: string;
      code: string;
      expected: string;
      placeholder?: string;
      explanation: string;
    }
  | {
      id: string;
      type: 'fill-blank';
      prompt: string;
      template: string;
      answers: string[];
      explanation: string;
    };

export interface Quiz {
  id: string;
  moduleId: string;
  title: string;
  passingScore: number;
  questions: QuizQuestion[];
}

export type Answer =
  | { type: 'multiple-choice'; selectedId: string }
  | { type: 'multi-select'; selectedIds: string[] }
  | { type: 'true-false'; value: boolean }
  | { type: 'code-output'; text: string }
  | { type: 'fill-blank'; values: string[] };

export type AnswerMap = Record<string, Answer>;
