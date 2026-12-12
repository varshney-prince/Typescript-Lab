import type { Module } from '@/content/types';

export const advancedTypes: Module = {
  id: 'advanced-types',
  title: 'Advanced Types',
  tagline: 'The type system as a language',
  description:
    'Compose types with intersections, branch on them with conditional types, transform them with mapped types, pin down string shapes with template literals, and master branded, recursive and variance-aware generics.',
  icon: 'braces',
  accent: 'sky',
  lessons: [
    {
      id: 'intersection-types',
      moduleId: 'advanced-types',
      title: 'Intersection Types',
      summary: 'Combine several shapes into one type with &, and understand how conflicts collapse to never.',
      level: 'intermediate',
      minutes: 8,
      quizId: 'quiz-advanced-types',
      objectives: [
        'Combine object types with &',
        'Add behaviour to an existing type',
        'Recognise impossible intersections',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `An **intersection** \`A & B\` is a value that satisfies *both* types at once:

\`\`\`ts
type Named = { name: string };
type Aged = { age: number };
type Person = Named & Aged; // { name: string; age: number }
\`\`\`

Intersections are the natural way to mix in reusable capabilities, like combining a \`Timestamped\` type with a domain type.`,
        },
        {
          kind: 'code',
          caption: 'Composing shapes with &',
          runnable: true,
          code: `type Named = { name: string };
type Aged = { age: number };
type Person = Named & Aged;

function birthday(person: Person): Person {
  return { ...person, age: person.age + 1 };
}

const ada: Person = { name: 'Ada', age: 36 };
console.log(birthday(ada));

type Config = { host: string } & { port: number };
const config: Config = { host: 'localhost', port: 3000 };
console.log(config);`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Union: one or the other',
            code: `type Id = string | number;
// must be a string OR a number`,
          },
          good: {
            title: 'Intersection: both at once',
            code: `type Named = { name: string };
type Aged = { age: number };
// has BOTH name and age
type Person = Named & Aged;`,
          },
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Conflicting members become never',
          markdown: `\`{ a: string } & { a: number }\` reduces property \`a\` to \`never\`, so no value can satisfy it. That is the compiler telling you the two shapes are incompatible.`,
        },
      ],
      starterCode: `// Combine both shapes so \`item\` needs id and label.
type Identified = { id: number };
type Labelled = { label: string };

type Item = unknown; // fix me

const item: Item = { id: 1, label: 'first' };
console.log(item);
`,
      solutionCode: `type Identified = { id: number };
type Labelled = { label: string };

type Item = Identified & Labelled;

const item: Item = { id: 1, label: 'first' };
console.log(item);`,
    },
    {
      id: 'conditional-infer',
      moduleId: 'advanced-types',
      title: 'Conditional Types & infer',
      summary: 'Branch on types with T extends U ? X : Y, and capture inner types with the infer keyword.',
      level: 'advanced',
      minutes: 11,
      quizId: 'quiz-advanced-types',
      objectives: [
        'Write a conditional type',
        'Capture a nested type with infer',
        'Understand distribution over unions',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **conditional type** is a type-level \`if\`:

\`\`\`ts
type IsString<T> = T extends string ? true : false;

type A = IsString<'hi'>; // true
type B = IsString<42>;   // false
\`\`\`

When a conditional type is applied to a bare type parameter, it **distributes** over unions: \`IsString<'a' | 1>\` becomes \`true | false\`.`,
        },
        {
          kind: 'infographic',
          id: 'conditional-types',
        },
        {
          kind: 'prose',
          markdown: `The \`infer\` keyword introduces a type variable inside the \`extends\` clause, letting you extract part of a type:

\`\`\`ts
type Unwrap<T> = T extends Promise<infer U> ? U : T;
type ElementType<T> = T extends (infer U)[] ? U : T;
\`\`\`

\`Unwrap<Promise<number>>\` is \`number\`; \`ElementType<string[]>\` is \`string\`.`,
        },
        {
          kind: 'code',
          caption: 'Conditional and inferred types in action',
          runnable: true,
          code: `type IsString<T> = T extends string ? true : false;
type Unwrap<T> = T extends Promise<infer U> ? U : T;
type ElementType<T> = T extends (infer U)[] ? U : T;

const isText: IsString<'hello'> = true;
const isNumber: IsString<42> = false;
const resolved: Unwrap<Promise<number>> = 42;
const first: ElementType<string[]> = 'a';

console.log(isText, isNumber);
console.log(resolved, first);`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Wrap in a tuple to stop distribution',
          markdown: `To test a union as a whole rather than member-by-member, wrap it: \`[T] extends [string] ? ... : ...\`. The brackets disable distribution.`,
        },
      ],
      starterCode: `// Return an array element type with a conditional type.
type ElementType<T> = unknown; // fix me

const value: ElementType<number[]> = 7;
console.log(value);
`,
      solutionCode: `type ElementType<T> = T extends (infer U)[] ? U : T;

const value: ElementType<number[]> = 7;
console.log(value);`,
    },
    {
      id: 'mapped-types',
      moduleId: 'advanced-types',
      title: 'Mapped Types & Key Remapping',
      summary:
        'Iterate over keys to build new types, and rename them on the way with the as clause.',
      level: 'advanced',
      minutes: 11,
      quizId: 'quiz-advanced-types',
      objectives: [
        'Map over keyof T to build a new type',
        'Add or remove optional and readonly modifiers',
        'Rename keys with as and template literals',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **mapped type** transforms every property of another type:

\`\`\`ts
type Flags<T> = {
  [K in keyof T]: boolean;
};
\`\`\`

Add \`?\` or \`readonly\` in the mapping to change modifiers; prefix with \`-\` to remove them (\`-?\`, \`-readonly\`).`,
        },
        {
          kind: 'code',
          caption: 'Mapping and renaming keys',
          runnable: true,
          code: `interface User {
  id: number;
  name: string;
  email: string;
}

type Flags<T> = { [K in keyof T]: boolean };

const flags: Flags<User> = { id: true, name: false, email: true };

type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

const getters: Getters<User> = {
  getId: () => 1,
  getName: () => 'Ada',
  getEmail: () => 'ada@example.com',
};

console.log(flags);
console.log(getters.getName());`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Utilities are built this way',
          markdown: `\`Partial\`, \`Required\`, \`Readonly\`, \`Pick\` and \`Omit\` are all written with mapped types. Once this clicks, you can design your own type transformations.`,
        },
      ],
      starterCode: `// Make every property readonly.
interface Settings {
  theme: string;
  fontSize: number;
}

type Frozen<T> = unknown; // fix me

const settings: Frozen<Settings> = { theme: 'dark', fontSize: 14 };
console.log(settings.theme);
`,
      solutionCode: `interface Settings {
  theme: string;
  fontSize: number;
}

type Frozen<T> = { readonly [K in keyof T]: T[K] };

const settings: Frozen<Settings> = { theme: 'dark', fontSize: 14 };
console.log(settings.theme);`,
    },
    {
      id: 'template-literal-satisfies',
      moduleId: 'advanced-types',
      title: 'Template Literals, satisfies & as const',
      summary:
        'Model string patterns with template literal types, and use satisfies to validate values without widening them.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-advanced-types',
      objectives: [
        'Build string types with template literals',
        'Preserve literal types with as const',
        'Validate a value with satisfies while keeping inference',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `**Template literal types** describe strings by pattern:

\`\`\`ts
type EventName = \`on\${Capitalize<'click' | 'focus'>}\`;
// 'onClick' | 'onFocus'
\`\`\`

They expand unions, so the result is every valid combination.`,
        },
        {
          kind: 'code',
          caption: 'Literal patterns and satisfies',
          runnable: true,
          code: `const routes = {
  home: '/',
  user: '/user/:id',
  settings: '/settings',
} as const;

type Route = (typeof routes)[keyof typeof routes];

function navigate(route: Route): void {
  console.log('Navigating to ' + route);
}

navigate(routes.home);
navigate('/settings');

type EventName = \`on\${Capitalize<'click' | 'focus'>}\`;
const handler: EventName = 'onClick';

const config = {
  host: 'localhost',
  port: 3000,
  secure: false,
} satisfies { host: string; port: number; secure: boolean };

console.log(config.port, handler);`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Annotation widens the type',
            code: `type Route = '/' | '/settings';

const routes: Record<string, Route> = {
  home: '/',
  settings: '/settings',
};

// routes.home is Route, not the literal '/'
// and the keys were widened to string`,
          },
          good: {
            title: 'satisfies keeps inference',
            code: `const routes = {
  home: '/',
  settings: '/settings',
} satisfies Record<string, '/' | '/settings'>;

// routes.home is exactly '/'
const home: '/' = routes.home;`,
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'as const vs satisfies',
          markdown: `\`as const\` freezes literals but performs no checking against a shape. \`satisfies\` checks the shape while keeping the narrow inferred type. Use \`as const satisfies T\` for the best of both.`,
        },
      ],
      starterCode: `// Use satisfies so \`settings.theme\` stays the literal 'dark'.
type Settings = { theme: 'dark' | 'light'; fontSize: number };

const settings = {
  theme: 'dark',
  fontSize: 14,
} // add satisfies here

const theme: 'dark' | 'light' = settings.theme;
console.log(theme);
`,
      solutionCode: `type Settings = { theme: 'dark' | 'light'; fontSize: number };

const settings = {
  theme: 'dark',
  fontSize: 14,
} satisfies Settings;

const theme: 'dark' | 'light' = settings.theme;
console.log(theme);`,
    },
    {
      id: 'branded-recursive-types',
      moduleId: 'advanced-types',
      title: 'Branded & Recursive Types',
      summary:
        'Fake nominal typing with brands, and describe self-referential data such as JSON with recursive type aliases.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-advanced-types',
      objectives: [
        'Explain why structural typing allows accidental mixing',
        'Brand a primitive with a unique symbol',
        'Write a recursive type for nested data',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `TypeScript is **structural**: two types with the same shape are interchangeable. That is usually a feature, but it means a \`UserId\` that is just \`string\` can be passed where a \`PostId\` is expected. A **brand** adds a phantom property to make types nominally distinct:

\`\`\`ts
declare const brand: unique symbol;
type Brand<T, B> = T & { readonly [brand]: B };

type UserId = Brand<string, 'UserId'>;
type PostId = Brand<string, 'PostId'>;
\`\`\`

The brand never exists at runtime — it is erased. You create a branded value with a validation function that ends in an assertion, so the only way to get a \`UserId\` is through that check.`,
        },
        {
          kind: 'code',
          caption: 'Branded identifiers are not interchangeable',
          runnable: true,
          code: `declare const brand: unique symbol;

type Brand<T, B> = T & { readonly [brand]: B };
type UserId = Brand<string, 'UserId'>;

function makeUserId(value: string): UserId {
  if (value.length === 0) throw new Error('id required');
  return value as UserId;
}

const id = makeUserId('u_123');
console.log(id);

// const postId: Brand<string, 'PostId'> = id; // ✗ different brand`,
        },
        {
          kind: 'prose',
          markdown: `A **recursive type** refers to itself, which is perfect for tree-shaped data. A type alias may reference itself when the recursion happens inside an object, array or tuple:

\`\`\`ts
type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };
\`\`\`

This describes any JSON value, no matter how deeply nested.`,
        },
        {
          kind: 'code',
          caption: 'A recursive JSON type',
          runnable: true,
          code: `type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

const payload: Json = {
  name: 'Ada',
  tags: ['typescript', 'math'],
  meta: { level: 3, active: true },
};

function stringify(value: Json): string {
  return JSON.stringify(value);
}

console.log(stringify(payload));`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Recursion is lazy',
          markdown: `Recursive types are only expanded when needed, so a self-reference is fine as long as it sits behind an object, array or function. An infinitely expanding alias such as \`type T = T[]\` is rejected because it never bottoms out.`,
        },
      ],
      starterCode: `declare const brand: unique symbol;

type Brand<T, B> = T & { readonly [brand]: B };

// Give Email a brand so it is distinct from plain string.
type Email = string; // fix me

const email = 'ada@example.com' as Email;
console.log(email);
`,
      solutionCode: `declare const brand: unique symbol;

type Brand<T, B> = T & { readonly [brand]: B };

type Email = Brand<string, 'Email'>;

const email = 'ada@example.com' as Email;
console.log(email);`,
    },
    {
      id: 'variance-const-noinfer',
      moduleId: 'advanced-types',
      title: 'Variance, `const` Type Params & NoInfer',
      summary:
        'Understand how generic types relate to their arguments, capture literal types with const type parameters, and control where inference happens.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-advanced-types',
      objectives: [
        'Distinguish covariant and contravariant positions',
        'Annotate variance with in and out',
        'Preserve literals with const type parameters and block inference with NoInfer',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `**Variance** describes when one generic type is assignable to another based on its arguments:

- **Covariant** (\`out T\`): produced values. \`Producer<Cat>\` is assignable to \`Producer<Animal>\`.
- **Contravariant** (\`in T\`): consumed values. \`Consumer<Animal>\` is assignable to \`Consumer<Cat>\`.
- **Invariant**: both produced and consumed — no substitution.

TypeScript usually *infers* variance, but you can annotate it for clarity and faster checking:

\`\`\`ts
interface Producer<out T> { get(): T; }
interface Consumer<in T> { accept(value: T): void; }
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'Covariant producers and contravariant consumers',
          runnable: true,
          code: `interface Producer<out T> {
  get(): T;
}

const detailed: Producer<{ name: string; age: number }> = {
  get: () => ({ name: 'Ada', age: 36 }),
};
const named: Producer<{ name: string }> = detailed;
console.log(named.get().name);

interface Consumer<in T> {
  accept(value: T): void;
}

const namedConsumer: Consumer<{ name: string }> = {
  accept: (value) => console.log(value.name),
};
const detailedConsumer: Consumer<{ name: string; age: number }> = namedConsumer;
detailedConsumer.accept({ name: 'Ada', age: 36 });`,
        },
        {
          kind: 'prose',
          markdown: `A **\`const\` type parameter** (TypeScript 5.0) asks the compiler to infer literal types, as if the argument were \`as const\`. It is ideal for helpers like \`tuple\`:

\`\`\`ts
function tuple<const T extends readonly unknown[]>(...args: T): T {
  return args;
}
// tuple('a', 1) is inferred as ['a', 1], not [string, number]
\`\`\`

\`NoInfer<T>\` (TypeScript 5.4) marks a parameter so it does **not** participate in inference. This lets earlier arguments drive \`T\` and prevents a weak fallback argument from widening it.`,
        },
        {
          kind: 'code',
          caption: 'const inference and NoInfer',
          runnable: true,
          code: `function tuple<const T extends readonly unknown[]>(...args: T): T {
  return args;
}

const pair = tuple('left', 42);
console.log(pair);

function pick<T>(items: T[], fallback: NoInfer<T>): T {
  return items[0] ?? fallback;
}

const value = pick([1, 2, 3], 0);
console.log(value);`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Annotations are optional',
          markdown: `You rarely need to write \`in\` or \`out\` — TypeScript computes variance from usage. Add the annotations when the intent is not obvious or when you want an error if the declaration stops matching. Both variance annotations and \`const\` type parameters are erased and have no runtime effect.`,
        },
      ],
      starterCode: `// Add a const type parameter so \`picked\` keeps the literal types.
function pair<T extends readonly unknown[]>(...args: T): T {
  return args;
}

const picked = pair('a', 'b');
console.log(picked);
`,
      solutionCode: `function pair<const T extends readonly unknown[]>(...args: T): T {
  return args;
}

const picked = pair('a', 'b');
console.log(picked);`,
    },
  ],
};
