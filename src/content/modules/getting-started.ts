import type { Module } from '@/content/types';

export const gettingStarted: Module = {
  id: 'getting-started',
  title: 'Getting Started',
  tagline: 'Why TypeScript exists',
  description:
    'Understand the mental model behind TypeScript, how it relates to JavaScript, and write your very first typed program.',
  icon: 'rocket',
  accent: 'blue',
  lessons: [
    {
      id: 'why-typescript',
      moduleId: 'getting-started',
      title: 'Why TypeScript?',
      summary:
        'TypeScript is JavaScript with a safety net. Learn what types add, and what they do not.',
      level: 'beginner',
      minutes: 6,
      quizId: 'quiz-getting-started',
      objectives: [
        'Explain what TypeScript adds on top of JavaScript',
        'Separate compile-time type checking from runtime behaviour',
        'Recognise bugs that a type checker catches for free',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `TypeScript is a **superset of JavaScript**: every valid JavaScript file is also valid TypeScript. What it adds is an optional *static type system* that runs before your program ever executes.

The most important mental model to internalise:

- **Types are checked at compile time.** They help you catch mistakes while you write code.
- **Types are erased at runtime.** When the program actually runs, every type annotation disappears and you are left with plain JavaScript.

That single idea explains almost everything about how TypeScript behaves.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'JavaScript: the bug ships',
            code: `function multiply(a, b) {
  return a * b;
}

multiply('3', 4); // '3' * 4 → 12, maybe "fine"?
multiply('three', 4); // NaN — silently wrong output`,
            note: 'Nothing stops you from passing the wrong values.',
          },
          good: {
            title: 'TypeScript: the bug is caught',
            code: `function multiply(a: number, b: number): number {
  return a * b;
}

multiply('three', 4); // ✗ Error: string is not assignable to number`,
            note: 'The editor underlines the mistake before you run anything.',
          },
        },
        {
          kind: 'code',
          caption: 'Types disappear at runtime',
          code: `let count: number = 3;
let label: string = 'items';

console.log(count, label);
console.log(typeof count, typeof label);`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'You still need runtime checks',
          markdown: `TypeScript cannot validate data that arrives from the outside world — an API response, \`JSON.parse\`, or user input. Those values are typed by *you*, but at runtime they could be anything. Use validation for untrusted data.`,
        },
        {
          kind: 'prose',
          markdown: `Try running the snippet above. Notice that \`typeof count\` is \`"number"\` because the value is a number — not because you annotated it. The annotation never shows up in the output.`,
        },
      ],
      starterCode: `// Fix the type error, then run it.
function greet(name: string): string {
  return 'Hello, ' + name;
}

console.log(greet(42));
`,
      solutionCode: `function greet(name: string): string {
  return 'Hello, ' + name;
}

console.log(greet('TypeScript'));`,
    },
    {
      id: 'first-types',
      moduleId: 'getting-started',
      title: 'Your First Types',
      summary: 'Annotate variables, let TypeScript infer the rest, and read the basics of a type.',
      level: 'beginner',
      minutes: 7,
      quizId: 'quiz-getting-started',
      objectives: [
        'Annotate a variable with a type',
        'Let inference fill in types automatically',
        'Know when to write an annotation and when to omit it',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `You attach a type to a value with a colon, then the type name:

\`\`\`ts
let message: string = 'hello';
let total: number = 0;
let done: boolean = false;
\`\`\`

Most of the time you do **not** need to write the type yourself. TypeScript infers it from the value you assign:

\`\`\`ts
let message = 'hello'; // inferred: string
let total = 0;         // inferred: number
\`\`\`

A good rule: annotate the *edges* of your code (function parameters, public APIs) and let inference handle the *middle*.`,
        },
        {
          kind: 'code',
          caption: 'Explicit annotations vs. inference',
          runnable: true,
          code: `let count: number = 5;
let name = 'Ada'; // inferred as string
let active = true; // inferred as boolean

console.log(typeof count, typeof name, typeof active);

// Inference is smart enough to track revisions:
let mixed = Math.random() > 0.5 ? 1 : 'two';
console.log('mixed is number | string');`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Avoid the `any` escape hatch',
          markdown: `The type \`any\` turns type checking off for that value. It is tempting, but it defeats the purpose of TypeScript. Prefer \`unknown\` when you truly do not know a type, then narrow it safely.`,
        },
        {
          kind: 'code',
          caption: 'A type error the compiler catches',
          code: `let quantity: number = 3;
quantity = 'three'; // ✗ Type 'string' is not assignable to type 'number'`,
        },
        {
          kind: 'infographic',
          id: 'type-hierarchy',
        },
      ],
      starterCode: `// Give each variable an appropriate type annotation.
// Then fix the line that assigns the wrong kind of value.
let title = 'TypeScript Lab';
let lessons = 14;
let isFree = true;

lessons = 'fourteen';

console.log(title, lessons, isFree);
`,
      solutionCode: `let title: string = 'TypeScript Lab';
let lessons: number = 14;
let isFree: boolean = true;

lessons = 14;

console.log(title, lessons, isFree);`,
    },
  ],
};
