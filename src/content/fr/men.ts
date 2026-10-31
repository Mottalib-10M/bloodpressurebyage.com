import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));
const cm = (s: number, d: number) => `${K.dec(s / 10)}/${K.dec(d / 10)}`;
const [y, m, o] = K.MEANS;
const htn = K.lo('esh2023', 'grade1');
const st1 = K.lo('accaha', 'stage1');
const accN = { s: K.lo('accaha', 'elevated').s!, d: st1.d! };
const pv = K.P.prevalence.rows;

export default definePage({
  slug: 'tension-normale-homme',
  nav: 'Tension normale homme',
  card: 'Une tension qui monte plus tôt que chez les femmes : moyennes des hommes par âge, et pourquoi on la découvre tard.',
  title: 'Tension normale homme 2026 : chiffres par âge et seuils',
  description: `Tension normale homme en 2026 : sous ${cm(accN.s, accN.d)} à tout âge, moyenne de ${y.m[0]}/${y.m[1]} avant ${y.to} ans et ${m.m[0]}/${m.m[1]} de ${m.from} à ${m.to} ans, hypertension dès ${cm(htn.s!, htn.d!)} : chiffres et repères.`,
  h1: 'Tension normale chez l’homme : une hausse précoce et silencieuse',
  intro: 'Saisissez votre systolique, votre diastolique et votre âge : le vérificateur classe la mesure et la situe face aux hommes de votre tranche d’âge.',
  resume: `La tension normale d’un homme suit les mêmes seuils que celle d’une femme : sous ${K.mmHg(accN.s, accN.d)}, soit « ${cm(accN.s, accN.d)} », pour l’ACC/AHA, normale jusqu’à ${cm(K.lo('esh2023', 'highnormal').s! - 1, K.lo('esh2023', 'highnormal').d! - 1)} pour l’ESH, et hypertension à partir de ${cm(htn.s!, htn.d!)} au cabinet pour les recommandations européennes. Ce qui distingue les hommes, c’est le calendrier. Dans l’enquête ${K.P.adultMeans.survey}, ceux de ${y.from} à ${y.to} ans avaient déjà en moyenne ${K.mmHg(y.m[0], y.m[1])}, soit ${K.num(y.m[0] - y.f[0])} points de systolique de plus que les femmes du même âge ; de ${m.from} à ${m.to} ans, ${K.mmHg(m.m[0], m.m[1])}, avec une diastolique à son plus haut ; après ${o.from} ans, ${K.mmHg(o.m[0], o.m[1])}. Une enquête plus récente, de 2021 à 2023, comptait ${K.pct(pv[0].m)} d’hommes de moins de ${pv[0].to! + 1} ans au-dessus de ${cm(st1.s!, st1.d!)} ou traités, presque deux fois plus que les femmes. Or c’est l’âge où l’on consulte le moins. Mesurer sa tension tôt, puis régulièrement, permet de découvrir une hausse qui ne donne aucun symptôme.`,
  faqs: [
    { q: 'Quelle est la tension normale d’un homme de 30 ans ?', a: `À 30 ans, une tension sous ${cm(accN.s, accN.d)} est normale pour toutes les recommandations. La moyenne des hommes de ${y.from} à ${y.to} ans était de ${y.m[0]}/${y.m[1]} mmHg dans l’enquête ${K.P.adultMeans.survey}, donc juste sous cette limite. Une série de mesures entre ${cm(K.lo('esh2023', 'highnormal').s!, K.lo('esh2023', 'highnormal').d!)} et ${cm(htn.s! - 1, htn.d! - 1)} est dite normale haute par l’ESH : elle mérite d’être signalée au médecin.` },
    { q: 'Pourquoi les hommes jeunes ont-ils plus souvent une tension élevée ?', a: `Les chiffres le montrent sans tout expliquer : avant ${pv[0].to! + 1} ans, ${K.pct(pv[0].m)} des hommes étaient au-dessus de ${cm(st1.s!, st1.d!)} ou traités dans l’enquête NHANES 2021–2023, contre ${K.pct(pv[0].f)} des femmes. Les hormones, le poids, l’alcool, le sel et le tabac sont souvent évoqués. Le point pratique est simple : à cet âge, une tension haute passe inaperçue faute d’être mesurée.` },
    { q: 'Le sport fait-il monter la tension ?', a: `Pendant l’effort, la systolique monte nettement : c’est la réponse normale du corps, et une mesure prise juste après une séance n’a pas de valeur. Au repos, une activité physique régulière va plutôt dans le bon sens. Si vous préparez une compétition ou reprenez le sport après 40 ans, faites contrôler votre tension au repos par un médecin avant de forcer.` },
    { q: 'Une tension de 14/9 chez un homme de 45 ans, que faire ?', a: `${K.mmHg(140, 90)} est le seuil de l’hypertension au cabinet pour l’ESC, l’ESH, NICE, la Chine, le Japon et l’OMS, et une ${K.classify('accaha', 140, 90).name.toLowerCase()} pour l’ACC/AHA. Une valeur isolée ne suffit pas : faites une série d’automesures sur une semaine, puis montrez-la à votre médecin. S’il y a douleur thoracique, essoufflement ou trouble de la parole, appelez le 15 ou le 112.` },
  ],
  body: (h) => {
    const c = (s: number, d: number) => `${h.dec(s / 10)}/${h.dec(d / 10)}`;
    return `
<h2>Une tension qui monte plus tôt</h2>
<p>Comparez les hommes aux femmes à 25 ans : ils ont en moyenne plusieurs points de systolique de plus. À 45 ans, l’écart s’est réduit mais leur diastolique, le petit chiffre, atteint son maximum. À 70 ans, les femmes les ont rattrapés et dépassés. La courbe masculine est donc précoce : la tension grimpe tôt, puis plafonne, alors que celle des femmes accélère plus tard.</p>
${h.mini('bp', { t: 'Votre mesure face aux hommes de votre âge', p: ['s', 'd', 'age'], d: { s: 134, d: 86, age: 42, sex: 'm' } })}
${h.table(['Âge', 'Moyenne des hommes (mmHg)', 'Hommes hypertendus ou traités', 'Ensemble des adultes'], h.MEANS.map((r, i) => [r.to === null ? `${h.num(r.from)} ans et plus` : `${h.num(r.from)}–${h.num(r.to)} ans`, `${r.m[0]}/${r.m[1]}`, h.pct(pv[i].m), h.pct(pv[i].all)]), `Moyennes ${h.P.adultMeans.survey} et part à ${h.mmHg(st1.s!, st1.d!)} ou plus ou traités (NHANES 2021–2023), États-Unis`, ['l', 'r', 'r', 'r'])}
<p>Le profil typique d’un homme de 40 ou 50 ans qui découvre une hypertension associe une diastolique haute à une systolique modérément élevée, par exemple ${h.mmHg(138, 92)}. L’ESH la range en ${h.classify('esh2023', 138, 92).name.toLowerCase()} à cause du petit chiffre, puisque c’est le plus haut des deux qui décide. Beaucoup ne retiennent que le premier nombre et se croient rassurés à tort.</p>
<h2>Découverte tardive : le vrai problème</h2>
<p>Dans l’enquête NHANES menée d’août 2021 à août 2023, ${h.pct(h.P.prevalence.aware)} seulement des adultes hypertendus savaient qu’ils l’étaient, et ${h.pct(h.P.prevalence.controlled)} avaient une tension contrôlée. Ces chiffres valent pour les deux sexes ; chez l’homme jeune, la situation est aggravée par des consultations rares. Pas de suivi gynécologique, peu de bilans : la première mesure arrive parfois à la médecine du travail, lors d’une visite pour un certificat de sport ou au hasard d’une pharmacie.</p>
<p>Les occasions existent pourtant. En France comme en Belgique ou en Suisse, beaucoup de pharmacies prennent la tension sur demande ; un tensiomètre à brassard emprunté à un proche permet une première série à la maison ; le médecin traitant la mesure à chaque consultation si on le lui demande. Le bon réflexe est de connaître sa valeur de référence vers 25 ou 30 ans, puis de la recontrôler régulièrement, plus souvent à partir de la quarantaine ou après une valeur limite. Noter ses chiffres dans un carnet ou une application, avec la date, permet ensuite de voir la tendance plutôt qu’un instantané.</p>
<p>Or l’hypertension ne se sent pas. Les maux de tête, les saignements de nez ou le visage rouge qu’on lui attribue sont peu fiables : la plupart des personnes hypertendues n’ont aucun symptôme. Seule la mesure renseigne, et une seule mesure ne suffit pas.</p>
<h2>Ce qui fait varier la tension d’un homme au quotidien</h2>
<h3>Effort, café, tabac, alcool</h3>
<p>L’effort physique fait monter la systolique pendant l’exercice, puis elle redescend au repos. Le café et la cigarette font grimper la tension dans la demi-heure qui suit, d’où la consigne d’éviter les deux pendant ${h.num(h.P.homeProtocol.avoidMinutes)} minutes avant une mesure. Une consommation d’alcool régulière et importante est associée à une tension plus haute ; la réduire fait partie des conseils habituels des médecins.</p>
<h3>Sommeil et ronflement</h3>
<p>Un ronflement bruyant avec des pauses respiratoires, une somnolence dans la journée et des réveils fatigués évoquent des apnées du sommeil, plus fréquentes chez l’homme. Elles s’accompagnent souvent d’une tension élevée, y compris le matin. Si vous vous reconnaissez, parlez-en à votre médecin : la tension n’est qu’un des éléments du bilan.</p>
<h2>Bien lire sa tension après 50 ans</h2>
<p>Passé la cinquantaine, la diastolique commence à baisser et la systolique continue de monter. Une tension de ${h.mmHg(148, 78)} paraît moins inquiétante qu’un ${c(140, 95)} parce que le petit chiffre est bas ; c’est pourtant une hypertension systolique isolée, que l’ESH classe en ${h.classify('esh2023', 148, 78).name.toLowerCase()}. Les seuils ne bougent pas avec l’âge : seule la cible du traitement s’adapte, comme l’explique la page sur les ${h.a('older-adults', 'personnes âgées')}.</p>
<p>Pour comparer avec l’autre moitié du tableau, la page ${h.a('women', 'tension normale femme')} donne les moyennes féminines ; pour confirmer une valeur limite, la page ${h.a('home-measurement', 'automesure')} décrit le protocole sur sept jours, et celle sur l’${h.a('high', 'hypertension')} les grades et la suite habituelle.</p>
${h.box('À retenir pour la prochaine mesure', `<p>Assis ${h.num(h.P.homeProtocol.restMinutes)} minutes, sans café ni cigarette depuis ${h.num(h.P.homeProtocol.avoidMinutes)} minutes, brassard à la bonne taille sur le bras nu, ${h.num(h.P.homeProtocol.perSession)} mesures à une ou deux minutes d’écart. Et les deux chiffres, pas seulement le grand.</p>`)}
<p>Sources : ${h.src('survey')} ; ${h.src('prevalence')} ; ${h.src('esh2023')} ; ${h.src('esc2024')} ; ${h.src('accaha2017')}.</p>
`;
  },
});
