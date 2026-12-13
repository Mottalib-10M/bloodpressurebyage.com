import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const acc = (k: string) => K.lo('accaha', k);
const esh = (k: string) => K.lo('esh2023', k);
const nice = (k: string) => K.lo('nice', k);
const U = K.P.urgent;

export default definePage({
  slug: 'high-blood-pressure-range',
  nav: 'High blood pressure',
  card: 'Stage 1, stage 2, grades 1 to 3, severe: the upper ranges of each guideline and when a reading is an emergency.',
  title: 'High Blood Pressure Range 2026: Stages, Grades and Severe',
  description: `High blood pressure range in 2026: stage 1 from ${acc('stage1').s}/${acc('stage1').d} in the US, grade 1 from ${esh('grade1').s}/${esh('grade1').d} in Europe, up to severe at ${U.s}/${U.d}, and how a diagnosis is confirmed.`,
  h1: 'High blood pressure range: from the first stage to the severe level',
  intro: `Where does the high blood pressure range start? Enter your reading: the checker gives its stage or grade under each guideline and flags urgent ones.`,
  resume: `High blood pressure, or hypertension, starts at ${K.mmHg(esh('grade1').s!, esh('grade1').d!)} measured in the office under the European, British, Chinese, Japanese and WHO guidelines, and at ${K.mmHg(acc('stage1').s!, acc('stage1').d!)} under the American AHA/ACC guideline. Above that line the scales climb in steps. The ESH counts grade 1 from ${K.mmHg(esh('grade1').s!, esh('grade1').d!)}, grade 2 from ${K.mmHg(esh('grade2').s!, esh('grade2').d!)} and grade 3 from ${K.mmHg(esh('grade3').s!, esh('grade3').d!)}. AHA/ACC puts everything from ${K.mmHg(acc('stage2').s!, acc('stage2').d!)} in stage 2. NICE has stage 1, stage 2 from ${K.mmHg(nice('stage2').s!, nice('stage2').d!)}, and severe hypertension from a systolic of ${nice('severe').s} or a diastolic of ${nice('severe').d}. In every guideline, one number is enough to place the reading in a category. A high reading is a reason to measure again on other days, at home or over 24 hours, because the diagnosis rests on repeated values. The exception is a reading of ${K.mmHg(U.s, U.d)} or more with chest pain, breathlessness, weakness, blurred vision or trouble speaking: that needs emergency care at once.`,
  faqs: [
    { q: 'Is 140/90 considered high blood pressure?', a: `Yes, under all seven guidelines: it is the start of grade 1 for the ESH, China and Japan, stage 1 for NICE, plain hypertension for the ESC and the WHO, and stage 2 for AHA/ACC. As a single office reading it is a reason to measure again; as an average of repeated readings it is the usual threshold for diagnosis.` },
    { q: 'What blood pressure is dangerously high?', a: `Around ${K.mmHg(U.s, U.d)} is where NICE and the 2025 AHA/ACC guideline place severe hypertension. Rest for ${K.P.homeProtocol.restMinutes} minutes and measure again. If it stays that high, call your doctor the same day. If it comes with chest pain, breathlessness, weakness on one side, blurred vision, confusion or trouble speaking, call emergency services immediately.` },
    { q: 'Can you have high blood pressure without symptoms?', a: `Almost always. Most people with hypertension feel nothing for years, which is why it is found by measuring. Headaches and nosebleeds are not reliable signs. Symptoms such as chest pain, severe headache or vision changes appear mainly at very high levels or when an organ is already affected, and then need urgent assessment.` },
    { q: 'What is the difference between stage 1 and stage 2 hypertension?', a: `Under AHA/ACC, stage 1 runs from ${K.mmHg(acc('stage1').s!, acc('stage1').d!)} to just under ${K.mmHg(acc('stage2').s!, acc('stage2').d!)}, and stage 2 starts at ${K.mmHg(acc('stage2').s!, acc('stage2').d!)}. Under NICE the steps are higher: stage 1 from ${K.mmHg(nice('stage1').s!, nice('stage1').d!)}, stage 2 from ${K.mmHg(nice('stage2').s!, nice('stage2').d!)}. The same word therefore covers different numbers depending on the guideline in use.` },
  ],
  body: (h) => `
<h2>The high blood pressure range in each guideline</h2>
<p>Each guideline divides hypertension into steps so that doctors can judge urgency and intensity of care. The European and Asian guidelines use grades, the American and British ones stages, and the WHO a single category. The steps line up imperfectly: an ESH grade 2 reading, for example ${h.mmHg(165, 102)}, is stage 2 under NICE and also stage 2 under AHA/ACC, but the American stage 2 begins much lower, at ${h.mmHg(acc('stage2').s!, acc('stage2').d!)}, where the ESH still says grade 1.</p>
${h.mini('bp', { t: 'Which stage or grade is your reading?', p: ['s', 'd'], d: { s: 152, d: 96, age: 55, sex: 'm' } })}
${h.glTable('esh2023', 'ESH 2023: from optimal to grade 3 (office readings, mmHg)')}
<p>The ESH table is the most detailed of the seven and the one most often printed in monitor manuals and leaflets. Grade 1 is where lifestyle change and a risk assessment begin, and where many people with other risk factors are offered treatment. Grades 2 and 3 usually lead to treatment soon after the readings are confirmed, with checks of the heart, kidneys and eyes.</p>
${h.glTable('nice', 'NICE NG136: clinic thresholds (mmHg)')}
<h2>One high reading is not hypertension</h2>
<p>A diagnosis rests on repeated values. The rules differ: NICE asks for a 24-hour ambulatory recording or a week of home readings when the clinic reading is between its stage 1 and severe lines; China asks for raised office readings on three different days; the WHO on two. The reason is simple. Many people read higher in a surgery than at home, an effect called white-coat hypertension, and one value says little about the average over a day.</p>
<p>So the useful sequence after a high reading is: repeat it after a few calm minutes, then measure at home morning and evening for a week with the ${h.a('home-measurement', 'method described in the home measurement guide')}, and take the log to a doctor. At home the line for hypertension sits lower, at ${h.mmHg(h.lo('esc2024', 'hypertension', true).s!, h.lo('esc2024', 'hypertension', true).d!)} in Europe and the UK.</p>
<h3>Isolated systolic and diastolic forms</h3>
<p>A reading in the high range by one number only is still hypertension. A high systolic with a normal diastolic is the usual form after sixty; a high diastolic with a normal systolic is seen more in younger adults. Both are graded by the raised number.</p>
<h2>Very high readings: urgency and emergency</h2>
<p>From ${h.mmHg(h.P.urgent.s, h.P.urgent.d)}, NICE speaks of severe hypertension, and the 2025 AHA/ACC guideline uses the same words just above that level. What makes it an emergency is not the figure alone but signs that an organ is suffering: chest pain, shortness of breath, weakness or numbness on one side, confusion, trouble speaking, a sudden severe headache, blurred or lost vision. With any of these, call emergency services and do not drive yourself.</p>
<p>Without symptoms, a very high reading is still a reason to rest and measure again, then to contact a doctor the same day. Doctors usually lower such pressure over hours to days, not minutes, because a fall that is too fast can harm the brain and the heart: taking extra tablets at home to bring a number down is not a safe response.</p>
${h.box('What a high reading is not', `<p>It is not a diagnosis, a verdict on your health, or a reason to start, stop or double any medicine on your own. It is a signal to measure properly and talk to a doctor, nurse or pharmacist, who will look at your readings alongside your other risks.</p>`)}
<h2>Why the upper ranges matter over time</h2>
<p>Raised pressure works slowly. Over years it thickens the heart muscle, stiffens and narrows arteries, strains the small vessels of the kidneys, eyes and brain, and raises the risk of stroke, heart attack, heart failure, kidney disease. The risk climbs steadily with the reading, which is why each step up the scale gets more attention. Lowering the pressure reduces that risk.</p>
<p>Lifestyle measures help at every level: less salt, less alcohol, regular activity, weight loss when needed, not smoking. Medicines are added according to the level, the confirmed diagnosis and your overall risk, a decision made with your doctor. The ${h.a('guidelines', 'comparison of guidelines by country')} shows where each scale begins, and the ${h.a('older-adults', 'page on older adults')} explains why targets vary with age.</p>
<p>Sources: ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}; ${h.src('nice')}; ${h.src('who2021')}.</p>
`,
});
