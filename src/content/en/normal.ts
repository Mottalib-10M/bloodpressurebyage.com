import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const esh = (k: string) => K.lo('esh2023', k);
const acc = (k: string) => K.lo('accaha', k);
const esc = (k: string) => K.lo('esc2024', k);

export default definePage({
  slug: 'normal-blood-pressure',
  nav: 'Normal blood pressure',
  card: 'What counts as normal, and why the answer depends on the guideline your doctor follows.',
  title: 'Normal Blood Pressure 2026: What 7 Guidelines Call Normal',
  description: 'Normal blood pressure in 2026 under seven guidelines: under 120/80 in the US, up to 129/84 as normal in Europe, and why 120/80 is a line, not a target.',
  h1: 'Normal blood pressure: the figure, and who decides it',
  intro: `Is your blood pressure normal? Type your two numbers, your age and your sex: the checker answers under each guideline.`,
  resume: `A normal blood pressure for an adult is below ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} under the American guideline (AHA/ACC), whatever the age. The European Society of Hypertension draws the line a little higher: under ${K.mmHg(esh('normal').s!, esh('normal').d!)} is "optimal", and up to ${K.mmHg(esh('highnormal').s! - 1, esh('highnormal').d! - 1)} is still "normal". The European Society of Cardiology, in its 2024 guideline, calls anything under ${K.mmHg(esc('elevated').s!, esc('elevated').d!)} "non-elevated" and leaves out the word normal on purpose. None of these lines moves with age in adults: a 70-year-old and a 30-year-old are classified against the same thresholds, even if the average reading of older people is higher. A normal reading on one day says little on its own; what counts is the average of several readings taken at rest, on different days, which is how your doctor confirms that your blood pressure is in the normal range or not.`,
  faqs: [
    { q: 'Is 120/80 a normal blood pressure?', a: `Not under every guideline. The American guideline (AHA/ACC) classes ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} as ${K.classify('accaha', acc('elevated').s!, acc('stage1').d!).name.toLowerCase()}, because a diastolic of ${acc('stage1').d} already starts its stage 1 band. The ESH calls it ${K.classify('esh2023', acc('elevated').s!, acc('stage1').d!).name.toLowerCase()}, one step above optimal, and the ESC 2024 ${K.classify('esc2024', acc('elevated').s!, acc('stage1').d!).name.toLowerCase()}. The same reading carries three words, none of them a diagnosis.` },
    { q: 'Does normal blood pressure go up with age?', a: `The average goes up, the threshold does not. Population surveys show older adults with higher readings on average, mostly in the systolic number, but every adult guideline uses the same categories at 30 and at 80. What changes with age is the target your doctor may set for treatment and how carefully it is lowered in frail people.` },
    { q: 'What is a good blood pressure for my age if I am 40?', a: `At 40 the guidelines give the same normal range as at any adult age: under ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} in the United States, under ${K.mmHg(esh('highnormal').s!, esh('highnormal').d!)} as normal in Europe. The survey average for your age group is shown by the checker when you enter your age and sex; it is a description of people your age, not a goal.` },
    { q: 'Can a blood pressure be too normal, I mean too low?', a: `Below ${K.mmHg(K.LOW.s, K.LOW.d)} is usually called low blood pressure. Many healthy people, especially young women and athletes, live with readings around that level without any symptom, and doctors do not treat a number alone. Dizziness on standing, fainting or a sudden fall from your usual readings are the reasons to ask for advice.` },
  ],
  body: (h) => `
<h2>Normal is a line drawn by a committee</h2>
<p>Blood pressure is not a value that is either healthy or diseased. In large cohort studies the risk of stroke and heart attack rises steadily with the reading, starting well below every hypertension threshold, with no step where it suddenly jumps. A guideline committee therefore has to choose where to draw lines, and the line it calls "normal" reflects a judgement about when advice or treatment starts to help more than it costs. That is why the seven guidelines in the checker agree on the shape of the scale but not on its words.</p>
<p>The American College of Cardiology and the American Heart Association chose the strictest line in 2017 and kept it in 2025: normal is a systolic under ${acc('elevated').s} and a diastolic under ${acc('stage1').d}. The European Society of Hypertension kept the older three-step scale in 2023, with optimal, normal and high-normal below grade 1 hypertension. The European Society of Cardiology simplified it in 2024 to three groups and moved its lowest group to under ${esc('elevated').s}/${esc('elevated').d}.</p>
${h.mini('bp', { t: 'Is your reading normal under each guideline?', p: ['s', 'd'], d: { s: 124, d: 78, age: 45 } })}
<h2>Normal blood pressure, guideline by guideline</h2>
<p>The table below lists the lowest category of each guideline, the one a doctor would describe as normal, with the upper limit of each number. Where a guideline gives two normal steps, both are shown in its own table further down.</p>
${h.compareTable('Where each guideline places normal and hypertension (systolic / diastolic, mmHg)')}
<p>Two details explain most of the confusion online. The first is the word "and": to be in the normal category, both numbers must be under the limit. A reading of ${h.mmHg(118, 84)} is not normal under the American guideline, because the diastolic is in the stage 1 band. The second is that each guideline places the whole reading in the higher of the two categories reached by each number, so one high number is enough to leave the normal range.</p>
<h3>The European scale in detail</h3>
<p>Because many European doctors and most home monitors still use the six steps of the ESH, it helps to see them in full. Optimal and normal are both considered healthy; high-normal is the step where lifestyle advice usually begins.</p>
${h.glTable('esh2023', 'ESH 2023 categories (office readings, mmHg)')}
<h2>Office, home and pharmacy readings are not the same number</h2>
<p>All the thresholds above are office thresholds: a reading taken by a professional after a few minutes seated. Readings taken at home, relaxed, usually come out lower, so the guidelines use lower home thresholds. Under the ESC 2024 a home average of ${h.mmHg(h.lo('esc2024', 'hypertension', true).s!, h.lo('esc2024', 'hypertension', true).d!)} or more counts as hypertension, compared with ${esc('hypertension').s}/${esc('hypertension').d} in the office. A pharmacy machine sits somewhere in between: the room is busy, you may have walked in, and a single reading carries little weight.</p>
<p>The reverse also happens. Some people are normal at home and high in the office, which doctors call white-coat hypertension; others are normal in the office and high at home or at night, called masked hypertension. A normal office reading is reassuring only when the home readings agree with it.</p>
<h2>What a normal reading does and does not tell you</h2>
<p>A reading in the normal range of every guideline means you are not in a category where treatment is discussed for blood pressure alone. It does not mean your cardiovascular risk is low, which also depends on cholesterol, diabetes, smoking, kidney function and family history. It does not mean the next reading will be the same: blood pressure moves across a normal day, rising with effort, stress, coffee or a full bladder and falling during sleep.</p>
<p>If your readings are normal, guidelines suggest checking again at least every few years in adults, and more often from middle age, during pregnancy, or with diabetes or kidney disease. If they are normal at home but you were told they were high at the doctor, bring your home log to the next visit: it is the most useful thing you can show.</p>
${h.box('Taking a reading that you can compare with these tables', `<p>Sit for five minutes with your back supported and your feet flat, arm resting at heart level, cuff on bare skin. Do not talk. Take two readings one minute apart and keep the average. The ${h.a('home-measurement', 'home measurement page')} explains the seven-day method used by the European guidelines.</p>`)}
<h2>Normal for women, men and children</h2>
<p>Adult thresholds are the same for women and men. The averages differ: younger women tend to have lower readings than men of the same age, and the gap narrows and then reverses after the menopause, as the ${h.a('women', 'page for women')} and the ${h.a('men', 'page for men')} show with the survey figures. Children are different: their normal range depends on age, sex and height, and is read from percentile tables, explained on the ${h.a('children', 'children and teenagers page')}. Pregnancy has its own thresholds too, covered on the ${h.a('pregnancy', 'pregnancy page')}.</p>
<p>Sources: ${h.src('esh2023')}; ${h.src('esc2024')}; ${h.src('aha2025')}; ${h.src('who2021')}.</p>
`,
});
