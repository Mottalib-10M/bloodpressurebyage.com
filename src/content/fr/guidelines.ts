import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));
const cm = (s: number, d: number) => `${K.dec(s / 10)}/${K.dec(d / 10)}`;
const esc = (k: string) => K.lo('esc2024', k);
const acc = (k: string) => K.lo('accaha', k);
const who = K.lo('who2021', 'hypertension');

export default definePage({
  slug: 'classification-tension-arterielle',
  nav: 'Les 7 recommandations',
  card: 'ESC, ESH, AHA/ACC, NICE, Chine, Japon, OMS : où chacune place la normale et l’hypertension.',
  title: 'Classification de la tension 2026 : 7 recommandations',
  description: 'Classification de la tension en 2026 selon l’ESC, l’ESH, l’AHA/ACC, NICE, la Chine, le Japon et l’OMS : mêmes chiffres, catégories différentes, expliqué.',
  h1: 'Classification de la tension : sept recommandations, sept échelles',
  intro: `La classification de la tension change selon la recommandation : saisissez une mesure, le vérificateur la range dans chacune des sept échelles.`,
  resume: `Sept grandes recommandations classent la tension de l’adulte, et elles ne coupent pas l’échelle au même endroit. Six d’entre elles, ESC 2024 et ESH 2023 en Europe, NICE au Royaume-Uni, la Chine en 2024, la JSH 2025 au Japon et l’OMS en 2021, font commencer l’hypertension à ${K.mmHg(who.s!, who.d!)}, « ${cm(who.s!, who.d!)} », au cabinet. L’AHA/ACC américaine de 2025, qui reprend les catégories de 2017, la fait commencer dès ${K.mmHg(acc('stage1').s!, acc('stage1').d!)}. En dessous, les mots changent : l’ESH distingue optimale, normale et normale haute, l’ESC 2024 parle de pression non élevée sous ${cm(esc('elevated').s!, esc('elevated').d!)} puis élevée, la Chine de normale haute dès ${cm(K.lo('china2024', 'highnormal').s!, K.lo('china2024', 'highnormal').d!)}, NICE et l’OMS n’ont qu’une catégorie sous le seuil. Au sommet, NICE et l’AHA/ACC nomment une hypertension sévère vers ${cm(K.P.urgent.s, K.P.urgent.d)}. Une même mesure de ${K.mmHg(135, 85)} est ainsi normale haute, élevée, hypertension de stade 1 ou simplement sous le seuil selon le texte lu.`,
  faqs: [
    { q: 'Quelle recommandation suivent les médecins en France et en Belgique ?', a: `Surtout les textes européens : la recommandation de la Société européenne de cardiologie (ESC 2024) et celle de la Société européenne d’hypertension (ESH 2023). Toutes deux posent l’hypertension à ${cm(who.s!, who.d!)} au cabinet et à ${cm(K.lo('esc2024', 'hypertension', true).s!, K.lo('esc2024', 'hypertension', true).d!)} en automesure. Elles diffèrent surtout sous ce seuil : trois marches nommées pour l’ESH, une zone « élevée » plus large pour l’ESC.` },
    { q: 'Pourquoi les Américains parlent-ils d’hypertension dès 13/8 ?', a: `En 2017, l’AHA/ACC a abaissé son seuil à ${K.mmHg(acc('stage1').s!, acc('stage1').d!)} en estimant que le risque cardiovasculaire augmente déjà à ce niveau et qu’agir plus tôt aide les personnes les plus exposées. La recommandation AHA/ACC 2025 a gardé ces catégories. Les sociétés européennes n’ont pas suivi : pour elles, ${cm(acc('stage1').s!, acc('stage1').d!)} reste une tension normale ou normale haute selon le chiffre.` },
    { q: 'Le Japon a-t-il changé sa classification en 2025 ?', a: `Non. La recommandation JSH 2025 de la Société japonaise d’hypertension, publiée en entier en 2026, reprend telle quelle l’échelle de 2019 : normale sous ${cm(K.lo('jsh2019', 'highnormal').s!, K.lo('jsh2019', 'elevated').d!)}, puis normale haute, élevée, et trois grades d’hypertension à partir de ${cm(who.s!, who.d!)}. Ce qui change, c’est l’objectif de traitement : une tension sous ${cm(130, 80)} pour tous les patients, quel que soit leur âge.` },
    { q: 'L’OMS a-t-elle une catégorie tension normale haute ?', a: `Non. La recommandation de l’OMS de 2021 ne connaît que deux situations : sous ${cm(who.s!, who.d!)}, ou hypertension à partir de ${K.mmHg(who.s!, who.d!)} mesurée deux jours différents. Elle prévoit toutefois un traitement dès une systolique de ${K.num(130)} à ${K.num(139)} chez les personnes qui ont déjà une maladie cardiovasculaire, décision qui revient au soignant.` },
  ],
  body: (h) => {
    const c = (s: number, d: number) => `${h.dec(s / 10)}/${h.dec(d / 10)}`;
    return `
<h2>Même mesure, nom différent</h2>
<p>Une recommandation est un texte rédigé par une société savante ou une agence de santé, à partir des études disponibles, pour guider les soignants. Chacune répond à la même question, à partir de quel chiffre le bénéfice d’agir dépasse ses inconvénients, mais avec ses propres essais de référence, sa population et ses habitudes. D’où des échelles qui se ressemblent par la forme et divergent par les mots. Le vérificateur ci-dessus en donne la preuve sur votre propre mesure ; le tableau qui suit résume les frontières.</p>
${h.mini('bp', { t: 'Une mesure, sept verdicts', p: ['s', 'd'], d: { s: 128, d: 82, age: 50 } })}
${h.compareTable('Où chaque recommandation place sa catégorie la plus basse, l’hypertension et la marche la plus haute (mmHg)')}
<h2>L’Europe : deux sociétés, deux échelles</h2>
<p>La Société européenne d’hypertension a gardé en 2023 l’échelle en six marches que connaissent la plupart des médecins francophones : optimale, normale, normale haute, puis hypertension de grade 1, 2 et 3. Elle repère en plus l’hypertension systolique isolée, quand seul le grand chiffre dépasse.</p>
${h.glTable('esh2023', 'ESH 2023, mesure au cabinet (mmHg)')}
<p>La Société européenne de cardiologie a fait un choix plus radical en 2024. Trois groupes seulement : ${h.cat('esc2024', 'nonelevated').toLowerCase()} sous ${c(esc('elevated').s!, esc('elevated').d!)}, ${h.cat('esc2024', 'elevated').toLowerCase()} jusqu’à l’hypertension, puis hypertension dès ${c(esc('hypertension').s!, esc('hypertension').d!)}. La diastolique de ${esc('elevated').d} surprend ; elle signifie qu’une tension de ${c(118, 72)} n’est déjà plus « non élevée ». L’idée est de repérer plus tôt les personnes à risque, chez qui un traitement peut se discuter avant le seuil classique quand le risque cardiovasculaire global est élevé.</p>
<h2>États-Unis et Royaume-Uni : deux philosophies</h2>
<p>L’AHA/ACC 2025 américaine, qui remplace celle de 2017 en gardant ses catégories, est la plus stricte : normale sous ${c(acc('elevated').s!, acc('stage1').d!)}, ${h.cat('accaha', 'elevated').toLowerCase()} pour une systolique de ${h.range('accaha', 'elevated').split(' / ')[0]}, ${h.cat('accaha', 'stage1').toLowerCase()} dès ${c(acc('stage1').s!, acc('stage1').d!)}, ${h.cat('accaha', 'stage2').toLowerCase()} dès ${c(acc('stage2').s!, acc('stage2').d!)}, et ${h.cat('accaha', 'severe').toLowerCase()} au-delà de ${c(acc('severe').s!, acc('severe').d!)}. Les Québécois qui consultent des sources nord-américaines y croiseront ce vocabulaire.</p>
<p>NICE, l’agence britannique, part de l’autre bout. Sa recommandation NG136 n’a pas de catégorie intermédiaire : tout ce qui est sous ${c(h.lo('nice', 'stage1').s!, h.lo('nice', 'stage1').d!)} est sous le seuil, puis viennent les stades 1, 2 et l’hypertension sévère à partir de ${c(h.lo('nice', 'severe').s!, h.lo('nice', 'severe').d!)}. Sa marque propre est d’exiger une confirmation hors du cabinet, par MAPA ou automesure, avant de poser le diagnostic, avec ses propres seuils à domicile.</p>
<h2>Chine, Japon, OMS</h2>
<p>La recommandation chinoise révisée en 2024 nomme ${h.cat('china2024', 'highnormal').toLowerCase()} toute la zone de ${h.range('china2024', 'highnormal')} mmHg, et pose le diagnostic d’hypertension à ${c(h.lo('china2024', 'grade1').s!, h.lo('china2024', 'grade1').d!)} mesuré trois jours différents. La JSH 2025 japonaise découpe plus finement : ${h.cat('jsh2019', 'highnormal').toLowerCase()} pour une systolique de ${h.range('jsh2019', 'highnormal').split(' / ')[0]}, puis ${h.cat('jsh2019', 'elevated').toLowerCase()} de ${h.range('jsh2019', 'elevated')} mmHg avant le grade I. Cette échelle date de 2019 ; la révision de 2025 l’a gardée sans y toucher.</p>
<p>L’OMS, enfin, écrit pour tous les pays, y compris ceux où l’accès aux soins est limité. Son texte de 2021 tient en une frontière, ${c(who.s!, who.d!)}, confirmée deux jours différents. C’est souvent la référence des programmes de santé publique en Afrique francophone.</p>
<h2>Classification de la tension : ce que les échelles ont en commun</h2>
<p>Malgré leurs différences, les sept textes partagent trois règles. La première : la catégorie se lit sur le plus haut des deux chiffres. La deuxième : les seuils ne changent pas avec l’âge adulte, ni avec le sexe ; seule la cible de traitement s’adapte, comme l’expliquent les pages sur les ${h.a('older-adults', 'personnes âgées')} et sur l’${h.a('high', 'hypertension')}. La troisième : une mesure isolée ne fait pas un diagnostic, il faut des valeurs répétées, et les seuils sont plus bas pour l’${h.a('home-measurement', 'automesure')}.</p>
${h.readingTable(135, 85, 'Exemple : 135/85 mmHg selon les sept recommandations')}
<p>Face à un résultat qui diffère d’un texte à l’autre, la bonne lecture n’est pas de choisir le plus rassurant, mais de demander au médecin quelle recommandation il applique et pourquoi. En France, en Belgique ou en Suisse, ce sera le plus souvent l’ESC ou l’ESH ; pour les catégories détaillées en chiffres, voyez la page ${h.a('normal', 'tension artérielle normale')}.</p>
<p>Sources : ${h.src('esc2024')} ; ${h.src('esh2023')} ; ${h.src('aha2025')} ; ${h.src('nice')} ; ${h.src('china2024')} ; ${h.src('jsh2019')} ; ${h.src('who2021')}.</p>
`;
  },
});
