import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));
const cm = (s: number, d: number) => `${K.dec(s / 10)}/${K.dec(d / 10)}`;
const e = (k: string) => K.lo('esh2023', k);
const U = K.P.urgent;
const PR = K.P.prevalence;

export default definePage({
  slug: 'hypertension-arterielle',
  nav: 'Hypertension',
  card: 'Tension trop haute : grades 1, 2 et 3, confirmation du diagnostic, et le seuil où il faut appeler les urgences.',
  title: 'Hypertension artérielle 2026 : grades, seuils et urgence',
  description: `Hypertension artérielle en 2026 : grade 1 dès ${cm(e('grade1').s!, e('grade1').d!)}, grade 2 dès ${cm(e('grade2').s!, e('grade2').d!)}, grade 3 dès ${cm(e('grade3').s!, e('grade3').d!)}, diagnostic sur mesures répétées, et quand appeler le 15 ou le 112.`,
  h1: 'Hypertension artérielle : quand la tension est trop haute',
  intro: `L’hypertension artérielle se lit en grades ou en stades : saisissez une mesure, le vérificateur donne celui de chaque recommandation.`,
  resume: `On parle d’hypertension artérielle, ou HTA, quand la tension mesurée au cabinet atteint ${K.mmHg(e('grade1').s!, e('grade1').d!)}, soit « ${cm(e('grade1').s!, e('grade1').d!)} », de façon répétée, pour l’ESC, l’ESH, NICE, la Chine, le Japon et l’OMS ; l’AHA/ACC américaine fixe la barre plus bas, à ${K.mmHg(K.lo('accaha', 'stage1').s!, K.lo('accaha', 'stage1').d!)}. L’ESH découpe ensuite trois grades : ${K.range('esh2023', 'grade1')} mmHg pour le grade 1, ${K.range('esh2023', 'grade2')} pour le grade 2, ${K.range('esh2023', 'grade3')} pour le grade 3. À domicile, le seuil descend à ${cm(K.lo('esh2023', 'grade1', true).s!, K.lo('esh2023', 'grade1', true).d!)}. Un seul chiffre au-dessus suffit, systolique ou diastolique. Le diagnostic ne repose jamais sur une mesure : l’OMS demande deux jours différents, la recommandation chinoise trois, NICE une confirmation par automesure ou MAPA. L’hypertension ne donne le plus souvent aucun symptôme, ce qui explique qu’aux États-Unis seuls ${K.pct(PR.aware)} des adultes concernés le savaient en 2021–2023. Au-delà de ${cm(U.s, U.d)} avec douleur thoracique, essoufflement, faiblesse, trouble de la vue ou de la parole, il faut appeler le 15 ou le 112 sans attendre.`,
  faqs: [
    { q: 'À quel chiffre de tension faut-il appeler le 15 ?', a: `Une tension de ${K.mmHg(U.s, U.d)} ou plus, « ${cm(U.s, U.d)} », accompagnée d’une douleur dans la poitrine, d’un essoufflement, d’une faiblesse ou d’un engourdissement d’un côté, d’un trouble de la vue ou de la parole, impose d’appeler le 15 ou le 112. Sans aucun symptôme, reposez-vous, refaites la mesure au calme et contactez votre médecin le jour même.` },
    { q: 'Peut-on avoir de l’hypertension sans aucun symptôme ?', a: `Oui, c’est même le cas le plus fréquent. Les maux de tête, les acouphènes ou les saignements de nez attribués à la tension sont inconstants et peu spécifiques. Dans l’enquête américaine de 2021 à 2023, ${K.pct(PR.aware)} seulement des adultes hypertendus le savaient. Seule une mesure, répétée, permet de savoir où l’on en est ; une pharmacie ou un médecin peut la faire.` },
    { q: 'Une seule tension à 16/10 suffit-elle pour parler d’hypertension ?', a: `Non. ${K.mmHg(160, 100)} est une ${K.classify('esh2023', 160, 100).name.toLowerCase()} selon l’ESH, mais une mesure isolée ne pose pas le diagnostic : stress, effort ou mauvais brassard peuvent l’expliquer. Le médecin refait la mesure, souvent avec une automesure ou une MAPA. À ce niveau, il ne faut toutefois pas attendre des semaines pour consulter.` },
    { q: 'Quelle différence entre une HTA grade 1 et grade 2 ?', a: `Le niveau des chiffres. Selon l’ESH 2023, le grade 1 couvre ${K.range('esh2023', 'grade1')} mmHg et le grade 2 ${K.range('esh2023', 'grade2')}. NICE emploie le mot stade avec des bornes voisines. Plus le grade est haut, plus le risque cardiovasculaire augmente et plus le médecin agit vite ; mais le choix d’un traitement dépend aussi des autres facteurs de risque.` },
  ],
  body: (h) => {
    const c = (s: number, d: number) => `${h.dec(s / 10)}/${h.dec(d / 10)}`;
    return `
<h2>Grades, stades : les mots de la tension trop haute</h2>
<p>Au-delà du seuil, chaque recommandation range l’hypertension par paliers. L’ESH et la recommandation chinoise parlent de grades 1, 2 et 3 ; la JSH japonaise de grades I, II et III ; NICE et l’AHA/ACC de stades, avec une marche « sévère » au sommet. Les mots diffèrent, l’idée est la même : plus la tension est haute, plus le risque d’accident vasculaire, d’infarctus, d’insuffisance cardiaque ou rénale grandit, et plus la prise en charge doit être rapide.</p>
${h.mini('bp', { t: 'Le grade de votre tension selon chaque recommandation', p: ['s', 'd'], d: { s: 152, d: 96, age: 55, sex: 'm' } })}
${h.glTable('esh2023', 'Grades de l’ESH 2023, mesure au cabinet (mmHg)')}
<p>Le classement suit toujours le plus haut des deux chiffres. Une tension de ${h.mmHg(144, 102)} est donc en ${h.classify('esh2023', 144, 102).name.toLowerCase()}, par sa diastolique. Quand seule la systolique dépasse, comme dans ${h.mmHg(158, 78)}, on parle d’hypertension systolique isolée, le cas le plus courant après 60 ans.</p>
${h.glTable('nice', 'Stades de NICE NG136, mesure au cabinet (mmHg)')}
<h2>Hypertension artérielle : du chiffre au diagnostic</h2>
<p>Un chiffre élevé au cabinet n’est qu’un point de départ. Toutes les recommandations demandent une confirmation : deux jours différents pour l’OMS, trois pour la Chine, une automesure ou une MAPA pour NICE, l’ESC et l’ESH. Ce délai sert à écarter l’effet blouse blanche, qui touche beaucoup de patients, et les mesures prises dans de mauvaises conditions. La page ${h.a('home-measurement', 'automesure')} décrit le protocole et les seuils à domicile, plus bas d’environ cinq points.</p>
<p>Une fois l’hypertension confirmée, le médecin fait le point sur le reste : prise de sang pour la fonction rénale, le cholestérol, la glycémie, analyse d’urine, électrocardiogramme. Il cherche les signes d’une cause particulière, plus fréquente chez les jeunes ou quand la tension monte brutalement. Il estime le risque cardiovasculaire global, qui dépend aussi du tabac, du diabète et des antécédents familiaux. C’est cet ensemble, pas le chiffre seul, qui guide la suite.</p>
<h2>Ce qui se décide en consultation</h2>
<p>Les mesures d’hygiène de vie font partie de toutes les recommandations : moins de sel, activité physique régulière, alcool limité, arrêt du tabac, perte de poids si besoin. Leur effet varie d’une personne à l’autre, et personne ne peut promettre un résultat chiffré. Un traitement médicamenteux se discute selon le grade et le risque global ; son choix, sa dose et sa cible reviennent au médecin. Ce site ne donne aucun conseil de traitement, et une tension qui baisse sous traitement ne justifie jamais de l’arrêter sans avis.</p>
<p>Le suivi reste indispensable. Aux États-Unis, sur l’ensemble des adultes hypertendus de l’enquête 2021–2023, ${h.pct(h.P.prevalence.treated)} étaient traités et ${h.pct(h.P.prevalence.controlled)} seulement avaient une tension contrôlée. Une automesure régulière, rapportée au médecin, est le moyen le plus simple de savoir si la prise en charge fonctionne.</p>
<h2>L’urgence : rare, mais à reconnaître</h2>
<p>Une tension très haute, à partir de ${h.mmHg(h.P.urgent.s, h.P.urgent.d)}, est une ${h.cat('nice', 'severe').toLowerCase()} pour NICE et l’AHA/ACC. Avec des symptômes, elle peut signaler une atteinte d’un organe : cœur, cerveau, reins, yeux. Dans ce cas, appelez le 15 ou le 112 en France, le 112 en Belgique, le 144 en Suisse, le 911 au Québec, ou le numéro d’urgence de votre pays. Sans symptôme, reprenez la mesure après quelques minutes de repos ; si elle reste à ce niveau, contactez votre médecin le jour même ou, à défaut, un service de garde.</p>
${h.readingTable(h.P.urgent.s, h.P.urgent.d, `${c(h.P.urgent.s, h.P.urgent.d)} selon les sept recommandations`)}
${h.box('Les symptômes qui imposent d’appeler', `<p>Douleur ou oppression dans la poitrine, essoufflement, faiblesse ou engourdissement d’un bras, d’une jambe ou d’un côté du visage, difficulté à parler, trouble brutal de la vue, mal de tête violent et inhabituel, confusion. Avec une tension très élevée, ces signes ne se surveillent pas à la maison.</p>`)}
<p>Pour comprendre pourquoi le seuil américain est plus bas, voyez le ${h.a('guidelines', 'comparatif des recommandations')} ; pour les particularités après 70 ans, la page sur les ${h.a('older-adults', 'personnes âgées')} ; et pour la zone qui précède l’hypertension, la page ${h.a('normal', 'tension artérielle normale')}.</p>
<p>Sources : ${h.src('esc2024')} ; ${h.src('esh2023')} ; ${h.src('aha2025')} ; ${h.src('nice')} ; ${h.src('who2021')} ; ${h.src('prevalence')}.</p>
`;
  },
});
