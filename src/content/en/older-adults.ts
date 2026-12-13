import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const old = K.MEANS[K.MEANS.length - 1];
const mid = K.MEANS[1];
const pOld = K.P.prevalence.rows[2];
const acc = (k: string) => K.lo('accaha', k);
const esh = (k: string) => K.lo('esh2023', k);
const O = K.ORTHO;

export default definePage({
  slug: 'blood-pressure-for-seniors',
  nav: 'Older adults',
  card: 'At 60, 70 or 80 the thresholds stay the same; the averages, the targets and the risk of dizziness change.',
  title: 'Blood Pressure for Seniors 2026: One Scale at 60, 70 and 80',
  description: `Blood pressure for seniors in 2026: the same thresholds at 60, 70 and 80, survey averages of ${old.m[0]}/${old.m[1]} for men and ${old.f[0]}/${old.f[1]} for women, and why targets differ.`,
  h1: 'Blood pressure after 60: the same thresholds, different targets',
  intro: `Blood pressure for seniors is judged on the same thresholds as at 30. Enter a reading and an age to see its category and the average from 60.`,
  resume: `At 60, 70 or 80, a reading is classified on exactly the same scale as at 30: no current guideline raises the threshold with age. An office reading of ${K.mmHg(esh('grade1').s!, esh('grade1').d!)} or more is hypertension under the ESC, ESH, NICE, Chinese, Japanese and WHO guidelines, and ${K.mmHg(acc('stage1').s!, acc('stage1').d!)} or more under AHA/ACC. The old rule of thumb "100 plus your age" for the systolic has no place in any of them. What changes with age is the average, which rises, and the treatment target, which becomes more personal. In the NHANES 2001–2008 survey, people aged ${old.from} and over averaged ${K.mmHg(old.m[0], old.m[1])} for men and ${K.mmHg(old.f[0], old.f[1])} for women: a higher systolic than at midlife and a lower diastolic. The CDC's 2021–2023 figures put ${K.pct(pOld.all)} of adults from ${pOld.from} in the American hypertension range or on treatment. A common reading is not the same as a healthy one, and in older people a drop in pressure on standing deserves as much attention as a high number.`,
  faqs: [
    { q: 'What is a normal blood pressure for a 70 year old?', a: `The same as for any adult: under ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} under AHA/ACC, under ${K.mmHg(esh('highnormal').s!, esh('highnormal').d!)} as normal under the ESH. Many people of 70 read higher; the survey average from ${old.from} is ${K.mmHg(old.f[0], old.f[1])} for women. A treatment target, if one is needed, is set with your doctor according to your health, not read off a chart.` },
    { q: 'Is 150/80 too high for an 80 year old?', a: `It is in the hypertension range under all seven guidelines: ${K.classify('esh2023', 150, 80).name.toLowerCase()} for the ESH, ${K.classify('accaha', 150, 80).name.toLowerCase()} for AHA/ACC. Whether to treat, and how far to lower it, depends on frailty, other illnesses and the risk of falls. NICE uses a less strict clinic target from the age of 80, so the same reading may be handled differently.` },
    { q: 'Why is my top number high but my bottom number low?', a: `With age, the large arteries stiffen. Each heartbeat then produces a sharper peak, raising the systolic, while the pressure falls faster between beats, lowering the diastolic. The pattern, with a systolic of ${esh('grade1').s} or more and a diastolic under ${esh('grade1').d}, is isolated systolic hypertension, the most common form after sixty. It is treated as hypertension, not as a harmless sign of age.` },
    { q: 'Why do I feel dizzy when I stand up?', a: `A fall in blood pressure on standing is common in older people, especially with some medicines, dehydration or diabetes. It is called orthostatic hypotension when the systolic drops by ${O.s} mmHg or more, or the diastolic by ${O.d} or more, within ${O.minutes} minutes of standing. Tell your doctor, since it raises the risk of falls and may lead to a change of treatment.` },
  ],
  body: (h) => `
<h2>Why the thresholds do not move with age</h2>
<p>Older blood pressure charts often listed a higher normal value for each decade, and the idea survives in the "100 plus your age" rule. Guidelines dropped it long ago, because long-term studies showed that the risk of stroke and heart failure linked to a given reading does not shrink with age. If anything, the absolute risk grows, because older people have more events. A systolic of ${h.lo('esh2023', 'grade1').s} at 75 is not "normal for your age"; it is a reading that many people of 75 share, which is a different statement.</p>
<p>So the classification is identical at 60, 70 and 80. What the guidelines adjust is what happens next: how quickly to treat, how far to lower the pressure, and how carefully to watch for side effects.</p>
${h.mini('bp', { t: 'Classify a reading at your age', p: ['s', 'd', 'age'], d: { s: 146, d: 78, age: 74, sex: 'f' } })}
<h2>What the averages show after 60</h2>
<p>The NHANES survey groups everyone from ${old.from} in one band, which hides the differences between a 62-year-old and a 90-year-old. Even so, the shift from the band before is clear. Men go from ${h.mmHg(mid.m[0], mid.m[1])} at ${mid.from} to ${mid.to} to ${h.mmHg(old.m[0], old.m[1])}; women from ${h.mmHg(mid.f[0], mid.f[1])} to ${h.mmHg(old.f[0], old.f[1])}. The top number climbs, the bottom one falls, and the pulse pressure widens from ${h.pulse(mid.f[0], mid.f[1])} to ${h.pulse(old.f[0], old.f[1])} mmHg in women.</p>
${h.ageTable('Average blood pressure by age, NHANES 2001–2008, United States (systolic/diastolic, mmHg)')}
<p>Under the American definition, ${h.pct(pOld.m)} of men and ${h.pct(pOld.f)} of women aged ${pOld.from} and over had hypertension or were treated for it in 2021–2023. With the European line the share would be lower, and these are US figures, not a world average.</p>
<h2>Targets: where age really matters</h2>
<p>Once hypertension is confirmed, the guideline sets a target for treatment, and here age and health do change the answer. The 2025 AHA/ACC guideline aims under ${h.mmHg(h.lo('accaha', 'stage1').s!, h.lo('accaha', 'stage1').d!)} for most adults, older ones included when they tolerate it. The ESC 2024 also aims low for most people but asks doctors to relax the target in the very old, the frail, and those who feel faint or fall on treatment. NICE keeps a less strict clinic target from the age of 80. Underneath these figures lies the same idea: lowering the pressure prevents strokes and heart failure at any age, but the benefit has to outweigh dizziness, falls and the burden of extra tablets.</p>
<p>That is a conversation with your doctor, informed by your home readings, your other conditions and what matters to you. A chart can classify a reading; it cannot set your target.</p>
<h3>Frailty changes the balance</h3>
<p>Doctors look less at the birthday than at frailty: walking speed, weight loss, memory, independence. A fit 82-year-old may be treated much like a 60-year-old, while a frail 72-year-old living with several illnesses may be better served by a gentler target. Some people find that, with age, their tablets need reducing rather than increasing, as weight, kidney function and diet change.</p>
<h2>The drop on standing</h2>
<p>Orthostatic hypotension becomes more frequent with age, with diabetes, Parkinson's disease, some blood pressure and prostate medicines, and in hot weather or after a large meal. It is defined by a fall of at least ${h.ORTHO.s} mmHg systolic or ${h.ORTHO.d} mmHg diastolic within ${h.ORTHO.minutes} minutes of standing up. Doctors check it by measuring lying or sitting, then standing.</p>
${h.mini('ortho', { t: 'Measure the drop when you stand up', p: ['ls', 'ld', 'ss', 'sd'], d: { ls: 148, ld: 80, ss: 124, sd: 74 } })}
<p>A positive result is common in people treated for high blood pressure and does not mean the treatment should be stopped; it means it may need adjusting, and that getting up slowly, drinking enough and sitting on the edge of the bed before standing can help. The ${h.a('low', 'low blood pressure page')} covers the symptoms in detail.</p>
${h.box('Readings that need urgent care', `<p>At ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} or more, rest and measure again. If it stays that high without symptoms, call your doctor the same day. With chest pain, breathlessness, weakness on one side, blurred vision or trouble speaking, call emergency services at once. A sudden fall with fainting or confusion also needs prompt help.</p>`)}
<h2>Measuring blood pressure reliably: advice for seniors</h2>
<p>Older arms vary more in size, so check that the cuff fits. An irregular heartbeat such as atrial fibrillation can give scattered readings; a doctor or nurse can compare your device with a manual reading. The ${h.a('readings', 'guide to systolic and diastolic')} explains the widening gap between the two numbers, and the ${h.a('guidelines', 'comparison of guidelines')} sets the seven scales side by side.</p>
<p>Sources: ${h.src('survey')}; ${h.src('prevalence')}; ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}; ${h.src('nice')}; ${h.src('ortho-consensus')}.</p>
`,
});
