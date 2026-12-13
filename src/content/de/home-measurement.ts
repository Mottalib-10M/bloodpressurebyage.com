import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const HP = K.P.homeProtocol;
const home = K.lo('esc2024', 'hypertension', true);

export default definePage({
  slug: 'blutdruck-richtig-messen',
  nav: 'Blutdruck richtig messen',
  card: 'Selbstmessung nach europäischer Leitlinie: Haltung, Manschette, Uhrzeit und wie man den Mittelwert bildet.',
  title: `Blutdruck richtig messen 2026: Selbstmessung über ${K.num(HP.days.max)} Tage`,
  description: `Blutdruck richtig messen 2026: ${K.num(HP.restMinutes)} Minuten Ruhe, Oberarm auf Herzhöhe, morgens und abends je ${K.num(HP.perSession)} Messungen, ${K.num(HP.days.min)} bis ${K.num(HP.days.max)} Tage. Heimgrenze ${K.num(home.s!)}/${K.num(home.d!)} statt Praxiswert.`,
  h1: 'Blutdruck richtig messen: die Selbstmessung Schritt für Schritt',
  intro: `Den Blutdruck richtig messen heißt: in Ruhe, morgens und abends, mehrere Tage. Tragen Sie hier beide Mittelwerte ein, der Rechner vergleicht sie mit den Heimgrenzen.`,
  resume: `Für eine aussagekräftige Selbstmessung empfiehlt die Europäische Gesellschaft für Kardiologie (ESC 2024) ein festes Schema: morgens vor dem Frühstück und vor der Einnahme von Medikamenten sowie abends, jeweils ${K.num(HP.perSession)} Messungen im Abstand von ${K.num(HP.gapMinutes[0])} bis ${K.num(HP.gapMinutes[1])} Minuten, an ${K.num(HP.days.min)} bis ${K.num(HP.days.max)} aufeinanderfolgenden Tagen. Vor jeder Messung sitzen Sie ${K.num(HP.restMinutes)} Minuten ruhig, den Rücken angelehnt, die Füße flach auf dem Boden, den Oberarm mit der Manschette auf Herzhöhe. In den ${K.num(HP.avoidMinutes)} Minuten davor sind Kaffee, Rauchen und körperliche Anstrengung tabu. Aus allen Werten außer denen des ersten Tages wird der Mittelwert gebildet. Er wird nicht mit den Praxisgrenzen verglichen, sondern mit den niedrigeren Heimgrenzen: Ab einem Mittel von ${K.mmHg(home.s!, home.d!)} sprechen ESC, ESH, NICE und die chinesische Leitlinie von Hypertonie. Ein Messprotokoll mit Datum, Uhrzeit und beiden Werten ist die beste Grundlage für das nächste Gespräch in der Hausarztpraxis.`,
  faqs: [
    { q: 'Ist ein Blutdruckmessgerät für das Handgelenk genauso gut wie eines für den Oberarm?', a: `Die Leitlinien bevorzugen Geräte für den Oberarm, weil sie weniger anfällig für Fehler durch die Haltung sind. Am Handgelenk muss das Gerät exakt auf Herzhöhe gehalten werden, sonst weicht der Wert ab. Bei sehr kräftigen Oberarmen, für die keine passende Manschette erhältlich ist, kann ein Handgelenksgerät eine Lösung sein. Fragen Sie in der Apotheke oder Praxis nach einem klinisch geprüften Gerät.` },
    { q: 'Warum zählt der erste Tag der Selbstmessung nicht?', a: `Am ersten Tag sind die Werte oft höher, weil die Handgriffe neu sind und eine gewisse Anspannung mitmisst. Die ESC rät deshalb, diesen Tag beim Mittelwert wegzulassen. Bei ${K.num(HP.days.max)} Messtagen mit je ${K.num(HP.perSession)} Werten morgens und abends bleiben genug Messungen, um einen verlässlichen Durchschnitt zu bilden, den die Ärztin mit der Heimgrenze von ${K.mmHg(home.s!, home.d!)} vergleicht.` },
    { q: 'Wann ist eine Langzeitblutdruckmessung besser als die Selbstmessung?', a: `Die Langzeitblutdruckmessung über 24 Stunden erfasst auch den Blutdruck im Schlaf und bei Alltagsbelastung. Sie ist sinnvoll, wenn Praxis- und Heimwerte nicht zusammenpassen, wenn eine nächtliche Hypertonie vermutet wird oder wenn jemand sich mit dem Messen zu Hause schwertut. Die britische NICE-Leitlinie nutzt sie bevorzugt zur Bestätigung einer Diagnose. Ihre Praxis entscheidet, welches Verfahren passt.` },
    { q: 'Darf man direkt nach dem Aufstehen Blutdruck messen?', a: `Ja, aber nicht in der ersten Minute. Gehen Sie zur Toilette, setzen Sie sich dann hin und warten Sie ${K.num(HP.restMinutes)} Minuten, bevor Sie messen. Frühstück, Kaffee und die Morgenmedikamente kommen erst danach. Auf diese Weise sind die Morgenwerte von Tag zu Tag vergleichbar, und genau diese Vergleichbarkeit braucht die Ärztin, um die Selbstmessung zu bewerten.` },
  ],
  body: (h) => {
    const p = h.P.homeProtocol;
    return `
<h2>Warum die Messung zu Hause so viel zählt</h2>
<p>In der Sprechstunde wird der Blutdruck meist nur ein- oder zweimal gemessen, oft nach Wartezimmer, Parkplatzsuche und Treppe. Zu Hause lässt sich ein Mittelwert aus zwanzig und mehr Messungen bilden, unter ruhigen und gleichbleibenden Bedingungen. Die europäischen Leitlinien halten diesen Wert deshalb für aussagekräftiger als einen einzelnen Praxiswert und nutzen ihn, um einen Weißkittel-Effekt oder eine maskierte Hypertonie aufzudecken.</p>
<p>Damit die Selbstmessung diesen Wert hat, muss sie nach festen Regeln ablaufen. Ein Gerät, das an einem Tag nach dem Sport und am nächsten nach dem Mittagsschlaf benutzt wird, liefert Zahlen, aber keinen brauchbaren Durchschnitt.</p>
${h.mini('home', { t: 'Mittelwert Ihrer Selbstmessung', p: ['ms', 'md', 'es', 'ed'], d: { ms: 136, md: 86, es: 130, ed: 82 } })}
<h2>Vor dem Messen: so wird der Blutdruck richtig</h2>
<p>Verzichten Sie in den ${h.num(p.avoidMinutes)} Minuten vor der Messung auf Kaffee, schwarzen Tee, Zigaretten und Sport. Gehen Sie vorher zur Toilette, denn eine volle Blase hebt den Wert. Setzen Sie sich an einen Tisch, lehnen Sie den Rücken an, stellen Sie beide Füße flach auf den Boden und schlagen Sie die Beine nicht übereinander. Dann ${h.num(p.restMinutes)} Minuten ruhig sitzen, ohne Telefon, Fernseher oder Gespräch.</p>
<h3>Die Manschette</h3>
<p>Die Manschette liegt auf der nackten Haut, nicht über einem hochgekrempelten Ärmel, und ihr unterer Rand sitzt etwa zwei Fingerbreit über der Ellenbeuge. Der Arm ruht entspannt auf dem Tisch, sodass die Manschette auf Höhe des Herzens liegt. Eine zu kleine Manschette ergibt zu hohe Werte, eine zu große zu niedrige. Auf jeder Manschette steht der Armumfang, für den sie gedacht ist; messen Sie im Zweifel mit dem Maßband nach.</p>
<h2>Das Messschema der ESC</h2>
<p>Gemessen wird zweimal täglich: morgens nach dem Aufstehen, vor Frühstück und Medikamenten, und abends vor dem Schlafengehen. Bei jeder Sitzung ${h.num(p.perSession)} Messungen im Abstand von ${h.num(p.gapMinutes[0])} bis ${h.num(p.gapMinutes[1])} Minuten. Das Schema läuft ${h.num(p.days.min)} bis ${h.num(p.days.max)} Tage am Stück, idealerweise in einer gewöhnlichen Woche, nicht im Urlaub und nicht während einer Erkältung. Die US-Gesundheitsbehörde CDC beschreibt dieselbe Vorbereitung und rät ebenfalls, jeden Wert sofort aufzuschreiben.</p>
${h.table(['Zeitpunkt', 'Messungen', 'Was notieren'], [['Morgens, vor Frühstück und Medikamenten', `${h.num(p.perSession)} im Abstand von ${h.num(p.gapMinutes[0])} bis ${h.num(p.gapMinutes[1])} Minuten`, 'Datum, Uhrzeit, oberer und unterer Wert, Puls'], ['Abends, vor dem Schlafengehen', `${h.num(p.perSession)} im Abstand von ${h.num(p.gapMinutes[0])} bis ${h.num(p.gapMinutes[1])} Minuten`, 'dazu Besonderheiten: Stress, Alkohol, wenig Schlaf']], `Messprotokoll nach ESC 2024, ${h.num(p.days.min)} bis ${h.num(p.days.max)} Tage`, ['l', 'l', 'l'])}
<h3>Der Mittelwert</h3>
<p>Streichen Sie den ersten Tag und bilden Sie aus allen übrigen Werten getrennt den Durchschnitt des oberen und des unteren Werts. Viele Geräte erledigen das per Speicherfunktion oder App. Diesen Mittelwert vergleicht Ihre Ärztin mit den Heimgrenzen, nicht mit der Praxistabelle.</p>
<h2>Fünf Fehler, die den Wert verfälschen</h2>
<p>Der häufigste Fehler ist das Reden während der Messung: Schon ein kurzes Gespräch hebt den Wert spürbar. Ebenso oft hängt der Arm frei herunter, statt auf dem Tisch zu liegen, und die Manschette sitzt dadurch unter Herzhöhe, was den Wert nach oben treibt. Drittens wird zu schnell nachgemessen, ohne die Pause von ${h.num(p.gapMinutes[0])} bis ${h.num(p.gapMinutes[1])} Minuten, sodass sich das Gefäß nicht erholt. Viertens messen manche nur dann, wenn sie sich schlecht fühlen; ein solches Protokoll zeigt Ausnahmen statt des Alltags. Und schließlich wird der höchste oder niedrigste Wert notiert, der gerade passt, statt jeder einzelne Wert. Ein ehrliches Protokoll mit allen Zahlen nützt der Ärztin mehr als ein geschöntes.</p>
<h3>Welches Gerät?</h3>
<p>Ein vollautomatisches Oberarmgerät, das in einer unabhängigen Prüfung validiert wurde, ist für die meisten Menschen die beste Wahl. Lassen Sie es beim ersten Praxisbesuch neben dem Praxisgerät laufen: Weichen die Werte deutlich voneinander ab, stimmt etwas mit Gerät oder Technik nicht.</p>
<h2>Heimgrenzen: niedriger als in der Praxis</h2>
<p>Ein Mittelwert ab ${h.mmHg(h.lo('esc2024', 'hypertension', true).s!, h.lo('esc2024', 'hypertension', true).d!)} gilt bei ESC, ESH, NICE und China als Hypertonie, obwohl die Praxisgrenze bei ${h.mmHg(h.lo('esc2024', 'hypertension').s!, h.lo('esc2024', 'hypertension').d!)} liegt. Die japanische JSH 2025 hat eine eigene, feinere Skala für zu Hause. Die AHA/ACC nennt ebenfalls Heimwerte; sie sind hier aber nicht geprüft und fehlen deshalb in der Tabelle.</p>
${h.homeTable('Grenzen für die Selbstmessung nach Leitlinie (mmHg)')}
${h.box('Sofort handeln', `<p>Messen Sie ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} oder mehr, setzen Sie sich ${h.num(p.restMinutes)} Minuten ruhig hin und messen Sie erneut. Bleibt der Wert ohne Beschwerden so hoch, rufen Sie noch am selben Tag in der Arztpraxis an. Kommen Brustschmerz, Atemnot, Schwäche, Seh- oder Sprachstörungen hinzu, wählen Sie sofort den Notruf 112.</p>`)}
<p>Wie die beiden Zahlen auf dem Display zu lesen sind, erklärt die Seite ${h.a('readings', 'Blutdruckwerte verstehen')}; wie die Leitlinien den Wert einordnen, die Seite ${h.a('guidelines', 'Grenzwerte im Vergleich')}.</p>
<p>Quellen: ${h.src('esc2024')}; ${h.src('cdc-measure')}; ${h.src('nice')}; ${h.src('jsh2019')}; ${h.src('china2024')}.</p>
`;
  },
});
