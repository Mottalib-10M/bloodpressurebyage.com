import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));
const cm = (s: number, d: number) => `${K.dec(s / 10)}/${K.dec(d / 10)}`;
const g1 = K.lo('esh2023', 'grade1');

export default definePage({
  slug: 'lire-sa-tension',
  nav: 'Lire ses chiffres',
  card: 'Systolique, diastolique, 12/8 ou 120/80, pouls : ce que dit chaque nombre affiché par le tensiomètre.',
  title: 'Lire sa tension 2026 : systolique, diastolique et 12/8',
  description: 'Lire sa tension en 2026 : le grand chiffre (systolique), le petit (diastolique), passer de 135/85 mmHg à 13,5/8,5, la pression pulsée et le pouls affiché.',
  h1: 'Lire sa tension : que disent le grand et le petit chiffre ?',
  intro: 'Tapez le grand et le petit chiffre de votre tensiomètre : l’outil calcule la pression pulsée et la pression artérielle moyenne.',
  resume: `Une tension se lit toujours en deux nombres. Le premier, le plus grand, est la systolique : la pression dans les artères au moment où le cœur se contracte et chasse le sang. Le second, le plus petit, est la diastolique : la pression qui reste entre deux battements, quand le cœur se remplit. Sur l’écran du tensiomètre, ils apparaissent en mmHg sous les mentions SYS et DIA, par exemple ${K.mmHg(124, 78)}. Les médecins francophones les disent souvent en centimètres de mercure, en divisant par dix : « ${cm(124, 78)} ». Ainsi ${K.mmHg(g1.s!, g1.d!)}, le seuil européen de l’hypertension au cabinet, devient « ${cm(g1.s!, g1.d!)} », et ${K.mmHg(135, 85)} devient « ${cm(135, 85)} ». Les deux comptent : une mesure prend la catégorie la plus haute atteinte par l’un ou l’autre. La différence entre eux, la pression pulsée, renseigne sur la souplesse des artères. Le troisième nombre affiché, souvent noté PUL, est le pouls, en battements par minute, et non une pression.`,
  faqs: [
    { q: 'Quel est le chiffre le plus important dans la tension ?', a: `Les deux, et c’est le plus élevé des deux qui fixe la catégorie. Chez l’adulte d’âge moyen, c’est parfois la diastolique qui dépasse ; après 60 ans, c’est le plus souvent la systolique, car les artères se rigidifient. Une tension de ${K.mmHg(150, 78)} est une ${K.classify('esh2023', 150, 78).name.toLowerCase()} selon l’ESH, malgré un petit chiffre tout à fait banal. Le médecin regarde l’ensemble.` },
    { q: 'Comment convertir 135/85 mmHg en centimètres de mercure ?', a: `On divise chaque nombre par dix : ${K.mmHg(135, 85)} donne « ${cm(135, 85)} ». À l’inverse, une tension annoncée à « ${cm(g1.s!, g1.d!)} » correspond à ${K.mmHg(g1.s!, g1.d!)}. Les décimales comptent : arrondir « ${cm(138, 88)} » en « 14/9 » fait passer une mesure de la zone normale haute à l’hypertension. Notez donc les valeurs exactes de l’écran.` },
    { q: 'Que signifie PUL ou le cœur affiché sur mon tensiomètre ?', a: `PUL, ou parfois un petit cœur, indique le pouls : le nombre de battements du cœur par minute pendant la mesure. Ce n’est pas une pression et il n’entre dans aucune catégorie de tension. Un symbole de battement irrégulier peut aussi s’afficher ; dans ce cas, refaites la mesure au calme et, s’il revient, montrez-le à votre médecin ou à votre pharmacien.` },
    { q: 'Ma systolique est haute mais ma diastolique basse, est-ce grave ?', a: `C’est la forme la plus fréquente après 60 ans, appelée hypertension systolique isolée. Avec ${K.mmHg(152, 70)}, l’ESH parle de ${K.classify('esh2023', 152, 70).name.toLowerCase()} avec une systolique isolée. Elle ne se juge pas moins sérieuse parce que le petit chiffre est bas. Une série de mesures confirmée chez le médecin décidera de la suite, adaptée à l’âge et à l’état de santé.` },
  ],
  body: (h) => {
    const c = (s: number, d: number) => `${h.dec(s / 10)}/${h.dec(d / 10)}`;
    return `
<h2>Systole, diastole : ce que mesure le brassard</h2>
<p>Le brassard se gonfle jusqu’à écraser l’artère du bras, puis se dégonfle lentement. Au moment où le sang recommence à passer, à chaque contraction du cœur, l’appareil enregistre la pression la plus haute : la systolique. Quand le flux redevient continu, il note la pression la plus basse, celle qui persiste pendant que le cœur se relâche et se remplit : la diastolique. Les tensiomètres électroniques n’écoutent pas le sang comme le stéthoscope du médecin ; ils analysent les oscillations de la paroi de l’artère et en déduisent les deux valeurs par calcul.</p>
<p>D’où l’ordre immuable : le grand chiffre d’abord, le petit ensuite. Si l’écran affiche une diastolique supérieure à la systolique, la mesure est fausse, le plus souvent parce que le bras a bougé.</p>
${h.mini('pulse', { t: 'Pression pulsée et pression moyenne de votre mesure', p: ['s', 'd'], d: { s: 138, d: 76 } })}
<h2>Du mmHg au « 12/8 » : convertir sans se tromper</h2>
<p>Les recommandations, les tensiomètres et ce site comptent en millimètres de mercure. Dans les cabinets de France, de Belgique, de Suisse ou d’Afrique de l’Ouest, on parle pourtant volontiers en centimètres, héritage des appareils à colonne de mercure. Il suffit de décaler la virgule.</p>
${h.table(['mmHg (écran)', 'Centimètres (à l’oral)', 'Catégorie ESH 2023'], [[h.mmHg(118, 76), c(118, 76), h.classify('esh2023', 118, 76).name], [h.mmHg(126, 82), c(126, 82), h.classify('esh2023', 126, 82).name], [h.mmHg(135, 85), c(135, 85), h.classify('esh2023', 135, 85).name], [h.mmHg(144, 92), c(144, 92), h.classify('esh2023', 144, 92).name], [h.mmHg(165, 102), c(165, 102), h.classify('esh2023', 165, 102).name]], 'Quelques mesures dans les deux unités', ['l', 'l', 'l'])}
<p>Le piège vient de l’oral. « Treize-huit » peut cacher ${h.mmHg(134, 86)} aussi bien que ${h.mmHg(128, 80)}, deux mesures que l’ESH range dans deux catégories différentes : ${h.classify('esh2023', 134, 86).name.toLowerCase()} pour la première, ${h.classify('esh2023', 128, 80).name.toLowerCase()} pour la seconde. Sur un carnet de suivi, mieux vaut recopier les trois chiffres de l’écran que leur version arrondie.</p>
<h2>Le plus haut des deux chiffres décide</h2>
<p>Chaque recommandation classe une mesure à la marche la plus haute atteinte par l’un des deux nombres. Une systolique optimale ne compense pas une diastolique élevée, et l’inverse non plus. Le tableau suivant montre ${h.mmHg(124, 92)} : la systolique seule serait normale presque partout, la diastolique fait tout basculer.</p>
${h.readingTable(124, 92, 'Mesure de 124/92 mmHg selon les sept recommandations')}
<h3>Quand un seul chiffre dépasse</h3>
<p>Une systolique haute avec une diastolique normale s’appelle une hypertension systolique isolée. Elle domine après la soixantaine, quand les grosses artères perdent leur élasticité : le cœur éjecte le sang dans un tuyau plus rigide, le pic monte, le creux descend. À l’inverse, une diastolique haute avec une systolique normale se voit plutôt chez l’adulte d’âge moyen, avant que les artères ne se rigidifient. Les deux formes comptent comme une hypertension si elles se confirment, et la page ${h.a('high', 'hypertension')} décrit les grades.</p>
<h2>Pression pulsée et pression moyenne</h2>
<p>L’écart entre les deux chiffres s’appelle la pression pulsée : ${h.num(h.pulse(130, 80))} mmHg pour une tension de ${h.mmHg(130, 80)}, ${h.num(h.pulse(160, 70))} pour ${h.mmHg(160, 70)}. Un écart qui se creuse avec l’âge traduit en général des artères plus raides. Aucune des sept recommandations ne fixe de catégorie sur ce seul écart, et ce site n’en invente pas : c’est une donnée de contexte que le médecin interprète avec le reste.</p>
<p>La pression artérielle moyenne, elle, estime la pression qui irrigue les organes au cours d’un battement entier. Le calcul habituel ajoute à la diastolique un tiers de la pression pulsée, soit environ ${h.num(Math.round(h.map(120, 80)))} mmHg pour ${h.mmHg(120, 80)}. Elle sert surtout en réanimation ; à la maison, elle n’apporte rien pour classer une tension, mais l’outil l’affiche par curiosité.</p>
<h2>Le pouls, les flèches et les messages d’erreur</h2>
<p>Le troisième nombre de l’écran est le pouls, en battements par minute. Il n’a pas de lien direct avec la tension : on peut avoir un pouls rapide et une tension basse, ou l’inverse. Beaucoup d’appareils affichent aussi un symbole de rythme irrégulier, un indicateur de mouvement ou un pictogramme de brassard mal serré. Une mesure accompagnée de l’un de ces messages ne se compare pas aux seuils : on se repose quelques minutes et on recommence.</p>
<p>Une lecture isolée, même bien faite, ne dit pas grand-chose. La tension bouge avec la respiration, la parole, la digestion, l’heure de la journée. Les catégories des ${h.a('guidelines', 'recommandations')} s’appliquent à des moyennes : plusieurs mesures au cabinet, ou une série d’${h.a('home-measurement', 'automesures')} sur plusieurs jours, avec des seuils plus bas à domicile. Pour situer vos valeurs dans les catégories, la page ${h.a('normal', 'tension artérielle normale')} les reprend une à une.</p>
${h.box('Trois chiffres à recopier, pas deux', `<p>Notez la systolique, la diastolique et le pouls, avec la date, l’heure et le bras utilisé. Ce relevé brut, sans arrondi ni conversion, est ce qui aide le plus votre médecin ou votre infirmier à lire vos mesures.</p>`)}
<p>Sources : ${h.src('esh2023')} ; ${h.src('esc2024')} ; ${h.src('accaha2017')} ; ${h.src('nhs-test')}.</p>
`;
  },
});
