/**
 * Blood pressure in pregnancy (ACOG Practice Bulletin 222, NICE NG133): hypertension from the threshold of
 * params.pregnancy.htn (either number), severe from params.pregnancy.severe (either number). Before the week of
 * params.pregnancy.weeks the raised reading points to hypertension present before pregnancy (chronic); from
 * that week, to gestational hypertension, or pre-eclampsia when protein in the urine or organ signs are
 * found, which this tool cannot know.
 */
import P from '../../data/params-2026.json';

export const PREG = P.pregnancy as { htn: { s: number; d: number }; severe: { s: number; d: number }; weeks: number };
export type PregKey = 'normal' | 'chronic' | 'gestational' | 'severe';
export function pregnancy(sys: number, dia: number, weeks: number): { key: PregKey; severe: boolean; raised: boolean; late: boolean } {
  const severe = sys >= PREG.severe.s || dia >= PREG.severe.d;
  const raised = sys >= PREG.htn.s || dia >= PREG.htn.d;
  const late = weeks >= PREG.weeks;
  const key: PregKey = severe ? 'severe' : !raised ? 'normal' : late ? 'gestational' : 'chronic';
  return { key, severe, raised, late };
}
