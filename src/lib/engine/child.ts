/**
 * Children and teenagers, AAP 2017 clinical practice guideline (Flynn et al., Pediatrics 2017;140:e20171904).
 *
 * From age params.children.adultAge (13): fixed thresholds, the same for every teenager (params.children.adolescent).
 *
 * Under 13 the AAP classifies against percentiles that depend on age, sex AND height (its tables 4 and 5). The site does
 * not reproduce those tables (not verified on the original). It uses two things the guideline states and that need no
 * height:
 *   - table 6, "screening values requiring further evaluation" (90th percentile at the 5th height percentile, the
 *     lowest of all heights): a reading under it is under the 90th percentile whatever the height, so it is normal;
 *   - the fixed ceilings of the definitions ("whichever is lower"): from ceilings.stage2 the reading is stage 2 at
 *     any height, from ceilings.stage1 it is at least stage 1, from ceilings.elevated at least elevated.
 * Between the screening value and the ceilings, the category depends on height: the result says so ('check').
 * Each number is placed on its own, the reading takes the higher result.
 */
import P from '../../data/params-2026.json';
import type { Lang } from '../format';
import { formatNumber } from '../format';
import type { Sex } from './bp';

type Pair = [number, number];
type Cut = [number | null, number | null];
interface ChildParams {
  adultAge: number; minAge: number; plus: number;
  ceilings: { elevated: Pair; stage1: Pair; stage2: Pair };
  adolescent: { elevated: Cut; stage1: Cut; stage2: Cut };
  screening: Record<string, { m: Pair; f: Pair }>;
}
const C = (P as unknown as { children: ChildParams }).children;
export const AAP_ADULT_AGE = C.adultAge;
export const CHILD_MIN_AGE = C.minAge;
/** normal · check (above screening, depends on height) · elevated+ / stage1+ (at least) · elevated · stage1 · stage2 */
export type ChildKey = 'normal' | 'check' | 'elevatedPlus' | 'stage1Plus' | 'elevated' | 'stage1' | 'stage2';

export function screeningValue(age: number, sex: Sex): Pair {
  const v = C.screening[String(Math.min(Math.max(Math.floor(age), C.minAge), C.adultAge))];
  if (!v) throw new Error(`No AAP screening value for age ${age}`);
  return v[sex];
}
export const childValues = (age: number, sex: Sex) => ({ screen: screeningValue(age, sex) });
export const ADOLESCENT = C.adolescent;
export const CEILINGS = C.ceilings;

const ge = (x: number, lo: number | null) => lo !== null && x >= lo;
export function childCategory(s: number, d: number, age: number, sex: Sex): { key: ChildKey; basis: 'adolescent' | 'screening' } {
  if (age >= C.adultAge) {
    const a = C.adolescent;
    const place = (x: number, i: 0 | 1) => (ge(x, a.stage2[i]) ? 3 : ge(x, a.stage1[i]) ? 2 : ge(x, a.elevated[i]) ? 1 : 0);
    return { key: (['normal', 'elevated', 'stage1', 'stage2'] as ChildKey[])[Math.max(place(s, 0), place(d, 1))], basis: 'adolescent' };
  }
  const scr = screeningValue(age, sex), c = C.ceilings;
  // 0 normal, 1 check, 2 elevated or higher, 3 stage 1 or higher, 4 stage 2
  const place = (x: number, i: 0 | 1) => (x >= c.stage2[i] ? 4 : x >= c.stage1[i] ? 3 : x >= c.elevated[i] ? 2 : x >= scr[i] ? 1 : 0);
  return { key: (['normal', 'check', 'elevatedPlus', 'stage1Plus', 'stage2'] as ChildKey[])[Math.max(place(s, 0), place(d, 1))], basis: 'screening' };
}

const H: Record<Lang, string[]> = {
  en: ['Age', 'Boys (systolic/diastolic)', 'Girls (systolic/diastolic)'],
  es: ['Edad', 'Niños (sistólica/diastólica)', 'Niñas (sistólica/diastólica)'],
  fr: ['Âge', 'Garçons (systolique/diastolique)', 'Filles (systolique/diastolique)'],
  de: ['Alter', 'Jungen (systolisch/diastolisch)', 'Mädchen (systolisch/diastolisch)'],
};
const fmt = (p: Pair, lang: Lang) => `${formatNumber(p[0], 0, lang)}/${formatNumber(p[1], 0, lang)}`;
export const CHILD = {
  P: C,
  headers: H,
  align: ['l', 'r', 'r'] as Array<'l' | 'r'>,
  /** AAP 2017 table 6: screening values by age, boys and girls; the last row is "13 and over". */
  rows: (lang: Lang) => Object.keys(C.screening).map(Number).sort((a, b) => a - b).map((a) => {
    const v = C.screening[String(a)];
    return [a >= C.adultAge ? `${formatNumber(a, 0, lang)}+` : formatNumber(a, 0, lang), fmt(v.m, lang), fmt(v.f, lang)];
  }),
};
