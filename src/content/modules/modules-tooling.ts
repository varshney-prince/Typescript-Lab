import type { Module } from '@/content/types';

export const modulesTooling: Module = {
  id: 'modules-tooling',
  title: 'Modules & Tooling',
  tagline: 'Structure and configuration',
  description:
    'Split code across files with ES modules, tame the compiler with tsconfig, describe untyped JavaScript with declaration files, and safely extend modules and the global scope.',
  icon: 'package',
  accent: 'teal',
  lessons: [
    {
      id: 'es-modules',
      moduleId: 'modules-tooling',
      title: 'ES Modules & import type',
      summary:
        'Organise code with named and default exports, re-exports, and type-only imports that vanish at build time.',
      level: 'beginner',
      minutes: 9,
      quizId: 'quiz-modules-tooling',
      objectives: [
        'Use named exports and imports',
        'Import types with import type',
        'Re-export from a barrel file',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Every file with a top-level \`import\` or \`export\` is a **module** with its own scope. Named exports are the common default in TypeScript codebases:

\`\`\`ts
// math.ts
export function sum(a: number, b: number): number {
  return a + b;
}

// app.ts
import { sum } from './math';
console.log(sum(1, 2));
\`\`\`

A default export is imported without braces: \`import logger from './logger'\`.`,
        },
        {
          kind: 'infographic',
          id: 'module-graph',
        },
        {
          kind: 'code',
          caption: 'Splitting types and values across files',
          code: `// types.ts
export interface User {
  id: number;
  name: string;
}

// api.ts
import type { User } from './types';

export async function getUser(id: number): Promise<User> {
  const response = await fetch('/api/users/' + id);
  return (await response.json()) as User;
}`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Use import type for types',
          markdown: `\`import type { User } from './types'\` is erased during compilation, so the module is never loaded at runtime. This avoids accidental circular imports and keeps bundles smaller.`,
        },
        {
          kind: 'prose',
          markdown: `A **barrel file** re-exports a folder's public API from one place:

\`\`\`ts
// index.ts
export * from './math';
export * from './strings';
\`\`\`

Consumers then import from the folder: \`import { sum } from './utils'\`.`,
        },
      ],
    },
    {
      id: 'tsconfig-strictness',
      moduleId: 'modules-tooling',
      title: 'tsconfig & Strictness',
      summary:
        'Understand the compiler options that matter most, and turn on the strict checks that catch real bugs.',
      level: 'intermediate',
      minutes: 10,
      quizId: 'quiz-modules-tooling',
      objectives: [
        'Read the most important tsconfig options',
        'Know what the strict flag family enables',
        'Handle nullable values under strictNullChecks',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `\`tsconfig.json\` tells the compiler what to check and what to emit. A modern baseline:

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "skipLibCheck": true
  }
}
\`\`\`

\`strict\` is an umbrella that enables \`strictNullChecks\`, \`noImplicitAny\`, \`strictFunctionTypes\` and more.`,
        },
        {
          kind: 'prose',
          markdown: `Two options that go beyond \`strict\` are worth enabling:

- **\`noUncheckedIndexedAccess\`** — indexing an array or record returns \`T | undefined\`, forcing a check.
- **\`exactOptionalPropertyTypes\`** — an optional property cannot be explicitly assigned \`undefined\`.`,
        },
        {
          kind: 'code',
          caption: 'Writing code that survives strict mode',
          runnable: true,
          code: `const values: number[] = [1, 2, 3];
const first = values[0];

console.log(first !== undefined ? first.toFixed(2) : 'no value');

function greet(name?: string): string {
  return 'Hello, ' + (name ?? 'guest');
}

console.log(greet());
console.log(greet('Ada'));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Do not reach for any to silence errors',
          markdown: `Disabling a check with \`any\` or \`as\` moves the bug to runtime. When strict mode complains, narrow the value or fix the type — the error is usually pointing at a real edge case.`,
        },
      ],
      starterCode: `// Fix this so it compiles under strictNullChecks.
function length(text: string | null): number {
  return text.length;
}

console.log(length('abc'));
console.log(length(null));
`,
      solutionCode: `function length(text: string | null): number {
  return text ? text.length : 0;
}

console.log(length('abc'));
console.log(length(null));`,
    },
    {
      id: 'declaration-files',
      moduleId: 'modules-tooling',
      title: 'Declaration Files & Ambient Types',
      summary:
        'Describe JavaScript or global values with .d.ts files, declare modules, and tap into the @types ecosystem.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-modules-tooling',
      objectives: [
        'Read and write a .d.ts declaration',
        'Declare global values and ambient modules',
        'Know how @types packages are discovered',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **declaration file** (\`.d.ts\`) contains only types — no implementation. It tells TypeScript about JavaScript that already exists:

\`\`\`ts
// globals.d.ts
declare const APP_VERSION: string;
declare function greet(name: string): string;
\`\`\`

\`declare\` promises that the value exists at runtime; the compiler does not emit anything for it.`,
        },
        {
          kind: 'code',
          caption: 'Ambient globals and module declarations',
          code: `// globals.d.ts
declare const APP_VERSION: string;
declare function greet(name: string): string;

// my-lib.d.ts
declare module 'my-lib' {
  export interface Options {
    verbose?: boolean;
  }
  export function parse(input: string, options?: Options): unknown;
}`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Where @types comes from',
          markdown: `Packages without bundled types can be described by an \`@types/*\` package. Install it (for example \`@types/node\`) and TypeScript picks it up from \`node_modules/@types\` automatically unless \`types\` in tsconfig limits the set.`,
        },
        {
          kind: 'prose',
          markdown: `\`skipLibCheck: true\` skips checking the contents of \`.d.ts\` files. It speeds up builds and avoids errors from third-party declarations you cannot fix — your own code is still fully checked.`,
        },
      ],
    },
    {
      id: 'augmentation-merging',
      moduleId: 'modules-tooling',
      title: 'Declaration Merging & Module Augmentation',
      summary:
        'Combine declarations that share a name, and safely add types to third-party modules and the global scope.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-modules-tooling',
      objectives: [
        'Merge repeated interface declarations',
        'Augment a third-party module with declare module',
        'Extend the global scope with declare global',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `**Declaration merging** means two declarations with the same name combine into one. Interfaces are the common case: split a shape across files and TypeScript merges them:

\`\`\`ts
interface Box {
  width: number;
}
interface Box {
  height: number;
}
// Box now has both width and height
\`\`\`

Type aliases do **not** merge — declaring \`type Box\` twice is an error. That is one reason interfaces are preferred for public, extensible shapes.`,
        },
        {
          kind: 'code',
          caption: 'Two interface declarations merge into one type',
          runnable: true,
          code: `interface Box {
  width: number;
}
interface Box {
  height: number;
}

const box: Box = { width: 10, height: 20 };
console.log(box.width * box.height);`,
        },
        {
          kind: 'prose',
          markdown: `**Module augmentation** adds members to an existing module without editing it. Put the augmentation in a \`.d.ts\` file (or any module) and use \`declare module\`:

\`\`\`ts
// augment-express.d.ts
import 'express';

declare module 'express-serve-static-core' {
  interface Request {
    userId?: string;
  }
}
\`\`\`

Because the file has a top-level \`import\`, it is a module, so the \`declare module\` block **augments** the real package instead of replacing it.`,
        },
        {
          kind: 'prose',
          markdown: `To add to the **global** scope from inside a module, wrap the declarations in \`declare global\`:

\`\`\`ts
export {};

declare global {
  interface Window {
    analytics: { track(event: string): void };
  }
}
\`\`\`

The \`export {}\` makes the file a module, which is required for \`declare global\` to work.`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Augment sparingly',
          markdown: `Module augmentation is powerful but global in effect: it changes types for every consumer of that package. Prefer wrapping a library in your own typed adapter, and only augment when the library is designed for it (for example, Express request extensions in a \`.d.ts\` file).`,
        },
      ],
      starterCode: `// Merge a second Account declaration so both id and email exist.
interface Account {
  id: number;
}

// add the second declaration here

const account: Account = { id: 1, email: 'ada@example.com' };
console.log(account);
`,
      solutionCode: `interface Account {
  id: number;
}

interface Account {
  email: string;
}

const account: Account = { id: 1, email: 'ada@example.com' };
console.log(account);`,
    },
    {
      id: 'namespaces-global-scope',
      moduleId: 'modules-tooling',
      title: 'Namespaces & the Global Scope',
      summary:
        'Use namespaces for ambient grouping, and extend global types safely with declare global.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-modules-tooling',
      objectives: [
        'Group values in a namespace',
        'Explain why ES modules are preferred for new code',
        'Add a global declaration from inside a module',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **namespace** groups values under one name and compiles to a runtime object. It predates ES modules and still appears in older code and declaration files:

\`\`\`ts
namespace Validation {
  export function isString(value: unknown): boolean {
    return typeof value === 'string';
  }
}

Validation.isString('hi'); // true
\`\`\`

Only exported members are visible outside the namespace. For new application code, prefer ES modules: they tree-shake, work with bundlers, and do not generate an extra runtime object.`,
        },
        {
          kind: 'code',
          caption: 'A namespace compiles to a grouped object',
          runnable: true,
          code: `namespace Validation {
  export function isString(value: unknown): boolean {
    return typeof value === 'string';
  }
}

console.log(Validation.isString('hi'));
console.log(Validation.isString(42));`,
        },
        {
          kind: 'prose',
          markdown: `To extend the **global** scope from a module, use \`declare global\` inside a file that has a top-level \`import\` or \`export\`:

\`\`\`ts
// env.d.ts
export {};

declare global {
  interface Window {
    analytics: { track(event: string): void };
  }
}
\`\`\`

The \`export {}\` marks the file as a module. Without it, the file is a global script and \`declare global\` is unnecessary (and may error). Global augmentation is common for browser APIs, test globals and framework extensions.`,
        },
        {
          kind: 'code',
          caption: 'Augmenting the global Window type',
          code: `export {};

declare global {
  interface Window {
    analytics: { track(event: string): void };
  }
}

window.analytics.track('app_started');`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Global names collide',
          markdown: `Every global augmentation is visible project-wide, and two libraries can declare the same global with incompatible shapes. Keep global declarations in a dedicated \`.d.ts\` file, scope names carefully, and prefer module augmentation when you only need to extend one package.`,
        },
      ],
      starterCode: `// Add an exported isNumber to the Validation namespace.
namespace Validation {
  export function isString(value: unknown): boolean {
    return typeof value === 'string';
  }
}

console.log(Validation.isString('hi'));
`,
      solutionCode: `namespace Validation {
  export function isString(value: unknown): boolean {
    return typeof value === 'string';
  }

  export function isNumber(value: unknown): boolean {
    return typeof value === 'number';
  }
}

console.log(Validation.isString('hi'));
console.log(Validation.isNumber(42));`,
    },
    {
      id: 'interop-type-testing',
      moduleId: 'modules-tooling',
      title: 'Module Interop & Type Testing',
      summary:
        'Navigate CommonJS interop and compiler flags, then verify your types with ts-expect-error and expectTypeOf.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-modules-tooling',
      objectives: [
        'Use verbatimModuleSyntax and isolatedModules correctly',
        'Interoperate with CommonJS via esModuleInterop and export =',
        'Test types with ts-expect-error and expectTypeOf',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Stricter module flags remove ambiguity about what exists at runtime:

- **\`isolatedModules\`** — every file must be transpilable on its own. Re-exporting a type requires \`export type\`, since a bundler cannot tell types from values per file.
- **\`verbatimModuleSyntax\`** — imports and exports are emitted exactly as written. Type imports must use \`import type\`; nothing is elided silently.

\`\`\`json
{
  "compilerOptions": {
    "isolatedModules": true,
    "verbatimModuleSyntax": true
  }
}
\`\`\``,
        },
        {
          kind: 'prose',
          markdown: `Old CommonJS packages export with \`module.exports = ...\`, which TypeScript models as \`export = ...\`. With **\`esModuleInterop\`** you can import them naturally:

\`\`\`ts
import express = require('express'); // import = require
// or, with esModuleInterop enabled:
import express from 'express';
\`\`\`

\`esModuleInterop\` also adds the default-import interop helpers. Leave it on unless you maintain a legacy build that cannot use them.`,
        },
        {
          kind: 'prose',
          markdown: `**Type tests** keep declarations honest. \`// @ts-expect-error\` asserts that the next line *must* fail to compile — if it stops failing, the test breaks and tells you. Prefer it over \`// @ts-ignore\`, which silences errors unconditionally.

\`\`\`ts
// @ts-expect-error — assigning a string to number must be an error
const n: number = 'not a number';
\`\`\`

For runtime test files, \`expectTypeOf\` from Vitest asserts types in the same test run:

\`\`\`ts
import { expectTypeOf } from 'vitest';

const value = 'hello';
expectTypeOf(value).toEqualTypeOf<string>();
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'A type test with ts-expect-error',
          code: `// This line must be a compile error. If it starts compiling,
// @ts-expect-error reports "unused directive" and the test fails.
// @ts-expect-error — a string is not a number
const count: number = 'not a number';`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'expectTypeOf survives refactors',
          markdown: `\`expectTypeOf\` checks the *inferred* type of a value, not just assignability. Use \`toEqualTypeOf\` for exact matches and \`toMatchTypeOf\` for compatible shapes. It is especially useful for library code where the public type is the product.`,
        },
      ],
      starterCode: `// Replace @ts-ignore with the directive that fails if the next line
// stops producing an error.
// @ts-ignore
const count: number = 'not a number';

console.log(count);
`,
      solutionCode: `// @ts-expect-error — a string is not a number
const count: number = 'not a number';

console.log(count);`,
    },
  ],
};
