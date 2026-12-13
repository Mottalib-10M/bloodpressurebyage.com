import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const acc = (k: string) => K.lo('accaha', k);
const esh = (k: string) => K.lo('esh2023', k);
const n = K.GUIDELINE_IDS.length;

export default definePage({
  slug: 'blutdruck-grenzwerte',
  nav: 'Grenzwerte im Vergleich',
  card: 'ESC, ESH, AHA/ACC, NICE, China, Japan und WHO: wo jede Leitlinie die Grenze zum Bluthochdruck zieht.',
  title: 'Blutdruck Grenzwerte 2026: Sieben Leitlinien im Vergleich',
  description: `Blutdruck Grenzwerte 2026 nach ESC, ESH, AHA/ACC, NICE, China, Japan und WHO: Hypertonie ab ${K.num(acc('stage1').s!)}/${K.num(acc('stage1').d!)} in den USA, ab ${K.num(esh('grade1').s!)}/${K.num(esh('grade1').d!)} in fast allen anderen Ländern.`,
  h1: 'Blutdruck-Grenzwerte: sieben Leitlinien, eine Messung',
  intro: `Die Blutdruck-Grenzwerte hängen von der Leitlinie ab: Messwert, Alter und Geschlecht eingeben, und der Rechner zeigt die Stufe nach allen sieben.`,
  resume: `Die Grenze zum Bluthochdruck liegt in sechs von ${K.num(n)} großen Leitlinien bei ${K.mmHg(esh('grade1').s!, esh('grade1').d!)} in der Praxis: bei der ESC 2024, der ESH 2023, der britischen NICE-Leitlinie NG136, der chinesischen Leitlinie 2024, der japanischen JSH 2025 und der WHO 2021. Nur die amerikanische AHA/ACC beginnt früher, mit Hypertonie Stadium 1 ab ${K.mmHg(acc('stage1').s!, acc('stage1').d!)}, und die AHA/ACC-Leitlinie 2025 hat diese Einteilung beibehalten. Uneinig sind sich die Fachgesellschaften vor allem unterhalb der Hypertonie: Was die ESH noch normal nennt, ist nach ESC 2024 bereits erhöht, und die Stufen tragen je nach Land andere Namen. Auch die Wege zur Diagnose unterscheiden sich: China verlangt Messungen an drei verschiedenen Tagen, die WHO an zwei, NICE eine Bestätigung durch Selbstmessung oder Langzeitblutdruckmessung. Für Patientinnen und Patienten in Deutschland, Österreich und der Schweiz sind die europäischen Leitlinien maßgeblich; der Vergleich zeigt, warum Zahlen aus anderen Ländern verwirren können.`,
  faqs: [
    { q: 'Nach welcher Blutdruck-Leitlinie richten sich Ärzte in Deutschland?', a: `Hausärzte und Internisten in Deutschland, Österreich und der Schweiz orientieren sich an den europäischen Leitlinien der ESH und der ESC. Beide setzen die Grenze zur Hypertonie in der Praxis bei ${K.mmHg(esh('grade1').s!, esh('grade1').d!)}. Die nationalen Fachgesellschaften übernehmen diese Werte weitgehend. Amerikanische Zahlen wie ${K.num(acc('stage1').s!)}/${K.num(acc('stage1').d!)} begegnen einem vor allem in übersetzten Ratgebern aus dem Internet.` },
    { q: `Ist ${K.num(acc('stage1').s!)} zu ${K.num(acc('stage1').d!)} schon Bluthochdruck?`, a: `Es kommt auf die Leitlinie an. Nach AHA/ACC ist ${K.mmHg(acc('stage1').s!, acc('stage1').d!)} ${K.classify('accaha', acc('stage1').s!, acc('stage1').d!).name}. Die ESH nennt denselben Wert ${K.classify('esh2023', acc('stage1').s!, acc('stage1').d!).name.toLowerCase()}, die ESC ${K.classify('esc2024', acc('stage1').s!, acc('stage1').d!).name.toLowerCase()}, NICE und WHO sehen ihn unter ihrer Hypertonie-Schwelle. Gleich bleibt überall der Rat, den Wert über mehrere Tage zu überprüfen.` },
    { q: 'Warum hat Japan eigene Grenzwerte für die Messung zu Hause?', a: `Die JSH 2025 hat als einzige der sieben Leitlinien eine vollständige Skala für die Selbstmessung, mit Stufen ab ${K.num(K.lo('jsh2019', 'highnormal', true).s!)} oben. In Japan ist die Heimmessung sehr verbreitet, und die Gesellschaft gewichtet sie stark. Die Grenze zur Hypertonie zu Hause liegt dort wie in Europa bei ${K.mmHg(K.lo('jsh2019', 'grade1', true).s!, K.lo('jsh2019', 'grade1', true).d!)}. Die JSH 2025 hat diese Grenzen aus dem Jahr 2019 unverändert übernommen.` },
    { q: 'Gelten die Grenzwerte auch für Menschen über 80?', a: `Ja. Keine der sieben Leitlinien verschiebt die Grenzen der Kategorien mit dem Alter: ${K.mmHg(esh('grade1').s!, esh('grade1').d!)} ist mit 35 und mit 85 Jahren dieselbe Stufe. Anders ist es beim Behandlungsziel. Bei sehr alten oder gebrechlichen Menschen erlauben die europäischen Leitlinien einen behutsameren Kurs, über den Ärztin und Patient gemeinsam entscheiden.` },
  ],
  body: (h) => {
    const lo = h.lo;
    const ex = { s: 135, d: 85 };
    return `
<h2>Warum es überhaupt mehrere Leitlinien gibt</h2>
<p>Eine Blutdruck-Leitlinie ist das Ergebnis einer Fachkommission, die Studien auswertet und daraus Empfehlungen ableitet. Die Studienlage ist weltweit dieselbe, die Schlussfolgerungen sind es nicht. Kommissionen gewichten unterschiedlich, wie viel Nutzen eine frühe Behandlung bringt, wie gut ein Gesundheitssystem zusätzliche Patientinnen und Patienten betreuen kann und welche Rolle die Heimmessung im Alltag spielt. Deshalb tragen identische Zahlen in Boston, Berlin, Peking und Tokio verschiedene Namen.</p>
<p>Der Rechner auf dieser Seite wendet ${h.num(h.GUIDELINE_IDS.length)} Leitlinien gleichzeitig auf Ihren Messwert an. Voreingestellt ist ${h.mmHg(ex.s, ex.d)}, ein Wert, bei dem die Meinungen besonders weit auseinandergehen.</p>
${h.mini('bp', { t: 'Ihr Wert nach allen sieben Leitlinien', p: ['s', 'd'], d: { s: 138, d: 86, age: 55 } })}
<h2>Die Übersicht: wo Hypertonie beginnt</h2>
${h.compareTable('Niedrigste Stufe, Beginn der Hypertonie und höchste Stufe je Leitlinie (Praxismessung, mmHg)')}
<p>Der Blick auf die mittlere Spalte zeigt die große Gemeinsamkeit: Fast alle setzen den Beginn der Hypertonie bei ${h.mmHg(lo('who2021', 'hypertension').s!, lo('who2021', 'hypertension').d!)}. Die Ausnahme bilden die USA mit ${h.mmHg(lo('accaha', 'stage1').s!, lo('accaha', 'stage1').d!)}. Unterschiede gibt es außerdem am oberen Ende, wo NICE und die AHA/ACC von schwerer Hypertonie sprechen, während ESH, China und Japan einen Grad 3 ab ${h.mmHg(lo('esh2023', 'grade3').s!, lo('esh2023', 'grade3').d!)} definieren.</p>
<h2>Die sieben Leitlinien im Einzelnen</h2>
<h3>Europa: ESC 2024 und ESH 2023</h3>
<p>Die beiden europäischen Gesellschaften haben zuletzt getrennte Leitlinien veröffentlicht. Die ESH 2023 behält sechs Stufen von optimal bis Grad 3 und weist die isolierte systolische Hypertonie gesondert aus. Die ESC 2024 fasst alles unterhalb der Hypertonie in zwei Gruppen zusammen und nennt Werte ab ${h.mmHg(lo('esc2024', 'elevated').s!, lo('esc2024', 'elevated').d!)} erhöht. Diese Stufe ist bei ihr mehr als ein Etikett: Bei erhöhtem Blutdruck und hohem Herz-Kreislauf-Risiko kann laut ESC eine Behandlung in Frage kommen.</p>
<h3>USA: AHA/ACC 2025</h3>
<p>Die amerikanischen Fachgesellschaften senkten die Schwelle zur Hypertonie schon 2017 auf ${h.mmHg(lo('accaha', 'stage1').s!, lo('accaha', 'stage1').d!)}. Die Leitlinie von 2025, die jene von 2017 ersetzt, hat die Kategorien übernommen, strebt bei Behandelten einen Wert unter ${h.mmHg(lo('accaha', 'stage1').s!, lo('accaha', 'stage1').d!)} an und spricht oberhalb von ${h.mmHg(lo('accaha', 'severe').s!, lo('accaha', 'severe').d!)} von schwerer Hypertonie.</p>
<h3>Vereinigtes Königreich: NICE NG136</h3>
<p>Die britische Leitlinie zählt in der Praxis ab ${h.mmHg(lo('nice', 'stage1').s!, lo('nice', 'stage1').d!)} als Stadium 1 und ab ${h.mmHg(lo('nice', 'stage2').s!, lo('nice', 'stage2').d!)} als Stadium 2. Ihre Besonderheit liegt im Weg zur Diagnose: Ein hoher Praxiswert wird mit Langzeitmessung oder Selbstmessung bestätigt, und dort gelten eigene, niedrigere Schwellen.</p>
<h3>China 2024 und Japan JSH 2025</h3>
<p>Die chinesische Leitlinie nennt alles von ${h.range('china2024', 'highnormal')} mmHg hochnormal, ein breites Band, das der europäischen ESC-Stufe erhöht ähnelt. Die Diagnose stellt sie bei ${h.mmHg(lo('china2024', 'grade1').s!, lo('china2024', 'grade1').d!)} an drei verschiedenen Tagen. Die japanische JSH 2025 unterscheidet hochnormal und erhöht unterhalb der Hypertonie und hat eine eigene Skala für die Heimmessung. Die Einteilung stammt von 2019; die Revision von 2025 hat sie beibehalten und setzt als Behandlungsziel in jedem Alter einen Wert unter ${h.mmHg(lo('accaha', 'stage1').s!, lo('accaha', 'stage1').d!)}.</p>
<h3>Weltgesundheitsorganisation: WHO 2021</h3>
<p>Die WHO kennt nur zwei Zustände: unter oder über ${h.mmHg(lo('who2021', 'hypertension').s!, lo('who2021', 'hypertension').d!)}, gemessen an zwei verschiedenen Tagen. Ihre Leitlinie richtet sich an Gesundheitssysteme weltweit und regelt vor allem die medikamentöse Behandlung. Bei bestehender Herz-Kreislauf-Erkrankung empfiehlt sie eine Behandlung schon ab einem oberen Wert von ${h.num(lo('accaha', 'stage1').s!)}.</p>
<h2>Zu Hause gelten tiefere Schwellen</h2>
<p>Alle Zahlen der Übersicht betreffen den Praxisblutdruck. Für die Selbstmessung nennen nur einige Leitlinien eigene Grenzen, und sie liegen niedriger, weil der Ruhewert im eigenen Wohnzimmer in der Regel unter dem Wert in der Sprechstunde liegt. Die AHA/ACC ist in dieser Liste nicht enthalten, weil ihre Heimschwellen hier nicht geprüft sind. Wer zu Hause misst und seine Werte mit der Praxistabelle vergleicht, schätzt sich also womöglich zu günstig ein.</p>
${h.homeTable('Schwellen für die Selbstmessung (Mittelwert mehrerer Tage, mmHg)')}
<h2>Ein Messwert, sieben Antworten</h2>
<p>Wie weit die Worte auseinanderliegen, zeigt der Wert ${h.mmHg(ex.s, ex.d)} im Vergleich. Er reicht von der Kategorie unterhalb jeder Schwelle bis zum Stadium 1 der Hypertonie.</p>
${h.readingTable(ex.s, ex.d, `${h.mmHg(ex.s, ex.d)} nach den sieben Leitlinien`)}
${h.box('Was der Vergleich nicht leistet', `<p>Eine Leitlinie ordnet einen Messwert ein; über eine Behandlung entscheidet sie erst zusammen mit dem Gesamtrisiko, also Alter, Diabetes, Nierenwerten, Cholesterin und Vorerkrankungen. Ihre Hausärztin kennt diese Faktoren, der Rechner nicht. Wie Bluthochdruck nach europäischer Lesart gestuft wird, erklärt die Seite ${h.a('high', 'Bluthochdruck: Werte und Stufen')}.</p>`)}
<p>Quellen: ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}; ${h.src('nice')}; ${h.src('china2024')}; ${h.src('jsh2019')}; ${h.src('who2021')}.</p>
`;
  },
});
