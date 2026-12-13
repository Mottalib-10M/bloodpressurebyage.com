/**
 * Writing kit (CONTRIBUTING-PAGES.md): every figure written in a page comes from here, never typed by hand. The kit is
 * bound to the language of the page (numbers and dates follow it).
 *   K.P                         params-2026.json (thresholds, survey means, AAP table, sources)
 *   K.classify(gid, s, d)       category of a reading under one guideline → { key, name, level }
 *   K.gl(gid), K.cat(gid, key)  names of a guideline and of one of its categories, in the language
 *   K.range(gid, key, home?)    "120–129 / 80–84" (systolic / diastolic band of a category)
 *   K.lo(gid, key)              lower bounds of a category { s, d } (null when not reached by that number)
 *   K.means(age), K.MEANS       survey averages by age and sex { from, to, m: [s, d], f: [s, d] }
 *   K.child(age, sex)           AAP 2017 values for a child (see engine/child.ts)
 *   tables                      K.glTable(gid), K.compareTable(), K.readingTable(s, d), K.ageTable(), K.childTable(), K.homeTable()
 *   K.tool(kind, args)          runs a calculator of tool-specs.ts and returns its result card
 *   formats                     K.num(x), K.dec(x, d), K.pct(x), K.day(iso), K.mmHg(s, d) "120/80 mmHg"
 */
import P from '../data/params-2026.json';
import { classify, classifyAll, guideline, band, GUIDELINES, GUIDELINE_IDS, LOW, ORTHO, ADULT_MEANS, meansFor, pulsePressure, meanArterial, orthostatic, type Cat } from './engine/bp';
import { childValues, CHILD, AAP_ADULT_AGE } from './engine/child';
import { PREG, pregnancy } from './engine/pregnancy';
import { catName, glName, glShort, w } from '../i18n/bp';
import { getTool } from './tool-specs';
import { formatNumber, formatDecimal, formatPercent, displayDate, NUM_TAG, type Lang } from './format';
import type { V } from './tool-types';

type Tbl = (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;

export function rangeOf(cats: Cat[], i: number, lang: Lang): string {
  const n = (x: number) => formatNumber(x, 0, lang);
  const one = (which: 's' | 'd') => {
    const b = band(cats, i, which);
    // Categories that one number cannot reach (AHA/ACC elevated, JSH high-normal: systolic only) still cap it: « 120–129 / < 80 ».
    const cap = b.hi ?? cats.slice(i + 1).find((c) => c[which] !== null)?.[which] ?? null;
    if (i === 0 || b.lo === null) return cap === null ? '' : `< ${n(cap)}`;
    const ge = b.op === 'gt' ? '>' : '≥';
    return b.hi === null ? `${ge} ${n(b.lo)}` : `${n(b.op === 'gt' ? b.lo + 1 : b.lo)}–${n(b.hi - 1)}`;
  };
  return `${one('s')} / ${one('d')}`;
}

export function makeKit(lang: Lang, table: Tbl) {
  const num = (x: number, d = 0) => formatNumber(x, d, lang);
  const dec = (x: number, d = 1) => formatDecimal(x, d, lang);
  const mmHg = (s: number, d: number) => `${num(s)}/${num(d)} mmHg`;
  const gl = (gid: string) => glName(gid, lang);
  const cat = (gid: string, key: string) => catName(gid, key, lang);
  const idx = (gid: string, key: string, home = false) => {
    const cats = home ? guideline(gid).home! : guideline(gid).cats;
    const i = cats.findIndex((c) => c.key === key);
    if (i < 0) throw new Error(`${gid} has no category ${key}`);
    return { cats, i };
  };
  const range = (gid: string, key: string, home = false) => { const { cats, i } = idx(gid, key, home); return rangeOf(cats, i, lang); };
  const lo = (gid: string, key: string, home = false) => { const { cats, i } = idx(gid, key, home); return { s: cats[i].s, d: cats[i].d }; };
  const sexCol = (k: 'm' | 'f') => w(k === 'm' ? 'men' : 'women', lang);
  const ageLabel = (from: number, to: number | null) => (to === null ? `${num(from)}+` : `${num(from)}–${num(to)}`);
  return {
    P, lang, LOW, ORTHO, PREG, CHILD, AAP_ADULT_AGE, MEANS: ADULT_MEANS, GUIDELINE_IDS,
    num, dec, mmHg, pct: (x: number, d = 1) => formatPercent(x, d, lang), day: (iso: string) => displayDate(iso, NUM_TAG[lang]),
    gl, glShort: (gid: string) => glShort(gid, lang), cat, range, lo,
    classify: (gid: string, s: number, d: number, home = false) => { const r = classify(gid, s, d, { home }); return { key: r.cat.key, name: cat(gid, r.cat.key), level: r.cat.level, isolatedSystolic: r.isolatedSystolic }; },
    means: (age: number) => meansFor(age), child: childValues, pregnancy, orthostatic, pulse: pulsePressure, map: meanArterial,
    /** Every category of one guideline with its range. */
    glTable: (gid: string, caption?: string) => {
      const g = guideline(gid);
      return table([w('category', lang), w('range', lang)], g.cats.map((c, i) => [cat(gid, c.key), rangeOf(g.cats, i, lang)]), caption ?? gl(gid), ['l', 'l']);
    },
    /** The seven guidelines side by side: where "normal" ends, where hypertension starts, the top category. */
    compareTable: (caption?: string) => {
      const H = { en: ['Guideline', 'Lowest category', 'Hypertension from', 'Top category from'], es: ['Guía', 'Categoría más baja', 'Hipertensión desde', 'Categoría superior desde'], fr: ['Recommandation', 'Catégorie la plus basse', 'Hypertension à partir de', 'Catégorie la plus haute à partir de'], de: ['Leitlinie', 'Niedrigste Kategorie', 'Hypertonie ab', 'Höchste Kategorie ab'] }[lang];
      const rows = GUIDELINES.map((g) => {
        const h = g.cats.findIndex((c) => c.level >= 3), top = g.cats.length - 1;
        const at = (i: number) => { const c = g.cats[i]; const ge = c.op === 'gt' ? '>' : '≥'; return `${c.s === null ? '' : `${ge} ${num(c.s)}`} / ${c.d === null ? '' : `${ge} ${num(c.d)}`}`; };
        return [gl(g.id), `${cat(g.id, g.cats[0].key)}: ${rangeOf(g.cats, 0, lang)}`, at(h), `${cat(g.id, g.cats[top].key)}: ${at(top)}`];
      });
      return table(H, rows, caption, ['l', 'l', 'l', 'l']);
    },
    /** One reading under the seven guidelines. */
    readingTable: (s: number, d: number, caption?: string) => table([w('guideline', lang), w('category', lang)], classifyAll(s, d).map((r) => [gl(r.id), cat(r.id, r.cat.key)]), caption ?? mmHg(s, d), ['l', 'l']),
    /** Survey averages by age and sex. */
    ageTable: (caption?: string) => table([w('age', lang), `${sexCol('m')}, ${w('systolic', lang).toLowerCase()}/${w('diastolic', lang).toLowerCase()}`, `${sexCol('f')}, ${w('systolic', lang).toLowerCase()}/${w('diastolic', lang).toLowerCase()}`],
      ADULT_MEANS.map((r) => [ageLabel(r.from, r.to), `${num(r.m[0])}/${num(r.m[1])}`, `${num(r.f[0])}/${num(r.f[1])}`]), caption, ['l', 'r', 'r']),
    /** AAP 2017 values by age, boys and girls. */
    childTable: (caption?: string) => table(CHILD.headers[lang], CHILD.rows(lang), caption, CHILD.align),
    /** Home (out-of-office) thresholds of the guidelines that publish them. */
    homeTable: (caption?: string) => table([w('guideline', lang), w('category', lang), w('range', lang)],
      GUIDELINES.filter((g) => g.home).flatMap((g) => g.home!.map((c, i) => [gl(g.id), cat(g.id, c.key), rangeOf(g.home!, i, lang)])), caption, ['l', 'l', 'l']),
    tool: (kind: string, args: V = {}) => { const spec = getTool(kind, args, lang); return spec.run({ ...Object.fromEntries(spec.inputs.map((i) => [i.id, i.def])), ...args }); },
  };
}
export type Kit = ReturnType<typeof makeKit>;
