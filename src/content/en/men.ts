import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const [young, mid, old] = K.MEANS;
const PR = K.P.prevalence;
const [pYoung, pMid, pOld] = PR.rows;
const acc = (k: string) => K.lo('accaha', k);
const esh = (k: string) => K.lo('esh2023', k);

export default definePage({
  slug: 'normal-blood-pressure-for-men',
  nav: 'Men',
  card: 'Average readings of men by age, why young men run higher than women, and the diastolic peak of midlife.',
  title: 'Normal Blood Pressure for Men 2026: Averages and Thresholds',
  description: `Normal blood pressure for men in 2026: the same thresholds as women, survey averages from ${young.m[0]}/${young.m[1]} under ${mid.from} to ${old.m[0]}/${old.m[1]} after ${old.from}, and why young men run higher.`,
  h1: 'Normal blood pressure for men: thresholds and averages by age',
  intro: `Normal blood pressure for men uses the same limits as for women, but averages differ. Enter your reading and age to see both.`,
  resume: `Normal blood pressure for a man is defined by the same lines as for a woman: under ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} under the American AHA/ACC guideline, under ${K.mmHg(esh('normal').s!, esh('normal').d!)} as optimal and up to the high-normal band from ${K.mmHg(esh('highnormal').s!, esh('highnormal').d!)} under the European ESH. What sets men apart is how early their readings climb. In the NHANES 2001–2008 survey, men aged ${young.from} to ${young.to} averaged ${K.mmHg(young.m[0], young.m[1])}, already close to the American elevated band, and those aged ${mid.from} to ${mid.to} averaged ${K.mmHg(mid.m[0], mid.m[1])}, with the highest diastolic of any group. In the CDC's 2021–2023 figures, ${K.pct(pYoung.m)} of men under forty already meet the American definition of hypertension, nearly twice the share of women. After sixty the systolic keeps rising while the diastolic falls back, and women catch up. For most men the practical message is simple: start measuring in your twenties or thirties, not in your fifties.`,
  faqs: [
    { q: 'Is 130/85 normal for a 45 year old man?', a: `It is above normal under every graded scale. AHA/ACC classes ${K.mmHg(130, 85)} as ${K.classify('accaha', 130, 85).name.toLowerCase()}, the ESH as ${K.classify('esh2023', 130, 85).name.toLowerCase()}, the ESC as ${K.classify('esc2024', 130, 85).name.toLowerCase()}. Men aged ${mid.from} to ${mid.to} averaged ${K.mmHg(mid.m[0], mid.m[1])} in NHANES, so the reading is common, but repeated readings at that level are worth discussing with a doctor.` },
    { q: 'Why do young men have higher blood pressure than young women?', a: `Part of it is biology: before menopause, female hormones help arteries relax, and men have more muscle and body mass on average. Part is lifestyle, with more alcohol, salt and weight gain in early adulthood. The result in NHANES is a gap of ${young.m[0] - young.f[0]} points of systolic between men and women aged ${young.from} to ${young.to}.` },
    { q: 'Can heavy drinking raise blood pressure in men?', a: `Yes. Regular heavy drinking is one of the commonest reversible causes of raised readings in men, and readings often come down after cutting back. Binge drinking also produces high readings the following days. If you drink and your readings are high, tell your doctor honestly how much: it changes the advice you will get.` },
    { q: 'How often should a man get his blood pressure checked?', a: `Guidelines advise regular checks from early adulthood even when readings are normal, and closer follow-up when they reach the elevated or high-normal band, or with diabetes, kidney disease or a family history. Many pharmacies and workplaces offer a quick check; a raised result there is a reason to book a proper series of readings.` },
  ],
  body: (h) => `
<h2>Normal limits, but men's blood pressure climbs earlier</h2>
<p>The first difference between men and women shows up long before middle age. At ${young.from} to ${young.to}, NHANES men averaged a systolic of ${young.m[0]}, against ${young.f[0]} for women, and a diastolic of ${young.m[1]}. That average sits just under the AHA/ACC elevated line of ${h.lo('accaha', 'elevated').s}, which means a large share of young men are above it. The CDC's 2021–2023 survey puts ${h.pct(pYoung.m)} of men aged ${pYoung.from} to ${pYoung.to} in the American hypertension range or on treatment, against ${h.pct(pYoung.f)} of women.</p>
${h.mini('bp', { t: 'Where does your reading sit for a man your age?', p: ['s', 'd', 'age'], d: { s: 128, d: 82, age: 36, sex: 'm' } })}
<p>Most of these young men feel well, and many have never had a reading taken outside a sports medical or a job check. High blood pressure in the twenties and thirties rarely gives symptoms; it is found by measuring.</p>
<h2>The midlife diastolic peak</h2>
<p>Between ${mid.from} and ${mid.to}, men reach their highest diastolic: an average of ${mid.m[1]} in NHANES, against ${young.m[1]} earlier and ${old.m[1]} later. A raised bottom number is typical of this age, when arteries are still fairly elastic but the small vessels resist the flow more. Under AHA/ACC a diastolic of ${h.lo('accaha', 'stage1').d} is enough to place a reading in stage 1, whatever the top number, so many men in their forties first hear the word hypertension because of their diastolic.</p>
${h.ageTable('Average blood pressure of men and women by age, NHANES 2001–2008, United States (systolic/diastolic, mmHg)')}
<p>After sixty the pattern turns. The systolic keeps rising, to an average of ${old.m[0]}, while the diastolic falls back to ${old.m[1]} as large arteries stiffen. Men over ${old.from} still average a lower systolic than women of the same age (${old.f[0]}), the reverse of what happens in early adulthood.</p>
<h3>How many men are affected</h3>
<p>Across all adult ages the CDC counts ${h.pct(PR.all.m)} of men with hypertension under the American definition, rising to ${h.pct(pMid.m)} at ${pMid.from} to ${pMid.to} and ${h.pct(pOld.m)} from ${pOld.from}. For all adults, only ${h.pct(PR.aware)} of people with hypertension know about it and ${h.pct(PR.controlled)} have it under control. These are US figures, measured with the strictest definition among the seven guidelines; with the European line the shares would be lower, but the pattern by age would be the same.</p>
<h2>Habits that weigh on a man's readings</h2>
<p>Several common habits push readings up, and they are more frequent among men. Alcohol is the clearest: regular heavy drinking raises both numbers, and the effect fades when intake falls. Salt, much of it hidden in bread, processed meat and restaurant meals, raises readings in many people. Weight gained around the waist in the thirties and forties tends to bring blood pressure with it. Loud snoring with pauses in breathing, a sign of sleep apnoea, is linked with high readings and is worth reporting to a doctor.</p>
<p>Some substances deserve a mention because they are rarely suspected: anti-inflammatory painkillers taken often, decongestant nasal sprays and tablets, energy drinks, and anabolic steroids used for body-building. If you use any of them and your readings are high, tell your doctor or pharmacist; never stop a prescribed medicine on your own.</p>
${h.box('Erections and blood pressure', `<p>Erection problems can be an early sign of damaged blood vessels, and men who mention them to a doctor are often offered a blood pressure check for that reason. Some blood pressure medicines can affect erections too: if that happens, say so, as alternatives usually exist.</p>`)}
<h2>Getting a reliable figure</h2>
<p>A single reading at a gym, a pharmacy or a work health day is a prompt, not a result. If it is high, take a week of morning and evening readings at home with the method described in the ${h.a('home-measurement', 'home measurement guide')}, and bring the log to a doctor. A reading at or above ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} that stays there after a rest calls for a doctor the same day, and for emergency services if it comes with chest pain, breathlessness, weakness or trouble speaking. For the figures of women and the crossing of the curves, see the ${h.a('women', 'page for women')}; for the upper categories in detail, the ${h.a('high', 'high blood pressure page')}.</p>
<p>Sources: ${h.src('survey')}; ${h.src('prevalence')}; ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}.</p>
`,
});
