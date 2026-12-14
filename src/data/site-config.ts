/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://bloodpressurebyage.com";
export const SITE_NAMES: Record<string, string> = {"en": "Blood Pressure by Age", "es": "Blood Pressure by Age", "fr": "Blood Pressure by Age", "de": "Blood Pressure by Age"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "by Age";
export const LANG_TAGS: Record<string, string> = {"en": "en", "es": "es", "fr": "fr", "de": "de"};
export const OG_LOCALES: Record<string, string> = {"en": "en_GB", "es": "es_ES", "fr": "fr_FR", "de": "de_DE"};
export const LOCALE_TAG = 'en-GB';
export const CURRENCY = 'USD';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026';
/** Date du dernier vrai changement du contenu, écrite par scripts/date-maj.mjs avant chaque build (IV.8.2). Jamais à la main. */
export { date as LAST_UPDATED } from './date-maj.json';
/** Variante de squelette 1-3 (pied de page, place de la FAQ et des sources), tirée du domaine comme dans new-site.py. */
export const TRAME_VARIANTE = 3;
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"en": "Independent publisher of blood pressure reference charts and guideline comparisons", "es": "Editor independiente de tablas de presión arterial y comparativas de guías clínicas", "fr": "Éditeur indépendant de tableaux de tension artérielle et de comparatifs de recommandations", "de": "Unabhängiger Herausgeber von Blutdrucktabellen und Leitlinienvergleichen"};
export const AUTHOR_DESC: Record<string, string> = {"en": "Radif Partners is an independent publisher based in France. On this site it reads the blood pressure guidelines of the ESC/ESH, AHA/ACC, NICE, the Chinese and Japanese hypertension societies, the WHO and the AAP, and turns their published thresholds into a checker that classifies one reading under each of them, in your browser. It is not a medical provider and gives no diagnosis.", "es": "Radif Partners es un editor independiente con sede en Francia. En este sitio lee las guías de presión arterial de la ESC/ESH, el AHA/ACC, el NICE, las sociedades china y japonesa de hipertensión, la OMS y la AAP, y convierte sus umbrales publicados en un verificador que clasifica una medición según cada una, en su navegador. No es un proveedor sanitario y no emite diagnósticos.", "fr": "Radif Partners est un éditeur indépendant établi en France. Sur ce site, il lit les recommandations sur la tension artérielle de l'ESC/ESH, de l'AHA/ACC, du NICE, des sociétés chinoise et japonaise d'hypertension, de l'OMS et de l'AAP, et transforme leurs seuils publiés en un vérificateur qui classe une mesure selon chacune, dans votre navigateur. Ce n'est pas un professionnel de santé et il ne pose aucun diagnostic.", "de": "Radif Partners ist ein unabhängiger Herausgeber mit Sitz in Frankreich. Auf dieser Website liest er die Blutdruck-Leitlinien von ESC/ESH, AHA/ACC, NICE, der chinesischen und der japanischen Hypertonie-Gesellschaft, der WHO und der AAP und macht aus ihren veröffentlichten Grenzwerten einen Rechner, der einen Messwert nach jeder von ihnen einordnet, direkt im Browser. Er ist kein Gesundheitsdienstleister und stellt keine Diagnose."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"en": ["Blood pressure reference values by age and sex", "Hypertension guidelines (ESC/ESH, AHA/ACC, NICE, WHO)", "Paediatric blood pressure percentiles (AAP 2017)", "Home blood pressure measurement"], "es": ["Valores de presión arterial por edad y sexo", "Guías de hipertensión (ESC/ESH, AHA/ACC, NICE, OMS)", "Percentiles pediátricos de presión arterial (AAP 2017)", "Medición de la presión arterial en casa"], "fr": ["Valeurs de tension artérielle par âge et par sexe", "Recommandations sur l'hypertension (ESC/ESH, AHA/ACC, NICE, OMS)", "Percentiles de tension de l'enfant (AAP 2017)", "Automesure tensionnelle à domicile"], "de": ["Blutdruckwerte nach Alter und Geschlecht", "Hypertonie-Leitlinien (ESC/ESH, AHA/ACC, NICE, WHO)", "Blutdruck-Perzentilen bei Kindern (AAP 2017)", "Blutdruckmessung zu Hause"]};
export const CONTACT_EMAIL = "contact@bloodpressurebyage.com";
export const THEME_COLOR = '#9F1D35';
export const LOGO_SYMBOL = 'BP';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-V0R7LZRBB2';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zsmt81s0mr';
export const INDEXNOW_KEY = '9a3f0738bf058995d17ea82a099691e8';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: 'Radif Partners',  // éditeur de tous les sites du portefeuille (RECETTE §8)
  legalForm: '',  // vide : comme sur les autres sites du portefeuille
  street: '49 rue du Ressort',
  postalCode: '63000',
  city: 'Clermont-Ferrand',
  country: "France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city'];

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
