import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('en', (a, b, c, d) => table(a, b, c, d, 'en'));
const PG = K.P.pregnancy;
const HTN = PG.htn, SEV = PG.severe, WK = PG.weeks, HRS = PG.repeatHours;

export default definePage({
  slug: 'blood-pressure-in-pregnancy',
  nav: 'Pregnancy',
  card: `The ${HTN.s}/${HTN.d} line in pregnancy, the severe range, and how week ${WK} separates the diagnoses.`,
  title: 'Blood Pressure in Pregnancy 2026: Normal, High and Severe',
  description: `Blood pressure in pregnancy in 2026: high from ${HTN.s}/${HTN.d} on two readings ${HRS} hours apart, severe from ${SEV.s}/${SEV.d}, and why week ${WK} changes the name of the diagnosis.`,
  h1: 'Blood pressure in pregnancy: thresholds, weeks and warning signs',
  intro: `Blood pressure in pregnancy has its own thresholds: enter your reading and the week to see whether it is below them, raised or severe.`,
  resume: `In pregnancy, blood pressure is high from ${K.mmHg(HTN.s, HTN.d)}, either number, confirmed on two readings at least ${HRS} hours apart, under both the American College of Obstetricians and Gynecologists (ACOG) and the British NICE NG133 guideline. From ${K.mmHg(SEV.s, SEV.d)}, again either number, the reading is in the severe range and needs medical assessment the same day. The week matters as much as the figure. High blood pressure found before week ${WK}, or known before pregnancy, is called chronic hypertension; when it first appears from week ${WK}, it is gestational hypertension. Pre-eclampsia is high blood pressure after week ${WK} together with protein in the urine or signs that organs such as the liver, kidneys, brain or blood are affected. It can develop quickly, sometimes with few symptoms, which is why blood pressure and urine are checked at every antenatal visit. A severe headache, vision problems, pain under the ribs or sudden swelling of the face or hands should prompt a call to your maternity unit at once, whatever your last reading was.`,
  faqs: [
    { q: 'What is a normal blood pressure when pregnant?', a: `Any reading under ${K.mmHg(HTN.s, HTN.d)} is below the pregnancy threshold of ACOG and NICE NG133. Many women read lower than usual in the middle months, as the blood vessels relax, and return towards their earlier values near term. What your midwife watches most is a rise from your own baseline, along with protein in the urine.` },
    { q: `Is ${HTN.s}/${HTN.d} high in pregnancy?`, a: `Yes. ${K.mmHg(HTN.s, HTN.d)} is the threshold for hypertension in pregnancy, reached by either number. One reading is checked again, and the diagnosis needs two readings at least ${HRS} hours apart. Your midwife or doctor will also test your urine for protein and may order blood tests. Do not wait for the next routine visit: call them the same day.` },
    { q: 'What are the warning signs of pre-eclampsia?', a: `A severe headache that does not go away, blurred vision or flashing lights, pain just below the ribs, vomiting, and sudden swelling of the face, hands or feet. Some women have no symptoms, which is why blood pressure and urine are checked routinely. Any of these signs after week ${WK}, or after birth, is a reason to call your maternity unit immediately.` },
    { q: 'Can high blood pressure start after giving birth?', a: `Yes. Pre-eclampsia and high readings can appear or worsen in the days and weeks after delivery, even after a pregnancy with normal readings. Warning signs are the same: severe headache, vision changes, breathlessness, pain under the ribs. Readings are usually checked during the first days after birth, and any symptom after you go home deserves an urgent call.` },
  ],
  body: (h) => `
<h2>Two lines and a week</h2>
<p>Pregnancy has its own scale, simpler than the adult ones and stricter in its follow-up. There are two lines: hypertension from ${h.mmHg(HTN.s, HTN.d)}, and the severe range from ${h.mmHg(SEV.s, SEV.d)}. Either number crossing a line is enough. Then there is a week, week ${WK}, which separates high blood pressure that belongs to the woman, present before or early in pregnancy, from high blood pressure that the pregnancy itself causes.</p>
${h.mini('pregnancy', { t: 'Where does your reading fall at this week?', p: ['s', 'd', 'wk'], d: { s: 136, d: 88, wk: 30 } })}
<p>The adult categories, such as the American stage 1 at a lower level, are not used to diagnose hypertension in pregnancy. A reading between the adult lines and ${h.mmHg(HTN.s, HTN.d)} is noted and watched, especially if it is rising from your early-pregnancy values, but it does not carry the diagnosis.</p>
${h.table(['Reading', 'Before week ' + WK, 'From week ' + WK], [[`under ${h.mmHg(HTN.s, HTN.d)}`, 'below the threshold', 'below the threshold'], [`${h.mmHg(HTN.s, HTN.d)} or more`, 'chronic hypertension', 'gestational hypertension, or pre-eclampsia with protein or organ signs'], [`${h.mmHg(SEV.s, SEV.d)} or more`, 'severe range: same-day care', 'severe range: same-day care']], 'Pregnancy thresholds of ACOG and NICE NG133 (either number)', ['l', 'l', 'l'])}
<h2>Chronic, gestational, pre-eclampsia</h2>
<p>Chronic hypertension is high blood pressure that was there before pregnancy or is found before week ${WK}. Women who already take treatment usually have it reviewed before or early in pregnancy, as some medicines are not used during pregnancy and others are preferred; that change is made by the doctor, never by stopping tablets.</p>
<p>Gestational hypertension appears from week ${WK} without protein in the urine or other organ signs. It often settles after birth, but it needs close follow-up, because a share of women with it go on to develop pre-eclampsia.</p>
<p>Pre-eclampsia is a disorder of the placenta that affects the whole body. Its definition combines high blood pressure after week ${WK} with protein in the urine or with signs that the kidneys, liver, brain, blood or the baby's growth are affected. It can arise in women who had normal readings until then, and it can also add itself to chronic hypertension. Most cases are managed with careful monitoring and timing of birth; the severe forms are among the reasons pregnant women are told never to ignore a headache or a change in vision.</p>
<h3>The severe range</h3>
<p>A reading of ${h.mmHg(SEV.s, SEV.d)} or more in pregnancy is treated as urgent, even without symptoms, because at this level the risk to the mother's brain and to the placenta rises. ACOG advises treating such readings within a short time once confirmed, which happens in hospital. If you measure this at home, rest a few minutes, measure again, and call your maternity unit or emergency services if it stays there.</p>
${h.box('Call your maternity unit now if', `<p>you have a severe headache, blurred vision or flashing lights, pain under the ribs on the right, vomiting, sudden swelling of the face or hands, breathlessness, or a reading in the severe range. These signs count during pregnancy and in the weeks after birth.</p>`)}
<h2>Measuring blood pressure while pregnant</h2>
<p>Readings are taken at each antenatal visit, seated, with a cuff that fits the arm. Some women are asked to measure at home, with a device that has been validated in pregnancy; ordinary automatic monitors can under-read in pre-eclampsia, so a home device is checked against the clinic one. Lying flat on your back late in pregnancy can lower the reading and make you faint, because the womb presses on a large vein; sit up or lie on your side.</p>
<p>A low reading in mid-pregnancy is common and usually harmless. Dizziness on standing, especially in a warm room, is part of the same change. Fainting, or dizziness with bleeding or abdominal pain, needs prompt advice. The ${h.a('low', 'low blood pressure page')} covers the general picture.</p>
<h2>After the birth and later in life</h2>
<p>Blood pressure is checked in the days after delivery, as pre-eclampsia can appear for the first time after birth. Women who had high blood pressure or pre-eclampsia in pregnancy have a higher chance of hypertension and heart disease in later years, so regular readings are a sensible habit afterwards. Mention the pregnancy history to any doctor, even decades on. The ${h.a('women', 'page for women')} follows readings across the rest of adult life, and the ${h.a('home-measurement', 'home measurement guide')} explains the routine for home readings.</p>
<p>Sources: ${h.src('acog')}; ${h.src('nice-ng133')}; ${h.src('nichd-pe')}.</p>
`,
});
