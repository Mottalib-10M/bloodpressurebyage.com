import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('de', (a, b, c, d) => table(a, b, c, d, 'de'));
const L = K.LOW;
const OR = K.P.orthostatic;

export default definePage({
  slug: 'niedriger-blutdruck',
  nav: 'Niedriger Blutdruck',
  card: 'Ab wann der Blutdruck als zu niedrig gilt, welche Beschwerden zählen und was der Schellong-Test zeigt.',
  title: 'Niedriger Blutdruck 2026: Werte, Beschwerden, Schellong-Test',
  description: `Niedriger Blutdruck 2026: unter ${K.num(L.s)}/${K.num(L.d)} mmHg spricht man von Hypotonie. Wann das harmlos ist, welche Beschwerden zählen, was ein Abfall beim Aufstehen bedeutet.`,
  h1: 'Niedriger Blutdruck: meist harmlos, manchmal ein Warnzeichen',
  intro: 'Geben Sie Ihre beiden Werte, Alter und Geschlecht ein: Der Rechner zeigt, ob der Wert unter der Grenze für niedrigen Blutdruck liegt und wie ihn die Leitlinien einordnen.',
  resume: `Als niedriger Blutdruck oder Hypotonie gilt nach dem britischen Gesundheitsdienst NHS ein Wert unter ${K.mmHg(L.s, L.d)}. Viele gesunde Menschen leben mit solchen Werten, besonders junge, schlanke Frauen und Ausdauersportler, und haben keinerlei Beschwerden. Dann ist ein niedriger Blutdruck keine Krankheit und muss nicht behandelt werden; auf lange Sicht ist er für Herz und Gefäße sogar eher günstig. Wichtig wird er, wenn er Beschwerden macht: Schwindel, Schwarzwerden vor Augen, Übelkeit, verschwommenes Sehen oder Ohnmacht. Eine besondere Form ist die orthostatische Hypotonie. Nach einer internationalen Konsenserklärung liegt sie vor, wenn der obere Wert innerhalb von ${K.num(OR.minutes)} Minuten nach dem Aufstehen um mindestens ${K.num(OR.s)} mmHg fällt oder der untere um mindestens ${K.num(OR.d)} mmHg. In Deutschland wird das häufig mit dem Schellong-Test geprüft. Plötzlicher Abfall gegenüber den gewohnten Werten, wiederholte Ohnmacht oder Stürze gehören ärztlich abgeklärt, ebenso niedrige Werte zusammen mit Fieber, Blutverlust oder Brustschmerz.`,
  faqs: [
    { q: `Ist ein Blutdruck von ${K.num(L.s - 5)} zu ${K.num(L.d - 5)} gefährlich?`, a: `Ohne Beschwerden meist nicht. Der Wert liegt unter der NHS-Grenze von ${K.mmHg(L.s, L.d)}, ist aber bei vielen gesunden Menschen normal. Achten Sie darauf, ob Schwindel, Benommenheit oder Ohnmacht auftreten. Ist der Wert plötzlich deutlich niedriger als sonst, etwa nach Durchfall, Blutverlust oder einer neuen Tablette, sollte die Hausärztin das zeitnah prüfen.` },
    { q: 'Was ist ein Schellong-Test?', a: `Ein einfacher Kreislauftest im Liegen und Stehen. Nach einigen Minuten Ruhe im Liegen werden Blutdruck und Puls gemessen, dann steht man auf, und es wird über mehrere Minuten weiter gemessen. Fällt der obere Wert um mindestens ${K.num(OR.s)} oder der untere um mindestens ${K.num(OR.d)} mmHg innerhalb von ${K.num(OR.minutes)} Minuten, spricht das für eine orthostatische Hypotonie. Der Puls hilft, die Ursache einzugrenzen.` },
    { q: 'Was hilft schnell bei niedrigem Blutdruck und Schwindel?', a: `Hinsetzen oder hinlegen und die Beine hochlegen, damit man nicht stürzt. Danach hilft es vielen, ein bis zwei Gläser Wasser zu trinken und langsam wieder aufzustehen. Im Alltag beugen ausreichendes Trinken, kein abruptes Aufstehen und Muskelanspannung der Beine vor dem Aufstehen vor. Kehrt der Schwindel oft wieder, sollte die Ursache in der Praxis geklärt werden.` },
    { q: 'Können Blutdrucksenker den Blutdruck zu niedrig machen?', a: `Ja, besonders zu Beginn einer Behandlung, nach einer Dosisänderung, bei Hitze oder bei Flüssigkeitsverlust durch Durchfall. Typisch ist Schwindel beim Aufstehen. Setzen Sie das Medikament nicht selbst ab, sondern messen Sie im Sitzen und im Stehen und rufen Sie die Praxis an. Häufig genügt es, die Dosis oder die Uhrzeit der Einnahme anzupassen.` },
  ],
  body: (h) => {
    const o = h.P.orthostatic;
    return `
<h2>Wo niedrig beginnt</h2>
<p>Anders als beim Bluthochdruck gibt es für niedrigen Blutdruck keine Stufen in den großen Leitlinien. Die Grenze von ${h.mmHg(h.LOW.s, h.LOW.d)}, die der NHS nennt, ist eine Orientierung, kein Diagnosekriterium. Ein oberer Wert unter ${h.num(h.LOW.s)} oder ein unterer unter ${h.num(h.LOW.d)} reicht, damit eine Messung als niedrig gilt. Ob daraus ein Problem wird, entscheidet nicht die Zahl, sondern wie es Ihnen damit geht.</p>
<p>Die europäischen Leitlinien befassen sich mit niedrigem Blutdruck vor allem dort, wo er durch Medikamente oder durch eine gestörte Kreislaufregulation entsteht. Eine konstitutionelle Hypotonie, also ein von Natur aus niedriger Wert bei sonst gesunden Menschen, gilt nicht als behandlungsbedürftig.</p>
${h.mini('bp', { t: 'Ist Ihr Wert niedrig?', p: ['s', 'd'], d: { s: 92, d: 58, age: 28, sex: 'f' } })}
<h2>Beschwerden, die zählen</h2>
<p>Typisch sind Schwindel oder Benommenheit beim Aufstehen, ein kurzes Schwarzwerden vor Augen, Herzklopfen, Übelkeit, kalte Hände und Füße oder Müdigkeit am Morgen. Manche Menschen werden kurz bewusstlos, meist nach langem Stehen in der Wärme, etwa im Konzert oder im vollen Zug. Solche Reflexohnmachten sind bei Jugendlichen und jungen Erwachsenen häufig und meist harmlos, sollten aber beim ersten Mal ärztlich angesehen werden.</p>
<p>Ernster sind Ohnmachten bei körperlicher Anstrengung, im Liegen oder mit Brustschmerz und Herzrasen. Dann muss das Herz untersucht werden. Ein sehr niedriger Blutdruck zusammen mit Fieber, Verwirrtheit, starkem Blutverlust oder kalter, fleckiger Haut kann auf einen Schock hindeuten: Hier ist der Notruf 112 richtig.</p>
<h2>Abfall beim Aufstehen: orthostatische Hypotonie</h2>
<p>Beim Aufstehen sackt ein Teil des Blutes in die Beine. Gesunde Gefäße ziehen sich in Sekunden zusammen, und das Herz schlägt etwas schneller. Gelingt das nicht, fällt der Druck. Die Konsenserklärung von 2011 legt fest: Ein Abfall um mindestens ${h.num(o.s)} mmHg oben oder ${h.num(o.d)} mmHg unten innerhalb von ${h.num(o.minutes)} Minuten ist eine orthostatische Hypotonie. Die ESC 2024 rät, bei der Erstuntersuchung und bei Älteren gezielt im Stehen nachzumessen.</p>
${h.mini('ortho', { t: 'Abfall im Stehen berechnen', p: ['ls', 'ld', 'ss', 'sd'], d: { ls: 124, ld: 78, ss: 100, sd: 70 } })}
<h3>Der Schellong-Test</h3>
<p>In deutschen und österreichischen Praxen heißt der Stehtest oft nach dem Internisten Fritz Schellong. Man liegt einige Minuten, wird gemessen, steht auf und wird über mehrere Minuten weiter gemessen. Steigt der Puls dabei stark, ohne dass der Blutdruck fällt, kann ein anderes Bild dahinterstecken, das die Praxis weiter abklärt. Eine verwandte Untersuchung ist die Kipptischuntersuchung in der Klinik.</p>
<h2>Häufige Ursachen</h2>
<p>Zu wenig getrunken, Hitze, langes Stehen, ein üppiges Mittagessen, Alkohol am Abend: Die meisten Episoden haben einen alltäglichen Auslöser. Medikamente sind die zweite große Gruppe, vor allem Blutdrucksenker, Wassertabletten, Mittel gegen Prostatabeschwerden und manche Antidepressiva. In der Schwangerschaft sinkt der Blutdruck im zweiten Drittel natürlicherweise ab, mehr dazu auf der Seite ${h.a('pregnancy', 'Blutdruck in der Schwangerschaft')}. Seltener stecken Herzrhythmusstörungen, Nervenerkrankungen wie die Parkinson-Krankheit, eine Unterfunktion der Nebenniere oder Blutarmut dahinter.</p>
<h3>Schwindel nach dem Essen</h3>
<p>Nach einer großen Mahlzeit fließt viel Blut in den Verdauungstrakt. Bei manchen, vor allem älteren Menschen, sinkt der Blutdruck dann innerhalb der ersten Stunde deutlich ab, und sie werden müde oder schwindlig. Kleinere Portionen, weniger schnell verfügbare Kohlenhydrate und ein Glas Wasser vor dem Essen helfen oft. Wer nach dem Essen stürzt oder fast ohnmächtig wird, sollte das ärztlich besprechen.</p>
<h2>Wann zur Ärztin, wann nicht</h2>
<p>Ein niedriger Wert, der bei einer Routinemessung auffällt, ohne dass Sie sich schlecht fühlen, ist kein Grund für einen eigenen Termin; erwähnen Sie ihn beim nächsten Besuch. Einen Termin in den nächsten Tagen sollten Sie vereinbaren, wenn Schwindel beim Aufstehen regelmäßig vorkommt, wenn Sie neue Medikamente nehmen und sich seitdem benommen fühlen oder wenn Sie einmal ohnmächtig geworden sind. Sofort Hilfe holen sollten Sie bei Ohnmacht mit Verletzung, Brustschmerz oder Atemnot.</p>
${h.box('Was im Alltag hilft', `<p>Ausreichend trinken, besonders bei Hitze. Morgens erst auf der Bettkante sitzen, die Waden anspannen, dann aufstehen. Langes Stehen meiden oder die Beine dabei bewegen. Manche Menschen empfinden Wechselduschen oder Kompressionsstrümpfe als hilfreich. Ob mehr Salz sinnvoll ist, klären Sie mit der Ärztin, denn bei Herz- oder Nierenerkrankungen kann das schaden.</p>`)}
<p>Wie niedriger Blutdruck im höheren Alter mit Stürzen zusammenhängt, beschreibt die Seite ${h.a('older-adults', 'Blutdruck im Alter')}; wo der Normalbereich liegt, die Seite ${h.a('normal', 'normaler Blutdruck')}.</p>
<p>Quellen: ${h.src('nhs-low')}; ${h.src('ortho-consensus')}; ${h.src('esc2024')}.</p>
`;
  },
});
