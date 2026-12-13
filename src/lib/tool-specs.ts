/**
 * Every calculator of the site, declared once (fields + run), in the four languages. Pages pick one with `tool` and
 * its defaults with `toolArg`; mini-simulators reuse the same specs (`h.mini(kind, …)`). All thresholds come from
 * the engines (src/lib/engine), which read src/data/params-2026.json.
 */
import type { Input, ToolSpec, V, ToolOut } from './tool-types';
import { formatNumber, type Lang } from './format';
import { classifyAll, classify, guideline, GUIDELINES, lowFlags, LOW, meansFor, valid, orthostatic, ORTHO, pulsePressure, meanArterial } from './engine/bp';
import { childCategory, screeningValue, ADOLESCENT, CEILINGS, AAP_ADULT_AGE, CHILD_MIN_AGE } from './engine/child';
import P from '../data/params-2026.json';
import { pregnancy, PREG } from './engine/pregnancy';
import { catName, glName, glShort, w } from '../i18n/bp';
import { rangeOf } from './kit';

type Maker = (lang: Lang, a: V) => ToolSpec;
type L4 = [string, string, string, string];
const T = (lang: Lang) => (...x: L4) => x[{ en: 0, es: 1, fr: 2, de: 3 }[lang]];
const N = (x: V[string]) => Number(x) || 0;
const S = (x: V[string]) => String(x);
const MM = 'mmHg';
const URG = (P as unknown as { urgent: { s: number; d: number } }).urgent;

const sysIn = (lang: Lang, a: V, id = 's', label?: string): Input => ({ id, label: label ?? T(lang)('Systolic (top number)', 'Sistólica (máxima)', 'Systolique (le grand chiffre)', 'Systolisch (oberer Wert)'), def: N(a[id] ?? P.exemple.valeurs.s), unit: MM, max: 300 });
const diaIn = (lang: Lang, a: V, id = 'd', label?: string): Input => ({ id, label: label ?? T(lang)('Diastolic (bottom number)', 'Diastólica (mínima)', 'Diastolique (le petit chiffre)', 'Diastolisch (unterer Wert)'), def: N(a[id] ?? P.exemple.valeurs.d), unit: MM, max: 200 });
const ageIn = (lang: Lang, a: V, def = P.exemple.valeurs.age, max = 120): Input => ({ id: 'age', label: w('age', lang), def: N(a.age ?? def), unit: w('years', lang), max });
const sexIn = (lang: Lang, a: V, kids = false): Input => ({ id: 'sex', kind: 'choice', label: w('sex', lang), def: S(a.sex ?? P.exemple.valeurs.sex), options: [{ value: 'f', label: w(kids ? 'girl' : 'woman', lang) }, { value: 'm', label: w(kids ? 'boy' : 'man', lang) }] });
const n = (x: number, lang: Lang) => formatNumber(x, 0, lang);
const reading = (s: number, d: number, lang: Lang) => `${n(s, lang)}/${n(d, lang)}`;
const invalid = (lang: Lang, s: number, d: number): ToolOut => ({
  label: T(lang)('Check the two numbers', 'Revise las dos cifras', 'Vérifiez les deux chiffres', 'Prüfen Sie die beiden Werte'), value: reading(s, d, lang),
  rows: [], note: T(lang)('The systolic (top) number is always higher than the diastolic (bottom) one, and both are above zero.', 'La sistólica (máxima) siempre es mayor que la diastólica (mínima), y ambas son mayores que cero.', 'La systolique (grand chiffre) est toujours plus haute que la diastolique (petit chiffre), et les deux sont supérieures à zéro.', 'Der systolische (obere) Wert ist immer höher als der diastolische (untere), und beide sind größer als null.'),
});
const URGENT = (lang: Lang) => T(lang)(
  `Sit quietly for five minutes and measure again. Still ${URG.s}/${URG.d} or above without symptoms: call your doctor today. With chest pain, breathlessness, weakness, numbness, blurred vision or trouble speaking: call emergency services now.`,
  `Siéntese cinco minutos en calma y vuelva a medir. Si sigue en ${URG.s}/${URG.d} o más sin síntomas, llame hoy a su médico. Con dolor en el pecho, falta de aire, debilidad, entumecimiento, visión borrosa o dificultad para hablar, llame ya a urgencias.`,
  `Restez assis cinq minutes au calme et mesurez de nouveau. Toujours ${URG.s}/${URG.d} ou plus, sans symptôme : appelez votre médecin aujourd’hui. Avec une douleur thoracique, un essoufflement, une faiblesse, un engourdissement, une vision trouble ou un trouble de la parole : appelez tout de suite le 15 ou le 112.`,
  `Setzen Sie sich fünf Minuten ruhig hin und messen Sie erneut. Weiterhin ${URG.s}/${URG.d} oder mehr ohne Beschwerden: noch heute die Arztpraxis anrufen. Mit Brustschmerz, Atemnot, Schwäche, Taubheit, Seh- oder Sprachstörungen: sofort den Notruf 112 wählen.`);

/* ---------- adults: one reading, seven guidelines ---------- */
function adultOut(lang: Lang, s: number, d: number, age: number, sex: 'f' | 'm'): ToolOut {
  const t = T(lang);
  const all = classifyAll(s, d);
  const total = all.length;
  const htn = all.filter((r) => r.cat.level >= 3).length, above = all.filter((r) => r.cat.level === 2).length;
  const low = lowFlags(s, d);
  const veryHigh = s >= URG.s || d >= URG.d;
  const value = veryHigh ? t('Very high', 'Muy alta', 'Très élevée', 'Sehr hoch')
    : htn === total ? t(`High under all ${total}`, `Alta en las ${total}`, `Haute pour les ${total}`, `Hoch nach allen ${total}`)
    : htn > 0 ? t(`High under ${htn} of ${total}`, `Alta en ${htn} de ${total}`, `Haute pour ${htn} sur ${total}`, `Hoch nach ${htn} von ${total}`)
    : above > 0 ? t(`Above normal under ${above} of ${total}`, `Por encima de lo normal en ${above} de ${total}`, `Au-dessus de la normale pour ${above} sur ${total}`, `Über normal nach ${above} von ${total}`)
    : low.any ? t('Low', 'Baja', 'Basse', 'Niedrig')
    : t(`Normal under all ${total}`, `Normal en las ${total}`, `Normale pour les ${total}`, `Normal nach allen ${total}`);
  const m = meansFor(age);
  const avg = m ? m[sex] : undefined;
  const who = sex === 'f' ? w('women', lang) : w('men', lang);
  const ageTxt = m ? (m.to === null ? `${n(m.from, lang)}+` : `${n(m.from, lang)}–${n(m.to, lang)}`) : '';
  const sub = avg ? t(`Average for ${who.toLowerCase()} aged ${ageTxt}: ${reading(avg[0], avg[1], 'en')} mmHg`, `Promedio de ${who.toLowerCase()} de ${ageTxt} años: ${reading(avg[0], avg[1], lang)} mmHg`, `Moyenne des ${who.toLowerCase()} de ${ageTxt} ans : ${reading(avg[0], avg[1], lang)} mmHg`, `Durchschnitt ${who} ${ageTxt} Jahre: ${reading(avg[0], avg[1], lang)} mmHg`) : undefined;
  const lowNote = low.any ? t(`Under ${LOW.s}/${LOW.d} counts as low blood pressure (NHS). Low readings without symptoms are often normal.`, `Por debajo de ${LOW.s}/${LOW.d} se considera presión baja (NHS). Sin síntomas suele ser normal.`, `Sous ${LOW.s}/${LOW.d}, on parle de tension basse (NHS). Sans symptôme, c’est souvent normal.`, `Unter ${LOW.s}/${LOW.d} gilt der Blutdruck als niedrig (NHS). Ohne Beschwerden ist das oft normal.`) : '';
  const note = [lowNote, t('One reading is not a diagnosis: hypertension is confirmed on repeated measurements.', 'Una medición no es un diagnóstico: la hipertensión se confirma con mediciones repetidas.', 'Une mesure n’est pas un diagnostic : l’hypertension se confirme sur des mesures répétées.', 'Ein Messwert ist keine Diagnose: Bluthochdruck wird durch wiederholte Messungen bestätigt.')].filter(Boolean).join(' ');
  return {
    label: t(`Your reading ${reading(s, d, lang)} mmHg`, `Su medición ${reading(s, d, lang)} mmHg`, `Votre mesure ${reading(s, d, lang)} mmHg`, `Ihr Messwert ${reading(s, d, lang)} mmHg`),
    value, sub, alert: veryHigh ? URGENT(lang) : undefined,
    rows: all.map((r) => [glShort(r.id, lang), catName(r.id, r.cat.key, lang) + (r.isolatedSystolic ? t(' (isolated systolic)', ' (sistólica aislada)', ' (systolique isolée)', ' (isoliert systolisch)') : ''), r.cat.level]),
    rowsInTable: true,
    table: { caption: t('The category of your reading under each guideline, and its range (systolic / diastolic, mmHg). The higher of the two numbers decides.', 'Categoría de su medición en cada guía y su rango (sistólica / diastólica, mmHg). Decide la más alta de las dos cifras.', 'La catégorie de votre mesure selon chaque recommandation, et sa plage (systolique / diastolique, mmHg). Le plus haut des deux chiffres décide.', 'Kategorie Ihres Messwerts nach jeder Leitlinie und ihr Bereich (systolisch / diastolisch, mmHg). Der höhere der beiden Werte entscheidet.'),
      headers: [w('guideline', lang), w('category', lang), w('range', lang)], align: ['l', 'l', 'l'],
      rows: all.map((r) => [glName(r.id, lang), catName(r.id, r.cat.key, lang), rangeOf(guideline(r.id).cats, r.index, lang)]) },
    note,
  };
}

const bpTool: Maker = (lang, a) => ({
  inputs: [sysIn(lang, a), diaIn(lang, a), ageIn(lang, a), sexIn(lang, a)],
  run: (v) => {
    const s = N(v.s), d = N(v.d), age = N(v.age), sex = S(v.sex) === 'm' ? 'm' : 'f';
    if (!valid(s, d)) return invalid(lang, s, d);
    if (age < AAP_ADULT_AGE) return childOut(lang, s, d, Math.max(CHILD_MIN_AGE, Math.floor(age)), sex);
    return adultOut(lang, s, d, age, sex);
  },
});

/* ---------- children and teenagers: AAP 2017 ---------- */
const CHILD_CAT: Record<string, L4> = {
  normal: ['Normal', 'Normal', 'Normale', 'Normal'],
  check: ['Above the screening value', 'Por encima del valor de cribado', 'Au-dessus de la valeur de dépistage', 'Über dem Screening-Wert'],
  elevatedPlus: ['Elevated or higher', 'Elevada o superior', 'Élevée ou plus', 'Erhöht oder höher'],
  stage1Plus: ['Stage 1 or higher', 'Estadio 1 o superior', 'Stade 1 ou plus', 'Stadium 1 oder höher'],
  elevated: ['Elevated', 'Elevada', 'Élevée', 'Erhöht'],
  stage1: ['Stage 1 hypertension', 'Hipertensión estadio 1', 'Hypertension stade 1', 'Hypertonie Stadium 1'],
  stage2: ['Stage 2 hypertension', 'Hipertensión estadio 2', 'Hypertension stade 2', 'Hypertonie Stadium 2'],
};
const cut = (p: [number | null, number | null], lang: Lang) => p[1] === null ? `${n(p[0]!, lang)}` : `${n(p[0]!, lang)}/${n(p[1], lang)}`;
function childOut(lang: Lang, s: number, d: number, age: number, sex: 'f' | 'm'): ToolOut {
  const t = T(lang);
  const c = childCategory(s, d, age, sex);
  const scr = screeningValue(age, sex);
  const who = sex === 'f' ? w('girl', lang) : w('boy', lang);
  const teen = c.basis === 'adolescent';
  const rows: Array<[string, string, number?]> = teen ? [
    [t('Elevated from (systolic)', 'Elevada desde (sistólica)', 'Élevée dès (systolique)', 'Erhöht ab (systolisch)'), cut(ADOLESCENT.elevated, lang)],
    [t('Stage 1 from', 'Estadio 1 desde', 'Stade 1 dès', 'Stadium 1 ab'), cut(ADOLESCENT.stage1, lang)],
    [t('Stage 2 from', 'Estadio 2 desde', 'Stade 2 dès', 'Stadium 2 ab'), cut(ADOLESCENT.stage2, lang)],
  ] : [
    [t('Screening value for this age (AAP table 6)', 'Valor de cribado para esta edad (tabla 6 AAP)', 'Valeur de dépistage à cet âge (tableau 6 AAP)', 'Screening-Wert für dieses Alter (AAP-Tabelle 6)'), reading(scr[0], scr[1], lang)],
    [t('At least stage 1 from', 'Al menos estadio 1 desde', 'Au moins stade 1 dès', 'Mindestens Stadium 1 ab'), reading(CEILINGS.stage1[0], CEILINGS.stage1[1], lang)],
    [t('Stage 2 at any height from', 'Estadio 2 con cualquier talla desde', 'Stade 2 quelle que soit la taille dès', 'Stadium 2 bei jeder Größe ab'), reading(CEILINGS.stage2[0], CEILINGS.stage2[1], lang)],
  ];
  return {
    label: t(`${who}, ${n(age, lang)} years, ${reading(s, d, lang)} mmHg`, `${who}, ${n(age, lang)} años, ${reading(s, d, lang)} mmHg`, `${who}, ${n(age, lang)} ans, ${reading(s, d, lang)} mmHg`, `${who}, ${n(age, lang)} Jahre, ${reading(s, d, lang)} mmHg`),
    value: CHILD_CAT[c.key][{ en: 0, es: 1, fr: 2, de: 3 }[lang]],
    sub: teen
      ? t(`AAP 2017, from age ${AAP_ADULT_AGE}: the same thresholds for every teenager`, `AAP 2017, desde los ${AAP_ADULT_AGE} años: los mismos umbrales para todos`, `AAP 2017, dès ${AAP_ADULT_AGE} ans : les mêmes seuils pour tous les adolescents`, `AAP 2017, ab ${AAP_ADULT_AGE} Jahren: dieselben Grenzen für alle Jugendlichen`)
      : c.key === 'check'
        ? t('AAP 2017: the exact category depends on height, read on the percentile tables by the doctor', 'AAP 2017: la categoría exacta depende de la talla y se lee en las tablas de percentiles', 'AAP 2017 : la catégorie exacte dépend de la taille et se lit sur les tables de percentiles', 'AAP 2017: Die genaue Kategorie hängt von der Größe ab und wird in den Perzentiltabellen abgelesen')
        : t('AAP 2017, screening values and fixed limits that hold at any height', 'AAP 2017, valores de cribado y límites fijos válidos con cualquier talla', 'AAP 2017, valeurs de dépistage et limites fixes valables quelle que soit la taille', 'AAP 2017, Screening-Werte und feste Grenzen, die bei jeder Größe gelten'),
    rows,
    note: t('Children are classified on three separate visits, with a cuff that fits the arm. This is a first look, not a diagnosis.', 'En niños la clasificación exige tres visitas distintas y un manguito adaptado al brazo. Es una primera orientación, no un diagnóstico.', 'Chez l’enfant, la classification demande trois consultations distinctes et un brassard adapté au bras. C’est un premier repère, pas un diagnostic.', 'Bei Kindern erfolgt die Einordnung an drei getrennten Terminen mit passender Manschette. Das ist eine erste Orientierung, keine Diagnose.'),
  };
}
const childTool: Maker = (lang, a) => ({
  inputs: [ageIn(lang, a, 8, 17), sexIn(lang, a, true), sysIn(lang, { s: 104, ...a }), diaIn(lang, { d: 64, ...a })],
  run: (v) => {
    const s = N(v.s), d = N(v.d), age = Math.min(17, Math.max(CHILD_MIN_AGE, Math.floor(N(v.age)))), sex = S(v.sex) === 'm' ? 'm' : 'f';
    if (!valid(s, d)) return invalid(lang, s, d);
    return childOut(lang, s, d, age, sex);
  },
});

/* ---------- pregnancy: ACOG and NICE NG133 ---------- */
const PREG_CAT: Record<string, L4> = {
  normal: ['Below the pregnancy threshold', 'Por debajo del umbral del embarazo', 'Sous le seuil de la grossesse', 'Unter der Schwangerschafts-Grenze'],
  chronic: [`Raised before ${PREG.weeks} weeks`, `Elevada antes de la semana ${PREG.weeks}`, `Élevée avant ${PREG.weeks} semaines`, `Erhöht vor der ${PREG.weeks}. Woche`],
  gestational: [`Raised from ${PREG.weeks} weeks`, `Elevada desde la semana ${PREG.weeks}`, `Élevée à partir de ${PREG.weeks} semaines`, `Erhöht ab der ${PREG.weeks}. Woche`],
  severe: ['Severe range', 'Rango grave', 'Zone sévère', 'Schwerer Bereich'],
};
const pregTool: Maker = (lang, a) => ({
  inputs: [sysIn(lang, { s: 118, ...a }), diaIn(lang, { d: 74, ...a }), { id: 'wk', label: T(lang)('Week of pregnancy', 'Semana de embarazo', 'Semaine de grossesse', 'Schwangerschaftswoche'), def: N(a.wk ?? 28), unit: T(lang)('wk', 'sem.', 'SA', 'SSW'), max: 42 }],
  run: (v) => {
    const t = T(lang);
    const s = N(v.s), d = N(v.d), wk = N(v.wk);
    if (!valid(s, d)) return invalid(lang, s, d);
    const r = pregnancy(s, d, wk);
    const idx = { en: 0, es: 1, fr: 2, de: 3 }[lang];
    return {
      label: t(`${reading(s, d, lang)} mmHg at week ${n(wk, lang)}`, `${reading(s, d, lang)} mmHg en la semana ${n(wk, lang)}`, `${reading(s, d, lang)} mmHg à ${n(wk, lang)} SA`, `${reading(s, d, lang)} mmHg in SSW ${n(wk, lang)}`),
      value: PREG_CAT[r.key][idx],
      rows: [
        [t('Hypertension in pregnancy from', 'Hipertensión en el embarazo desde', 'Hypertension de la grossesse dès', 'Schwangerschaftshochdruck ab'), `${reading(PREG.htn.s, PREG.htn.d, lang)}`],
        [t('Severe range from', 'Rango grave desde', 'Zone sévère dès', 'Schwerer Bereich ab'), `${reading(PREG.severe.s, PREG.severe.d, lang)}`],
        [t('Week that separates the two diagnoses', 'Semana que separa los dos diagnósticos', 'Semaine qui sépare les deux diagnostics', 'Woche, die beide Diagnosen trennt'), n(PREG.weeks, lang)],
      ],
      alert: r.severe ? t('A reading in the severe range in pregnancy needs care the same day: call your maternity unit or emergency services.', 'Una cifra en rango grave durante el embarazo requiere atención el mismo día: llame a su maternidad o a urgencias.', 'Une tension dans la zone sévère pendant la grossesse demande un avis le jour même : appelez la maternité ou le 15.', 'Ein Wert im schweren Bereich in der Schwangerschaft braucht noch am selben Tag ärztliche Hilfe: Kreißsaal oder Notruf 112 anrufen.') : undefined,
      note: r.severe ? undefined : r.raised
          ? t('A raised reading in pregnancy is checked again within hours or days by your midwife or doctor, with a urine test for protein.', 'Una cifra elevada en el embarazo se vuelve a medir en horas o días con su matrona o médico, junto con un análisis de proteínas en orina.', 'Une tension élevée pendant la grossesse se recontrôle dans les heures ou les jours chez la sage-femme ou le médecin, avec une recherche de protéines dans les urines.', 'Ein erhöhter Wert in der Schwangerschaft wird innerhalb von Stunden oder Tagen bei Hebamme oder Ärztin kontrolliert, mit Eiweißtest im Urin.')
          : t('Below the threshold. Headache, vision problems or sudden swelling still deserve a call to your midwife or doctor.', 'Por debajo del umbral. Dolor de cabeza, problemas de visión o hinchazón repentina merecen igualmente una llamada a su matrona o médico.', 'Sous le seuil. Maux de tête, troubles de la vue ou gonflement soudain méritent tout de même un appel à la sage-femme ou au médecin.', 'Unter der Grenze. Kopfschmerz, Sehstörungen oder plötzliche Schwellungen sind trotzdem ein Grund, Hebamme oder Ärztin anzurufen.'),
    };
  },
});

/* ---------- orthostatic drop ---------- */
const orthoTool: Maker = (lang, a) => {
  const t = T(lang);
  return {
    inputs: [
      sysIn(lang, { ls: 128, ...a }, 'ls', t('Lying: systolic', 'Tumbado: sistólica', 'Allongé : systolique', 'Liegend: systolisch')),
      diaIn(lang, { ld: 80, ...a }, 'ld', t('Lying: diastolic', 'Tumbado: diastólica', 'Allongé : diastolique', 'Liegend: diastolisch')),
      sysIn(lang, { ss: 110, ...a }, 'ss', t(`Standing ${ORTHO.minutes} min: systolic`, `De pie ${ORTHO.minutes} min: sistólica`, `Debout ${ORTHO.minutes} min : systolique`, `Stehend ${ORTHO.minutes} Min.: systolisch`)),
      diaIn(lang, { sd: 76, ...a }, 'sd', t(`Standing ${ORTHO.minutes} min: diastolic`, `De pie ${ORTHO.minutes} min: diastólica`, `Debout ${ORTHO.minutes} min : diastolique`, `Stehend ${ORTHO.minutes} Min.: diastolisch`)),
    ],
    run: (v) => {
      const o = orthostatic(N(v.ls), N(v.ld), N(v.ss), N(v.sd));
      return {
        label: t('Drop on standing up', 'Descenso al ponerse de pie', 'Baisse au lever', 'Abfall beim Aufstehen'),
        value: `${n(o.dropS, lang)}/${n(o.dropD, lang)} mmHg`,
        sub: o.positive ? t('Meets the definition of orthostatic hypotension', 'Cumple la definición de hipotensión ortostática', 'Correspond à la définition de l’hypotension orthostatique', 'Erfüllt die Definition der orthostatischen Hypotonie') : t('Below the orthostatic hypotension threshold', 'Por debajo del umbral de hipotensión ortostática', 'Sous le seuil d’hypotension orthostatique', 'Unter der Grenze der orthostatischen Hypotonie'),
        rows: [
          [t('Systolic drop', 'Descenso sistólico', 'Baisse systolique', 'Systolischer Abfall'), `${n(o.dropS, lang)} mmHg`],
          [t('Diastolic drop', 'Descenso diastólico', 'Baisse diastolique', 'Diastolischer Abfall'), `${n(o.dropD, lang)} mmHg`],
          [t('Threshold', 'Umbral', 'Seuil', 'Grenze'), `${n(ORTHO.s, lang)} ${w('or', lang)} ${n(ORTHO.d, lang)} mmHg`],
        ],
        note: t(`Measured after five minutes lying down, then within ${ORTHO.minutes} minutes of standing. Dizziness on standing is worth mentioning to a doctor even under the threshold.`, `Medido tras cinco minutos tumbado y luego en los ${ORTHO.minutes} minutos tras ponerse de pie. El mareo al levantarse merece comentarse con el médico aunque no se alcance el umbral.`, `Mesure après cinq minutes allongé, puis dans les ${ORTHO.minutes} minutes qui suivent le lever. Un vertige au lever mérite d’être signalé au médecin même sous le seuil.`, `Gemessen nach fünf Minuten Liegen, dann innerhalb von ${ORTHO.minutes} Minuten nach dem Aufstehen. Schwindel beim Aufstehen sollte man auch unterhalb der Grenze ärztlich ansprechen.`),
      };
    },
  };
};

/* ---------- pulse pressure and mean arterial pressure ---------- */
const pulseTool: Maker = (lang, a) => ({
  inputs: [sysIn(lang, { s: 132, ...a }), diaIn(lang, { d: 78, ...a })],
  run: (v) => {
    const t = T(lang);
    const s = N(v.s), d = N(v.d);
    if (!valid(s, d)) return invalid(lang, s, d);
    const pp = pulsePressure(s, d), map = meanArterial(s, d);
    const esh = classify('esh2023', s, d);
    return {
      label: t('Pulse pressure (systolic minus diastolic)', 'Presión de pulso (sistólica menos diastólica)', 'Pression pulsée (systolique moins diastolique)', 'Pulsdruck (systolisch minus diastolisch)'),
      value: `${n(pp, lang)} mmHg`,
      rows: [
        [t('Mean arterial pressure', 'Presión arterial media', 'Pression artérielle moyenne', 'Mittlerer arterieller Druck'), `${n(Math.round(map), lang)} mmHg`],
        [t('Systolic', 'Sistólica', 'Systolique', 'Systolisch'), `${n(s, lang)} mmHg`],
        [t('Diastolic', 'Diastólica', 'Diastolique', 'Diastolisch'), `${n(d, lang)} mmHg`],
        [glShort('esh2023', lang), catName('esh2023', esh.cat.key, lang)],
      ],
      note: t('Mean arterial pressure here is the usual estimate: diastolic plus one third of the pulse pressure.', 'La presión arterial media es aquí la estimación habitual: diastólica más un tercio de la presión de pulso.', 'La pression artérielle moyenne est ici l’estimation usuelle : diastolique plus un tiers de la pression pulsée.', 'Der mittlere arterielle Druck ist hier die übliche Schätzung: diastolisch plus ein Drittel des Pulsdrucks.'),
    };
  },
});

/* ---------- home readings: average against home thresholds ---------- */
const homeTool: Maker = (lang, a) => {
  const t = T(lang);
  return {
    inputs: [
      sysIn(lang, { ms: 134, ...a }, 'ms', t('Morning average: systolic', 'Media de la mañana: sistólica', 'Moyenne du matin : systolique', 'Morgens im Mittel: systolisch')),
      diaIn(lang, { md: 84, ...a }, 'md', t('Morning average: diastolic', 'Media de la mañana: diastólica', 'Moyenne du matin : diastolique', 'Morgens im Mittel: diastolisch')),
      sysIn(lang, { es: 128, ...a }, 'es', t('Evening average: systolic', 'Media de la noche: sistólica', 'Moyenne du soir : systolique', 'Abends im Mittel: systolisch')),
      diaIn(lang, { ed: 80, ...a }, 'ed', t('Evening average: diastolic', 'Media de la noche: diastólica', 'Moyenne du soir : diastolique', 'Abends im Mittel: diastolisch')),
    ],
    run: (v) => {
      const s = Math.round((N(v.ms) + N(v.es)) / 2), d = Math.round((N(v.md) + N(v.ed)) / 2);
      if (!valid(s, d)) return invalid(lang, s, d);
      const all = classifyAll(s, d, { home: true });
      const htn = all.filter((r) => r.cat.level >= 3).length;
      return {
        label: t('Home average', 'Media en casa', 'Moyenne à domicile', 'Mittelwert zu Hause'),
        value: `${reading(s, d, lang)} mmHg`,
        sub: htn ? t(`At or above the home threshold under ${htn} of ${all.length} guidelines`, `En o por encima del umbral domiciliario en ${htn} de ${all.length} guías`, `Au seuil à domicile ou au-dessus pour ${htn} recommandations sur ${all.length}`, `Auf oder über der Heimgrenze nach ${htn} von ${all.length} Leitlinien`) : t('Under the home threshold of every guideline listed', 'Por debajo del umbral domiciliario de todas las guías', 'Sous le seuil à domicile de toutes les recommandations', 'Unter der Heimgrenze aller Leitlinien'),
        rows: all.map((r) => [glShort(r.id, lang), catName(r.id, r.cat.key, lang), r.cat.level]),
        note: t('Home thresholds are lower than office ones because readings taken at rest at home run lower. Average at least three days, ideally seven, leaving out the first day.', 'Los umbrales domiciliarios son más bajos que los de consulta porque en reposo en casa las cifras salen más bajas. Promedie al menos tres días, mejor siete, sin contar el primero.', 'Les seuils à domicile sont plus bas qu’au cabinet, car la tension mesurée au repos chez soi est plus basse. Faites la moyenne sur au moins trois jours, idéalement sept, sans compter le premier.', 'Heimgrenzen liegen unter den Praxisgrenzen, weil Ruhewerte zu Hause niedriger ausfallen. Mitteln Sie mindestens drei, besser sieben Tage, ohne den ersten Tag.'),
      };
    },
  };
};

const TOOLS: Record<string, Maker> = { bp: bpTool, child: childTool, pregnancy: pregTool, ortho: orthoTool, pulse: pulseTool, home: homeTool };
export const TOOL_KINDS = Object.keys(TOOLS);
export function getTool(kind: string, args: V = {}, lang: Lang = 'en'): ToolSpec {
  const make = TOOLS[kind];
  if (!make) throw new Error(`Unknown calculator: ${kind}`);
  return make(lang, args ?? {});
}
export { GUIDELINES };
