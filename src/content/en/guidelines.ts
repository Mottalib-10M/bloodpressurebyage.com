import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const acc = (k: string) => K.lo('accaha', k);
const esc = (k: string) => K.lo('esc2024', k);
const nice = (k: string) => K.lo('nice', k);
const htnAt = acc('stage1');
const usual = nice('stage1');

export default definePage({
  slug: 'blood-pressure-by-country',
  nav: 'Guidelines by country',
  card: 'Europe, the United States, the UK, China, Japan and the WHO: where each draws the lines.',
  title: 'Blood Pressure Range by Country 2026: ESC, AHA, NICE, WHO',
  description: 'Blood pressure ranges by country in 2026: ESC, ESH, AHA/ACC, NICE, China, Japan and WHO thresholds compared, and why 135/85 is high in only one of them.',
  h1: 'Blood pressure ranges by country: seven guidelines, one reading',
  intro: `The blood pressure range called normal or high depends on the country. Enter a reading: the checker names it under seven guidelines.`,
  resume: `Six of the seven major guidelines start hypertension at ${K.mmHg(usual.s!, usual.d!)} measured in the office: the European ESC 2024 and ESH 2023, the British NICE NG136, the Chinese 2024 revision, the Japanese JSH 2025 and the World Health Organization. Only the American guideline, AHA/ACC 2025, starts it lower, at ${K.mmHg(htnAt.s!, htnAt.d!)}, which it calls stage 1. Below hypertension the guidelines disagree mostly on names: the ESH speaks of optimal, normal and high-normal, the ESC of non-elevated and elevated, China of normal and high-normal, the WHO of nothing at all. A reading of ${K.mmHg(135, 85)} therefore lands in ${K.classify('esh2023', 135, 85).name.toLowerCase()} for one European society and ${K.classify('esc2024', 135, 85).name.toLowerCase()} for the other, ${K.classify('china2024', 135, 85).name.toLowerCase()} in China, ${K.classify('jsh2019', 135, 85).name.toLowerCase()} in Japan and ${K.classify('accaha', 135, 85).name.toLowerCase()} in the United States. The numbers behind these words come from the same research; the committees weighed it differently.`,
  faqs: [
    { q: 'Why does the US call 130/80 hypertension when Europe does not?', a: `The American committee lowered the line to ${K.mmHg(htnAt.s!, htnAt.d!)} in 2017, and kept it there in 2025, after trials suggested that people at high risk benefit from treatment below ${usual.s}. Most of those classed stage 1 receive lifestyle advice first, with medicine reserved for higher risk. The European societies kept ${K.mmHg(usual.s!, usual.d!)} as the label for hypertension and used intermediate words instead.` },
    { q: 'Which blood pressure guideline should I follow?', a: `The one your doctor works with, which usually matches the country where you are treated. If you moved between countries, the category on your letters may change while your readings stay the same. The thresholds that start hypertension differ only for the American guideline; the rest of the disagreement is mostly vocabulary below ${K.mmHg(usual.s!, usual.d!)}.` },
    { q: 'Does the WHO have its own blood pressure categories?', a: `Not a graded scale. The 2021 WHO guideline on drug treatment defines hypertension as ${K.mmHg(K.lo('who2021', 'hypertension').s!, K.lo('who2021', 'hypertension').d!)} or more, confirmed on two different days, and discusses treatment between ${acc('stage1').s} and ${usual.s! - 1} systolic only when cardiovascular disease is present. Countries without a guideline of their own often rely on this definition.` },
    { q: 'Are the Japanese thresholds lower than the European ones?', a: `In the office, no: JSH 2025 starts grade I hypertension at ${K.mmHg(K.lo('jsh2019', 'grade1').s!, K.lo('jsh2019', 'grade1').d!)}, like Europe. Its home scale is stricter in detail, with a normal home reading under ${K.mmHg(K.lo('jsh2019', 'highnormal', true).s!, K.lo('jsh2019', 'elevated', true).d!)}. The 2025 revision kept these 2019 thresholds unchanged and set one treatment target for every age: under 130/80 mmHg in the office, 125/75 mmHg at home.` },
  ],
  body: (h) => `
<h2>One threshold for hypertension, with a single exception</h2>
<p>Strip the guidelines down to the line where the word hypertension begins, and the map is simpler than the internet suggests. In Frankfurt, Manchester, Shanghai, Osaka and in any country using the WHO definition, an office reading of ${h.mmHg(nice('stage1').s!, nice('stage1').d!)} or above is the start of hypertension. In the United States the same word begins at ${h.mmHg(acc('stage1').s!, acc('stage1').d!)}. Everything else, the steps below and above, the names, the colours on a chart, is a choice of presentation.</p>
<p>The American shift was not a claim that blood behaves differently in Boston. It reflected a judgement that labelling people earlier would prompt earlier lifestyle change and closer follow-up, and that treatment helps people at high cardiovascular risk below ${nice('stage1').s}. European committees read the same trials and preferred to keep the hypertension label at ${nice('stage1').s}, describing the band just under it as high-normal or elevated.</p>
${h.mini('bp', { t: 'See how each country names your reading', p: ['s', 'd'], d: { s: 134, d: 84, age: 52 } })}
<h2>Blood pressure ranges by country: the seven scales compared</h2>
<p>The table lists, for each guideline, its lowest category, the point where hypertension begins, and its top category. Read the middle column first: it is the one that matters for a diagnosis.</p>
${h.compareTable('Seven guidelines: lowest category, start of hypertension, top category (systolic / diastolic, mmHg)')}
<h3>Europe: two societies, two vocabularies</h3>
<p>The European Society of Hypertension (2023) kept a six-step ladder from optimal to grade 3, much used by family doctors and printed on many monitor leaflets. The European Society of Cardiology (2024) cut it to three groups. Its non-elevated group ends at ${h.mmHg(esc('elevated').s!, esc('elevated').d!)}, with a diastolic limit lower than any other guideline, and its elevated group covers everything from there up to the hypertension line. The point of the elevated group is triage: inside it, the ESC asks the doctor to estimate cardiovascular risk before deciding anything.</p>
<h3>United Kingdom: diagnosis outside the clinic</h3>
<p>NICE NG136 is the most practical of the seven. It has no category below hypertension at all, only a threshold, and it asks for confirmation with ambulatory or home monitoring before the diagnosis is made when the clinic reading is between its stage 1 and severe lines. Its home stage 1 starts at ${h.mmHg(h.lo('nice', 'stage1', true).s!, h.lo('nice', 'stage1', true).d!)}, and it treats ${h.mmHg(nice('severe').s!, nice('severe').d!)} as a severe level that needs prompt medical assessment.</p>
<h3>China and Japan</h3>
<p>The Chinese 2024 revision diagnoses hypertension at ${h.mmHg(h.lo('china2024', 'grade1').s!, h.lo('china2024', 'grade1').d!)} on three different days and groups everything from ${h.lo('china2024', 'highnormal').s} systolic or ${h.lo('china2024', 'highnormal').d} diastolic up to that line as high-normal, a wide band that matches the ESC elevated group on the systolic side. The Japanese JSH 2025 splits that band in two, high-normal then elevated, and publishes a full home scale in which each step sits a few mmHg lower than in the clinic.</p>
<h3>WHO: a definition for every health system</h3>
<p>The World Health Organization does not grade. Its 2021 guideline defines hypertension at ${h.mmHg(h.lo('who2021', 'hypertension').s!, h.lo('who2021', 'hypertension').d!)} on two days and focuses on when to start medicine, which makes it a common reference for national programmes in countries that have no guideline of their own.</p>
${h.readingTable(135, 85, 'A reading of 135/85 mmHg under the seven guidelines')}
<h2>What really differs: confirmation and targets</h2>
<p>The categories get the attention, yet two other rules change more for patients. The first is how hypertension is confirmed. NICE leans on home or ambulatory readings, China on three separate days, the WHO on two, the ESC on out-of-office measurement whenever possible. A single high reading in a pharmacy is a diagnosis nowhere.</p>
<p>The second is the treatment target, the level your doctor aims for once treatment starts. The 2025 AHA/ACC update aims under ${h.mmHg(acc('stage1').s!, acc('stage1').d!)} for most adults. The European and British guidelines also aim lower than their diagnostic lines in people who tolerate it, with more room for older and frail patients. Targets are personal: the guideline sets a frame, your doctor sets the figure for you.</p>
${h.box('Travelling or moving with a diagnosis', `<p>Bring your home log and the letters that name your guideline. A doctor in another country will read the numbers, not the label, and may use a different word for the same readings. Nothing in your care should change because a category changed name at a border.</p>`)}
<h2>How this site uses the seven guidelines</h2>
<p>The checker applies each table exactly as published, with the rule that the higher of the two numbers decides, and names its source. It does not pick a winner. The ${h.a('normal', 'normal blood pressure page')} looks at the bottom of each scale, the ${h.a('high', 'high blood pressure page')} at the top, and the ${h.a('home-measurement', 'home measurement guide')} at the lower home thresholds.</p>
<p>Sources: ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}; ${h.src('nice')}; ${h.src('china2024')}; ${h.src('jsh2019')}; ${h.src('who2021')}.</p>
`,
});
