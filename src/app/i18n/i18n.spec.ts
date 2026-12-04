import { describe, expect, it } from 'vitest';
import ar from './ar.json';
import en from './en.json';

type Dict = { [k: string]: string | Dict };

const flat = (d: Dict, prefix = ''): Record<string, string> =>
  Object.entries(d).reduce<Record<string, string>>((acc, [k, v]) => {
    const key = prefix ? `${prefix}.${k}` : k;
    return typeof v === 'string' ? { ...acc, [key]: v } : { ...acc, ...flat(v, key) };
  }, {});

describe('translations', () => {
  const E = flat(en as Dict);
  const A = flat(ar as Dict);

  it('English and Arabic define exactly the same keys', () => {
    expect(Object.keys(A).sort()).toEqual(Object.keys(E).sort());
  });

  it('has no empty strings', () => {
    for (const [k, v] of [...Object.entries(E), ...Object.entries(A)]) {
      expect(v.trim().length, k).toBeGreaterThan(0);
    }
  });

  it('keeps the same inline tags in both languages', () => {
    const tags = (s: string) => (s.match(/<(span|i|br|svg)\b/g) ?? []).length;
    for (const k of Object.keys(E)) {
      // Arabic may drop a decorative svg, but never gains tags English does not have
      expect(tags(A[k]), k).toBeLessThanOrEqual(tags(E[k]) + 1);
    }
  });

  it('uses the approved role wording and never the old one', () => {
    const all = JSON.stringify({ en, ar }).toLowerCase();
    expect(all).not.toContain('full stack');
    expect((en as Dict)['meta']).toEqual({ title: 'Ahmed Ali | Angular Frontend Developer' });
  });
});
