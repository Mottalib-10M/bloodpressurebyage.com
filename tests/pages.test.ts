/**
 * Content tests (CONTRIBUTING-PAGES.md): every page file, in every language, and the four home pages.
 *   PAGE_FILES=normal,women PAGE_LANGS=fr npx vitest run tests/pages.test.ts
 */
import { describe, expect, it } from 'vitest';
import { GUIDES } from '../src/lib/pages';
import { helpers, SOURCES } from '../src/lib/helpers';
import { ROUTES } from '../src/i18n/routes';
import { TOOL_KINDS } from '../src/lib/tool-specs';
import { HOME } from '../src/lib/home';
import { PLANNED_IDS, PLANNED_GUIDES } from '../src/lib/planned';
import { DEFS } from '../src/content/defs';
import type { PageText } from '../src/lib/page-types';
import type { Lang } from '../src/lib/format';

const LANGS: Lang[] = (process.env.PAGE_LANGS ?? 'en,es,fr,de').split(',').map((x) => x.trim()) as Lang[];
const BANNED = [/—/, /it'?s important to note/i, /dive into/i, /\bdelve/i, /whether you'?re/i, /navigate the/i, /\bMoreover\b/, /\bAdditionally\b/, /\bFurthermore\b/, /game.?changer/i, /\bunlock/i, /in today'?s world/i, /\bguaranteed?\b/i,
  /\bcure[sd]?\b/i, /\bmiracle/i, /garantiz/i, /milagro/i, /\bgarantie?s?\b/i, /miracle/i, /\bgarantiert/i, /Wunder/i,
  /il est important de noter/i, /plongeons/i, /dans le monde d’aujourd’hui/i, /es importante (señalar|destacar)/i, /es wichtig zu beachten/i];
const words = (s: string) => s.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const prose = (s: string) => s.replace(/<div class="not-prose my-6 overflow-x-auto">[\s\S]*?<\/table><\/div>/g, ' ').replace(/<!--mini:[^>]*-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const only = (process.env.PAGE_FILES ?? '').split(',').map((x) => x.trim()).filter(Boolean);
const keep = (id: string) => !only.length || only.includes(id);
/** En dash only between two figures (ranges); never as punctuation. */
const BAD_EN_DASH = /(?<!\d)–|–(?!\d)/;

interface Item { id: string; key: string; lang: Lang; t: PageText; body: string; related: string[] }
const items: Item[] = GUIDES.flatMap((g) => LANGS.filter((l) => g[l]).map((l) => ({ id: g.id, key: `${l}:${g.id}`, lang: l, t: g[l]!, body: g[l]!.body(helpers(l)), related: g.related })));

const allQ = new Map<string, string[]>();
const addQ = (q: string, k: string) => allQ.set(q.trim().toLowerCase(), [...(allQ.get(q.trim().toLowerCase()) ?? []), k]);
for (const it of items) for (const f of it.t.faqs) addQ(f.q, it.key);
for (const l of LANGS) if (HOME[l]) for (const f of HOME[l].faqs) addQ(f.q, `${l}:home`);
const titles = new Map<string, number>(), descs = new Map<string, number>(), slugs = new Map<string, number>();
for (const it of items) { titles.set(it.t.title, (titles.get(it.t.title) ?? 0) + 1); descs.set(it.t.description, (descs.get(it.t.description) ?? 0) + 1); slugs.set(`${it.lang}/${it.t.slug}`, (slugs.get(`${it.lang}/${it.t.slug}`) ?? 0) + 1); }
for (const l of LANGS) if (HOME[l]) { titles.set(HOME[l].title, (titles.get(HOME[l].title) ?? 0) + 1); descs.set(HOME[l].description, (descs.get(HOME[l].description) ?? 0) + 1); }
const START = /^((How|What|When|Why|Is|Are|Do|Does|Can|Who|Calculator|Checker|Cómo|Qué|Cuándo|Cuál|Por qué|Calculadora|Comment|Quelle?s?|Quand|Pourquoi|Calculateur|Simulateur|Wie|Was|Wann|Warum|Welche[rs]?|Rechner)\b|¿)/;

describe('content files', () => {
  for (const x of items.filter((y) => keep(y.id))) {
    describe(x.key, () => {
      it('slug: lowercase latin letters and dashes, no year, unique', () => {
        expect(x.t.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        expect(x.t.slug).not.toMatch(/20[2-3]\d/);
        expect(slugs.get(`${x.lang}/${x.t.slug}`)).toBe(1);
      });
      it('title 50-60, key term first, year, unique', () => {
        expect(x.t.title.length, x.t.title).toBeGreaterThanOrEqual(50);
        expect(x.t.title.length, x.t.title).toBeLessThanOrEqual(60);
        expect(x.t.title).toMatch(/2026/);
        expect(x.t.title, x.t.title).not.toMatch(START);
        expect(titles.get(x.t.title)).toBe(1);
      });
      it('description 150-160, year, unique', () => {
        expect(x.t.description.length, x.t.description).toBeGreaterThanOrEqual(150);
        expect(x.t.description.length, x.t.description).toBeLessThanOrEqual(160);
        expect(x.t.description).toMatch(/2026/);
        expect(descs.get(x.t.description)).toBe(1);
      });
      it('resume: one paragraph of 120 words or more', () => {
        expect(words(x.t.resume), x.t.resume).toBeGreaterThanOrEqual(120);
        expect(x.t.resume).not.toMatch(/\n\s*\n/);
      });
      it('body: at least 650 words of prose, tables apart', () => {
        expect(words(prose(x.body))).toBeGreaterThanOrEqual(650);
      });
      it('no banned phrase or dash', () => {
        for (const part of [x.t.title, x.t.description, x.t.intro, x.t.resume, prose(x.body), ...x.t.faqs.flatMap((f) => [f.q, f.a])]) {
          for (const re of BANNED) expect(part, String(re)).not.toMatch(re);
          expect(part, 'en dash outside a range of figures').not.toMatch(BAD_EN_DASH);
        }
      });
      it('FAQ: 3 to 8 questions, answers 40-90 words, unique across the site', () => {
        expect(x.t.faqs.length).toBeGreaterThanOrEqual(3);
        expect(x.t.faqs.length).toBeLessThanOrEqual(8);
        for (const f of x.t.faqs) {
          expect(words(f.a), f.q).toBeGreaterThanOrEqual(40);
          expect(words(f.a), f.q).toBeLessThanOrEqual(90);
          expect(allQ.get(f.q.trim().toLowerCase()), f.q).toHaveLength(1);
        }
      });
      it('related pages and minis exist', () => {
        for (const r of x.related) expect(ROUTES.some((y) => y.id === r) || PLANNED_IDS.has(r), r).toBe(true);
        for (const m of x.body.matchAll(/<!--mini:([A-Za-z0-9_]+)/g)) expect(TOOL_KINDS, m[1]).toContain(m[1]);
        expect(x.body.match(/<!--mini:/g)?.length ?? 0, 'at least one mini-simulator').toBeGreaterThanOrEqual(1);
        expect(x.body).not.toMatch(/undefined|NaN|\[object Object\]|\bnull\b|Infinity/);
        expect(x.t.resume + x.t.description + x.t.title + x.t.intro).not.toMatch(/undefined|NaN|\bnull\b|Infinity/);
      });
      it('every external link is a cited source', () => {
        const allowed = new Set(Object.values(SOURCES).map((s) => s.url));
        for (const m of x.body.matchAll(/<a href="(https?:[^"]+)"/g)) expect(allowed.has(m[1]), m[1]).toBe(true);
      });
      it('at least two h2 sections', () => {
        expect(x.body.match(/<h2/g)?.length ?? 0).toBeGreaterThanOrEqual(2);
      });
    });
  }
  it.skipIf(!!only.length)('every planned page has its file in every language', () => {
    for (const id of PLANNED_GUIDES) for (const l of LANGS) expect(GUIDES.some((g) => g.id === id && g[l]), `${l}:${id}`).toBe(true);
  });
  it('page sources exist', () => { for (const g of DEFS) for (const s of g.sources) expect(SOURCES[s], `${g.id}: ${s}`).toBeTruthy(); });
  for (const l of LANGS) {
    it.skipIf(!HOME[l])(`home ${l}: snippets, FAQ, sources, no banned phrase`, () => {
      const hm = HOME[l];
      const h = helpers(l);
      for (const f of hm.faqs) { expect(words(f.a), f.q).toBeGreaterThanOrEqual(40); expect(words(f.a), f.q).toBeLessThanOrEqual(90); expect(allQ.get(f.q.trim().toLowerCase()), f.q).toHaveLength(1); }
      expect(hm.faqs.length).toBeGreaterThanOrEqual(6);
      const body = [hm.resume(h), hm.ageIntro(h), hm.glIntro(h), hm.body(h)].join(' ');
      for (const part of [hm.title, hm.description, prose(body), ...hm.faqs.flatMap((f) => [f.q, f.a])]) { for (const re of BANNED) expect(part, String(re)).not.toMatch(re); expect(part, 'en dash').not.toMatch(BAD_EN_DASH); }
      expect(hm.title.length, hm.title).toBeGreaterThanOrEqual(50); expect(hm.title.length, hm.title).toBeLessThanOrEqual(60);
      expect(hm.description.length, hm.description).toBeGreaterThanOrEqual(150); expect(hm.description.length, hm.description).toBeLessThanOrEqual(160);
      expect(titles.get(hm.title)).toBe(1); expect(descs.get(hm.description)).toBe(1);
      expect(hm.title).not.toMatch(START);
      expect(words(hm.resume(h))).toBeGreaterThanOrEqual(120);
      expect(words(prose(body))).toBeGreaterThanOrEqual(1400);
      expect(hm.sources.length).toBeGreaterThanOrEqual(3);
      for (const s of hm.sources) expect(SOURCES[s], s).toBeTruthy();
      expect(body).not.toMatch(/undefined|NaN|\[object Object\]|\bnull\b|Infinity/);
      expect(hm.body(h).match(/<!--mini:/g)?.length ?? 0).toBeGreaterThanOrEqual(1);
    });
  }
});
