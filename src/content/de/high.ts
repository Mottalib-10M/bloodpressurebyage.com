import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const esh = (k: string) => K.lo('esh2023', k);
const U = K.P.urgent;

export default definePage({
  slug: 'bluthochdruck-werte',
  nav: 'Bluthochdruck: Werte',
  card: 'Hypertonie Grad 1, 2 und 3, wie die Diagnose bestätigt wird und ab welchem Wert es ein Notfall ist.',
  title: 'Bluthochdruck Werte 2026: Grad 1, 2 und 3 nach ESH-Leitlinie',
  description: `Bluthochdruck Werte 2026: Grad 1 ab ${K.num(esh('grade1').s!)}/${K.num(esh('grade1').d!)}, Grad 2 ab ${K.num(esh('grade2').s!)}/${K.num(esh('grade2').d!)}, Grad 3 ab ${K.num(esh('grade3').s!)}/${K.num(esh('grade3').d!)} mmHg. Wie die Diagnose bestätigt wird und wann der Notruf 112 nötig ist.`,
  h1: 'Bluthochdruck: Werte, Grade und der Weg zur Diagnose',
  intro: 'Geben Sie oberen und unteren Wert ein: Der Rechner zeigt, in welchen Grad oder welches Stadium die Messung nach jeder Leitlinie fällt.',
  resume: `Von Bluthochdruck (Hypertonie) sprechen die europäischen Leitlinien, wenn der Praxisblutdruck wiederholt bei ${K.mmHg(esh('grade1').s!, esh('grade1').d!)} oder darüber liegt. Die ESH 2023 unterscheidet drei Grade: Grad 1 reicht von ${K.range('esh2023', 'grade1')} mmHg, Grad 2 von ${K.range('esh2023', 'grade2')} mmHg, Grad 3 beginnt bei ${K.mmHg(esh('grade3').s!, esh('grade3').d!)}. Es zählt immer der höhere der beiden Werte, ein einzelner erhöhter Wert genügt also. Die Diagnose stützt sich nicht auf eine einzige Messung, sondern auf mehrere Praxistermine oder, besser, auf eine Selbstmessung über mehrere Tage oder eine Langzeitblutdruckmessung, bei denen niedrigere Grenzen gelten. In den USA beginnt die Hypertonie schon bei ${K.mmHg(K.lo('accaha', 'stage1').s!, K.lo('accaha', 'stage1').d!)}. Ab ${K.mmHg(U.s, U.d)} mit Brustschmerz, Atemnot, Schwäche, Seh- oder Sprachstörungen ist der Notruf 112 zu wählen. Ohne solche Beschwerden ist ein hoher Wert ein Grund für einen zeitnahen Termin, keine Panik. Über Behandlung und Zielwert entscheidet die Ärztin anhand des Gesamtrisikos.`,
  faqs: [
    { q: 'Ab welchem Wert muss Bluthochdruck mit Medikamenten behandelt werden?', a: `Das hängt vom Gesamtrisiko ab. Nach den europäischen Leitlinien werden Werte ab ${K.mmHg(esh('grade1').s!, esh('grade1').d!)} in der Regel behandelt, wenn Lebensstiländerungen nicht genügen oder das Herz-Kreislauf-Risiko hoch ist; bei Grad 2 ab ${K.mmHg(esh('grade2').s!, esh('grade2').d!)} beginnt die Behandlung meist sofort. Die Entscheidung trifft Ihre Ärztin nach Untersuchung von Herz, Nieren, Blutzucker und Blutfetten.` },
    { q: `Ist ${K.num(U.s)} zu ${K.num(110)} ein Notfall?`, a: `Nicht automatisch. Ohne Beschwerden setzen Sie sich ${K.num(K.P.homeProtocol.restMinutes)} Minuten ruhig hin und messen erneut. Bleibt der Wert in diesem Bereich, sollte noch am selben oder nächsten Tag ärztlich nachgesehen werden. Kommen Brustschmerz, Atemnot, Lähmung, Verwirrtheit, Seh- oder Sprachstörungen hinzu, ist es ein Notfall: Wählen Sie 112. Nehmen Sie keine zusätzlichen Tabletten auf eigene Faust.` },
    { q: 'Kann man Bluthochdruck ohne Tabletten senken?', a: `Bei hochnormalen Werten und oft auch bei Grad 1 empfehlen die Leitlinien zuerst Änderungen im Alltag: weniger Kochsalz, wenig Alkohol, regelmäßige Ausdauerbewegung, Gewichtsabnahme bei Übergewicht und Rauchstopp. Wie stark der Blutdruck darauf anspricht, ist von Mensch zu Mensch verschieden. Ob das reicht, zeigen Kontrollmessungen nach einigen Wochen bis Monaten in Absprache mit der Praxis.` },
    { q: 'Macht Bluthochdruck Kopfschmerzen?', a: `Meist nicht. Die große Mehrheit der Menschen mit Hypertonie Grad 1 oder 2 spürt nichts. Kopfschmerz, Schwindel oder Nasenbluten sind unspezifisch und kein zuverlässiges Zeichen. Nur bei sehr hohen Werten um ${K.mmHg(U.s, U.d)} und darüber können Kopfschmerzen, Übelkeit oder Sehstörungen auftreten; dann gehört die Messung sofort ärztlich bewertet.` },
  ],
  body: (h) => {
    const e = (k: string) => h.lo('esh2023', k);
    return `
<h2>Drei Grade, ein Prinzip</h2>
<p>Die Einteilung in Grade beschreibt, wie weit der Blutdruck über der Grenze liegt, nicht, wie krank jemand ist. Ein Grad 1 mit ${h.mmHg(146, 92)} kann bei einem Raucher mit Diabetes gefährlicher sein als ein Grad 2 bei einer sonst gesunden 45-Jährigen. Trotzdem hilft die Einteilung, denn mit dem Grad steigen die Dringlichkeit weiterer Untersuchungen und die Wahrscheinlichkeit, dass Medikamente nötig werden.</p>
${h.mini('bp', { t: 'In welchen Grad fällt Ihr Wert?', p: ['s', 'd'], d: { s: 152, d: 96, age: 55, sex: 'm' } })}
<h3>Grad 1</h3>
<p>Von ${h.range('esh2023', 'grade1')} mmHg. Die häufigste Form. Ohne weitere Risikofaktoren geben die Ärztinnen oft zunächst einige Monate Zeit für Änderungen im Lebensstil und messen dann erneut. Bei bestehender Herz-Kreislauf-Erkrankung, Nierenschaden oder Diabetes wird früher behandelt.</p>
<h3>Grad 2</h3>
<p>Von ${h.range('esh2023', 'grade2')} mmHg. Hier beginnen die Leitlinien in der Regel direkt mit Medikamenten, zusätzlich zu den Alltagsmaßnahmen. Die Praxis prüft außerdem, ob Herz, Nieren, Augen oder Gefäße bereits Spuren des Drucks zeigen.</p>
<h3>Grad 3</h3>
<p>Ab ${h.mmHg(e('grade3').s!, e('grade3').d!)}. Ein solcher Wert braucht eine zügige Abklärung, auch ohne Beschwerden. Mit Beschwerden wie Brustschmerz oder neurologischen Ausfällen liegt ein hypertensiver Notfall vor.</p>
<h2>Vom auffälligen Wert zur Diagnose</h2>
<p>Ein hoher Wert in der Praxis ist ein Verdacht. Bestätigt wird er durch Messungen außerhalb der Praxis: durch eine Selbstmessung über mehrere Tage nach festem Schema oder durch eine Langzeitblutdruckmessung über 24 Stunden. Für beide gelten tiefere Grenzen als in der Praxis, weil Ruhewerte zu Hause niedriger ausfallen. Die britische NICE-Leitlinie stuft auch die Heimwerte in Stadien ein: Stadium 1 ab ${h.mmHg(h.lo('nice', 'stage1', true).s!, h.lo('nice', 'stage1', true).d!)}, Stadium 2 ab ${h.mmHg(h.lo('nice', 'stage2', true).s!, h.lo('nice', 'stage2', true).d!)} im Mittel.</p>
${h.glTable('nice', 'NICE NG136: Stadien in der Praxis (mmHg)')}
<p>Wird die Hypertonie bestätigt, folgen in der Regel eine Blutuntersuchung mit Nierenwerten, Blutzucker und Blutfetten, ein Urintest auf Eiweiß, ein EKG und eine Untersuchung des Augenhintergrunds oder des Herzens, je nach Befund. Ziel ist es, mögliche Ursachen zu finden und das Gesamtrisiko abzuschätzen. Bei jungen Menschen mit hohen Werten sucht die Ärztin gezielter nach einer anderen Grunderkrankung.</p>
<h2>Weißkittel-Effekt und maskierte Hypertonie</h2>
<p>Nicht jeder hohe Praxiswert bedeutet Bluthochdruck. Beim Weißkittel-Effekt steigt der Druck nur in der medizinischen Umgebung, zu Hause ist er normal. Umgekehrt kann jemand in der Praxis unauffällig sein und im Alltag, etwa unter Stress am Arbeitsplatz, erhöhte Werte haben. Diese maskierte Form entgeht einer reinen Praxismessung und wird oft erst durch eine Langzeitmessung entdeckt. Beide Fälle sind Gründe, warum die Leitlinien Messungen außerhalb der Praxis so stark gewichten. Die Technik erklärt die Seite ${h.a('home-measurement', 'Blutdruck richtig messen')}.</p>
${h.box('Notfall: wann 112?', `<p>Ab ${h.mmHg(h.P.urgent.s, h.P.urgent.d)}: ${h.num(h.P.homeProtocol.restMinutes)} Minuten ruhig sitzen und nachmessen. Bleibt der Wert so hoch und treten Brustschmerz, Atemnot, Lähmungen, Taubheit, Verwirrtheit, Seh- oder Sprachstörungen auf, sofort den Notruf 112 wählen. In Österreich und der Schweiz gilt dieselbe europäische Notrufnummer.</p>`)}
<h2>Der Alltag als erster Hebel</h2>
<p>Wer im deutschsprachigen Raum lebt, isst den größten Teil seines Salzes, ohne es zu merken: in Brot und Brötchen, Wurst, Käse, Fertigsuppen und Gerichten aus der Kantine. Hier anzusetzen bringt oft mehr, als den Salzstreuer wegzustellen. Hinzu kommen regelmäßige Bewegung, bei der man leicht ins Schwitzen kommt, weniger Bier und Wein, mehr Gemüse, Obst und Hülsenfrüchte sowie ausreichend Schlaf. Die Leitlinien empfehlen diese Schritte bei jedem Grad, auch wenn zusätzlich Medikamente nötig sind. Sie ersetzen eine verordnete Behandlung nicht, verbessern aber fast immer die Wirkung.</p>
<h2>Wie oft Bluthochdruck vorkommt</h2>
<p>Das ${h.src('who-fact', 'Faktenblatt der WHO')} zählt Bluthochdruck zu den wichtigsten Ursachen vorzeitiger Todesfälle weltweit und schätzt, dass ein großer Teil der Betroffenen nichts davon weiß. In den USA erfüllten nach der Auswertung 2021 bis 2023 ${h.pct(h.P.prevalence.all.all)} der Erwachsenen die dortige, strengere Definition; nur ${h.pct(h.P.prevalence.controlled)} der Betroffenen hatten ihren Blutdruck im Griff. Für Europa nutzen Studien andere Definitionen, die Zahlen sind daher nicht direkt vergleichbar. Wie die einzelnen Länder die Grenze ziehen, zeigt die Seite ${h.a('guidelines', 'Grenzwerte im Vergleich')}; was mit den Jahren geschieht, die Seite ${h.a('older-adults', 'Blutdruck im Alter')}.</p>
<p>Quellen: ${h.src('esh2023')}; ${h.src('esc2024')}; ${h.src('accaha2017')}; ${h.src('nice')}; ${h.src('who2021')}; ${h.src('prevalence')}.</p>
`;
  },
});
