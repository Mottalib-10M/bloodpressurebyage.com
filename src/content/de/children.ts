import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const C = K.CHILD.P;
const s8 = K.child(8, 'f').screen;
const s1 = K.child(1, 'm').screen;
const s12 = K.child(12, 'm').screen;
const pr = (p: Array<number | null>) => (p[1] === null ? K.num(p[0]!) : `${K.num(p[0]!)}/${K.num(p[1]!)}`);

export default definePage({
  slug: 'blutdruck-kinder',
  nav: 'Blutdruck bei Kindern',
  card: 'Screening-Werte nach Alter für Jungen und Mädchen, feste Obergrenzen und warum die Körpergröße zählt.',
  title: 'Blutdruck Kinder 2026: Tabelle nach Alter, Jungen, Mädchen',
  description: `Blutdruck Kinder 2026: Screening-Werte nach AAP von ${K.num(C.minAge)} bis ${K.num(C.adultAge - 1)} Jahren, ab ${pr(C.ceilings.stage1)} mindestens Hypertonie, ab ${K.num(C.adultAge)} Jahren feste Grenzen. Was die Größe ändert.`,
  h1: 'Blutdruck bei Kindern und Jugendlichen',
  intro: 'Geben Sie Alter, Geschlecht und die beiden Werte Ihres Kindes ein: Der Rechner vergleicht sie mit den Screening-Werten und Grenzen der AAP 2017.',
  resume: `Bei Kindern gibt es keinen einheitlichen Normalwert, denn der Blutdruck wächst mit dem Kind. Die amerikanische Kinderärztevereinigung AAP hat 2017 eine Leitlinie vorgelegt, deren Tabelle 6 für jedes Alter einen Screening-Wert nennt. Liegt die Messung darunter, ist der Blutdruck unabhängig von der Körpergröße normal. Ein achtjähriges Mädchen etwa bleibt mit Werten unter ${K.mmHg(s8[0], s8[1])} unauffällig, ein einjähriger Junge unter ${K.mmHg(s1[0], s1[1])}, ein zwölfjähriger unter ${K.mmHg(s12[0], s12[1])}. Liegt der Wert darüber, hängt die genaue Einordnung von der Größe ab und wird in Perzentiltabellen abgelesen. Unabhängig von der Größe gilt ein Wert ab ${K.mmHg(C.ceilings.stage1[0], C.ceilings.stage1[1])} mindestens als Hypertonie Stadium 1 und ab ${K.mmHg(C.ceilings.stage2[0], C.ceilings.stage2[1])} als Stadium 2. Ab ${K.num(C.adultAge)} Jahren nutzt die AAP feste Grenzen wie bei Erwachsenen. Die Diagnose stellt die Kinderärztin erst nach Messungen an drei verschiedenen Terminen mit passender Manschette.`,
  faqs: [
    { q: 'Ab welchem Alter wird bei Kindern der Blutdruck gemessen?', a: `Die AAP empfiehlt eine Messung einmal im Jahr ab ${K.num(3)} Jahren, bei Kindern mit Risiken wie Frühgeburt, Herzfehler oder Nierenerkrankung schon früher. Die Tabelle der Screening-Werte beginnt bei ${K.num(C.minAge)} Jahr. In Deutschland, Österreich und der Schweiz gehört die Messung zu vielen Vorsorgeuntersuchungen; fragen Sie in der Kinderarztpraxis nach, wenn sie bisher nicht gemacht wurde.` },
    { q: 'Warum spielt die Körpergröße beim Blutdruck von Kindern eine Rolle?', a: `Größere Kinder haben bei gleichem Alter einen höheren Blutdruck, ohne dass dies krankhaft wäre. Die AAP ordnet deshalb nach Alter, Geschlecht und Größenperzentile ein. Die Screening-Werte gelten für die kleinsten Kinder einer Altersstufe; wer darunter bleibt, ist bei jeder Größe normal. Liegt der Wert darüber, braucht die Kinderärztin die genaue Größe, um ihn einzuordnen.` },
    { q: `Ist ${K.num(120)} zu ${K.num(75)} bei einem Teenager zu hoch?`, a: `Ab ${K.num(C.adultAge)} Jahren nutzt die AAP feste Grenzen: Ein oberer Wert ab ${K.num(C.adolescent.elevated[0]!)} bei einem unteren unter ${K.num(C.adolescent.stage1[1]!)} heißt erhöhter Blutdruck. Das ist noch keine Hypertonie, aber ein Grund für eine Kontrolle beim nächsten Termin und für einen Blick auf Bewegung, Schlaf, Gewicht und Ernährung. Hypertonie Stadium 1 beginnt bei ${pr(C.adolescent.stage1)}.` },
  ],
  body: (h) => {
    const c = h.CHILD.P;
    return `
<h2>Warum Kindertabellen anders aussehen</h2>
<p>Ein Säugling hat einen deutlich niedrigeren Blutdruck als ein Schulkind, und ein großgewachsenes Kind einen etwas höheren als ein kleines desselben Alters. Erwachsenengrenzen wie ${h.mmHg(h.lo('esh2023', 'grade1').s!, h.lo('esh2023', 'grade1').d!)} würden bei Kindern viele Fälle übersehen. Die Kinderheilkunde arbeitet deshalb mit Perzentilen: Ab der 90. Perzentile für Alter, Geschlecht und Größe spricht die AAP von erhöhtem Blutdruck, ab der 95. von Hypertonie. Die vollständigen Perzentiltabellen der AAP sind lang und hängen von der genauen Größe ab; sie sind auf dieser Website nicht wiedergegeben.</p>
<p>Was die Website zeigt, ist der Teil der Leitlinie, der ohne Körpergröße auskommt: die Screening-Werte der Tabelle 6 und die festen Obergrenzen. Damit lässt sich zuverlässig sagen, ob ein Wert sicher normal ist, sicher erhöht oder ob er genauer angesehen werden muss.</p>
${h.mini('child', { t: 'Blutdruck Ihres Kindes einordnen', p: ['age', 'sex', 's', 'd'], d: { age: 9, sex: 'm', s: 108, d: 66 } })}
<h2>Screening-Werte nach Alter</h2>
<p>Die Tabelle nennt für Jungen und Mädchen den Wert, ab dem die AAP eine genauere Prüfung empfiehlt. Er entspricht der 90. Perzentile bei Kindern der kleinsten Größengruppe und ist damit der niedrigste Wert, ab dem überhaupt ein erhöhter Blutdruck vorliegen kann. Die letzte Zeile gilt für alle Jugendlichen ab ${h.num(c.adultAge)} Jahren.</p>
${h.childTable('Screening-Werte nach AAP 2017, Tabelle 6 (mmHg, systolisch/diastolisch)')}
<p>Beide Zahlen werden getrennt geprüft. Ein zehnjähriges Mädchen mit ${h.mmHg(104, h.child(10, 'f').screen[1] + 2)} hat einen unauffälligen oberen Wert, aber einen unteren über dem Screening-Wert von ${h.num(h.child(10, 'f').screen[1])}; die Ärztin wird daher die Größe heranziehen.</p>
<h2>Feste Grenzen, die bei jeder Größe gelten</h2>
<p>Unabhängig von den Perzentilen setzt die AAP feste Grenzen, oberhalb derer ein Kind bei jeder Körpergröße in eine bestimmte Stufe fällt. Ab ${h.mmHg(c.ceilings.elevated[0], c.ceilings.elevated[1])} ist der Blutdruck mindestens erhöht, ab ${h.mmHg(c.ceilings.stage1[0], c.ceilings.stage1[1])} mindestens Hypertonie Stadium 1, ab ${h.mmHg(c.ceilings.stage2[0], c.ceilings.stage2[1])} Stadium 2, egal wie groß das Kind ist. Für Jugendliche ab ${h.num(c.adultAge)} Jahren werden diese Werte zur eigentlichen Skala: Ein oberer Wert ab ${h.num(c.adolescent.elevated[0]!)} heißt erhöht, ab ${h.mmHg(c.adolescent.stage1[0]!, c.adolescent.stage1[1]!)} beginnt Stadium 1, ab ${h.mmHg(c.adolescent.stage2[0]!, c.adolescent.stage2[1]!)} Stadium 2. Damit nähert sich die Kinderleitlinie der amerikanischen Erwachsenenleitlinie an.</p>
<h3>Europäische Sicht</h3>
<p>Die ESH 2023 behandelt Kinder und Jugendliche in einem eigenen Abschnitt und nutzt ebenfalls Perzentile. In Deutschland arbeiten Kinderärztinnen oft mit Referenzkurven aus deutschen Bevölkerungsstudien. Die genauen Grenzen können sich daher von den amerikanischen Zahlen leicht unterscheiden. Für die Frage „normal oder genauer prüfen?“ führen beide Wege meist zum selben Ergebnis.</p>
<h2>So wird bei Kindern gemessen</h2>
<p>Die Manschette muss zum Arm des Kindes passen: Ihre Gummiblase soll den Oberarm fast ganz umschließen, ihre Breite richtet sich nach dem Armumfang. Eine Erwachsenenmanschette am dünnen Kinderarm ergibt zu niedrige, eine zu kleine Manschette zu hohe Werte. Das Kind sitzt ruhig, ist nicht hungrig, hat nicht gerade getobt und hat keine Angst vor dem Gerät. Erst wenn ein erhöhter Wert an drei verschiedenen Terminen bestätigt ist, spricht die AAP von Hypertonie. Häufig folgt eine Langzeitblutdruckmessung über 24 Stunden.</p>
${h.box('Wann rasch zur Kinderärztin?', `<p>Kopfschmerzen, Erbrechen, Sehstörungen oder Krampfanfälle zusammen mit hohen Werten brauchen sofort ärztliche Hilfe, im Notfall über die 112. Ohne Beschwerden genügt ein zeitnaher Termin in der Kinderarztpraxis.</p>`)}
<h2>Messen Eltern besser selbst?</h2>
<p>Ein Blutdruckgerät aus dem Familienhaushalt eignet sich für Kinder meist nicht, weil die Manschette zu groß ist und die Geräte für Erwachsene geprüft wurden. Ein einzelner hoher Wert vom Küchentisch beunruhigt dann ohne Grund. Sinnvoller ist es, die Messung in der Kinderarztpraxis zu wiederholen und, wenn die Ärztin es vorschlägt, eine Langzeitmessung zu machen. Für Jugendliche mit bestätigtem Bluthochdruck kann die Praxis ein passendes Gerät und ein Messschema empfehlen. Was Eltern unabhängig davon tun können, ist unspektakulär und wirkt doch: tägliche Bewegung, ausreichend Schlaf, wenig gesüßte Getränke und weniger salzreiche Fertigprodukte für die ganze Familie.</p>
<h2>Ursachen bei Kindern</h2>
<p>Bei kleinen Kindern steckt hinter einem hohen Blutdruck häufiger eine Erkrankung, etwa der Nieren, des Herzens oder der Hormondrüsen. Bei Jugendlichen überwiegt, wie bei Erwachsenen, der Bluthochdruck ohne fassbare Ursache, oft zusammen mit Übergewicht, wenig Bewegung und kurzem Schlaf. Die WHO beschreibt diese Risikofaktoren für alle Altersgruppen. Wie sich der Blutdruck im Erwachsenenalter weiterentwickelt, zeigen die Seiten ${h.a('normal', 'normaler Blutdruck')}, ${h.a('women', 'Frauen')} und ${h.a('men', 'Männer')}.</p>
<p>Quellen: ${h.src('aap2017')}; ${h.src('esh2023')}; ${h.src('who-fact')}.</p>
`;
  },
});
