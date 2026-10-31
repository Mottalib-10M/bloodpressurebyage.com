/** Writing tools (`Helpers`) passed to the body of every page, bound to its language. */
import { route, hasRoute, ROUTES } from '../i18n/routes';
import type { Helpers, MiniOpts } from './page-types';
import type { Lang } from './format';
import { makeKit } from './kit';
import P from '../data/params-2026.json';
import { PLANNED_IDS } from './planned';

type Src = { url: string; label: Record<string, string> };
const RAW: Record<string, Src> = (P as unknown as { sources: Record<string, Src> }).sources;
export const SOURCES: Record<string, { url: string; label: string }> = Object.fromEntries(Object.entries(RAW).map(([k, v]) => [k, { url: v.url, label: v.label.en }]));
export const sourceOf = (key: string, lang: Lang) => { const s = RAW[key]; if (!s) throw new Error(`Unknown source ${key}`); return { name: s.label[lang] ?? s.label.en, url: s.url }; };
export { table } from './table';
import { table } from './table';
export const ext = (url: string, text: string) => `<a href="${url}" target="_blank" rel="nofollow noopener noreferrer">${text}</a>`;
export const box = (title: string, html: string) => `<aside class="boxnote not-prose"><p class="boxnote-title">${title}</p><div class="text-navy-800">${html}</div></aside>`;
export const mini = (kind: string, arg?: MiniOpts) => `<!--mini:${kind}${arg === undefined ? '' : `|${Buffer.from(JSON.stringify(arg)).toString('base64')}`}-->`;
export function helpers(lang: Lang = 'en'): Helpers {
  const link = (id: string, text: string) => {
    if (!ROUTES.some((r) => r.id === id)) { if (process.env.VITEST && !PLANNED_IDS.has(id)) throw new Error(`Unknown page id in link: ${id}`); return text; }
    return `<a href="${route(id, hasRoute(id, lang) ? lang : 'en')}">${text}</a>`;
  };
  const src = (key: string, text?: string) => { const s = sourceOf(key, lang); return ext(s.url, text ?? s.name); };
  const tbl = (hd: string[], rows: Array<Array<string | number>>, cap?: string, al?: Array<'l' | 'r'>) => table(hd, rows, cap, al, lang);
  return { ...makeKit(lang, tbl), lang, a: link, table: tbl, src, box, mini };
}
