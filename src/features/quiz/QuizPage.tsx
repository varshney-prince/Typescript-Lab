import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  RotateCcw,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import type { Answer, QuizQuestion } from '@/content/types';
import { Button, buttonVariants } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardBody } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Callout } from '@/components/ui/Callout';
import { CodeBlock } from '@/components/markdown/CodeBlock';
import { Markdown } from '@/components/markdown/Markdown';
import { getQuiz, getModule } from '@/content';
import { gradeQuiz, isQuestionCorrect, type QuizGrade } from '@/lib/quiz';
import { useProgressStore } from '@/store/progressStore';
import { useToastStore } from '@/store/toastStore';
import { cn } from '@/lib/utils';
import { NotFoundPage } from '@/features/NotFoundPage';

function OptionRow({
  selected,
  correctOption,
  checked,
  onClick,
  children,
  multi,
}: {
  selected: boolean;
  correctOption: boolean;
  checked: boolean;
  onClick: () => void;
  children: React.ReactNode;
  multi?: boolean;
}) {
  const base =
    'flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition disabled:cursor-default';
  let stateClasses = '';
  if (!checked) {
    stateClasses = selected
      ? 'border-brand-500 bg-brand-500/10 text-slate-900 dark:text-white'
      : 'border-slate-200 hover:border-brand-300 hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5';
  } else if (correctOption) {
    stateClasses = 'border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';
  } else if (selected) {
    stateClasses = 'border-rose-500/60 bg-rose-500/10 text-rose-700 dark:text-rose-300';
  } else {
    stateClasses = 'border-slate-200 opacity-60 dark:border-white/10';
  }

  return (
    <button type="button" onClick={onClick} disabled={checked} className={cn(base, stateClasses)}>
      <span
        className={cn(
          'grid h-5 w-5 shrink-0 place-items-center border text-[10px]',
          multi ? 'rounded-md' : 'rounded-full',
          selected
            ? 'border-brand-500 bg-brand-500 text-white'
            : 'border-slate-300 text-transparent dark:border-white/20',
          checked && correctOption && 'border-emerald-500 bg-emerald-500 text-white',
          checked && selected && !correctOption && 'border-rose-500 bg-rose-500 text-white',
        )}
      >
        {checked && correctOption ? (
          <Check className="h-3 w-3" />
        ) : checked && selected ? (
          <X className="h-3 w-3" />
        ) : selected ? (
          <Check className="h-3 w-3" />
        ) : null}
      </span>
      <span className="flex-1">{children}</span>
    </button>
  );
}

function QuestionBody({
  question,
  answer,
  checked,
  onChange,
}: {
  question: QuizQuestion;
  answer: Answer | undefined;
  checked: boolean;
  onChange: (answer: Answer) => void;
}) {
  switch (question.type) {
    case 'multiple-choice': {
      const selectedId = answer?.type === 'multiple-choice' ? answer.selectedId : undefined;
      return (
        <div className="space-y-2">
          {question.options.map((option) => (
            <OptionRow
              key={option.id}
              selected={selectedId === option.id}
              correctOption={option.id === question.correctId}
              checked={checked}
              onClick={() => onChange({ type: 'multiple-choice', selectedId: option.id })}
            >
              {option.text}
            </OptionRow>
          ))}
        </div>
      );
    }
    case 'multi-select': {
      const selectedIds = answer?.type === 'multi-select' ? answer.selectedIds : [];
      const toggle = (id: string) => {
        const next = selectedIds.includes(id)
          ? selectedIds.filter((item) => item !== id)
          : [...selectedIds, id];
        onChange({ type: 'multi-select', selectedIds: next });
      };
      return (
        <div className="space-y-2">
          <p className="text-xs text-slate-400">Select all that apply.</p>
          {question.options.map((option) => (
            <OptionRow
              key={option.id}
              multi
              selected={selectedIds.includes(option.id)}
              correctOption={question.correctIds.includes(option.id)}
              checked={checked}
              onClick={() => toggle(option.id)}
            >
              {option.text}
            </OptionRow>
          ))}
        </div>
      );
    }
    case 'true-false': {
      const value = answer?.type === 'true-false' ? answer.value : undefined;
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'True', val: true },
            { label: 'False', val: false },
          ].map((item) => (
            <OptionRow
              key={item.label}
              selected={value === item.val}
              correctOption={question.answer === item.val}
              checked={checked}
              onClick={() => onChange({ type: 'true-false', value: item.val })}
            >
              <span className="text-center font-medium">{item.label}</span>
            </OptionRow>
          ))}
        </div>
      );
    }
    case 'code-output': {
      const text = answer?.type === 'code-output' ? answer.text : '';
      return (
        <div className="space-y-3">
          <CodeBlock code={question.code} />
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
              Predicted output
            </label>
            <input
              type="text"
              value={text}
              disabled={checked}
              onChange={(event) => onChange({ type: 'code-output', text: event.target.value })}
              placeholder={question.placeholder ?? 'Type the output…'}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 disabled:opacity-70 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
            />
            {checked ? (
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                Expected:{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-emerald-600 dark:bg-white/10 dark:text-emerald-300">
                  {question.expected}
                </code>
              </p>
            ) : null}
          </div>
        </div>
      );
    }
    case 'fill-blank': {
      const values =
        answer?.type === 'fill-blank'
          ? answer.values
          : question.answers.map(() => '');
      const segments = question.template.split('___');
      const setValue = (index: number, value: string) => {
        const next = [...values];
        next[index] = value;
        onChange({ type: 'fill-blank', values: next });
      };
      const blankCorrect = (index: number) => {
        const acceptable = question.answers[index]
          .split('|')
          .map((item) => item.trim().toLowerCase());
        return acceptable.includes((values[index] ?? '').trim().toLowerCase());
      };
      return (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/60 p-3 font-mono text-sm leading-8 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            {segments.map((segment, index) => (
              <span key={index} className="flex items-center gap-1.5">
                <span className="whitespace-pre-wrap">{segment}</span>
                {index < segments.length - 1 ? (
                  <input
                    type="text"
                    value={values[index] ?? ''}
                    disabled={checked}
                    onChange={(event) => setValue(index, event.target.value)}
                    aria-label={`Blank ${index + 1}`}
                    className={cn(
                      'w-24 rounded-md border bg-white px-2 py-0.5 font-mono text-sm outline-none transition dark:bg-slate-900',
                      checked
                        ? blankCorrect(index)
                          ? 'border-emerald-500 text-emerald-600 dark:text-emerald-300'
                          : 'border-rose-500 text-rose-600 dark:text-rose-300'
                        : 'border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-white/20',
                    )}
                  />
                ) : null}
              </span>
            ))}
          </div>
          {checked ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Answer: <span className="font-mono text-emerald-600 dark:text-emerald-300">{question.answers.join(', ')}</span>
            </p>
          ) : null}
        </div>
      );
    }
    default:
      return null;
  }
}

function isAnswered(question: QuizQuestion, answer: Answer | undefined): boolean {
  if (!answer || answer.type !== question.type) return false;
  switch (question.type) {
    case 'multiple-choice':
      return answer.type === 'multiple-choice' && Boolean(answer.selectedId);
    case 'multi-select':
      return answer.type === 'multi-select' && answer.selectedIds.length > 0;
    case 'true-false':
      return answer.type === 'true-false';
    case 'code-output':
      return answer.type === 'code-output' && answer.text.trim().length > 0;
    case 'fill-blank':
      return answer.type === 'fill-blank' && answer.values.every((value) => value.trim().length > 0);
    default:
      return false;
  }
}

export function QuizPage() {
  const { quizId = '' } = useParams();
  const quiz = getQuiz(quizId);
  const recordQuiz = useProgressStore((state) => state.recordQuiz);
  const pushToast = useToastStore((state) => state.push);

  const [phase, setPhase] = useState<'quiz' | 'results'>('quiz');
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [checked, setChecked] = useState(false);
  const [grade, setGrade] = useState<QuizGrade | null>(null);
  const recordedRef = useRef(false);

  useEffect(() => {
    setPhase('quiz');
    setCurrent(0);
    setAnswers({});
    setChecked(false);
    setGrade(null);
    recordedRef.current = false;
  }, [quizId]);

  if (!quiz) return <NotFoundPage />;

  const module = getModule(quiz.moduleId);
  const question = quiz.questions[current];
  const answer = answers[question.id];
  const answered = isAnswered(question, answer);
  const correct = checked ? isQuestionCorrect(question, answer) : false;
  const progressPct = Math.round(((current + (checked ? 1 : 0)) / quiz.questions.length) * 100);

  const finish = () => {
    const result = gradeQuiz(quiz, answers);
    setGrade(result);
    if (!recordedRef.current) {
      recordQuiz(quiz.id, result.score, result.total, quiz.passingScore);
      recordedRef.current = true;
    }
    setPhase('results');
    if (result.passed) {
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
      pushToast({
        tone: 'success',
        title: result.perfect ? 'Perfect score!' : 'Quiz passed!',
        description: `${result.score}/${result.total} correct.`,
      });
    }
    window.scrollTo({ top: 0 });
  };

  const handleNext = () => {
    if (current < quiz.questions.length - 1) {
      setCurrent((value) => value + 1);
      setChecked(false);
    } else {
      finish();
    }
  };

  const restart = () => {
    setPhase('quiz');
    setCurrent(0);
    setAnswers({});
    setChecked(false);
    setGrade(null);
    recordedRef.current = false;
    window.scrollTo({ top: 0 });
  };

  if (phase === 'results' && grade) {
    const pct = Math.round((grade.score / grade.total) * 100);
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <Card className="overflow-hidden">
          <CardBody className="flex flex-col items-center gap-6 py-8 sm:flex-row sm:items-center sm:justify-around">
            <ProgressRing value={pct} size={148} strokeWidth={12} gradientId="result-ring">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {grade.score}/{grade.total}
              </span>
              <span className="text-xs text-slate-400">{pct}%</span>
            </ProgressRing>
            <div className="text-center sm:text-left">
              <Badge tone={grade.passed ? 'success' : 'warning'} className="mb-2">
                {grade.perfect ? (
                  <>
                    <Trophy className="h-3.5 w-3.5" /> Perfect
                  </>
                ) : grade.passed ? (
                  <>
                    <CircleCheck className="h-3.5 w-3.5" /> Passed
                  </>
                ) : (
                  'Keep practising'
                )}
              </Badge>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {grade.perfect
                  ? 'Flawless run!'
                  : grade.passed
                    ? 'Nice work — you passed!'
                    : 'Not quite there yet'}
              </h1>
              <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                {grade.passed
                  ? 'Your progress has been saved. Review the explanations below or move on.'
                  : `You need ${quiz.passingScore}/${grade.total} to pass. Review the answers and try again.`}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                <Button onClick={restart} variant={grade.passed ? 'outline' : 'primary'}>
                  <RotateCcw className="h-4 w-4" /> Try again
                </Button>
                <Link to="/learn" className={buttonVariants({ variant: 'secondary' })}>
                  Back to curriculum
                </Link>
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Review</h2>
          {quiz.questions.map((item, index) => {
            const itemCorrect = isQuestionCorrect(item, answers[item.id]);
            return (
              <Card key={item.id}>
                <CardBody className="p-4">
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        'grid h-6 w-6 shrink-0 place-items-center rounded-full text-white',
                        itemCorrect ? 'bg-emerald-500' : 'bg-rose-500',
                      )}
                    >
                      {itemCorrect ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        {index + 1}. {item.prompt}
                      </p>
                      <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                        {item.explanation}
                      </p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/learn"
          className="flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-brand-600 dark:hover:text-brand-300"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <Badge tone="accent">
          <Target className="h-3.5 w-3.5" /> {module?.title ?? 'Quiz'}
        </Badge>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between text-sm">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">{quiz.title}</h1>
          <span className="text-slate-400">
            {current + 1} / {quiz.questions.length}
          </span>
        </div>
        <ProgressBar value={progressPct} />
      </div>

      <Card>
        <CardBody className="space-y-5 p-5 sm:p-6">
          {question.type !== 'code-output' && 'code' in question && question.code ? (
            <CodeBlock code={question.code} />
          ) : null}
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{question.prompt}</h2>

          <QuestionBody
            question={question}
            answer={answer}
            checked={checked}
            onChange={(next) => setAnswers((prev) => ({ ...prev, [question.id]: next }))}
          />

          {checked ? (
            <Callout tone={correct ? 'success' : 'warning'} title={correct ? 'Correct!' : 'Not quite'}>
              <Markdown>{question.explanation}</Markdown>
            </Callout>
          ) : null}

          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs text-slate-400">
              {checked
                ? 'Review the explanation, then continue.'
                : 'Choose an answer, then check it.'}
            </span>
            {!checked ? (
              <Button onClick={() => setChecked(true)} disabled={!answered}>
                Check answer
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleNext}>
                {current < quiz.questions.length - 1 ? 'Next question' : 'See results'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
