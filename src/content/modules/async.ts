import type { Module } from '@/content/types';

export const asyncModule: Module = {
  id: 'async',
  title: 'Async & Promises',
  tagline: 'Time is a type too',
  description:
    'Type asynchronous code with confidence: Promises, async/await, error handling, and the Promise combinators that run work in parallel.',
  icon: 'zap',
  accent: 'cyan',
  lessons: [
    {
      id: 'promises-async-await',
      moduleId: 'async',
      title: 'Promises & async/await',
      summary: 'Model future values with Promise<T> and write asynchronous code that reads synchronously.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-async',
      objectives: [
        'Understand Promise<T> as the type of a future value',
        'Use async/await and know what async always returns',
        'Read async code in event-loop order',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A \`Promise<T>\` represents a value that will exist *later*. The \`T\` is the type of the eventual value:

\`\`\`ts
function fetchUser(id: number): Promise<{ id: number; name: string }> {
  return Promise.resolve({ id, name: 'Ada' });
}
\`\`\`

An \`async\` function **always** returns a Promise. Even if you return a plain value, it is wrapped:

\`\`\`ts
async function answer(): Promise<number> {
  return 42; // returned as Promise<number>
}
\`\`\`

Inside an async function you can \`await\` a Promise to get its resolved value.`,
        },
        {
          kind: 'infographic',
          id: 'event-loop',
        },
        {
          kind: 'code',
          caption: 'async/await reads top-to-bottom',
          runnable: true,
          code: `function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function run(): Promise<void> {
  console.log('1: start');
  await delay(50);
  console.log('3: after await');
}

run();
console.log('2: sync code runs first');`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Order is not what it looks like',
          markdown: `The line after \`run()\` logs **before** the line after \`await\`. That is the event loop: synchronous code finishes first, then queued callbacks and resolved promises run.`,
        },
        {
          kind: 'prose',
          markdown: `Because \`async\` functions return Promises, their type is \`Promise<T>\`. If you forget to \`await\` one, you hold a Promise where you expected a value — a mistake the type system catches:

\`\`\`ts
async function load(): Promise<string> {
  return 'data';
}

const value: string = load(); // ✗ Promise<string> is not string
\`\`\``,
        },
      ],
      starterCode: `// Make this function async and return the resolved value
// of the promise it awaits.
function getNumber(): number {
  return Promise.resolve(42);
}

console.log(getNumber());
`,
      solutionCode: `async function getNumber(): Promise<number> {
  return Promise.resolve(42);
}

getNumber().then((value) => console.log(value));`,
    },
    {
      id: 'async-errors',
      moduleId: 'async',
      title: 'Async Errors & Concurrency',
      summary: 'Handle rejections with try/catch, then run independent work in parallel with Promise.all.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-async',
      objectives: [
        'Catch rejected promises with try/catch',
        'Understand typed errors and unknown catch variables',
        'Run independent async work concurrently',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Use \`try\`/\`catch\` around \`await\` to handle rejections. In \`catch\`, the error is \`unknown\` — because *anything* can be thrown — so narrow it before using it:

\`\`\`ts
async function load() {
  try {
    return await fetchData();
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    }
    throw error;
  }
}
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'Catching and re-throwing typed errors',
          runnable: true,
          code: `async function risky(): Promise<string> {
  throw new Error('Network failed');
}

async function safeLoad(): Promise<string> {
  try {
    return await risky();
  } catch (error) {
    if (error instanceof Error) {
      console.log('Caught:', error.message);
    }
    return 'fallback';
  }
}

safeLoad().then((value) => console.log('Result:', value));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Do not forget to await',
          markdown: `A floating promise (one you never await or catch) can cause an unhandled rejection. If a function returns \`Promise<void>\` and you call it, either \`await\` it or explicitly handle rejection.`,
        },
        {
          kind: 'prose',
          markdown: `Sequential awaits are correct only when tasks depend on each other. Independent tasks should run **concurrently**:

\`\`\`ts
// slower: one after another
const a = await aTask();
const b = await bTask();

// faster: start both, then await together
const [a, b] = await Promise.all([aTask(), bTask()]);
\`\`\`

\`Promise.all\` preserves the tuple of result types: \`[string, number]\` for \`[Promise<string>, Promise<number>]\`.`,
        },
        {
          kind: 'code',
          caption: 'Promise.all infers the result tuple',
          code: `function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function loadAll() {
  const [name, count] = await Promise.all([
    delay('Ada', 10),
    delay(3, 20),
  ]);
  // name: string, count: number
  console.log(name, count);
}`,
        },
      ],
      starterCode: `// Run both promises concurrently and log all values.
function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function main() {
  const a = await delay('hello', 30);
  const b = await delay('world', 30);
  console.log(a, b);
}

main();
`,
      solutionCode: `function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function main() {
  const [a, b] = await Promise.all([delay('hello', 30), delay('world', 30)]);
  console.log(a, b);
}

main();`,
    },
    {
      id: 'promise-combinators',
      moduleId: 'async',
      title: 'Promise Combinators',
      summary:
        'Choose between all, allSettled, race and any — and understand the type each one returns.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-async',
      objectives: [
        'Run independent promises in parallel with Promise.all',
        'Collect every outcome with allSettled',
        'Take the first settled or first fulfilled result with race and any',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Promise combinators run several promises and summarise the result:

| Combinator | Resolves when | Rejects when | Result type |
| --- | --- | --- | --- |
| \`Promise.all\` | all fulfil | any rejects | tuple/array of values |
| \`Promise.allSettled\` | all settle | never | array of status objects |
| \`Promise.race\` | first settles | first rejects | type of the winner |
| \`Promise.any\` | first fulfils | all reject | the first fulfilled value |

\`Promise.all\` keeps tuple positions when you pass an array literal, so \`const [user, posts] = await Promise.all([loadUser(), loadPosts()])\` stays precisely typed.`,
        },
        {
          kind: 'code',
          caption: 'allSettled, race and any',
          runnable: true,
          code: `async function main(): Promise<void> {
  const settled = await Promise.allSettled([
    Promise.resolve('ok'),
    Promise.reject(new Error('boom')),
  ]);
  console.log(settled.map((result) => result.status).join(','));

  const winner = await Promise.race([
    new Promise<string>((resolve) => setTimeout(() => resolve('slow'), 20)),
    Promise.resolve('fast'),
  ]);
  console.log(winner);

  const first = await Promise.any([
    Promise.reject(new Error('a')),
    Promise.resolve('b'),
  ]);
  console.log(first);
}

main().catch((error) => console.error(error));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'any aggregates failures',
          markdown: `If every input to \`Promise.any\` rejects, it rejects with an \`AggregateError\` whose \`errors\` array holds each reason. With \`Promise.all\`, the first rejection wins and the other results are lost — use \`allSettled\` when you need every outcome, such as a dashboard with independent widgets.`,
        },
      ],
      starterCode: `// Use Promise.allSettled so one failure does not stop the others.
async function run() {
  const results = await Promise.all([
    Promise.resolve(1),
    Promise.reject(new Error('nope')),
    Promise.resolve(3),
  ]);
  console.log(results.length);
}

run().catch(console.error);
`,
      solutionCode: `async function run() {
  const results = await Promise.allSettled([
    Promise.resolve(1),
    Promise.reject(new Error('nope')),
    Promise.resolve(3),
  ]);
  console.log(results.map((result) => result.status).join(','));
}

run().catch(console.error);`,
    },
  ],
};
