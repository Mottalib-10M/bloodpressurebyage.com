/** The plain-language verdict of the checker says what the seven guidelines say (naive testers, 2026-12-13). */
import { describe, expect, it } from 'vitest';
import { getTool } from '../src/lib/tool-specs';
import { classifyAll } from '../src/lib/engine/bp';

const run = (s: number, d: number, lang: 'en' | 'es' | 'fr' | 'de' = 'en') => getTool('bp', {}, lang).run({ s, d, age: 45, sex: 'f' });
describe('verdict in plain words', () => {
  it('a partial hypertension verdict is always the American guideline alone', () => {
    for (let s = 90; s < 180; s++) for (let d = 50; d < Math.min(s, 120); d++) {
      const htn = classifyAll(s, d).filter((r) => r.cat.level >= 3).map((r) => r.id);
      if (htn.length && htn.length < 7) expect(htn, `${s}/${d}`).toEqual(['accaha']);
    }
  });
  it.each([[152, 84, 'High'], [138, 88, 'Between normal and high'], [128, 78, 'Not high, just above normal'], [112, 66, 'Normal'], [88, 56, 'Low'], [186, 100, 'Very high']])('%i/%i → %s', (s, d, v) => expect(run(s, d).value).toBe(v));
  it('says which number is too high, and sends to emergency services only with symptoms', () => {
    expect(run(152, 84).sub).toContain('top number (152)'); expect(run(130, 94).sub).toContain('bottom number (94)');
    for (const l of ['en', 'es', 'fr', 'de'] as const) expect(run(186, 100, l).alert).toBeTruthy();
  });
});
