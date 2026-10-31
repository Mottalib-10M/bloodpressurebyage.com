import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const PG = K.P.pregnancy;

export default definePage({
  slug: 'blutdruck-schwangerschaft',
  nav: 'Blutdruck in der Schwangerschaft',
  card: 'Grenzwerte in der Schwangerschaft, der Unterschied vor und nach der 20. Woche und Warnzeichen einer Präeklampsie.',
  title: 'Blutdruck Schwangerschaft 2026: Grenzwerte und Präeklampsie',
  description: `Blutdruck Schwangerschaft 2026: ab ${K.num(PG.htn.s)}/${K.num(PG.htn.d)} erhöht, ab ${K.num(PG.severe.s)}/${K.num(PG.severe.d)} schwer. Was vor und nach der ${K.num(PG.weeks)}. SSW gilt und welche Warnzeichen sofort abgeklärt werden.`,
  h1: 'Blutdruck in der Schwangerschaft: Grenzen und Warnzeichen',
  intro: 'Geben Sie oberen und unteren Wert und die Schwangerschaftswoche ein: Der Rechner zeigt, ob der Wert unter, über oder im schweren Bereich der Schwangerschafts-Grenzen liegt.',
  resume: `In der Schwangerschaft gilt ein Blutdruck ab ${K.mmHg(PG.htn.s, PG.htn.d)} als erhöht, wenn er sich bei zwei Messungen im Abstand von mindestens ${K.num(PG.repeatHours)} Stunden bestätigt. Das legen die amerikanische Fachgesellschaft ACOG und die britische NICE-Leitlinie NG133 gleichlautend fest. Ab ${K.mmHg(PG.severe.s, PG.severe.d)} sprechen beide vom schweren Bereich, der noch am selben Tag ärztlich beurteilt werden muss. Entscheidend ist auch der Zeitpunkt: Wird der Bluthochdruck vor der ${K.num(PG.weeks)}. Schwangerschaftswoche festgestellt, bestand er meist schon vorher und heißt chronische Hypertonie. Tritt er erst ab der ${K.num(PG.weeks)}. Woche auf, spricht man von Schwangerschaftshypertonie oder Gestationshypertonie. Kommen Eiweiß im Urin oder Zeichen einer Organbeteiligung hinzu, handelt es sich um eine Präeklampsie. Kopfschmerzen, Sehstörungen, Schmerzen im Oberbauch oder plötzliche Schwellungen an Gesicht und Händen sind Warnzeichen, die sofort zur Hebamme, in die Frauenarztpraxis oder in den Kreißsaal führen sollten, auch bei normalem Blutdruck.`,
  faqs: [
    { q: 'Welcher Blutdruck ist in der Schwangerschaft normal?', a: `Ein Blutdruck unter ${K.mmHg(PG.htn.s, PG.htn.d)} gilt nach ACOG und NICE als unauffällig. Im zweiten Schwangerschaftsdrittel sinkt der Blutdruck bei vielen Frauen etwas ab und steigt gegen Ende wieder auf die Ausgangswerte. Wichtiger als der einzelne Wert ist die Entwicklung im Verlauf, die bei jeder Vorsorge gemessen und im Mutterpass festgehalten wird.` },
    { q: 'Ab wann ist ein hoher Blutdruck in der Schwangerschaft ein Notfall?', a: `Ab ${K.mmHg(PG.severe.s, PG.severe.d)} liegt der Wert im schweren Bereich und braucht noch am selben Tag ärztliche Beurteilung, oft im Kreißsaal. Mit starken Kopfschmerzen, Sehstörungen, Oberbauchschmerz, Atemnot oder Krampfanfall ist es ein Notfall: Rufen Sie den Notruf 112 oder fahren Sie nicht selbst, sondern lassen Sie sich in die Klinik bringen.` },
    { q: 'Bleibt Schwangerschaftsbluthochdruck nach der Geburt bestehen?', a: `Meist normalisiert sich ein Blutdruck, der erst ab der ${K.num(PG.weeks)}. Woche gestiegen ist, innerhalb einiger Wochen nach der Geburt. In den ersten Tagen danach kann er aber noch einmal ansteigen, und auch eine Präeklampsie kann nach der Entbindung auftreten. Frauen mit Schwangerschaftshypertonie haben zudem später ein höheres Risiko für Bluthochdruck und sollten ihn regelmäßig kontrollieren lassen.` },
  ],
  body: (h) => {
    const p = h.P.pregnancy;
    const ex: Array<[number, number, number]> = [[118, 74, 24], [142, 88, 16], [144, 92, 30], [162, 104, 34]];
    const name: Record<string, string> = { normal: 'unter der Grenze', chronic: `erhöht vor der ${h.num(p.weeks)}. SSW`, gestational: `erhöht ab der ${h.num(p.weeks)}. SSW`, severe: 'schwerer Bereich' };
    return `
<h2>Zwei Grenzen, eine Woche</h2>
<p>Die Leitlinien zur Schwangerschaft arbeiten mit weniger Stufen als die für andere Erwachsene. Es gibt eine Grenze zur Hypertonie bei ${h.mmHg(p.htn.s, p.htn.d)}, eine Grenze zum schweren Bereich bei ${h.mmHg(p.severe.s, p.severe.d)} und eine Woche, die ${h.num(p.weeks)}., die zwei Diagnosen voneinander trennt. Wie bei allen Blutdruckwerten reicht ein einzelner der beiden Werte: ${h.mmHg(136, p.htn.d)} ist ebenso erhöht wie ${h.mmHg(p.htn.s, 84)}.</p>
${h.mini('pregnancy', { t: 'Ihr Wert in der Schwangerschaft', p: ['s', 'd', 'wk'], d: { s: 138, d: 88, wk: 30 } })}
<p>Die Tabelle zeigt, wie dieselben Grenzen bei verschiedenen Werten und Wochen wirken.</p>
${h.table(['Messwert (mmHg)', 'Woche', 'Einordnung'], ex.map(([s, d, w]) => [`${h.num(s)}/${h.num(d)}`, `SSW ${h.num(w)}`, name[h.pregnancy(s, d, w).key]]), 'Beispiele nach ACOG und NICE NG133', ['l', 'r', 'l'])}
<h2>Chronische Hypertonie, Gestationshypertonie, Präeklampsie</h2>
<h3>Vor der ${h.num(p.weeks)}. Woche</h3>
<p>Ein erhöhter Blutdruck in der ersten Schwangerschaftshälfte bestand in aller Regel schon vor der Empfängnis, wurde aber vielleicht nie gemessen. Er heißt chronische Hypertonie. Frauen, die bereits Blutdruckmittel nehmen, sollten ihre Behandlung möglichst vor einer geplanten Schwangerschaft mit der Ärztin besprechen, weil nicht jedes Präparat in der Schwangerschaft geeignet ist. Ein Absetzen auf eigene Faust ist keine gute Idee.</p>
<h3>Ab der ${h.num(p.weeks)}. Woche</h3>
<p>Neu auftretender Bluthochdruck ab dieser Woche ohne weitere Befunde heißt Gestationshypertonie. Er wird engmaschig kontrolliert, weil ein Teil der Frauen im Verlauf eine Präeklampsie entwickelt. Zu den Kontrollen gehören Blutdruck, Urin, Blutwerte und das Wachstum des Kindes im Ultraschall.</p>
<h3>Präeklampsie</h3>
<p>Die US-Gesundheitsbehörde NICHD beschreibt die Präeklampsie als Bluthochdruck ab der ${h.num(p.weeks)}. Woche zusammen mit Eiweiß im Urin oder Zeichen, dass Organe beteiligt sind: verminderte Blutplättchen, gestörte Leber- oder Nierenwerte, Wasser in der Lunge, neue Kopfschmerzen oder Sehstörungen. Eine Sonderform ist das HELLP-Syndrom, das mit Oberbauchschmerz beginnen kann. Präeklampsie kann sich innerhalb von Stunden verschlechtern und für Mutter und Kind gefährlich werden. Deshalb wird bei jeder Vorsorge in Deutschland und Österreich nicht nur der Blutdruck gemessen, sondern auch der Urin untersucht, und beides steht im Mutterpass.</p>
${h.box('Sofort melden', `<p>Starke oder anhaltende Kopfschmerzen, Flimmern oder Sehstörungen, Schmerzen unter dem rechten Rippenbogen, plötzliche Schwellungen an Gesicht und Händen oder eine rasche Gewichtszunahme sind Gründe, noch am selben Tag Hebamme, Frauenarztpraxis oder Kreißsaal anzurufen. Ein Wert ab ${h.mmHg(p.severe.s, p.severe.d)} ebenfalls. Bei Krampfanfall, Atemnot oder Bewusstseinsstörung: Notruf 112.</p>`)}
<h2>Wer ein höheres Risiko hat</h2>
<p>Eine Präeklampsie kann jede Schwangere treffen, doch einige Umstände machen sie wahrscheinlicher: eine Präeklampsie in einer früheren Schwangerschaft, Bluthochdruck, eine Nierenerkrankung, Diabetes oder eine Autoimmunerkrankung vor der Schwangerschaft, die erste Schwangerschaft, Zwillinge oder Mehrlinge, ein höheres Alter der Mutter und starkes Übergewicht. Die NICE-Leitlinie empfiehlt, solche Faktoren bei der ersten Vorsorgeuntersuchung zu erfragen. Bei erhöhtem Risiko kann die Frauenärztin vorbeugende Maßnahmen und häufigere Kontrollen vorschlagen. Sprechen Sie Ihre Vorgeschichte daher früh an, am besten schon beim ersten Termin.</p>
<h2>Niedriger Blutdruck bei Schwangeren</h2>
<p>Viel häufiger als zu hoher ist in der Schwangerschaft ein eher niedriger Blutdruck, besonders im zweiten Drittel, wenn sich die Gefäße unter dem Einfluss der Hormone weiten. Schwindel beim schnellen Aufstehen, im warmen Bad oder in der Rückenlage ist dann nicht selten. Langsam aufstehen, ausreichend trinken und in späteren Wochen eher auf der linken Seite liegen helfen meist. Bei Ohnmacht oder anhaltendem Schwindel sollte die Ursache geklärt werden; mehr dazu auf der Seite ${h.a('low', 'niedriger Blutdruck')}.</p>
<h2>Messen in der Schwangerschaft</h2>
<p>Gemessen wird im Sitzen, mit einer Manschette in passender Größe, nach einigen Minuten Ruhe, wie außerhalb der Schwangerschaft auch. Im Liegen auf dem Rücken drückt die Gebärmutter in späteren Wochen auf die große Hohlvene, was den Wert verfälschen und Schwindel auslösen kann. Für die Selbstmessung zu Hause empfiehlt NICE ein Gerät, das für die Schwangerschaft geprüft ist, weil manche Geräte bei Präeklampsie zu niedrig messen. Fragen Sie in der Praxis oder bei der Hebamme, ob und wie oft Sie zu Hause messen sollen.</p>
<h2>Nach der Geburt</h2>
<p>Bluthochdruck in der Schwangerschaft endet nicht immer mit der Entbindung. In der ersten Woche danach erreichen die Werte oft ihren Gipfel, und eine Präeklampsie kann auch erst im Wochenbett auftreten. Wer betroffen war, sollte den Blutdruck in den Wochen danach kontrollieren lassen und auch in späteren Jahren regelmäßig messen. Mehr zu den Werten von Frauen über die Lebensspanne steht auf der Seite ${h.a('women', 'Blutdruck bei Frauen')}, zur Technik auf der Seite ${h.a('home-measurement', 'Blutdruck richtig messen')}.</p>
<p>Quellen: ${h.src('acog')}; ${h.src('nice-ng133')}; ${h.src('nichd-pe')}.</p>
`;
  },
});
