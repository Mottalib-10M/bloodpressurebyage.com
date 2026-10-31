/** Registry: the meta of every page (src/content/defs.ts) and its text in each language (src/content/<lang>/<id>.ts). */
import type { GuideDef, PageText } from './page-types';
import type { Lang } from './format';
import { DEFS } from '../content/defs';

const g = import.meta.glob<{ default: PageText }>(['../content/*/*.ts', '!../content/*/_*.ts'], { eager: true });
const TEXTS = new Map<string, PageText>();
for (const [f, m] of Object.entries(g)) {
  const [lang, file] = f.split('/').slice(-2);
  TEXTS.set(`${lang}:${file.replace(/\.ts$/, '')}`, m.default);
}
export const GUIDES: GuideDef[] = DEFS.filter((d) => TEXTS.has(`en:${d.id}`)).map((d) => ({
  ...d, en: TEXTS.get(`en:${d.id}`)!, es: TEXTS.get(`es:${d.id}`), fr: TEXTS.get(`fr:${d.id}`), de: TEXTS.get(`de:${d.id}`),
})).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
export const guideById = (id: string) => GUIDES.find((p) => p.id === id);
export const guidesIn = (lang: Lang) => GUIDES.filter((p) => !!p[lang]);
/** First page that carries a calculator (in that language): the target of a mini-simulator's link. */
export const pageOfTool = (kind: string, lang: Lang = 'en') => GUIDES.find((p) => p.tool === kind && !!p[lang])?.id;
