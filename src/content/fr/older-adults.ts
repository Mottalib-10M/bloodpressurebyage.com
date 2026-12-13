import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));
const cm = (s: number, d: number) => `${K.dec(s / 10)}/${K.dec(d / 10)}`;
const o = K.MEANS[2];
const htn = K.lo('esh2023', 'grade1');
const accN = { s: K.lo('accaha', 'elevated').s!, d: K.lo('accaha', 'stage1').d! };
const pv = K.P.prevalence.rows[2];
const OR = K.P.orthostatic;

export default definePage({
  slug: 'tension-personne-agee',
  nav: 'Après 60 ans',
  card: 'À 70 ou 80 ans, les seuils ne changent pas, mais la cible du traitement et le risque de chute, si.',
  title: 'Tension normale à 70 ans 2026 : seuils, moyennes, chutes',
  description: `Tension normale à 70 ans en 2026 : mêmes seuils qu’à 40 ans (hypertension dès ${cm(htn.s!, htn.d!)}), moyenne de ${o.f[0]}/${o.f[1]} chez les femmes après ${o.from} ans, vertiges au lever.`,
  h1: 'Tension normale à 70 ans et au-delà : ce qui change, ce qui reste',
  intro: `La tension normale à 70 ans se juge sur les mêmes seuils qu’à 30 : entrez la mesure, l’âge et le sexe pour voir la catégorie et la moyenne.`,
  resume: `À 70 ans, la tension normale se lit avec les mêmes seuils qu’à 40 : sous ${K.mmHg(accN.s, accN.d)}, « ${cm(accN.s, accN.d)} », pour l’AHA/ACC, normale jusqu’à ${cm(K.lo('esh2023', 'highnormal').s! - 1, K.lo('esh2023', 'highnormal').d! - 1)} pour l’ESH, hypertension dès ${cm(htn.s!, htn.d!)} au cabinet. Aucune recommandation ne relève ce seuil avec l’âge. Ce qui change, c’est la tension réelle de la population : dans l’enquête ${K.P.adultMeans.survey}, les plus de ${o.from} ans avaient en moyenne ${K.mmHg(o.m[0], o.m[1])} chez les hommes et ${K.mmHg(o.f[0], o.f[1])} chez les femmes, avec une systolique haute et une diastolique basse, signe d’artères plus rigides. Une enquête de 2021 à 2023 comptait ${K.pct(pv.all)} des plus de ${pv.from} ans au-dessus de ${cm(K.lo('accaha', 'stage1').s!, K.lo('accaha', 'stage1').d!)} ou traités. Ce qui change aussi, c’est la cible : chez une personne fragile, le médecin abaisse la tension plus prudemment, en surveillant les vertiges et les chutes. Une baisse de ${K.num(OR.s)} de systolique ou de ${K.num(OR.d)} de diastolique dans les ${K.num(OR.minutes)} minutes du lever définit l’hypotension orthostatique, fréquente à cet âge.`,
  faqs: [
    { q: 'Quelle est la tension normale à 70 ans ?', a: `La même qu’à tout âge adulte : sous ${cm(accN.s, accN.d)} elle est normale pour l’AHA/ACC, jusqu’à ${cm(K.lo('esh2023', 'highnormal').s! - 1, K.lo('esh2023', 'highnormal').d! - 1)} pour l’ESH, et l’hypertension commence à ${cm(htn.s!, htn.d!)} au cabinet. Après ${o.from} ans, la moyenne observée dans l’enquête ${K.P.adultMeans.survey} était de ${o.m[0]}/${o.m[1]} chez les hommes et ${o.f[0]}/${o.f[1]} chez les femmes : courante, mais pas une norme.` },
    { q: 'À 80 ans, faut-il viser une tension plus haute ?', a: `Le seuil de l’hypertension ne change pas, mais la cible du traitement se discute au cas par cas. Chez une personne de 80 ans en bonne forme, les recommandations européennes visent en général un contrôle proche de celui d’un adulte plus jeune ; chez une personne fragile, avec des chutes ou une démence, le médecin avance plus lentement. Cette décision revient au médecin traitant ou au gériatre.` },
    { q: 'Pourquoi mesurer la tension debout chez une personne âgée ?', a: `Pour repérer une hypotension orthostatique : une baisse d’au moins ${K.num(OR.s)} mmHg de systolique ou ${K.num(OR.d)} de diastolique dans les ${K.num(OR.minutes)} minutes qui suivent le lever, après cinq minutes allongé. Elle est fréquente après 70 ans, surtout avec certains traitements, et favorise les vertiges et les chutes. Une mesure assise seule ne la montre pas.` },
    { q: 'Une tension de 15/7 à 75 ans est-elle grave ?', a: `${K.mmHg(150, 70)} est une hypertension systolique isolée : l’ESH la classe en ${K.classify('esh2023', 150, 70).name.toLowerCase()}, NICE en ${K.classify('nice', 150, 70).name.toLowerCase()}. C’est la forme la plus courante à cet âge. Ce n’est pas une urgence sans symptôme, mais elle mérite une confirmation par des mesures répétées et une discussion avec le médecin sur l’intérêt et le rythme d’un traitement.` },
  ],
  body: (h) => {
    const c = (s: number, d: number) => `${h.dec(s / 10)}/${h.dec(d / 10)}`;
    return `
<h2>Le seuil ne vieillit pas, la tension si</h2>
<p>Une idée tenace veut qu’une tension de ${c(150, 90)} soit normale à 75 ans. Aucune des sept recommandations ne le dit. Elles maintiennent le même seuil d’hypertension de 18 à 100 ans, parce que le risque d’accident vasculaire cérébral, d’infarctus et d’insuffisance cardiaque continue d’augmenter avec la tension à tout âge. Ce qui est vrai, c’est que ces chiffres deviennent courants : la majorité des plus de 60 ans dépassent la barre américaine ou sont déjà traités.</p>
${h.mini('bp', { t: 'Votre tension après 60 ans, recommandation par recommandation', p: ['s', 'd', 'age'], d: { s: 148, d: 76, age: 74, sex: 'f' } })}
<h2>Un grand chiffre qui monte, un petit qui baisse</h2>
<p>Avec les années, l’aorte et les grosses artères perdent leur élasticité. Le sang éjecté par le cœur rencontre une paroi plus rigide : la systolique s’élève, et comme la paroi ne restitue plus autant de pression entre deux battements, la diastolique s’abaisse. D’où les tensions typiques du grand âge, ${c(152, 70)} ou ${c(160, 68)}, qu’on appelle hypertension systolique isolée. L’écart entre les deux chiffres, la pression pulsée, s’agrandit d’autant.</p>
${h.readingTable(152, 70, 'Une hypertension systolique isolée, 152/70 mmHg, selon les sept recommandations')}
<p>Le petit chiffre bas ne rassure pas : c’est le plus haut des deux qui fixe la catégorie, et la systolique est à cet âge le meilleur marqueur du risque. À l’inverse, une diastolique très basse chez une personne traitée est un élément que le médecin regarde de près avant d’intensifier un traitement.</p>
<h2>La cible du traitement, elle, s’adapte</h2>
<p>Les recommandations européennes distinguent l’âge civil de l’état de santé. Une personne de 78 ans autonome, qui marche, cuisine et voyage, n’est pas une personne du même âge en perte d’autonomie, avec des chutes ou des troubles de la mémoire. Pour la première, le médecin cherche en général un contrôle de la tension proche de celui d’un adulte plus jeune, si le traitement est bien toléré. Pour la seconde, il avance pas à pas, avec des doses plus faibles et des contrôles plus rapprochés, en acceptant parfois une tension plus haute pour éviter les malaises. Ces cibles ne figurent pas dans l’outil : elles se fixent en consultation.</p>
<h2>L’hypotension au lever, le risque de chute</h2>
<p>Beaucoup de personnes âgées ont à la fois une hypertension en position assise et une chute de tension en se levant. Le consensus international la définit ainsi : une baisse d’au moins ${h.num(h.P.orthostatic.s)} mmHg de systolique ou ${h.num(h.P.orthostatic.d)} mmHg de diastolique dans les ${h.num(h.P.orthostatic.minutes)} minutes qui suivent le passage à la station debout. Elle se manifeste par un voile noir, une sensation de tête vide, une jambe qui se dérobe. Elle est favorisée par la déshydratation, la chaleur, un repas copieux et plusieurs traitements courants.</p>
${h.mini('ortho', { t: 'Baisse de tension au lever : faites le test', p: ['ls', 'ld', 'ss', 'sd'], d: { ls: 150, ld: 80, ss: 126, sd: 74 } })}
<p>La mesure se fait après cinq minutes allongé, puis à une et trois minutes debout. Si la baisse atteint le seuil, ou si des vertiges apparaissent même sans l’atteindre, parlez-en au médecin. La page ${h.a('low', 'tension basse')} décrit le phénomène en détail.</p>
<h2>Tension à 70 ans : mesurer juste, et savoir ce qui est normal</h2>
<p>Quelques précautions comptent davantage à cet âge. Mesurer aux deux bras lors de la première série, car une différence est plus fréquente avec l’âge, puis toujours au bras qui donne le chiffre le plus haut. Choisir un brassard adapté au tour de bras, souvent plus fin qu’à 50 ans. Tenir compte d’une arythmie, que certains appareils signalent et qui rend les chiffres moins fiables. Et noter les heures de prise des médicaments à côté des mesures : le médecin verra mieux s’ils agissent toute la journée. La méthode complète est sur la page ${h.a('home-measurement', 'automesure')}.</p>
<p>En période de forte chaleur, pendant une gastro-entérite ou après une perte de poids, la tension d’une personne traitée peut baisser plus que prévu. C’est une raison d’appeler le médecin ou le pharmacien, jamais d’arrêter seul un traitement. Pour les écarts de vocabulaire entre pays, voyez le ${h.a('guidelines', 'comparatif des recommandations')} ; pour les grades et la suite d’une tension trop haute, la page ${h.a('high', 'hypertension')}.</p>
${h.box('Les signes d’alerte, à tout âge', `<p>Tension de ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} ou plus avec douleur thoracique, essoufflement, faiblesse ou engourdissement d’un côté, bouche déviée, trouble de la vue ou de la parole : appelez immédiatement le 15 ou le 112.</p>`)}
<p>Sources : ${h.src('esc2024')} ; ${h.src('esh2023')} ; ${h.src('aha2025')} ; ${h.src('nice')} ; ${h.src('survey')} ; ${h.src('ortho-consensus')}.</p>
`;
  },
});
