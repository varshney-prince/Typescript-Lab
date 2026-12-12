import type { Module } from '@/content/types';

export const objectsInterfaces: Module = {
  id: 'objects-interfaces',
  title: 'Objects & Interfaces',
  tagline: 'Shaping your data',
  description:
    'Describe the shape of objects with interfaces and type aliases, and model the tricky parts: optional, readonly and index signatures.',
  icon: 'boxes',
  accent: 'amber',
  lessons: [
    {
      id: 'interfaces-vs-types',
      moduleId: 'objects-interfaces',
      title: 'Interfaces vs Type Aliases',
      summary: 'Two ways to name an object shape. Learn what each can do and when to reach for one.',
      level: 'beginner',
      minutes: 8,
      quizId: 'quiz-objects-interfaces',
      objectives: [
        'Define object shapes with interface and type',
        'Know the key differences between them',
        'Extend and compose shapes',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Both \`interface\` and \`type\` can describe an object:

\`\`\`ts
interface User {
  id: number;
  name: string;
}

type Product = {
  sku: string;
  price: number;
};
\`\`\`

The differences are subtle but worth knowing:

- **Interfaces can be reopened** (declaration merging) and extended with \`extends\`.
- **Type aliases** can name *any* type — unions, primitives, tuples, functions — not just objects.
- Type aliases compose with intersections (\`&\`); interfaces extend with \`extends\`.`,
        },
        {
          kind: 'code',
          caption: 'Composing shapes',
          runnable: true,
          code: `interface Identifiable {
  id: number;
}

interface User extends Identifiable {
  name: string;
  email?: string;
}

type Timestamps = { createdAt: Date; updatedAt: Date };
type Account = User & Timestamps;

const user: User = { id: 1, name: 'Ada' };

console.log(user.id, user.name);
console.log('Account requires id, name and both timestamps');`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Pragmatic default',
          markdown: `Use \`interface\` for object shapes that are part of a public API (they extend and merge nicely). Use \`type\` for unions, tuples, mapped types and everything else. Consistency matters more than the choice.`,
        },
        {
          kind: 'prose',
          markdown: `A subtle advantage of interfaces: they can **extend** other interfaces and even a class, so you can describe "anything with these members". Type aliases can do the same with intersections:

\`\`\`ts
type A = { a: string };
type B = { b: number };
type C = A & B; // needs both a and b
\`\`\``,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Anonymous inline shapes',
            code: `function createUser(data: { id: number; name: string }) {
  return data;
}`,
            note: 'Repeated shapes get duplicated and drift apart.',
          },
          good: {
            title: 'A named, reusable shape',
            code: `interface User {
  id: number;
  name: string;
}

function createUser(data: User): User {
  return data;
}`,
            note: 'One definition, reused across the codebase.',
          },
        },
      ],
      starterCode: `// Create an interface \`Book\` with:
// - title: string
// - pages: number
// - author: string (optional)
interface Book {}

const book: Book = { title: 'TS Handbook', pages: 320 };
console.log(book);
`,
      solutionCode: `interface Book {
  title: string;
  pages: number;
  author?: string;
}

const book: Book = { title: 'TS Handbook', pages: 320 };
console.log(book);`,
    },
    {
      id: 'readonly-and-index',
      moduleId: 'objects-interfaces',
      title: 'Readonly & Index Signatures',
      summary: 'Prevent mutation, model dictionaries, and use optional properties with confidence.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-objects-interfaces',
      objectives: [
        'Mark object properties readonly',
        'Model dynamic keys with index signatures',
        'Use Partial, Required and Record for common shapes',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Add \`readonly\` to prevent reassignment after creation. It is enforced at compile time only:

\`\`\`ts
interface Point {
  readonly x: number;
  readonly y: number;
}

const p: Point = { x: 1, y: 2 };
p.x = 10; // ✗ Cannot assign to 'x' because it is a read-only property
\`\`\`

For objects with **dynamic keys** — like a dictionary — use an index signature:

\`\`\`ts
interface Scores {
  [player: string]: number;
}

const scores: Scores = { ada: 10, grace: 9 };
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'Readonly + index signatures',
          runnable: true,
          code: `interface Config {
  readonly apiUrl: string;
  [key: string]: string;
}

const config: Config = { apiUrl: 'https://api.example.com' };
config.timeout = '3000'; // allowed by the index signature
// config.apiUrl = 'x';  // ✗ readonly

console.log(config);`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'record is a shortcut',
          markdown: `\`Record<string, number>\` is the same idea as an index signature, expressed as a utility type. \`Record<'a' | 'b', number>\` restricts keys to exactly \`'a'\` and \`'b'\`.`,
        },
        {
          kind: 'prose',
          markdown: `Utility types reshape existing types:

| Utility | Effect |
| --- | --- |
| \`Partial<T>\` | every property becomes optional |
| \`Required<T>\` | every property becomes required |
| \`Readonly<T>\` | every property becomes readonly |
| \`Pick<T, K>\` | keep only keys \`K\` |
| \`Omit<T, K>\` | remove keys \`K\` |`,
        },
        {
          kind: 'code',
          caption: 'Reshaping with utility types',
          code: `interface User {
  id: number;
  name: string;
  email: string;
}

type UserDraft = Partial<User>;        // all optional
type UserPreview = Pick<User, 'id' | 'name'>;
type UserWithoutEmail = Omit<User, 'email'>;

const preview: UserPreview = { id: 1, name: 'Ada' };
const draft: UserDraft = { name: 'Grace' };`,
        },
        {
          kind: 'infographic',
          id: 'utility-types',
        },
      ],
      starterCode: `// Make \`Scores\` a dictionary from player name to number.
interface Scores {}

const scores: Scores = { ada: 10, grace: 9 };
console.log(scores.ada);
`,
      solutionCode: `interface Scores {
  [player: string]: number;
}

const scores: Scores = { ada: 10, grace: 9 };
console.log(scores.ada);`,
    },
  ],
};
