import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));
const cm = (s: number, d: number) => `${K.dec(s / 10)}/${K.dec(d / 10)}`;
const L = K.LOW;
const OR = K.P.orthostatic;

export default definePage({
  slug: 'tension-basse',
  nav: 'Tension basse',
  card: `Sous ${cm(L.s, L.d)}, une tension basse n’est pas une maladie en soi : ce sont les symptômes et la chute au lever qui comptent.`,
  title: `Tension basse 2026 : seuil de ${cm(L.s, L.d)}, symptômes et vertiges`,
  description: `Tension basse en 2026 : sous ${cm(L.s, L.d)} (${K.mmHg(L.s, L.d)}) selon le NHS, souvent sans gravité ; chute de ${K.num(OR.s)}/${K.num(OR.d)} au lever, malaise, signes qui doivent faire consulter.`,
  h1: 'Tension basse : un chiffre, mais surtout des symptômes',
  intro: 'Entrez votre tension, votre âge et votre sexe : le vérificateur dit si la mesure passe sous le repère de la tension basse.',
  resume: `On parle généralement de tension basse, ou hypotension, quand la mesure descend sous ${K.mmHg(L.s, L.d)}, soit « ${cm(L.s, L.d)} » : c’est le repère retenu par le service de santé britannique (NHS). Aucune des grandes recommandations sur l’hypertension n’en fait une catégorie, et pour cause : beaucoup de personnes en bonne santé, jeunes femmes minces, sportifs, adultes jeunes, vivent avec des chiffres de cet ordre sans le moindre trouble. Une tension basse sans symptôme n’appelle en général aucun traitement. Ce qui compte, ce sont les signes : vertiges, vision trouble, sensation de tête vide, malaise, chute, surtout en se levant. La forme la plus fréquente est l’hypotension orthostatique, définie par une baisse d’au moins ${K.num(OR.s)} mmHg de systolique ou ${K.num(OR.d)} mmHg de diastolique dans les ${K.num(OR.minutes)} minutes qui suivent le passage debout. Elle touche surtout les personnes âgées et celles qui prennent certains médicaments. Une chute brutale de tension par rapport à vos chiffres habituels, avec malaise ou confusion, nécessite un avis rapide.`,
  faqs: [
    { q: 'Une tension de 9/6, est-ce dangereux ?', a: `${K.mmHg(L.s, L.d)} se situe juste à la limite que le NHS retient pour parler de tension basse. Chez une personne qui se sent bien, ce n’est pas dangereux en soi et ne demande pas de traitement. Si vous avez des vertiges, des malaises, une fatigue inhabituelle, ou si ce chiffre est nettement plus bas que d’habitude, parlez-en à votre médecin, surtout si vous prenez un traitement pour la tension.` },
    { q: 'Que faire en cas de tension basse avec des vertiges ?', a: `Asseyez-vous ou allongez-vous tout de suite, jambes surélevées si possible, pour éviter la chute, et relevez-vous lentement. Buvez de l’eau s’il fait chaud ou si vous avez peu bu. Si les vertiges reviennent, signalez-les à votre médecin. Un malaise avec perte de connaissance, douleur thoracique ou confusion justifie d’appeler le 15 ou le 112.` },
    { q: 'Hypotension orthostatique : à quoi la reconnaître ?', a: `À une baisse d’au moins ${K.num(OR.s)} mmHg de systolique ou ${K.num(OR.d)} mmHg de diastolique dans les ${K.num(OR.minutes)} minutes qui suivent le lever, après cinq minutes allongé. On la ressent souvent comme un voile noir, une tête qui tourne ou des jambes qui flanchent en se levant du lit ou d’une chaise. Elle se confirme par une mesure couchée puis debout, faite par un soignant ou à la maison.` },
  ],
  body: (h) => {
    const c = (s: number, d: number) => `${h.dec(s / 10)}/${h.dec(d / 10)}`;
    return `
<h2>La tension basse : un repère, pas une maladie</h2>
<p>Le chiffre de ${c(h.LOW.s, h.LOW.d)} n’est pas une frontière médicale comme ${c(h.lo('esh2023', 'grade1').s!, h.lo('esh2023', 'grade1').d!)} pour l’hypertension. C’est un repère pratique, que le NHS britannique emploie pour dire qu’une tension est basse. Les recommandations européennes et américaines, centrées sur le risque cardiovasculaire, n’ont pas de catégorie « tension basse » : pour elles, une tension de ${c(100, 65)} est simplement optimale ou normale. Une tension basse peut même être le signe d’un cœur et de vaisseaux en bonne forme.</p>
${h.mini('bp', { t: 'Votre tension est-elle sous le repère de la tension basse ?', p: ['s', 'd'], d: { s: 92, d: 58, age: 28, sex: 'f' } })}
<p>La médecine s’intéresse donc moins au chiffre qu’à ce qu’il provoque. Une personne à ${c(88, 56)} qui court son footing sans gêne ne relève d’aucune prise en charge. Une personne à ${c(105, 65)} qui tombe en se levant, parce que sa tension habituelle est de ${c(145, 85)}, a un vrai problème de tension basse.</p>
<h2>Les signes qui comptent</h2>
<p>Les symptômes viennent d’un cerveau momentanément moins bien irrigué : tête qui tourne, sensation de flottement, vision floue ou voile noir, bourdonnements d’oreilles, sueurs, nausée, jambes molles, parfois perte de connaissance brève. Ils surviennent typiquement en se levant, après un long moment debout immobile, dans une pièce chaude, après un repas copieux ou un bain chaud. La fatigue seule, sans aucun de ces signes, est rarement due à la tension.</p>
<p>Le malaise dit vagal en est une forme fréquente chez l’adulte jeune : chaleur, foule, émotion, prise de sang, puis pâleur et perte de connaissance de quelques secondes. Il est le plus souvent bénin, mais un premier malaise, un malaise à l’effort ou des malaises répétés méritent un avis médical.</p>
<h2>L’hypotension orthostatique, au lever</h2>
<p>En passant de la position couchée ou assise à la position debout, le sang descend vers les jambes. Normalement, les vaisseaux se resserrent et le cœur accélère en quelques secondes pour compenser. Quand ce réflexe est lent, la tension chute. La définition internationale est précise : une baisse d’au moins ${h.num(h.P.orthostatic.s)} mmHg de systolique ou ${h.num(h.P.orthostatic.d)} mmHg de diastolique dans les ${h.num(h.P.orthostatic.minutes)} minutes qui suivent le lever.</p>
${h.mini('ortho', { t: 'Calculez votre baisse de tension en vous levant', p: ['ls', 'ld', 'ss', 'sd'], d: { ls: 124, ld: 78, ss: 100, sd: 70 } })}
<p>Pour faire le test, restez allongé cinq minutes, mesurez, levez-vous, puis mesurez à une et à trois minutes, en restant près d’un appui. Si vous avez déjà fait un malaise au lever, faites-le avec quelqu’un à côté. La baisse est plus fréquente avec l’âge, le diabète, la maladie de Parkinson, la déshydratation, et sous plusieurs traitements, dont ceux de l’hypertension, de la prostate ou certains antidépresseurs. La page sur les ${h.a('older-adults', 'personnes âgées')} explique pourquoi elle fait tomber.</p>
<h2>Les causes passagères</h2>
<p>La tension baisse temporairement quand le volume de sang diminue ou que les vaisseaux se dilatent : forte chaleur, gastro-entérite, fièvre, manque de boisson, saignement, début de grossesse, alcool, long alitement. Dans ces situations, une personne traitée pour l’hypertension peut voir sa tension descendre plus que prévu. C’est une raison d’appeler le médecin ou le pharmacien pour revoir le traitement, jamais de l’arrêter seul.</p>
<p>Plus rarement, une tension basse traduit une maladie : trouble du rythme cardiaque, maladie des glandes surrénales, infection grave. Ces situations s’accompagnent d’autres signes, et la mesure n’est qu’un indice parmi d’autres pour le médecin.</p>
<h2>Au quotidien, des gestes simples</h2>
<p>Quand la tension basse donne des symptômes sans maladie sous-jacente, les médecins commencent souvent par des conseils de bon sens : se lever en deux temps, en s’asseyant d’abord au bord du lit, bouger les pieds et contracter les mollets avant de se mettre debout, boire régulièrement, surtout l’été, éviter de rester longtemps immobile debout. D’autres mesures, comme des bas de contention ou l’ajustement d’un traitement, se discutent avec le médecin, qui connaît vos autres problèmes de santé.</p>
${h.box('Quand appeler les urgences', `<p>Tension basse avec perte de connaissance qui ne se dissipe pas en une minute, douleur thoracique, essoufflement, confusion, peau froide et marbrée, ou saignement abondant : appelez le 15 ou le 112. Une chute de tension brutale chez une personne fiévreuse et très fatiguée justifie aussi un appel.</p>`)}
<p>Pendant la grossesse, une tension plus basse au premier et au deuxième trimestre est habituelle ; la page ${h.a('pregnancy', 'tension et grossesse')} décrit ce qui doit, au contraire, inquiéter. Pour situer votre mesure dans l’échelle complète, voyez la page ${h.a('normal', 'tension artérielle normale')} et la ${h.a('readings', 'lecture des deux chiffres')}.</p>
<p>Sources : ${h.src('nhs-low')} ; ${h.src('ortho-consensus')} ; ${h.src('esc2024')}.</p>
`;
  },
});
