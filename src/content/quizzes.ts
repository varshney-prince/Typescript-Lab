import type { Quiz } from '@/content/types';

export const quizzes: Quiz[] = [
  {
    id: 'quiz-getting-started',
    moduleId: 'getting-started',
    title: 'Getting Started Quiz',
    passingScore: 3,
    questions: [
      {
        id: 'gs-1',
        type: 'multiple-choice',
        prompt: 'What does TypeScript add on top of JavaScript?',
        options: [
          { id: 'a', text: 'A runtime engine that executes types' },
          { id: 'b', text: 'A static type system checked before the code runs' },
          { id: 'c', text: 'A new database layer' },
          { id: 'd', text: 'A replacement for the JavaScript event loop' },
        ],
        correctId: 'b',
        explanation:
          'TypeScript adds a static type system that is checked at compile time. It does not change how JavaScript runs at runtime.',
      },
      {
        id: 'gs-2',
        type: 'true-false',
        prompt: 'Type annotations remain in the output and change how the program behaves at runtime.',
        answer: false,
        explanation:
          'Type annotations are erased. The output is plain JavaScript; types only exist during development.',
      },
      {
        id: 'gs-3',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `const n: number = 2;
console.log(n * 3);`,
        expected: '6',
        placeholder: 'Type the output…',
        explanation: 'The annotation does not affect the value: 2 * 3 is 6.',
      },
      {
        id: 'gs-4',
        type: 'multiple-choice',
        prompt: 'Which is the best reason to prefer typed parameters in a function?',
        options: [
          { id: 'a', text: 'They make the program run faster' },
          { id: 'b', text: 'They catch wrong argument types before running' },
          { id: 'c', text: 'They are required by JavaScript' },
          { id: 'd', text: 'They reduce the bundle size' },
        ],
        correctId: 'b',
        explanation:
          'Parameter types let the compiler flag calls with the wrong argument types before the code runs.',
      },
      {
        id: 'gs-5',
        type: 'fill-blank',
        prompt: 'Complete the sentence.',
        template: 'TypeScript type annotations are erased at ___ time.',
        answers: ['runtime|run time'],
        explanation: 'Types exist at compile time only and are erased before the code runs.',
      },
    ],
  },
  {
    id: 'quiz-types-basics',
    moduleId: 'types-basics',
    title: 'Types Basics Quiz',
    passingScore: 5,
    questions: [
      {
        id: 'tb-1',
        type: 'multiple-choice',
        prompt: 'Which type is best for a value that comes from outside your app and could be anything?',
        options: [
          { id: 'a', text: 'any' },
          { id: 'b', text: 'never' },
          { id: 'c', text: 'unknown' },
          { id: 'd', text: 'void' },
        ],
        correctId: 'c',
        explanation:
          '`unknown` is the safe counterpart of `any`: you must narrow it before using it, so no unsafe operations slip through.',
      },
      {
        id: 'tb-2',
        type: 'multi-select',
        prompt: 'Which of these are primitive types in TypeScript? Select all that apply.',
        options: [
          { id: 'a', text: 'string' },
          { id: 'b', text: 'number' },
          { id: 'c', text: 'Array' },
          { id: 'd', text: 'boolean' },
          { id: 'e', text: 'Object' },
        ],
        correctIds: ['a', 'b', 'd'],
        explanation: 'string, number and boolean are primitives. Array and Object are object types.',
      },
      {
        id: 'tb-3',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `const x = 'hi';
console.log(typeof x);`,
        expected: 'string',
        placeholder: 'Type the output…',
        explanation: "The value is a string, so typeof returns 'string'.",
      },
      {
        id: 'tb-4',
        type: 'true-false',
        prompt: "`const dir = 'left'` infers the literal type `'left'`, not `string`.",
        answer: true,
        explanation:
          'A const binding cannot be reassigned, so TypeScript keeps the narrow literal type `"left"`.',
      },
      {
        id: 'tb-5',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `const p: [number, string] = [1, 'a'];
console.log(p[1]);`,
        expected: 'a',
        placeholder: 'Type the output…',
        explanation: 'A tuple is positional: index 1 holds the string "a".',
      },
      {
        id: 'tb-6',
        type: 'multiple-choice',
        prompt: 'What does `value as string` do at runtime?',
        options: [
          { id: 'a', text: 'Converts the value to a string' },
          { id: 'b', text: 'Throws when the value is not a string' },
          { id: 'c', text: 'Nothing — it only changes the compile-time type' },
          { id: 'd', text: 'Removes null and undefined from the value' },
        ],
        correctId: 'c',
        explanation:
          'A type assertion is erased at compile time. It changes how the compiler treats the value but performs no runtime conversion or check.',
      },
      {
        id: 'tb-7',
        type: 'true-false',
        prompt: 'The non-null assertion `value!` performs a runtime null check.',
        answer: false,
        explanation:
          '`!` only tells the compiler to remove `null` and `undefined` from the type. It does not check anything at runtime.',
      },
      {
        id: 'tb-8',
        type: 'true-false',
        prompt: 'Every call to `Symbol("id")` returns the same symbol.',
        answer: false,
        explanation:
          'Each `Symbol()` call creates a unique value, even with the same description. Use `Symbol.for` for a shared registry symbol.',
      },
      {
        id: 'tb-9',
        type: 'multiple-choice',
        prompt: 'Which literal creates a bigint?',
        options: [
          { id: 'a', text: '42' },
          { id: 'b', text: '42n' },
          { id: 'c', text: "'42'" },
          { id: 'd', text: '42.0' },
        ],
        correctId: 'b',
        explanation: 'A bigint literal uses the `n` suffix, such as `42n`. Plain `42` is a number.',
      },
    ],
  },
  {
    id: 'quiz-functions',
    moduleId: 'functions',
    title: 'Functions Quiz',
    passingScore: 4,
    questions: [
      {
        id: 'fn-1',
        type: 'fill-blank',
        prompt: 'Make the `age` parameter optional.',
        template: 'function greet(name: string, age___ number) {}',
        answers: ['?'],
        explanation: 'A trailing parameter becomes optional with the `?` modifier.',
      },
      {
        id: 'fn-2',
        type: 'code-output',
        prompt: 'What does this log? (note the default value)',
        code: `function double(x = 2) {
  return x * 2;
}
console.log(double());`,
        expected: '4',
        placeholder: 'Type the output…',
        explanation: 'When called with no argument, `x` defaults to 2, so 2 * 2 = 4.',
      },
      {
        id: 'fn-3',
        type: 'true-false',
        prompt: 'Rest parameters like `...values: number[]` collect all remaining arguments into an array.',
        answer: true,
        explanation: 'Rest parameters gather extra arguments into a single array parameter.',
      },
      {
        id: 'fn-4',
        type: 'multiple-choice',
        prompt: 'What is the main use of function overloads?',
        options: [
          { id: 'a', text: 'To make a function run in parallel' },
          { id: 'b', text: 'To declare several call signatures for one implementation' },
          { id: 'c', text: 'To memoise expensive functions' },
          { id: 'd', text: 'To convert callbacks into promises' },
        ],
        correctId: 'b',
        explanation:
          'Overloads let a single implementation advertise multiple input/output signatures to callers.',
      },
      {
        id: 'fn-5',
        type: 'true-false',
        prompt: 'If you omit a return type annotation, TypeScript keeps the return type as `any`.',
        answer: false,
        explanation:
          'TypeScript infers the return type from the body. It is only `any` if the body genuinely produces `any`.',
      },
      {
        id: 'fn-6',
        type: 'multiple-choice',
        prompt: 'Which type describes a value you can instantiate with `new`?',
        options: [
          { id: 'a', text: '(args: string) => T' },
          { id: 'b', text: 'new (args: string) => T' },
          { id: 'c', text: 'T[]' },
          { id: 'd', text: 'Promise<T>' },
        ],
        correctId: 'b',
        explanation:
          'A construct signature uses the `new` keyword: `new (args) => T` describes a constructor that produces a `T`.',
      },
      {
        id: 'fn-7',
        type: 'true-false',
        prompt: 'A `this` parameter is passed by callers like a normal argument at runtime.',
        answer: false,
        explanation:
          'A `this` parameter is erased during compilation. It only tells the compiler which receiver type is expected.',
      },
    ],
  },
  {
    id: 'quiz-objects-interfaces',
    moduleId: 'objects-interfaces',
    title: 'Objects & Interfaces Quiz',
    passingScore: 3,
    questions: [
      {
        id: 'oi-1',
        type: 'multiple-choice',
        prompt: 'Which declaration can be reopened and merged across files?',
        options: [
          { id: 'a', text: 'type alias' },
          { id: 'b', text: 'interface' },
          { id: 'c', text: 'const' },
          { id: 'd', text: 'enum' },
        ],
        correctId: 'b',
        explanation: 'Interfaces support declaration merging; type aliases do not.',
      },
      {
        id: 'oi-2',
        type: 'multi-select',
        prompt: 'Which of these are built-in utility types? Select all that apply.',
        options: [
          { id: 'a', text: 'Partial' },
          { id: 'b', text: 'Omit' },
          { id: 'c', text: 'Reduce' },
          { id: 'd', text: 'Pick' },
          { id: 'e', text: 'Filter' },
        ],
        correctIds: ['a', 'b', 'd'],
        explanation: 'Partial, Omit and Pick are utility types. Reduce and Filter are array methods.',
      },
      {
        id: 'oi-3',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `interface Point {
  readonly x: number;
}
const p: Point = { x: 1 };
console.log(p.x);`,
        expected: '1',
        placeholder: 'Type the output…',
        explanation: '`readonly` only blocks reassignment; reading `p.x` still returns 1.',
      },
      {
        id: 'oi-4',
        type: 'fill-blank',
        prompt: 'Make every property of `User` optional.',
        template: 'type Draft = ___<User>;',
        answers: ['Partial'],
        explanation: '`Partial<User>` turns each property into an optional property.',
      },
      {
        id: 'oi-5',
        type: 'true-false',
        prompt: 'An index signature like `[key: string]: number` lets an object accept dynamic keys.',
        answer: true,
        explanation:
          'Index signatures describe objects whose keys are not known ahead of time, such as dictionaries.',
      },
    ],
  },
  {
    id: 'quiz-unions-narrowing',
    moduleId: 'unions-narrowing',
    title: 'Unions & Narrowing Quiz',
    passingScore: 4,
    questions: [
      {
        id: 'un-1',
        type: 'multiple-choice',
        prompt: 'Which operator builds a union type?',
        options: [
          { id: 'a', text: '&' },
          { id: 'b', text: '|' },
          { id: 'c', text: '=>' },
          { id: 'd', text: '?.' },
        ],
        correctId: 'b',
        explanation: '`A | B` means "A or B". The `&` operator builds an intersection.',
      },
      {
        id: 'un-2',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `type S = 'a' | 'b';
const s: S = 'a';
console.log(s);`,
        expected: 'a',
        placeholder: 'Type the output…',
        explanation: '`s` holds the literal value "a".',
      },
      {
        id: 'un-3',
        type: 'multi-select',
        prompt: 'Which of these are valid narrowing techniques? Select all that apply.',
        options: [
          { id: 'a', text: 'typeof value' },
          { id: 'b', text: "'key' in value" },
          { id: 'c', text: 'value instanceof Date' },
          { id: 'd', text: 'value.sort()' },
        ],
        correctIds: ['a', 'b', 'c'],
        explanation:
          '`typeof`, the `in` operator and `instanceof` all narrow unions. Calling `.sort()` does not narrow types.',
      },
      {
        id: 'un-4',
        type: 'fill-blank',
        prompt: 'Complete the custom type guard signature.',
        template: 'function isString(v: unknown): v is ___ { return typeof v === "string"; }',
        answers: ['string'],
        explanation: 'A type guard returns `v is T`; here we prove the value is a string.',
      },
      {
        id: 'un-5',
        type: 'true-false',
        prompt: 'A discriminated union relies on a shared literal property (the "discriminant") to narrow members.',
        answer: true,
        explanation:
          'A common literal tag such as `kind` lets the compiler narrow each member of the union.',
      },
      {
        id: 'un-6',
        type: 'multiple-choice',
        prompt: 'Which return type marks a function as an assertion function?',
        options: [
          { id: 'a', text: 'value is T' },
          { id: 'b', text: 'asserts value is T' },
          { id: 'c', text: 'T | undefined' },
          { id: 'd', text: 'never' },
        ],
        correctId: 'b',
        explanation:
          '`asserts value is T` tells TypeScript the function throws unless the value is a `T`, so the value narrows after the call.',
      },
      {
        id: 'un-7',
        type: 'true-false',
        prompt:
          'Assigning the leftover value to `never` in an exhaustive switch turns a forgotten case into a compile error.',
        answer: true,
        explanation:
          'If a new union member is added and not handled, the leftover value is no longer `never`, so the assignment fails and flags the missing case.',
      },
    ],
  },
  {
    id: 'quiz-generics',
    moduleId: 'generics',
    title: 'Generics Quiz',
    passingScore: 3,
    questions: [
      {
        id: 'gen-1',
        type: 'multiple-choice',
        prompt: 'What is the main advantage of a generic over using `any`?',
        options: [
          { id: 'a', text: 'Generics run faster at runtime' },
          { id: 'b', text: 'Generics preserve the relationship between input and output types' },
          { id: 'c', text: 'Generics remove the need for functions' },
          { id: 'd', text: 'Generics compile to WebAssembly' },
        ],
        correctId: 'b',
        explanation:
          'Generics keep type information connected, so the output type reflects the input type instead of being `any`.',
      },
      {
        id: 'gen-2',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `function identity<T>(value: T): T {
  return value;
}
console.log(identity(7));`,
        expected: '7',
        placeholder: 'Type the output…',
        explanation: '`T` is inferred as `number`, and identity returns the same value: 7.',
      },
      {
        id: 'gen-3',
        type: 'fill-blank',
        prompt: 'Require the type parameter to have a `length` property.',
        template: 'function longest<T ___ { length: number }>(a: T, b: T): T { return a; }',
        answers: ['extends'],
        explanation: '`T extends { length: number }` constrains `T` to types that have a `length`.',
      },
      {
        id: 'gen-4',
        type: 'true-false',
        prompt: 'TypeScript usually infers a generic type parameter from the arguments at the call site.',
        answer: true,
        explanation:
          'Inference fills in `T` from the values you pass, so explicit type arguments are rarely needed.',
      },
      {
        id: 'gen-5',
        type: 'multiple-choice',
        prompt: 'What does `keyof T` produce?',
        options: [
          { id: 'a', text: 'The values of T' },
          { id: 'b', text: 'A union of the property names of T' },
          { id: 'c', text: 'A promise of T' },
          { id: 'd', text: 'The length of T' },
        ],
        correctId: 'b',
        explanation: '`keyof T` is the union of all keys (property names) of T.',
      },
    ],
  },
  {
    id: 'quiz-async',
    moduleId: 'async',
    title: 'Async & Promises Quiz',
    passingScore: 4,
    questions: [
      {
        id: 'as-1',
        type: 'multiple-choice',
        prompt: 'What does an `async` function always return?',
        options: [
          { id: 'a', text: 'The raw value' },
          { id: 'b', text: 'undefined' },
          { id: 'c', text: 'A Promise' },
          { id: 'd', text: 'A callback' },
        ],
        correctId: 'c',
        explanation: '`async` functions always return a `Promise`, wrapping any returned value.',
      },
      {
        id: 'as-2',
        type: 'code-output',
        prompt: 'What value is logged?',
        code: `async function get() {
  return 2;
}
get().then((value) => console.log(value));`,
        expected: '2',
        placeholder: 'Type the output…',
        explanation: 'The async function resolves to 2, and `.then` receives that resolved value.',
      },
      {
        id: 'as-3',
        type: 'true-false',
        prompt: 'Inside a `catch` block, the caught variable is automatically typed as `any`.',
        answer: false,
        explanation:
          'Under modern TypeScript settings the caught variable is `unknown`, so you must narrow it before use.',
      },
      {
        id: 'as-4',
        type: 'multi-select',
        prompt: 'Which statements about `Promise.all` are true? Select all that apply.',
        options: [
          { id: 'a', text: 'It runs the promises concurrently' },
          { id: 'b', text: 'It preserves the tuple of result types' },
          { id: 'c', text: 'It rejects if any promise rejects' },
          { id: 'd', text: 'It runs promises strictly one after another' },
        ],
        correctIds: ['a', 'b', 'c'],
        explanation:
          '`Promise.all` runs work concurrently, keeps result types tuple-aligned, and rejects if any input rejects.',
      },
      {
        id: 'as-5',
        type: 'fill-blank',
        prompt: 'Complete the sentence about async functions.',
        template: 'Calling an async function immediately returns a ___, not the final value.',
        answers: ['Promise'],
        explanation:
          'The async function hands back a Promise right away; the value resolves later.',
      },
      {
        id: 'as-6',
        type: 'multiple-choice',
        prompt: 'Which combinator never rejects and reports every outcome?',
        options: [
          { id: 'a', text: 'Promise.all' },
          { id: 'b', text: 'Promise.allSettled' },
          { id: 'c', text: 'Promise.race' },
          { id: 'd', text: 'Promise.any' },
        ],
        correctId: 'b',
        explanation:
          '`Promise.allSettled` waits for every promise and returns status objects instead of rejecting.',
      },
      {
        id: 'as-7',
        type: 'multiple-choice',
        prompt: 'What does `Promise.any` resolve to?',
        options: [
          { id: 'a', text: 'The first fulfilled value' },
          { id: 'b', text: 'The first settled result, even if rejected' },
          { id: 'c', text: 'An array of every result' },
          { id: 'd', text: 'The last fulfilled value' },
        ],
        correctId: 'a',
        explanation:
          '`Promise.any` resolves with the first fulfilled value; it rejects with an `AggregateError` only if every promise rejects.',
      },
    ],
  },
  {
    id: 'quiz-classes-oop',
    moduleId: 'classes-oop',
    title: 'Classes & OOP Quiz',
    passingScore: 5,
    questions: [
      {
        id: 'cls-1',
        type: 'multiple-choice',
        prompt: 'Which modifier allows access from the declaring class and its subclasses?',
        options: [
          { id: 'a', text: 'private' },
          { id: 'b', text: 'protected' },
          { id: 'c', text: 'public' },
          { id: 'd', text: 'readonly' },
        ],
        correctId: 'b',
        explanation:
          '`protected` members are visible inside the class and to subclasses, but not to outside code.',
      },
      {
        id: 'cls-2',
        type: 'true-false',
        prompt: 'An abstract class can be instantiated directly with `new`.',
        answer: false,
        explanation:
          'Abstract classes cannot be instantiated. They exist to be extended by concrete subclasses.',
      },
      {
        id: 'cls-3',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `class Counter {
  constructor(public n = 0) {}
  inc(): number {
    return ++this.n;
  }
}
const c = new Counter(5);
console.log(c.inc());`,
        expected: '6',
        placeholder: 'Type the output…',
        explanation: 'The prefix increment increases `n` to 6 and returns the new value.',
      },
      {
        id: 'cls-4',
        type: 'fill-blank',
        prompt: 'Make Dog inherit from Animal.',
        template: 'class Dog ___ Animal {}',
        answers: ['extends'],
        explanation: '`extends` creates a subclass that inherits from the parent class.',
      },
      {
        id: 'cls-5',
        type: 'multiple-choice',
        prompt: 'What does the `implements` keyword do on a class?',
        options: [
          { id: 'a', text: 'Copies the interface implementation into the class' },
          { id: 'b', text: "Checks that the class satisfies the interface's shape" },
          { id: 'c', text: 'Creates a new interface from the class' },
          { id: 'd', text: 'Makes the class abstract' },
        ],
        correctId: 'b',
        explanation:
          '`implements` only verifies compatibility; the class must provide the implementation itself.',
      },
      {
        id: 'cls-6',
        type: 'multiple-choice',
        prompt: 'What does the `static` keyword do on a class member?',
        options: [
          { id: 'a', text: 'Creates a separate copy for every instance' },
          { id: 'b', text: 'Attaches the member to the class itself, not to instances' },
          { id: 'c', text: 'Makes the member readonly' },
          { id: 'd', text: 'Makes the member abstract' },
        ],
        correctId: 'b',
        explanation:
          'Static members live on the constructor: access them as `ClassName.member`, not through an instance.',
      },
      {
        id: 'cls-7',
        type: 'multiple-choice',
        prompt: 'What is a getter used for?',
        options: [
          { id: 'a', text: 'Reading a computed or private value through a property-style API' },
          { id: 'b', text: 'Creating a subclass' },
          { id: 'c', text: 'Making a method static' },
          { id: 'd', text: 'Removing the need for a constructor' },
        ],
        correctId: 'a',
        explanation:
          'A `get` accessor runs code when the property is read, so it can compute a value or expose a private field safely.',
      },
      {
        id: 'cls-8',
        type: 'multiple-choice',
        prompt: 'When does a decorator function run?',
        options: [
          { id: 'a', text: 'Every time a new instance is created' },
          { id: 'b', text: 'When the decorated declaration is defined' },
          { id: 'c', text: 'Only when the method is called' },
          { id: 'd', text: 'At the end of the program' },
        ],
        correctId: 'b',
        explanation:
          'Decorators run once at definition time, when the class or member is evaluated.',
      },
      {
        id: 'cls-9',
        type: 'true-false',
        prompt: 'Standard decorators and legacy `experimentalDecorators` use the same signature.',
        answer: false,
        explanation:
          'The two systems have different signatures and behaviour and should not be mixed in one project.',
      },
    ],
  },
  {
    id: 'quiz-utility-types',
    moduleId: 'utility-types',
    title: 'Utility Types Quiz',
    passingScore: 4,
    questions: [
      {
        id: 'ut-1',
        type: 'multiple-choice',
        prompt: 'What does `Partial<T>` do?',
        options: [
          { id: 'a', text: 'Makes every property optional' },
          { id: 'b', text: 'Removes every property' },
          { id: 'c', text: 'Makes every property required' },
          { id: 'd', text: 'Turns T into an array' },
        ],
        correctId: 'a',
        explanation: '`Partial<T>` adds `?` to each property, so all keys become optional.',
      },
      {
        id: 'ut-2',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `type P = Pick<{ a: number; b: number }, 'b'>;
const value: P = { b: 7 };
console.log(value.b);`,
        expected: '7',
        placeholder: 'Type the output…',
        explanation: '`Pick` keeps only the `b` property, whose value is 7.',
      },
      {
        id: 'ut-3',
        type: 'fill-blank',
        prompt: 'Make every property of User optional.',
        template: 'type Draft = ___<User>;',
        answers: ['Partial'],
        explanation: '`Partial<User>` turns each property into an optional property.',
      },
      {
        id: 'ut-4',
        type: 'true-false',
        prompt: "`Omit<T, 'id'>` removes the `id` property from T.",
        answer: true,
        explanation: '`Omit` returns T without the listed keys.',
      },
      {
        id: 'ut-5',
        type: 'multiple-choice',
        prompt: 'Which type best describes an object with string keys mapping to numbers?',
        options: [
          { id: 'a', text: 'Record<string, number>' },
          { id: 'b', text: 'Array<number>' },
          { id: 'c', text: 'Pick<string, number>' },
          { id: 'd', text: 'Partial<number>' },
        ],
        correctId: 'a',
        explanation: '`Record<K, V>` maps every key of type K to a value of type V.',
      },
      {
        id: 'ut-6',
        type: 'multiple-choice',
        prompt: 'Which utility extracts the instance type produced by a class constructor?',
        options: [
          { id: 'a', text: 'InstanceType<typeof C>' },
          { id: 'b', text: 'ConstructorParameters<typeof C>' },
          { id: 'c', text: 'ReturnType<typeof C>' },
          { id: 'd', text: 'Parameters<typeof C>' },
        ],
        correctId: 'a',
        explanation:
          '`InstanceType<typeof C>` gives the type of an instance created by the constructor. `ConstructorParameters` gives the argument tuple instead.',
      },
      {
        id: 'ut-7',
        type: 'fill-blank',
        prompt: 'Extract the constructor argument tuple of `Point`.',
        template: 'type Args = ___<typeof Point>;',
        answers: ['ConstructorParameters'],
        explanation:
          '`ConstructorParameters<typeof Point>` produces the tuple of argument types accepted by the constructor.',
      },
    ],
  },
  {
    id: 'quiz-advanced-types',
    moduleId: 'advanced-types',
    title: 'Advanced Types Quiz',
    passingScore: 6,
    questions: [
      {
        id: 'adv-1',
        type: 'multiple-choice',
        prompt: 'What does the intersection `A & B` mean?',
        options: [
          { id: 'a', text: 'A value that is either A or B' },
          { id: 'b', text: 'A value that satisfies both A and B' },
          { id: 'c', text: 'A value that satisfies neither A nor B' },
          { id: 'd', text: 'A function returning A and B' },
        ],
        correctId: 'b',
        explanation: 'An intersection must satisfy every member type at once.',
      },
      {
        id: 'adv-2',
        type: 'fill-blank',
        prompt: 'Capture the array element type.',
        template: 'type E<T> = T extends (___ U)[] ? U : T;',
        answers: ['infer'],
        explanation: '`infer U` introduces a type variable that the compiler fills in.',
      },
      {
        id: 'adv-3',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `type Flags<T> = { [K in keyof T]: boolean };
const flags: Flags<{ id: number }> = { id: true };
console.log(flags.id);`,
        expected: 'true',
        placeholder: 'Type the output…',
        explanation: 'The mapped type sets `id` to boolean, and the value is true.',
      },
      {
        id: 'adv-4',
        type: 'true-false',
        prompt:
          'A conditional type `T extends U ? X : Y` distributes over unions when T is a bare type parameter.',
        answer: true,
        explanation:
          'Bare type parameters distribute, producing a union of each member’s result. Wrap in a tuple to prevent it.',
      },
      {
        id: 'adv-5',
        type: 'multiple-choice',
        prompt: 'What does the `satisfies` operator do?',
        options: [
          { id: 'a', text: 'Converts the value to the given type at runtime' },
          { id: 'b', text: 'Checks the value against a type while keeping its inferred type' },
          { id: 'c', text: 'Makes every property optional' },
          { id: 'd', text: 'Throws if the shape is wrong' },
        ],
        correctId: 'b',
        explanation:
          '`satisfies` validates a value against a type but does not widen the inferred type, so literals stay narrow.',
      },
      {
        id: 'adv-6',
        type: 'multiple-choice',
        prompt: 'What is the purpose of branding a primitive type?',
        options: [
          { id: 'a', text: 'To convert it at runtime' },
          { id: 'b', text: 'To make structurally identical types distinct' },
          { id: 'c', text: 'To make it optional' },
          { id: 'd', text: 'To serialise it as JSON' },
        ],
        correctId: 'b',
        explanation:
          'A brand adds a phantom property so two types with the same underlying primitive are no longer interchangeable.',
      },
      {
        id: 'adv-7',
        type: 'true-false',
        prompt: 'A recursive type can reference itself inside an object or array.',
        answer: true,
        explanation:
          'Recursion behind an object, array or tuple is allowed; a bare infinitely expanding alias like `type T = T[]` is rejected.',
      },
      {
        id: 'adv-8',
        type: 'multiple-choice',
        prompt: 'What does a `const` type parameter do?',
        options: [
          { id: 'a', text: 'Makes the function return a constant' },
          { id: 'b', text: 'Infers literal types as if the arguments were `as const`' },
          { id: 'c', text: 'Prevents the function from being reassigned' },
          { id: 'd', text: 'Turns the parameter readonly' },
        ],
        correctId: 'b',
        explanation:
          '`const T` preserves literal types during inference, which is useful for tuple and object helpers.',
      },
      {
        id: 'adv-9',
        type: 'multiple-choice',
        prompt: 'Which keyword marks a covariant type parameter?',
        options: [
          { id: 'a', text: 'in' },
          { id: 'b', text: 'out' },
          { id: 'c', text: 'const' },
          { id: 'd', text: 'readonly' },
        ],
        correctId: 'b',
        explanation:
          '`out` marks covariance (produced values). `in` marks contravariance for consumed values.',
      },
      {
        id: 'adv-10',
        type: 'true-false',
        prompt: '`NoInfer<T>` prevents a parameter from contributing to inference of `T`.',
        answer: true,
        explanation:
          '`NoInfer<T>` blocks inference from that position, letting earlier arguments determine `T`.',
      },
    ],
  },
  {
    id: 'quiz-modules-tooling',
    moduleId: 'modules-tooling',
    title: 'Modules & Tooling Quiz',
    passingScore: 7,
    questions: [
      {
        id: 'mt-1',
        type: 'multiple-choice',
        prompt: 'What happens to `import type { User }` at compile time?',
        options: [
          { id: 'a', text: 'It becomes a runtime require call' },
          { id: 'b', text: 'It is erased, leaving no runtime import' },
          { id: 'c', text: 'It loads the module lazily' },
          { id: 'd', text: 'It throws a syntax error' },
        ],
        correctId: 'b',
        explanation:
          'Type-only imports exist only during compilation and are removed from the emitted JavaScript.',
      },
      {
        id: 'mt-2',
        type: 'true-false',
        prompt: 'Interfaces and type aliases produce JavaScript output at runtime.',
        answer: false,
        explanation: 'Type declarations are erased; they generate no runtime code.',
      },
      {
        id: 'mt-3',
        type: 'fill-blank',
        prompt: 'Complete the type-only import.',
        template: "import ___ { User } from './types';",
        answers: ['type'],
        explanation: '`import type` marks the import as type-only so it is erased.',
      },
      {
        id: 'mt-4',
        type: 'multiple-choice',
        prompt: 'Which tsconfig option enables the whole family of strict checks?',
        options: [
          { id: 'a', text: 'strict' },
          { id: 'b', text: 'skipLibCheck' },
          { id: 'c', text: 'target' },
          { id: 'd', text: 'moduleResolution' },
        ],
        correctId: 'a',
        explanation:
          '`strict` is an umbrella that turns on strictNullChecks, noImplicitAny, strictFunctionTypes and more.',
      },
      {
        id: 'mt-5',
        type: 'multi-select',
        prompt: 'Which of these are real tsconfig compiler options? Select all that apply.',
        options: [
          { id: 'a', text: 'strict' },
          { id: 'b', text: 'noUncheckedIndexedAccess' },
          { id: 'c', text: 'skipLibCheck' },
          { id: 'd', text: 'noImplicitAny' },
          { id: 'e', text: 'strictEverything' },
        ],
        correctIds: ['a', 'b', 'c', 'd'],
        explanation:
          'All except `strictEverything` are real options. `strict` implies `noImplicitAny`, while the others are independent flags.',
      },
      {
        id: 'mt-6',
        type: 'true-false',
        prompt: 'Two interface declarations with the same name in the same scope merge into a single type.',
        answer: true,
        explanation:
          'Interfaces merge declarations, combining their members. Type aliases with the same name conflict instead.',
      },
      {
        id: 'mt-7',
        type: 'multiple-choice',
        prompt: 'Which syntax augments an existing third-party module?',
        options: [
          { id: 'a', text: "declare module 'some-pkg' { ... }" },
          { id: 'b', text: "module 'some-pkg' { ... }" },
          { id: 'c', text: "namespace 'some-pkg' { ... }" },
          { id: 'd', text: "import 'some-pkg' { ... }" },
        ],
        correctId: 'a',
        explanation:
          'A `declare module \'some-pkg\'` block in a module file augments the existing package declarations.',
      },
      {
        id: 'mt-8',
        type: 'true-false',
        prompt: 'With `isolatedModules`, re-exporting a type should use `export type`.',
        answer: true,
        explanation:
          'An isolated transpiler cannot tell types from values per file, so type re-exports must be marked explicitly.',
      },
      {
        id: 'mt-9',
        type: 'multiple-choice',
        prompt: 'Which directive asserts that the next line has a compile error?',
        options: [
          { id: 'a', text: '@ts-ignore' },
          { id: 'b', text: '@ts-expect-error' },
          { id: 'c', text: '@ts-nocheck' },
          { id: 'd', text: '@ts-check' },
        ],
        correctId: 'b',
        explanation:
          '`@ts-expect-error` fails when the next line stops erroring, so it works as a regression test for types.',
      },
      {
        id: 'mt-10',
        type: 'multiple-choice',
        prompt: 'Which flag enables natural default imports from CommonJS modules?',
        options: [
          { id: 'a', text: 'strict' },
          { id: 'b', text: 'esModuleInterop' },
          { id: 'c', text: 'skipLibCheck' },
          { id: 'd', text: 'allowJs' },
        ],
        correctId: 'b',
        explanation:
          '`esModuleInterop` adds the interop helpers that let `import x from` work with CommonJS `module.exports`.',
      },
      {
        id: 'mt-11',
        type: 'true-false',
        prompt: '`declare global` is only needed inside a file that is already a module.',
        answer: true,
        explanation:
          'In a global script the declarations are already global; `declare global` is for modules that want to extend the global scope.',
      },
    ],
  },
  {
    id: 'quiz-error-handling',
    moduleId: 'error-handling',
    title: 'Error Handling Quiz',
    passingScore: 3,
    questions: [
      {
        id: 'err-1',
        type: 'multiple-choice',
        prompt: 'Under strict settings, what type is a caught variable in `catch (error)`?',
        options: [
          { id: 'a', text: 'any' },
          { id: 'b', text: 'unknown' },
          { id: 'c', text: 'Error' },
          { id: 'd', text: 'never' },
        ],
        correctId: 'b',
        explanation:
          '`useUnknownInCatchVariables` types the caught value as `unknown`, so you must narrow it before use.',
      },
      {
        id: 'err-2',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `class AppError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AppError';
  }
}
try {
  throw new AppError('boom');
} catch (error) {
  console.log(error instanceof Error ? error.message : 'no');
}`,
        expected: 'boom',
        placeholder: 'Type the output…',
        explanation: 'The thrown AppError is an Error, so its message `boom` is logged.',
      },
      {
        id: 'err-3',
        type: 'fill-blank',
        prompt: 'Make AppError extend the built-in Error class.',
        template: 'class AppError ___ Error {}',
        answers: ['extends'],
        explanation: '`extends Error` gives the custom class the standard error behaviour.',
      },
      {
        id: 'err-4',
        type: 'true-false',
        prompt: 'A `finally` block runs even when the `try` block returns early.',
        answer: true,
        explanation: '`finally` always runs, including on early return, throw, or normal completion.',
      },
      {
        id: 'err-5',
        type: 'multiple-choice',
        prompt: 'What makes `{ ok: true; value: T } | { ok: false; error: E }` easy to narrow?',
        options: [
          { id: 'a', text: 'The shared literal `ok` discriminant' },
          { id: 'b', text: 'The `T` type parameter' },
          { id: 'c', text: 'It uses `any` internally' },
          { id: 'd', text: 'It is an intersection type' },
        ],
        correctId: 'a',
        explanation:
          'The literal `ok` field is a discriminant; checking it narrows the union to one branch.',
      },
    ],
  },
  {
    id: 'quiz-type-safe-apis',
    moduleId: 'type-safe-apis',
    title: 'Type-Safe APIs Quiz',
    passingScore: 3,
    questions: [
      {
        id: 'api-1',
        type: 'multiple-choice',
        prompt: 'According to its type signature, what does `JSON.parse` return?',
        options: [
          { id: 'a', text: 'unknown' },
          { id: 'b', text: 'any' },
          { id: 'c', text: 'string' },
          { id: 'd', text: 'never' },
        ],
        correctId: 'b',
        explanation:
          '`JSON.parse` is declared to return `any`, which is why storing it as `unknown` is safer.',
      },
      {
        id: 'api-2',
        type: 'true-false',
        prompt: 'Casting a response with `as User` validates the data at runtime.',
        answer: false,
        explanation:
          'A cast only affects the compiler. If the data has the wrong shape, the types lie until it crashes.',
      },
      {
        id: 'api-3',
        type: 'fill-blank',
        prompt: 'Complete the user-defined type guard signature.',
        template: 'function isUser(v: unknown): v ___ User { /* ... */ }',
        answers: ['is'],
        explanation: 'A type guard returns `v is User`, narrowing v in the caller’s scope.',
      },
      {
        id: 'api-4',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `const raw: unknown = '42';
if (typeof raw === 'string') {
  console.log(raw.length);
}`,
        expected: '2',
        placeholder: 'Type the output…',
        explanation: 'The guard narrows raw to string, and "42" has length 2.',
      },
      {
        id: 'api-5',
        type: 'multiple-choice',
        prompt:
          'In `function get<K extends keyof Endpoints>(path: K): Endpoints[K]`, what is `Endpoints[K]`?',
        options: [
          { id: 'a', text: 'The response type associated with path K' },
          { id: 'b', text: 'The union of all endpoint paths' },
          { id: 'c', text: 'A promise of K' },
          { id: 'd', text: 'The number of endpoints' },
        ],
        correctId: 'a',
        explanation:
          '`Endpoints[K]` is an indexed access type: the value type stored under key K.',
      },
    ],
  },
  {
    id: 'quiz-design-patterns',
    moduleId: 'design-patterns',
    title: 'Design Patterns Quiz',
    passingScore: 15,
    questions: [
      {
        id: 'dp-1',
        type: 'multiple-choice',
        prompt: 'Which family do Singleton, Factory, and Builder belong to?',
        options: [
          { id: 'a', text: 'Creational' },
          { id: 'b', text: 'Structural' },
          { id: 'c', text: 'Behavioral' },
          { id: 'd', text: 'Functional' },
        ],
        correctId: 'a',
        explanation:
          'Creational patterns are about how objects are created. Structural patterns compose objects; behavioral patterns coordinate communication.',
      },
      {
        id: 'dp-2',
        type: 'true-false',
        prompt: 'In TypeScript a strategy must always be a class that implements an interface.',
        answer: false,
        explanation:
          'A strategy can be a function type. Any callable with the right signature satisfies the role, which is often simpler than a class.',
      },
      {
        id: 'dp-3',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `type Discount = (price: number) => number;

function total(price: number, discount: Discount): number {
  return discount(price);
}

console.log(total(100, (price) => price * 0.5));`,
        expected: '50',
        placeholder: 'Type the output…',
        explanation: 'The strategy halves the price, so 100 * 0.5 is 50.',
      },
      {
        id: 'dp-4',
        type: 'multiple-choice',
        prompt: 'What is the main risk of a mutable global singleton?',
        options: [
          { id: 'a', text: 'It cannot be created lazily' },
          { id: 'b', text: 'It hides dependencies and lets state leak between tests' },
          { id: 'c', text: 'It prevents classes from using private fields' },
          { id: 'd', text: 'It makes the bundle larger than a function' },
        ],
        correctId: 'b',
        explanation:
          'Everyone shares the same instance, so state changes are invisible at call sites and can make tests order-dependent.',
      },
      {
        id: 'dp-5',
        type: 'multi-select',
        prompt: 'Which of these are structural patterns? Select all that apply.',
        options: [
          { id: 'a', text: 'Adapter' },
          { id: 'b', text: 'Decorator' },
          { id: 'c', text: 'Observer' },
          { id: 'd', text: 'Strategy' },
        ],
        correctIds: ['a', 'b'],
        explanation:
          'Adapter and Decorator are structural: they change how objects fit together. Observer and Strategy are behavioral.',
      },
      {
        id: 'dp-6',
        type: 'fill-blank',
        prompt: 'Complete the subscription call from the observer lesson.',
        template: "const off = bus.___('userCreated', listener);",
        answers: ['on'],
        explanation:
          'The emitter exposes `on(event, listener)`, which returns an unsubscribe function.',
      },
      {
        id: 'dp-7',
        type: 'multiple-choice',
        prompt: 'Why should a builder’s `build()` return a fresh object instead of its internal one?',
        options: [
          { id: 'a', text: 'To make the return type generic' },
          { id: 'b', text: 'So later builder calls cannot mutate the finished object' },
          { id: 'c', text: 'Because TypeScript forbids returning `this`' },
          { id: 'd', text: 'To avoid using a class constructor' },
        ],
        correctId: 'b',
        explanation:
          'Builders are mutable while collecting state. Returning a copy freezes the result against later builder changes.',
      },
      {
        id: 'dp-8',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

function createShape(kind: 'circle' | 'square', size: number): Shape {
  return kind === 'circle' ? { kind, radius: size } : { kind, side: size };
}

console.log(createShape('circle', 2).kind);`,
        expected: 'circle',
        placeholder: 'Type the output…',
        explanation:
          'The factory receives `circle` and returns the circle branch of the discriminated union.',
      },
      {
        id: 'dp-9',
        type: 'true-false',
        prompt: 'The `@decorator` syntax in TypeScript is the same thing as the GoF Decorator pattern.',
        answer: false,
        explanation:
          'TypeScript decorators are a language feature evaluated at definition time. The GoF pattern is a runtime wrapper implementing the same interface.',
      },
      {
        id: 'dp-10',
        type: 'multiple-choice',
        prompt: 'What makes the Command pattern able to support undo?',
        options: [
          { id: 'a', text: 'Commands run automatically on a timer' },
          { id: 'b', text: 'Each command stores the state or logic needed to reverse itself' },
          { id: 'c', text: 'The invoker uses inheritance to roll back subclasses' },
          { id: 'd', text: 'Commands are always pure functions' },
        ],
        correctId: 'b',
        explanation:
          'A command can record the previous value or snapshot it needs, so undo can restore the receiver to the prior state.',
      },
      {
        id: 'dp-11',
        type: 'multiple-choice',
        prompt: 'What does an abstract factory create?',
        options: [
          { id: 'a', text: 'One product with many constructors' },
          { id: 'b', text: 'A matched family of related products' },
          { id: 'c', text: 'A single global instance' },
          { id: 'd', text: 'A clone of an existing object' },
        ],
        correctId: 'b',
        explanation:
          'An abstract factory groups creation methods for related products so a theme or platform can be swapped consistently.',
      },
      {
        id: 'dp-12',
        type: 'true-false',
        prompt: 'A prototype clone should copy nested mutable arrays when the copy may modify them.',
        answer: true,
        explanation:
          'A shallow copy shares nested references. Clone mutable branches so editing the copy does not mutate the original.',
      },
      {
        id: 'dp-13',
        type: 'multiple-choice',
        prompt: 'What is the main purpose of a facade?',
        options: [
          { id: 'a', text: 'Translate an incompatible third-party interface' },
          { id: 'b', text: 'Provide one simple entry point for a group of subsystem calls' },
          { id: 'c', text: 'Store snapshots for undo' },
          { id: 'd', text: 'Traverse a collection lazily' },
        ],
        correctId: 'b',
        explanation:
          'A facade simplifies common usage of a subsystem. Adapters translate interfaces; facades hide orchestration behind a use-case method.',
      },
      {
        id: 'dp-14',
        type: 'multiple-choice',
        prompt: 'How does a proxy differ from a decorator?',
        options: [
          { id: 'a', text: 'A proxy controls access to the subject; a decorator adds behaviour' },
          { id: 'b', text: 'A proxy cannot implement the same interface' },
          { id: 'c', text: 'A decorator only works with classes' },
          { id: 'd', text: 'A proxy always uses inheritance' },
        ],
        correctId: 'a',
        explanation:
          'Both wrap an object behind the same interface. A proxy’s job is access policy such as caching, lazy loading, or permissions; a decorator’s job is adding behaviour.',
      },
      {
        id: 'dp-15',
        type: 'multiple-choice',
        prompt: 'What does the composite pattern let clients do?',
        options: [
          { id: 'a', text: 'Treat a leaf and a group of leaves through one interface' },
          { id: 'b', text: 'Create a family of related products' },
          { id: 'c', text: 'Attach subscribers to an event' },
          { id: 'd', text: 'Swap algorithms at runtime' },
        ],
        correctId: 'a',
        explanation:
          'Composite models part-whole trees. A leaf and a container both implement the same operation, so clients recurse without special cases.',
      },
      {
        id: 'dp-16',
        type: 'true-false',
        prompt: 'In the template method pattern, the base class controls the algorithm order and subclasses override individual steps.',
        answer: true,
        explanation:
          'The template method calls overridable hooks in a fixed sequence. Subclasses fill in the differing steps without changing the workflow.',
      },
      {
        id: 'dp-17',
        type: 'fill-blank',
        prompt: 'Complete the chain-of-responsibility forwarding line.',
        template: "return this.next ? this.next.___(amount) : 'unhandled';",
        answers: ['handle'],
        explanation:
          'When a handler cannot deal with the request, it forwards the same call to the next handler.',
      },
      {
        id: 'dp-18',
        type: 'multiple-choice',
        prompt: 'What is the mediator’s role?',
        options: [
          { id: 'a', text: 'Centralise interaction rules between colleague objects' },
          { id: 'b', text: 'Clone configured objects' },
          { id: 'c', text: 'Expose an iterator over a private collection' },
          { id: 'd', text: 'Add operations to a class hierarchy' },
        ],
        correctId: 'a',
        explanation:
          'A mediator coordinates peers through one hub, replacing many direct references with a central interaction policy.',
      },
      {
        id: 'dp-19',
        type: 'multiple-choice',
        prompt: 'Which trio describes the memento pattern?',
        options: [
          { id: 'a', text: 'Originator, memento, caretaker' },
          { id: 'b', text: 'Publisher, subscriber, broker' },
          { id: 'c', text: 'Leaf, composite, visitor' },
          { id: 'd', text: 'Factory, product, client' },
        ],
        correctId: 'a',
        explanation:
          'The originator creates and restores snapshots, the memento holds the state, and the caretaker stores snapshots without inspecting them.',
      },
      {
        id: 'dp-20',
        type: 'true-false',
        prompt: 'Adding a new node type to a visitor hierarchy requires updating every visitor implementation.',
        answer: true,
        explanation:
          'Visitors have one method per node type. A new node adds a method to the visitor interface, so every concrete visitor must implement it.',
      },
      {
        id: 'dp-21',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `class Range {
  constructor(private start: number, private end: number) {}

  *[Symbol.iterator]() {
    for (let value = this.start; value <= this.end; value += 1) {
      yield value;
    }
  }
}

console.log([...new Range(2, 4)].join(','));`,
        expected: '2,3,4',
        placeholder: 'Type the output…',
        explanation:
          'The generator yields 2, 3, and 4. Spread consumes the iterable and join inserts commas.',
      },
      {
        id: 'dp-22',
        type: 'multiple-choice',
        prompt: 'What does the bridge pattern separate?',
        options: [
          { id: 'a', text: 'An abstraction from its implementation' },
          { id: 'b', text: 'A request from its handler' },
          { id: 'c', text: 'An object from its clone' },
          { id: 'd', text: 'An event from its subscriber' },
        ],
        correctId: 'a',
        explanation:
          'Bridge keeps an abstraction hierarchy and an implementation hierarchy independent, connecting them by composition.',
      },
      {
        id: 'dp-23',
        type: 'true-false',
        prompt: 'Flyweights should be immutable because their intrinsic state is shared by many callers.',
        answer: true,
        explanation:
          'If one caller mutates a shared flyweight, every other caller sees the change. Varying state belongs outside the flyweight.',
      },
      {
        id: 'dp-24',
        type: 'code-output',
        prompt: 'What does this log?',
        code: `interface State {
  next(): State;
  label(): string;
}

class Draft implements State {
  next(): State {
    return new Published();
  }
  label(): string {
    return 'draft';
  }
}

class Published implements State {
  next(): State {
    return this;
  }
  label(): string {
    return 'published';
  }
}

console.log(new Draft().next().label());`,
        expected: 'published',
        placeholder: 'Type the output…',
        explanation:
          'Draft.next() returns a Published state, so label() reads “published”.',
      },
      {
        id: 'dp-25',
        type: 'multiple-choice',
        prompt: 'When is the interpreter pattern a good fit?',
        options: [
          { id: 'a', text: 'For a small, stable grammar you need to evaluate repeatedly' },
          { id: 'b', text: 'For any general-purpose programming language' },
          { id: 'c', text: 'When you need to clone configured objects' },
          { id: 'd', text: 'When one shared instance must be global' },
        ],
        correctId: 'a',
        explanation:
          'Interpreter models a small grammar as composable expression nodes. Complex or fast-moving grammars are better served by a parser and a dedicated evaluator.',
      },
    ],
  },
];
