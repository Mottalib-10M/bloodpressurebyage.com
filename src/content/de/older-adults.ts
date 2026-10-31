import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const o = K.MEANS[2];
const esh = (k: string) => K.lo('esh2023', k);
const pv = K.P.prevalence.rows[2];
const OR = K.P.orthostatic;

export default definePage({
  slug: 'blutdruck-im-alter',
  nav: 'Blutdruck im Alter',
  card: 'Ab 60, 70 und 80: warum der obere Wert steigt, welche Grenzen gelten und wann die Ärztin vorsichtiger senkt.',
  title: 'Blutdruck im Alter 2026: Werte ab 60, 70 und 80 Jahren',
  description: `Blutdruck im Alter 2026: im Mittel ${K.num(o.m[0])}/${K.num(o.m[1])} bei Männern und ${K.num(o.f[0])}/${K.num(o.f[1])} bei Frauen ab ${K.num(o.from)} Jahren. Es gelten dieselben Grenzen wie mit 40, aber vorsichtigere Ziele.`,
  h1: 'Blutdruck im Alter: steigender oberer, sinkender unterer Wert',
  intro: 'Geben Sie Ihre Werte, Ihr Alter und Ihr Geschlecht ein: Der Rechner zeigt die Stufe nach sieben Leitlinien und den Durchschnitt Ihrer Altersgruppe.',
  resume: `Mit den Jahren steigt der obere Blutdruckwert, während der untere eher sinkt. In der US-Erhebung NHANES 2001–2008 lag der von Ärzten gemessene Mittelwert ab ${K.num(o.from)} Jahren bei ${K.mmHg(o.m[0], o.m[1])} für Männer und ${K.mmHg(o.f[0], o.f[1])} für Frauen. Eine neuere Auswertung (2021 bis 2023) zählte in dieser Altersgruppe ${K.pct(pv.all)} Menschen mit Bluthochdruck nach amerikanischer Definition. Trotzdem gibt es keinen eigenen Normalwert für Ältere: Alle sieben Leitlinien dieser Website verwenden für einen 75-Jährigen dieselben Stufen wie für einen 40-Jährigen, in Europa also Hypertonie ab ${K.mmHg(esh('grade1').s!, esh('grade1').d!)}. Unterschiedlich ist das Behandlungsziel. Bei rüstigen Älteren streben die europäischen Leitlinien ähnliche Werte an wie bei Jüngeren, bei sehr alten oder gebrechlichen Menschen ein individuelles Ziel, das Stürze und Schwindel vermeidet. Diese Abwägung trifft die Hausärztin gemeinsam mit Ihnen; Medikamente sollten nie ohne Rücksprache verändert werden.`,
  faqs: [
    { q: `Ist ein Blutdruck von ${K.num(150)} mit 80 Jahren noch normal?`, a: `Häufig ja, aber nicht normal im Sinne der Leitlinien. Ein oberer Wert von ${K.num(150)} ist nach ESH ${K.classify('esh2023', 150, 75).name}, auch mit 80 Jahren. Ob und wie stark er gesenkt wird, hängt von Gesundheit, Selbstständigkeit und Begleiterkrankungen ab. Bei gebrechlichen Menschen kann die Ärztin einen höheren Zielwert akzeptieren, um Schwindel und Stürze zu vermeiden.` },
    { q: 'Warum sinkt der untere Blutdruckwert im Alter?', a: `Die großen Arterien verlieren an Elastizität. In jungen Jahren dehnt sich die Aorta bei jedem Herzschlag und gibt den Druck in der Pause langsam ab, was den unteren Wert stützt. Ein steiferes Gefäß kann das weniger, deshalb fällt der Druck zwischen den Schlägen tiefer. In der NHANES-Erhebung lag der untere Mittelwert der Männer ab ${K.num(o.from)} bei ${K.num(o.m[1])}, niedriger als in der Lebensmitte.` },
    { q: 'Sollten ältere Menschen auch im Stehen messen?', a: `Ja, zumindest gelegentlich. Fällt der obere Wert innerhalb von ${K.num(OR.minutes)} Minuten nach dem Aufstehen um ${K.num(OR.s)} mmHg oder mehr, oder der untere um ${K.num(OR.d)} oder mehr, spricht man von orthostatischer Hypotonie. Sie ist im Alter und unter Blutdruckmitteln häufiger und erhöht das Sturzrisiko. Die europäischen Leitlinien raten, sie bei älteren Menschen gezielt zu prüfen.` },
    { q: 'Ist es gefährlich, den Blutdruck im Alter zu stark zu senken?', a: `Es kann problematisch werden, wenn der Druck so tief fällt, dass Schwindel, Benommenheit oder Stürze auftreten. Deshalb senken Ärztinnen bei älteren Menschen meist schrittweise und kontrollieren auch im Stehen. Ein Blutdruck, der früher bei ${K.mmHg(esh('grade2').s!, 90)} lag und nun deutlich niedriger ist, sollte besprochen werden, besonders bei neuer Müdigkeit oder Gangunsicherheit.` },
  ],
  body: (h) => {
    const e = (k: string) => h.lo('esh2023', k);
    const rows = h.MEANS.map((r, i) => [r.to === null ? `ab ${h.num(r.from)}` : `${h.num(r.from)} bis ${h.num(r.to)}`, `${h.num(r.m[0])}/${h.num(r.m[1])}`, `${h.num(r.f[0])}/${h.num(r.f[1])}`, h.pct(h.P.prevalence.rows[i].all)]);
    return `
<h2>Was sich in den Gefäßen verändert</h2>
<p>Die Aorta und die großen Arterien bestehen in jungen Jahren aus elastischem Gewebe, das jeden Herzschlag abfedert. Über Jahrzehnte lagern sich Kollagen und Kalk ein, die Wände werden steifer. Das Herz pumpt dann gegen ein starres Rohr: Der Druck schießt bei jedem Schlag höher und fällt in der Pause tiefer. So entsteht das typische Bild des Alters mit hohem oberem und normalem oder niedrigem unterem Wert, die isolierte systolische Hypertonie.</p>
<p>Ein Messwert von ${h.mmHg(156, 74)} etwa ist nach ESH 2023 ${h.classify('esh2023', 156, 74).name}, obwohl der untere Wert unauffällig ist. Die Leitlinien behandeln diese Form wie jede andere Hypertonie, denn das Risiko für Schlaganfall und Herzschwäche hängt im Alter vor allem am oberen Wert.</p>
${h.mini('bp', { t: 'Ihr Wert mit 60, 70 oder 80', p: ['s', 'd', 'age'], d: { s: 146, d: 76, age: 74, sex: 'f' } })}
<h2>Durchschnitt über die Lebensspanne</h2>
<p>Die Zahlen der NHANES-Erhebung zeigen den Verlauf in drei breiten Altersgruppen. Eigene Werte für 70- oder 80-Jährige gibt es in dieser Quelle nicht; die oberste Gruppe umfasst alle ab ${h.num(o.from)}. Wer im Netz Tabellen mit Durchschnittswerten für jedes Lebensjahrzehnt findet, sollte fragen, woher sie stammen: Meist fehlt jede Angabe. Auch die Zahlen hier stammen aus den USA, wo Ernährung und Gesundheitsversorgung sich von Mitteleuropa unterscheiden.</p>
${h.table(['Alter', 'Männer', 'Frauen', 'Anteil mit Hypertonie (US-Definition)'], rows, 'Mittelwerte nach NHANES 2001–2008 und Anteil mit Hypertonie nach NHANES 2021–2023, USA (mmHg)', ['l', 'r', 'r', 'r'])}
<p>Bemerkenswert ist, dass Frauen ab ${h.num(o.from)} beim oberen Wert über den Männern liegen, während sie in jüngeren Jahren deutlich darunter waren. Der untere Wert sinkt bei beiden Geschlechtern nach der Lebensmitte.</p>
<h2>Gleiche Grenzen, andere Ziele</h2>
<p>Früher galt ein höherer Blutdruck im Alter als notwendig, um die Organe zu versorgen. Große Studien haben gezeigt, dass auch über 80-Jährige von einer Behandlung profitieren, wenn sie gut vertragen wird. Die Grenzen der Kategorien verschieben sich deshalb nicht: Hochnormal beginnt bei ${h.mmHg(e('highnormal').s!, e('highnormal').d!)}, Hypertonie Grad 1 bei ${h.mmHg(e('grade1').s!, e('grade1').d!)}, Grad 2 bei ${h.mmHg(e('grade2').s!, e('grade2').d!)}.</p>
<p>Was sich ändert, ist die Frage, wie weit gesenkt wird. Die ESC 2024 empfiehlt für die meisten Behandelten einen oberen Wert im Bereich von ${h.num(h.lo('esc2024', 'elevated').s!)} bis ${h.num(h.lo('accaha', 'stage1').s! - 1)}, wenn er vertragen wird, und rät bei sehr alten oder gebrechlichen Menschen zu einem individuellen Vorgehen. Die britische NICE-Leitlinie nennt für Menschen ab 80 ein weniger strenges Praxisziel als für Jüngere. Die ACC/AHA strebt auch bei selbstständig lebenden Älteren einen Wert unter ${h.num(h.lo('accaha', 'stage1').s!)} an. Alle betonen, dass Gebrechlichkeit, Demenz, Stürze und die Lebenserwartung in die Entscheidung einfließen.</p>
<h3>Wenn der Blutdruck zu niedrig wird</h3>
<p>Mit dem Alter reagieren die Kreislaufreflexe langsamer. Fällt der Blutdruck beim Aufstehen um ${h.num(h.P.orthostatic.s)} mmHg oder mehr oben oder um ${h.num(h.P.orthostatic.d)} mmHg unten, binnen ${h.num(h.P.orthostatic.minutes)} Minuten, liegt eine orthostatische Hypotonie vor. Sie macht schwindlig, lässt Knie weich werden und kann zu Stürzen führen. Wer Blutdruckmittel nimmt und solche Beschwerden bemerkt, misst am besten einmal im Liegen und nach dem Aufstehen und nimmt die Werte mit in die Praxis. Mehr dazu auf der Seite ${h.a('low', 'niedriger Blutdruck')}.</p>
${h.mini('ortho', { t: 'Abfall beim Aufstehen prüfen', p: ['ls', 'ld', 'ss', 'sd'], d: { ls: 142, ld: 78, ss: 118, sd: 72 } })}
<h2>Andere Arzneimittel und der Blutdruck</h2>
<p>Im Alter kommen oft mehrere Medikamente zusammen, und einige davon beeinflussen den Blutdruck. Entzündungshemmende Schmerzmittel, die gegen Gelenkbeschwerden gern über längere Zeit genommen werden, können ihn anheben und die Wirkung von Blutdruckmitteln abschwächen. Auch abschwellende Nasensprays, manche Erkältungsmittel und Kortison zählen die Leitlinien zu den Substanzen, die den Wert treiben können. Umgekehrt senken Mittel gegen Prostatabeschwerden, Parkinson oder Depression ihn manchmal stärker als erwartet. Bringen Sie zum Termin eine vollständige Liste aller Präparate mit, auch der frei verkäuflichen; Ihre Ärztin oder die Apotheke prüft, ob etwas davon zu Ihren Messwerten passt.</p>
<h2>Messen im höheren Alter</h2>
<p>Die Selbstmessung funktioniert bis ins hohe Alter, wenn die Manschette passt und das Gerät einfach zu bedienen ist. Bei Vorhofflimmern, das im Alter häufiger wird, messen manche Geräte unzuverlässig; die Praxis kann dann mehrere Messungen mitteln. Angehörige können helfen, das Protokoll zu führen. Bei ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} oder mehr mit Brustschmerz, Atemnot, Lähmung, Verwirrtheit oder Sprachstörung gilt: sofort den Notruf 112 wählen. Welche Leitlinie was empfiehlt, zeigt die Seite ${h.a('guidelines', 'Grenzwerte im Vergleich')}.</p>
<p>Quellen: ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('accaha2017')}; ${h.src('nice')}; ${h.src('survey')}.</p>
`;
  },
});
