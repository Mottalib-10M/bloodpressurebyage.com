import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const HP = K.P.homeProtocol;
const escHome = K.lo('esc2024', 'hypertension', true);
const escOffice = K.lo('esc2024', 'hypertension');
const jshHome = (k: string) => K.lo('jsh2019', k, true);

export default definePage({
  slug: 'home-blood-pressure-monitoring',
  nav: 'Measuring at home',
  card: 'When to measure, how many readings to take, how to average them, and the lower home thresholds.',
  title: 'Home Blood Pressure Monitoring 2026: When and How to Measure',
  description: `Home blood pressure monitoring in 2026: morning and evening readings for ${HP.days.min} to ${HP.days.max} days, how to average them, and why the home threshold is ${escHome.s}/${escHome.d}, not ${escOffice.s}/${escOffice.d}.`,
  h1: 'Measuring blood pressure at home: timing, method and averages',
  intro: `Home blood pressure monitoring works on averages: enter the one from your mornings and the one from your evenings to compare them with the home thresholds.`,
  resume: `Home readings follow a short routine set out by the European guidelines and the CDC. Measure twice a day, in the morning before breakfast and medicine and in the evening before dinner, for ${HP.days.min} to ${HP.days.max} days in a row. At each session sit quietly for ${HP.restMinutes} minutes, then take ${HP.perSession} readings ${HP.gapMinutes[0]} to ${HP.gapMinutes[1]} minutes apart, and avoid coffee, exercise and smoking in the ${HP.avoidMinutes} minutes before. Leave out the first day, which tends to run high, and average everything else. That average is compared with a home threshold, lower than the office one: the ESC 2024, ESH, NICE and the Chinese guideline all start hypertension at ${K.mmHg(escHome.s!, escHome.d!)} at home, against ${K.mmHg(escOffice.s!, escOffice.d!)} in the office, because readings taken relaxed in your own chair come out lower. A week of home readings tells your doctor more than one reading in the surgery, and it is often how a diagnosis is confirmed or ruled out.`,
  faqs: [
    { q: 'What time of day should I check my blood pressure?', a: `Twice: in the morning soon after waking, after using the toilet and before breakfast, coffee or any medicine, and in the evening before dinner. Measuring at the same times each day makes the readings comparable. Readings taken just after a meal, a shower or climbing stairs are often off, in either direction.` },
    { q: 'How many readings should I take each time?', a: `Two, ${HP.gapMinutes[0]} to ${HP.gapMinutes[1]} minutes apart, after ${HP.restMinutes} minutes seated, and write both down. If they differ a lot, take a third. Over ${HP.days.min} to ${HP.days.max} days this gives enough readings for a stable average. Taking ten readings in a row until one looks good does not help and only adds noise.` },
    { q: 'Is 135/85 high when measured at home?', a: `At home, ${K.mmHg(escHome.s!, escHome.d!)} averaged over several days is the threshold for hypertension under the ESC 2024, the ESH, NICE and the Chinese guideline. The Japanese JSH 2025 places it in grade I at home too. A single reading at that level is not enough: what counts is the week average, discussed with your doctor.` },
    { q: 'Should I measure on the left or right arm?', a: `Use the arm that gives the higher readings, which your doctor can find by measuring both at a first visit, and keep to it. If you do not know, the non-dominant arm is a common choice. Rest the arm on a table at heart level, with the cuff on bare skin, never over a rolled-up sleeve.` },
  ],
  body: (h) => `
<h2>Home blood pressure monitoring in seven days, step by step</h2>
<p>The method is the same in the ESC 2024 guideline and in the CDC's advice to patients, and it is simple once written down. Choose a quiet chair with a back and a table beside it. Empty your bladder. Sit with your back supported and your feet flat on the floor, legs uncrossed, and rest your arm on the table so that the cuff sits at the level of your heart. Wait ${h.P.homeProtocol.restMinutes} minutes without talking or looking at your phone. Then take a reading, wait ${h.P.homeProtocol.gapMinutes[0]} to ${h.P.homeProtocol.gapMinutes[1]} minutes, and take a second one.</p>
<p>Do this in the morning and in the evening, for ${h.P.homeProtocol.days.min} days at the very least and ideally ${h.P.homeProtocol.days.max}. In the ${h.P.homeProtocol.avoidMinutes} minutes before each session, skip coffee, tea, energy drinks, cigarettes and exercise. Write every reading down with the date and the time, including the ones you dislike: a log that drops the high readings is worth nothing.</p>
${h.mini('home', { t: 'Average your morning and evening readings', p: ['ms', 'md', 'es', 'ed'], d: { ms: 138, md: 86, es: 130, ed: 80 } })}
<h2>Averaging: the number your doctor wants</h2>
<p>Once the week is over, cross out the first day. Readings on day one are usually higher, partly from novelty and partly because you are still learning to sit still. Add up the systolic values of the remaining days and divide by their count, then do the same for the diastolic. That pair is your home average. Some doctors prefer the morning and evening averages separately, because a high morning value can mean that a treatment wears off overnight.</p>
<p>Do not panic at one reading. A single high value among twenty is expected: blood pressure varies from minute to minute. It is the average, not the peak, that guidelines compare with their thresholds.</p>
<h2>Why home thresholds are lower</h2>
<p>A reading taken in a surgery carries the walk to the room, the conversation and the slight tension of being measured by someone else. At home, rested and alone, the same person usually reads lower. Studies that followed people for years found that a home average of ${h.mmHg(h.lo('esc2024', 'hypertension', true).s!, h.lo('esc2024', 'hypertension', true).d!)} carries about the same risk as an office reading of ${h.mmHg(h.lo('esc2024', 'hypertension').s!, h.lo('esc2024', 'hypertension').d!)}, so guidelines set the home line there.</p>
${h.homeTable('Home thresholds of the guidelines that publish them (average of several days, mmHg)')}
<p>The Japanese guideline goes further than the others and publishes a complete home ladder: normal under ${h.mmHg(jshHome('highnormal').s!, jshHome('elevated').d!)}, then high-normal, elevated, and three grades, each a few points under the clinic version. The American guideline and the WHO publish no home table in the form used by this site, so the checker leaves them out of the home comparison.</p>
<h3>White-coat and masked readings</h3>
<p>Home monitoring exists largely to catch two patterns. White-coat hypertension is a high reading in the office with a normal home average: common, often harmless in the short term, but worth following. Masked hypertension is the reverse, a normal office reading with a high home average, and it is the more worrying of the two because it goes unnoticed without home readings. Only a log like the one described above can tell them apart, or a 24-hour ambulatory recording ordered by your doctor.</p>
<h2>Choosing and using a monitor</h2>
<p>An automatic upper-arm monitor is the type recommended by the guidelines. Wrist devices are more sensitive to the position of the hand and finger devices are not recommended. Look for a model listed as clinically validated by an independent validation programme, a check your pharmacist can help with. Most importantly, fit the cuff to your arm: a cuff that is too small reads high, one that is too large reads low. Measure the circumference of your upper arm halfway between shoulder and elbow and compare it with the range printed on the cuff.</p>
<p>Take your monitor to your next appointment from time to time and compare it with the surgery's device. If the two disagree by more than a few points on repeated readings, the cuff or the device may need replacing.</p>
${h.box('When not to wait for the end of the week', `<p>A reading of ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} or more is repeated after ${h.P.homeProtocol.restMinutes} quiet minutes. If it stays there without symptoms, call your doctor the same day. With chest pain, breathlessness, weakness, blurred vision or difficulty speaking, call emergency services at once. Dizziness or fainting with low readings is a reason to call your doctor the same day.</p>`)}
<h2>Bringing the log to your appointment</h2>
<p>A clear table with dates, times, both readings of each session and the average is what doctors find most useful; many monitors also store readings or export them. Note anything unusual next to a value: a bad night, pain, a missed dose. With that log your doctor can confirm or rule out hypertension, judge a treatment, or decide that an ambulatory recording is needed. The ${h.a('readings', 'page on the two numbers')} explains how each value is read, and the ${h.a('guidelines', 'comparison of guidelines')} shows the office thresholds side by side.</p>
<p>Sources: ${h.src('esc2024')}; ${h.src('cdc-measure')}; ${h.src('nice')}; ${h.src('jsh2019')}; ${h.src('china2024')}.</p>
`,
});
