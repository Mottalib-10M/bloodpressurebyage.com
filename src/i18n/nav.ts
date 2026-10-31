import { route, hasRoute, type Locale } from './routes';
import { GUIDES, guideById } from '../lib/pages';
import type { Group } from '../lib/page-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  en: { home: 'Blood pressure chart', method: 'How we classify', about: 'About', widget: 'Embed the checker', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
  es: { home: 'Presión arterial por edad', method: 'Cómo clasificamos', about: 'Quiénes somos', widget: 'Insertar el verificador', contact: 'Contacto', editorial: 'Política editorial', privacy: 'Privacidad', terms: 'Aviso legal', cookies: 'Cookies' },
  fr: { home: 'Tension selon l’âge', method: 'Notre méthode', about: 'À propos', widget: 'Intégrer le vérificateur', contact: 'Contact', editorial: 'Charte éditoriale', privacy: 'Confidentialité', terms: 'Mentions légales', cookies: 'Cookies' },
  de: { home: 'Blutdruck-Tabelle', method: 'So ordnen wir ein', about: 'Über uns', widget: 'Rechner einbinden', contact: 'Kontakt', editorial: 'Redaktionelle Grundsätze', privacy: 'Datenschutz', terms: 'Impressum', cookies: 'Cookies' },
};
export const GROUPS: Array<{ id: Group; label: Record<Locale, string> }> = [
  { id: 'values', label: { en: 'Normal values', es: 'Valores normales', fr: 'Valeurs normales', de: 'Normalwerte' } },
  { id: 'people', label: { en: 'By age and sex', es: 'Por edad y sexo', fr: 'Par âge et sexe', de: 'Nach Alter und Geschlecht' } },
  { id: 'conditions', label: { en: 'High, low, pregnancy', es: 'Alta, baja, embarazo', fr: 'Haute, basse, grossesse', de: 'Hoch, niedrig, Schwangerschaft' } },
];
export const label = (id: string, lang: Locale = 'en') => CORE[lang][id] ?? guideById(id)?.[lang]?.nav ?? guideById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const inGroup = (g: Group, lang: Locale): NavLink[] => GUIDES.filter((p) => p.group === g && hasRoute(p.id, lang)).map((p) => link(p.id, lang));
export function navCategories(lang: Locale): NavCategory[] {
  return GROUPS.map((g) => ({ label: g.label[lang], links: inGroup(g.id, lang) })).filter((c) => c.links.length);
}
export const navDirect = (_lang: Locale): NavLink[] => [];
const SITE: Record<Locale, string> = { en: 'This site', es: 'El sitio', fr: 'Le site', de: 'Diese Website' };
export const footerColumns = (lang: Locale): NavCategory[] => [
  ...navCategories(lang),
  { label: SITE[lang], links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
];
/** The pages people use most, from every footer. */
export const popularLinks = (lang: Locale): NavLink[] => ['normal', 'guidelines', 'low', 'children'].filter((id) => { try { return hasRoute(id, lang); } catch { return false; } }).map((id) => link(id, lang));
