import type { Module } from '@/content/types';

export const utilityTypes: Module = {
  id: 'utility-types',
  title: 'Utility Types',
  tagline: 'Transform types without effort',
  description:
    'Derive new types from existing ones. Partial, Pick, Omit, Record, Exclude and friends let you adapt shapes without duplicating declarations.',
  icon: 'sliders',
  accent: 'fuchsia',
  lessons: [
    {
      id: 'partial-pick-omit',
      moduleId: 'utility-types',
      title: 'Partial, Pick & Omit',
      summary:
        'Turn every property optional, grab a subset of keys, or remove keys — all without rewriting the original type.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-utility-types',
      objectives: [
        'Make every property optional with Partial',
        'Select a subset of properties with Pick',
        'Remove properties with Omit',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Utility types are generic types that transform other types:

| Utility | Result |
| --- | --- |
| \`Partial<T>\` | every property becomes optional |
| \`Required<T>\` | every property becomes required |
| \`Readonly<T>\` | every property becomes readonly |
| \`Pick<T, K>\` | keep only the keys \`K\` |
| \`Omit<T, K>\` | drop the keys \`K\` |

They are **type-level functions** — no runtime code is generated.`,
        },
        {
          kind: 'infographic',
          id: 'utility-types',
        },
        {
          kind: 'code',
          caption: 'Deriving views of one interface',
          runnable: true,
          code: `interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type Draft = Partial<User>;
type PublicUser = Omit<User, 'password'>;
type Contact = Pick<User, 'name' | 'email'>;

const draft: Draft = { name: 'Ada' };
const safe: PublicUser = { id: 1, name: 'Ada', email: 'ada@example.com' };
const contact: Contact = { name: 'Ada', email: 'ada@example.com' };

console.log(draft);
console.log(safe);
console.log(contact);`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Compose them',
          markdown: `Utilities nest: \`Partial<Pick<User, 'name' | 'email'>>\` produces a type with just those two, both optional — perfect for a PATCH payload.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Duplicating declarations',
            code: `interface User {
  id: number;
  name: string;
  password: string;
}

// drifts out of sync when User changes
interface PublicUser {
  id: number;
  name: string;
}`,
          },
          good: {
            title: 'Deriving the view',
            code: `interface User {
  id: number;
  name: string;
  password: string;
}

type PublicUser = Omit<User, 'password'>;`,
          },
        },
      ],
      starterCode: `// Produce a type with only name and email, both optional.
interface User {
  id: number;
  name: string;
  email: string;
}

type ProfileUpdate = unknown; // fix me

const update: ProfileUpdate = { email: 'ada@example.com' };
console.log(update);
`,
      solutionCode: `interface User {
  id: number;
  name: string;
  email: string;
}

type ProfileUpdate = Partial<Pick<User, 'name' | 'email'>>;

const update: ProfileUpdate = { email: 'ada@example.com' };
console.log(update);`,
    },
    {
      id: 'record-exclude-extract',
      moduleId: 'utility-types',
      title: 'Record, Exclude & Extract',
      summary:
        'Build dictionaries with Record, then filter union members with Exclude and Extract.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-utility-types',
      objectives: [
        'Describe dictionaries with Record',
        'Remove union members with Exclude',
        'Select union members with Extract',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `\`Record<Keys, Value>\` maps every key to the same value type — ideal for lookup tables:

\`\`\`ts
type Role = 'admin' | 'editor' | 'guest';
type Permissions = Record<Role, string[]>;
\`\`\`

Because \`Role\` is a union, \`Permissions\` must include **all three** keys. Miss one and the compiler complains.`,
        },
        {
          kind: 'code',
          caption: 'Dictionaries and union filtering',
          runnable: true,
          code: `type Role = 'admin' | 'editor' | 'guest';
type Permissions = Record<Role, string[]>;

const permissions: Permissions = {
  admin: ['read', 'write', 'delete'],
  editor: ['read', 'write'],
  guest: ['read'],
};

type StaffRole = Exclude<Role, 'guest'>;
type GuestRole = Extract<Role, 'guest'>;
type Maybe = string | null | undefined;
type Definite = NonNullable<Maybe>;

const staff: StaffRole = 'admin';
const guest: GuestRole = 'guest';
const value: Definite = 'a string';

console.log(permissions.admin);
console.log(staff, guest, value);`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Exclude vs Extract',
          markdown: `\`Exclude<T, U>\` **removes** members of \`T\` assignable to \`U\`. \`Extract<T, U>\` **keeps** only those members. They are complements of each other, like a filter and its inverse.`,
        },
      ],
      starterCode: `// Build a status -> label map using Record.
type Status = 'idle' | 'loading' | 'done';

const labels = {}; // fix me: should be Record<Status, string>

console.log(labels.idle);
`,
      solutionCode: `type Status = 'idle' | 'loading' | 'done';

const labels: Record<Status, string> = {
  idle: 'Ready',
  loading: 'Loading...',
  done: 'Complete',
};

console.log(labels.idle);`,
    },
    {
      id: 'returntype-parameters-awaited',
      moduleId: 'utility-types',
      title: 'ReturnType, Parameters & Awaited',
      summary:
        'Extract types from functions and unwrap promises so callers stay in sync with implementations.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-utility-types',
      objectives: [
        'Extract a return type with ReturnType',
        'Extract arguments with Parameters',
        'Unwrap promise layers with Awaited',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `These utilities read types **from** values, so you pair them with \`typeof\`:

\`\`\`ts
function createUser(name: string) {
  return { id: 1, name };
}

type User = ReturnType<typeof createUser>;
type Args = Parameters<typeof createUser>;
\`\`\`

\`Awaited<T>\` peels promises away: \`Awaited<Promise<number>>\` is \`number\`.`,
        },
        {
          kind: 'code',
          caption: 'Extracting types from an implementation',
          runnable: true,
          code: `function createUser(name: string, age: number) {
  return { id: Math.floor(Math.random() * 1000), name, age };
}

type NewUser = ReturnType<typeof createUser>;
type CreateArgs = Parameters<typeof createUser>;
type Resolved = Awaited<Promise<Promise<number>>>;

const user: NewUser = createUser('Ada', 36);
const args: CreateArgs = ['Ada', 36];
const value: Resolved = 42;

console.log(user.name);
console.log(args);
console.log(value);`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'typeof is the bridge',
          markdown: `\`ReturnType<createUser>\` is a mistake — the utility expects a **type**, not a value. Write \`ReturnType<typeof createUser>\` to convert the value's type first.`,
        },
      ],
      starterCode: `// Derive the argument tuple type for \`format\`.
function format(date: Date, locale: string): string {
  return date.toLocaleDateString(locale);
}

type FormatArgs = unknown; // fix me

const args: FormatArgs = [new Date(), 'en-US'];
console.log(args.length);
`,
      solutionCode: `function format(date: Date, locale: string): string {
  return date.toLocaleDateString(locale);
}

type FormatArgs = Parameters<typeof format>;

const args: FormatArgs = [new Date(), 'en-US'];
console.log(args.length);`,
    },
    {
      id: 'more-utility-types',
      moduleId: 'utility-types',
      title: 'InstanceType, ConstructorParameters & Friends',
      summary:
        'Extract types from classes, normalise optional and readonly shapes, and transform string literal types.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-utility-types',
      objectives: [
        'Extract constructor arguments with ConstructorParameters',
        'Extract an instance type with InstanceType',
        'Use Required, Readonly and the string-manipulation utilities',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Classes are values *and* types, so the utilities for functions have class counterparts:

| Utility | Extracts |
| --- | --- |
| \`ConstructorParameters<typeof C>\` | the tuple of constructor arguments |
| \`InstanceType<typeof C>\` | the type of \`new C(...)\` |

You must write \`typeof C\` because \`C\` alone is an instance type, while the utility needs the constructor's type.

The string utilities \`Uppercase\`, \`Lowercase\`, \`Capitalize\` and \`Uncapitalize\` work on literal types and pair naturally with template literal types.`,
        },
        {
          kind: 'code',
          caption: 'Constructor arguments and instance types',
          runnable: true,
          code: `class Point {
  constructor(public x: number, public y: number) {}
}

type PointArgs = ConstructorParameters<typeof Point>;
type PointInstance = InstanceType<typeof Point>;

const args: PointArgs = [1, 2];
const point: PointInstance = new Point(...args);

type Event = 'click' | 'focus';
type HandlerName = \`on\${Capitalize<Event>}\`;
const handler: HandlerName = 'onClick';

console.log(point.x, point.y);
console.log(handler);`,
        },
        {
          kind: 'prose',
          markdown: `\`Required<T>\` removes \`?\` from every property, \`Readonly<T>\` adds \`readonly\`, and \`NonNullable<T>\` strips \`null\` and \`undefined\`. Combine them like any other type-level function:

\`\`\`ts
interface Config {
  host?: string;
  port?: number;
}

type LockedConfig = Readonly<Required<Config>>;
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'Required, Readonly and NonNullable',
          runnable: true,
          code: `interface Config {
  host?: string;
  port?: number;
}

type LockedConfig = Readonly<Required<Config>>;

const config: LockedConfig = { host: 'localhost', port: 3000 };

type Maybe = string | null | undefined;
type Definite = NonNullable<Maybe>;
const name: Definite = 'Ada';

console.log(config);
console.log(name);`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Type-level only',
          markdown: `Every utility type here is erased at compile time — it produces no runtime code. \`InstanceType\` and \`ConstructorParameters\` exist to keep annotations in sync with an implementation; they do not instantiate anything.`,
        },
      ],
      starterCode: `class Rectangle {
  constructor(public width: number, public height: number) {}
}

// Derive the constructor argument tuple here.
type RectArgs = unknown; // fix me

const args: RectArgs = [3, 4];
const rect = new Rectangle(...(args as [number, number]));
console.log(rect.width * rect.height);
`,
      solutionCode: `class Rectangle {
  constructor(public width: number, public height: number) {}
}

type RectArgs = ConstructorParameters<typeof Rectangle>;

const args: RectArgs = [3, 4];
const rect = new Rectangle(...args);
console.log(rect.width * rect.height);`,
    },
  ],
};
