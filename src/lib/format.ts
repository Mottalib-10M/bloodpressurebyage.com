/** Formatage localisé, une locale par langue (RECETTE §4) : en → en-GB, es → es-ES, fr → fr-FR, de → de-DE. */
export type Lang = 'en' | 'es' | 'fr' | 'de';
export const LANGS: Lang[] = ['en', 'es', 'fr', 'de'];
export const NUM_TAG: Record<Lang, string> = { en: 'en-GB', es: 'es-ES', fr: 'fr-FR', de: 'de-DE' };
const cache = new Map<string, Intl.NumberFormat>();
function nf(opts: Intl.NumberFormatOptions, lang: Lang = 'en'): Intl.NumberFormat {
  const k = lang + JSON.stringify(opts);
  if (!cache.has(k)) cache.set(k, new Intl.NumberFormat(NUM_TAG[lang], opts));
  return cache.get(k)!;
}
export function formatNumber(value: number, decimals = 0, lang: Lang = 'en'): string {
  return nf({ minimumFractionDigits: decimals, maximumFractionDigits: decimals }, lang).format(value);
}
/** Nombre tiré des paramètres et inséré dans un texte : décimales utiles seulement, au format de la langue. */
export function formatDecimal(value: number, max = 2, lang: Lang = 'en'): string {
  return nf({ maximumFractionDigits: max }, lang).format(value);
}
export function formatPercent(value: number, decimals = 1, lang: Lang = 'en'): string {
  return nf({ style: 'percent', minimumFractionDigits: decimals, maximumFractionDigits: decimals }, lang).format(value).replace(/(\d)\s%/, '$1 %');
}
export function parseLocaleNumber(input: string): number {
  const cleaned = input.replace(/[^\d.,-]/g, '');
  const lastComma = cleaned.lastIndexOf(','), lastDot = cleaned.lastIndexOf('.');
  let s = cleaned;
  if (lastComma > lastDot) s = cleaned.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(cleaned)) s = cleaned.replace(/\./g, '');
  else s = cleaned.replace(/,/g, '');
  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}
/** Date en toutes lettres dans la langue de la page. UTC forcé. Français : « 1er novembre ». */
export function displayDate(iso: string, langTag: string): string {
  const s = new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString(langTag.startsWith('en') ? 'en-GB' : langTag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return langTag.startsWith('fr') ? s.replace(/^1 /, '1er ') : s;
}
