# Écrire une page de Blood Pressure by Age (bloodpressurebyage.com)

Notice pour qui écrit les pages. À lire en entier avant d'écrire, avec `~/Documents/GitHub/RECETTE-SITE.md`
(§0, §5, §6, §6.5, §7, §9, §9.3, §11, §17.4, §21).

**Le site** : la tension artérielle normale selon l'âge, le sexe et le pays. Site mondial, sans pays, en **anglais**
(`/en/`, langue principale), **espagnol** (`/es/`), **français** (`/fr/`) et **allemand** (`/de/`). Chaque page porte
en tête un vérificateur : on saisit systolique, diastolique, âge et sexe, et on obtient la catégorie selon **sept
recommandations côte à côte** : ESC 2024 (Europe), ESH 2023 (Europe), ACC/AHA 2017 (États-Unis, catégories
reprises telles quelles par la recommandation AHA/ACC 2025), NICE NG136 (Royaume-Uni), Chine 2024, JSH 2019 (Japon),
OMS 2021. Enfants : AAP 2017. Grossesse : ACOG et NICE NG133. Éditeur : la société **Radif Partners** (jamais un nom de
personne).

**L'angle, ce que les concurrents ne font pas** : les tableaux « par âge » qui rankent (apollo247, casacochecurro…) ne
citent aucune source et se contredisent ; certains sont des fermes de contenu ; les articles (tuasaude…) n'ont pas
d'outil ; **personne ne compare les recommandations des différents pays**. Nous : des moyennes par âge et sexe tirées
d'une enquête publique nommée, la règle qui ne change pas avec l'âge chez l'adulte (les seuils sont les mêmes à 30 et
à 70 ans, seule la cible de traitement varie), et la même mesure classée par sept recommandations.

## Santé (YMYL) : interdits non négociables

- **Ton prudent.** Une catégorie décrit une mesure face à un seuil publié, **pas un diagnostic**. Le diagnostic se pose
  chez le médecin sur des mesures répétées (cabinet, domicile, MAPA). Toujours renvoyer au médecin, à l'infirmier, au
  pharmacien ou à la sage-femme pour un cas personnel. Jamais de conseil de traitement (« arrêtez », « prenez »,
  doses), jamais de promesse (« guérir », « faire baisser de 10 points en une semaine », « garanti », « miracle »).
- **Urgence** : dire clairement, quand le sujet s'y prête, qu'une tension à 180/120 ou plus avec douleur thoracique,
  essoufflement, faiblesse, trouble de la vue ou de la parole impose d'appeler les urgences (le chiffre se tire du kit :
  `h.P.urgent`). En grossesse : zone sévère = avis le jour même.
- **Aucun chiffre non sourcé.** Tout seuil vient du kit (`h.range`, `h.lo`, `h.classify`, `h.P…`). Un nombre absent du
  kit ne s'écrit pas, sauf s'il vient d'une source officielle déjà présente dans `params-2026.json > sources` et que tu
  l'as lue : alors cite-la avec `h.src(clé)`. Pas de statistique inventée (« 1 adulte sur 3 »…) sans source.
- Pas de marque de tensiomètre, de médicament, de clinique, d'assureur. Aucun lien vers un autre site du portefeuille
  (`~/Documents/GitHub/_trame/domaines-ovh.txt`), en particulier **aucun lien vers un site IMC**.
- Liens externes : seulement `h.src(clé)`.
- Pas de tiret cadratin (—) ; le demi-cadratin (–) seulement entre deux chiffres (« 120–129 »). Pas de « it's important
  to note », « dive into », « delve », « Moreover », « Additionally », « Furthermore », « unlock », « il est important de
  noter », « plongeons », « es importante señalar », « es wichtig zu beachten », pas d'émoji, pas de conclusion qui résume.
- Pas de liste à puces quand une phrase suffit. Voix humaine, phrases de longueur variable, le chiffre d'abord.

## Écrit pour la langue, pas traduit

Chaque langue vise **ses** requêtes mesurées au Keyword Planner (tous pays, 2026-10-31) et ses usages :
- **en** : « blood pressure chart » et « blood pressure chart by age » (accueil), « normal blood pressure », « low blood
  pressure », « normal blood pressure for women / for men », « high blood pressure range », « blood pressure range ».
- **es** : « presión arterial normal » et « tensión arterial normal » (100 k – 1 M) ; vocabulaire « máxima / mínima »,
  « tensiómetro », exemples d'Espagne **et** d'Amérique latine (lecteurs du Mexique, de Colombie, d'Argentine…), sans
  privilégier un pays.
- **fr** : « tension normale », « tension normale femme » ; usage français du **cmHg** (« 12/8 », « 14/9 ») à expliquer
  et convertir à partir du kit (`${h.dec(h.lo('esh2023', 'grade1').s / 10)}` donne « 14 »), jamais tapé à la main,
  « automesure », « MAPA », « HTA ».
- **de** : « Blutdruck Tabelle », « Blutdruckwerte », « normaler Blutdruck » ; vocabulaire « oberer / unterer Wert »,
  « hochnormal », « Praxisblutdruck », « Langzeitblutdruckmessung », « Selbstmessung » ; lecteurs d'Allemagne,
  d'Autriche et de Suisse (la Deutsche Hochdruckliga suit l'ESH : ne pas la citer comme source si elle n'est pas dans
  `sources`).
Une page d'une langue n'est jamais la traduction d'une autre : même sujet, même kit, mais angle, exemples, questions
de FAQ et tournures propres à ses lecteurs.

## Les fichiers

- `src/content/defs.ts` (ne pas modifier) : id, groupe, outil en tête et ses valeurs, pages liées, sources.
- **Une page = un fichier par langue** : `src/content/<lang>/<id>.ts`, `export default definePage({...})`
  (import `{ definePage } from '../../lib/page-types'`). Modèle de structure : `src/content/en/normal.ts`
  (copier la structure, **jamais les phrases**).
- Accueil : `src/content/<lang>/_home.ts`, `export default defineHome({...})`. Modèle : `src/content/en/_home.ts`.
- Pages de service indexables, à écrire en Astro par langue : `src/pages/<lang>/<slug-about>.astro` et
  `src/pages/<lang>/<slug-method>.astro` (slugs dans `src/i18n/routes.ts`). Modèles : `src/pages/en/about.astro`,
  `src/pages/en/method.astro`. La page méthode dit : d'où vient chaque seuil (les sept recommandations, avec
  `h.src`), la règle « le plus haut des deux chiffres », cabinet contre domicile, enfants (tableau 6 et plafonds),
  grossesse, l'enquête des moyennes et ses limites, les tests (chaque borne testée un mmHg en dessous et pile), et ce
  que l'outil ne fait pas (risque cardiovasculaire, cible de traitement, MAPA). Tous les chiffres viennent du kit
  (`const h = helpers('fr')` dans le frontmatter).

`PageText` :

| Champ | Règle |
|---|---|
| `slug` | minuscules latines et tirets, sans année, **dans la langue** (`tension-normale-femme`, `blutdruck-frauen`) |
| `nav`, `card` | libellé court du menu ; une phrase pour les cartes |
| `title` | **50 à 60 caractères**, contient **2026**, **terme-clé en tête** (« Normal Blood Pressure for Women 2026: … », « Tension normale femme 2026 : … »). Jamais How/What/Cómo/Qué/Comment/Quelle/Wie/Was/Calculator/Rechner/un nom de pays en tête. Unique sur le site |
| `description` | **150 à 160 caractères**, contient 2026, unique |
| `h1`, `intro` | `intro` : une phrase qui dit quoi saisir dans le vérificateur |
| `resume` | **UN** paragraphe de 130 à 170 mots : la réponse directe, chiffres du kit compris |
| `faqs` | 3 à 6 vraies questions (telles qu'on les tape), réponses **40 à 90 mots** (vise 50 à 75), avec chiffre et condition ; **une question n'existe qu'une fois sur tout le site**, accueil compris, toutes langues comprises |
| `body(h)` | HTML (`h2`, `h3`, `p`, `ul`, tableaux du kit, `h.box`). **≥ 650 mots de prose hors tableaux** (vise 750 à 950). Au moins 2 `h2`. **1 à 3 mini-simulateurs** (`h.mini`), au moins un, placé après le premier paragraphe |

Le texte qui distingue une page doit être **en tête** (les 12 000 premiers caractères sont seuls comparés) ; deux pages
du site ne dépassent pas 30 % de similarité (chiffres neutralisés, tableaux exclus) : choisir des sous-sujets dont le
**vocabulaire** diffère, pas seulement les chiffres.

## Le kit (`h` dans `body`, et dans `resume(h)` de l'accueil)

Pour un `resume` de page (chaîne, pas fonction), écrire au niveau du module :
`import { makeKit } from '../../lib/kit'; import { table } from '../../lib/table'; const K = makeKit('fr', (a, b, c, d) => table(a, b, c, d, 'fr'));`
puis `${K.range('esh2023', 'optimal')}`.

```ts
h.P                                   // params-2026.json : P.urgent {s,d}, P.low {s,d}, P.orthostatic {s,d,minutes},
                                      // P.pregnancy {htn, severe, weeks}, P.adultMeans {survey, years, rows}, P.children…
h.GUIDELINE_IDS                       // ['esc2024','esh2023','accaha','nice','china2024','jsh2019','who2021']
h.gl('esh2023') · h.glShort('accaha') // nom de la recommandation dans la langue
h.cat('esh2023', 'highnormal')        // nom de la catégorie dans la langue
h.range('esh2023', 'highnormal')      // « 130–139 / 85–89 » (systolique / diastolique) ; h.range(id, key, true) = seuils à domicile
h.lo('accaha', 'stage1')              // bornes basses { s: 130, d: 80 } (null si la catégorie ne s'atteint pas par ce chiffre)
h.classify('nice', 135, 85)           // { key, name, level (1 normal … 3 hypertension … 5-6 sévère), isolatedSystolic }
h.means(47)                           // moyennes de l'enquête pour cet âge : { from, to, m: [sys, dia], f: [sys, dia] }
h.MEANS                               // les trois tranches : 18–39, 40–59, 60+ (NHANES 2001–2008, États-Unis, mesure par un médecin)
h.P.adultMeans.all                    // { m, f, both } moyennes de tous les adultes (ajustées sur l'âge)
h.P.prevalence                        // part des adultes hypertendus (≥ 130/80 ou traités, NHANES 2021–2023) par âge et sexe,
                                      // .all, .aware (le savent), .treated, .controlled ; source 'prevalence'. h.pct(0.234) « 23.4% »
h.P.homeProtocol                      // { days {min 3, max 7}, perSession 2, gapMinutes [1,2], restMinutes 5, avoidMinutes 30 }
h.child(8, 'f')                       // { screen: [sys, dia] } valeur de dépistage AAP (tableau 6) ; h.CHILD.P.ceilings, .adolescent
h.pregnancy(142, 88, 24)              // { key: 'normal'|'chronic'|'gestational'|'severe', ... }
h.orthostatic(130, 80, 108, 76)       // { dropS, dropD, positive }
h.pulse(s, d), h.map(s, d)            // pression pulsée, pression artérielle moyenne
h.num(x) · h.dec(x, 1) · h.pct(0.3) · h.day(iso) · h.mmHg(120, 80) « 120/80 mmHg »
h.a(id, texte)                        // lien interne (ids de defs.ts, 'home', 'method', 'about'…)
h.src(clé, texte?)                    // lien vers une source citée (clés de params-2026.json > sources)
h.box(titre, html)                    // encadré
h.mini(kind, { t: 'titre', p: ['champs montrés'], d: { défauts } })
// Tableaux tout faits (données, exclus de la comparaison) :
h.glTable('esh2023', légende?)        // catégories d'une recommandation avec leurs plages
h.compareTable(légende?)              // les sept côte à côte
h.readingTable(135, 85, légende?)     // une mesure classée par les sept
h.ageTable(légende?)                  // moyennes par âge et sexe (enquête)
h.childTable(légende?)                // AAP 2017 par âge, garçons et filles
h.homeTable(légende?)                 // seuils à domicile
h.table(entêtes, lignes, légende?, alignements?)
```

## Ce qui est vérifié, ce qui ne l'est pas (à respecter dans le texte)

- **Enfants** : le site n'a PAS les tables de percentiles 4 et 5 de l'AAP (elles dépendent de la taille). Il a le
  tableau 6 (valeurs de dépistage, 90e percentile au 5e percentile de taille : sous cette valeur, la tension est
  normale quelle que soit la taille) et les plafonds fixes (≥ 130/80 : au moins stade 1 ; ≥ 140/90 : stade 2 à toute
  taille). Entre les deux, la catégorie dépend de la taille : le vérificateur le dit. Ne jamais écrire un 90e ou 95e
  percentile pour un âge.
- **Moyennes par âge** : une seule source, NHANES 2001–2008 (CDC), trois tranches seulement, population des
  États-Unis. Le dire honnêtement (pas de tranche de 10 ans, données anciennes, la systolique monte avec l'âge, la
  diastolique baisse après 60 ans). Aucune autre moyenne par âge (pas de « 65 ans : 147/87 » inventé).
- **NHS** : sous 90/60 = tension basse ; ≥ 140/90 au cabinet, ≥ 135/85 à domicile = hypertension. Le « idéal 90/60 à
  120/80 » n'est **plus** sur le site du NHS : ne pas l'écrire.
- **ACC/AHA** : catégories de 2017, reprises à l'identique par la recommandation AHA/ACC 2025 (source `aha2025`),
  qui vise une cible < 130/80 et parle de « severe hypertension » au-dessus de 180/120. Pas de seuils à domicile
  américains dans le kit (non vérifiés).
- **ESC 2024** : « non-elevated » < 120/70 (oui, 70 de diastolique), « elevated » 120–139 ou 70–89, hypertension
  ≥ 140/90 ; à domicile ≥ 135/85. Mesure à domicile : matin et soir, 2 mesures à 1–2 min d'intervalle, 3 à 7 jours.
- **JSH** : une JSH 2025 a été publiée (Hypertens Res 2026) avec une cible < 130/80 ; le site garde la classification
  JSH 2019, seule vérifiée. On peut le dire, sans affirmer ce que change la 2025.
- **Chine 2024** : diagnostic à 140/90 sur trois jours différents ; « normale haute » 120–139 / 80–89.
- **OMS** : diagnostic ≥ 140/90 sur deux jours différents ; traitement aussi entre 130 et 139 de systolique en cas de
  maladie cardiovasculaire (OMS 2021).
- **Grossesse** : ≥ 140/90 sur deux mesures à 4 h d'intervalle ; sévère ≥ 160/110 ; avant 20 SA = hypertension
  chronique, après = gestationnelle ; prééclampsie = hypertension après 20 SA + protéinurie ou signe de gravité.
- **Hypotension orthostatique** : baisse ≥ 20 systolique ou ≥ 10 diastolique dans les 3 minutes du lever.

## Calculateurs (`tool`, `h.mini`) et leurs champs

| Clé | Champs |
|---|---|
| `bp` | `s` (systolique) · `d` (diastolique) · `age` · `sex` (`'f'`/`'m'`) ; sous l'âge adulte de l'AAP, bascule sur l'enfant |
| `child` | `age` (1–17) · `sex` · `s` · `d` ; résultats : normal, au-dessus du dépistage (dépend de la taille), « au moins » élevée / stade 1, stade 2 ; dès 13 ans : catégories fixes |
| `pregnancy` | `s` · `d` · `wk` (semaine) |
| `ortho` | `ls` · `ld` (allongé) · `ss` · `sd` (debout) |
| `pulse` | `s` · `d` |
| `home` | `ms` · `md` (moyenne du matin) · `es` · `ed` (moyenne du soir) |

## Contrôle

`PAGE_FILES=<id> PAGE_LANGS=<lang> npx vitest run tests/pages.test.ts` doit passer pour chaque fichier écrit.
