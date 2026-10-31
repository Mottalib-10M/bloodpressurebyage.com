import type { Locale } from '../i18n/routes';
/** One embeddable checker per language (/embed/<slug>/). */
export const EMBEDS: Record<Locale, { slug: string; title: string; credit: string }> = {
  en: { slug: 'blood-pressure', title: 'Blood pressure checker: one reading, seven guidelines', credit: 'seven guidelines side by side · not a diagnosis' },
  es: { slug: 'presion-arterial', title: 'Verificador de presión arterial: una medición, siete guías', credit: 'siete guías lado a lado · no es un diagnóstico' },
  fr: { slug: 'tension-arterielle', title: 'Vérificateur de tension : une mesure, sept recommandations', credit: 'sept recommandations côte à côte · pas un diagnostic' },
  de: { slug: 'blutdruck', title: 'Blutdruck-Rechner: ein Messwert, sieben Leitlinien', credit: 'sieben Leitlinien nebeneinander · keine Diagnose' },
};
