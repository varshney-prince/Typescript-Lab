import type { Module } from '@/content/types';

export const generics: Module = {
  id: 'generics',
  title: 'Generics',
  tagline: 'Types that take parameters',
  description:
    'Write reusable, type-safe code by passing types as parameters. Add constraints and defaults to keep them ergonomic.',
  icon: 'sparkles',
  accent: 'indigo',
  lessons: [
    {
      id: 'generics-intro',
      moduleId: 'generics',
      title: 'Introducing Generics',
      summary: 'Make functions and types work with many types while preserving the information.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-generics',
      objectives: [
        'Write a generic function with a type parameter',
        'Explain why generics beat any',
        'Use generics with arrays and objects',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **generic** is a type parameter — a placeholder filled in at the call site. Here \`T\` is any type, but it is *consistent* between the input and the output:

\`\`\`ts
function identity<T>(value: T): T {
  return value;
}

identity('hi'); // T is string, returns string
identity(42);   // T is number, returns number
\`\`\`

The crucial benefit: the return type is connected to the argument type. With \`any\` you would lose that connection.`,
        },
        {
          kind: 'infographic',
          id: 'generics',
        },
        {
          kind: 'compare',
          bad: {
            title: 'any erases information',
            code: `function first(items: any[]): any {
  return items[0];
}

const n = first([1, 2, 3]); // any — no safety
n.toUpperCase(); // compiles, crashes at runtime`,
          },
          good: {
            title: 'generics preserve information',
            code: `function first<T>(items: T[]): T {
  return items[0];
}

const n = first([1, 2, 3]); // number
// n.toUpperCase(); // ✗ number has no toUpperCase`,
          },
        },
        {
          kind: 'code',
          caption: 'Generic arrays and objects',
          runnable: true,
          code: `function first<T>(items: T[]): T {
  return items[0];
}

function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}

console.log(first([10, 20, 30]));
console.log(pair('id', 7));`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'You rarely pass T explicitly',
          markdown: `TypeScript infers \`T\` from the arguments, so \`first([1, 2])\` is enough — you do not write \`first<number>([1, 2])\`. Use explicit type arguments only when inference cannot figure it out.`,
        },
      ],
      starterCode: `// Make \`first\` generic so it returns the correct element type.
function first(items: unknown[]): unknown {
  return items[0];
}

const word = first(['a', 'b', 'c']);
console.log(word);
`,
      solutionCode: `function first<T>(items: T[]): T {
  return items[0];
}

const word = first(['a', 'b', 'c']);
console.log(word);`,
    },
    {
      id: 'generic-constraints',
      moduleId: 'generics',
      title: 'Constraints & Defaults',
      summary: 'Restrict what a type parameter can be and provide sensible fallbacks.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-generics',
      objectives: [
        'Constrain a type parameter with extends',
        'Access members guaranteed by the constraint',
        'Use default type parameters and keyof',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A bare \`T\` could be anything, so you cannot access properties on it. Use \`extends\` to require a shape:

\`\`\`ts
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

longest('hello', 'hi');        // strings have length
longest([1, 2, 3], [4]);       // arrays have length
// longest(1, 2);              // ✗ number has no length
\`\`\`

The constraint guarantees \`.length\` exists, so the body type-checks.`,
        },
        {
          kind: 'code',
          caption: 'A constraint proves a member exists',
          runnable: true,
          code: `function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

console.log(longest('hello', 'hi'));
console.log(longest([1, 2, 3], [4, 5, 6, 7]));`,
        },
        {
          kind: 'prose',
          markdown: `Combine generics with \`keyof\` to read a property by key safely:

\`\`\`ts
function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: 'Ada' };
get(user, 'name'); // string
get(user, 'id');   // number
// get(user, 'age'); // ✗ 'age' is not a key of user
\`\`\`

\`T[K]\` is an **indexed access type** — the type of property \`K\` on \`T\`.`,
        },
        {
          kind: 'code',
          caption: 'keyof + indexed access',
          code: `function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: 'Ada' };
const name = get(user, 'name'); // string
const id = get(user, 'id');     // number

console.log(name, id);`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Default type parameters',
          markdown: `Like function defaults, type parameters can have defaults: \`type Box<T = string> = { value: T }\`. Writing \`Box\` then means \`Box<string>\`.`,
        },
      ],
      starterCode: `// Constrain T so it must have a numeric \`id\` property.
function getId<T>(item: T): number {
  return item.id;
}

console.log(getId({ id: 1, name: 'Ada' }));
`,
      solutionCode: `function getId<T extends { id: number }>(item: T): number {
  return item.id;
}

console.log(getId({ id: 1, name: 'Ada' }));`,
    },
  ],
};
