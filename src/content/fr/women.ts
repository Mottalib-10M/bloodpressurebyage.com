import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));
const cm = (s: number, d: number) => `${K.dec(s / 10)}/${K.dec(d / 10)}`;
const [y, m, o] = K.MEANS;
const htn = K.lo('esh2023', 'grade1');
const accN = { s: K.lo('accaha', 'elevated').s!, d: K.lo('accaha', 'stage1').d! };
const pv = K.P.prevalence.rows;

export default definePage({
  slug: 'tension-normale-femme',
  nav: 'Tension normale femme',
  card: 'Mêmes seuils que les hommes, autres moyennes : la tension des femmes de 20 à 80 ans, contraception et ménopause comprises.',
  title: 'Tension normale femme 2026 : moyennes et seuils par âge',
  description: `Tension normale femme en 2026 : moins de ${cm(accN.s, accN.d)} à tout âge, moyenne de ${y.f[0]}/${y.f[1]} avant ${y.to} ans et ${o.f[0]}/${o.f[1]} après ${o.from} ans, pilule, grossesse, ménopause : ce qui change.`,
  h1: 'Tension normale chez la femme : seuils, moyennes et étapes de vie',
  intro: `La tension normale d’une femme suit les mêmes seuils que celle d’un homme, avec d’autres moyennes : entrez vos chiffres et votre âge pour les voir.`,
  resume: `Une femme a une tension normale aux mêmes chiffres qu’un homme : sous ${K.mmHg(accN.s, accN.d)}, « ${cm(accN.s, accN.d)} », pour l’AHA/ACC, jusqu’à ${cm(K.lo('esh2023', 'highnormal').s! - 1, K.lo('esh2023', 'highnormal').d! - 1)} comme normale pour l’ESH, avec une hypertension à partir de ${cm(htn.s!, htn.d!)} au cabinet en Europe. Aucune recommandation n’a de seuil propre aux femmes en dehors de la grossesse. Les moyennes, elles, diffèrent. Dans l’enquête ${K.P.adultMeans.survey}, les femmes de ${y.from} à ${y.to} ans avaient en moyenne ${K.mmHg(y.f[0], y.f[1])}, nettement moins que les hommes du même âge ; de ${m.from} à ${m.to} ans, ${K.mmHg(m.f[0], m.f[1])} ; après ${o.from} ans, ${K.mmHg(o.f[0], o.f[1])}, une systolique devenue plus haute que celle des hommes. Plusieurs étapes propres aux femmes jouent sur la tension : la contraception hormonale, la grossesse, puis la ménopause, après laquelle l’hypertension devient fréquente. Une moyenne de population n’est pas un objectif : c’est l’avis du médecin, de la sage-femme ou du gynécologue, sur des mesures répétées, qui compte.`,
  faqs: [
    { q: 'Quelle est la tension normale d’une femme de 50 ans ?', a: `Les mêmes seuils qu’à 30 ans : sous ${cm(accN.s, accN.d)} pour l’AHA/ACC, normale jusqu’à ${cm(K.lo('esh2023', 'highnormal').s! - 1, K.lo('esh2023', 'highnormal').d! - 1)} pour l’ESH, hypertension à ${cm(htn.s!, htn.d!)} au cabinet. Dans la tranche ${m.from}–${m.to} ans, la moyenne des femmes de l’enquête américaine était de ${m.f[0]}/${m.f[1]} mmHg. Autour de la ménopause, un contrôle au moins annuel est raisonnable.` },
    { q: 'La pilule contraceptive peut-elle faire monter la tension ?', a: `Les contraceptifs contenant des œstrogènes peuvent augmenter la tension chez certaines femmes, ce qui explique la mesure faite avant la prescription puis au cours du suivi. Si vos chiffres montent sous pilule, n’arrêtez pas seule votre contraception : parlez-en au médecin, à la sage-femme ou au gynécologue, qui proposera au besoin une méthode mieux adaptée.` },
    { q: 'La ménopause fait-elle monter la tension ?', a: `La tension des femmes augmente souvent autour de la ménopause, et l’écart avec les hommes s’inverse ensuite : après ${o.from} ans, l’enquête ${K.P.adultMeans.survey} relevait ${o.f[0]} de systolique moyenne chez les femmes contre ${o.m[0]} chez les hommes. L’âge, le poids et le mode de vie y contribuent avec les changements hormonaux. C’est une bonne période pour faire une série d’automesures.` },
    { q: 'Une tension de 10/6 chez une jeune femme est-elle normale ?', a: `${K.mmHg(100, 60)} est sous les seuils d’hypertension de toutes les recommandations et au-dessus de la limite de ${cm(K.LOW.s, K.LOW.d)} souvent retenue pour parler de tension basse. Chez une femme jeune qui se sent bien, c’est une valeur courante. Des malaises, des vertiges au lever ou une fatigue inhabituelle méritent en revanche d’en parler au médecin.` },
  ],
  body: (h) => {
    const c = (s: number, d: number) => `${h.dec(s / 10)}/${h.dec(d / 10)}`;
    return `
<h2>Tension normale de la femme : mêmes seuils, autres moyennes</h2>
<p>Ouvrez n’importe quelle recommandation, européenne, américaine, britannique ou asiatique : aucune n’a de colonne « femmes ». Les catégories s’appliquent à tous les adultes, et une femme passe en hypertension au même chiffre qu’un homme. Ce qui varie, c’est la façon dont la tension évolue au fil de la vie. Jeune, une femme a en moyenne une systolique plus basse que celle d’un homme du même âge ; après la soixantaine, c’est l’inverse.</p>
${h.mini('bp', { t: 'Votre tension face aux femmes de votre âge', p: ['s', 'd', 'age'], d: { s: 124, d: 80, age: 52, sex: 'f' } })}
${h.table(['Âge', 'Femmes (mmHg)', 'Hommes (mmHg)', 'Femmes hypertendues ou traitées'], h.MEANS.map((r, i) => [r.to === null ? `${h.num(r.from)} ans et plus` : `${h.num(r.from)}–${h.num(r.to)} ans`, `${r.f[0]}/${r.f[1]}`, `${r.m[0]}/${r.m[1]}`, h.pct(pv[i].f)]), `Moyennes ${h.P.adultMeans.survey} et part des femmes à ${h.mmHg(h.lo('accaha', 'stage1').s!, h.lo('accaha', 'stage1').d!)} ou plus ou traitées (NHANES 2021–2023), États-Unis`, ['l', 'r', 'r', 'r'])}
<p>La dernière colonne vient d’une enquête plus récente, menée d’août 2021 à août 2023, qui compte les adultes au-dessus de la barre américaine ou sous traitement. Avant ${h.num(pv[0].to!)} ans, ${h.pct(pv[0].f)} des femmes étaient concernées, contre ${h.pct(pv[0].m)} des hommes. Après ${h.num(pv[2].from)} ans, l’écart a presque disparu : ${h.pct(pv[2].f)} des femmes, ${h.pct(pv[2].m)} des hommes. Ces données sont américaines ; elles donnent une tendance, pas un chiffre à transposer tel quel en France, en Belgique ou au Maroc.</p>
<h2>Contraception, grossesse, ménopause : trois moments à surveiller</h2>
<h3>Sous contraception hormonale</h3>
<p>Les pilules œstroprogestatives peuvent faire monter la tension chez certaines utilisatrices. C’est pourquoi la tension est mesurée avant la première prescription puis lors des renouvellements. Une élévation n’impose pas d’arrêter du jour au lendemain, mais elle conduit le médecin, la sage-femme ou le gynécologue à réévaluer la méthode, d’autant plus en cas de tabac.</p>
<h3>Pendant la grossesse</h3>
<p>La grossesse a ses propres repères : une tension de ${c(h.P.pregnancy.htn.s, h.P.pregnancy.htn.d)} ou plus, confirmée, définit l’hypertension gravidique, et ${c(h.P.pregnancy.severe.s, h.P.pregnancy.severe.d)} ou plus impose un avis le jour même. La page ${h.a('pregnancy', 'tension et grossesse')} détaille la frontière des ${h.num(h.P.pregnancy.weeks)} semaines et la prééclampsie. Une femme qui a eu une hypertension pendant une grossesse garde intérêt à faire contrôler sa tension dans les années qui suivent : signalez-le à chaque nouveau médecin.</p>
<h3>Autour de la ménopause</h3>
<p>C’est la période où la courbe des femmes rejoint puis dépasse celle des hommes. Les chiffres montent souvent sans aucun symptôme ; les bouffées de chaleur, les palpitations ou les maux de tête de la périménopause ne disent rien de la tension, dans un sens comme dans l’autre. Seule la mesure renseigne. Une série d’${h.a('home-measurement', 'automesures')} sur une semaine, à présenter au médecin traitant, est un bon point de départ.</p>
<h2>Quand la tension est plutôt basse</h2>
<p>Beaucoup de jeunes femmes ont des chiffres bas, vers ${c(100, 60)} ou un peu moins, sans le moindre trouble. Sous ${h.mmHg(h.LOW.s, h.LOW.d)}, le NHS parle de tension basse, sans que ce soit une maladie en soi. Ce qui compte, ce sont les symptômes : vertiges en se levant, voile devant les yeux, malaise. La page ${h.a('low', 'tension basse')} décrit l’hypotension orthostatique et les situations qui doivent faire consulter.</p>
<h2>Lire sa mesure sans se fier à la moyenne</h2>
<p>Une femme de 65 ans qui mesure ${h.mmHg(138, 80)} est « dans la moyenne » de sa tranche d’âge et pourtant, pour l’ESH, sa tension est ${h.classify('esh2023', 138, 80).name.toLowerCase()} et l’AHA/ACC la place en ${h.classify('accaha', 138, 80).name.toLowerCase()}. Inversement, une femme de 30 ans à ${h.mmHg(125, 82)} est au-dessus de la moyenne de son âge sans être hypertendue pour les Européens. Les moyennes décrivent une population, les seuils servent à décider. Pensez aussi au matériel : sur un bras fin, un brassard trop large peut sous-estimer la tension, et sur un bras fort, un brassard trop étroit la surestime. La taille indiquée sur le brassard doit correspondre au tour de bras mesuré à mi-hauteur, ce que le pharmacien peut vérifier en quelques secondes. La page ${h.a('men', 'tension normale homme')} montre l’autre versant du tableau, et celle sur les ${h.a('older-adults', 'personnes âgées')} la suite après 70 ans.</p>
${h.box('Les signes qui ne se règlent pas par une mesure', `<p>Une tension de ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} ou plus avec douleur thoracique, essoufflement, faiblesse d’un côté, trouble de la vue ou de la parole : appelez le 15 ou le 112. Enceinte, des maux de tête violents, des troubles visuels ou un gonflement brutal du visage et des mains justifient un appel à la maternité.</p>`)}
<p>Sources : ${h.src('survey')} ; ${h.src('prevalence')} ; ${h.src('esh2023')} ; ${h.src('esc2024')} ; ${h.src('aha2025')}.</p>
`;
  },
});
