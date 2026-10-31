import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const [y, m, o] = K.MEANS;
const esh = (k: string) => K.lo('esh2023', k);
const pr = K.P.prevalence.rows;
const age = (r: { from: number; to: number | null }) => (r.to === null ? `ab ${K.num(r.from)}` : `${K.num(r.from)} bis ${K.num(r.to)}`);

export default definePage({
  slug: 'blutdruck-frauen',
  nav: 'Blutdruck bei Frauen',
  card: 'Durchschnittswerte nach Alter, der Anstieg nach den Wechseljahren und was Pille und Schwangerschaft ändern.',
  title: 'Blutdruck Frauen 2026: Durchschnitt nach Alter und Grenzen',
  description: `Blutdruck Frauen 2026: im Mittel ${K.num(y.f[0])}/${K.num(y.f[1])} mit ${K.num(y.from)} bis ${K.num(y.to!)} Jahren, ${K.num(o.f[0])}/${K.num(o.f[1])} ab ${K.num(o.from)}. Warum der Wert nach den Wechseljahren steigt und welche Grenzen für Frauen gelten.`,
  h1: 'Blutdruck bei Frauen: Durchschnitt, Grenzen und Lebensphasen',
  intro: 'Tragen Sie Ihre Werte und Ihr Alter ein: Der Rechner zeigt die Stufe nach sieben Leitlinien und den Durchschnitt von Frauen Ihrer Altersgruppe.',
  resume: `Für Frauen gelten dieselben Blutdruck-Grenzen wie für Männer: In Europa beginnt die Hypertonie in der Praxis bei ${K.mmHg(esh('grade1').s!, esh('grade1').d!)}, als optimal gilt ein Wert unter ${K.mmHg(esh('normal').s!, esh('normal').d!)}. Verschieden sind die Durchschnittswerte. In der amerikanischen Gesundheitserhebung NHANES 2001–2008, deren Werte von Ärzten gemessen wurden, hatten Frauen zwischen ${K.num(y.from)} und ${K.num(y.to!)} Jahren im Mittel ${K.mmHg(y.f[0], y.f[1])}, deutlich weniger als gleichaltrige Männer mit ${K.mmHg(y.m[0], y.m[1])}. Zwischen ${K.num(m.from)} und ${K.num(m.to!)} Jahren lag der Durchschnitt bei ${K.mmHg(m.f[0], m.f[1])}, ab ${K.num(o.from)} bei ${K.mmHg(o.f[0], o.f[1])} und damit über dem der Männer. Der obere Wert steigt bei Frauen also stärker, vor allem nach den Wechseljahren. Ein Durchschnitt ist kein Ziel und keine Grenze: Er beschreibt eine Bevölkerung, nicht Ihre Gesundheit. Ob Ihr Wert behandelt werden sollte, klärt Ihre Ärztin anhand wiederholter Messungen.`,
  faqs: [
    { q: 'Steigt der Blutdruck in den Wechseljahren?', a: `Bei vielen Frauen ja. In der NHANES-Erhebung lag der obere Wert von Frauen ab ${K.num(o.from)} Jahren im Mittel bei ${K.num(o.f[0])}, gegenüber ${K.num(m.f[0])} zwischen ${K.num(m.from)} und ${K.num(m.to!)}. Hormonelle Veränderungen, Gewichtszunahme und steifer werdende Gefäße wirken zusammen. Wer in diesen Jahren regelmäßig misst, bemerkt einen Anstieg früh und kann ihn mit der Hausärztin besprechen.` },
    { q: 'Kann die Pille den Blutdruck erhöhen?', a: `Östrogenhaltige Pillen können den Blutdruck bei manchen Frauen leicht anheben, selten auch deutlich. Die europäischen Leitlinien raten, vor Beginn und während der Einnahme zu messen. Steigt der Wert in den Bereich ab ${K.mmHg(esh('grade1').s!, esh('grade1').d!)}, bespricht die Frauenärztin andere Verhütungsmethoden. Setzen Sie die Pille nicht eigenmächtig ab, sondern klären Sie das in der Praxis.` },
    { q: `Ist ${K.num(110)} zu ${K.num(70)} bei einer jungen Frau zu niedrig?`, a: `Nein, ein solcher Wert liegt nahe dem Durchschnitt junger Frauen von ${K.mmHg(y.f[0], y.f[1])} und ist nach allen Leitlinien normal. Von niedrigem Blutdruck spricht der britische NHS erst unter ${K.mmHg(K.LOW.s, K.LOW.d)}, und auch dann nur, wenn er Beschwerden macht, ist er ein Thema für die Ärztin. Schwindel beim Aufstehen kann trotzdem vorkommen.` },
  ],
  body: (h) => {
    const rows = h.MEANS.map((r, i) => [age(r), `${h.num(r.f[0])}/${h.num(r.f[1])}`, `${h.num(r.m[0])}/${h.num(r.m[1])}`, h.pct(pr[i].f), h.pct(pr[i].m)]);
    return `
<h2>Die gleichen Grenzen, andere Durchschnitte</h2>
<p>Keine Blutdruck-Leitlinie hat getrennte Tabellen für Frauen und Männer. Die Grenze zur Hypertonie, die Stufe hochnormal und das Behandlungsziel sind für beide gleich. Wer im Netz eine „Blutdrucktabelle für Frauen“ findet, sieht in Wirklichkeit meist Durchschnittswerte, oft ohne Angabe, woher sie stammen. Die Zahlen auf dieser Seite kommen aus der Erhebung NHANES 2001–2008 der US-Gesundheitsbehörde CDC, die ausgewiesen hat, wie hoch der von Ärzten gemessene Blutdruck in drei Altersgruppen war. Für Deutschland, Österreich oder die Schweiz gibt es vergleichbare Studien, deren Zahlen hier aber nicht geprüft sind.</p>
${h.mini('bp', { t: 'Ihr Wert neben dem Durchschnitt von Frauen', p: ['s', 'd', 'age'], d: { s: 124, d: 78, age: 52, sex: 'f' } })}
<h2>Durchschnitt und Häufigkeit nach Alter</h2>
<p>Die Tabelle stellt die Mittelwerte von Frauen und Männern nebeneinander und ergänzt den Anteil derer, die nach einer neueren Auswertung (NHANES 2021–2023) einen Blutdruck ab ${h.mmHg(h.lo('accaha', 'stage1').s!, h.lo('accaha', 'stage1').d!)} hatten oder deswegen Medikamente nahmen. Diese Definition folgt der amerikanischen Leitlinie und ist strenger als die europäische.</p>
${h.table(['Alter', 'Frauen, Mittel', 'Männer, Mittel', 'Frauen mit Hypertonie', 'Männer mit Hypertonie'], rows, 'Mittelwerte (NHANES 2001–2008) und Anteil mit Hypertonie nach US-Definition (NHANES 2021–2023), USA', ['l', 'r', 'r', 'r', 'r'])}
<p>Zwei Dinge fallen auf. Junge Frauen haben im Mittel einen oberen Wert, der ${h.num(y.m[0] - y.f[0])} mmHg unter dem der Männer liegt, und nur ${h.pct(pr[0].f)} von ihnen fallen unter die US-Definition, gegenüber ${h.pct(pr[0].m)} der Männer. Ab ${h.num(o.from)} kehrt sich das beim oberen Wert um: Frauen liegen im Mittel bei ${h.num(o.f[0])}, Männer bei ${h.num(o.m[0])}. Der untere Wert sinkt dagegen bei beiden im Alter leicht ab.</p>
<h3>Was die Durchschnittswerte nicht leisten</h3>
<p>Die Erhebung ist amerikanisch und liegt einige Jahre zurück, sie fasst jeweils zwei Jahrzehnte zu einer Gruppe zusammen und mischt gesunde Frauen mit solchen, die schon Medikamente nehmen. Innerhalb jeder Gruppe streuen die Werte weit. Eine 45-jährige Frau mit ${h.mmHg(m.f[0], m.f[1])} liegt also genau im Mittel ihrer Altersgruppe, und doch sagt das nichts darüber, ob dieser Wert für sie persönlich gut ist. Umgekehrt ist eine 70-Jährige mit einem Wert unter dem Durchschnitt nicht automatisch gesünder. Für Entscheidungen zählen allein die Grenzen der Leitlinien und Ihr persönliches Risiko, nicht der Platz in einer Statistik.</p>
<h2>Lebensphasen, die den Blutdruck verändern</h2>
<h3>Verhütung</h3>
<p>Kombinierte Pillen mit Östrogen können den Blutdruck anheben. Bei den meisten Frauen ist der Effekt gering, bei einigen erreicht er den Bereich der Hypertonie. Deshalb misst die Frauenärztin den Blutdruck vor dem ersten Rezept und bei den Kontrollterminen. Reine Gestagen-Präparate und nicht hormonelle Methoden gelten in dieser Hinsicht als unauffälliger.</p>
<h3>Schwangerschaft</h3>
<p>In der Schwangerschaft gelten eigene Regeln: Ab ${h.mmHg(h.P.pregnancy.htn.s, h.P.pregnancy.htn.d)} spricht man von Schwangerschaftshochdruck, und eine Präeklampsie kann gefährlich werden. Frauen, die in einer Schwangerschaft erhöhte Werte hatten, haben auch später ein höheres Risiko für Bluthochdruck und sollten den Blutdruck nach der Geburt regelmäßig prüfen lassen. Details stehen auf der Seite ${h.a('pregnancy', 'Blutdruck in der Schwangerschaft')}.</p>
<h3>Wechseljahre</h3>
<p>Mit dem Ende der fruchtbaren Jahre fällt ein Teil des schützenden Einflusses der Östrogene auf die Gefäße weg. Gleichzeitig nehmen viele Frauen an Gewicht zu und bewegen sich weniger. Die Folge ist ein Anstieg des oberen Werts, der sich in der NHANES-Tabelle deutlich zeigt. Hitzewallungen oder Herzklopfen sind dabei kein verlässliches Signal; nur Messen zeigt, wo der Blutdruck tatsächlich steht. Eine Hormontherapie gegen Wechseljahresbeschwerden ist kein Mittel gegen Bluthochdruck; ob sie in Frage kommt, entscheidet die Frauenärztin mit Blick auf das Gesamtrisiko. Sinnvoll ist es, in diesen Jahren mindestens einmal eine Woche lang nach Schema zu Hause zu messen.</p>
${h.box('Typische Beschwerden fehlen oft', `<p>Bluthochdruck macht bei Frauen wie bei Männern lange keine Beschwerden. Kopfschmerz, Schwindel oder Nasenbluten sind unspezifisch. Liegt Ihr Wert bei wiederholten Messungen ab ${h.mmHg(h.lo('esh2023', 'highnormal').s!, h.lo('esh2023', 'highnormal').d!)}, sprechen Sie Ihre Hausärztin darauf an.</p>`)}
<h2>Niedrige Werte bei jungen Frauen</h2>
<p>Viele junge, schlanke Frauen messen Werte knapp über ${h.mmHg(h.LOW.s, h.LOW.d)} und fragen sich, ob das zu wenig ist. Solange keine Beschwerden auftreten, sehen Ärztinnen darin keinen Befund. Kurzes Schwarzsehen beim schnellen Aufstehen ist häufig und meist harmlos. Ohnmachtsanfälle, Stürze oder ein plötzlicher Abfall gegenüber den gewohnten Werten gehören dagegen ärztlich abgeklärt. Mehr dazu auf der Seite ${h.a('low', 'niedriger Blutdruck')}. Wie sich die Werte von Männern entwickeln, zeigt die Seite ${h.a('men', 'Blutdruck bei Männern')}.</p>
<p>Quellen: ${h.src('survey')}; ${h.src('prevalence')}; ${h.src('esh2023')}; ${h.src('esc2024')}; ${h.src('accaha2017')}.</p>
`;
  },
});
