/** Names of the guidelines and of their categories, as each guideline words them, in the four languages. */
import type { Lang } from '../lib/format';

type L4 = Record<Lang, string>;
const l = (en: string, es: string, fr: string, de: string): L4 => ({ en, es, fr, de });

export const GUIDELINE_NAME: Record<string, L4> = {
  esc2024: l('Europe, cardiologists (ESC 2024)', 'Europa, cardiólogos (ESC 2024)', 'Europe, cardiologues (ESC 2024)', 'Europa, Kardiologie (ESC 2024)'),
  esh2023: l('Europe, hypertension society (ESH 2023)', 'Europa, sociedad de hipertensión (ESH 2023)', 'Europe, société d’hypertension (ESH 2023)', 'Europa, Hypertonie-Gesellschaft (ESH 2023)'),
  accaha: l('United States (AHA/ACC 2025)', 'Estados Unidos (AHA/ACC 2025)', 'États-Unis (AHA/ACC 2025)', 'USA (AHA/ACC 2025)'),
  nice: l('United Kingdom (NICE NG136)', 'Reino Unido (NICE NG136)', 'Royaume-Uni (NICE NG136)', 'Großbritannien (NICE NG136)'),
  china2024: l('China (2024)', 'China (2024)', 'Chine (2024)', 'China (2024)'),
  jsh2019: l('Japan (JSH 2025)', 'Japón (JSH 2025)', 'Japon (JSH 2025)', 'Japan (JSH 2025)'),
  who2021: l('World (WHO 2021)', 'Mundo (OMS 2021)', 'Monde (OMS 2021)', 'Welt (WHO 2021)'),
};
/** Short name, for narrow table columns. */
export const GUIDELINE_SHORT: Record<string, L4> = {
  esc2024: l('ESC 2024', 'ESC 2024', 'ESC 2024', 'ESC 2024'),
  esh2023: l('ESH 2023', 'ESH 2023', 'ESH 2023', 'ESH 2023'),
  accaha: l('AHA/ACC', 'AHA/ACC', 'AHA/ACC', 'AHA/ACC'),
  nice: l('NICE', 'NICE', 'NICE', 'NICE'),
  china2024: l('China 2024', 'China 2024', 'Chine 2024', 'China 2024'),
  jsh2019: l('JSH 2025', 'JSH 2025', 'JSH 2025', 'JSH 2025'),
  who2021: l('WHO 2021', 'OMS 2021', 'OMS 2021', 'WHO 2021'),
};

const C: Record<string, L4> = {
  'esc2024.nonelevated': l('Non-elevated', 'No elevada', 'Non élevée', 'Nicht erhöht'),
  'esc2024.elevated': l('Elevated', 'Elevada', 'Élevée', 'Erhöht'),
  'esc2024.hypertension': l('Hypertension', 'Hipertensión', 'Hypertension', 'Hypertonie'),
  'esh2023.optimal': l('Optimal', 'Óptima', 'Optimale', 'Optimal'),
  'esh2023.normal': l('Normal', 'Normal', 'Normale', 'Normal'),
  'esh2023.highnormal': l('High-normal', 'Normal-alta', 'Normale haute', 'Hochnormal'),
  'esh2023.grade1': l('Grade 1 hypertension', 'Hipertensión grado 1', 'Hypertension grade 1', 'Hypertonie Grad 1'),
  'esh2023.grade2': l('Grade 2 hypertension', 'Hipertensión grado 2', 'Hypertension grade 2', 'Hypertonie Grad 2'),
  'esh2023.grade3': l('Grade 3 hypertension', 'Hipertensión grado 3', 'Hypertension grade 3', 'Hypertonie Grad 3'),
  'accaha.normal': l('Normal', 'Normal', 'Normale', 'Normal'),
  'accaha.elevated': l('Elevated', 'Elevada', 'Élevée', 'Erhöht'),
  'accaha.stage1': l('Stage 1 hypertension', 'Hipertensión estadio 1', 'Hypertension stade 1', 'Hypertonie Stadium 1'),
  'accaha.stage2': l('Stage 2 hypertension', 'Hipertensión estadio 2', 'Hypertension stade 2', 'Hypertonie Stadium 2'),
  'accaha.severe': l('Severe hypertension', 'Hipertensión grave', 'Hypertension sévère', 'Schwere Hypertonie'),
  'nice.below': l('Below the high blood pressure line', 'Por debajo del límite de hipertensión', 'Sous le seuil d’hypertension', 'Unter der Bluthochdruck-Grenze'),
  'nice.stage1': l('Stage 1 hypertension', 'Hipertensión estadio 1', 'Hypertension stade 1', 'Hypertonie Stadium 1'),
  'nice.stage2': l('Stage 2 hypertension', 'Hipertensión estadio 2', 'Hypertension stade 2', 'Hypertonie Stadium 2'),
  'nice.severe': l('Severe hypertension', 'Hipertensión grave', 'Hypertension sévère', 'Schwere Hypertonie'),
  'china2024.normal': l('Normal', 'Normal', 'Normale', 'Normal'),
  'china2024.highnormal': l('High-normal', 'Normal-alta', 'Normale haute', 'Hochnormal'),
  'china2024.grade1': l('Grade 1 hypertension', 'Hipertensión grado 1', 'Hypertension grade 1', 'Hypertonie Grad 1'),
  'china2024.grade2': l('Grade 2 hypertension', 'Hipertensión grado 2', 'Hypertension grade 2', 'Hypertonie Grad 2'),
  'china2024.grade3': l('Grade 3 hypertension', 'Hipertensión grado 3', 'Hypertension grade 3', 'Hypertonie Grad 3'),
  'jsh2019.normal': l('Normal', 'Normal', 'Normale', 'Normal'),
  'jsh2019.highnormal': l('High-normal', 'Normal-alta', 'Normale haute', 'Hochnormal'),
  'jsh2019.elevated': l('Elevated', 'Elevada', 'Élevée', 'Erhöht'),
  'jsh2019.grade1': l('Grade I hypertension', 'Hipertensión grado I', 'Hypertension grade I', 'Hypertonie Grad I'),
  'jsh2019.grade2': l('Grade II hypertension', 'Hipertensión grado II', 'Hypertension grade II', 'Hypertonie Grad II'),
  'jsh2019.grade3': l('Grade III hypertension', 'Hipertensión grado III', 'Hypertension grade III', 'Hypertonie Grad III'),
  'who2021.below': l('Below the high blood pressure line', 'Por debajo del límite de hipertensión', 'Sous le seuil d’hypertension', 'Unter der Bluthochdruck-Grenze'),
  'who2021.hypertension': l('Hypertension', 'Hipertensión', 'Hypertension', 'Hypertonie'),
};
export const catName = (gid: string, key: string, lang: Lang): string => {
  const x = C[`${gid}.${key}`];
  if (!x) throw new Error(`No label for ${gid}.${key}`);
  return x[lang];
};
export const glName = (gid: string, lang: Lang) => GUIDELINE_NAME[gid][lang];
export const glShort = (gid: string, lang: Lang) => GUIDELINE_SHORT[gid][lang];

/** Words used by every table and calculator. */
export const W: Record<string, L4> = {
  systolic: l('Systolic', 'Sistólica', 'Systolique', 'Systolisch'),
  diastolic: l('Diastolic', 'Diastólica', 'Diastolique', 'Diastolisch'),
  age: l('Age', 'Edad', 'Âge', 'Alter'),
  sex: l('Sex', 'Sexo', 'Sexe', 'Geschlecht'),
  women: l('Women', 'Mujeres', 'Femmes', 'Frauen'),
  men: l('Men', 'Hombres', 'Hommes', 'Männer'),
  woman: l('Woman', 'Mujer', 'Femme', 'Frau'),
  man: l('Man', 'Hombre', 'Homme', 'Mann'),
  girls: l('Girls', 'Niñas', 'Filles', 'Mädchen'),
  boys: l('Boys', 'Niños', 'Garçons', 'Jungen'),
  girl: l('Girl', 'Niña', 'Fille', 'Mädchen'),
  boy: l('Boy', 'Niño', 'Garçon', 'Junge'),
  years: l('years', 'años', 'ans', 'Jahre'),
  guideline: l('Guideline', 'Guía', 'Recommandation', 'Leitlinie'),
  category: l('Category', 'Categoría', 'Catégorie', 'Kategorie'),
  range: l('Range (systolic / diastolic)', 'Rango (sistólica / diastólica)', 'Plage (systolique / diastolique)', 'Bereich (systolisch / diastolisch)'),
  and: l('and', 'y', 'et', 'und'),
  or: l('or', 'o', 'ou', 'oder'),
};
export const w = (k: string, lang: Lang) => W[k][lang];
