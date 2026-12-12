import type { Module } from '@/content/types';

export const designPatterns: Module = {
  id: 'design-patterns',
  title: 'Design Patterns',
  tagline: 'Reusable solutions, typed',
  description:
    'Turn recurring design problems into small, typed building blocks: creational, structural, and behavioral patterns with practical TypeScript implementations.',
  icon: 'boxes',
  accent: 'amber',
  lessons: [
    {
      id: 'dp-intro',
      moduleId: 'design-patterns',
      title: 'Patterns as a Shared Vocabulary',
      summary:
        'Understand what design patterns are, how TypeScript changes them, and when a plain function is the better answer.',
      level: 'beginner',
      minutes: 7,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Explain what a design pattern is and why teams name them',
        'Recognise the creational, structural, and behavioral families',
        'Know when TypeScript lets you replace a class-heavy pattern',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **design pattern** is a named solution to a recurring design problem. The name is the valuable part: it lets a team say “use a strategy here” instead of re-explaining the same structure in every review.

The classic *Gang of Four* book groups patterns into three families:

- **Creational** — how objects get made (Singleton, Factory, Builder)
- **Structural** — how objects fit together (Adapter, Decorator, Facade)
- **Behavioral** — how objects communicate (Strategy, Observer, Command)

TypeScript changes the economics of patterns. Structural typing, first-class functions, union types, and generics let you express many patterns with **less ceremony** than the Java-era originals. A strategy can be a function type; a discriminated union can replace a visitor hierarchy; a module can be a singleton.

The goal is never “use more patterns”. The goal is code that is easy to change. Reach for a pattern when it removes a real source of coupling — and use the simplest version that works.`,
        },
        {
          kind: 'infographic',
          id: 'pattern-taxonomy',
        },
        {
          kind: 'code',
          caption: 'A strategy can be a single function type',
          runnable: true,
          code: `type Discount = (price: number) => number;

const none: Discount = (price) => price;
const half: Discount = (price) => price * 0.5;

function total(price: number, discount: Discount): number {
  return discount(price);
}

console.log(total(100, none));
console.log(total(100, half));`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Start with the problem, not the pattern',
          markdown: `If a simple \`if\` statement is readable today, keep it. Introduce a pattern when a second axis of change appears — a new payment provider, a new file format, a new notification channel — not because a book lists it.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Pattern-first',
            code: `class DiscountStrategyFactory {
  create(type: string) {
    if (type === 'none') return new NoDiscount();
    if (type === 'half') return new HalfDiscount();
    throw new Error('unknown discount');
  }
}`,
            note: 'Three classes and a factory for two one-line calculations.',
          },
          good: {
            title: 'Problem-first',
            code: `type Discount = (price: number) => number;

const none: Discount = (price) => price;
const half: Discount = (price) => price * 0.5;`,
            note: 'The function type already captures the idea. Add structure when it earns its keep.',
          },
        },
      ],
      starterCode: `// A strategy is just a function from price to price.
// Give \`Discount\` a type and make \`tenPercent\` return 90% of the price.
type Discount = (price: number) => number;

const tenPercent: Discount = (price) => price;

function finalPrice(price: number, discount: Discount): number {
  return discount(price);
}

console.log(finalPrice(200, tenPercent));
`,
      solutionCode: `type Discount = (price: number) => number;

const tenPercent: Discount = (price) => price * 0.9;

function finalPrice(price: number, discount: Discount): number {
  return discount(price);
}

console.log(finalPrice(200, tenPercent));`,
    },
    {
      id: 'dp-singleton',
      moduleId: 'design-patterns',
      title: 'Singleton Without the Ceremony',
      summary:
        'Share one instance safely with module scope or a lazy static method, and learn why global state hurts testing.',
      level: 'intermediate',
      minutes: 8,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Create a lazy singleton with a private constructor',
        'Prefer a module-level instance when you do not need lazy creation',
        'Spot the testing problems caused by hidden global state',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **singleton** guarantees that exactly one instance exists and gives everyone access to it. The classic implementation uses a private constructor plus a static accessor:

\`\`\`ts
class Logger {
  private static instance: Logger;
  private constructor() {}
  static getInstance(): Logger {
    return (Logger.instance ??= new Logger());
  }
}
\`\`\`

In modern TypeScript you often do not need the class at all. ES modules are evaluated once and cached, so a module-level \`const\` is already a singleton:

\`\`\`ts
export const logger = new Logger();
\`\`\`

That version is simpler, tree-shakeable, and easy to replace in tests. The class version is still useful when construction must be lazy or must run after configuration.`,
        },
        {
          kind: 'code',
          caption: 'One shared instance, created on first use',
          runnable: true,
          code: `class Logger {
  private static instance: Logger | undefined;
  private lines: string[] = [];

  private constructor() {}

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  log(line: string): void {
    this.lines.push(line);
  }

  count(): number {
    return this.lines.length;
  }
}

const first = Logger.getInstance();
const second = Logger.getInstance();
first.log('hello');
console.log(first === second, second.count());`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Global state is a hidden dependency',
          markdown: `A singleton looks convenient but makes dependencies invisible. Tests can leak state into each other because every test shares the same instance. Prefer passing a dependency into the functions that need it — a technique called **dependency injection** — and keep the singleton only at the application boundary.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Reaching for the global directly',
            code: `function saveUser(user: User): void {
  Logger.getInstance().log('saving ' + user.id);
  db.insert(user);
}`,
            note: 'The function secretly depends on two globals and is hard to test in isolation.',
          },
          good: {
            title: 'Ask for what you need',
            code: `function saveUser(user: User, logger: Logger, db: Database): void {
  logger.log('saving ' + user.id);
  db.insert(user);
}`,
            note: 'Dependencies are explicit, replaceable, and visible at the call site.',
          },
        },
      ],
      starterCode: `// Make Database a singleton: hide the constructor and add getInstance().
class Database {
  private static instance: Database | undefined;
  private connections = 0;

  connect(): void {
    this.connections += 1;
  }

  count(): number {
    return this.connections;
  }
}

const a = new Database();
const b = new Database();
a.connect();
console.log(a === b, b.count());
`,
      solutionCode: `class Database {
  private static instance: Database | undefined;
  private connections = 0;

  private constructor() {}

  static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  connect(): void {
    this.connections += 1;
  }

  count(): number {
    return this.connections;
  }
}

const a = Database.getInstance();
const b = Database.getInstance();
a.connect();
console.log(a === b, b.count());`,
    },
    {
      id: 'dp-factory',
      moduleId: 'design-patterns',
      title: 'Factories: Move Construction Behind a Function',
      summary:
        'Create objects behind a typed factory so callers depend on an interface instead of a concrete class.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Centralise object creation in a factory function',
        'Return a discriminated union instead of a wide base type',
        'Use a typed registry to add new variants safely',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **factory** is a function whose job is to create objects. Callers ask for what they need; the factory decides which concrete type to build.

The simplest form is a **simple factory**: a function with a switch inside.

\`\`\`ts
function createShape(kind: 'circle' | 'square', size: number): Shape {
  return kind === 'circle'
    ? { kind, radius: size }
    : { kind, side: size };
}
\`\`\`

A **factory method** pushes that choice into subclasses or a registry when variants are added independently. The important part is the return type: expose the narrowest useful contract, not every concrete class.

Factories pay off when construction has defaults, validation, or several related steps. If construction is just \`{ kind, size }\`, an object literal is clearer.`,
        },
        {
          kind: 'code',
          caption: 'A typed factory over a discriminated union',
          runnable: true,
          code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

function createShape(kind: 'circle' | 'square', size: number): Shape {
  if (kind === 'circle') {
    return { kind, radius: size };
  }
  return { kind, side: size };
}

const shapes = [createShape('circle', 2), createShape('square', 3)];
console.log(shapes.map((shape) => shape.kind).join(','));`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Keep the factory total',
          markdown: `Make invalid inputs unrepresentable. If a factory only accepts a closed union of kinds, adding a new variant becomes a compile error at every switch that forgot to handle it — exactly the reminder you want.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Construction scattered everywhere',
            code: `const a = { kind: 'circle', radius: 2, stroke: '#000', fill: 'none' };
const b = { kind: 'circle', radius: 4, stroke: '#000', fill: 'none' };
const c = { kind: 'square', side: 3, stroke: '#000' };`,
            note: 'Defaults drift, and a new required field means editing every call site.',
          },
          good: {
            title: 'One place owns the defaults',
            code: `function circle(radius: number): Shape {
  return { kind: 'circle', radius, stroke: '#000', fill: 'none' };
}`,
            note: 'Callers describe intent; the factory keeps construction consistent.',
          },
        },
      ],
      starterCode: `// Build a factory that returns a typed Notification union.
type Notification =
  | { channel: 'email'; to: string }
  | { channel: 'sms'; to: string };

function createNotification(channel: 'email' | 'sms', to: string): Notification {
  return { channel, to };
}

console.log(createNotification('email', 'ada@example.com').channel);
`,
      solutionCode: `type Notification =
  | { channel: 'email'; to: string }
  | { channel: 'sms'; to: string };

function createNotification(channel: 'email' | 'sms', to: string): Notification {
  if (channel === 'email') {
    return { channel, to };
  }
  return { channel, to };
}

console.log(createNotification('email', 'ada@example.com').channel);`,
    },
    {
      id: 'dp-builder',
      moduleId: 'design-patterns',
      title: 'Builders for Complex Objects',
      summary:
        'Assemble multi-step objects with a fluent builder, keep defaults in one place, and avoid invalid states.',
      level: 'intermediate',
      minutes: 10,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Replace telescoping constructors with a fluent builder',
        'Return a fresh object from build() instead of leaking mutable state',
        'Know when a plain options object is enough',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **builder** separates *describing* an object from *constructing* it. Instead of a constructor with many positional arguments, you chain named steps and finish with \`build()\`:

\`\`\`ts
const request = new RequestBuilder()
  .url('/users')
  .method('POST')
  .header('Accept', 'application/json')
  .build();
\`\`\`

The fluent style works because each method returns \`this\`. The builder collects state; \`build()\` validates it and returns the real object.

Two rules keep builders honest:

1. **\`build()\` returns a copy.** If it returned the builder's internal object, later builder calls would mutate an object that was supposed to be finished.
2. **Required fields should be enforced by types.** A step builder — where each method returns the next interface — can make \`build()\` unreachable until required data is supplied.

If an object has two or three optional fields, a plain options object is simpler than a builder.`,
        },
        {
          kind: 'code',
          caption: 'A fluent builder that copies its result',
          runnable: true,
          code: `interface RequestOptions {
  url: string;
  method: 'GET' | 'POST';
  headers: Record<string, string>;
  body?: string;
}

class RequestBuilder {
  private options: RequestOptions = { url: '', method: 'GET', headers: {} };

  url(url: string): this {
    this.options.url = url;
    return this;
  }

  method(method: 'GET' | 'POST'): this {
    this.options.method = method;
    return this;
  }

  header(key: string, value: string): this {
    this.options.headers[key] = value;
    return this;
  }

  body(body: string): this {
    this.options.body = body;
    return this;
  }

  build(): RequestOptions {
    return { ...this.options, headers: { ...this.options.headers } };
  }
}

const request = new RequestBuilder()
  .url('/users')
  .method('POST')
  .header('Accept', 'application/json')
  .body('{}')
  .build();

console.log(request.method, request.url, request.headers.Accept);`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Do not reuse a finished builder',
          markdown: `A builder is mutable by design. Sharing one across requests invites accidental state leaks. Either create a new builder per object or make every step return a **new** builder (the immutable style).`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Telescoping constructor',
            code: `new Request('/users', 'POST', true, 3, 'application/json', '{}', false);`,
            note: 'Readers must count positions, and optional values blur together.',
          },
          good: {
            title: 'Named, fluent steps',
            code: `new RequestBuilder()
  .url('/users')
  .method('POST')
  .header('Content-Type', 'application/json')
  .body('{}')
  .build();`,
            note: 'Intent is visible at each step and defaults live inside the builder.',
          },
        },
      ],
      starterCode: `// Add \`where\` and \`limit\` to the builder, then build a query.
class QueryBuilder {
  private table = '';
  private conditions: string[] = [];
  private max = 10;

  from(table: string): this {
    this.table = table;
    return this;
  }

  build(): { table: string; conditions: string[]; limit: number } {
    return { table: this.table, conditions: [...this.conditions], limit: this.max };
  }
}

const query = new QueryBuilder().from('users').build();
console.log(query.table, query.limit);
`,
      solutionCode: `class QueryBuilder {
  private table = '';
  private conditions: string[] = [];
  private max = 10;

  from(table: string): this {
    this.table = table;
    return this;
  }

  where(condition: string): this {
    this.conditions.push(condition);
    return this;
  }

  limit(max: number): this {
    this.max = max;
    return this;
  }

  build(): { table: string; conditions: string[]; limit: number } {
    return { table: this.table, conditions: [...this.conditions], limit: this.max };
  }
}

const query = new QueryBuilder()
  .from('users')
  .where('active = true')
  .limit(25)
  .build();
console.log(query.table, query.conditions.length, query.limit);`,
    },
    {
      id: 'dp-abstract-factory',
      moduleId: 'design-patterns',
      title: 'Abstract Factory: Families of Products',
      summary:
        'Create a matched family of related objects behind one factory interface, so a theme or platform can be swapped as a unit.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Recognise when several products must vary together',
        'Replace scattered theme or platform conditionals with one factory',
        'Add a new product family without editing client code',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **factory method** creates one kind of product. An **abstract factory** creates a *family* of related products that must match.

Think of a UI toolkit. A light theme needs a light button **and** a light checkbox; mixing a light button with a dark checkbox looks broken. An abstract factory makes the family the unit of choice:

\`\`\`ts
interface UiFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}
\`\`\`

Client code depends only on \`UiFactory\`. Passing a \`LightFactory\` or \`DarkFactory\` swaps every product consistently. Adding a new family means adding one factory class — no client edits.

Use it when products genuinely travel together. If only one product varies, a plain factory function is simpler.`,
        },
        {
          kind: 'code',
          caption: 'One factory produces a consistent UI family',
          runnable: true,
          code: `interface Button {
  render(): string;
}

interface Checkbox {
  toggle(): string;
}

class LightButton implements Button {
  render(): string {
    return 'light button';
  }
}

class DarkButton implements Button {
  render(): string {
    return 'dark button';
  }
}

class LightCheckbox implements Checkbox {
  toggle(): string {
    return 'light checkbox';
  }
}

class DarkCheckbox implements Checkbox {
  toggle(): string {
    return 'dark checkbox';
  }
}

interface UiFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}

class LightFactory implements UiFactory {
  createButton(): Button {
    return new LightButton();
  }
  createCheckbox(): Checkbox {
    return new LightCheckbox();
  }
}

class DarkFactory implements UiFactory {
  createButton(): Button {
    return new DarkButton();
  }
  createCheckbox(): Checkbox {
    return new DarkCheckbox();
  }
}

function renderUi(factory: UiFactory): string {
  return factory.createButton().render() + ' + ' + factory.createCheckbox().toggle();
}

console.log(renderUi(new LightFactory()));
console.log(renderUi(new DarkFactory()));`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Factory method vs abstract factory',
          markdown: `A factory method usually returns **one** product and is often a single function or overridable method. An abstract factory returns **several related products** through one object. Both hide construction; they differ in scope.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Theme checked in every component',
            code: `const button = theme === 'dark' ? new DarkButton() : new LightButton();
const box = theme === 'dark' ? new DarkCheckbox() : new LightCheckbox();
// ...and again in every other component`,
            note: 'Each component repeats the same conditional and can drift out of sync.',
          },
          good: {
            title: 'One factory, one swap',
            code: `const factory: UiFactory = theme === 'dark' ? new DarkFactory() : new LightFactory();
const button = factory.createButton();
const box = factory.createCheckbox();`,
            note: 'The family stays consistent because the factory chooses every product together.',
          },
        },
      ],
      starterCode: `// Make DarkFactory return the dark button instead of the light one.
interface Button {
  render(): string;
}

class LightButton implements Button {
  render(): string {
    return 'light';
  }
}

class DarkButton implements Button {
  render(): string {
    return 'dark';
  }
}

interface UiFactory {
  createButton(): Button;
}

class LightFactory implements UiFactory {
  createButton(): Button {
    return new LightButton();
  }
}

class DarkFactory implements UiFactory {
  createButton(): Button {
    return new LightButton();
  }
}

console.log(new LightFactory().createButton().render(), new DarkFactory().createButton().render());
`,
      solutionCode: `interface Button {
  render(): string;
}

class LightButton implements Button {
  render(): string {
    return 'light';
  }
}

class DarkButton implements Button {
  render(): string {
    return 'dark';
  }
}

interface UiFactory {
  createButton(): Button;
}

class LightFactory implements UiFactory {
  createButton(): Button {
    return new LightButton();
  }
}

class DarkFactory implements UiFactory {
  createButton(): Button {
    return new DarkButton();
  }
}

console.log(new LightFactory().createButton().render(), new DarkFactory().createButton().render());`,
    },
    {
      id: 'dp-prototype',
      moduleId: 'design-patterns',
      title: 'Prototype: Clone Configured Objects',
      summary:
        'Create new objects by cloning an existing configured instance, and copy nested mutable state on purpose.',
      level: 'intermediate',
      minutes: 8,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Clone an object without re-running its construction recipe',
        'Explain the difference between shallow and deep copies',
        'Use a clone method to keep configuration reusable',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **prototype** pattern creates new objects by copying an existing one. It is useful when construction is expensive, when configuration is elaborate, or when you want to preserve a known-good setup.

\`\`\`ts
interface Cloneable<T> {
  clone(): T;
}

class Paragraph implements Cloneable<Paragraph> {
  clone(): Paragraph {
    return new Paragraph(this.text, [...this.styles]);
  }
}
\`\`\`

The hard part is nested state. A shallow copy shares arrays and objects with the original, so editing the copy also edits the source. A clone method should decide explicitly which parts are shared and which are copied.

In modern JavaScript, \`structuredClone\` handles many plain-data graphs, but it cannot clone functions or class instances with methods. A hand-written \`clone()\` stays precise about what the object needs.`,
        },
        {
          kind: 'code',
          caption: 'A clone that copies its nested array',
          runnable: true,
          code: `interface Cloneable<T> {
  clone(): T;
}

class Paragraph implements Cloneable<Paragraph> {
  constructor(
    public text: string,
    public styles: string[],
  ) {}

  clone(): Paragraph {
    return new Paragraph(this.text, [...this.styles]);
  }
}

const original = new Paragraph('Hello', ['bold']);
const copy = original.clone();
copy.styles.push('italic');

console.log(original.styles.join(','));
console.log(copy.styles.join(','));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Shallow copies share nested state',
          markdown: `Spread syntax copies one level. \`{ ...original }\` shares any nested array or object reference. If the copy can mutate nested data, clone those branches too — or make them immutable.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Rebuild the recipe every time',
            code: `const report = new Report({
  title: 'Q4',
  columns: defaultColumns,
  theme: heavyTheme,
  filters: buildFilters(),
});`,
            note: 'Construction is repeated, and defaults can drift between call sites.',
          },
          good: {
            title: 'Clone the known-good instance',
            code: `const report = baseReport.clone();
report.title = 'Q4';`,
            note: 'The configured prototype is reused; only the differences are set.',
          },
        },
      ],
      starterCode: `// Make clone() copy the features array instead of sharing it.
class Settings {
  constructor(
    public theme: string,
    public features: string[],
  ) {}

  clone(): Settings {
    return new Settings(this.theme, this.features);
  }
}

const base = new Settings('dark', ['search']);
const copy = base.clone();
copy.features.push('export');

console.log(base.features.length, copy.features.length);
`,
      solutionCode: `class Settings {
  constructor(
    public theme: string,
    public features: string[],
  ) {}

  clone(): Settings {
    return new Settings(this.theme, [...this.features]);
  }
}

const base = new Settings('dark', ['search']);
const copy = base.clone();
copy.features.push('export');

console.log(base.features.length, copy.features.length);`,
    },
    {
      id: 'dp-strategy',
      moduleId: 'design-patterns',
      title: 'Strategy: Swap Algorithms at Runtime',
      summary:
        'Encapsulate interchangeable algorithms behind a common interface, or just a function type.',
      level: 'intermediate',
      minutes: 8,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Replace a growing conditional with a strategy',
        'Use a function type as a lightweight strategy',
        'Choose composition over inheritance for varying behaviour',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **strategy** pattern defines a family of algorithms, puts each behind a common interface, and lets the caller choose one at runtime.

In TypeScript the interface can be as small as a function type:

\`\`\`ts
type Pricing = (base: number) => number;

function checkout(base: number, pricing: Pricing): number {
  return pricing(base);
}
\`\`\`

This replaces conditionals that grow with every new rule:

\`\`\`ts
if (kind === 'member') return base * 0.9;
if (kind === 'vip') return base * 0.75;
if (kind === 'student') return base * 0.8;
\`\`\`

Each new rule would otherwise edit the same function, risking regressions in the others. With strategies, a new rule is a new function and existing rules stay untouched.

Use an interface with classes when each strategy carries its own dependencies or configuration. Use a function when the algorithm is pure. Both are the same idea: **take the varying part as a parameter**.`,
        },
        {
          kind: 'code',
          caption: 'Three pricing strategies, selected by name',
          runnable: true,
          code: `type Pricing = (base: number) => number;

const regular: Pricing = (base) => base;
const member: Pricing = (base) => base * 0.9;
const vip: Pricing = (base) => base * 0.75;

function checkout(base: number, pricing: Pricing): number {
  return Math.round(pricing(base) * 100) / 100;
}

const plans = { regular, member, vip };

for (const [name, pricing] of Object.entries(plans)) {
  console.log(name, checkout(100, pricing));
}`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Strategy is composition',
          markdown: `The caller supplies the behaviour instead of the function hard-coding it. That is the same idea as passing a callback, a comparator to \`sort\`, or a reducer to \`reduce\`. Recognising this makes the pattern feel much less exotic.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'A switch that grows forever',
            code: `function price(base: number, kind: string): number {
  switch (kind) {
    case 'member': return base * 0.9;
    case 'vip': return base * 0.75;
    case 'student': return base * 0.8;
    default: return base;
  }
}`,
            note: 'Every new plan edits this function and requires retesting all the others.',
          },
          good: {
            title: 'Behaviour passed in',
            code: `type Pricing = (base: number) => number;

function price(base: number, pricing: Pricing): number {
  return pricing(base);
}`,
            note: 'New plans are new values; the checkout code never changes.',
          },
        },
      ],
      starterCode: `// Implement a comparator strategy for numbers.
type Comparator<T> = (a: T, b: T) => number;

const ascending: Comparator<number> = (a, b) => a - b;

function sortWith<T>(items: T[], compare: Comparator<T>): T[] {
  return [...items].sort(compare);
}

console.log(sortWith([3, 1, 2], ascending));
`,
      solutionCode: `type Comparator<T> = (a: T, b: T) => number;

const ascending: Comparator<number> = (a, b) => a - b;
const descending: Comparator<number> = (a, b) => b - a;

function sortWith<T>(items: T[], compare: Comparator<T>): T[] {
  return [...items].sort(compare);
}

console.log(sortWith([3, 1, 2], ascending));
console.log(sortWith([3, 1, 2], descending));`,
    },
    {
      id: 'dp-observer',
      moduleId: 'design-patterns',
      title: 'Observer: Typed Events and Subscriptions',
      summary:
        'Decouple publishers from subscribers with a typed event emitter that hands back an unsubscribe function.',
      level: 'intermediate',
      minutes: 10,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Model events with a typed event map',
        'Notify every subscriber without coupling to their identities',
        'Return an unsubscribe function to prevent leaks',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **observer** pattern lets one object publish changes while others subscribe. The publisher knows only that subscribers exist — not who they are or what they do.

A typed event map keeps payloads honest:

\`\`\`ts
type Events = {
  userCreated: { id: number; name: string };
  userDeleted: { id: number };
};
\`\`\`

An emitter keyed by that map can infer the payload from the event name:

\`\`\`ts
bus.on('userCreated', (user) => console.log(user.name));
bus.emit('userCreated', { id: 1, name: 'Ada' });
\`\`\`

Two details matter in real code:

- **Return an unsubscribe function.** Components and tests need a way to detach.
- **Store listeners in a \`Set\`.** Adding the same listener twice should not cause duplicate calls.

Observers are great for UI events, caches, and plugin hooks. They are a poor fit for request/response flows where a direct function call is clearer.`,
        },
        {
          kind: 'code',
          caption: 'A typed emitter with unsubscribe',
          runnable: true,
          code: `type Events = {
  userCreated: { id: number; name: string };
  userDeleted: { id: number };
};

class Emitter<EventMap extends Record<string, unknown>> {
  private listeners: {
    [K in keyof EventMap]?: Set<(payload: EventMap[K]) => void>;
  } = {};

  on<K extends keyof EventMap>(
    event: K,
    listener: (payload: EventMap[K]) => void,
  ): () => void {
    const set = (this.listeners[event] ??= new Set());
    set.add(listener);
    return () => set.delete(listener);
  }

  emit<K extends keyof EventMap>(event: K, payload: EventMap[K]): void {
    this.listeners[event]?.forEach((listener) => listener(payload));
  }
}

const bus = new Emitter<Events>();
const off = bus.on('userCreated', (user) => console.log('created', user.name));

bus.emit('userCreated', { id: 1, name: 'Ada' });
off();
bus.emit('userCreated', { id: 2, name: 'Grace' });`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Unsubscribe or leak',
          markdown: `A subscriber that is never removed keeps its closure — and everything that closure references — alive. In a long-lived app, forgetting \`off()\` is a memory leak. In tests, stale listeners cause mysterious duplicate assertions.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'The store calls everyone directly',
            code: `class UserStore {
  save(user: User): void {
    db.insert(user);
    header.refresh();
    analytics.track('save');
    toast.show('Saved');
  }
}`,
            note: 'The store knows every consumer and changes whenever one is added.',
          },
          good: {
            title: 'Publish once, subscribe anywhere',
            code: `bus.on('userCreated', (user) => header.refresh());
bus.on('userCreated', (user) => analytics.track('save'));
bus.emit('userCreated', user);`,
            note: 'New consumers attach without editing the store.',
          },
        },
      ],
      starterCode: `// Add a \`counterChanged\` event and subscribe to it.
type Events = {
  ready: void;
  counterChanged: number;
};

class Emitter<EventMap extends Record<string, unknown>> {
  private listeners: {
    [K in keyof EventMap]?: Set<(payload: EventMap[K]) => void>;
  } = {};

  on<K extends keyof EventMap>(
    event: K,
    listener: (payload: EventMap[K]) => void,
  ): () => void {
    const set = (this.listeners[event] ??= new Set());
    set.add(listener);
    return () => set.delete(listener);
  }

  emit<K extends keyof EventMap>(event: K, payload: EventMap[K]): void {
    this.listeners[event]?.forEach((listener) => listener(payload));
  }
}

const bus = new Emitter<Events>();
bus.on('counterChanged', (value) => console.log('counter', value));
bus.emit('counterChanged', 3);
`,
      solutionCode: `type Events = {
  ready: void;
  counterChanged: number;
};

class Emitter<EventMap extends Record<string, unknown>> {
  private listeners: {
    [K in keyof EventMap]?: Set<(payload: EventMap[K]) => void>;
  } = {};

  on<K extends keyof EventMap>(
    event: K,
    listener: (payload: EventMap[K]) => void,
  ): () => void {
    const set = (this.listeners[event] ??= new Set());
    set.add(listener);
    return () => set.delete(listener);
  }

  emit<K extends keyof EventMap>(event: K, payload: EventMap[K]): void {
    this.listeners[event]?.forEach((listener) => listener(payload));
  }
}

const bus = new Emitter<Events>();
const off = bus.on('counterChanged', (value) => console.log('counter', value));
bus.emit('counterChanged', 3);
off();
bus.emit('counterChanged', 4);`,
    },
    {
      id: 'dp-adapter',
      moduleId: 'design-patterns',
      title: 'Adapter: Fit Foreign APIs to Your Code',
      summary:
        'Wrap a third-party or legacy API behind the interface your application already understands.',
      level: 'intermediate',
      minutes: 8,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Translate an incompatible API into your own interface',
        'Keep vendor-specific shapes at the boundary',
        'Use an adapter as a seam for testing',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `An **adapter** converts the interface of one object into the interface your code expects. It is the software equivalent of a travel plug.

Suppose a legacy directory returns snake_case keys and numeric ids, while your app uses camelCase and string ids:

\`\`\`ts
interface LegacyUser {
  user_id: number;
  full_name: string;
}
\`\`\`

You could let that shape leak into every component. Or you can adapt it once:

\`\`\`ts
const user = adapter.getUser('7');
// { id: '7', name: 'Ada Lovelace' }
\`\`\`

Adapters are valuable when you do not control the other side: vendor SDKs, old services, browser APIs, or a library that changes its types between versions. They also give you a clean **seam**: tests can pass a fake adapter without knowing anything about the vendor.

Keep adapters thin. If an adapter starts containing business rules, those rules are hiding from the rest of the app.`,
        },
        {
          kind: 'code',
          caption: 'Translating a legacy shape at the boundary',
          runnable: true,
          code: `interface User {
  id: string;
  name: string;
}

interface LegacyUser {
  user_id: number;
  full_name: string;
}

class LegacyDirectory {
  fetch(id: number): LegacyUser {
    return { user_id: id, full_name: 'Ada Lovelace' };
  }
}

class UserAdapter {
  constructor(private legacy: LegacyDirectory) {}

  getUser(id: string): User {
    const raw = this.legacy.fetch(Number(id));
    return { id: String(raw.user_id), name: raw.full_name };
  }
}

const adapter = new UserAdapter(new LegacyDirectory());
console.log(adapter.getUser('7'));`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Adapters are test seams',
          markdown: `Define the app-facing interface yourself. In tests, implement it with a stub object — no network, no vendor SDK, no fragile mocks of internals.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Vendor shape everywhere',
            code: `function render(raw: LegacyUser): string {
  return raw.full_name + ' (#' + raw.user_id + ')';
}`,
            note: 'Every component now knows the legacy field names and numeric ids.',
          },
          good: {
            title: 'One translation point',
            code: `function render(user: User): string {
  return user.name + ' (#' + user.id + ')';
}`,
            note: 'Only the adapter knows about LegacyUser; the UI speaks one language.',
          },
        },
      ],
      starterCode: `// Adapt { first, last } into { fullName }.
interface Person {
  fullName: string;
}

interface Contact {
  first: string;
  last: string;
}

function adaptContact(contact: Contact): Person {
  return { fullName: contact.first + ' ' + contact.last };
}

console.log(adaptContact({ first: 'Ada', last: 'Lovelace' }).fullName);
`,
      solutionCode: `interface Person {
  fullName: string;
}

interface Contact {
  first: string;
  last: string;
}

function adaptContact(contact: Contact): Person {
  return { fullName: contact.first + ' ' + contact.last };
}

console.log(adaptContact({ first: 'Ada', last: 'Lovelace' }).fullName);`,
    },
    {
      id: 'dp-decorator',
      moduleId: 'design-patterns',
      title: 'Decorator: Wrap Behaviour Without Editing It',
      summary:
        'Add logging, caching, or validation by wrapping a function or object behind the same interface.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Wrap a function while preserving its type',
        'Compose independent concerns such as logging and caching',
        'Distinguish the GoF decorator from TypeScript decorator syntax',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **decorator** pattern adds behaviour to an object without changing the object or its callers. The wrapper implements the *same* interface, so it is interchangeable with the original:

\`\`\`ts
type Fetcher = (url: string) => string;

function withLogging(fetch: Fetcher): Fetcher {
  return (url) => {
    console.log('fetching', url);
    return fetch(url);
  };
}
\`\`\`

Because the wrapper has the same type, decorators compose:

\`\`\`ts
const cached = withCache(withLogging(baseFetch));
\`\`\`

Order matters. In the line above, \`withLogging\` only runs on a cache miss, because the cache wrapper sits outside it. Swap the order and every call logs, even cached ones.

**Do not confuse this with TypeScript decorators.** The \`@decorator\` syntax is a language feature for classes and members; it runs at definition time and requires compiler configuration. The GoF pattern is a runtime wrapper and works with plain functions, interfaces, and objects.`,
        },
        {
          kind: 'code',
          caption: 'Composable logging and caching wrappers',
          runnable: true,
          code: `type Fetcher = (url: string) => string;

function withLogging(fetch: Fetcher): Fetcher {
  return (url) => {
    console.log('fetching', url);
    return fetch(url);
  };
}

function withCache(fetch: Fetcher): Fetcher {
  const cache = new Map<string, string>();
  return (url) => {
    const cached = cache.get(url);
    if (cached !== undefined) return cached;
    const value = fetch(url);
    cache.set(url, value);
    return value;
  };
}

const base: Fetcher = (url) => 'data:' + url;
const fetchOnce = withCache(withLogging(base));

console.log(fetchOnce('/a'));
console.log(fetchOnce('/a'));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Order is part of the design',
          markdown: `\`withCache(withLogging(f))\` and \`withLogging(withCache(f))\` are different programs. Write the intended order down in a comment or a test, because the type signature cannot tell you which one you meant.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Editing the original for each concern',
            code: `function fetch(url: string): string {
  console.log('fetching', url);
  const cached = cache.get(url);
  if (cached) return cached;
  return 'data:' + url;
}`,
            note: 'Logging and caching are welded into the core operation; neither can be reused alone.',
          },
          good: {
            title: 'Small wrappers, one concern each',
            code: `const fetch = withCache(withLogging(baseFetch));

// baseFetch stays tiny and testable.
// withLogging works on any Fetcher.
// withCache works on any Fetcher.`,
            note: 'Each concern is independent, reusable, and composable in a different order.',
          },
        },
      ],
      starterCode: `// Wrap \`greet\` so it logs the name before calling it.
type Greeter = (name: string) => string;

const greet: Greeter = (name) => 'Hello, ' + name;

function withLogging(fn: Greeter): Greeter {
  return (name) => {
    console.log('calling with', name);
    return fn(name);
  };
}

console.log(withLogging(greet)('Ada'));
`,
      solutionCode: `type Greeter = (name: string) => string;

const greet: Greeter = (name) => 'Hello, ' + name;

function withUppercase(fn: Greeter): Greeter {
  return (name) => fn(name).toUpperCase();
}

function withLogging(fn: Greeter): Greeter {
  return (name) => {
    console.log('calling with', name);
    return fn(name);
  };
}

console.log(withLogging(withUppercase(greet))('Ada'));`,
    },
    {
      id: 'dp-facade',
      moduleId: 'design-patterns',
      title: 'Facade: One Door Into a Subsystem',
      summary:
        'Give callers one simple entry point for a group of related services, while keeping the lower-level pieces available.',
      level: 'beginner',
      minutes: 7,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Wrap several subsystem calls in one intention-revealing method',
        'Reduce what callers must know and import',
        'Distinguish a facade from an adapter and a mediator',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **facade** is a small interface in front of a larger subsystem. It does not add new behaviour; it makes common usage simple.

\`\`\`ts
class ComputerFacade {
  start(): string {
    return [this.cpu.freeze(), this.memory.load(), this.disk.read()].join(' -> ');
  }
}
\`\`\`

Without the facade, every caller must know the correct order and wiring of the CPU, memory, and disk. With it, callers say \`start()\`.

Facades are not about hiding everything. Keep the subsystem classes public for advanced use; the facade is the **default path**, not a prison. They differ from adapters, which translate an incompatible interface, and from mediators, which coordinate two-way communication between peers.`,
        },
        {
          kind: 'code',
          caption: 'A facade hides the startup sequence',
          runnable: true,
          code: `class Cpu {
  freeze(): string {
    return 'CPU frozen';
  }
}

class Memory {
  load(): string {
    return 'RAM loaded';
  }
}

class Disk {
  read(): string {
    return 'disk read';
  }
}

class ComputerFacade {
  private cpu = new Cpu();
  private memory = new Memory();
  private disk = new Disk();

  start(): string {
    return [this.cpu.freeze(), this.memory.load(), this.disk.read()].join(' -> ');
  }
}

console.log(new ComputerFacade().start());`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Name the intention',
          markdown: `A good facade method reads like a use case: \`placeOrder()\`, \`start()\`, \`publish()\`. If it exposes every parameter of every subsystem call, it is just a longer constructor — not a simpler door.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Every caller wires the subsystem',
            code: `const cpu = new Cpu();
cpu.freeze();
const memory = new Memory();
memory.load();
const disk = new Disk();
disk.read();`,
            note: 'The sequence is duplicated, and a new required step means editing every caller.',
          },
          good: {
            title: 'One method, one sequence',
            code: `const computer = new ComputerFacade();
computer.start();`,
            note: 'The facade owns the order and can evolve it in one place.',
          },
        },
      ],
      starterCode: `// Add a start() method that runs load -> play.
class AudioPlayer {
  load(): string {
    return 'loaded';
  }

  play(): string {
    return 'playing';
  }
}

class MusicApp {
  private player = new AudioPlayer();

  start(): string {
    return this.player.load() + ' -> ' + this.player.play();
  }
}

console.log(new MusicApp().start());
`,
      solutionCode: `class AudioPlayer {
  load(): string {
    return 'loaded';
  }

  play(): string {
    return 'playing';
  }
}

class MusicApp {
  private player = new AudioPlayer();

  start(): string {
    return this.player.load() + ' -> ' + this.player.play();
  }
}

console.log(new MusicApp().start());`,
    },
    {
      id: 'dp-proxy',
      moduleId: 'design-patterns',
      title: 'Proxy: Control Access to an Object',
      summary:
        'Put a same-interface stand-in in front of a resource to add caching, lazy loading, access checks, or logging.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Wrap a subject behind the same interface',
        'Add caching or lazy access without changing callers',
        'Tell a proxy apart from a decorator by intent',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **proxy** is a stand-in that implements the same interface as the real object. Callers cannot tell the difference; the proxy decides whether, when, and how the real work happens.

Common flavours:

- **Virtual proxy** — create an expensive object only on first use.
- **Caching proxy** — return a stored result for repeated requests.
- **Protection proxy** — check permissions before delegating.
- **Remote proxy** — represent an object that lives in another process.

\`\`\`ts
class CachingFetcher implements Fetcher {
  get(url: string): string {
    // return cache or delegate to the real fetcher
  }
}
\`\`\`

A proxy and a decorator are structurally similar: both wrap an object and implement its interface. The difference is intent. A **decorator adds behaviour**; a **proxy controls access** to the wrapped subject. Use the name that describes the job.`,
        },
        {
          kind: 'code',
          caption: 'A caching proxy with the same Fetcher interface',
          runnable: true,
          code: `interface Fetcher {
  get(url: string): string;
}

class RealFetcher implements Fetcher {
  get(url: string): string {
    return 'body:' + url;
  }
}

class CachingFetcher implements Fetcher {
  private cache = new Map<string, string>();

  constructor(private inner: Fetcher) {}

  get(url: string): string {
    const hit = this.cache.get(url);
    if (hit !== undefined) return hit;
    const value = this.inner.get(url);
    this.cache.set(url, value);
    return value;
  }
}

const fetcher: Fetcher = new CachingFetcher(new RealFetcher());
console.log(fetcher.get('/a'));
console.log(fetcher.get('/a'));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Cache invalidation is still your job',
          markdown: `A caching proxy can serve stale data forever if nothing invalidates it. Decide the lifetime — time-based, event-based, or explicit \`invalidate()\` — and make it visible in the proxy's API.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Expensive work on every call',
            code: `class RealFetcher {
  get(url: string): string {
    return expensiveNetworkCall(url);
  }
}`,
            note: 'Every caller pays the cost, and there is no single place to add access control.',
          },
          good: {
            title: 'A proxy owns access policy',
            code: `const fetcher: Fetcher = new CachingFetcher(new RealFetcher());
fetcher.get('/a'); // network
fetcher.get('/a'); // cache`,
            note: 'Callers keep using Fetcher; caching is an implementation detail.',
          },
        },
      ],
      starterCode: `// Make CountingApi increment its counter on every get().
interface Api {
  get(id: number): string;
}

class RealApi implements Api {
  get(id: number): string {
    return 'user' + id;
  }
}

class CountingApi implements Api {
  private calls = 0;

  constructor(private inner: Api) {}

  get(id: number): string {
    return this.inner.get(id);
  }

  count(): number {
    return this.calls;
  }
}

const api = new CountingApi(new RealApi());
api.get(1);
api.get(2);
console.log(api.count());
`,
      solutionCode: `interface Api {
  get(id: number): string;
}

class RealApi implements Api {
  get(id: number): string {
    return 'user' + id;
  }
}

class CountingApi implements Api {
  private calls = 0;

  constructor(private inner: Api) {}

  get(id: number): string {
    this.calls += 1;
    return this.inner.get(id);
  }

  count(): number {
    return this.calls;
  }
}

const api = new CountingApi(new RealApi());
api.get(1);
api.get(2);
console.log(api.count());`,
    },
    {
      id: 'dp-composite',
      moduleId: 'design-patterns',
      title: 'Composite: Trees With One Interface',
      summary:
        'Treat leaves and groups uniformly so recursive structures such as file systems and menus stay simple to traverse.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Model a part-whole hierarchy behind one interface',
        'Implement recursive operations on leaves and containers',
        'Know when a composite is overkill',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **composite** pattern lets clients treat a single item and a group of items the same way. A folder contains files and other folders, but both answer \`size()\`.

\`\`\`ts
interface Node {
  size(): number;
}
\`\`\`

A leaf implements the operation directly. A composite stores children and implements the operation by delegating to each child — recursion does the rest.

This is a natural fit for file systems, UI trees, organisation charts, and menus. It keeps client code free of \`if (isFolder)\` special cases.

Do not force it when the hierarchy is one level deep. A composite pays for itself when operations need to recurse over arbitrary nesting.`,
        },
        {
          kind: 'code',
          caption: 'Files and folders answer the same size() question',
          runnable: true,
          code: `interface Node {
  size(): number;
}

class FileNode implements Node {
  constructor(private bytes: number) {}

  size(): number {
    return this.bytes;
  }
}

class FolderNode implements Node {
  private children: Node[] = [];

  add(node: Node): this {
    this.children.push(node);
    return this;
  }

  size(): number {
    return this.children.reduce((sum, child) => sum + child.size(), 0);
  }
}

const root = new FolderNode()
  .add(new FileNode(10))
  .add(new FolderNode().add(new FileNode(5)).add(new FileNode(7)));

console.log(root.size());`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Keep the tree acyclic',
          markdown: `A composite that contains itself recurses forever. If user input can create links, validate before adding a child — or model links as a separate edge rather than parent/child containment.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Special-case every level',
            code: `function size(item: File | Folder): number {
  if (item instanceof File) return item.bytes;
  let total = 0;
  for (const child of item.children) {
    total += size(child);
  }
  return total;
}`,
            note: 'The caller must know the concrete types and repeat the recursion rules.',
          },
          good: {
            title: 'One interface, recursive delegation',
            code: `interface Node {
  size(): number;
}

const total = root.size();`,
            note: 'Leaves and containers are interchangeable; recursion lives inside the composite.',
          },
        },
      ],
      starterCode: `// Add add() and a recursive total() to TaskGroup.
interface Task {
  minutes(): number;
}

class SingleTask implements Task {
  constructor(private estimate: number) {}

  minutes(): number {
    return this.estimate;
  }
}

class TaskGroup implements Task {
  private children: Task[] = [];

  add(task: Task): this {
    this.children.push(task);
    return this;
  }

  minutes(): number {
    return this.children.reduce((sum, task) => sum + task.minutes(), 0);
  }
}

const group = new TaskGroup().add(new SingleTask(30)).add(new SingleTask(45));
console.log(group.minutes());
`,
      solutionCode: `interface Task {
  minutes(): number;
}

class SingleTask implements Task {
  constructor(private estimate: number) {}

  minutes(): number {
    return this.estimate;
  }
}

class TaskGroup implements Task {
  private children: Task[] = [];

  add(task: Task): this {
    this.children.push(task);
    return this;
  }

  minutes(): number {
    return this.children.reduce((sum, task) => sum + task.minutes(), 0);
  }
}

const group = new TaskGroup()
  .add(new SingleTask(30))
  .add(new TaskGroup().add(new SingleTask(15)).add(new SingleTask(45)));

console.log(group.minutes());`,
    },
    {
      id: 'dp-bridge',
      moduleId: 'design-patterns',
      title: 'Bridge: Separate Two Axes of Change',
      summary:
        'Split an abstraction from its implementation so shapes and renderers can each grow without multiplying subclasses.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Recognise two dimensions that vary independently',
        'Replace a subclass explosion with composition',
        'Distinguish bridge from adapter and strategy',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **bridge** pattern separates an abstraction from its implementation. Instead of one inheritance tree that mixes both, you get two hierarchies connected by composition.

Without a bridge, adding shapes and renderers multiplies classes: \`CircleSvg\`, \`CircleCanvas\`, \`SquareSvg\`, \`SquareCanvas\`, and so on. With a bridge, \`Shape\` holds a \`Renderer\`:

\`\`\`ts
abstract class Shape {
  constructor(protected renderer: Renderer) {}
  abstract draw(): string;
}
\`\`\`

Adding a renderer does not touch any shape; adding a shape does not touch any renderer.

Bridge is easy to confuse with its neighbours. An **adapter** makes an existing interface fit after the fact. A **strategy** swaps one algorithm. A **bridge** is designed up front to keep two hierarchies independent.`,
        },
        {
          kind: 'code',
          caption: 'Shapes and renderers vary independently',
          runnable: true,
          code: `interface Renderer {
  circle(radius: number): string;
  square(side: number): string;
}

class SvgRenderer implements Renderer {
  circle(radius: number): string {
    return '<circle r="' + radius + '">';
  }
  square(side: number): string {
    return '<rect width="' + side + '">';
  }
}

class CanvasRenderer implements Renderer {
  circle(radius: number): string {
    return 'canvas circle ' + radius;
  }
  square(side: number): string {
    return 'canvas square ' + side;
  }
}

abstract class Shape {
  constructor(protected renderer: Renderer) {}

  abstract draw(): string;
}

class Circle extends Shape {
  constructor(
    renderer: Renderer,
    private radius: number,
  ) {
    super(renderer);
  }

  draw(): string {
    return this.renderer.circle(this.radius);
  }
}

class Square extends Shape {
  constructor(
    renderer: Renderer,
    private side: number,
  ) {
    super(renderer);
  }

  draw(): string {
    return this.renderer.square(this.side);
  }
}

const shapes: Shape[] = [
  new Circle(new SvgRenderer(), 2),
  new Square(new CanvasRenderer(), 3),
];

console.log(shapes.map((shape) => shape.draw()).join(' | '));`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Two dimensions, two hierarchies',
          markdown: `Ask whether the two axes are genuinely independent. If “shape” and “renderer” both grow over time, a bridge prevents an N × M subclass grid. If only one side varies, composition with a strategy is probably enough.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Subclass explosion',
            code: `class CircleSvg extends Shape {}
class CircleCanvas extends Shape {}
class SquareSvg extends Shape {}
class SquareCanvas extends Shape {}
// Every new shape or renderer multiplies the grid.`,
            note: 'Two axes are welded into one inheritance tree.',
          },
          good: {
            title: 'Two hierarchies, one link',
            code: `const circle = new Circle(new SvgRenderer(), 2);
const square = new Square(new CanvasRenderer(), 3);`,
            note: 'Shapes and renderers grow independently; the bridge composes them.',
          },
        },
      ],
      starterCode: `// Add an AdvancedRemote that decorates the device output.
interface Device {
  toggle(): string;
}

class Tv implements Device {
  toggle(): string {
    return 'tv toggled';
  }
}

abstract class Remote {
  constructor(protected device: Device) {}

  abstract press(): string;
}

class BasicRemote extends Remote {
  press(): string {
    return this.device.toggle();
  }
}

class AdvancedRemote extends Remote {
  press(): string {
    return 'advanced: ' + this.device.toggle();
  }
}

console.log(new BasicRemote(new Tv()).press());
console.log(new AdvancedRemote(new Tv()).press());
`,
      solutionCode: `interface Device {
  toggle(): string;
}

class Tv implements Device {
  toggle(): string {
    return 'tv toggled';
  }
}

abstract class Remote {
  constructor(protected device: Device) {}

  abstract press(): string;
}

class BasicRemote extends Remote {
  press(): string {
    return this.device.toggle();
  }
}

class AdvancedRemote extends Remote {
  press(): string {
    return 'advanced: ' + this.device.toggle();
  }
}

console.log(new BasicRemote(new Tv()).press());
console.log(new AdvancedRemote(new Tv()).press());`,
    },
    {
      id: 'dp-flyweight',
      moduleId: 'design-patterns',
      title: 'Flyweight: Share the Heavy Parts',
      summary:
        'Store shared intrinsic state once and pass the varying extrinsic state at call time to keep memory flat.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Separate intrinsic shared state from extrinsic per-use state',
        'Cache flyweights in a factory keyed by intrinsic data',
        'Keep shared objects immutable',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **flyweight** is a shared object that holds the state common to many instances. The varying state is passed in when the object is used.

Text rendering is the classic example. A glyph shape is expensive to build; the character is the same everywhere. The glyph stores the **intrinsic** shape, while position and colour are **extrinsic**:

\`\`\`ts
glyph.draw(x, y); // position is not stored on the glyph
\`\`\`

A **flyweight factory** caches flyweights by their intrinsic key, so ten thousand letter A’s share one glyph object.

The rule that makes it safe: flyweights must be **immutable**. If one caller could mutate shared state, every other caller would see the change.`,
        },
        {
          kind: 'code',
          caption: 'One shared glyph per character',
          runnable: true,
          code: `interface Glyph {
  draw(x: number, y: number): string;
}

class GlyphImpl implements Glyph {
  constructor(private symbol: string) {}

  draw(x: number, y: number): string {
    return this.symbol + '@' + x + ',' + y;
  }
}

class GlyphFactory {
  private cache = new Map<string, Glyph>();

  get(symbol: string): Glyph {
    let glyph = this.cache.get(symbol);
    if (!glyph) {
      glyph = new GlyphImpl(symbol);
      this.cache.set(symbol, glyph);
    }
    return glyph;
  }

  count(): number {
    return this.cache.size;
  }
}

const factory = new GlyphFactory();
const first = factory.get('A');
const second = factory.get('A');

console.log(first === second, factory.count());
console.log(first.draw(10, 20));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Shared means immutable',
          markdown: `A flyweight with mutable fields is a bug waiting for a second caller. Keep intrinsic state read-only and pass per-use data through method arguments, or copy before mutating.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'One object per occurrence',
            code: `const glyphs = text.split('').map((symbol) => new GlyphImpl(symbol));
// 10,000 characters create 10,000 glyph objects.`,
            note: 'Memory scales with occurrences instead of distinct symbols.',
          },
          good: {
            title: 'Share by intrinsic key',
            code: `const glyph = factory.get('A');
glyph.draw(x, y);`,
            note: 'One object per distinct character; position stays outside the flyweight.',
          },
        },
      ],
      starterCode: `// Make the factory reuse the same Color for the same value.
class Color {
  constructor(public name: string) {}
}

class ColorFactory {
  private cache = new Map<string, Color>();

  get(name: string): Color {
    return new Color(name);
  }

  count(): number {
    return this.cache.size;
  }
}

const factory = new ColorFactory();
const red = factory.get('red');
const again = factory.get('red');

console.log(red === again, factory.count());
`,
      solutionCode: `class Color {
  constructor(public name: string) {}
}

class ColorFactory {
  private cache = new Map<string, Color>();

  get(name: string): Color {
    let color = this.cache.get(name);
    if (!color) {
      color = new Color(name);
      this.cache.set(name, color);
    }
    return color;
  }

  count(): number {
    return this.cache.size;
  }
}

const factory = new ColorFactory();
const red = factory.get('red');
const again = factory.get('red');

console.log(red === again, factory.count());`,
    },
    {
      id: 'dp-command',
      moduleId: 'design-patterns',
      title: 'Command: Package Actions as Values',
      summary:
        'Turn operations into objects so you can queue, log, and undo them without coupling the invoker to the receiver.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Represent an operation as an object with execute and undo',
        'Keep the invoker independent of the receiver',
        'Use command history to implement undo and replay',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **command** packages an operation as a value. Instead of calling a method directly, you construct an object that knows how to perform the action — and usually how to reverse it:

\`\`\`ts
interface Command {
  label: string;
  execute(): void;
  undo(): void;
}
\`\`\`

The object that triggers commands (a toolbar, a keyboard handler, a queue worker) is the **invoker**. It holds commands and calls \`execute\` without knowing what they do. The **receiver** — a document, a store, a device — contains the actual state.

This separation unlocks features that are awkward with direct calls:

- **Undo/redo** — keep a history stack of commands.
- **Queuing** — send commands to a worker or over the network.
- **Auditing** — log commands in order.
- **Macros** — compose several commands into one.

Undo has a cost: every command must either store enough information to reverse itself or snapshot the affected state. If reversal is impossible, say so in the type instead of pretending.`,
        },
        {
          kind: 'code',
          caption: 'A command history with undo',
          runnable: true,
          code: `interface Command {
  label: string;
  execute(): void;
  undo(): void;
}

class TextBuffer {
  value = '';
}

class AppendCommand implements Command {
  label: string;

  constructor(
    private buffer: TextBuffer,
    private text: string,
  ) {
    this.label = 'Append "' + text + '"';
  }

  execute(): void {
    this.buffer.value += this.text;
  }

  undo(): void {
    this.buffer.value = this.buffer.value.slice(0, -this.text.length);
  }
}

const buffer = new TextBuffer();
const history: Command[] = [];

function run(command: Command): void {
  command.execute();
  history.push(command);
}

run(new AppendCommand(buffer, 'Hello'));
run(new AppendCommand(buffer, ' world'));
console.log(buffer.value);

history.pop()?.undo();
console.log(buffer.value);`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Commands are data',
          markdown: `Because a command is an object, it can be stored, serialised, replayed, delayed, or sent to another process. A bare function call cannot. That is the trade: more structure in exchange for control over *when* and *where* the action runs.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Inline mutation with no history',
            code: `buffer.value = buffer.value + 'Hello';
buffer.value = buffer.value + ' world';
// How do we undo the last step?`,
            note: 'The operation is gone as soon as it runs; there is nothing to reverse or replay.',
          },
          good: {
            title: 'Actions you can hold',
            code: `run(new AppendCommand(buffer, 'Hello'));
run(new AppendCommand(buffer, ' world'));
undoLast(); // replays history in reverse`,
            note: 'The invoker controls execution and keeps a reversible history.',
          },
        },
      ],
      starterCode: `// Implement a reversible SetValueCommand.
interface Command {
  label: string;
  execute(): void;
  undo(): void;
}

class Document {
  value = 'draft';
}

class SetValueCommand implements Command {
  label: string;
  private previous = '';

  constructor(
    private doc: Document,
    private next: string,
  ) {
    this.label = 'Set value to ' + next;
  }

  execute(): void {
    this.previous = this.doc.value;
    this.doc.value = this.next;
  }

  undo(): void {
    this.doc.value = this.previous;
  }
}

const doc = new Document();
const command = new SetValueCommand(doc, 'published');
command.execute();
console.log(doc.value);
command.undo();
console.log(doc.value);
`,
      solutionCode: `interface Command {
  label: string;
  execute(): void;
  undo(): void;
}

class Document {
  value = 'draft';
}

class SetValueCommand implements Command {
  label: string;
  private previous = '';

  constructor(
    private doc: Document,
    private next: string,
  ) {
    this.label = 'Set value to ' + next;
  }

  execute(): void {
    this.previous = this.doc.value;
    this.doc.value = this.next;
  }

  undo(): void {
    this.doc.value = this.previous;
  }
}

const doc = new Document();
const command = new SetValueCommand(doc, 'published');
command.execute();
console.log(doc.value);
command.undo();
console.log(doc.value);`,
    },
    {
      id: 'dp-template-method',
      moduleId: 'design-patterns',
      title: 'Template Method: Fix the Skeleton, Vary the Steps',
      summary:
        'Let a base class define the order of an algorithm while subclasses fill in the parts that differ.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Define a reusable algorithm skeleton in a base class',
        'Override only the variable steps in subclasses',
        'Weigh template method inheritance against strategy composition',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **template method** pattern puts the *shape* of an algorithm in a base class and lets subclasses override individual steps:

\`\`\`ts
abstract class Report {
  generate(): string {
    return this.header() + ' | ' + this.body() + ' | ' + this.footer();
  }
  protected abstract header(): string;
  protected abstract body(): string;
  protected footer(): string {
    return 'end';
  }
}
\`\`\`

\`generate()\` is the template method: it calls the steps in a fixed order. Subclasses supply \`header\` and \`body\`, and may override the optional \`footer\`.

This is the **Hollywood principle** — “don’t call us, we’ll call you”. The base class controls the flow; subclasses fill in hooks.

Use it when the sequence is stable and the variations are small. If the variations are many or independent, **strategy** composition is usually more flexible than a deep inheritance tree.`,
        },
        {
          kind: 'code',
          caption: 'One report pipeline, two sets of steps',
          runnable: true,
          code: `abstract class Report {
  generate(): string {
    return this.header() + ' | ' + this.body() + ' | ' + this.footer();
  }

  protected abstract header(): string;
  protected abstract body(): string;

  protected footer(): string {
    return 'end';
  }
}

class SalesReport extends Report {
  protected header(): string {
    return 'SALES';
  }

  protected body(): string {
    return '42 units';
  }
}

class InventoryReport extends Report {
  protected header(): string {
    return 'INVENTORY';
  }

  protected body(): string {
    return '7 items';
  }

  protected footer(): string {
    return 'done';
  }
}

console.log(new SalesReport().generate());
console.log(new InventoryReport().generate());`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Inheritance is a tight coupling',
          markdown: `Subclasses depend on the base class’s protected API. If the base changes a hook, every subclass can break. Keep the skeleton small and the hooks narrow, or move the varying behaviour into a strategy object instead.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Duplicate the workflow everywhere',
            code: `function salesReport() {
  const header = 'SALES';
  const body = '42 units';
  return header + ' | ' + body + ' | end';
}

function inventoryReport() {
  const header = 'INVENTORY';
  const body = '7 items';
  return header + ' | ' + body + ' | end';
}`,
            note: 'The order and separators are copied; a format change means editing every report.',
          },
          good: {
            title: 'Base class owns the sequence',
            code: `abstract class Report {
  generate(): string {
    return this.header() + ' | ' + this.body() + ' | ' + this.footer();
  }
}`,
            note: 'Subclasses provide only the differing parts; the pipeline stays consistent.',
          },
        },
      ],
      starterCode: `// Override addCondiments() in Tea.
abstract class Beverage {
  prepare(): string {
    return this.boil() + ' -> ' + this.addCondiments();
  }

  protected boil(): string {
    return 'boil water';
  }

  protected addCondiments(): string {
    return 'add nothing';
  }
}

class Coffee extends Beverage {
  protected addCondiments(): string {
    return 'add coffee';
  }
}

class Tea extends Beverage {}

console.log(new Coffee().prepare());
console.log(new Tea().prepare());
`,
      solutionCode: `abstract class Beverage {
  prepare(): string {
    return this.boil() + ' -> ' + this.addCondiments();
  }

  protected boil(): string {
    return 'boil water';
  }

  protected addCondiments(): string {
    return 'add nothing';
  }
}

class Coffee extends Beverage {
  protected addCondiments(): string {
    return 'add coffee';
  }
}

class Tea extends Beverage {
  protected addCondiments(): string {
    return 'add tea leaves';
  }
}

console.log(new Coffee().prepare());
console.log(new Tea().prepare());`,
    },
    {
      id: 'dp-chain-of-responsibility',
      moduleId: 'design-patterns',
      title: 'Chain of Responsibility: Pass It Along',
      summary:
        'Link handlers so each one can handle a request or forward it, avoiding a giant conditional in the caller.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Build a chain of typed handlers',
        'Forward unhandled requests to the next link',
        'Choose clear terminal behaviour',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **chain of responsibility** passes a request along a line of handlers. Each handler either deals with it or forwards it.

\`\`\`ts
interface Handler {
  setNext(next: Handler): Handler;
  handle(amount: number): string;
}
\`\`\`

A manager can approve small expenses; a director handles larger ones; anything beyond the last link falls through to a terminal response.

The pattern replaces a growing conditional with a composable pipeline. It also lets you reorder or insert handlers without touching the caller.

Two details decide the quality of a chain:

- **Terminal behaviour must be explicit.** Return a clear “unhandled” result instead of silently doing nothing.
- **Avoid cycles.** A chain that loops back to an earlier handler never terminates.`,
        },
        {
          kind: 'code',
          caption: 'Approval limits linked from manager to director',
          runnable: true,
          code: `interface Handler {
  setNext(next: Handler): Handler;
  handle(amount: number): string;
}

abstract class BaseHandler implements Handler {
  private next?: Handler;

  setNext(next: Handler): Handler {
    this.next = next;
    return next;
  }

  handle(amount: number): string {
    const result = this.check(amount);
    if (result) return result;
    return this.next ? this.next.handle(amount) : 'needs approval';
  }

  protected abstract check(amount: number): string | undefined;
}

class Manager extends BaseHandler {
  protected check(amount: number): string | undefined {
    return amount <= 100 ? 'manager approved ' + amount : undefined;
  }
}

class Director extends BaseHandler {
  protected check(amount: number): string | undefined {
    return amount <= 1000 ? 'director approved ' + amount : undefined;
  }
}

const manager = new Manager();
manager.setNext(new Director());

console.log(manager.handle(80));
console.log(manager.handle(500));
console.log(manager.handle(5000));`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Order is policy',
          markdown: `The same handlers in a different order can produce a different outcome. Put the most specific or strictest check first, and make the order visible where the chain is assembled.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'One function knows every rule',
            code: `function approve(amount: number): string {
  if (amount <= 100) return 'manager';
  if (amount <= 1000) return 'director';
  if (amount <= 5000) return 'vp';
  if (amount <= 20000) return 'ceo';
  return 'board';
}`,
            note: 'Every new approval level edits the same function and risks reordering existing rules.',
          },
          good: {
            title: 'Composable links',
            code: `const manager = new Manager();
manager.setNext(new Director()).setNext(new Vp());

manager.handle(amount);`,
            note: 'New levels are new handlers; the caller stays the same.',
          },
        },
      ],
      starterCode: `// Make Manager forward amounts it cannot approve to Director.
interface Handler {
  setNext(next: Handler): Handler;
  handle(amount: number): string;
}

abstract class BaseHandler implements Handler {
  private next?: Handler;

  setNext(next: Handler): Handler {
    this.next = next;
    return next;
  }

  handle(amount: number): string {
    const result = this.check(amount);
    if (result) return result;
    return this.next ? this.next.handle(amount) : 'unhandled';
  }

  protected abstract check(amount: number): string | undefined;
}

class Manager extends BaseHandler {
  protected check(amount: number): string | undefined {
    return amount <= 100 ? 'manager' : undefined;
  }
}

class Director extends BaseHandler {
  protected check(amount: number): string | undefined {
    return amount <= 1000 ? 'director' : undefined;
  }
}

const manager = new Manager();
manager.setNext(new Director());
console.log(manager.handle(500));
`,
      solutionCode: `interface Handler {
  setNext(next: Handler): Handler;
  handle(amount: number): string;
}

abstract class BaseHandler implements Handler {
  private next?: Handler;

  setNext(next: Handler): Handler {
    this.next = next;
    return next;
  }

  handle(amount: number): string {
    const result = this.check(amount);
    if (result) return result;
    return this.next ? this.next.handle(amount) : 'unhandled';
  }

  protected abstract check(amount: number): string | undefined;
}

class Manager extends BaseHandler {
  protected check(amount: number): string | undefined {
    return amount <= 100 ? 'manager' : undefined;
  }
}

class Director extends BaseHandler {
  protected check(amount: number): string | undefined {
    return amount <= 1000 ? 'director' : undefined;
  }
}

const manager = new Manager();
manager.setNext(new Director());
console.log(manager.handle(500));`,
    },
    {
      id: 'dp-mediator',
      moduleId: 'design-patterns',
      title: 'Mediator: Coordinate Through a Hub',
      summary:
        'Replace many-to-many references between components with one coordinator that owns the interaction rules.',
      level: 'intermediate',
      minutes: 8,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Centralise interactions between colleague objects',
        'Reduce direct references between unrelated components',
        'Recognise when a mediator is becoming a god object',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **mediator** centralises communication between objects that would otherwise know about each other. Instead of every field validating every other field, each component talks to the mediator:

\`\`\`ts
interface Mediator {
  notify(sender: string, event: string): void;
}
\`\`\`

The mediator holds the coordination rules. Components send events and read state without importing their peers.

The trade-off is familiar: coupling moves from a web of components into one class. That is a win while the rules are cohesive, and a problem if the mediator grows into a **god object** that knows everything.

Mediator differs from facade: a facade simplifies access to a subsystem in one direction; a mediator coordinates two-way communication between peers.`,
        },
        {
          kind: 'code',
          caption: 'One mediator validates an email field',
          runnable: true,
          code: `class FormMediator {
  private fields = new Map<string, string>();

  set(field: string, value: string): void {
    this.fields.set(field, value);
  }

  get(field: string): string {
    return this.fields.get(field) ?? '';
  }

  notify(sender: string, event: string): void {
    if (sender === 'email' && event === 'change') {
      this.fields.set('valid', this.get('email').includes('@') ? 'yes' : 'no');
    }
  }
}

class EmailField {
  constructor(private mediator: FormMediator) {}

  update(value: string): void {
    this.mediator.set('email', value);
    this.mediator.notify('email', 'change');
  }
}

const mediator = new FormMediator();
const email = new EmailField(mediator);
email.update('ada@example.com');
console.log(mediator.get('valid'));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Watch for the god object',
          markdown: `If the mediator starts doing the work of the components instead of coordinating them, split it. A mediator should own *interaction rules*, not every piece of business logic.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Components reference each other',
            code: `class EmailField {
  update(value: string) {
    this.validator.check(value);
    this.summary.refresh(value);
    this.submitButton.enable(value.length > 0);
  }
}`,
            note: 'The field knows three peers, and each new component expands its dependency list.',
          },
          good: {
            title: 'One hub owns the rules',
            code: `class EmailField {
  update(value: string) {
    this.mediator.set('email', value);
    this.mediator.notify('email', 'change');
  }
}`,
            note: 'The field knows only the mediator; coordination lives in one place.',
          },
        },
      ],
      starterCode: `// Add a notify() that broadcasts a message to every user except the sender.
class ChatRoom {
  private users: User[] = [];

  join(user: User): void {
    this.users.push(user);
  }

  notify(sender: User, message: string): void {
    for (const user of this.users) {
      if (user !== sender) user.receive(message);
    }
  }
}

class User {
  constructor(
    public name: string,
    private room: ChatRoom,
  ) {}

  send(message: string): void {
    this.room.notify(this, message);
  }

  receive(message: string): void {
    console.log(this.name + ' received: ' + message);
  }
}

const room = new ChatRoom();
const ada = new User('Ada', room);
const grace = new User('Grace', room);
room.join(ada);
room.join(grace);
ada.send('hello');
`,
      solutionCode: `class ChatRoom {
  private users: User[] = [];

  join(user: User): void {
    this.users.push(user);
  }

  notify(sender: User, message: string): void {
    for (const user of this.users) {
      if (user !== sender) user.receive(message);
    }
  }
}

class User {
  constructor(
    public name: string,
    private room: ChatRoom,
  ) {}

  send(message: string): void {
    this.room.notify(this, message);
  }

  receive(message: string): void {
    console.log(this.name + ' received: ' + message);
  }
}

const room = new ChatRoom();
const ada = new User('Ada', room);
const grace = new User('Grace', room);
room.join(ada);
room.join(grace);
ada.send('hello');`,
    },
    {
      id: 'dp-memento',
      moduleId: 'design-patterns',
      title: 'Memento: Snapshots for Undo',
      summary:
        'Capture an object’s state in an opaque snapshot and restore it later without exposing internal fields.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Separate the originator, memento, and caretaker roles',
        'Save and restore state without leaking internals',
        'Relate memento history to command-based undo',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **memento** stores a snapshot of an object’s state so it can be restored later. Three roles collaborate:

- **Originator** — the object whose state is saved (an editor).
- **Memento** — the snapshot itself.
- **Caretaker** — stores snapshots and decides when to restore (history).

\`\`\`ts
class Editor {
  save(): { value: string } {
    return { value: this.value };
  }
  restore(snapshot: { value: string }): void {
    this.value = snapshot.value;
  }
}
\`\`\`

The memento should be opaque to the caretaker: history stores it, but does not read or edit its fields. Keep the snapshot immutable.

Memento and command overlap: command-based undo reverses an operation, while memento restores a state. A snapshot is simpler when many operations change the same state; commands are better when each action has its own reversal logic.`,
        },
        {
          kind: 'code',
          caption: 'A caretaker that restores the previous draft',
          runnable: true,
          code: `interface Snapshot {
  value: string;
}

class Editor {
  value = '';

  type(text: string): void {
    this.value += text;
  }

  save(): Snapshot {
    return { value: this.value };
  }

  restore(snapshot: Snapshot): void {
    this.value = snapshot.value;
  }
}

class History {
  private snapshots: Snapshot[] = [];

  push(snapshot: Snapshot): void {
    this.snapshots.push(snapshot);
  }

  pop(): Snapshot | undefined {
    return this.snapshots.pop();
  }
}

const editor = new Editor();
const history = new History();

editor.type('Hello');
history.push(editor.save());
editor.type(' world');
console.log(editor.value);

const previous = history.pop();
if (previous) editor.restore(previous);
console.log(editor.value);`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Snapshots have a cost',
          markdown: `Storing every keystroke as a full snapshot can be expensive. Real editors coalesce changes, store diffs, or cap history depth. Choose the strategy that matches the size of the state and the undo experience you need.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Expose internals to undo',
            code: `const oldValue = editor.value;
const oldCursor = editor.cursor;
// Later, restore by assigning public fields everywhere.`,
            note: 'Every caller must know which fields matter, and new fields are easy to miss.',
          },
          good: {
            title: 'An opaque snapshot',
            code: `const snapshot = editor.save();
editor.type('more text');
editor.restore(snapshot);`,
            note: 'The originator owns what a snapshot contains; the caretaker only stores it.',
          },
        },
      ],
      starterCode: `// Save the counter before incrementing, then restore it.
class Counter {
  value = 0;

  increment(): void {
    this.value += 1;
  }

  save(): { value: number } {
    return { value: this.value };
  }

  restore(snapshot: { value: number }): void {
    this.value = snapshot.value;
  }
}

const counter = new Counter();
counter.increment();
const snapshot = counter.save();
counter.increment();
console.log(counter.value);
counter.restore(snapshot);
console.log(counter.value);
`,
      solutionCode: `class Counter {
  value = 0;

  increment(): void {
    this.value += 1;
  }

  save(): { value: number } {
    return { value: this.value };
  }

  restore(snapshot: { value: number }): void {
    this.value = snapshot.value;
  }
}

const counter = new Counter();
counter.increment();
const snapshot = counter.save();
counter.increment();
console.log(counter.value);
counter.restore(snapshot);
console.log(counter.value);`,
    },
    {
      id: 'dp-visitor',
      moduleId: 'design-patterns',
      title: 'Visitor: Add Operations to Stable Types',
      summary:
        'Move a family of operations out of node classes so new operations can be added without editing every node.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Implement double dispatch with accept and visit',
        'Add a new operation without changing node classes',
        'Know the cost of adding a new node type',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **visitor** pattern separates an operation from the object structure it works on. Each node has an \`accept(visitor)\` method; the visitor has one \`visit\` method per node type.

\`\`\`ts
class TextNode {
  accept(visitor: Visitor): string {
    return visitor.visitText(this);
  }
}
\`\`\`

This is **double dispatch**: the node picks the visitor method by its type, and the visitor picks the operation. Adding HTML rendering, word counting, or validation means adding a new visitor — the nodes stay untouched.

The trade-off is asymmetric. Operations are easy to add; **node types are expensive to add**, because every visitor must implement the new method.

TypeScript’s discriminated unions offer a lighter alternative for a closed set of nodes: write a \`switch (node.kind)\` for each operation. Use a visitor when you have many operations and stable types, especially with classes.`,
        },
        {
          kind: 'code',
          caption: 'An HTML visitor over text and image nodes',
          runnable: true,
          code: `interface Visitor {
  visitText(node: TextNode): string;
  visitImage(node: ImageNode): string;
}

interface DocNode {
  accept(visitor: Visitor): string;
}

class TextNode implements DocNode {
  constructor(private text: string) {}

  accept(visitor: Visitor): string {
    return visitor.visitText(this);
  }

  value(): string {
    return this.text;
  }
}

class ImageNode implements DocNode {
  constructor(private alt: string) {}

  accept(visitor: Visitor): string {
    return visitor.visitImage(this);
  }

  value(): string {
    return this.alt;
  }
}

class HtmlVisitor implements Visitor {
  visitText(node: TextNode): string {
    return '<p>' + node.value() + '</p>';
  }

  visitImage(node: ImageNode): string {
    return '<img alt="' + node.value() + '">';
  }
}

const nodes: DocNode[] = [new TextNode('Hi'), new ImageNode('Logo')];
console.log(nodes.map((node) => node.accept(new HtmlVisitor())).join(''));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Visitors are rigid about node types',
          markdown: `Adding an \`EmbedNode\` requires updating the visitor interface and every implementation. That is fine when the node model is stable, but painful when types are still evolving. Prefer a discriminated union switch in that case.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Every operation becomes a node method',
            code: `class TextNode {
  renderHtml(): string { /* ... */ }
  wordCount(): number { /* ... */ }
  validate(): string[] { /* ... */ }
}`,
            note: 'Each new operation edits every node class, mixing concerns across the model.',
          },
          good: {
            title: 'Operations live in visitors',
            code: `class HtmlVisitor implements Visitor {
  visitText(node: TextNode): string { /* ... */ }
  visitImage(node: ImageNode): string { /* ... */ }
}`,
            note: 'A new visitor adds an operation; node classes remain focused on their data.',
          },
        },
      ],
      starterCode: `// Implement visitSquare() so AreaVisitor returns side * side.
interface Visitor {
  visitCircle(radius: number): number;
  visitSquare(side: number): number;
}

class Circle {
  constructor(public radius: number) {}

  accept(visitor: Visitor): number {
    return visitor.visitCircle(this.radius);
  }
}

class Square {
  constructor(public side: number) {}

  accept(visitor: Visitor): number {
    return visitor.visitSquare(this.side);
  }
}

class AreaVisitor implements Visitor {
  visitCircle(radius: number): number {
    return Math.round(Math.PI * radius * radius);
  }

  visitSquare(side: number): number {
    return 0;
  }
}

const shapes = [new Circle(2), new Square(3)];
console.log(shapes.map((shape) => shape.accept(new AreaVisitor())).join(','));
`,
      solutionCode: `interface Visitor {
  visitCircle(radius: number): number;
  visitSquare(side: number): number;
}

class Circle {
  constructor(public radius: number) {}

  accept(visitor: Visitor): number {
    return visitor.visitCircle(this.radius);
  }
}

class Square {
  constructor(public side: number) {}

  accept(visitor: Visitor): number {
    return visitor.visitSquare(this.side);
  }
}

class AreaVisitor implements Visitor {
  visitCircle(radius: number): number {
    return Math.round(Math.PI * radius * radius);
  }

  visitSquare(side: number): number {
    return side * side;
  }
}

const shapes = [new Circle(2), new Square(3)];
console.log(shapes.map((shape) => shape.accept(new AreaVisitor())).join(','));`,
    },
    {
      id: 'dp-iterator',
      moduleId: 'design-patterns',
      title: 'Iterator: Traverse Without Exposing Internals',
      summary:
        'Implement the Iterable protocol so for...of, spread, and destructuring can walk your data lazily.',
      level: 'intermediate',
      minutes: 8,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Implement Symbol.iterator on a custom collection',
        'Use a generator to produce values lazily',
        'Understand why the protocol decouples traversal from storage',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **iterator** pattern gives callers a standard way to walk a collection without exposing how it stores data. JavaScript and TypeScript already define the protocol:

\`\`\`ts
class NumberRange implements Iterable<number> {
  *[Symbol.iterator](): Iterator<number> {
    for (let value = this.start; value <= this.end; value += 1) {
      yield value;
    }
  }
}
\`\`\`

Once a type implements \`Iterable<T>\`, it works with \`for...of\`, spread, \`Array.from\`, and destructuring. A **generator** is the easiest way to implement the protocol: \`yield\` produces values on demand.

Iterators decouple **what you traverse** from **how it is stored**. That means lazy sequences, pagination, and infinite streams can all look like ordinary collections to the consumer.

The trade-off is that an iterator is single-use. Once exhausted, it does not rewind; create a new one (or iterate the iterable again) to restart.`,
        },
        {
          kind: 'code',
          caption: 'A range that works with for...of and spread',
          runnable: true,
          code: `class NumberRange implements Iterable<number> {
  constructor(
    private start: number,
    private end: number,
  ) {}

  *[Symbol.iterator](): Iterator<number> {
    for (let value = this.start; value <= this.end; value += 1) {
      yield value;
    }
  }
}

const range = new NumberRange(2, 5);
console.log([...range].join(','));

for (const value of range) {
  console.log('value', value);
}`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Generators are iterators',
          markdown: `A generator function returns an iterator and implements the protocol automatically. Reach for \`function*\` or \`*[Symbol.iterator]()\` before hand-writing a \`next()\` object unless you need custom control flow.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Callers know the storage layout',
            code: `for (let i = 0; i < collection.items.length; i += 1) {
  const item = collection.items[i];
  // Callers depend on an array field named items.
}`,
            note: 'Changing the internal storage breaks every traversal site.',
          },
          good: {
            title: 'Traverse the protocol',
            code: `for (const item of collection) {
  // Works for arrays, trees, generators, and remote pages.
}`,
            note: 'The collection chooses how to produce values; callers only consume them.',
          },
        },
      ],
      starterCode: `// Make Countdown yield 3, 2, 1.
class Countdown implements Iterable<number> {
  constructor(private from: number) {}

  *[Symbol.iterator](): Iterator<number> {
    yield this.from;
  }
}

console.log([...new Countdown(3)].join(','));
`,
      solutionCode: `class Countdown implements Iterable<number> {
  constructor(private from: number) {}

  *[Symbol.iterator](): Iterator<number> {
    for (let value = this.from; value >= 1; value -= 1) {
      yield value;
    }
  }
}

console.log([...new Countdown(3)].join(','));`,
    },
    {
      id: 'dp-state',
      moduleId: 'design-patterns',
      title: 'State: Behaviour That Changes With Mode',
      summary:
        'Replace mode flags and sprawling switches with state objects that own their behaviour and transitions.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Model a finite state machine with state objects',
        'Move transition logic out of the context class',
        'Distinguish state from strategy',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **state** pattern lets an object change its behaviour when its internal state changes. Each state becomes an object that knows what it can do and which state comes next.

\`\`\`ts
interface TrafficState {
  next(): TrafficState;
  color(): string;
}
\`\`\`

A traffic light delegates \`color()\` to its current state. Calling \`change()\` asks the state for its successor. Adding a flashing mode means adding a state class, not editing every method with another \`if\`.

State is often confused with **strategy**. Both delegate to an object, but the intent differs:

- A strategy is chosen **from outside** and usually does not know about other strategies.
- A state is part of a machine, knows its **transitions**, and may switch itself.

Keep transitions explicit. A state object that silently jumps to an impossible mode turns a clear machine into a hidden graph.`,
        },
        {
          kind: 'code',
          caption: 'A traffic light as a small state machine',
          runnable: true,
          code: `interface TrafficState {
  next(): TrafficState;
  color(): string;
}

class Red implements TrafficState {
  next(): TrafficState {
    return new Green();
  }
  color(): string {
    return 'red';
  }
}

class Green implements TrafficState {
  next(): TrafficState {
    return new Yellow();
  }
  color(): string {
    return 'green';
  }
}

class Yellow implements TrafficState {
  next(): TrafficState {
    return new Red();
  }
  color(): string {
    return 'yellow';
  }
}

class TrafficLight {
  constructor(private state: TrafficState = new Red()) {}

  change(): void {
    this.state = this.state.next();
  }

  color(): string {
    return this.state.color();
  }
}

const light = new TrafficLight();
console.log(light.color());
light.change();
console.log(light.color());
light.change();
console.log(light.color());
light.change();
console.log(light.color());`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Guard invalid transitions',
          markdown: `If a state must not move to another, make that impossible in the type or throw a clear error. Silent fallbacks hide bugs until production traffic finds them.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Boolean flags everywhere',
            code: `let isPaid = false;
let isShipped = false;

function label() {
  if (isShipped) return 'shipped';
  if (isPaid) return 'paid';
  return 'pending';
}`,
            note: 'Flags allow impossible combinations and every method repeats the same conditional.',
          },
          good: {
            title: 'One state object at a time',
            code: `class Order {
  constructor(private state: OrderState = new Pending()) {}
  pay() { this.state = this.state.pay(); }
  label() { return this.state.label(); }
}`,
            note: 'Valid modes are explicit, and transitions live with the state that owns them.',
          },
        },
      ],
      starterCode: `// Make Draft.next() move the document to Published.
interface State {
  next(): State;
  label(): string;
}

class Draft implements State {
  next(): State {
    return this;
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

class Document {
  constructor(private state: State = new Draft()) {}

  publish(): void {
    this.state = this.state.next();
  }

  status(): string {
    return this.state.label();
  }
}

const doc = new Document();
doc.publish();
console.log(doc.status());
`,
      solutionCode: `interface State {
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

class Document {
  constructor(private state: State = new Draft()) {}

  publish(): void {
    this.state = this.state.next();
  }

  status(): string {
    return this.state.label();
  }
}

const doc = new Document();
doc.publish();
console.log(doc.status());`,
    },
    {
      id: 'dp-interpreter',
      moduleId: 'design-patterns',
      title: 'Interpreter: Evaluate a Small Grammar',
      summary:
        'Represent a tiny language as composable expression objects, then evaluate the tree recursively.',
      level: 'advanced',
      minutes: 10,
      quizId: 'quiz-design-patterns',
      objectives: [
        'Model terminal and non-terminal expressions',
        'Evaluate an abstract syntax tree recursively',
        'Know when an interpreter is the wrong tool',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `The **interpreter** pattern represents a small language as an object tree. Each node knows how to evaluate itself, and composite nodes delegate to their children.

\`\`\`ts
interface Expr {
  evaluate(): number;
}
\`\`\`

\`Num\` is a **terminal** expression. \`Add\` and \`Multiply\` are **non-terminal**: they hold child expressions and combine their results.

\`\`\`ts
const tree: Expr = new Add(new Num(2), new Multiply(new Num(3), new Num(4)));
tree.evaluate(); // 14
\`\`\`

This is a clean fit for small, stable DSLs: pricing rules, filters, query fragments, or simple configuration expressions. It is not a parser or a general-purpose language runtime. If the grammar grows complex, reach for a real parser and a dedicated evaluator instead of a deep class tree.`,
        },
        {
          kind: 'code',
          caption: 'An expression tree that evaluates to 14',
          runnable: true,
          code: `interface Expr {
  evaluate(): number;
}

class Num implements Expr {
  constructor(private value: number) {}

  evaluate(): number {
    return this.value;
  }
}

class Add implements Expr {
  constructor(
    private left: Expr,
    private right: Expr,
  ) {}

  evaluate(): number {
    return this.left.evaluate() + this.right.evaluate();
  }
}

class Multiply implements Expr {
  constructor(
    private left: Expr,
    private right: Expr,
  ) {}

  evaluate(): number {
    return this.left.evaluate() * this.right.evaluate();
  }
}

const tree: Expr = new Add(new Num(2), new Multiply(new Num(3), new Num(4)));
console.log(tree.evaluate());`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Grammar complexity compounds',
          markdown: `Every new rule is a new node class and a new evaluation path. That is manageable for a dozen rules and painful for a real language. Keep the grammar small, or move parsing and evaluation into a dedicated module.`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Hard-coded rule handling',
            code: `if (input.startsWith('add')) {
  return left + right;
} else if (input.startsWith('multiply')) {
  return left * right;
}`,
            note: 'Parsing and evaluation are tangled; combining rules requires ad-hoc special cases.',
          },
          good: {
            title: 'Composable expression nodes',
            code: `const tree: Expr = new Add(
  new Num(2),
  new Multiply(new Num(3), new Num(4)),
);
const result = tree.evaluate();`,
            note: 'Each node owns one rule, and trees compose without touching the evaluator.',
          },
        },
      ],
      starterCode: `// Implement Subtract so evaluate() returns left - right.
interface Expr {
  evaluate(): number;
}

class Num implements Expr {
  constructor(private value: number) {}

  evaluate(): number {
    return this.value;
  }
}

class Subtract implements Expr {
  constructor(
    private left: Expr,
    private right: Expr,
  ) {}

  evaluate(): number {
    return 0;
  }
}

console.log(new Subtract(new Num(10), new Num(4)).evaluate());
`,
      solutionCode: `interface Expr {
  evaluate(): number;
}

class Num implements Expr {
  constructor(private value: number) {}

  evaluate(): number {
    return this.value;
  }
}

class Subtract implements Expr {
  constructor(
    private left: Expr,
    private right: Expr,
  ) {}

  evaluate(): number {
    return this.left.evaluate() - this.right.evaluate();
  }
}

console.log(new Subtract(new Num(10), new Num(4)).evaluate());`,
    },
  ],
};
