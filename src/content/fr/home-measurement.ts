import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));
const cm = (s: number, d: number) => `${K.dec(s / 10)}/${K.dec(d / 10)}`;
const HP = K.P.homeProtocol;
const home = K.lo('esc2024', 'hypertension', true);
const office = K.lo('esc2024', 'hypertension');

export default definePage({
  slug: 'automesure-tension',
  nav: 'Automesure',
  card: 'La méthode des 3 à 7 jours, matin et soir, et les seuils à domicile, plus bas qu’au cabinet.',
  title: 'Automesure de la tension 2026 : règle des 3 et des 7 jours',
  description: `Automesure de la tension en 2026 : ${K.num(HP.perSession)} mesures matin et soir pendant ${K.num(HP.days.min)} à ${K.num(HP.days.max)} jours, une moyenne, et un seuil à domicile de ${cm(home.s!, home.d!)} au lieu de ${cm(office.s!, office.d!)} au cabinet.`,
  h1: 'Automesure de la tension : la méthode et les seuils à domicile',
  intro: `L’automesure de la tension repose sur une moyenne : entrez celle de vos matins et celle de vos soirs, l’outil les compare aux seuils à domicile.`,
  resume: `L’automesure consiste à prendre sa tension soi-même, chez soi, selon un protocole précis, pour obtenir une moyenne plus fiable qu’une mesure isolée au cabinet. La recommandation européenne ESC 2024 décrit la méthode : ${K.num(HP.perSession)} mesures le matin et ${K.num(HP.perSession)} le soir, à ${K.num(HP.gapMinutes[0])} ou ${K.num(HP.gapMinutes[1])} minutes d’intervalle, après ${K.num(HP.restMinutes)} minutes assis, pendant au moins ${K.num(HP.days.min)} jours et idéalement ${K.num(HP.days.max)}. On écarte souvent le premier jour, puis on fait la moyenne de tout le reste. Le seuil n’est pas celui du cabinet : à la maison, l’hypertension commence à ${K.mmHg(home.s!, home.d!)}, soit « ${cm(home.s!, home.d!)} », au lieu de ${K.mmHg(office.s!, office.d!)} en consultation, pour l’ESC, l’ESH, NICE et la Chine. La JSH japonaise retient le même seuil et place en plus une zone élevée à partir de ${cm(K.lo('jsh2019', 'elevated', true).s!, K.lo('jsh2019', 'elevated', true).d!)}. L’automesure sert à confirmer une hypertension, à repérer un effet blouse blanche ou une hypertension masquée, et à suivre un traitement ; elle se fait avec un appareil validé à brassard sur le bras.`,
  faqs: [
    { q: 'Quelle moyenne d’automesure est considérée comme normale ?', a: `Une moyenne sous ${K.mmHg(home.s!, home.d!)}, « ${cm(home.s!, home.d!)} », est sous le seuil d’hypertension à domicile de l’ESC, de l’ESH, de NICE et de la recommandation chinoise. L’ESC 2024 qualifie toutefois d’élevée une moyenne à partir de ${cm(K.lo('esc2024', 'elevated', true).s!, K.lo('esc2024', 'elevated', true).d!)}. La moyenne porte sur toutes les mesures de la série, matin et soir, pas sur la meilleure ni sur la dernière.` },
    { q: 'Faut-il jeter la première mesure de la journée ?', a: `Non, mais beaucoup de protocoles écartent le premier jour entier de la série, car les premières mesures sont souvent plus hautes, le temps de s’habituer à l’appareil. Au sein d’une séance, l’ESC 2024 demande ${K.num(HP.perSession)} mesures à ${K.num(HP.gapMinutes[0])} ou ${K.num(HP.gapMinutes[1])} minutes d’écart, et on les garde toutes deux. Votre médecin peut préférer une autre règle : suivez la sienne.` },
    { q: 'Tensiomètre au poignet ou au bras : lequel choisir ?', a: `Les recommandations privilégient un tensiomètre électronique à brassard huméral, posé sur le bras, validé selon un protocole reconnu. Les modèles au poignet sont plus sensibles à la position du bras et donnent plus souvent des valeurs trompeuses. La taille du brassard compte aussi : trop petit, il surestime la tension. Votre pharmacien peut vérifier que l’appareil et le brassard vous conviennent.` },
    { q: 'Combien de jours faut-il mesurer sa tension à la maison ?', a: `Au moins ${K.num(HP.days.min)} jours, idéalement ${K.num(HP.days.max)}, selon l’ESC 2024, matin et soir. La recommandation chinoise de 2024 demande de 5 à 7 jours. Une série plus longue ne rend pas la moyenne plus juste si les mesures sont mal faites : mieux vaut ${K.num(HP.days.max)} jours rigoureux qu’un mois de mesures prises debout ou juste après le café.` },
  ],
  body: (h) => {
    const c = (s: number, d: number) => `${h.dec(s / 10)}/${h.dec(d / 10)}`;
    return `
<h2>Pourquoi mesurer chez soi</h2>
<p>Au cabinet, la tension monte souvent : trajet, attente, présence du médecin. C’est l’effet blouse blanche. D’autres personnes ont au contraire des chiffres rassurants en consultation et élevés chez elles, au travail ou la nuit : on parle d’hypertension masquée. Une série de mesures faites au calme, à la maison, sur plusieurs jours, lisse ces écarts et donne une moyenne qui reflète mieux la vie courante. C’est pourquoi l’ESC, l’ESH et NICE demandent de confirmer une tension élevée hors du cabinet, par automesure ou par MAPA, l’enregistrement sur 24 heures, avant de parler d’hypertension.</p>
${h.mini('home', { t: 'Votre moyenne du matin et du soir face aux seuils à domicile', p: ['ms', 'md', 'es', 'ed'], d: { ms: 138, md: 86, es: 130, ed: 80 } })}
<h2>Le protocole d’automesure de la tension, séance par séance</h2>
<p>Choisissez deux moments fixes : le matin avant le petit-déjeuner et la prise d’éventuels médicaments, le soir avant le dîner ou le coucher. Dans les ${h.num(h.P.homeProtocol.avoidMinutes)} minutes qui précèdent, pas de café, pas de cigarette, pas d’effort. Videz votre vessie. Asseyez-vous ${h.num(h.P.homeProtocol.restMinutes)} minutes, dos appuyé, jambes non croisées, pieds à plat, l’avant-bras posé sur une table, le brassard sur la peau nue à hauteur du cœur. Ne parlez pas, ne regardez pas votre téléphone.</p>
<p>Prenez ensuite ${h.num(h.P.homeProtocol.perSession)} mesures espacées de ${h.num(h.P.homeProtocol.gapMinutes[0])} à ${h.num(h.P.homeProtocol.gapMinutes[1])} minutes, et notez chaque valeur avec la date et l’heure. Répétez le soir. Au bout de ${h.num(h.P.homeProtocol.days.min)} à ${h.num(h.P.homeProtocol.days.max)} jours, calculez la moyenne de toutes les systoliques, puis de toutes les diastoliques, en laissant de côté le premier jour si votre médecin le demande.</p>
<h3>La « règle des 3 », version française</h3>
<p>En France, beaucoup de soignants enseignent la « règle des 3 » : au moins trois jours de suite, le matin et le soir, avec plusieurs mesures à chaque séance. Elle suit la même logique que le protocole européen, avec une série plus courte. Les deux méthodes conduisent à une moyenne que l’on compare au seuil à domicile ; si votre médecin vous a remis une fiche précise, c’est elle qui compte. La série de ${h.num(h.P.homeProtocol.days.max)} jours a l’avantage de diluer une journée inhabituelle, une nuit courte ou un rhume.</p>
<h2>Les seuils à domicile, plus bas qu’au cabinet</h2>
<p>Chez soi, au repos, la tension est en général plus basse. Les recommandations ont donc fixé des seuils propres à l’automesure. L’ESC 2024, l’ESH 2023, NICE et la recommandation chinoise font commencer l’hypertension à ${c(h.lo('esh2023', 'grade1', true).s!, h.lo('esh2023', 'grade1', true).d!)} en moyenne à domicile. NICE place en plus son stade 2 à domicile à ${c(h.lo('nice', 'stage2', true).s!, h.lo('nice', 'stage2', true).d!)}. La JSH japonaise a la grille la plus détaillée, avec une tension normale à domicile sous ${c(h.lo('jsh2019', 'highnormal', true).s!, h.lo('jsh2019', 'elevated', true).d!)}. L’AHA/ACC et l’OMS ne figurent pas dans le tableau, faute de seuils domestiques que nous ayons vérifiés.</p>
${h.homeTable('Seuils de l’automesure selon les recommandations qui en publient (mmHg)')}
<p>Conséquence pratique : une moyenne de ${h.mmHg(137, 84)} à la maison n’est pas une bonne nouvelle, même si elle serait sous le seuil du cabinet. Elle dépasse le seuil d’hypertension à domicile de l’ESH, de l’ESC, de NICE et de la Chine, et l’ESH la classe en ${h.classify('esh2023', 137, 84, true).name.toLowerCase()}. À l’inverse, ${h.mmHg(132, 82)} en automesure reste sous ce seuil.</p>
<h2>Bien choisir et bien utiliser l’appareil</h2>
<p>Un tensiomètre électronique à brassard huméral, validé cliniquement, est le seul type d’appareil que les recommandations conseillent pour l’automesure. La circonférence du bras se mesure à mi-hauteur, et le brassard doit correspondre à cette taille : un brassard trop étroit surestime la tension, un brassard trop large la sous-estime. Lors de la première série, mesurez les deux bras ; si l’un donne régulièrement plus haut, c’est sur celui-là qu’on mesure ensuite. Apportez l’appareil à la pharmacie ou au cabinet de temps en temps : comparer ses chiffres à ceux du soignant permet de déceler un défaut.</p>
<h2>Que faire de la moyenne</h2>
<p>Montrez le relevé complet à votre médecin plutôt qu’une moyenne recopiée : il verra si le matin est plus haut que le soir, si un jour sort du lot, si un traitement agit sur toute la journée. Ne modifiez jamais un traitement de vous-même au vu d’une série. Une tension isolée de ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} ou plus avec douleur thoracique, essoufflement, faiblesse d’un côté, trouble de la vue ou de la parole n’attend pas la fin de la série : appelez le 15 ou le 112.</p>
<p>Pour situer la moyenne dans les catégories du cabinet, voyez la ${h.a('readings', 'lecture des chiffres')} et le ${h.a('guidelines', 'comparatif des recommandations')} ; si elle dépasse le seuil, la page ${h.a('high', 'hypertension')} décrit la suite habituelle.</p>
<p>Sources : ${h.src('esc2024')} ; ${h.src('cdc-measure')} ; ${h.src('nice')} ; ${h.src('jsh2019')} ; ${h.src('china2024')}.</p>
`;
  },
});
