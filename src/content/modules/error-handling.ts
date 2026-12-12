import type { Module } from '@/content/types';

export const errorHandling: Module = {
  id: 'error-handling',
  title: 'Error Handling',
  tagline: 'Fail well, recover better',
  description:
    'Handle failures precisely: narrow unknown errors, design custom error classes, and model expected failures with Result unions.',
  icon: 'shield',
  accent: 'lime',
  lessons: [
    {
      id: 'try-catch-unknown',
      moduleId: 'error-handling',
      title: 'try/catch & unknown',
      summary: 'Catch anything safely, narrow the error before using it, and always release resources in finally.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-error-handling',
      objectives: [
        'Handle exceptions with try/catch/finally',
        'Treat caught errors as unknown',
        'Narrow errors with instanceof',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Under \`useUnknownInCatchVariables\` (part of \`strict\`), the caught value is \`unknown\` — because JavaScript lets you throw anything:

\`\`\`ts
try {
  risky();
} catch (error) {
  // error: unknown
  if (error instanceof Error) {
    console.log(error.message);
  }
}
\`\`\`

Narrow before reading \`.message\`, or you will crash while handling a crash.`,
        },
        {
          kind: 'code',
          caption: 'Catching and narrowing',
          runnable: true,
          code: `function parseAge(input: string): number {
  const age = Number(input);
  if (!Number.isInteger(age) || age < 0) {
    throw new RangeError('Invalid age: ' + input);
  }
  return age;
}

try {
  console.log(parseAge('42'));
  console.log(parseAge('-1'));
} catch (error) {
  if (error instanceof Error) {
    console.log(error.name + ': ' + error.message);
  } else {
    console.log('Unknown error', error);
  }
} finally {
  console.log('Done');
}`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'finally always runs',
          markdown: `The \`finally\` block executes whether the \`try\` succeeded, threw, or returned early. Use it to release resources like timers, locks, or open connections.`,
        },
      ],
      starterCode: `// Narrow the error before reading its message.
function fail(): never {
  throw new Error('boom');
}

try {
  fail();
} catch (error) {
  console.log(error.message); // fix me
}
`,
      solutionCode: `function fail(): never {
  throw new Error('boom');
}

try {
  fail();
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  } else {
    console.log('Unknown error');
  }
}`,
    },
    {
      id: 'custom-errors',
      moduleId: 'error-handling',
      title: 'Custom Error Classes',
      summary:
        'Extend Error to carry a machine-readable code, then narrow with instanceof to recover precisely.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-error-handling',
      objectives: [
        'Extend the built-in Error class',
        'Attach a status code to an error',
        'Recover differently per error subclass',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Extend \`Error\` when callers need to react to *kinds* of failure rather than parse a message:

\`\`\`ts
class AppError extends Error {
  constructor(message: string, public readonly code: string) {
    super(message);
    this.name = 'AppError';
  }
}
\`\`\`

Set \`this.name\` so logs and stack traces are readable, and add fields like \`code\` or \`status\`.`,
        },
        {
          kind: 'code',
          caption: 'Subclassing for specific failures',
          runnable: true,
          code: `class AppError extends Error {
  constructor(message: string, public readonly code: string) {
    super(message);
    this.name = 'AppError';
  }
}

class NotFoundError extends AppError {
  constructor(what: string) {
    super(what + ' was not found', 'NOT_FOUND');
  }
}

function findUser(id: number) {
  if (id !== 1) throw new NotFoundError('User ' + id);
  return { id, name: 'Ada' };
}

try {
  findUser(2);
} catch (error) {
  if (error instanceof NotFoundError) {
    console.log(error.code, '-', error.message);
  } else if (error instanceof Error) {
    console.log('Unexpected:', error.message);
  }
}`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'instanceof needs a modern target',
          markdown: `Extending built-ins only works reliably when targeting ES2015 or later. If you must target ES5, restore the prototype with \`Object.setPrototypeOf(this, NotFoundError.prototype)\` in the constructor.`,
        },
      ],
      starterCode: `// Add a code field to the custom error and log it.
class AppError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AppError';
  }
}

try {
  throw new AppError('disk full');
} catch (error) {
  if (error instanceof AppError) {
    console.log(error.message);
  }
}
`,
      solutionCode: `class AppError extends Error {
  constructor(message: string, public readonly code: string) {
    super(message);
    this.name = 'AppError';
  }
}

try {
  throw new AppError('disk full', 'ENOSPC');
} catch (error) {
  if (error instanceof AppError) {
    console.log(error.code, error.message);
  }
}`,
    },
    {
      id: 'result-unions',
      moduleId: 'error-handling',
      title: 'Result Types',
      summary:
        'Model expected failures as return values with a discriminated union, so callers cannot forget to handle them.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-error-handling',
      objectives: [
        'Represent success and failure as a union',
        'Narrow a Result with its discriminant',
        'Compare Result with throwing',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Throwing is for *exceptional* situations. When failure is an expected outcome, a **Result** union makes it part of the type:

\`\`\`ts
type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };
\`\`\`

The \`ok\` field is the **discriminant**: checking it narrows the union automatically.`,
        },
        {
          kind: 'infographic',
          id: 'union-narrowing',
        },
        {
          kind: 'code',
          caption: 'A Result you cannot ignore',
          runnable: true,
          code: `type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function divide(a: number, b: number): Result<number> {
  if (b === 0) return { ok: false, error: 'Cannot divide by zero' };
  return { ok: true, value: a / b };
}

const result = divide(10, 2);
if (result.ok) {
  console.log(result.value);
} else {
  console.log(result.error);
}

const failed = divide(1, 0);
console.log(failed);`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Throwing for an expected case',
            code: `function parse(text: string): number {
  const n = Number(text);
  if (Number.isNaN(n)) throw new Error('Not a number');
  return n;
}

// callers can forget the try/catch
const value = parse(input);`,
          },
          good: {
            title: 'Returning a Result',
            code: `function parse(text: string): Result<number> {
  const n = Number(text);
  return Number.isNaN(n)
    ? { ok: false, error: 'Not a number' }
    : { ok: true, value: n };
}

// must check .ok to reach the value
const result = parse(input);`,
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Pick the right tool',
          markdown: `Use exceptions for programmer errors and truly unexpected failures. Use Result for validation, parsing and other outcomes you expect callers to handle locally.`,
        },
      ],
      starterCode: `// Return a Result instead of throwing on invalid input.
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function parseNumber(text: string): Result<number> {
  const value = Number(text);
  // fix me
  return { ok: true, value };
}

const result = parseNumber('nope');
console.log(result);
`,
      solutionCode: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function parseNumber(text: string): Result<number> {
  const value = Number(text);
  if (Number.isNaN(value)) return { ok: false, error: 'Not a number' };
  return { ok: true, value };
}

const result = parseNumber('nope');
console.log(result);`,
    },
  ],
};
