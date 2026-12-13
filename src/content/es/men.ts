import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('es', (a, b, c, d) => table(a, b, c, d, 'es'));
const [young, mid, old] = K.MEANS;
const acc = (k: string) => K.lo('accaha', k);
const g1 = K.lo('esh2023', 'grade1');
const PR = K.P.prevalence;

export default definePage({
  slug: 'presion-arterial-hombres',
  nav: 'Presión arterial en hombres',
  card: 'Promedios masculinos por edad, la mínima alta de la mediana edad y la hipertensión que nadie nota.',
  title: 'Presión arterial normal en hombres 2026: promedios y riesgo',
  description: `Presión arterial normal en hombres 2026: media de ${young.m[0]}/${young.m[1]} de 18 a 39 años, mínima más alta hacia los 50 y por qué tantos jóvenes tienen hipertensión sin saberlo.`,
  h1: 'Presión arterial normal en hombres: promedios, mínima alta y diagnóstico tardío',
  intro: `La presión arterial normal en hombres tiene los mismos límites que en mujeres, con otros promedios. Escriba sus cifras y su edad para verlos.`,
  resume: `Para un hombre adulto, la presión arterial normal tiene los mismos límites que para una mujer: por debajo de ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} según la AHA/ACC estadounidense y, en Europa, normal hasta ${K.mmHg(K.lo('esh2023', 'highnormal').s! - 1, K.lo('esh2023', 'highnormal').d! - 1)} según la ESH, con hipertensión desde ${K.mmHg(g1.s!, g1.d!)} en casi todas las guías. Lo que distingue a los hombres es el recorrido. En la encuesta ${K.P.adultMeans.survey}, los de ${young.from} a ${young.to} años tenían de media ${K.mmHg(young.m[0], young.m[1])}, claramente por encima de las mujeres de su edad; entre ${mid.from} y ${mid.to} años la media pasaba a ${K.mmHg(mid.m[0], mid.m[1])}, con la mínima más alta de todos los grupos, y a partir de los ${old.from}, a ${K.mmHg(old.m[0], old.m[1])}. Con el criterio estadounidense, el ${K.pct(PR.rows[0].m)} de los hombres jóvenes ya tenía hipertensión en la encuesta de 2021 a 2023, casi el doble que las mujeres de su edad. Como la presión alta no suele dar síntomas, muchos lo descubren tarde, en un reconocimiento de empresa o en urgencias.`,
  faqs: [
    { q: '¿Qué tensión es normal en un hombre de 30 años?', a: `A los 30 se aplican los límites de cualquier adulto: normal por debajo de ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} para la AHA/ACC y hasta ${K.mmHg(K.lo('esh2023', 'highnormal').s! - 1, K.lo('esh2023', 'highnormal').d! - 1)} para la ESH. La media de los hombres de ${young.from} a ${young.to} años en la encuesta ${K.P.adultMeans.survey} era ${K.mmHg(young.m[0], young.m[1])}. Estar algo por encima de esa media no es en sí un problema si sigue dentro de la categoría normal.` },
    { q: '¿Es normal tener la mínima alta a los 40?', a: `Es frecuente, pero no es normal en el sentido de las guías. Entre los ${mid.from} y los ${mid.to} años la mínima media de los hombres llegaba a ${K.num(mid.m[1])}, la más alta de todas las franjas. Una mínima de ${K.num(acc('stage1').d!)} a ${K.num(g1.d! - 1)} ya es estadio 1 para la AHA/ACC, y desde ${K.num(g1.d!)} es hipertensión en todas las guías, aunque la máxima sea normal.` },
    { q: '¿Hacer pesas sube la presión arterial?', a: `Durante un esfuerzo intenso de fuerza la presión sube mucho, pero solo unos segundos o minutos. Lo que cuenta para clasificarla es la cifra en reposo, así que no se mida justo después de entrenar. Las guías recomiendan la actividad física regular; si usted ya tiene la presión alta, pregunte a su médico qué tipo de ejercicio le conviene.` },
    { q: '¿Cuántas personas tienen hipertensión sin saberlo?', a: `En la encuesta estadounidense de 2021 a 2023, solo el ${K.pct(PR.aware)} de los adultos con hipertensión sabía que la tenía, el ${K.pct(PR.treated)} estaba en tratamiento y apenas el ${K.pct(PR.controlled)} la tenía controlada. Son datos de Estados Unidos, con su umbral de ${K.mmHg(acc('stage1').s!, acc('stage1').d!)}, pero muestran lo fácil que es pasarla por alto sin medirse.` },
  ],
  body: (h) => `
<h2>Presión arterial normal en hombres: un recorrido distinto</h2>
<p>Los hombres empiezan la vida adulta con la presión más alta que las mujeres y la mantienen así durante décadas. La diferencia no está en los límites, que son idénticos, sino en cuántos hombres los cruzan y cuándo. En la encuesta ${h.P.adultMeans.survey}, la máxima media de los hombres de ${h.num(young.from)} a ${h.num(young.to!)} años superaba en ${h.num(young.m[0] - young.f[0])} puntos a la de las mujeres; en la franja siguiente, la ventaja se reducía a ${h.num(mid.m[0] - mid.f[0])}, y después de los ${h.num(old.from)} se invertía.</p>
${h.mini('bp', { t: 'Su presión frente a las guías y al promedio masculino', p: ['s', 'd', 'age'], d: { s: 128, d: 84, age: 42, sex: 'm' } })}
<p>Con la edad que escriba, el simulador muestra el promedio de los hombres de su franja. Úselo como referencia, no como meta: el objetivo, si alguna vez hace falta uno, lo fija su médico.</p>
<h2>Los promedios masculinos por edad</h2>
<p>Las cifras proceden de una única encuesta, la de salud y nutrición de Estados Unidos, con mediciones hechas por médicos. Son tres franjas amplias, no décadas, y datos antiguos; no existen en este sitio promedios equivalentes para España, México, Colombia o Argentina que hayamos podido verificar.</p>
${h.ageTable('Presión arterial media por edad y sexo, encuesta ' + h.P.adultMeans.survey + ' (mmHg)')}
<p>El dato que más llama la atención es la mínima. Entre los ${h.num(mid.from)} y los ${h.num(mid.to!)} años, la de los hombres llega a ${h.num(mid.m[1])} de media y después vuelve a bajar a ${h.num(old.m[1])}. Esa mínima alta de la mediana edad tiene un nombre cuando supera el umbral sola: hipertensión diastólica aislada. Se ve sobre todo en la mediana edad, a menudo junto con sobrepeso, alcohol o apnea del sueño, y suele pasar inadvertida porque la máxima parece correcta.</p>
<h2>Hipertensión temprana y silenciosa</h2>
<p>Con el criterio estadounidense de ${h.mmHg(acc('stage1').s!, acc('stage1').d!)}, la encuesta de 2021 a 2023 contó hipertensión en el ${h.pct(PR.rows[0].m)} de los hombres de ${h.num(PR.rows[0].from)} a ${h.num(PR.rows[0].to!)} años, frente al ${h.pct(PR.rows[0].f)} de las mujeres; en el conjunto de los adultos, el ${h.pct(PR.all.m)} de los hombres y el ${h.pct(PR.all.f)} de las mujeres (${h.src('prevalence', 'CDC, NHANES 2021–2023')}). Con el umbral europeo de ${h.mmHg(g1.s!, g1.d!)} las cifras serían menores, pero el patrón es el mismo.</p>
<p>La presión alta casi nunca duele. No da dolor de cabeza fiable, ni enrojecimiento, ni nerviosismo que avise. Por eso muchos hombres jóvenes se enteran por casualidad: en el reconocimiento médico de la empresa, en el examen para la licencia o el carné de conducir, en una donación de sangre o al acudir por otro motivo. Una cifra alta en uno de esos controles no es un diagnóstico, pero sí una razón para repetir la medición en casa durante unos días y llevar el registro al médico.</p>
${h.box('Antes de un reconocimiento médico', `<p>Llegue con tiempo, sin haber fumado ni tomado café en la media hora previa, y pida sentarse unos minutos antes de la toma. Si la cifra sale alta, pregunte si pueden repetirla al final de la visita. Una sola lectura tras subir escaleras o con prisa no representa su presión habitual.</p>`)}
<h2>Lo que más mueve la cifra en los hombres</h2>
<p>Las guías europeas y estadounidenses citan los mismos factores modificables: el peso, la sal, el alcohol, el sedentarismo y el sueño. En muchos hombres pesa especialmente el alcohol, porque su efecto sobre la presión se nota con consumos que socialmente parecen moderados, y la apnea del sueño, sospechosa cuando hay ronquidos fuertes, pausas respiratorias y cansancio diurno. Ninguno de estos factores se corrige con una promesa rápida; se habla con el médico, que valora el conjunto.</p>
<p>El deporte merece un apunte. Durante el esfuerzo la presión sube, sobre todo con cargas pesadas, y eso es normal; lo que se clasifica es la cifra en reposo. Medirse en el gimnasio, recién terminado el entrenamiento, da números que no sirven para compararse con ninguna tabla.</p>
<h2>Después de los 60</h2>
<p>A partir de los ${h.num(old.from)} la máxima media masculina sigue subiendo, hasta ${h.num(old.m[0])}, mientras la mínima baja. El problema deja de ser la mínima y pasa a ser la máxima, a menudo como hipertensión sistólica aislada. La página de ${h.a('older-adults', 'presión arterial en adultos mayores')} trata esa etapa, la de ${h.a('high', 'presión arterial alta')} los grados y el umbral de urgencia, y la de ${h.a('women', 'presión arterial en mujeres')} el recorrido femenino para comparar. Los ${h.a('normal', 'valores de tensión arterial normal')} se explican guía por guía en su propia página.</p>
<p>Fuentes: ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}; ${h.src('survey')}.</p>
`,
});
