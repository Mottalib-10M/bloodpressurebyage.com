import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const C = K.CHILD.P;
const TEEN = K.AAP_ADULT_AGE;
const pair = (p: [number | null, number | null]) => `${p[0]}/${p[1]}`;
const scr = (age: number, sex: 'm' | 'f') => K.child(age, sex).screen;

export default definePage({
  slug: 'blood-pressure-chart-for-children',
  nav: 'Children and teenagers',
  card: 'The AAP 2017 screening values by age for boys and girls, the fixed limits, and the switch to adult thresholds at 13.',
  title: 'Blood Pressure Chart for Children 2026: AAP Values by Age',
  description: `Blood pressure chart for children in 2026: AAP screening values for boys and girls of ${C.minAge} to ${TEEN - 1}, the fixed ${pair(C.ceilings.stage1)} and ${pair(C.ceilings.stage2)} limits, and teen thresholds from ${TEEN}.`,
  h1: 'Blood pressure chart for children and teenagers',
  intro: `A blood pressure chart for children needs the age and the sex: enter them with the two numbers, and the checker compares the reading with the AAP 2017 values.`,
  resume: `Children have no single normal blood pressure: the normal range rises with age and height, and paediatricians read it on percentile tables. The American Academy of Pediatrics, in its 2017 guideline, also published a short table of screening values that needs no height. Below that value a reading is normal for any child of that age and sex: ${K.mmHg(scr(3, 'm')[0], scr(3, 'm')[1])} for a boy of three, ${K.mmHg(scr(8, 'f')[0], scr(8, 'f')[1])} for a girl of eight, ${K.mmHg(scr(12, 'm')[0], scr(12, 'm')[1])} for a boy of twelve. Above it, the exact category depends on height and is set by the doctor. Two fixed limits hold whatever the height: from ${K.mmHg(C.ceilings.stage1[0], C.ceilings.stage1[1])} a child is at least in stage 1 hypertension, and from ${K.mmHg(C.ceilings.stage2[0], C.ceilings.stage2[1])} in stage 2. From the age of ${TEEN}, the AAP uses fixed thresholds that match the adult American ones: elevated from a systolic of ${C.adolescent.elevated[0]}, stage 1 from ${K.mmHg(C.adolescent.stage1[0]!, C.adolescent.stage1[1]!)}. A diagnosis in a child is made on three separate visits, with a cuff that fits the arm.`,
  faqs: [
    { q: 'What is a normal blood pressure for a 10 year old?', a: `Under the AAP 2017 screening value, a reading is normal at any height: ${K.mmHg(scr(10, 'm')[0], scr(10, 'm')[1])} for a boy of ten and ${K.mmHg(scr(10, 'f')[0], scr(10, 'f')[1])} for a girl. A reading above that value is not abnormal by itself; the doctor then reads the percentile for the child's height. Readings vary a lot in children, so one high value is always repeated.` },
    { q: 'At what age do children use adult blood pressure ranges?', a: `From ${TEEN}, under the AAP 2017 guideline. Teenagers are then classified with fixed thresholds whatever their height: normal under ${K.mmHg(C.adolescent.elevated[0]!, C.adolescent.stage1[1]!)}, elevated from a systolic of ${C.adolescent.elevated[0]}, stage 1 from ${K.mmHg(C.adolescent.stage1[0]!, C.adolescent.stage1[1]!)} and stage 2 from ${K.mmHg(C.adolescent.stage2[0]!, C.adolescent.stage2[1]!)}. These are the AHA/ACC adult lines, chosen so that care continues smoothly into adulthood.` },
    { q: 'Should a child have their blood pressure checked every year?', a: `The AAP advises a check at routine visits once a year from the age of three, and at every visit for children with obesity, kidney disease, diabetes, heart conditions or medicines that raise blood pressure. Babies and toddlers are measured when there is a specific reason, such as a premature birth or a kidney or heart problem.` },
    { q: 'Why does my child need a bigger or smaller cuff?', a: `Because the cuff decides the result. Its inflatable part should wrap most of the way around the upper arm; one too small reads falsely high, one too large falsely low. Clinics keep several paediatric sizes. Using an adult cuff on a child's arm, or a child cuff on a teenager's, is one of the commonest reasons for a wrong reading.` },
  ],
  body: (h) => `
<h2>Why a child's chart has three dimensions</h2>
<p>In an adult, a single scale serves everyone. In a child, blood pressure rises steadily as the body grows, and a tall eight-year-old normally reads higher than a short one. Paediatric guidelines therefore define normal by percentiles: the reading is compared with healthy children of the same age, sex and height. Elevated starts at the 90th percentile and hypertension at the 95th, figures read on two large tables of the AAP guideline, one for boys and one for girls, each with seven height columns.</p>
<p>This site does not reproduce those height tables. It uses two things from the same guideline that need no height at all, and it says plainly when the answer depends on height.</p>
${h.mini('child', { t: 'Check a child’s reading against the AAP values', p: ['age', 'sex', 's', 'd'], d: { age: 9, sex: 'm', s: 106, d: 66 } })}
<h2>The screening values: the chart that fits every height</h2>
<p>To help busy clinics, the AAP published a short table of screening values for ages ${C.minAge} to ${TEEN - 1}. Each value is the 90th percentile of the shortest children, so a reading under it is under the 90th percentile at any height, which means normal. A reading at or above it needs a closer look on the full tables, which is what the checker calls "above the screening value".</p>
${h.childTable('AAP 2017 screening values by age (table 6): under these, a reading is normal at any height (systolic/diastolic, mmHg)')}
<p>Read the table with its limits in mind. It is a screening tool, not a diagnosis: a value above it in a tall child can still be normal. And it gives no 95th percentile, so it cannot tell stage 1 from elevated by itself. That is where the fixed limits come in.</p>
<h3>The limits that hold at any height</h3>
<p>The AAP definitions cap the percentile thresholds with fixed values. From ${h.mmHg(C.ceilings.elevated[0], C.ceilings.elevated[1])} a reading is at least elevated, from ${h.mmHg(C.ceilings.stage1[0], C.ceilings.stage1[1])} at least stage 1, and from ${h.mmHg(C.ceilings.stage2[0], C.ceilings.stage2[1])} it is stage 2 whatever the child's height. Between the screening value and these caps, only the height tables can say whether the reading is normal, elevated or stage 1.</p>
<h2>From thirteen: the teenage scale</h2>
<p>At ${TEEN} the AAP stops using percentiles and switches to fixed thresholds, identical to the AHA/ACC adult ones. A teenager with ${h.mmHg(124, 76)} is ${h.classify('accaha', 124, 76).name.toLowerCase()}, one with ${h.mmHg(132, 78)} is in stage 1. Some European paediatric teams keep reading teenagers on percentiles for a few more years; this site follows the AAP rule, the one it has checked.</p>
<h2>Measuring a child properly</h2>
<p>Most high readings in children come from the measurement, not the child. The AAP asks for a calm child, seated with the back supported and feet on the floor or a stool, after a few minutes of rest, with the right arm resting at heart level. The right arm is preferred because the reference tables were built on it. A cuff of the right size is essential. A raised reading is repeated during the same visit, and the average of the repeats counts.</p>
<p>No diagnosis is made on one visit. Elevated readings are checked again months later, stage 1 readings within weeks, and a child is classified as hypertensive only after three separate visits, often with a 24-hour recording to rule out the white-coat effect, which is as common in anxious children as in adults.</p>
${h.box('When a child’s reading needs prompt care', `<p>A reading well above the stage 2 limit with headache, vomiting, blurred vision, unusual drowsiness or breathlessness needs urgent medical assessment the same day. Without symptoms, a high reading is a reason to repeat it and book a visit, not to panic.</p>`)}
<h2>What raises blood pressure in children</h2>
<p>In young children, high blood pressure more often has a specific cause: a kidney condition, a narrowing of the aorta, a hormone problem or a medicine. The younger the child and the higher the reading, the more the doctor looks for one. In older children and teenagers the common pattern is the adult one, linked to excess weight, salt, little physical activity, poor sleep and family history. Weight is the strongest of these, and it is also the factor on which the whole family can act together, with advice from the paediatrician.</p>
<p>For adult thresholds and how they compare across countries, see the ${h.a('normal', 'normal blood pressure page')}; for the meaning of each number, the ${h.a('readings', 'guide to systolic and diastolic')}.</p>
<p>Sources: ${h.src('aap2017')}; ${h.src('esh2023')}; ${h.src('who-fact')}.</p>
`,
});
