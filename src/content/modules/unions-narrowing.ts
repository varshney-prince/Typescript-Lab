import type { Module } from '@/content/types';

export const unionsNarrowing: Module = {
  id: 'unions-narrowing',
  title: 'Unions & Narrowing',
  tagline: 'One value, many shapes',
  description:
    'Model real-world "either/or" data with unions and literal types, then teach the compiler to narrow them safely.',
  icon: 'git-branch',
  accent: 'rose',
  lessons: [
    {
      id: 'union-types',
      moduleId: 'unions-narrowing',
      title: 'Union & Literal Types',
      summary: 'Describe values that can be one of several types, and combine them into precise literals.',
      level: 'beginner',
      minutes: 8,
      quizId: 'quiz-unions-narrowing',
      objectives: [
        'Declare union types with the | operator',
        'Combine literal types into state machines',
        'Understand how unions distribute over access',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **union** says "this value is one of these types":

\`\`\`ts
let id: string | number;
id = 'abc'; // ✓
id = 42;    // ✓
id = true;  // ✗
\`\`\`

Unions of **literal types** are where TypeScript really shines. They let you enumerate valid states:

\`\`\`ts
type Status = 'idle' | 'loading' | 'success' | 'error';
\`\`\`

Now any assignment to \`Status\` must be one of those exact strings — a typo is a compile error, not a bug in production.`,
        },
        {
          kind: 'code',
          caption: 'A status union prevents typos',
          runnable: true,
          code: `type Status = 'idle' | 'loading' | 'success' | 'error';

let status: Status = 'idle';
status = 'loading';
console.log('status is', status);

// status = 'done'; // ✗ '"done"' is not assignable to type 'Status'`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Literal unions are cheap enums',
          markdown: `Prefer string literal unions over \`enum\` in most modern TypeScript. They are erasable, JSON-friendly and produce cleaner output.`,
        },
        {
          kind: 'prose',
          markdown: `When you call a method on a union, TypeScript only allows operations valid for **every** member:

\`\`\`ts
let value: string | number = 'hi';
value.toUpperCase(); // ✗ property does not exist on number
\`\`\`

To use members safely, you must **narrow** the union first — which is exactly the next lesson.`,
        },
        {
          kind: 'code',
          caption: 'Access is limited on the union',
          code: `function print(value: string | number) {
  // value.toFixed(); // ✗ string has no toFixed
  console.log(value);
}

print('text');
print(3.14);`,
        },
      ],
      starterCode: `// Define a union type \`Direction\` that allows
// exactly 'north', 'south', 'east' and 'west'.
type Direction = string;

function move(dir: Direction): string {
  return 'Moving ' + dir;
}

console.log(move('north'));
`,
      solutionCode: `type Direction = 'north' | 'south' | 'east' | 'west';

function move(dir: Direction): string {
  return 'Moving ' + dir;
}

console.log(move('north'));`,
    },
    {
      id: 'narrowing',
      moduleId: 'unions-narrowing',
      title: 'Narrowing & Type Guards',
      summary: 'Use typeof, in, instanceof and discriminated unions to safely specialise a union.',
      level: 'intermediate',
      minutes: 10,
      quizId: 'quiz-unions-narrowing',
      objectives: [
        'Narrow with typeof, in and instanceof',
        'Model data with discriminated unions',
        'Write custom type-guard functions',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `**Narrowing** is how TypeScript refines a union inside an \`if\` after you prove which member it is. The common tools:

- \`typeof value === 'string'\` for primitives
- \`'key' in value\` for object properties
- \`value instanceof Date\` for classes
- a **discriminant** property for tagged unions

\`\`\`ts
function area(shape: { kind: 'circle'; r: number } | { kind: 'square'; size: number }) {
  if (shape.kind === 'circle') return Math.PI * shape.r ** 2;
  return shape.size ** 2;
}
\`\`\``,
        },
        {
          kind: 'infographic',
          id: 'union-narrowing',
        },
        {
          kind: 'code',
          caption: 'Narrowing with typeof',
          runnable: true,
          code: `function format(value: string | number): string {
  if (typeof value === 'number') {
    return value.toFixed(2); // here value is number
  }
  return value.toUpperCase(); // here value is string
}

console.log(format(3.14159));
console.log(format('hello'));`,
        },
        {
          kind: 'prose',
          markdown: `A **custom type guard** is a function whose return type is \`value is T\`. It teaches the compiler a new narrowing rule:

\`\`\`ts
function isString(value: unknown): value is string {
  return typeof value === 'string';
}
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'A reusable type guard',
          code: `function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function shout(value: unknown): string {
  if (isString(value)) {
    return value.toUpperCase(); // narrowed to string
  }
  return 'Not a string';
}

console.log(shout('hi'));
console.log(shout(42));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Exhaustiveness with never',
          markdown: `In a \`switch\`, add a final \`default\` that assigns to \`never\`. If you later add a case and forget to handle it, the compiler errors — a cheap safety net.`,
        },
      ],
      starterCode: `// Narrow \`value\` and return its length when it is a string,
// otherwise return 0.
function safeLength(value: string | number): number {
  // your code here
  return 0;
}

console.log(safeLength('typescript'));
console.log(safeLength(42));
`,
      solutionCode: `function safeLength(value: string | number): number {
  return typeof value === 'string' ? value.length : 0;
}

console.log(safeLength('typescript'));
console.log(safeLength(42));`,
    },
    {
      id: 'assertion-functions-exhaustiveness',
      moduleId: 'unions-narrowing',
      title: 'Assertion Functions & Exhaustiveness',
      summary:
        'Narrow with throwing assertion functions, then prove every union member is handled using never.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-unions-narrowing',
      objectives: [
        'Write an assertion function with an asserts value is T signature',
        'Use an assertion function to narrow a value before continuing',
        'Guarantee exhaustive switches with a never check',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **type predicate** function returns \`value is T\`. An **assertion function** goes further: it *throws* when the check fails, and its return type is \`asserts value is T\`:

\`\`\`ts
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== 'string') {
    throw new Error('Expected a string');
  }
}
\`\`\`

After a call to \`assertIsString(value)\`, the compiler treats \`value\` as a \`string\` for the rest of the scope — no \`if\` needed. Assertion functions must use an explicit type annotation; arrow functions cannot express \`asserts\`.`,
        },
        {
          kind: 'code',
          caption: 'Assert, then use the narrowed type',
          runnable: true,
          code: `function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== 'string') {
    throw new Error('Expected a string');
  }
}

function shout(value: unknown): string {
  assertIsString(value);
  return value.toUpperCase();
}

console.log(shout('hi'));

try {
  shout(42);
} catch (error) {
  console.log((error as Error).message);
}`,
        },
        {
          kind: 'prose',
          markdown: `**Exhaustiveness** means handling every member of a union. Assign the leftover value to \`never\` in the \`default\` branch: if a new member is added later, that assignment becomes a compile error and reminds you to handle it.`,
        },
        {
          kind: 'code',
          caption: 'Prove a switch handles every case',
          runnable: true,
          code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2;
    case 'square':
      return shape.side ** 2;
    default: {
      const exhaustive: never = shape;
      return exhaustive;
    }
  }
}

console.log(area({ kind: 'circle', radius: 2 }).toFixed(2));
console.log(area({ kind: 'square', side: 3 }));`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Assertion functions centralise validation',
          markdown: `Use an assertion function when several call sites need the same proof. It keeps the guard in one place and removes repetitive \`if\` wrapping. Keep the check honest: an assertion function that does not actually verify the value defeats the purpose of the type system.`,
        },
      ],
      starterCode: `// Add the correct \`asserts\` return type so value narrows to number.
function assertNumber(value: unknown) {
  if (typeof value !== 'number') throw new Error('Expected a number');
}

function double(value: unknown): number {
  assertNumber(value);
  return value * 2;
}

console.log(double(21));
`,
      solutionCode: `function assertNumber(value: unknown): asserts value is number {
  if (typeof value !== 'number') throw new Error('Expected a number');
}

function double(value: unknown): number {
  assertNumber(value);
  return value * 2;
}

console.log(double(21));`,
    },
  ],
};
