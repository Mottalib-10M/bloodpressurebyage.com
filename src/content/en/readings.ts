import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const esh = (k: string) => K.lo('esh2023', k);
const acc = (k: string) => K.lo('accaha', k);

export default definePage({
  slug: 'systolic-and-diastolic-blood-pressure',
  nav: 'Reading the two numbers',
  card: 'Systolic, diastolic, pulse pressure: what each number of a reading measures and which one decides.',
  title: 'Systolic vs Diastolic Blood Pressure 2026: Both Numbers',
  description: 'Systolic vs diastolic blood pressure in 2026: what the top and bottom numbers measure, why the higher category wins, and how to read your pulse pressure.',
  h1: 'Systolic and diastolic blood pressure: what the two numbers mean',
  intro: `Systolic and diastolic blood pressure are the top and bottom numbers of a reading: type both to see their gap and the mean pressure in your arteries.`,
  resume: `A blood pressure reading is two pressures written as a fraction, in millimetres of mercury. The top number, the systolic, is the peak pressure in your arteries while the heart contracts; the bottom number, the diastolic, is the lowest pressure while the heart refills between beats. In ${K.mmHg(esh('normal').s!, esh('normal').d!)}, ${esh('normal').s} is the systolic and ${esh('normal').d} the diastolic. Each number is placed on the scale of a guideline separately, and the reading takes the higher of the two categories: under the ESH, a systolic of ${esh('normal').s! - 2} with a diastolic of ${esh('grade1').d} is grade 1 hypertension, even though the top number alone looks optimal. The difference between the two numbers is the pulse pressure, and an estimate of the average pressure across one heartbeat, the mean arterial pressure, is the diastolic plus a third of that gap. After the age of fifty or so the systolic usually becomes the number that matters most, because it keeps rising while the diastolic levels off.`,
  faqs: [
    { q: 'Which number is more important, the top or the bottom one?', a: `Both count, because a guideline classifies the reading by whichever number is higher on its scale. In practice the systolic carries more weight after middle age: it rises with stiffer arteries and predicts stroke and heart disease better at that point. In younger adults a raised diastolic, such as ${acc('stage1').d} or more under AHA/ACC, is more often the first sign.` },
    { q: 'What does it mean if only my systolic is high?', a: `It is called isolated systolic hypertension: a systolic of ${esh('grade1').s} or more with a diastolic under ${esh('grade1').d} under the ESH 2023. It is the most common pattern after sixty, linked to arteries that have lost elasticity. It is treated as hypertension of the same grade, not as a milder form, and is worth discussing with your doctor once confirmed.` },
    { q: 'Is a diastolic of 85 bad if my systolic is normal?', a: `It moves the reading up. Under AHA/ACC a diastolic from ${acc('stage1').d} puts the whole reading in stage 1, even with a systolic of 115. Under the ESH, ${esh('highnormal').d} to ${esh('grade1').d! - 1} is high-normal. A single raised bottom number is a reason to repeat the measurement on other days, not a diagnosis.` },
    { q: 'What is a normal pulse pressure?', a: `There is no threshold for pulse pressure in the seven guidelines used here. With a reading of ${K.mmHg(esh('normal').s!, esh('normal').d!)} the gap is ${K.pulse(esh('normal').s!, esh('normal').d!)} mmHg, a figure often seen in healthy adults. A gap that widens over the years usually reflects stiffer large arteries; a doctor reads it together with the two numbers, never on its own.` },
  ],
  body: (h) => `
<h2>Systolic and diastolic blood pressure: two values from one heartbeat</h2>
<p>Each beat pushes a volume of blood into the aorta. The wave of pressure that follows reaches its peak within a fraction of a second: that peak is the systolic pressure. The heart then relaxes and refills, the aortic valve closes, and the pressure in the arteries falls without ever reaching zero, because elastic artery walls keep squeezing the blood forward. The lowest point, just before the next beat, is the diastolic pressure. The unit, mmHg, is a historical one: it is the height in millimetres that the pressure would lift a column of mercury, the liquid of the first measuring devices.</p>
<p>A cuff measures both by squeezing the upper arm until the artery closes, then releasing slowly. With a stethoscope, the first tapping sound marks the systolic and the moment the sounds disappear marks the diastolic. An automatic monitor does not listen: it reads the small oscillations of the cuff and computes the two values with its own formula, which is why a validated device matters more than its brand.</p>
${h.mini('bp', { t: 'Which of your two numbers sets the category?', p: ['s', 'd'], d: { s: 126, d: 86, age: 38 } })}
<h2>The higher number decides the category</h2>
<p>Every guideline compared here applies the same rule: place the systolic on its scale, place the diastolic on its scale, then keep the higher of the two places. That is why a reading can look reassuring by its top number and still fall into a hypertension category. The table shows the AHA/ACC scale, where the elevated step depends on the systolic alone and the diastolic jumps straight from normal to stage 1.</p>
${h.glTable('accaha', 'AHA/ACC 2025 categories, unchanged since 2017 (mmHg)')}
<p>Take ${h.mmHg(118, 82)}. The systolic is in the normal band, the diastolic in the stage 1 band, so the American guideline calls the reading ${h.classify('accaha', 118, 82).name.toLowerCase()}. The ESH places the same reading in ${h.classify('esh2023', 118, 82).name.toLowerCase()}, because its diastolic step starts at ${h.lo('esh2023', 'normal').d}. Same arm, same minute, two words: the scale is what changes, not your blood.</p>
<h3>When one number stands alone</h3>
<p>Doctors give a name to readings where only one number is raised. Isolated systolic hypertension, a high top number with a bottom number under the hypertension line, is typical of older adults, whose large arteries have stiffened with time: the peak climbs while the trough stays low or even falls. Isolated diastolic hypertension, the reverse, is seen more often in younger adults. The ESH and the Chinese and Japanese guidelines name the isolated systolic form explicitly, and the checker flags it when your reading fits.</p>
<h2>Pulse pressure and mean arterial pressure</h2>
<p>Subtract the bottom number from the top and you get the pulse pressure: ${h.pulse(130, 80)} mmHg for ${h.mmHg(130, 80)}. It reflects how much the pressure swings with each beat. Young, supple arteries absorb the wave and keep the swing moderate. With age, stiffer arteries transmit it almost intact, so the systolic rises and the gap widens. None of the seven guidelines sets a pulse pressure threshold, and no single figure separates a healthy gap from a worrying one: it is a description, useful to follow over years.</p>
<p>The mean arterial pressure is the average pressure the organs receive across a whole cycle. Because the heart spends longer relaxing than contracting, it sits closer to the diastolic: the usual estimate adds a third of the pulse pressure to the diastolic, about ${Math.round(h.map(130, 80))} mmHg for ${h.mmHg(130, 80)}. Intensive care teams watch it closely; for a reading at home it adds little to the two numbers themselves.</p>
${h.readingTable(118, 82, 'One reading, a normal top number and a raised bottom one, under the seven guidelines')}
<h2>Why the numbers move from one reading to the next</h2>
<p>Blood pressure is a moving signal. It rises when you talk, when your bladder is full, after coffee or a cigarette, when the arm hangs below the heart or when the cuff is too small. It falls during sleep and after a few quiet minutes. The first reading of a series is often the highest, which is why protocols drop it or average two. A difference of several points between two readings a minute apart is common and says nothing alarming on its own.</p>
<p>The two arms can differ too. Guidelines suggest measuring both arms at a first visit and keeping the higher arm for later readings. A difference that is large and stays large is worth telling your doctor, as it can point to a narrowed artery.</p>
${h.box('Writing a reading down', `<p>Note the systolic first, then the diastolic, then the pulse rate the monitor shows, with the date, the time and the arm. A log written this way can be read by any doctor, and the ${h.a('home-measurement', 'home measurement guide')} explains how to average it.</p>`)}
<h2>From two numbers to a category</h2>
<p>A category describes one reading against a published threshold; hypertension itself is confirmed on repeated measurements, in the office, at home or over 24 hours. If either number lands in a raised band, the useful next step is a series of careful readings and a visit to a doctor, nurse or pharmacist. The ${h.a('normal', 'normal blood pressure page')} lists where each guideline places the healthy range, and the ${h.a('older-adults', 'page on older adults')} explains why the systolic gains weight with age.</p>
<p>Sources: ${h.src('esh2023')}; ${h.src('esc2024')}; ${h.src('aha2025')}; ${h.src('nhs-test')}.</p>
`,
});
