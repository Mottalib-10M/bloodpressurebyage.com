import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));
const C = K.P.children;
const s6f = K.child(6, 'f').screen, s6m = K.child(6, 'm').screen;
const s10m = K.child(10, 'm').screen, s10f = K.child(10, 'f').screen;
const s3m = K.child(3, 'm').screen;
const ad = C.adolescent;

export default definePage({
  slug: 'tension-enfant',
  nav: 'Enfants et ados',
  card: 'Chez l’enfant, la tension normale dépend de l’âge, du sexe et de la taille : valeurs de dépistage de 1 à 12 ans, seuils fixes dès 13 ans.',
  title: 'Tension enfant 2026 : valeurs normales de 1 à 17 ans',
  description: `Tension de l’enfant en 2026 : valeurs de dépistage de l’AAP par âge et sexe de ${C.minAge} à ${C.adultAge - 1} ans, plafonds valables à toute taille, puis seuils fixes dès ${C.adultAge} ans.`,
  h1: 'Tension de l’enfant et de l’adolescent : les repères par âge',
  intro: `La tension d’un enfant se compare à des repères par âge et par sexe : entrez-les avec les deux chiffres mesurés, l’outil applique ceux de l’AAP.`,
  resume: `La tension normale d’un enfant n’a pas de chiffre unique : elle augmente avec l’âge et la taille. La recommandation de l’Académie américaine de pédiatrie (AAP 2017) publie des tables de percentiles et un tableau de dépistage plus simple. Sous la valeur de dépistage de son âge, la tension d’un enfant est normale quelle que soit sa taille : par exemple ${K.mmHg(s6m[0], s6m[1])} pour un garçon de 6 ans, ${K.mmHg(s6f[0], s6f[1])} pour une fille du même âge, ${K.mmHg(s10m[0], s10m[1])} pour un garçon de 10 ans. Au-dessus, la catégorie dépend de la taille et seul le pédiatre peut la lire dans les tables complètes. Deux plafonds valent à toute taille : dès ${K.mmHg(C.ceilings.stage1[0], C.ceilings.stage1[1])}, c’est au moins une hypertension de stade 1 ; dès ${K.mmHg(C.ceilings.stage2[0], C.ceilings.stage2[1])}, une hypertension de stade 2. À partir de ${C.adultAge} ans, l’AAP applique des seuils fixes proches de ceux de l’adulte américain : élevée dès ${K.num(ad.elevated[0]!)} de systolique, stade 1 dès ${K.mmHg(ad.stage1[0]!, ad.stage1[1]!)}.`,
  faqs: [
    { q: 'Quelle est la tension normale d’un enfant de 10 ans ?', a: `Pour un garçon de 10 ans, une tension sous ${K.mmHg(s10m[0], s10m[1])} est normale quelle que soit sa taille, selon la valeur de dépistage de l’AAP 2017 ; pour une fille, sous ${K.mmHg(s10f[0], s10f[1])}. Au-dessus, ce n’est pas forcément anormal : un enfant grand peut avoir des chiffres plus élevés. Le pédiatre compare alors la mesure aux tables qui tiennent compte de la taille.` },
    { q: 'À partir de quel âge mesure-t-on la tension d’un enfant ?', a: `L’AAP 2017 conseille une mesure chaque année à partir de 3 ans lors d’une visite de routine, et à chaque consultation, même plus tôt, chez les enfants à risque : prématurité, maladie rénale, cardiopathie, certains traitements. Pour un enfant de 3 ans, la valeur de dépistage est de ${K.mmHg(s3m[0], s3m[1])} chez un garçon. Le carnet de santé sert à garder la trace des mesures.` },
    { q: 'Un adolescent de 15 ans a 13/8 de tension, est-ce trop ?', a: `Dès ${C.adultAge} ans, l’AAP applique des seuils fixes : ${K.mmHg(ad.stage1[0]!, ad.stage1[1]!)} correspond à une hypertension de stade 1, la même limite que l’AHA/ACC chez l’adulte. Une seule mesure ne suffit pas, surtout chez un adolescent stressé par l’examen. Le médecin la refera à d’autres visites, avec un brassard à la bonne taille, avant de parler d’hypertension.` },
  ],
  body: (h) => {
    const c = h.P.children;
    return `
<h2>Pourquoi il n’y a pas un seul chiffre</h2>
<p>Un enfant de 4 ans et un adolescent de 16 ans n’ont pas le même cœur, ni les mêmes vaisseaux, ni la même taille. Leur tension normale ne peut donc pas tenir dans une seule ligne, comme chez l’adulte. Les pédiatres utilisent des percentiles : on compare la mesure à celles d’enfants de même âge, de même sexe et de même taille. Être au-dessus du 90e percentile signifie avoir une tension plus haute que neuf enfants comparables sur dix.</p>
<p>Ces tables complètes, que l’AAP publie pour chaque taille, ne sont pas reprises ici : nous ne les avons pas vérifiées sur l’original. Ce site s’appuie sur deux éléments de la même recommandation qui se lisent sans connaître la taille.</p>
${h.mini('child', { t: 'La tension de votre enfant selon les repères de l’AAP', p: ['age', 'sex', 's', 'd'], d: { age: 9, sex: 'f', s: 106, d: 66 } })}
<h2>Le tableau de dépistage, de 1 à 12 ans</h2>
<p>Le premier élément est le tableau 6 de l’AAP, celui des « valeurs de dépistage ». Il donne, pour chaque âge et chaque sexe, le chiffre calculé pour l’enfant le plus petit. Comme la tension monte avec la taille, une mesure sous cette valeur est normale pour tous les enfants de cet âge, petits ou grands. Une mesure au-dessus n’est pas pour autant anormale : elle demande seulement de regarder la taille.</p>
${h.childTable('Valeurs de dépistage de l’AAP 2017 par âge et sexe (mmHg) : sous ces valeurs, la tension est normale quelle que soit la taille')}
<p>Prenons une fille de 8 ans à ${h.mmHg(110, 68)}. Sa systolique dépasse la valeur de dépistage de son âge, ${h.num(h.child(8, 'f').screen[0])}, sa diastolique non. Le résultat de l’outil sera donc « au-dessus de la valeur de dépistage » : selon sa taille, cette tension peut être normale ou élevée, et c’est au pédiatre de trancher avec les tables complètes.</p>
<h2>Les plafonds qui ne dépendent pas de la taille</h2>
<p>Le second élément tient aux définitions mêmes de l’AAP : chaque catégorie se définit par un percentile ou par un chiffre fixe, le plus bas des deux. Un enfant dont la mesure atteint ${h.mmHg(c.ceilings.elevated[0], c.ceilings.elevated[1])} est donc au moins dans la catégorie élevée, quelle que soit sa taille. À ${h.mmHg(c.ceilings.stage1[0], c.ceilings.stage1[1])}, il est au moins en stade 1. À ${h.mmHg(c.ceilings.stage2[0], c.ceilings.stage2[1])} ou plus, c’est une hypertension de stade 2 à toute taille. Entre la valeur de dépistage et ces plafonds, l’outil ne peut pas conclure et le dit.</p>
<h2>À partir de ${h.num(c.adultAge)} ans, des seuils fixes</h2>
<p>Chez l’adolescent, l’AAP abandonne les percentiles et adopte des seuils proches de ceux de l’AHA/ACC pour l’adulte. Une systolique de ${h.num(c.adolescent.elevated[0]!)} à ${h.num(c.adolescent.stage1[0]! - 1)} avec une diastolique sous ${h.num(c.adolescent.stage1[1]!)} est dite élevée ; dès ${h.mmHg(c.adolescent.stage1[0]!, c.adolescent.stage1[1]!)}, c’est un stade 1 ; dès ${h.mmHg(c.adolescent.stage2[0]!, c.adolescent.stage2[1]!)}, un stade 2. Les recommandations européennes pour adultes, comme l’ESH, ne s’appliquent pleinement qu’à l’âge adulte, et un adolescent se suit avec son pédiatre ou son médecin de famille.</p>
<h2>Bien mesurer chez l’enfant</h2>
<p>Chez l’enfant plus encore que chez l’adulte, la mesure se fausse facilement. Le brassard doit couvrir la bonne longueur de bras : un brassard d’adulte sur un bras d’enfant donne des chiffres trop bas, un brassard trop petit des chiffres trop hauts. L’enfant est assis, calme, depuis quelques minutes ; une mesure prise pendant qu’il pleure ou s’agite ne vaut rien. Quand un appareil électronique donne une valeur élevée, l’AAP demande de la confirmer par une mesure manuelle au stéthoscope, puis de la répéter à d’autres visites.</p>
<p>Les causes d’hypertension diffèrent aussi selon l’âge : chez le petit enfant, une maladie des reins, du cœur ou des hormones est plus souvent en cause ; chez l’adolescent, le surpoids et l’hérédité dominent, comme chez l’adulte. Le bilan revient au pédiatre.</p>
${h.box('Quand consulter sans attendre', `<p>Un enfant qui a des maux de tête inhabituels, des vomissements, des troubles de la vue, une fatigue intense ou des convulsions doit être vu en urgence, quelle que soit la tension mesurée à la maison : appelez le 15 ou le 112.</p>`)}
<p>Pour la suite à l’âge adulte, voyez la page ${h.a('normal', 'tension artérielle normale')}, et pour les différences entre filles et garçons une fois adultes, les pages ${h.a('women', 'tension normale femme')} et ${h.a('men', 'tension normale homme')}. La ${h.a('readings', 'lecture des deux chiffres')} vaut à tout âge.</p>
<p>Sources : ${h.src('aap2017')} ; ${h.src('esh2023')} ; ${h.src('who-fact')}.</p>
`;
  },
});
