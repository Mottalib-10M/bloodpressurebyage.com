/** Home texts of the four languages (src/content/<lang>/_home.ts). */
import type { HomeText } from './page-types';
import type { Lang } from './format';
const g = import.meta.glob<{ default: HomeText }>('../content/*/_home.ts', { eager: true });
export const HOME = Object.fromEntries(Object.entries(g).map(([f, m]) => [f.split('/').slice(-2)[0], m.default])) as Record<Lang, HomeText>;
