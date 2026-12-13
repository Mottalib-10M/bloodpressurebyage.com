import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const L = K.LOW;
const O = K.ORTHO;
const esc = (k: string) => K.lo('esc2024', k);

export default definePage({
  slug: 'low-blood-pressure',
  nav: 'Low blood pressure',
  card: `Under ${L.s}/${L.d}: when a low reading is healthy, when it causes symptoms, and the drop on standing up.`,
  title: `Low Blood Pressure 2026: Below ${L.s}/${L.d}, Symptoms and Causes`,
  description: `Low blood pressure in 2026: readings under ${L.s}/${L.d}, why they are often harmless, which symptoms matter, and the ${O.s}/${O.d} drop on standing that doctors check.`,
  h1: 'Low blood pressure: when a low reading matters',
  intro: `Low blood pressure matters mostly when it comes with symptoms. Enter your reading: the checker says whether it is under the usual line.`,
  resume: `Low blood pressure, or hypotension, usually means a reading under ${K.mmHg(L.s, L.d)}, the figure used by the NHS; one number under its limit is enough. Unlike high blood pressure, a low reading is not a disease in itself. Many healthy people, often young, slim or very fit, live with readings around ${K.mmHg(L.s, L.d)} or below and feel perfectly well, and none of the seven adult guidelines sets a lower limit to its normal category. Low blood pressure matters when it causes symptoms: light-headedness, dizziness, blurred vision, weakness, feeling sick, confusion or fainting, especially on standing up. The most common form of trouble is orthostatic hypotension, a fall of at least ${O.s} mmHg in the systolic or ${O.d} mmHg in the diastolic within ${O.minutes} minutes of standing. It is frequent in older people and with some medicines, dehydration or diabetes. A sudden fall from your usual readings, or low readings with chest pain, breathlessness or cold, clammy skin, needs urgent medical attention.`,
  faqs: [
    { q: `Is ${L.s}/${L.d} too low?`, a: `${K.mmHg(L.s, L.d)} is the edge the NHS uses: readings under it are called low. Without symptoms such a reading is usually harmless and needs no treatment. If you feel faint, dizzy or weak at that level, or your readings have fallen from what is usual for you, mention it to your doctor, who may look for a cause.` },
    { q: 'What should I do if my blood pressure is low and I feel dizzy?', a: `Sit or lie down at once, with your legs raised if you can, and drink some water once the dizziness passes. Get up slowly afterwards. If it happens often, keep a note of when, with readings lying and standing, and show it to your doctor. Fainting, chest pain, confusion or breathlessness need emergency help.` },
    { q: 'Can low blood pressure be caused by medication?', a: `Yes, often. Blood pressure tablets, water tablets, some antidepressants, medicines for an enlarged prostate, for Parkinson's disease or for erection problems can all lower readings. A doctor may adjust a dose or the timing. Never stop a prescribed medicine on your own: tell your doctor or pharmacist about the symptoms first.` },
    { q: 'Is low blood pressure better than high blood pressure?', a: `For long-term risk, readings on the low side are generally linked with fewer strokes and heart attacks, as long as you feel well. The risks of low pressure are more immediate: falls and fainting. A low reading with symptoms is therefore worth checking, while a low reading without symptoms is usually just your normal.` },
  ],
  body: (h) => `
<h2>Low blood pressure: a limit most guidelines do not set</h2>
<p>Guidelines on hypertension define the top of the normal range carefully and leave its bottom open. The ESC 2024 calls any reading under ${h.mmHg(esc('elevated').s!, esc('elevated').d!)} non-elevated, the AHA/ACC calls under its elevated line normal, and none adds a floor. The figure most people know, ${h.mmHg(h.LOW.s, h.LOW.d)}, comes from health services such as the NHS, which use it to define low blood pressure in plain language. It is a description, not a diagnosis: below it, a reading is low; whether it is a problem depends on how you feel.</p>
${h.mini('bp', { t: 'Is your reading below the low line?', p: ['s', 'd'], d: { s: 92, d: 58, age: 28, sex: 'f' } })}
<p>Low readings are common in young women, in endurance athletes whose hearts pump more blood per beat, during the middle of pregnancy and in some people for no reason at all. For them a reading of ${h.mmHg(88, 56)} is simply their normal, and there is nothing to raise.</p>
<h2>Symptoms that make a low reading matter</h2>
<p>The brain is the first organ to notice when pressure falls too low for it. The typical signs are light-headedness, a feeling of being about to faint, blurred or dimmed vision, weakness, nausea, difficulty concentrating, and fainting itself. They tend to appear when standing up, after a hot shower, after a large meal, or after standing still for a long time. Fatigue alone, without these signs, is rarely explained by blood pressure.</p>
<p>Some low readings are part of a serious illness, and they look different: a sudden fall with cold, pale or clammy skin, fast shallow breathing, confusion, chest pain or a fast weak pulse. Severe bleeding, infection spreading in the blood, a severe allergic reaction or a heart problem can cause this kind of drop. It needs emergency care, not a second reading.</p>
<h2>The drop on standing up</h2>
<p>When you stand, gravity pulls blood towards the legs. In a healthy person the blood vessels tighten and the heart speeds up within seconds, and the pressure barely moves. When that reflex is slow, the pressure falls, and orthostatic hypotension is defined by a drop of at least ${h.ORTHO.s} mmHg systolic or ${h.ORTHO.d} mmHg diastolic within ${h.ORTHO.minutes} minutes. It is measured after a few minutes lying down, then standing, at one and three minutes.</p>
${h.mini('ortho', { t: 'Did your pressure fall when you stood up?', p: ['ls', 'ld', 'ss', 'sd'], d: { ls: 126, ld: 78, ss: 102, sd: 70 } })}
<p>It becomes more frequent with age, with diabetes or Parkinson's disease, after long bed rest, with dehydration and with several medicines. In older people it is an important cause of falls, which is why doctors check it when someone treated for high blood pressure feels dizzy. The ${h.a('older-adults', 'page on older adults')} explains how treatment may then be adjusted.</p>
<h3>After meals and in the heat</h3>
<p>Two other situations lower pressure in predictable ways. After a large meal, blood flows to the gut, and in some older people the pressure falls afterwards, a pattern called post-meal hypotension. Heat widens the blood vessels and sweating reduces fluid volume, so dizzy spells are more common in summer, in saunas and in hot baths.</p>
${h.box('Practical steps that are generally safe', `<p>Get up in stages: sit on the edge of the bed for a minute before standing. Drink enough through the day, more in hot weather. Smaller meals help when symptoms follow eating. If you are on blood pressure medicine and feel faint, record readings sitting and standing, then talk to your doctor or pharmacist before changing anything.</p>`)}
<h2>When to see a doctor</h2>
<p>A low reading without symptoms needs nothing. See a doctor if you faint, if dizzy spells recur, if your readings have dropped well below your usual level, if you have recently started or changed a medicine, or if you are pregnant and feel faint often. The doctor will usually check readings lying and standing, review your medicines, and may order blood tests or a heart recording. The ${h.a('normal', 'normal blood pressure page')} sets out where the healthy range ends at the top, and the ${h.a('readings', 'guide to the two numbers')} explains which one is low.</p>
<p>Sources: ${h.src('nhs-low')}; ${h.src('ortho-consensus')}; ${h.src('esc2024')}.</p>
`,
});
