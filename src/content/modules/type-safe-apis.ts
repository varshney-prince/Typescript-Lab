import type { Module } from '@/content/types';

export const typeSafeApis: Module = {
  id: 'type-safe-apis',
  title: 'Type-Safe APIs',
  tagline: 'Trust nothing from the network',
  description:
    'Type async data end to end: wrap fetch in generics, treat external data as unknown, validate at the boundary, and build a reusable client.',
  icon: 'waypoints',
  accent: 'indigo',
  lessons: [
    {
      id: 'typing-fetch',
      moduleId: 'type-safe-apis',
      title: 'Typing fetch Responses',
      summary:
        'Wrap fetch in a generic helper so each endpoint returns a precise type — and see where that typing stops being true.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-type-safe-apis',
      objectives: [
        'Write a generic JSON fetch helper',
        'Type response bodies per endpoint',
        'Understand the limits of casting',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `\`fetch\` and \`response.json()\` are untyped — \`json()\` returns \`any\` (or \`unknown\` if you ask). A generic wrapper restores types at the call site:

\`\`\`ts
async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return (await response.json()) as T;
}

const user = await getJson<User>('/api/users/1');
\`\`\`

\`T\` is chosen by the caller, so each endpoint can declare its own shape.`,
        },
        {
          kind: 'code',
          caption: 'A reusable typed JSON helper',
          code: `interface User {
  id: number;
  name: string;
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return (await response.json()) as T;
}

async function main(): Promise<void> {
  const user = await getJson<User>('/api/users/1');
  console.log(user.name);
}`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'as T is a promise, not a check',
          markdown: `The cast \`as T\` only tells the compiler what you *hope* the data is. If the server returns a different shape, the types lie and you crash later. The next lessons fix this with runtime validation.`,
        },
      ],
      starterCode: `// Complete a typed loader without touching the network.
interface Todo {
  id: number;
  title: string;
  done: boolean;
}

async function loadTodo(): Promise<Todo> {
  return { id: 1, title: 'Learn types', done: false };
}

loadTodo().then((todo) => console.log(todo.title));
`,
      solutionCode: `interface Todo {
  id: number;
  title: string;
  done: boolean;
}

async function loadTodo(): Promise<Todo> {
  return { id: 1, title: 'Learn types', done: false };
}

loadTodo()
  .then((todo) => console.log(todo.title))
  .catch((error) => console.log('Failed:', error));`,
    },
    {
      id: 'unknown-boundary',
      moduleId: 'type-safe-apis',
      title: 'JSON & the unknown Boundary',
      summary:
        'Treat everything from outside your program as unknown, then narrow it with a type guard before trusting it.',
      level: 'advanced',
      minutes: 11,
      quizId: 'quiz-type-safe-apis',
      objectives: [
        'Explain why JSON.parse is unsafe',
        'Start from unknown at the boundary',
        'Validate with a user-defined type guard',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `\`JSON.parse\` is typed to return \`any\`, which silently disables checking. Store the result as \`unknown\` and prove its shape:

\`\`\`ts
const data: unknown = JSON.parse(raw);

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { name?: unknown }).name === 'string'
  );
}
\`\`\`

A **type guard** returns \`value is T\`, which narrows the argument in the caller's scope.`,
        },
        {
          kind: 'infographic',
          id: 'runtime-validation',
        },
        {
          kind: 'code',
          caption: 'From unknown to a trusted type',
          runnable: true,
          code: `const raw = '{"id":1,"name":"Ada"}';
const data: unknown = JSON.parse(raw);

function isUser(value: unknown): value is { id: number; name: string } {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { id?: unknown }).id === 'number' &&
    typeof (value as { name?: unknown }).name === 'string'
  );
}

if (isUser(data)) {
  console.log(data.name.toUpperCase());
} else {
  console.log('Invalid user payload');
}`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'any vs unknown',
          markdown: `\`any\` lets you do anything and hides bugs. \`unknown\` lets you assign anything *in*, but forces a check before reading anything *out*. At trust boundaries, always prefer \`unknown\`.`,
        },
      ],
      starterCode: `// Narrow \`value\` to a string before calling toUpperCase.
const value: unknown = 'hello';

// fix me
console.log(value.toUpperCase());
`,
      solutionCode: `const value: unknown = 'hello';

if (typeof value === 'string') {
  console.log(value.toUpperCase());
} else {
  console.log('Not a string');
}`,
    },
    {
      id: 'runtime-validation',
      moduleId: 'type-safe-apis',
      title: 'Runtime Validation',
      summary:
        'Write parsers that turn unknown input into typed values, and consider schema libraries for larger payloads.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-type-safe-apis',
      objectives: [
        'Validate primitives at the boundary',
        'Decide when to throw vs return a Result',
        'Know the role of schema libraries',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Validation sits between \`unknown\` and your typed code. A small parser checks each field and either returns a typed value or reports an error:

\`\`\`ts
function parseNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (!Number.isNaN(parsed)) return parsed;
  }
  throw new Error('Expected a number');
}
\`\`\`

Choose \`throw\` for unrecoverable input and a Result union when callers should handle failure.`,
        },
        {
          kind: 'code',
          caption: 'Validating a primitive safely',
          runnable: true,
          code: `function parseNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (!Number.isNaN(parsed)) return parsed;
  }
  throw new Error('Expected a number');
}

console.log(parseNumber('42'));
console.log(parseNumber(3.14));

try {
  parseNumber('nope');
} catch (error) {
  console.log(error instanceof Error ? error.message : error);
}`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Use a schema library for complex shapes',
          markdown: `Hand-written guards do not scale to deeply nested JSON. Libraries like **Zod** or **Valibot** describe a schema once and derive both the runtime validator and the static type, so they can never drift apart.`,
        },
      ],
      starterCode: `// Return a positive integer or throw a clear error.
function parseQuantity(value: unknown): number {
  // fix me
  return Number(value);
}

console.log(parseQuantity(3));
`,
      solutionCode: `function parseQuantity(value: unknown): number {
  const quantity = Number(value);
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error('Expected a positive integer');
  }
  return quantity;
}

console.log(parseQuantity(3));`,
    },
    {
      id: 'generic-api-client',
      moduleId: 'type-safe-apis',
      title: 'Building a Generic API Client',
      summary:
        'Tie endpoints to a map of paths and response types so every call is checked against the contract.',
      level: 'advanced',
      minutes: 12,
      quizId: 'quiz-type-safe-apis',
      objectives: [
        'Map endpoints to response types',
        'Constrain a generic key with keyof',
        'Return the exact type for each path',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `An **endpoint map** captures the whole API in one type. A generic \`get\` then infers the right response from the path:

\`\`\`ts
interface Endpoints {
  '/users': User[];
  '/health': { ok: boolean };
}

function get<K extends keyof Endpoints>(path: K): Promise<Endpoints[K]> {
  // ...
}
\`\`\`

\`K\` is constrained to real paths, and \`Endpoints[K]\` is an indexed access type. An unknown path is a compile error.`,
        },
        {
          kind: 'code',
          caption: 'A client typed by its endpoint map',
          runnable: true,
          code: `interface Endpoints {
  '/users': { id: number; name: string }[];
  '/health': { ok: boolean };
}

function createClient() {
  const fake: Endpoints = {
    '/users': [{ id: 1, name: 'Ada' }],
    '/health': { ok: true },
  };

  return {
    async get<K extends keyof Endpoints>(path: K): Promise<Endpoints[K]> {
      return fake[path];
    },
  };
}

const api = createClient();

async function main(): Promise<void> {
  const users = await api.get('/users');
  const health = await api.get('/health');
  console.log(users[0].name);
  console.log(health.ok);
}

main();`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Add validation at the edge',
          markdown: `This map makes *your* code consistent, but the server can still change. Combine the generic client with schema validation inside \`get\` so responses are checked before they reach the typed world.`,
        },
      ],
      starterCode: `// Constrain the path and return the matching response type.
interface Endpoints {
  '/ping': { pong: boolean };
  '/version': string;
}

function get<K extends keyof Endpoints>(path: K): Endpoints[K] {
  const data: Endpoints = { '/ping': { pong: true }, '/version': '1.0.0' };
  return data[path];
}

console.log(get('/version'));
`,
      solutionCode: `interface Endpoints {
  '/ping': { pong: boolean };
  '/version': string;
}

function get<K extends keyof Endpoints>(path: K): Endpoints[K] {
  const data: Endpoints = { '/ping': { pong: true }, '/version': '1.0.0' };
  return data[path];
}

console.log(get('/version'));
console.log(get('/ping'));`,
    },
  ],
};
