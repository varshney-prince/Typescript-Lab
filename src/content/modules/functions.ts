import type { Module } from '@/content/types';

export const functions: Module = {
  id: 'functions',
  title: 'Functions',
  tagline: 'Inputs and outputs',
  description:
    'Type parameters and return values, handle optional and rest arguments, use overloads for flexible APIs, and type call/construct signatures and the `this` receiver.',
  icon: 'puzzle',
  accent: 'emerald',
  lessons: [
    {
      id: 'typed-functions',
      moduleId: 'functions',
      title: 'Typed Functions',
      summary: 'Annotate parameters and return types, and let contextual typing do the rest.',
      level: 'beginner',
      minutes: 8,
      quizId: 'quiz-functions',
      objectives: [
        'Annotate function parameters and return values',
        'Use arrow functions and type callbacks',
        'Know how return type inference works',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Function parameters must be typed; TypeScript will not infer them from the call site:

\`\`\`ts
function add(a: number, b: number): number {
  return a + b;
}
\`\`\`

The return type is **inferred** from the body, so you can usually omit it. Writing it explicitly is still valuable for public functions because it catches accidental changes in what a function returns.`,
        },
        {
          kind: 'code',
          caption: 'Arrow functions and callbacks',
          runnable: true,
          code: `const double = (n: number): number => n * 2;

const nums = [1, 2, 3];
const doubled = nums.map((n) => n * 2); // n is inferred as number

console.log(double(21));
console.log(doubled);`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Contextual typing is magic',
          markdown: `When you pass an arrow function to \`map\`, TypeScript already knows the element type, so you rarely annotate callback parameters yourself.`,
        },
        {
          kind: 'prose',
          markdown: `A function type looks like \`(a: number, b: number) => number\`. You can use it to type a variable or a parameter that is itself a function:

\`\`\`ts
type Combiner = (a: number, b: number) => number;

function reduce(values: number[], combine: Combiner): number {
  return values.reduce(combine, 0);
}
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'Functions that accept functions',
          code: `type Combiner = (a: number, b: number) => number;

function reduce(values: number[], combine: Combiner): number {
  return values.reduce(combine, 0);
}

console.log(reduce([1, 2, 3, 4], (a, b) => a + b)); // 10`,
        },
      ],
      starterCode: `// Type this function so it accepts two numbers and returns a number.
function area(width, height) {
  return width * height;
}

console.log(area(4, 5));
`,
      solutionCode: `function area(width: number, height: number): number {
  return width * height;
}

console.log(area(4, 5));`,
    },
    {
      id: 'optional-and-overloads',
      moduleId: 'functions',
      title: 'Optional Params & Overloads',
      summary: 'Use optional, default and rest parameters, and type functions with multiple signatures.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-functions',
      objectives: [
        'Mark parameters optional with ?',
        'Use default and rest parameters safely',
        'Write overload signatures for flexible APIs',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A trailing parameter can be optional with \`?\`. Optional parameters are automatically \`T | undefined\`:

\`\`\`ts
function greet(name: string, greeting?: string) {
  return (greeting ?? 'Hello') + ', ' + name;
}

greet('Ada');
greet('Ada', 'Hi');
\`\`\`

You can also provide a **default value**, which removes \`undefined\` from the inside type:

\`\`\`ts
function greet(name: string, greeting = 'Hello') {
  return greeting + ', ' + name;
}
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'Default and rest parameters',
          runnable: true,
          code: `function sum(...values: number[]): number {
  return values.reduce((total, n) => total + n, 0);
}

function tag(name: string, prefix = '#'): string {
  return prefix + name;
}

console.log(sum(1, 2, 3, 4));
console.log(tag('typescript'));
console.log(tag('typescript', '@'));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Order matters',
          markdown: `Optional and default parameters must come **after** required ones. \`function f(a?: string, b: number)\` is an error — a required parameter cannot follow an optional one.`,
        },
        {
          kind: 'prose',
          markdown: `Sometimes one function accepts different *shapes* of input. **Overloads** let you declare several signatures, followed by one implementation signature:

\`\`\`ts
function format(value: number): string;
function format(value: string): string;
function format(value: number | string): string {
  return typeof value === 'number' ? value.toFixed(2) : value.trim();
}
\`\`\`

Callers only see the overload signatures, never the implementation signature.`,
        },
        {
          kind: 'code',
          caption: 'Overloads describe a flexible API',
          code: `function format(value: number): string;
function format(value: string): string;
function format(value: number | string): string {
  return typeof value === 'number' ? value.toFixed(2) : value.trim();
}

console.log(format(3.14159)); // '3.14'
console.log(format('  hi  ')); // 'hi'`,
        },
      ],
      starterCode: `// Make \`prefix\` optional. When omitted it should default to 'ID-'.
function makeId(value: number, prefix) {
  return prefix + value;
}

console.log(makeId(7));
console.log(makeId(7, 'USER-'));
`,
      solutionCode: `function makeId(value: number, prefix = 'ID-'): string {
  return prefix + value;
}

console.log(makeId(7));
console.log(makeId(7, 'USER-'));`,
    },
    {
      id: 'signatures-and-this',
      moduleId: 'functions',
      title: 'Signatures & `this`',
      summary:
        'Describe callable and constructable values with call and construct signatures, and control the receiver with a this parameter.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-functions',
      objectives: [
        'Type a callable object with a call signature',
        'Type a class reference with a construct signature',
        'Declare the expected receiver with a this parameter',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **call signature** describes something you can call. Unlike a plain function type, it lives inside an object type, so you can attach extra properties:

\`\`\`ts
interface Formatter {
  (value: number): string;
  label: string;
}
\`\`\`

A **construct signature** describes something you can \`new\`. Use it when a parameter is a class rather than an instance:

\`\`\`ts
type Constructor<T> = new (name: string) => T;
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'Call signatures with extra properties',
          runnable: true,
          code: `interface Formatter {
  (value: number): string;
  label: string;
}

const money = ((value: number) => '$' + value.toFixed(2)) as Formatter;
money.label = 'USD';

console.log(money(12.5), money.label);`,
        },
        {
          kind: 'code',
          caption: 'A construct signature accepts a class',
          runnable: true,
          code: `class User {
  constructor(public name: string) {}
}

type Constructor<T> = new (name: string) => T;

function create<T>(Ctor: Constructor<T>, name: string): T {
  return new Ctor(name);
}

console.log(create(User, 'Ada').name);`,
        },
        {
          kind: 'prose',
          markdown: `By default \`this\` inside a function is loose. A **this parameter** declares the receiver type, and TypeScript checks it at the call site:

\`\`\`ts
function greet(this: { name: string }, greeting: string): string {
  return greeting + ', ' + this.name;
}
\`\`\`

The \`this\` parameter is fake — it is erased from the emitted JavaScript and is not an argument callers pass.`,
        },
        {
          kind: 'code',
          caption: 'A this parameter checks the receiver',
          runnable: true,
          code: `function greet(this: { name: string }, greeting: string): string {
  return greeting + ', ' + this.name;
}

const user = { name: 'Ada', greet };
console.log(user.greet('Hello'));

// const detached = user.greet;
// detached('Hi'); // ✗ this is undefined, not { name: string }`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Arrow functions have no own this',
          markdown: `Arrow functions capture \`this\` lexically and cannot declare a \`this\` parameter. Use a \`this\` parameter on regular functions and methods only. It also helps catch detached methods such as \`const f = obj.method\`, which would otherwise lose their receiver.`,
        },
      ],
      starterCode: `// Give \`create\` a construct-signature type so it accepts any class
// whose constructor takes a name.
class Person {
  constructor(public name: string) {}
}

function create(Ctor, name: string) {
  return new Ctor(name);
}

console.log(create(Person, 'Ada').name);
`,
      solutionCode: `class Person {
  constructor(public name: string) {}
}

type Constructor<T> = new (name: string) => T;

function create<T>(Ctor: Constructor<T>, name: string): T {
  return new Ctor(name);
}

console.log(create(Person, 'Ada').name);`,
    },
  ],
};
