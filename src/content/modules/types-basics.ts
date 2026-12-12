import type { Module } from '@/content/types';

export const typesBasics: Module = {
  id: 'types-basics',
  title: 'Types Basics',
  tagline: 'The building blocks',
  description:
    'Master primitives, arrays, tuples, readonly collections, assertions and enums — plus the "special" types that trip up beginners: any, unknown and never.',
  icon: 'layers',
  accent: 'violet',
  lessons: [
    {
      id: 'primitives',
      moduleId: 'types-basics',
      title: 'Primitives & Inference',
      summary:
        'Work with string, number, boolean and the surprising ways TypeScript widens and narrows types.',
      level: 'beginner',
      minutes: 8,
      quizId: 'quiz-types-basics',
      objectives: [
        'Use the primitive types string, number, boolean, null and undefined',
        'Understand literal types vs. widened types',
        'Use template literal types for string shapes',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `JavaScript has a handful of primitives, and TypeScript names them precisely:

| Type | Example |
| --- | --- |
| \`string\` | \`'hello'\` |
| \`number\` | \`42\`, \`3.14\` |
| \`boolean\` | \`true\`, \`false\` |
| \`null\` | \`null\` |
| \`undefined\` | \`undefined\` |
| \`bigint\` | \`10n\` |
| \`symbol\` | \`Symbol('id')\` |

There is no separate \`int\` or \`float\` — every numeric value is a \`number\` (and \`bigint\` for huge integers).`,
        },
        {
          kind: 'code',
          caption: 'Literal types are more specific than their base type',
          runnable: true,
          code: `let direction = 'left'; // inferred as string
const fixedDirection = 'left'; // inferred as 'left' (a literal type)

function move(dir: 'left' | 'right'): string {
  return 'Moving ' + dir;
}

console.log(fixedDirection);
console.log(move('left'));`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: '`let` widens, `const` preserves',
          markdown: `A \`let\` binding can be reassigned, so TypeScript widens \`'left'\` to \`string\`. A \`const\` binding cannot be reassigned, so it keeps the narrow literal type \`'left'\`.`,
        },
        {
          kind: 'prose',
          markdown: `**Template literal types** let you describe the *shape* of a string. They are especially useful for event names, CSS values and API paths:

\`\`\`ts
type EventName = \`on\${'Click' | 'Hover' | 'Focus'}\`;
// 'onClick' | 'onHover' | 'onFocus'
\`\`\`

The union inside the placeholder is expanded, producing a union of literal string types.`,
        },
        {
          kind: 'code',
          caption: 'Template literal types generate unions',
          code: `type Size = 'sm' | 'md' | 'lg';
type ClassName = \`btn-\${Size}\`;

const a: ClassName = 'btn-sm'; // ✓
const b: ClassName = 'btn-xl'; // ✗ not part of the union`,
        },
      ],
      starterCode: `// Use a template literal type so that only these
// class names are allowed: 'gap-1', 'gap-2' or 'gap-4'.
type GapClass = string;

const g1: GapClass = 'gap-2';
const g2: GapClass = 'gap-4';
console.log(g1, g2);
`,
      solutionCode: `type GapClass = \`gap-\${1 | 2 | 4}\`;

const g1: GapClass = 'gap-2';
const g2: GapClass = 'gap-4';
console.log(g1, g2);`,
    },
    {
      id: 'any-unknown',
      moduleId: 'types-basics',
      title: 'any & unknown',
      summary:
        'Understand the two "I do not know the type" escape hatches — and why unknown is almost always the safer choice.',
      level: 'beginner',
      minutes: 7,
      quizId: 'quiz-types-basics',
      objectives: [
        'Explain why any disables type checking and hides bugs',
        'Use unknown for values that come from outside your program',
        'Narrow an unknown value with typeof, in and instanceof before using it',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Sometimes you genuinely do not know a value's type — it might come from an API response, \`JSON.parse\` or user input. TypeScript gives you two ways to say "I do not know": \`any\` and \`unknown\`.

| Type | Assign anything in? | Use it without a check? | Safe? |
| --- | --- | --- | --- |
| \`any\` | yes | yes | ✗ no |
| \`unknown\` | yes | no — you must narrow first | ✓ yes |

\`any\` **turns type checking off** for that value: every property access, call and assignment is allowed, so mistakes surface only at runtime. \`unknown\` accepts any value too, but it refuses to let you read or call anything until you prove what it is.`,
        },
        {
          kind: 'code',
          caption: 'any lets anything through; unknown forces a check',
          runnable: true,
          code: `let loose: any = 'hello';
loose = 42;
console.log(loose.toFixed(2)); // allowed — and unchecked

function describe(value: unknown): string {
  if (typeof value === 'string') return value.toUpperCase();
  if (typeof value === 'number') return value.toFixed(2);
  return String(value);
}

console.log(describe('hello'));
console.log(describe(3.14159));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Prefer `unknown` at trust boundaries',
          markdown: `At the edge of your program — request bodies, \`JSON.parse\`, \`localStorage\`, \`catch\` variables — start with \`unknown\`. Prove the shape with a type guard, then hand your typed code a value you actually trust. Reach for \`any\` only as a last resort, and keep it as narrow and short-lived as possible.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'any skips every check',
            code: `function parse(data: any) {
  return data.value.toFixed(2); // compiles, crashes at runtime
}`,
          },
          good: {
            title: 'unknown must be narrowed first',
            code: `function parse(data: unknown) {
  if (typeof data === 'object' && data !== null && 'value' in data) {
    const value = (data as { value: number }).value;
    return value.toFixed(2);
  }
  throw new Error('Invalid data');
}`,
          },
        },
        {
          kind: 'code',
          caption: 'unknown is not usable until it is narrowed',
          code: `function parse(data: unknown) {
  return data.value.toFixed(2); // ✗ 'data' is of type 'unknown'
}`,
        },
        {
          kind: 'infographic',
          id: 'type-hierarchy',
        },
      ],
      starterCode: `// \`input\` comes from outside, so it is typed as unknown.
// Narrow it to a string, then log its length.
const input: unknown = 'TypeScript';

// your code here

console.log(input);
`,
      solutionCode: `const input: unknown = 'TypeScript';

if (typeof input === 'string') {
  console.log(input.length);
}

console.log(input);`,
    },
    {
      id: 'arrays-tuples-special',
      moduleId: 'types-basics',
      title: 'Arrays, Tuples & Special Types',
      summary: 'Type collections correctly and learn when any, unknown and never are appropriate.',
      level: 'beginner',
      minutes: 9,
      quizId: 'quiz-types-basics',
      objectives: [
        'Type arrays and readonly arrays',
        'Model fixed-length, positional data with tuples',
        'Choose between any, unknown and never',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Arrays have two equivalent syntaxes — pick one and stay consistent:

\`\`\`ts
let names: string[] = ['Ada', 'Grace'];
let scores: Array<number> = [10, 20];
\`\`\`

A **tuple** has a fixed length and a specific type at each position. Tuples shine for pairs like coordinates or \`[value, error]\` results:

\`\`\`ts
let point: [number, number] = [10, 25];
let result: [string, Error | null] = ['ok', null];
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'Arrays vs tuples',
          runnable: true,
          code: `const names: string[] = ['Ada', 'Grace'];
const point: [number, number] = [10, 25];

console.log(names.length, point[0], point[1]);

// Tuples know exactly which slots exist:
console.log('x =', point[0], 'y =', point[1]);`,
        },
        {
          kind: 'prose',
          markdown: `Mark a collection as **readonly** when callers should not be able to mutate it:

\`\`\`ts
const nums: readonly number[] = [1, 2, 3];
const pair: readonly [number, number] = [1, 2];
\`\`\`

\`readonly number[]\` (the same as \`ReadonlyArray<number>\`) removes mutating methods like \`push\` and \`pop\`, and forbids assignment to an index. There is also a \`Readonly<T>\` utility that makes an object's properties readonly.`,
        },
        {
          kind: 'code',
          caption: 'readonly arrays and tuples cannot be mutated',
          runnable: true,
          code: `const names: readonly string[] = ['Ada', 'Grace'];
const origin: readonly [number, number] = [0, 0];

console.log(names.length, names[0]);
console.log(origin);

// names.push('Linus'); // ✗ push does not exist on readonly string[]
// origin[0] = 1;        // ✗ cannot assign to a readonly tuple slot`,
        },
        {
          kind: 'prose',
          markdown: `Three special types you will meet:

- \`any\` — disables type checking. Avoid it.
- \`unknown\` — "could be anything", but you must narrow it before use. This is the safe version of \`any\`.
- \`never\` — a value that can never exist (e.g. a function that always throws).`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'any lets unsafe calls through',
            code: `function parse(data: any) {
  return data.value.toFixed(2); // no error, crashes at runtime
}`,
          },
          good: {
            title: 'unknown forces a check',
            code: `function parse(data: unknown) {
  if (typeof data === 'object' && data !== null && 'value' in data) {
    const value = (data as { value: number }).value;
    return value.toFixed(2);
  }
  throw new Error('Invalid data');
}`,
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: '`never` is not `void`',
          markdown: `\`void\` means "returns nothing". \`never\` means "never returns at all" — it throws or loops forever. Exhaustive switches use \`never\` to prove every case is handled.`,
        },
      ],
      starterCode: `// 1. Declare a tuple for an RGB colour: three numbers.
// 2. Declare an unknown value and narrow it to a string.
const red: [number, number, number] = [255, 0, 0];

let input: unknown = 'hello';
// narrow \`input\` and log its length

console.log(red);
`,
      solutionCode: `const red: [number, number, number] = [255, 0, 0];

let input: unknown = 'hello';
if (typeof input === 'string') {
  console.log(input.length);
}
console.log(red);`,
    },
    {
      id: 'assertions-enums',
      moduleId: 'types-basics',
      title: 'Type Assertions & Enums',
      summary:
        'Override inference with as and the non-null assertion, then model named constants with enums.',
      level: 'beginner',
      minutes: 9,
      quizId: 'quiz-types-basics',
      objectives: [
        'Use a type assertion with as when you know more than the compiler',
        'Avoid the non-null assertion unless null is truly impossible',
        'Declare numeric and string enums, and compare them with literal unions',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **type assertion** tells the compiler "trust me, I know the type better than you". It does **not** convert the value at runtime — it only changes how the compiler treats it:

\`\`\`ts
const value: unknown = 'hello';
const text = value as string; // no runtime check happens
\`\`\`

The **non-null assertion** \`!\` is a shorthand for "this is not \`null\` or \`undefined\`":

\`\`\`ts
const maybe: string | undefined = lookup();
const definite = maybe!; // removes undefined from the type
\`\`\`

Assertions are an escape hatch. When possible, prefer narrowing with \`typeof\`, \`in\` or a type guard, because assertions are unchecked and can crash at runtime.`,
        },
        {
          kind: 'code',
          caption: 'Assertions change the type, not the value',
          runnable: true,
          code: `const raw: unknown = JSON.parse('{"id": 1, "name": "Ada"}');
const user = raw as { id: number; name: string };

const candidates: string[] = ['typescript', 'javascript'];
const first = candidates[0]!;

console.log(user.name);
console.log(first.toUpperCase());`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Do not assert your way around a real check',
          markdown: `\`value as Foo\` fails silently if \`value\` is not a \`Foo\`; you get a runtime crash later. Assertions are best when the compiler cannot see information you have (for example, the result of a well-known API), not as a way to silence errors you do not understand.`,
        },
        {
          kind: 'prose',
          markdown: `An **enum** gives a set of named constants. Numeric enums get automatic values starting at 0; string enums give every member an explicit string:

\`\`\`ts
enum Status {
  Idle,
  Loading,
  Done,
}

enum Direction {
  North = 'NORTH',
  South = 'SOUTH',
}
\`\`\`

A \`const enum\` is erased and its members are inlined at the call site. In modern TypeScript many teams prefer **string literal unions** (\`type Direction = 'NORTH' | 'SOUTH'\`) because they are erasable, JSON-friendly and produce less output — but you will still meet enums in real codebases.`,
        },
        {
          kind: 'code',
          caption: 'Numeric and string enums',
          runnable: true,
          code: `enum Direction {
  North = 'NORTH',
  South = 'SOUTH',
}

function move(dir: Direction): string {
  return 'Moving ' + dir;
}

enum Level {
  Low,
  Medium,
  High,
}

console.log(move(Direction.North));
console.log(Direction.South);
console.log(Level.Low, Level[2]);`,
        },
      ],
      starterCode: `// Add Green and Blue members to the string enum.
enum Color {
  Red = 'RED',
}

const favourite: Color = Color.Red;
console.log(favourite);
`,
      solutionCode: `enum Color {
  Red = 'RED',
  Green = 'GREEN',
  Blue = 'BLUE',
}

const favourite: Color = Color.Green;
console.log(favourite);`,
    },
    {
      id: 'symbols-bigint',
      moduleId: 'types-basics',
      title: 'Symbols, BigInt & Unique Symbols',
      summary:
        'Work with the two primitives that often get skipped: symbols as unique keys and bigint for integers beyond the safe range.',
      level: 'intermediate',
      minutes: 8,
      quizId: 'quiz-types-basics',
      objectives: [
        'Create symbols and understand their uniqueness',
        'Declare a unique symbol for a compile-time key',
        'Use bigint literals without mixing them with number',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A \`symbol\` is a unique primitive, often used as an object key that cannot collide with string keys. Every call to \`Symbol()\` produces a different value, even with the same description:

\`\`\`ts
const a = Symbol('id');
const b = Symbol('id');
a === b; // false
\`\`\`

\`Symbol.for('key')\` reads from a shared global registry instead, so repeated calls return the same symbol. \`Symbol.iterator\`, \`Symbol.asyncIterator\` and friends are **well-known symbols** that TypeScript uses for language behaviour.

\`bigint\` represents arbitrarily large integers with an \`n\` suffix: \`9007199254740993n\`. It is a distinct type from \`number\`, so you cannot mix the two in arithmetic.`,
        },
        {
          kind: 'code',
          caption: 'Symbols, unique symbols and bigint',
          runnable: true,
          code: `const id = Symbol('id');
const other = Symbol('id');
console.log(id === other);
console.log(id.toString());

const big = 9007199254740993n;
console.log(big + 1n);

const tag: unique symbol = Symbol('tag');
type Tagged = { [tag]: true };
const tagged: Tagged = { [tag]: true };
console.log(tagged[tag]);`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Not JSON-friendly',
          markdown: `Symbols are skipped by \`JSON.stringify\`, and bigint values make it throw (\`TypeError: Do not know how to serialize a BigInt\`). Convert bigints to strings at a JSON boundary. \`unique symbol\` is also the building block for branded types, which we cover in Advanced Types.`,
        },
      ],
      starterCode: `// Create a unique symbol and use it as a computed property key.
const tag: unique symbol = Symbol('tag');

type Tagged = {
  // add [tag]: true here
};

const value: Tagged = { [tag]: true };
console.log(value[tag]);
`,
      solutionCode: `const tag: unique symbol = Symbol('tag');

type Tagged = {
  [tag]: true;
};

const value: Tagged = { [tag]: true };
console.log(value[tag]);`,
    },
  ],
};
