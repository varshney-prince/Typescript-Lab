import type { Module } from '@/content/types';

export const classesOop: Module = {
  id: 'classes-oop',
  title: 'Classes & OOP',
  tagline: 'Blueprints for objects',
  description:
    'Model behaviour with classes: constructors, access modifiers, inheritance, abstract contracts, accessors, static members, the `this` type and decorators. Learn when object-oriented TypeScript pays off.',
  icon: 'component',
  accent: 'orange',
  lessons: [
    {
      id: 'class-basics',
      moduleId: 'classes-oop',
      title: 'Classes & Constructors',
      summary:
        'Declare fields and methods, initialise them in a constructor, and use parameter properties to cut boilerplate.',
      level: 'beginner',
      minutes: 9,
      quizId: 'quiz-classes-oop',
      objectives: [
        'Declare a class with fields, constructor and methods',
        'Use readonly fields safely',
        'Collapse boilerplate with parameter properties',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A class bundles data (fields) and behaviour (methods). Fields are declared up front and the **constructor** initialises them:

\`\`\`ts
class User {
  name: string;
  readonly id: number;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  greet(): string {
    return 'Hi, ' + this.name;
  }
}
\`\`\`

A \`readonly\` field can be assigned in the constructor, then never again.`,
        },
        {
          kind: 'code',
          caption: 'A class with a constructor and a method',
          runnable: true,
          code: `class User {
  name: string;
  readonly id: number;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  greet(): string {
    return 'Hi, ' + this.name;
  }
}

const ada = new User(1, 'Ada');
console.log(ada.greet());
console.log(ada.id);`,
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'Parameter properties',
          markdown: `Prefix a constructor parameter with \`public\`, \`private\`, \`protected\` or \`readonly\` and TypeScript declares and assigns the field for you:

\`\`\`ts
class User {
  constructor(
    public name: string,
    private readonly id: number,
  ) {}
}
\`\`\``,
        },
        {
          kind: 'compare',
          bad: {
            title: 'Forgetting to initialise',
            code: `class Account {
  owner: string; // ✗ never assigned
}

// strictPropertyInitialization flags this`,
          },
          good: {
            title: 'Initialise in the constructor',
            code: `class Account {
  constructor(public owner: string) {}
}

new Account('Ada');`,
          },
        },
      ],
      starterCode: `// Add a constructor and a describe() method.
class Book {
  // your code here
}

const book = new Book('TS Handbook', 320);
console.log(book.describe());
`,
      solutionCode: `class Book {
  constructor(
    public title: string,
    public pages: number,
  ) {}

  describe(): string {
    return this.title + ' (' + this.pages + ' pages)';
  }
}

const book = new Book('TS Handbook', 320);
console.log(book.describe());`,
    },
    {
      id: 'access-modifiers',
      moduleId: 'classes-oop',
      title: 'Access Modifiers & readonly',
      summary:
        'Control who can touch a member with public, private and protected, and protect invariants with readonly fields.',
      level: 'intermediate',
      minutes: 10,
      quizId: 'quiz-classes-oop',
      objectives: [
        'Distinguish public, private and protected members',
        'Hide internal state behind methods',
        'Know when readonly and #private help',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `Members are \`public\` by default. Mark them \`private\` to keep state internal and expose behaviour through methods instead:

| Modifier | Accessible from |
| --- | --- |
| \`public\` | anywhere |
| \`protected\` | the class and its subclasses |
| \`private\` | the declaring class only |

Access modifiers are a **compile-time** contract. At runtime the field is still present, so untrusted code could read it.`,
        },
        {
          kind: 'infographic',
          id: 'classes-oop',
        },
        {
          kind: 'code',
          caption: 'Protecting an invariant',
          runnable: true,
          code: `class BankAccount {
  private balance = 0;

  constructor(public readonly owner: string) {}

  deposit(amount: number): void {
    if (amount <= 0) throw new Error('Amount must be positive');
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const account = new BankAccount('Ada');
account.deposit(100);
account.deposit(50);
console.log(account.owner);
console.log(account.getBalance());
// account.balance; // ✗ private`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'private is not security',
          markdown: `\`private\` disappears after compilation. For true runtime privacy use ECMAScript **#private fields** (\`#balance\`), which JavaScript itself enforces and which cannot be reached with bracket access.`,
        },
      ],
      starterCode: `// Add a private balance, a deposit method and a getBalance method.
class PiggyBank {
  // your code here
}

const bank = new PiggyBank();
bank.deposit(25);
console.log(bank.getBalance());
`,
      solutionCode: `class PiggyBank {
  private balance = 0;

  deposit(amount: number): void {
    if (amount <= 0) throw new Error('Amount must be positive');
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const bank = new PiggyBank();
bank.deposit(25);
console.log(bank.getBalance());`,
    },
    {
      id: 'inheritance-abstract',
      moduleId: 'classes-oop',
      title: 'Inheritance & Abstract Classes',
      summary:
        'Share behaviour with extends and super, then define contracts that subclasses must fulfil with abstract members.',
      level: 'intermediate',
      minutes: 11,
      quizId: 'quiz-classes-oop',
      objectives: [
        'Extend a base class and call super',
        'Override methods deliberately',
        'Declare abstract classes and abstract methods',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `\`extends\` creates a subclass that inherits members. Call \`super(...)\` before using \`this\`:

\`\`\`ts
class Animal {
  constructor(public name: string) {}

  speak(): string {
    return '...';
  }
}

class Dog extends Animal {
  speak(): string {
    return 'Woof!';
  }
}
\`\`\`

Add the \`override\` keyword (with \`noImplicitOverride\`) to make accidental overrides explicit.`,
        },
        {
          kind: 'prose',
          markdown: `An **abstract class** cannot be instantiated. It can declare abstract members that subclasses must implement, while still sharing real code:

\`\`\`ts
abstract class Shape {
  abstract area(): number;
}
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'An abstract base class with concrete subclasses',
          runnable: true,
          code: `abstract class Shape {
  constructor(public readonly name: string) {}

  abstract area(): number;

  describe(): string {
    return this.name + ' has area ' + this.area().toFixed(2);
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super('Circle');
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(private width: number, private height: number) {
    super('Rectangle');
  }

  area(): number {
    return this.width * this.height;
  }
}

const shapes: Shape[] = [new Circle(2), new Rectangle(3, 4)];
for (const shape of shapes) console.log(shape.describe());`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Favour composition when inheritance grows deep',
          markdown: `Inheritance is a tight coupling. When a hierarchy gets three or four levels deep, prefer small objects that are **composed** together instead of subclasses.`,
        },
      ],
      starterCode: `// Make Animal abstract and let Dog provide its own speak().
class Animal {
  constructor(public name: string) {}

  speak(): string {
    return '...';
  }
}

class Dog extends Animal {}

console.log(new Dog('Rex').speak());
`,
      solutionCode: `abstract class Animal {
  constructor(public name: string) {}

  abstract speak(): string;
}

class Dog extends Animal {
  speak(): string {
    return 'Woof!';
  }
}

console.log(new Dog('Rex').speak());`,
    },
    {
      id: 'implements-polymorphism',
      moduleId: 'classes-oop',
      title: 'Implements & Polymorphism',
      summary:
        'Program against interfaces so different classes can be swapped at the call site without changing callers.',
      level: 'intermediate',
      minutes: 9,
      quizId: 'quiz-classes-oop',
      objectives: [
        'Implement an interface in a class',
        'Understand structural compatibility',
        'Use polymorphic functions that accept any implementation',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `\`implements\` checks that a class satisfies an interface, but does **not** inherit any implementation:

\`\`\`ts
interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(message);
  }
}
\`\`\`

Any class that has the right shape can be passed where the interface is expected. This is **structural typing** in action.`,
        },
        {
          kind: 'code',
          caption: 'Polymorphism through a shared interface',
          runnable: true,
          code: `interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log('[console] ' + message);
  }
}

class PrefixLogger implements Logger {
  constructor(private prefix: string) {}

  log(message: string): void {
    console.log(this.prefix + message);
  }
}

function deploy(logger: Logger): void {
  logger.log('deploying...');
  logger.log('done');
}

deploy(new ConsoleLogger());
deploy(new PrefixLogger('[ci] '));`,
        },
        {
          kind: 'compare',
          bad: {
            title: 'implements with the wrong shape',
            code: `interface Closeable {
  close(): void;
}

class File implements Closeable {
  close(reason: string): void {} // ✗ signature differs
}`,
          },
          good: {
            title: 'Matching the contract',
            code: `interface Closeable {
  close(): void;
}

class File implements Closeable {
  close(): void {}
}`,
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: 'implements vs extends',
          markdown: `\`extends\` inherits code and requires \`super\`. \`implements\` only checks the shape — a class can implement many interfaces at once.`,
        },
      ],
      starterCode: `// Implement PaymentMethod so pay() returns a confirmation string.
interface PaymentMethod {
  pay(amount: number): string;
}

class CardPayment implements PaymentMethod {
  // your code here
}

console.log(new CardPayment().pay(42));
`,
      solutionCode: `interface PaymentMethod {
  pay(amount: number): string;
}

class CardPayment implements PaymentMethod {
  pay(amount: number): string {
    return 'Charged $' + amount + ' to card';
  }
}

console.log(new CardPayment().pay(42));`,
    },
    {
      id: 'accessors-static-this',
      moduleId: 'classes-oop',
      title: 'Accessors, Statics & `this` Types',
      summary:
        'Use getters and setters to guard fields, share values with static members, and keep fluent chains type-safe with the this type.',
      level: 'intermediate',
      minutes: 10,
      quizId: 'quiz-classes-oop',
      objectives: [
        'Expose a field through get and set accessors',
        'Share class-level values with static members',
        'Use the this return type to keep subclass chains typed',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `**Accessors** let a property look like a field while running code on read or write. A \`get\` accessor computes a value; a \`set\` accessor validates before storing it:

\`\`\`ts
class Circle {
  #radius: number;
  constructor(radius: number) {
    this.#radius = radius;
  }
  get radius(): number {
    return this.#radius;
  }
  set radius(value: number) {
    if (value < 0) throw new Error('radius must be positive');
    this.#radius = value;
  }
}
\`\`\`

A getter and setter with the same name share one property. The setter's parameter type should match the getter's return type.

\`static\` members belong to the class itself, not to instances. Use them for constants and factories: \`Circle.PI\`, \`User.fromJSON()\`.`,
        },
        {
          kind: 'code',
          caption: 'Getters, setters and a static constant',
          runnable: true,
          code: `class Circle {
  static readonly PI = Math.PI;
  #radius: number;

  constructor(radius: number) {
    this.#radius = radius;
  }

  get radius(): number {
    return this.#radius;
  }

  set radius(value: number) {
    if (value < 0) throw new Error('radius must be positive');
    this.#radius = value;
  }

  get area(): number {
    return Circle.PI * this.#radius ** 2;
  }
}

const circle = new Circle(2);
console.log(circle.radius);
console.log(circle.area.toFixed(2));
circle.radius = 3;
console.log(circle.radius);`,
        },
        {
          kind: 'prose',
          markdown: `The special **\`this\` type** means "the type of the current instance". Returning \`this\` from a method preserves the *subclass* type through a fluent chain — unlike returning the base class, which would lose subclass-only methods.`,
        },
        {
          kind: 'code',
          caption: 'this keeps subclass methods available in a chain',
          runnable: true,
          code: `class QueryBuilder {
  protected parts: string[] = [];

  where(clause: string): this {
    this.parts.push(clause);
    return this;
  }

  build(): string {
    return this.parts.join(' AND ');
  }
}

class UserQuery extends QueryBuilder {
  activeOnly(): this {
    return this.where('active = true');
  }
}

const query = new UserQuery().where('role = admin').activeOnly();
console.log(query.build());`,
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'this parameter vs this return type',
          markdown: `A \`this: SomeType\` **parameter** is different from a \`this\` **return type**. The parameter declares which receiver a function expects, while returning \`this\` keeps the instance type flowing through a chain. Accessor pairs must agree: \`get value(): number\` pairs with \`set value(next: number)\`.`,
        },
      ],
      starterCode: `// Add an area getter that returns side * side.
class Square {
  static unit = 'cm';

  constructor(public side: number) {}

  // add get area() here
}

const square = new Square(4);
console.log(Square.unit, square.side);
`,
      solutionCode: `class Square {
  static unit = 'cm';

  constructor(public side: number) {}

  get area(): number {
    return this.side * this.side;
  }
}

const square = new Square(4);
console.log(Square.unit, square.side, square.area);`,
    },
    {
      id: 'decorators',
      moduleId: 'classes-oop',
      title: 'Decorators',
      summary:
        'Reuse behaviour across classes and members with decorators, using the modern TypeScript 5 standard syntax.',
      level: 'advanced',
      minutes: 9,
      quizId: 'quiz-classes-oop',
      objectives: [
        'Explain what a decorator runs on and when',
        'Write a method decorator with a context parameter',
        'Know the difference between standard and legacy decorators',
      ],
      sections: [
        {
          kind: 'prose',
          markdown: `A **decorator** is a function that runs when a class, method, accessor, field or parameter is defined. It can observe or replace the decorated thing without changing the class body. TypeScript 5 ships the **standard** decorator proposal; enable legacy decorators with \`experimentalDecorators\` and \`emitDecoratorMetadata\` (the Angular/NestJS style).

A method decorator receives the method and a \`context\` object with \`kind\`, \`name\` and \`private\`/\`static\` flags:

\`\`\`ts
function logged<T extends (...args: never[]) => unknown>(
  method: T,
  context: ClassMethodDecoratorContext,
): T {
  return function (this: unknown, ...args: Parameters<T>) {
    console.log('Calling ' + String(context.name));
    return method.apply(this, args);
  } as T;
}
\`\`\``,
        },
        {
          kind: 'code',
          caption: 'Applying a method decorator',
          code: `class Greeter {
  @logged
  greet(name: string): string {
    return 'Hello, ' + name;
  }
}

const greeter = new Greeter();
console.log(greeter.greet('Ada')); // logs then returns 'Hello, Ada'`,
        },
        {
          kind: 'code',
          caption: 'A field decorator can add behaviour to a value',
          code: `function clamped(min: number, max: number) {
  return function (value: number) {
    return Math.min(max, Math.max(min, value));
  };
}

class Settings {
  @clamped(0, 100)
  volume = 120;
}

// With standard decorators the return value replaces the field initialiser,
// so volume is clamped to 100.`,
        },
        {
          kind: 'code',
          caption: 'Decorators are just higher-order functions',
          runnable: true,
          code: `type Method = (name: string) => string;

function logged(method: Method): Method {
  return (name) => {
    console.log('Calling method');
    return method(name);
  };
}

const greet = logged((name) => 'Hello, ' + name);
console.log(greet('Ada'));`,
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Standard vs legacy',
          markdown: `Standard decorators (no flag) and legacy decorators (\`experimentalDecorators\`) have **different** signatures and behaviour. Do not mix them in one project. Decorators also run at definition time, so keep them free of expensive or surprising side effects.`,
        },
      ],
      starterCode: `// Wrap the method so it logs before calling the original.
type Method = (name: string) => string;

function logged(method: Method): Method {
  // your wrapper here
  return method;
}

const greet = logged((name) => 'Hello, ' + name);
console.log(greet('Ada'));
`,
      solutionCode: `type Method = (name: string) => string;

function logged(method: Method): Method {
  return (name) => {
    console.log('Calling method');
    return method(name);
  };
}

const greet = logged((name) => 'Hello, ' + name);
console.log(greet('Ada'));`,
    },
  ],
};
