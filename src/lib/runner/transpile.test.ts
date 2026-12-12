import { describe, expect, it } from 'vitest';
import { transpileTypeScript } from '@/lib/runner/transpile';

describe('transpileTypeScript', () => {
  it('strips TypeScript type annotations', () => {
    const result = transpileTypeScript(`const value: number = 41;
function add(a: number, b: number): number {
  return a + b;
}
console.log(add(value, 1));`);

    expect(result.ok).toBe(true);
    expect(result.js).not.toContain(': number');
    expect(result.js).not.toContain(': string');
    expect(result.js).toContain('const value = 41');
  });

  it('reports a diagnostic for code that cannot be parsed', () => {
    const result = transpileTypeScript('const broken = {;');
    expect(result.ok).toBe(false);
    expect(result.diagnostics.length).toBeGreaterThan(0);
  });

  it('supports modern syntax such as optional chaining and nullish coalescing', () => {
    const result = transpileTypeScript(`const obj: { a?: { b?: number } } = {};
const value = obj.a?.b ?? 0;
console.log(value);`);

    expect(result.ok).toBe(true);
    expect(result.js).toContain('?.');
    expect(result.js).toContain('??');
  });
});
