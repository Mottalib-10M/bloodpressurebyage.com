import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const esh = (k: string) => K.lo('esh2023', k);
const esc = (k: string) => K.lo('esc2024', k);
const acc = (k: string) => K.lo('accaha', k);
const r = (s: number, d: number) => `${K.num(s)}/${K.num(d)}`;

export default definePage({
  slug: 'normaler-blutdruck',
  nav: 'Normaler Blutdruck',
  card: 'Optimal, normal, hochnormal: wo der Normalbereich endet und warum Europa und die USA ihn verschieden ziehen.',
  title: 'Normaler Blutdruck 2026: Optimal, normal und hochnormal',
  description: `Normaler Blutdruck 2026: unter ${r(esh('normal').s!, esh('normal').d!)} optimal, bis ${r(esh('highnormal').s! - 1, esh('highnormal').d! - 1)} normal nach ESH, darüber hochnormal. Was die Stufen bedeuten und warum die USA strenger sind.`,
  h1: 'Normaler Blutdruck: drei Stufen unterhalb der Hypertonie',
  intro: 'Tragen Sie oberen und unteren Wert, Alter und Geschlecht ein: Der Rechner zeigt, ob Ihr Wert nach jeder Leitlinie im Normalbereich liegt.',
  resume: `Als normal gilt in Europa ein Praxisblutdruck unter ${K.mmHg(esh('highnormal').s!, esh('highnormal').d!)}. Die Europäische Hypertonie-Gesellschaft (ESH 2023) teilt diesen Bereich in zwei Stufen: unter ${K.mmHg(esh('normal').s!, esh('normal').d!)} heißt der Wert optimal, von ${K.range('esh2023', 'normal')} mmHg normal. Es folgt die Stufe hochnormal mit ${K.range('esh2023', 'highnormal')} mmHg, die noch keine Hypertonie ist, aber ein Grund, genauer hinzusehen. Die Europäische Gesellschaft für Kardiologie (ESC 2024) verzichtet bewusst auf das Wort normal und spricht unter ${K.mmHg(esc('elevated').s!, esc('elevated').d!)} von nicht erhöhtem Blutdruck. Die amerikanische Leitlinie ACC/AHA ist am strengsten: Dort endet normal bei ${K.num(acc('elevated').s! - 1)} oben und ${K.num(acc('stage1').d! - 1)} unten. Für Erwachsene verschiebt keine dieser Grenzen sich mit dem Alter. Ob Ihr Blutdruck tatsächlich normal ist, entscheidet nicht ein einzelner Wert, sondern der Mittelwert mehrerer Ruhemessungen an verschiedenen Tagen, den Ihre Ärztin oder Ihr Arzt beurteilt.`,
  faqs: [
    { q: `Ist ${r(esh('highnormal').s!, esh('highnormal').d! - 5)} noch ein normaler Blutdruck?`, a: `Nach der ESH-Leitlinie nicht mehr ganz: Ein oberer Wert von ${K.num(esh('highnormal').s!)} fällt in die Stufe ${K.cat('esh2023', 'highnormal').toLowerCase()}, auch wenn der untere Wert im Normalbereich liegt, denn der höhere der beiden Werte entscheidet. Die ACC/AHA ordnet denselben Wert bereits als ${K.classify('accaha', esh('highnormal').s!, esh('highnormal').d! - 5).name} ein. Eine Hypertonie ist das nach europäischer Lesart noch nicht, wohl aber ein Anlass, den Wert zu Hause nachzumessen.` },
    { q: 'Ab wann ist der untere Blutdruckwert zu hoch?', a: `Ein unterer Wert ab ${K.num(esh('highnormal').d!)} gilt nach ESH 2023 als hochnormal, ab ${K.num(esh('grade1').d!)} als Hypertonie Grad 1, sofern er sich bei wiederholten Messungen bestätigt. Die ACC/AHA zieht die Grenze schon bei ${K.num(acc('stage1').d!)}. Bei jüngeren Erwachsenen ist ein erhöhter unterer Wert häufiger als ein erhöhter oberer, deshalb lohnt sich ein Blick auf beide Zahlen.` },
    { q: 'Ist optimaler Blutdruck besser als normaler?', a: `Im Mittel ja, aber der Unterschied ist klein. Große Bevölkerungsstudien zeigen, dass das Risiko für Schlaganfall und Herzinfarkt mit dem Blutdruck stetig steigt, auch unterhalb von ${r(esh('normal').s!, esh('normal').d!)}. Wer im Bereich normal liegt, braucht deswegen keine Behandlung. Die Stufen helfen eher bei der Frage, wie oft kontrolliert werden sollte und ob Lebensstil, Gewicht oder Salzkonsum ein Thema sind.` },
    { q: 'Wie oft sollte man einen normalen Blutdruck kontrollieren lassen?', a: `Leitlinien nennen keinen festen Takt für alle, empfehlen aber, einen normalen Wert in regelmäßigen Abständen von einigen Jahren zu prüfen und ab der Lebensmitte häufiger. Wer hochnormale Werte ab ${K.num(esh('highnormal').s!)} oben hat, sollte das Thema bei jedem Praxisbesuch ansprechen. Diabetes, Nierenerkrankung oder eine Schwangerschaft sind Gründe, öfter zu messen. Den genauen Abstand legt Ihre Hausarztpraxis fest.` },
  ],
  body: (h) => {
    const n = (k: string) => h.lo('esh2023', k);
    return `
<h2>Normal ist eine Spanne, keine Zahl</h2>
<p>Viele Menschen haben den Wert ${h.mmHg(n('normal').s!, n('normal').d!)} als Idealwert im Kopf. Die europäischen Leitlinien sehen darin eher eine Grenzlinie: Darunter beginnt der optimale Bereich, darüber liegt der normale, und erst ab ${h.mmHg(n('highnormal').s!, n('highnormal').d!)} spricht die ESH von hochnormal. Ein Blutdruck von ${h.mmHg(124, 82)} ist nach dieser Einteilung also völlig im Rahmen, obwohl beide Zahlen über dem vermeintlichen Ideal liegen.</p>
<p>Dass es überhaupt mehrere Stufen gibt, hat einen medizinischen Hintergrund. Das Risiko für Gefäßschäden wächst mit dem Druck gleichmäßig, ohne Knick bei einer bestimmten Zahl. Eine Fachgesellschaft muss daher entscheiden, wo sie Worte wie optimal, normal oder erhöht ansetzt. Die ESH hat sich für eine feine Abstufung entschieden, die in Deutschland, Österreich und der Schweiz auf vielen Arztbriefen und in den Anleitungen der Messgeräte auftaucht.</p>
${h.mini('bp', { t: 'Liegt Ihr Wert im Normalbereich?', p: ['s', 'd'], d: { s: 126, d: 82, age: 45 } })}
<h2>Die drei Stufen unterhalb der Hypertonie</h2>
<p>Die Tabelle zeigt die vollständige Skala der ESH 2023 für Messungen in der Praxis. Optimal und normal gelten beide als gesund. Hochnormal ist die Stufe, auf der Ärztinnen und Ärzte meist zum ersten Mal über Bewegung, Kochsalz, Alkohol und Gewicht sprechen, ohne dass Medikamente im Raum stehen.</p>
${h.glTable('esh2023', 'Einteilung nach ESH 2023 (Praxisblutdruck, mmHg)')}
<p>Wichtig ist das Wort „und“ in der Definition. Um als optimal zu gelten, müssen beide Werte unter der Grenze bleiben. Ein Messwert von ${h.mmHg(116, n('highnormal').d!)} ist trotz des niedrigen oberen Werts hochnormal, weil der untere Wert die Stufe bestimmt. Diese Regel steht in jeder der sieben Leitlinien, die der Rechner vergleicht.</p>
<h3>Warum die ESC das Wort normal streicht</h3>
<p>Die Europäische Gesellschaft für Kardiologie hat 2024 eine eigene Leitlinie vorgelegt und dabei nur noch drei Gruppen gebildet: nicht erhöht unter ${h.mmHg(h.lo('esc2024', 'elevated').s!, h.lo('esc2024', 'elevated').d!)}, erhöht von ${h.range('esc2024', 'elevated')} mmHg und Hypertonie ab ${h.mmHg(h.lo('esc2024', 'hypertension').s!, h.lo('esc2024', 'hypertension').d!)}. Der Gedanke dahinter: Schon im früheren Bereich normal und hochnormal steigt das Risiko messbar, und das Wort normal könnte in falscher Sicherheit wiegen. Auffällig ist die untere Grenze von ${h.num(h.lo('esc2024', 'elevated').d!)} beim diastolischen Wert, deutlich niedriger als bei der ESH. Ein Wert von ${h.mmHg(118, 76)} ist daher nach ESH optimal, nach ESC aber bereits erhöht.</p>
<h2>Strengere Grenzen in den USA</h2>
<p>Wer amerikanische Gesundheitsseiten liest, stößt auf andere Zahlen. Die Leitlinie der ACC/AHA von 2017, deren Kategorien die AHA/ACC-Leitlinie 2025 unverändert übernommen hat, nennt nur Werte unter ${h.mmHg(h.lo('accaha', 'elevated').s!, h.lo('accaha', 'stage1').d!)} normal. Von ${h.num(h.lo('accaha', 'elevated').s!)} bis ${h.num(h.lo('accaha', 'stage1').s! - 1)} oben heißt der Blutdruck dort erhöht, und ab ${h.mmHg(h.lo('accaha', 'stage1').s!, h.lo('accaha', 'stage1').d!)} beginnt bereits Hypertonie Stadium 1. Das, was in Europa hochnormal ist, gilt in den USA also schon als Bluthochdruck. Für Leserinnen und Leser in Deutschland, Österreich und der Schweiz ist meist die europäische Skala maßgeblich, weil Hausarztpraxen sich an ihr orientieren.</p>
${h.mini('bp', { t: 'Derselbe Wert in Europa und den USA', p: ['s', 'd'], d: { s: 132, d: 84, age: 50 } })}
<h2>Praxis, Selbstmessung, Apotheke</h2>
<p>Alle Grenzen oben beziehen sich auf den Praxisblutdruck: gemessen von Fachpersonal, nach einigen Minuten im Sitzen. Bei der Selbstmessung zu Hause fallen die Werte meist niedriger aus, weil die Aufregung fehlt. Deshalb liegt die Schwelle zur Hypertonie dort tiefer, bei ${h.mmHg(h.lo('esh2023', 'grade1', true).s!, h.lo('esh2023', 'grade1', true).d!)} im Mittel mehrerer Tage. Ein normaler Heimwert ist also nicht dasselbe wie ein normaler Praxiswert. Die Messung im Supermarkt oder in der Apotheke liegt irgendwo dazwischen und taugt eher als Anstoß denn als Befund.</p>
<p>Umgekehrt gibt es Menschen, die in der Praxis regelmäßig hohe, zu Hause aber normale Werte haben. Mediziner nennen das Weißkittel-Effekt. Seltener ist der umgekehrte Fall: normal beim Arzt, erhöht im Alltag oder in der Nacht, auch maskierte Hypertonie genannt. Eine Langzeitblutdruckmessung über 24 Stunden klärt solche Widersprüche. Mehr zur richtigen Technik steht auf der Seite ${h.a('home-measurement', 'Blutdruck richtig messen')}.</p>
${h.box('Was ein normaler Wert nicht aussagt', `<p>Ein Blutdruck im Normalbereich bedeutet nicht, dass das Herz-Kreislauf-Risiko insgesamt niedrig ist. Cholesterin, Rauchen, Diabetes, Nierenfunktion und die Familiengeschichte zählen ebenso. Ihre Hausärztin kann das Gesamtrisiko einschätzen; der Rechner kann es nicht.</p>`)}
<h2>Normal bei Frauen, Männern und Kindern</h2>
<p>Die Grenzwerte für Erwachsene sind für beide Geschlechter gleich. Die Durchschnittswerte unterscheiden sich jedoch: Jüngere Frauen messen im Mittel niedriger als gleichaltrige Männer, nach den Wechseljahren holen sie auf. Die Seiten ${h.a('women', 'Blutdruck bei Frauen')} und ${h.a('men', 'Blutdruck bei Männern')} zeigen die Zahlen einer amerikanischen Gesundheitserhebung. Bei Kindern gilt etwas ganz anderes: Ihr Normalbereich hängt von Alter, Geschlecht und Körpergröße ab, erklärt auf der Seite ${h.a('children', 'Blutdruck bei Kindern')}. Ab welchem Wert die Diagnose Bluthochdruck gestellt wird, beschreibt die Seite ${h.a('high', 'Bluthochdruck: Werte und Stufen')}.</p>
<p>Quellen: ${h.src('esh2023')}; ${h.src('esc2024')}; ${h.src('accaha2017')}; ${h.src('who2021')}.</p>
`;
  },
});
