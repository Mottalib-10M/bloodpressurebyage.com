/**
 * Meta of every content page: group, order, calculator at the top and its defaults, related pages, sources.
 * The texts live in src/content/<lang>/<id>.ts, one file per language (CONTRIBUTING-PAGES.md).
 */
import type { GuideMeta } from '../lib/page-types';
export const DEFS: GuideMeta[] = [
  // Normal values
  { id: 'normal', group: 'values', order: 10, tool: 'bp', toolArg: { s: 114, d: 68, age: 40 }, related: ['readings', 'guidelines', 'women', 'men', 'high'], sources: ['esh2023', 'esc2024', 'accaha2017', 'nhs-test', 'who2021'] },
  { id: 'readings', group: 'values', order: 20, tool: 'pulse', related: ['normal', 'home-measurement', 'older-adults', 'high'], sources: ['esh2023', 'esc2024', 'accaha2017', 'nhs-test'] },
  { id: 'guidelines', group: 'values', order: 30, tool: 'bp', toolArg: { s: 135, d: 85, age: 50 }, related: ['normal', 'high', 'home-measurement', 'older-adults'], sources: ['esc2024', 'esh2023', 'accaha2017', 'aha2025', 'nice', 'china2024', 'jsh2019', 'who2021'] },
  { id: 'home-measurement', group: 'values', order: 40, tool: 'home', related: ['readings', 'guidelines', 'high', 'normal'], sources: ['esc2024', 'cdc-measure', 'nice', 'jsh2019', 'china2024'] },
  // By age and sex
  { id: 'women', group: 'people', order: 10, tool: 'bp', toolArg: { sex: 'f', age: 45, s: 122, d: 78 }, related: ['men', 'pregnancy', 'older-adults', 'normal'], sources: ['esc2024', 'esh2023', 'accaha2017', 'survey'] },
  { id: 'men', group: 'people', order: 20, tool: 'bp', toolArg: { sex: 'm', age: 45, s: 128, d: 82 }, related: ['women', 'older-adults', 'high', 'normal'], sources: ['esc2024', 'esh2023', 'accaha2017', 'survey'] },
  { id: 'children', group: 'people', order: 30, tool: 'child', related: ['normal', 'women', 'men', 'readings'], sources: ['aap2017', 'esh2023', 'who-fact'] },
  { id: 'older-adults', group: 'people', order: 40, tool: 'bp', toolArg: { age: 75, s: 146, d: 78, sex: 'f' }, related: ['low', 'readings', 'guidelines', 'high'], sources: ['esc2024', 'esh2023', 'accaha2017', 'nice', 'survey'] },
  // High, low, pregnancy
  { id: 'high', group: 'conditions', order: 10, tool: 'bp', toolArg: { s: 148, d: 94, age: 55, sex: 'm' }, related: ['guidelines', 'home-measurement', 'normal', 'older-adults'], sources: ['esc2024', 'esh2023', 'accaha2017', 'nice', 'who2021'] },
  { id: 'low', group: 'conditions', order: 20, tool: 'bp', toolArg: { s: 88, d: 58, age: 30, sex: 'f' }, related: ['normal', 'older-adults', 'pregnancy', 'readings'], sources: ['nhs-low', 'ortho-consensus', 'esc2024'] },
  { id: 'pregnancy', group: 'conditions', order: 30, tool: 'pregnancy', related: ['women', 'high', 'home-measurement', 'low'], sources: ['acog', 'nice-ng133', 'nichd-pe'] },
];
