import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const [y, m, o] = K.MEANS;
const esh = (k: string) => K.lo('esh2023', k);
const pv = K.P.prevalence;

export default definePage({
  slug: 'blutdruck-maenner',
  nav: 'Blutdruck bei Männern',
  card: 'Warum Männer früher erhöhte Werte haben, warum der untere Wert in der Lebensmitte zählt und wie viele davon wissen.',
  title: 'Blutdruck Männer 2026: Mittelwerte, Grenzen, Risiken',
  description: `Blutdruck Männer 2026: im Mittel ${K.num(y.m[0])}/${K.num(y.m[1])} bis ${K.num(y.to!)} Jahren, ${K.num(m.m[0])}/${K.num(m.m[1])} in der Lebensmitte. Warum Männer früher betroffen sind und ab wann der Wert zu hoch ist.`,
  h1: 'Blutdruck bei Männern: früher hoch, oft unbemerkt',
  intro: 'Geben Sie Ihre beiden Werte und Ihr Alter ein: Der Rechner ordnet sie nach sieben Leitlinien ein und zeigt den Durchschnitt von Männern Ihres Alters.',
  resume: `Männer haben schon in jungen Jahren einen höheren Blutdruck als Frauen. In der US-Erhebung NHANES 2001–2008, mit Messungen durch Ärzte, lag der Mittelwert von Männern zwischen ${K.num(y.from)} und ${K.num(y.to!)} Jahren bei ${K.mmHg(y.m[0], y.m[1])}, zwischen ${K.num(m.from)} und ${K.num(m.to!)} bei ${K.mmHg(m.m[0], m.m[1])} und ab ${K.num(o.from)} bei ${K.mmHg(o.m[0], o.m[1])}. Auffällig ist der untere Wert: Er erreicht in der Lebensmitte seinen Höchststand und sinkt danach, während der obere weiter steigt. Für die Diagnose gelten für Männer keine eigenen Grenzen. In Europa beginnt die Hypertonie in der Praxis bei ${K.mmHg(esh('grade1').s!, esh('grade1').d!)}, die Stufe hochnormal bei ${K.mmHg(esh('highnormal').s!, esh('highnormal').d!)}. Nach der neueren US-Auswertung von 2021 bis 2023 erfüllten ${K.pct(pv.rows[0].m)} der Männer unter ${K.num(y.to! + 1)} und ${K.pct(pv.rows[1].m)} der Männer in der Lebensmitte die amerikanische Definition von Bluthochdruck. Weil hoher Blutdruck lange keine Beschwerden macht, ist die regelmäßige Messung der einzige Weg, ihn früh zu erkennen.`,
  faqs: [
    { q: 'Ab welchem Alter sollten Männer ihren Blutdruck regelmäßig messen lassen?', a: `Eine feste Altersgrenze gibt es nicht. Da bereits ${K.pct(pv.rows[0].m)} der Männer zwischen ${K.num(y.from)} und ${K.num(y.to!)} in der US-Erhebung die amerikanische Definition von Bluthochdruck erfüllten, lohnt sich eine Messung schon in jungen Jahren, etwa bei jedem Hausarztbesuch. Ab der Lebensmitte, bei Übergewicht, Diabetes oder Bluthochdruck in der Familie sollte sie zur Routine gehören.` },
    { q: 'Ist ein erhöhter unterer Wert bei jungen Männern gefährlich?', a: `Ein unterer Wert ab ${K.num(esh('grade1').d!)} bei normalem oberen Wert heißt isolierte diastolische Hypertonie und kommt bei jüngeren Männern häufiger vor. Er bedeutet ein erhöhtes Risiko auf lange Sicht, keinen akuten Notfall. Bestätigt sich der Wert bei der Selbstmessung über mehrere Tage, bespricht die Hausärztin, ob Gewicht, Alkohol, Salz oder andere Ursachen eine Rolle spielen.` },
    { q: 'Steigt der Blutdruck durch Krafttraining dauerhaft?', a: `Während einer schweren Übung steigt der Blutdruck kurzfristig stark an, danach fällt er wieder. Regelmäßiges Ausdauer- und auch dynamisches Krafttraining senken den Ruhewert nach den europäischen Leitlinien eher. Wer bereits Werte ab ${K.mmHg(esh('grade2').s!, esh('grade2').d!)} hat, sollte vor intensivem Training mit der Ärztin sprechen. Messen Sie nicht direkt nach dem Sport.` },
    { q: 'Wie viele Männer wissen nichts von ihrem Bluthochdruck?', a: `In der US-Auswertung 2021 bis 2023 wussten insgesamt nur ${K.pct(pv.aware)} der Betroffenen von ihrem Bluthochdruck, ${K.pct(pv.treated)} wurden behandelt und ${K.pct(pv.controlled)} hatten ihn unter Kontrolle. Die Zahlen gelten für Frauen und Männer zusammen und für die USA. Sie zeigen, wie leicht ein erhöhter Wert übersehen wird, wenn niemand misst.` },
  ],
  body: (h) => {
    const rows = h.MEANS.map((r, i) => [r.to === null ? `ab ${h.num(r.from)}` : `${h.num(r.from)} bis ${h.num(r.to)}`, `${h.num(r.m[0])}/${h.num(r.m[1])}`, h.pct(pv.rows[i].m), h.classify('esh2023', r.m[0], r.m[1]).name]);
    return `
<h2>Der Vorsprung der Männer</h2>
<p>Bis zur Lebensmitte liegt der Blutdruck von Männern im Durchschnitt höher als der von Frauen gleichen Alters. In der amerikanischen NHANES-Erhebung betrug der Unterschied beim oberen Wert in der jüngsten Gruppe ${h.num(y.m[0] - y.f[0])} mmHg. Erst ab ${h.num(o.from)} Jahren überholen die Frauen beim oberen Wert. Die Ursachen sind vielfältig: Hormone spielen mit, aber auch Lebensstil, Gewicht, Alkohol und der Umstand, dass viele Männer in jungen Jahren selten eine Arztpraxis von innen sehen. Erhöhte Werte fallen bei ihnen deshalb oft zufällig auf, etwa bei einer sportmedizinischen Untersuchung oder vor einer Operation.</p>
${h.mini('bp', { t: 'Ihr Wert neben dem Durchschnitt von Männern', p: ['s', 'd', 'age'], d: { s: 132, d: 86, age: 42, sex: 'm' } })}
<h2>Mittelwerte und Häufigkeit nach Alter</h2>
<p>Die Tabelle zeigt für jede Altersgruppe den Mittelwert, wie er in der Praxis gemessen wurde, den Anteil von Männern mit Bluthochdruck nach US-Definition (ab ${h.mmHg(h.lo('accaha', 'stage1').s!, h.lo('accaha', 'stage1').d!)} oder behandelt) und die Stufe, in die der Mittelwert nach ESH 2023 fällt.</p>
${h.table(['Alter', 'Mittelwert', 'Anteil mit Hypertonie (US-Definition)', 'Stufe des Mittelwerts nach ESH'], rows, 'Männer in den USA: Mittelwerte (NHANES 2001–2008) und Anteil mit Hypertonie (NHANES 2021–2023)', ['l', 'r', 'r', 'l'])}
<p>Schon der Durchschnitt von Männern zwischen ${h.num(m.from)} und ${h.num(m.to!)} Jahren liegt nach europäischer Einteilung nicht mehr im optimalen Bereich, und mehr als die Hälfte dieser Altersgruppe erfüllt die amerikanische Definition. Das heißt nicht, dass ein durchschnittlicher Mann krank ist. Es zeigt aber, dass „normal für mein Alter“ und „gesund“ zwei verschiedene Dinge sind.</p>
<h2>Der untere Wert in der Lebensmitte</h2>
<p>Bei Männern in der Lebensmitte ist häufig zuerst der diastolische Wert erhöht. Die Arterien sind noch elastisch, aber die kleinen Gefäße in der Peripherie verengen sich, etwa durch Übergewicht, viel Salz oder Alkohol. In der Erhebung erreicht der untere Mittelwert der Männer mit ${h.num(m.m[1])} mmHg zwischen ${h.num(m.from)} und ${h.num(m.to!)} Jahren seinen Gipfel und fällt danach auf ${h.num(o.m[1])}. Wer nur auf den oberen Wert achtet, übersieht diese Form leicht.</p>
<h3>Später: der obere Wert übernimmt</h3>
<p>Mit den Jahren werden die großen Arterien steifer. Der obere Wert steigt, der untere sinkt, der Abstand zwischen beiden wächst. Ab ${h.num(o.from)} ist deshalb die isolierte systolische Hypertonie die typische Form. Die Seite ${h.a('older-adults', 'Blutdruck im Alter')} erklärt, was das für Behandlungsziele bedeutet.</p>
<h2>Was Männer selbst beeinflussen können</h2>
<p>Die europäischen Leitlinien nennen dieselben Hebel für alle: weniger Kochsalz, wenig Alkohol, regelmäßige Bewegung, ein gesundes Gewicht und Rauchstopp, der zwar nicht den Blutdruck, aber das Gefäßrisiko senkt. Bei Männern kommen zwei Punkte öfter vor. Lautes Schnarchen mit Atemaussetzern kann auf eine Schlafapnoe hinweisen, die den Blutdruck vor allem nachts hebt. Und Präparate zum Muskelaufbau oder hoch dosierte Energydrinks können den Wert treiben. Beides gehört offen in das Gespräch mit dem Hausarzt.</p>
<h3>Erektionsstörungen als Hinweis</h3>
<p>Die Gefäße des Penis sind klein und reagieren früh auf Schäden der Gefäßinnenwand. Erektionsstörungen kommen bei Männern mit Bluthochdruck häufiger vor, und die europäischen Leitlinien empfehlen, danach zu fragen. Umgekehrt kann eine neu aufgetretene Erektionsstörung der Anlass sein, Blutdruck, Blutzucker und Cholesterin prüfen zu lassen. Setzen Sie verordnete Blutdruckmittel nicht auf eigene Faust ab, wenn Sie eine Nebenwirkung vermuten; meist gibt es Alternativen, die der Arzt mit Ihnen bespricht.</p>
<h2>Gelegenheiten, die Männer verpassen</h2>
<p>Viele Männer lassen ihren Blutdruck jahrelang nicht messen, weil sie keinen Grund sehen, in die Praxis zu gehen. Dabei gibt es mehr Gelegenheiten, als man denkt: die Untersuchung beim Betriebsarzt, die Blutspende, bei der vor jeder Spende gemessen wird, der Check-up beim Hausarzt, die Apotheke um die Ecke. Ein einzelner Wert dort ist keine Diagnose. Liegt er aber über ${h.mmHg(h.lo('esh2023', 'highnormal').s!, h.lo('esh2023', 'highnormal').d!)}, ist das ein guter Anlass, eine Woche lang zu Hause nach Schema zu messen, wie es die Seite ${h.a('home-measurement', 'Blutdruck richtig messen')} beschreibt, und das Protokoll mitzunehmen.</p>
${h.box('Keine Beschwerden heißt nicht kein Bluthochdruck', `<p>Die meisten Männer mit erhöhten Werten fühlen sich gesund. Bei ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} oder mehr zusammen mit Brustschmerz, Atemnot, Lähmung oder Sehstörung zählt dagegen jede Minute: Notruf 112.</p>`)}
<p>Wie die Werte bei Frauen verlaufen, zeigt die Seite ${h.a('women', 'Blutdruck bei Frauen')}; ab welchem Wert Bluthochdruck behandelt wird, die Seite ${h.a('high', 'Bluthochdruck: Werte und Stufen')}.</p>
<p>Quellen: ${h.src('survey')}; ${h.src('prevalence')}; ${h.src('esh2023')}; ${h.src('esc2024')}; ${h.src('accaha2017')}.</p>
`;
  },
});
