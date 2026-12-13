import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const [young, mid, old] = K.MEANS;
const PR = K.P.prevalence;
const [pYoung, pMid, pOld] = PR.rows;
const acc = (k: string) => K.lo('accaha', k);
const r = (x: number[]) => `${x[0]}/${x[1]}`;

export default definePage({
  slug: 'normal-blood-pressure-for-women',
  nav: 'Women',
  card: 'Average readings of women by age, the same thresholds as men, and the turning points of pill, pregnancy and menopause.',
  title: 'Normal Blood Pressure for Women 2026: Averages by Age',
  description: `Normal blood pressure for women in 2026: the same thresholds as men, survey averages of ${r(young.f)} at ${young.from} to ${young.to} and ${r(old.f)} after ${old.from}, and what changes with menopause.`,
  h1: 'Normal blood pressure for women, at every age',
  intro: `Normal blood pressure for women uses the same limits as for men, but averages differ. Enter your reading and age to see both.`,
  resume: `For a woman, normal blood pressure is defined by exactly the same thresholds as for a man: under ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} under the American guideline, and under ${K.mmHg(K.lo('esh2023', 'highnormal').s!, K.lo('esh2023', 'highnormal').d!)} as normal under the European ESH. What differs between the sexes is the average. In the NHANES 2001–2008 survey of US adults, women aged ${young.from} to ${young.to} averaged ${K.mmHg(young.f[0], young.f[1])}, ${young.m[0] - young.f[0]} points of systolic under men of the same age. The gap narrows in the forties and fifties, at ${K.mmHg(mid.f[0], mid.f[1])} for women, and turns around after ${old.from}: women then average ${K.mmHg(old.f[0], old.f[1])}, above men. The share of women with high blood pressure follows the same curve in more recent CDC figures, from ${K.pct(pYoung.f)} under forty to ${K.pct(pOld.f)} from sixty. Pregnancy, some contraceptive pills and the years around menopause are the moments when a woman's readings deserve a closer look.`,
  faqs: [
    { q: 'What is a normal blood pressure for a woman in her 30s?', a: `The thresholds are the adult ones: under ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} is normal under AHA/ACC at any age. For context, US women aged ${young.from} to ${young.to} averaged ${K.mmHg(young.f[0], young.f[1])} in NHANES 2001–2008. Readings around that level are typical; a systolic of ${acc('stage1').s} or a diastolic of ${acc('stage1').d} at that age is worth repeating and discussing.` },
    { q: 'Why does blood pressure rise in women after menopause?', a: `Several changes add up: the loss of oestrogen, which helped arteries relax, weight gain around the waist, stiffer arteries and more salt sensitivity. In the survey used here, women over ${old.from} average ${K.mmHg(old.f[0], old.f[1])}, against ${K.mmHg(mid.f[0], mid.f[1])} at ${mid.from} to ${mid.to}. Menopause is a good moment to start checking readings regularly.` },
    { q: 'Can the contraceptive pill raise blood pressure?', a: `Pills that contain an oestrogen can raise readings by a few points in some women, and occasionally more. That is why a reading is taken before the pill is prescribed and checked again at follow-up. If your readings rise while on the pill, your doctor or nurse may suggest another method; do not stop it on your own without a plan for contraception.` },
    { q: 'Do women need a smaller cuff to measure blood pressure?', a: `Many do. Cuff size depends on the circumference of the upper arm, not on sex, but slimmer arms are common and a standard cuff on a thin arm can read low, while too small a cuff on a large arm reads high. Measure your arm halfway between shoulder and elbow and check the range printed on the cuff.` },
  ],
  body: (h) => `
<h2>Lower than men until midlife, then higher</h2>
<p>Women start adult life with lower blood pressure than men, and the survey figures show it clearly. At ${young.from} to ${young.to}, women in NHANES averaged a systolic of ${young.f[0]}, men ${young.m[0]}. Between ${mid.from} and ${mid.to} the difference almost disappears, ${mid.f[0]} against ${mid.m[0]}. After ${old.from} women overtake men, with ${old.f[0]} against ${old.m[0]}. The diastolic, meanwhile, changes little and is slightly lower in women at every age. That crossing curve is the main reason a chart by age needs a separate column for each sex.</p>
${h.mini('bp', { t: 'Compare your reading with women your age', p: ['s', 'd', 'age'], d: { s: 118, d: 74, age: 34, sex: 'f' } })}
${h.ageTable('Average blood pressure by age, NHANES 2001–2008, United States (systolic/diastolic, mmHg)')}
<p>Those averages are not targets. An average of ${old.f[0]} systolic after ${old.from} would be classed as ${h.classify('esh2023', old.f[0], old.f[1]).name.toLowerCase()} by the ESH and ${h.classify('accaha', old.f[0], old.f[1]).name.toLowerCase()} by AHA/ACC: it is common, not healthy. The survey is also from the United States and more than fifteen years old, with three broad age bands only; the ${h.a('method', 'method page')} explains its limits.</p>
<h2>Normal blood pressure for women: the same thresholds, for good reasons</h2>
<p>No guideline uses a separate scale for women. The link between blood pressure and stroke, heart failure or kidney disease holds in women as it does in men, and the committees saw no reason to give them a gentler scale. That is one more reason not to dismiss a reading in the high-normal or elevated band because "women have lower blood pressure".</p>
<h3>How many women have high blood pressure</h3>
<p>The CDC's latest survey, run from August 2021 to August 2023 and using the American definition (${h.mmHg(acc('stage1').s!, acc('stage1').d!)} or more, or treatment), counts ${h.pct(pYoung.f)} of women aged ${pYoung.from} to ${pYoung.to} with hypertension, ${h.pct(pMid.f)} at ${pMid.from} to ${pMid.to} and ${h.pct(pOld.f)} from ${pOld.from}. Across all ages it is ${h.pct(PR.all.f)} of women against ${h.pct(PR.all.m)} of men. These are US figures; other countries differ, and the European definition, starting higher, gives lower shares.</p>
<h2>Moments in a woman's life that change the readings</h2>
<h3>Hormonal contraception</h3>
<p>Combined pills, patches and rings contain an oestrogen that can push readings up. Doctors take a reading before prescribing and repeat it at review. Progestogen-only methods and non-hormonal ones have less effect on blood pressure, so a rise is a reason to talk about options, not to stop protection abruptly.</p>
<h3>Pregnancy</h3>
<p>Blood pressure usually dips in the middle of pregnancy and rises again towards the end. Pregnancy has its own thresholds and warning signs, and a raised reading after ${h.P.pregnancy.weeks} weeks is checked quickly for pre-eclampsia. The ${h.a('pregnancy', 'pregnancy page')} covers it in detail. A pregnancy with high blood pressure or pre-eclampsia is also worth mentioning to doctors for years afterwards, as it is linked with higher readings later in life.</p>
<h3>Perimenopause and after</h3>
<p>The rise in women's readings after midlife is gradual rather than sudden, and it adds to the effect of age on the arteries. Nights broken by hot flushes can make a morning reading less typical, so a week of readings tells more than one. From the late forties, regular checks are sensible even when early readings were low; the ${h.a('older-adults', 'page on older adults')} continues the story.</p>
${h.box('Low readings in young women', `<p>Readings under ${h.mmHg(h.LOW.s, h.LOW.d)} are common in young, slim women and are usually harmless when there are no symptoms. Dizziness on standing, fainting or a sudden fall from your usual values deserve a call to your doctor; the ${h.a('low', 'low blood pressure page')} explains the checks.</p>`)}
<h2>Measuring well</h2>
<p>A good reading depends more on method than on the monitor. Sit with your back supported for a few minutes, feet flat, arm resting at heart level, and avoid measuring during a migraine or straight after coffee, which can push readings up. The ${h.a('home-measurement', 'home measurement guide')} gives the full routine. Compare your figures with men's on the ${h.a('men', 'page for men')}, and with the general picture on the ${h.a('normal', 'normal blood pressure page')}.</p>
<p>Sources: ${h.src('survey')}; ${h.src('prevalence')}; ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}.</p>
`,
});
