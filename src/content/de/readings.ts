import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const esh = (k: string) => K.lo('esh2023', k);

export default definePage({
  slug: 'blutdruckwerte',
  nav: 'Blutdruckwerte lesen',
  card: 'Oberer und unterer Wert, Pulsdruck und Mitteldruck: was die Zahlen auf dem Display bedeuten.',
  title: 'Blutdruckwerte 2026: Oberer und unterer Wert richtig lesen',
  description: 'Blutdruckwerte 2026 verstehen: was systolisch und diastolisch heißt, wie man Pulsdruck und Mitteldruck berechnet und welcher der Werte die Stufe bestimmt.',
  h1: 'Blutdruckwerte: was die beiden Zahlen bedeuten',
  intro: `Blutdruckwerte bestehen aus zwei Zahlen. Geben Sie beide ein: Der Rechner zeigt Pulsdruck, mittleren arteriellen Druck und die Stufe nach ESH 2023.`,
  resume: `Jeder Blutdruckwert besteht aus zwei Zahlen in Millimeter Quecksilbersäule (mmHg). Der obere, systolische Wert ist der Druck in den Arterien, während das Herz sich zusammenzieht und Blut auswirft. Der untere, diastolische Wert ist der Druck, der in der Entspannungsphase zwischen zwei Schlägen bleibt. Ein Messwert von ${K.mmHg(126, 82)} bedeutet also 126 in der Spitze und 82 in der Pause. Für die Einordnung zählt der höhere der beiden: Nach der ESH-Leitlinie 2023 reicht ein oberer Wert ab ${K.num(esh('grade1').s!)} oder ein unterer ab ${K.num(esh('grade1').d!)}, damit eine Messung im Bereich der Hypertonie Grad 1 liegt. Die Differenz der beiden Zahlen heißt Pulsdruck, bei ${K.mmHg(126, 82)} sind das ${K.num(K.pulse(126, 82))} mmHg. Sie sagt etwas über die Elastizität der großen Gefäße. Keine einzelne Zahl ist eine Diagnose; Ärztinnen und Ärzte beurteilen immer mehrere Messungen an verschiedenen Tagen.`,
  faqs: [
    { q: 'Welcher Blutdruckwert ist wichtiger, der obere oder der untere?', a: `Beide zählen, aber in unterschiedlichen Lebensphasen. Bis etwa zur Lebensmitte ist ein erhöhter unterer Wert häufig das erste Zeichen. Später steigt vor allem der obere Wert, während der untere oft sogar sinkt. Für die Einstufung nach ESH entscheidet stets der höhere der beiden: ${K.mmHg(esh('grade1').s!, 78)} ist ebenso Hypertonie Grad 1 wie ${K.mmHg(128, esh('grade1').d!)}.` },
    { q: 'Was bedeutet ein großer Abstand zwischen oberem und unterem Wert?', a: `Der Abstand heißt Pulsdruck. Liegt der obere Wert hoch und der untere niedrig, etwa bei ${K.mmHg(152, 72)} mit einem Pulsdruck von ${K.num(K.pulse(152, 72))} mmHg, deutet das oft auf steifere Arterien hin, wie sie im Alter häufiger werden. Die Leitlinien nutzen den Pulsdruck nicht als eigene Stufe, aber Ihre Ärztin kann ihn bei der Beurteilung des Gefäßzustands berücksichtigen.` },
    { q: 'Warum ist mein Blutdruck bei jeder Messung anders?', a: `Der Blutdruck schwankt von Herzschlag zu Herzschlag und über den Tag. Reden, eine volle Blase, Kaffee, Kälte oder ein schneller Gang zur Praxis heben ihn an, Schlaf senkt ihn. Unterschiede von einigen mmHg zwischen zwei Messungen im Abstand von ${K.num(K.P.homeProtocol.gapMinutes[0])} bis ${K.num(K.P.homeProtocol.gapMinutes[1])} Minuten sind normal. Deshalb empfehlen die Leitlinien, mehrere Werte zu mitteln.` },
    { q: 'Was ist der mittlere arterielle Druck?', a: `Er beschreibt den durchschnittlichen Druck über einen ganzen Herzschlag. Weil die Entspannungsphase länger dauert, liegt er näher am unteren Wert und wird üblicherweise als unterer Wert plus ein Drittel des Pulsdrucks geschätzt. Bei ${K.mmHg(120, 78)} ergibt das etwa ${K.num(Math.round(K.map(120, 78)))} mmHg. Im Alltag spielt er kaum eine Rolle, in der Intensivmedizin dagegen schon.` },
  ],
  body: (h) => {
    const e = (k: string) => h.lo('esh2023', k);
    const ex: Array<[number, number]> = [[112, 72], [124, 83], [136, 78], [128, 92], [148, 86], [164, 98]];
    return `
<h2>Systolisch und diastolisch: zwei Momente eines Herzschlags</h2>
<p>Auf dem Display eines Oberarmgeräts stehen meist drei Zahlen: oben der systolische Wert, darunter der diastolische und daneben der Puls in Schlägen pro Minute. Die ersten beiden sind der eigentliche Blutdruck. Systolisch kommt vom griechischen Wort für Zusammenziehen, diastolisch vom Wort für Ausdehnen. Der obere Wert ist der Gipfel der Druckwelle, wenn die linke Herzkammer Blut in die Hauptschlagader presst; der untere Wert ist der Rest, der in den Gefäßen bleibt, während das Herz sich neu füllt.</p>
<p>Die Einheit mmHg stammt aus der Zeit der Quecksilbergeräte: Ein Druck von 100 mmHg hebt eine Quecksilbersäule um 100 Millimeter. Moderne Geräte messen elektronisch, die Einheit ist geblieben. Schreibweisen wie „120 zu 80“ oder „120 über 80“ meinen dasselbe.</p>
${h.mini('pulse', { t: 'Pulsdruck und Mitteldruck Ihres Werts', p: ['s', 'd'], d: { s: 134, d: 82 } })}
<h2>Blutdruckwerte einordnen: wie die Stufe aus zwei Zahlen entsteht</h2>
<p>Jede Leitlinie ordnet beide Zahlen getrennt ein und nimmt dann die höhere Stufe. Die folgende Übersicht zeigt einige typische Messwerte, wie sie in der Hausarztpraxis vorkommen, mit Pulsdruck und Stufe nach ESH 2023.</p>
${h.table(['Messwert (mmHg)', 'Pulsdruck', 'Mitteldruck', 'Stufe nach ESH 2023'], ex.map(([s, d]) => [`${h.num(s)}/${h.num(d)}`, `${h.num(h.pulse(s, d))} mmHg`, `${h.num(Math.round(h.map(s, d)))} mmHg`, h.classify('esh2023', s, d).name]), 'Beispielwerte, eingeordnet nach ESH 2023 (Praxismessung)', ['l', 'r', 'r', 'l'])}
<p>Beim Wert ${h.mmHg(128, 92)} entscheidet allein der untere Wert: Oben läge die Messung im Normalbereich, unten überschreitet sie die Grenze von ${h.num(e('grade1').d!)}. Bei ${h.mmHg(148, 86)} ist es umgekehrt. Viele Tabellen im Netz zeigen nur einen der beiden Werte pro Zeile und führen damit in die Irre.</p>
<h3>Isolierte systolische Hypertonie</h3>
<p>Ist nur der obere Wert erhöht, der untere aber unter ${h.num(e('grade1').d!)}, spricht die ESH von isolierter systolischer Hypertonie. Sie ist bei älteren Menschen besonders verbreitet, weil die großen Arterien mit den Jahren an Elastizität verlieren. Die Druckwelle wird steiler, die Spitze höher, die Pause tiefer. Der Rechner oben markiert diesen Fall eigens. Mehr dazu, was sich mit den Jahren verändert, steht auf der Seite ${h.a('older-adults', 'Blutdruck im Alter')}.</p>
<h3>Rechter oder linker Arm?</h3>
<p>Zwischen beiden Armen unterscheiden sich die Werte oft um einige mmHg. Die europäischen Leitlinien raten deshalb, beim ersten Termin an beiden Oberarmen zu messen und künftig den Arm mit dem höheren Wert zu verwenden. Ein dauerhaft großer Unterschied zwischen links und rechts ist ein Befund, den die Ärztin weiter abklärt, weil er auf eine Verengung einer Armarterie hinweisen kann. Für die eigenen Aufzeichnungen gilt: immer derselbe Arm, dieselbe Uhrzeit, dieselbe Haltung, sonst vergleicht man Äpfel mit Birnen.</p>
<h2>Pulsdruck und Mitteldruck</h2>
<p>Zieht man den unteren vom oberen Wert ab, erhält man den Pulsdruck. Bei jungen Erwachsenen mit elastischen Gefäßen ist er vergleichsweise klein. Ein deutlich größerer Abstand entsteht, wenn die Aorta steifer wird und die Druckwelle schneller zurückläuft. Die europäischen Leitlinien erwähnen den Pulsdruck als Hinweis auf Gefäßalterung, verwenden ihn aber nicht als eigene Kategorie. Eine Grenze, ab der ein Pulsdruck behandelt würde, gibt es nicht.</p>
<p>Der mittlere arterielle Druck ist ein Durchschnitt über den ganzen Herzzyklus. Weil das Herz länger ruht als es pumpt, liegt er näher am diastolischen Wert. Die gängige Faustformel lautet: unterer Wert plus ein Drittel des Pulsdrucks. Für Patientinnen und Patienten zu Hause ist er selten wichtig; manche Geräte zeigen ihn trotzdem an.</p>
${h.box('Der dritte Wert auf dem Display', `<p>Die Zahl mit dem Herzsymbol ist die Pulsfrequenz, kein Blutdruck. Sie wird bei derselben Messung erfasst und gehört mit ins Protokoll. Zeigt das Gerät ein Symbol für unregelmäßigen Herzschlag, gehört das in die nächste Sprechstunde, auch wenn der Blutdruck normal ist.</p>`)}
<h2>Ein Wert ist eine Momentaufnahme</h2>
<p>Der Blutdruck ist kein fester Wert wie die Körpergröße. Er steigt beim Treppensteigen, beim Telefonieren, nach einem Espresso und vor einer Prüfung, er sinkt im Schlaf deutlich ab. Eine Einzelmessung sagt deshalb wenig. Der britische Gesundheitsdienst NHS beschreibt, dass bei einem auffälligen Praxiswert zunächst über mehrere Tage zu Hause oder mit einem Langzeitgerät nachgemessen wird, bevor eine Diagnose fällt.</p>
<p>Für die Selbstmessung empfiehlt die ESC ${h.num(h.P.homeProtocol.perSession)} Messungen im Abstand von ${h.num(h.P.homeProtocol.gapMinutes[0])} bis ${h.num(h.P.homeProtocol.gapMinutes[1])} Minuten, morgens und abends, an ${h.num(h.P.homeProtocol.days.min)} bis ${h.num(h.P.homeProtocol.days.max)} Tagen. Erst der Mittelwert ergibt einen Blutdruckwert, den man mit den Tabellen vergleichen kann. Wie die einzelnen Leitlinien diesen Wert einordnen, zeigt die Seite ${h.a('guidelines', 'Blutdruck-Grenzwerte im Vergleich')}; welche Werte als gesund gelten, die Seite ${h.a('normal', 'normaler Blutdruck')}.</p>
<p>Quellen: ${h.src('esh2023')}; ${h.src('esc2024')}; ${h.src('aha2025')}; ${h.src('nhs-test')}.</p>
`;
  },
});
