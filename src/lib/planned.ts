/** Every page id the site is meant to have (src/content/defs.ts). Links to these ids are accepted while pages are being written. */
import { DEFS } from '../content/defs';
export const PLANNED_GUIDES = DEFS.map((d) => d.id);
export const PLANNED_IDS = new Set<string>(['home', 'method', 'about', 'widget', 'contact', 'editorial', 'privacy', 'terms', 'cookies', ...PLANNED_GUIDES]);
