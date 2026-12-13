/**
 * Blood pressure engine: pure functions, every threshold read from src/data/params-2026.json.
 *
 * Rule shared by every guideline used here: when the systolic and the diastolic value fall in different
 * categories, the reading takes the higher one (ESC 2024, ESH 2023, AHA/ACC 2025, JSH 2025, China 2024,
 * NICE NG136 "and/or"). A category is reached by a number when that number is at or above its lower
 * bound (`op: 'gt'`: strictly above). A bound of null means the category is not reached by that number
 * (AHA/ACC "elevated" is systolic only).
 */
import P from '../../data/params-2026.json';

export type Sex = 'f' | 'm';
export interface Cat { key: string; s: number | null; d: number | null; level: number; op?: 'ge' | 'gt' }
export interface Guideline { id: string; year: number; region: string; source: string; cats: Cat[]; home?: Cat[]; isolated?: boolean; note?: string }
export interface Result { id: string; cat: Cat; index: number; bySys: number; byDia: number; isolatedSystolic: boolean; isolatedDiastolic: boolean }

const GL = (P as unknown as { guidelines: Record<string, Omit<Guideline, 'id'>> }).guidelines;
export const GUIDELINE_IDS = Object.keys(GL);
export const guideline = (id: string): Guideline => {
  const g = GL[id];
  if (!g) throw new Error(`Unknown guideline ${id}`);
  return { id, ...g };
};
export const GUIDELINES: Guideline[] = GUIDELINE_IDS.map(guideline);

const reach = (x: number, lo: number | null, op: 'ge' | 'gt' = 'ge') => lo !== null && (op === 'gt' ? x > lo : x >= lo);
/** Highest category index reached by one number. */
function bandOf(cats: Cat[], x: number, which: 's' | 'd'): number {
  let k = 0;
  cats.forEach((c, i) => { if (i > 0 && reach(x, c[which], c.op)) k = i; });
  return k;
}

/** Category of one reading under one guideline (office thresholds by default, home thresholds with `home`). */
export function classify(id: string, sys: number, dia: number, opts: { home?: boolean } = {}): Result {
  const g = guideline(id);
  const cats = opts.home ? g.home : g.cats;
  if (!cats) throw new Error(`${id} has no home thresholds`);
  const bySys = bandOf(cats, sys, 's'), byDia = bandOf(cats, dia, 'd');
  const index = Math.max(bySys, byDia);
  const htn = cats.findIndex((c) => c.level >= 3);
  const isolatedSystolic = !!g.isolated && htn > 0 && bySys >= htn && byDia < htn;
  const isolatedDiastolic = !!g.isolated && htn > 0 && byDia >= htn && bySys < htn;
  return { id, cat: cats[index], index, bySys, byDia, isolatedSystolic, isolatedDiastolic };
}
export const classifyAll = (sys: number, dia: number, opts: { home?: boolean } = {}) =>
  GUIDELINES.filter((g) => !opts.home || g.home).map((g) => classify(g.id, sys, dia, opts));

/** Lower and upper bound of one category for one number: [lo, hiExclusive]; null = not reached by that number. */
export function band(cats: Cat[], i: number, which: 's' | 'd'): { lo: number | null; hi: number | null; op: 'ge' | 'gt' } {
  const c = cats[i];
  const lo = i === 0 ? null : c[which];
  if (i > 0 && c[which] === null) return { lo: null, hi: null, op: 'ge' };
  let hi: number | null = null;
  for (let j = i + 1; j < cats.length; j++) if (cats[j][which] !== null) { hi = cats[j][which]! + (cats[j].op === 'gt' ? 1 : 0); break; } // 'gt' : la borne appartient encore à la catégorie du dessous
  return { lo, hi, op: c.op ?? 'ge' };
}

/* ---------- low blood pressure, orthostatic drop, pulse pressure ---------- */
export const LOW = P.low as { s: number; d: number };
/** Low reading: either number under the low threshold (NHS: lower than 90/60). */
export function lowFlags(sys: number, dia: number) { return { sys: sys < LOW.s, dia: dia < LOW.d, any: sys < LOW.s || dia < LOW.d }; }

export const ORTHO = P.orthostatic as { s: number; d: number; minutes: number };
export function orthostatic(lyingS: number, lyingD: number, standS: number, standD: number) {
  const dropS = lyingS - standS, dropD = lyingD - standD;
  return { dropS, dropD, positive: dropS >= ORTHO.s || dropD >= ORTHO.d };
}

export const pulsePressure = (sys: number, dia: number) => sys - dia;
/** Mean arterial pressure, usual bedside formula: diastolic + one third of the pulse pressure. */
export const meanArterial = (sys: number, dia: number) => dia + (sys - dia) / 3;

/** A reading is usable when both numbers are positive and the systolic is above the diastolic. */
export const valid = (sys: number, dia: number) => sys > 0 && dia > 0 && sys > dia;

/* ---------- adults: averages by age and sex (survey) ---------- */
export interface AgeRow { from: number; to: number | null; m: [number, number]; f: [number, number] }
export const ADULT_MEANS = (P.adultMeans as unknown as { rows: AgeRow[] }).rows;
export function meansFor(age: number): AgeRow | undefined {
  return ADULT_MEANS.find((r) => age >= r.from && (r.to === null || age <= r.to));
}
