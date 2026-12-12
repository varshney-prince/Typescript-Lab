import { describe, expect, it } from 'vitest';
import { executeSnippet } from '@/lib/runner/execute';

function run(source: string) {
  const out: { stream: 'stdout' | 'stderr'; text: string }[] = [];
  const result = executeSnippet(source, (stream, text) => out.push({ stream, text }));
  return { out, result };
}

describe('executeSnippet', () => {
  it('captures console.log output', () => {
    const { out, result } = run(`const greeting: string = 'hi';
console.log(greeting);
console.log(1 + 1, true);`);

    expect(result.succeeded).toBe(true);
    expect(out).toEqual([
      { stream: 'stdout', text: 'hi' },
      { stream: 'stdout', text: '2 true' },
    ]);
  });

  it('serialises objects and arrays like a console would', () => {
    const { out } = run(`console.log({ a: 1 });
console.log([1, 2, 3]);`);
    expect(out[0].text).toContain('"a"');
    expect(out[1].text).toContain('1');
  });

  it('captures runtime errors as stderr', () => {
    const { out, result } = run(`const value: null = null;
console.log((value as any).forEach());`);

    expect(result.succeeded).toBe(false);
    expect(out.some((line) => line.stream === 'stderr')).toBe(true);
    expect(out.find((line) => line.stream === 'stderr')?.text).toMatch(/TypeError/);
  });

  it('reports syntax errors without executing', () => {
    const { out, result } = run('const broken = {;');
    expect(result.succeeded).toBe(false);
    expect(out[0]).toEqual({
      stream: 'stderr',
      text: expect.stringContaining('SyntaxError'),
    });
  });

  it('routes console.error and console.warn to stderr', () => {
    const { out } = run(`console.warn('careful');
console.error('boom');`);
    expect(out).toEqual([
      { stream: 'stderr', text: 'careful' },
      { stream: 'stderr', text: 'boom' },
    ]);
  });
});
