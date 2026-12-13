import type { Locale } from './routes';
const en = {
  updatedOn: 'Checked on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Compiled by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Questions people ask', relatedCalculators: 'Read next', sourcesTitle: 'Where the thresholds come from', writtenBy: 'Compiled by',
  asOf: 'Guidelines in force in', lastUpdated: 'last updated',
  footerValidated: 'Thresholds from ESC, ESH, AHA/ACC, NICE, the Chinese and Japanese hypertension societies, WHO and AAP',
  footerBrowser: 'Computed in your browser · no account · nothing you type leaves your device',
  footerDisclaimer: 'Independent site published by Radif Partners, a company based in France. It is not a medical service and gives no diagnosis: a category shown here describes one reading against a published threshold. Hypertension is diagnosed by a doctor on repeated measurements. If you have chest pain, shortness of breath, weakness or trouble speaking with a very high reading, call emergency services.',
  footerPopular: 'Most read',
  notFound: 'This page does not exist. The checker on the home page classifies one blood pressure reading under seven guidelines, with the averages for your age and sex.',
  readMore: 'Read the full answer',
  estimate: 'One reading is not a diagnosis. The categories are those published by each guideline for office measurements; your doctor confirms high blood pressure on repeated readings, at home or over 24 hours, and decides on treatment. This site does not replace a medical consultation.',
  langName: 'English',
};
type UI = typeof en;
const es: UI = {
  updatedOn: 'Revisado el', editorialPolicy: 'Política editorial', contactLabel: 'Contacto', reviewedBy: 'Elaborado por',
  skipToContent: 'Ir al contenido', mainNav: 'Navegación principal', breadcrumbLabel: 'Ruta de navegación', breadcrumbHome: 'Inicio', menuOpen: 'Abrir el menú',
  faqTitle: 'Preguntas frecuentes', relatedCalculators: 'Siga leyendo', sourcesTitle: 'De dónde vienen los umbrales', writtenBy: 'Elaborado por',
  asOf: 'Guías vigentes en', lastUpdated: 'actualizado el',
  footerValidated: 'Umbrales de la ESC, la ESH, el AHA/ACC, el NICE, las sociedades china y japonesa de hipertensión, la OMS y la AAP',
  footerBrowser: 'Cálculo en su navegador · sin cuenta · nada de lo que escribe sale de su dispositivo',
  footerDisclaimer: 'Sitio independiente publicado por Radif Partners, empresa con sede en Francia. No es un servicio médico ni emite diagnósticos: la categoría que se muestra describe una medición frente a un umbral publicado. La hipertensión la diagnostica un médico con mediciones repetidas. Si tiene dolor en el pecho, falta de aire, debilidad o dificultad para hablar con una cifra muy alta, llame a urgencias.',
  footerPopular: 'Lo más leído',
  notFound: 'Esta página no existe. El verificador de la página de inicio clasifica una medición de presión arterial según siete guías, con los promedios de su edad y sexo.',
  readMore: 'Leer la respuesta completa',
  estimate: 'Una medición no es un diagnóstico. Las categorías son las que publica cada guía para la toma en consulta; su médico confirma la hipertensión con mediciones repetidas, en casa o durante 24 horas, y decide el tratamiento. Este sitio no sustituye una consulta médica.',
  langName: 'Español',
};
const fr: UI = {
  updatedOn: 'Vérifié le', editorialPolicy: 'Charte éditoriale', contactLabel: 'Contact', reviewedBy: 'Rédigé par',
  skipToContent: 'Aller au contenu', mainNav: 'Navigation principale', breadcrumbLabel: 'Fil d’Ariane', breadcrumbHome: 'Accueil', menuOpen: 'Ouvrir le menu',
  faqTitle: 'Questions fréquentes', relatedCalculators: 'À lire ensuite', sourcesTitle: 'D’où viennent les seuils', writtenBy: 'Rédigé par',
  asOf: 'Recommandations en vigueur en', lastUpdated: 'mis à jour le',
  footerValidated: 'Seuils de l’ESC, de l’ESH, de l’AHA/ACC, du NICE, des sociétés chinoise et japonaise d’hypertension, de l’OMS et de l’AAP',
  footerBrowser: 'Calcul dans votre navigateur · sans compte · rien de ce que vous saisissez ne quitte votre appareil',
  footerDisclaimer: 'Site indépendant publié par Radif Partners, société établie en France. Ce n’est pas un service médical et il ne pose aucun diagnostic : la catégorie affichée décrit une mesure face à un seuil publié. L’hypertension se diagnostique chez le médecin, sur des mesures répétées. En cas de douleur thoracique, d’essoufflement, de faiblesse ou de trouble de la parole avec une tension très élevée, appelez le 15 ou le 112.',
  footerPopular: 'Les plus lues',
  notFound: 'Cette page n’existe pas. Le vérificateur de la page d’accueil classe une mesure de tension selon sept recommandations, avec les moyennes de votre âge et de votre sexe.',
  readMore: 'Lire la réponse complète',
  estimate: 'Une mesure n’est pas un diagnostic. Les catégories sont celles que publie chaque recommandation pour la mesure au cabinet ; votre médecin confirme l’hypertension sur des mesures répétées, à domicile ou sur 24 heures, et décide du traitement. Ce site ne remplace pas une consultation médicale.',
  langName: 'Français',
};
const de: UI = {
  updatedOn: 'Geprüft am', editorialPolicy: 'Redaktionelle Grundsätze', contactLabel: 'Kontakt', reviewedBy: 'Erstellt von',
  skipToContent: 'Zum Inhalt', mainNav: 'Hauptnavigation', breadcrumbLabel: 'Brotkrumen', breadcrumbHome: 'Startseite', menuOpen: 'Menü öffnen',
  faqTitle: 'Häufige Fragen', relatedCalculators: 'Weiterlesen', sourcesTitle: 'Woher die Grenzwerte stammen', writtenBy: 'Erstellt von',
  asOf: 'Gültige Leitlinien', lastUpdated: 'aktualisiert am',
  footerValidated: 'Grenzwerte von ESC, ESH, AHA/ACC, NICE, der chinesischen und der japanischen Hypertonie-Gesellschaft, WHO und AAP',
  footerBrowser: 'Berechnung im Browser · ohne Konto · Ihre Eingaben verlassen Ihr Gerät nicht',
  footerDisclaimer: 'Unabhängige Website von Radif Partners, einem Unternehmen mit Sitz in Frankreich. Sie ist kein medizinischer Dienst und stellt keine Diagnose: Die angezeigte Kategorie beschreibt einen Messwert im Vergleich zu einem veröffentlichten Grenzwert. Bluthochdruck stellt eine Ärztin oder ein Arzt anhand wiederholter Messungen fest. Bei Brustschmerz, Atemnot, Schwäche oder Sprachstörungen mit sehr hohem Wert rufen Sie den Notruf 112.',
  footerPopular: 'Meistgelesen',
  notFound: 'Diese Seite gibt es nicht. Der Rechner auf der Startseite ordnet einen Blutdruckwert nach sieben Leitlinien ein, mit den Durchschnittswerten für Ihr Alter und Geschlecht.',
  readMore: 'Ganze Antwort lesen',
  estimate: 'Ein Messwert ist keine Diagnose. Die Kategorien sind die, die jede Leitlinie für die Praxismessung veröffentlicht; Ihre Ärztin oder Ihr Arzt bestätigt Bluthochdruck mit wiederholten Messungen, zu Hause oder über 24 Stunden, und entscheidet über die Behandlung. Diese Website ersetzt keinen Arztbesuch.',
  langName: 'Deutsch',
};
const ALL: Record<Locale, UI> = { en, es, fr, de };
export function t(lang: Locale) { return ALL[lang]; }
