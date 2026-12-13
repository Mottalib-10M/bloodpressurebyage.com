/**
 * Engine tests: every boundary of every guideline, one mmHg under and exactly on it, for each number; the published
 * category tables written out as cases (source in the comment); children (AAP 2017), pregnancy, orthostatic drop.
 */
import { describe, expect, it } from 'vitest';
import { classify, classifyAll, GUIDELINES, lowFlags, orthostatic, pulsePressure, meanArterial, valid, meansFor, ADULT_MEANS } from '../src/lib/engine/bp';
import { childCategory, childValues, AAP_ADULT_AGE } from '../src/lib/engine/child';
import { pregnancy } from '../src/lib/engine/pregnancy';
import { getTool, TOOL_KINDS } from '../src/lib/tool-specs';
import { catName, GUIDELINE_NAME } from '../src/i18n/bp';
import P from '../src/data/params-2026.json';

const key = (id: string, s: number, d: number, home = false) => classify(id, s, d, { home }).cat.key;

describe('boundaries, every guideline, office and home', () => {
  for (const g of GUIDELINES) for (const home of [false, true]) {
    const cats = home ? g.home : g.cats;
    if (!cats) continue;
    it(`${g.id}${home ? ' (home)' : ''}: each lower bound is reached on it and not one mmHg under`, () => {
      cats.forEach((c, i) => {
        if (i === 0) return;
        const gt = c.op === 'gt';
        if (c.s !== null) {
          // systolic alone, diastolic kept at the bottom
          expect(classify(g.id, gt ? c.s + 1 : c.s, 40, { home }).index, `${c.key} s=${c.s}`).toBeGreaterThanOrEqual(i);
          expect(classify(g.id, gt ? c.s : c.s - 1, 40, { home }).index, `${c.key} s under`).toBeLessThan(i);
        }
        if (c.d !== null) {
          expect(classify(g.id, 250, gt ? c.d + 1 : c.d, { home }).index, `${c.key} d=${c.d}`).toBeGreaterThanOrEqual(i);
          expect(classify(g.id, 90, gt ? c.d + 1 : c.d, { home }).index, `${c.key} d alone`).toBeGreaterThanOrEqual(i);
          expect(classify(g.id, 90, gt ? c.d : c.d - 1, { home }).index, `${c.key} d under`).toBeLessThan(i);
        }
      });
    });
    it(`${g.id}${home ? ' (home)' : ''}: bounds increase and every category has a name in four languages`, () => {
      let ls = -1, ld = -1;
      for (const c of cats) {
        if (c.s !== null) { expect(c.s).toBeGreaterThan(ls); ls = c.s; }
        if (c.d !== null) { expect(c.d).toBeGreaterThan(ld); ld = c.d; }
        for (const l of ['en', 'es', 'fr', 'de'] as const) expect(catName(g.id, c.key, l)).toBeTruthy();
      }
      expect(GUIDELINE_NAME[g.id]).toBeTruthy();
    });
  }
  it('the higher category of the two numbers applies', () => {
    expect(key('esh2023', 118, 92)).toBe('grade1');
    expect(key('accaha', 118, 84)).toBe('stage1');
    expect(key('nice', 182, 70)).toBe('severe');
  });
});

describe('published category tables', () => {
  it('ESC 2024 office: non-elevated < 120/70, elevated 120-139 / 70-89, hypertension >= 140/90', () => {
    expect(key('esc2024', 119, 69)).toBe('nonelevated');
    expect(key('esc2024', 119, 70)).toBe('elevated');
    expect(key('esc2024', 120, 60)).toBe('elevated');
    expect(key('esc2024', 139, 89)).toBe('elevated');
    expect(key('esc2024', 140, 70)).toBe('hypertension');
    expect(key('esc2024', 130, 90)).toBe('hypertension');
  });
  it('ESH 2023: optimal, normal, high-normal, grades 1-3, isolated systolic', () => {
    expect(key('esh2023', 119, 79)).toBe('optimal');
    expect(key('esh2023', 120, 79)).toBe('normal');
    expect(key('esh2023', 129, 84)).toBe('normal');
    expect(key('esh2023', 130, 84)).toBe('highnormal');
    expect(key('esh2023', 125, 85)).toBe('highnormal');
    expect(key('esh2023', 140, 70)).toBe('grade1');
    expect(classify('esh2023', 150, 80).isolatedSystolic).toBe(true);
    expect(key('esh2023', 160, 99)).toBe('grade2');
    expect(key('esh2023', 179, 109)).toBe('grade2');
    expect(key('esh2023', 180, 80)).toBe('grade3');
    expect(key('esh2023', 150, 110)).toBe('grade3');
  });
  it('AHA/ACC 2025: elevated is systolic only, stage 1 from 130/80, stage 2 from 140/90', () => {
    expect(key('accaha', 119, 79)).toBe('normal');
    expect(key('accaha', 125, 79)).toBe('elevated');
    expect(key('accaha', 115, 80)).toBe('stage1');
    expect(key('accaha', 130, 70)).toBe('stage1');
    expect(key('accaha', 139, 89)).toBe('stage1');
    expect(key('accaha', 140, 89)).toBe('stage2');
    expect(key('accaha', 120, 90)).toBe('stage2');
  });
  it('NICE NG136 clinic: stage 1 from 140/90, stage 2 from 160/100, severe from 180 or 120', () => {
    expect(key('nice', 139, 89)).toBe('below');
    expect(key('nice', 140, 89)).toBe('stage1');
    expect(key('nice', 159, 99)).toBe('stage1');
    expect(key('nice', 160, 80)).toBe('stage2');
    expect(key('nice', 150, 119)).toBe('stage2');
    expect(key('nice', 150, 120)).toBe('severe');
  });
  it('JSH 2019: high-normal 120-129 and < 80, elevated 130-139 or 80-89', () => {
    expect(key('jsh2019', 119, 79)).toBe('normal');
    expect(key('jsh2019', 125, 79)).toBe('highnormal');
    expect(key('jsh2019', 115, 80)).toBe('elevated');
    expect(key('jsh2019', 135, 70)).toBe('elevated');
    expect(key('jsh2019', 140, 85)).toBe('grade1');
  });
  it('China 2024 and WHO 2021: hypertension from 140/90', () => {
    expect(key('china2024', 119, 79)).toBe('normal');
    expect(key('china2024', 120, 79)).toBe('highnormal');
    expect(key('china2024', 139, 89)).toBe('highnormal');
    expect(key('china2024', 140, 89)).toBe('grade1');
    expect(key('who2021', 139, 89)).toBe('below');
    expect(key('who2021', 139, 90)).toBe('hypertension');
  });
  it('one reading, seven guidelines: 135/85 is high only for AHA/ACC', () => {
    const r = classifyAll(135, 85);
    expect(r).toHaveLength(7);
    expect(r.filter((x) => x.cat.level >= 3).map((x) => x.id)).toEqual(['accaha']);
  });
});

describe('low, orthostatic, pulse pressure', () => {
  it('low under the NHS threshold, either number', () => {
    expect(lowFlags(P.low.s - 1, 70).any).toBe(true);
    expect(lowFlags(110, P.low.d - 1).any).toBe(true);
    expect(lowFlags(P.low.s, P.low.d).any).toBe(false);
  });
  it('orthostatic hypotension from a drop of 20 systolic or 10 diastolic', () => {
    expect(orthostatic(130, 80, 110, 80).positive).toBe(true);
    expect(orthostatic(130, 80, 111, 71).positive).toBe(false);
    expect(orthostatic(130, 80, 125, 70).positive).toBe(true);
  });
  it('pulse pressure and mean arterial pressure', () => {
    expect(pulsePressure(120, 80)).toBe(40);
    expect(meanArterial(120, 80)).toBeCloseTo(93.33, 2);
    expect(valid(80, 120)).toBe(false);
  });
});

describe('children (AAP 2017)', () => {
  it('teenagers from 13: fixed thresholds', () => {
    expect(childCategory(119, 79, AAP_ADULT_AGE, 'm').key).toBe('normal');
    expect(childCategory(120, 79, 15, 'f').key).toBe('elevated');
    expect(childCategory(118, 80, 15, 'f').key).toBe('stage1');
    expect(childCategory(140, 70, 16, 'm').key).toBe('stage2');
  });
  it('under 13: under the screening value is normal at any height, fixed ceilings hold at any height', () => {
    for (const sex of ['m', 'f'] as const) for (let a = 1; a < AAP_ADULT_AGE; a++) {
      const v = childValues(a, sex).screen;
      expect(childCategory(v[0] - 1, v[1] - 1, a, sex).key).toBe('normal');
      expect(childCategory(v[0], v[1] - 1, a, sex).key).toBe('check');
      expect(childCategory(v[0] - 1, v[1], a, sex).key).toBe('check');
      expect(childCategory(130, 50, a, sex).key).toBe('stage1Plus');
      expect(childCategory(100, 90, a, sex).key).toBe('stage2');
      expect(childCategory(140, 50, a, sex).key).toBe('stage2');
    }
  });
  it('AAP table 6 values as published (boys 1 year 98/52, girls 12 years 114/75, 13 and over 120/80)', () => {
    expect(childValues(1, 'm').screen).toEqual([98, 52]);
    expect(childValues(12, 'f').screen).toEqual([114, 75]);
    expect(childValues(13, 'f').screen).toEqual([120, 80]);
  });
});

describe('pregnancy (ACOG, NICE NG133)', () => {
  it('thresholds and the week that separates chronic from gestational', () => {
    expect(pregnancy(139, 89, 30).key).toBe('normal');
    expect(pregnancy(140, 80, 30).key).toBe('gestational');
    expect(pregnancy(140, 80, 12).key).toBe('chronic');
    expect(pregnancy(130, 110, 30).key).toBe('severe');
    expect(pregnancy(160, 90, 8).key).toBe('severe');
  });
});

describe('survey averages', () => {
  it('cover every adult age without gap and rise with age for systolic', () => {
    for (let a = ADULT_MEANS[0].from; a <= 90; a++) expect(meansFor(a), String(a)).toBeTruthy();
    for (let i = 1; i < ADULT_MEANS.length; i++) for (const sx of ['m', 'f'] as const) expect(ADULT_MEANS[i][sx][0]).toBeGreaterThanOrEqual(ADULT_MEANS[i - 1][sx][0]);
  });
});

describe('every calculator returns a result in four languages', () => {
  for (const k of TOOL_KINDS) for (const l of ['en', 'es', 'fr', 'de'] as const) it(`${k} ${l}`, () => {
    const spec = getTool(k, {}, l);
    const out = spec.run(Object.fromEntries(spec.inputs.map((i) => [i.id, i.def])));
    expect(out.value).toBeTruthy();
    expect(JSON.stringify(out)).not.toMatch(/undefined|NaN|null|Infinity/);
  });
  it('the main checker switches to AAP under 13 and flags very high readings', () => {
    expect(getTool('bp').run({ s: 110, d: 70, age: 9, sex: 'f' }).sub).toMatch(/AAP/);
    expect(getTool('bp').run({ s: 185, d: 100, age: 50, sex: 'm' }).value).toBe('Very high');
    expect(getTool('bp').run({ s: 70, d: 90, age: 50, sex: 'm' }).label).toMatch(/Check/);
  });
});
