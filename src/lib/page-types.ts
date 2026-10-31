/**
 * One page = one meta entry in src/content/defs.ts (GuideDef: tool, related pages, sources) and one text file per
 * language in src/content/<lang>/<id>.ts (PageText, default export). Routes, menus, footer, sitemap, hreflang,
 * schemas and internal links read these files alone. Writers: read CONTRIBUTING-PAGES.md first.
 */
import type { Kit } from './kit';
import type { Lang } from './format';

export interface FAQ { q: string; a: string }
export interface MiniOpts { /** title */ t?: string; /** ids of the fields shown */ p?: string[]; /** default values */ d?: Record<string, number | string>; /** link text */ c?: string }

export interface Helpers extends Kit {
  lang: Lang;
  /** Internal link by page id, in the language of the page. Unknown id = failed test. */
  a: (id: string, text: string) => string;
  /** Table; numbers are formatted, strings are inserted as HTML. */
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  /** Link to a source of params-2026.json (key), with optional text. */
  src: (key: string, text?: string) => string;
  /** Ruled note. */
  box: (title: string, html: string) => string;
  /** Inline mini-simulator built on a calculator of tool-specs.ts: `${h.mini('pulse', { t, p: ['s', 'd'] })}`. */
  mini: (kind: string, opts?: MiniOpts) => string;
}

export type Group = 'values' | 'people' | 'conditions';

export interface PageText {
  /** URL segment, lowercase latin letters and dashes, no year, in the language of the page. */
  slug: string;
  nav: string; card: string;
  /** 50 to 60 characters, key term first, year included (RECETTE §11). */
  title: string;
  /** 150 to 160 characters, year included. */
  description: string;
  h1: string; intro: string;
  /** ONE paragraph of 120 words or more: the direct answer with the figures (RECETTE §21). */
  resume: string;
  faqs: FAQ[];
  body: (h: Helpers) => string;
}
export interface GuideMeta {
  id: string; group: Group; order: number;
  /** Calculator at the top: a key of tool-specs.ts. */
  tool: string;
  /** Default values of that calculator for this page. */
  toolArg?: Record<string, number | string>;
  related: string[];
  /** Keys of params-2026.json > sources. */
  sources: string[];
}
export interface GuideDef extends GuideMeta { en: PageText; es?: PageText; fr?: PageText; de?: PageText }
export const definePage = (p: PageText): PageText => p;

/** Home page of one language: src/content/<lang>/_home.ts (default export). */
export interface HomeText {
  /** 50 to 60 characters, key term first, year included. */
  title: string;
  /** 150 to 160 characters, year included. */
  description: string;
  h1: string; intro: string;
  /** One line under the checker: what it does, that nothing leaves the browser. */
  trust: string;
  /** ONE paragraph of 120 words or more, the direct answer, figures from the kit. */
  resume: (h: Helpers) => string;
  /** Section with the survey averages by age and sex (table h.ageTable() is added after the intro). */
  ageTitle: string; ageIntro: (h: Helpers) => string;
  /** Section with the seven guidelines side by side (table h.compareTable() is added after the intro). */
  glTitle: string; glIntro: (h: Helpers) => string;
  body: (h: Helpers) => string;
  pagesTitle: string;
  faqs: FAQ[];
  /** Keys of params-2026.json > sources, at least 3 (pillar page). */
  sources: string[];
}
export const defineHome = (p: HomeText): HomeText => p;
