import { makeRouter, type RouteDef } from './routes-core';
import { GUIDES } from '../lib/pages';
/** English first (worldwide site, no country), then Spanish, French and German (RECETTE §3). */
export const LOCALES = ['en', 'es', 'fr', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
/** Service pages keep one slug per language. */
const SERVICE: Record<string, Record<Locale, string>> = {
  method: { en: 'method', es: 'metodo', fr: 'methode', de: 'methode' },
  about: { en: 'about', es: 'sobre-nosotros', fr: 'a-propos', de: 'ueber-uns' },
  widget: { en: 'widget', es: 'widget', fr: 'widget', de: 'widget' },
  contact: { en: 'contact', es: 'contacto', fr: 'contact', de: 'kontakt' },
  editorial: { en: 'editorial-policy', es: 'politica-editorial', fr: 'charte-editoriale', de: 'redaktionelle-grundsaetze' },
  privacy: { en: 'privacy', es: 'privacidad', fr: 'confidentialite', de: 'datenschutz' },
  terms: { en: 'legal-notice', es: 'aviso-legal', fr: 'mentions-legales', de: 'impressum' },
  cookies: { en: 'cookies', es: 'cookies', fr: 'cookies', de: 'cookies' },
};
export const serviceSlug = (id: string, l: Locale) => SERVICE[id][l];
const R = (id: string, noindex = false): RouteDef<Locale> => ({ id, paths: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/${SERVICE[id][l]}/`])) as Record<Locale, string>, ...(noindex ? { noindex } : {}) });
const CORE: RouteDef<Locale>[] = [
  { id: 'home', paths: { en: '/en/', es: '/es/', fr: '/fr/', de: '/de/' } },
  R('method'), R('about'),
  R('widget', true), R('contact', true), R('editorial', true),
  // literal paths: scripts/gen-legal-pages.py reads them from this file
  { id: 'privacy', paths: { en: '/en/privacy/', es: '/es/privacidad/', fr: '/fr/confidentialite/', de: '/de/datenschutz/' }, noindex: true },
  { id: 'terms', paths: { en: '/en/legal-notice/', es: '/es/aviso-legal/', fr: '/fr/mentions-legales/', de: '/de/impressum/' }, noindex: true },
  { id: 'cookies', paths: { en: '/en/cookies/', es: '/es/cookies/', fr: '/fr/cookies/', de: '/de/cookies/' }, noindex: true },
];
const G = (p: (typeof GUIDES)[number]): RouteDef<Locale> => ({ id: p.id, paths: Object.fromEntries(LOCALES.filter((l) => p[l]).map((l) => [l, `/${l}/${p[l]!.slug}/`])) as Partial<Record<Locale, string>> });
export const ROUTES: RouteDef<Locale>[] = [CORE[0], ...GUIDES.map(G), ...CORE.slice(1)];
export const { NOINDEX_PATHS, route, hasRoute, altPaths } = makeRouter(LOCALES, ROUTES);
