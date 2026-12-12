import { transpileTypeScript } from '@/lib/runner/transpile';

export type Emit = (stream: 'stdout' | 'stderr', text: string) => void;

export function serialize(value: unknown, seen = new WeakSet<object>()): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'bigint') return `${value}n`;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (typeof value === 'function') return `[Function ${value.name || 'anonymous'}]`;
  if (typeof value === 'symbol') return value.toString();
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  if (value instanceof Promise) return 'Promise { <pending> }';
  if (typeof value === 'object') {
    if (seen.has(value)) return '[Circular]';
    seen.add(value);
    if (value instanceof Map) {
      return `Map(${value.size}) ${JSON.stringify(Array.from(value.entries()))}`;
    }
    if (value instanceof Set) {
      return `Set(${value.size}) ${JSON.stringify(Array.from(value.values()))}`;
    }
    try {
      const json = JSON.stringify(
        value,
        (_key, nested) => (typeof nested === 'bigint' ? `${nested}n` : nested),
        2,
      );
      return json ?? String(value);
    } catch {
      return Object.prototype.toString.call(value);
    }
  }
  return String(value);
}

export function formatError(error: unknown): string {
  if (error instanceof Error) {
    return `${error.name}: ${error.message}${error.stack ? `\n${error.stack}` : ''}`;
  }
  return `Error: ${serialize(error)}`;
}

export function createConsoleShim(emit: Emit): Console {
  const log = (stream: 'stdout' | 'stderr') => {
    return (...args: unknown[]) => emit(stream, args.map((arg) => serialize(arg)).join(' '));
  };
  const shim = {
    log: log('stdout'),
    info: log('stdout'),
    debug: log('stdout'),
    dir: log('stdout'),
    table: log('stdout'),
    warn: log('stderr'),
    error: log('stderr'),
    trace: log('stderr'),
    group: log('stdout'),
    groupCollapsed: log('stdout'),
    groupEnd: () => undefined,
    time: () => undefined,
    timeEnd: () => undefined,
    assert: (condition: unknown, ...args: unknown[]) => {
      if (!condition) emit('stderr', ['Assertion failed:', ...args].map((item) => serialize(item)).join(' '));
    },
  };
  return shim as unknown as Console;
}

export interface ExecutionResult {
  durationMs: number;
  succeeded: boolean;
}

/**
 * Transpile and execute a TypeScript snippet synchronously, streaming console
 * output and errors through `emit`. Async continuations (timeouts, promises)
 * may emit after this function returns.
 */
export function executeSnippet(source: string, emit: Emit): ExecutionResult {
  const startedAt = performance.now();
  const { ok, js, diagnostics } = transpileTypeScript(source);

  if (!ok) {
    for (const diagnostic of diagnostics) {
      const location =
        diagnostic.line !== undefined ? ` (line ${diagnostic.line}:${diagnostic.column ?? 1})` : '';
      emit('stderr', `SyntaxError: ${diagnostic.message}${location}`);
    }
    return { durationMs: performance.now() - startedAt, succeeded: false };
  }

  try {
    const runnable = new Function('console', `"use strict";\n${js}\n`);
    runnable(createConsoleShim(emit));
    return { durationMs: performance.now() - startedAt, succeeded: true };
  } catch (error) {
    emit('stderr', formatError(error));
    return { durationMs: performance.now() - startedAt, succeeded: false };
  }
}
