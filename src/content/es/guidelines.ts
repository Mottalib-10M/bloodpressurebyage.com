import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('es', (a, b, c, d) => table(a, b, c, d, 'es'));
const ht = K.lo('esh2023', 'grade1');
const us = K.lo('accaha', 'stage1');
const at140 = K.GUIDELINE_IDS.filter((g) => K.classify(g, ht.s!, ht.d!).level >= 3 && K.classify(g, ht.s! - 1, ht.d! - 1).level < 3).length;

export default definePage({
  slug: 'clasificacion-presion-arterial',
  nav: 'Clasificación: 7 guías',
  card: 'ESC, ESH, AHA/ACC, NICE, China, Japón y OMS: qué nombre da cada una a la misma cifra.',
  title: 'Clasificación de la presión arterial 2026: siete guías',
  description: 'Clasificación de la presión arterial 2026 en siete guías: ESC, ESH, AHA/ACC, NICE, China, JSH y OMS. Dónde empieza la hipertensión en cada una y por qué varía.',
  h1: 'Clasificación de la presión arterial: siete guías, una misma cifra',
  intro: `La clasificación de la presión arterial cambia según la guía. Escriba una medición, su edad y su sexo: el verificador aplica las siete a la vez.`,
  resume: `Las siete grandes guías clínicas coinciden en lo esencial y discrepan en los nombres. ${K.num(at140)} de ellas (ESC 2024, ESH 2023, NICE NG136, China 2024, JSH 2025 y OMS 2021) sitúan el comienzo de la hipertensión en ${K.mmHg(ht.s!, ht.d!)} medidos en consulta; la estadounidense AHA/ACC lo adelanta a ${K.mmHg(us.s!, us.d!)} y llama «estadio 1» a la franja ${K.range('accaha', 'stage1')}. Por debajo del umbral, cada comité reparte la normalidad a su manera: la ESH distingue óptima, normal y normal-alta; la ESC 2024 solo «no elevada» y «elevada»; el NICE y la OMS no ponen escalones. Arriba, la ESH, China y Japón hablan de grados 1 a 3, mientras que la AHA/ACC y el NICE usan estadios. Todas aplican la misma regla: la cifra más alta, máxima o mínima, decide la categoría. Y todas piden confirmar el diagnóstico con mediciones repetidas, en días distintos o fuera de la consulta, antes de hablar de hipertensión. Ninguna cambia sus límites con la edad en adultos.`,
  faqs: [
    { q: '¿Por qué mi informe dice grado 1 y el de mi hermano estadio 1?', a: `Porque sus médicos usan guías distintas. «Grado 1» es el vocabulario de la ESH europea, de la guía china y de la japonesa, y empieza en ${K.mmHg(ht.s!, ht.d!)}. «Estadio 1» es el de la AHA/ACC estadounidense, que empieza en ${K.mmHg(us.s!, us.d!)}, y también el del NICE británico, que lo sitúa en ${K.mmHg(K.lo('nice', 'stage1').s!, K.lo('nice', 'stage1').d!)}. La misma palabra no siempre significa la misma franja.` },
    { q: '¿Cambió la guía estadounidense de hipertensión en 2025?', a: `La AHA y el ACC publicaron una nueva guía en 2025 que mantiene sin cambios las categorías de 2017: normal, elevada, estadio 1 y estadio 2. Propone una presión objetivo inferior a ${K.mmHg(us.s!, us.d!)} para la mayoría de los adultos tratados y habla de hipertensión grave por encima de ${K.mmHg(K.P.urgent.s, K.P.urgent.d)}. El verificador de este sitio aplica esas mismas categorías.` },
    { q: '¿Cuántas mediciones hacen falta para diagnosticar hipertensión?', a: `Nunca una sola. La OMS pide cifras de ${K.mmHg(ht.s!, ht.d!)} o más en dos días distintos; la guía china, en tres días distintos. El NICE británico confirma con una medición ambulatoria de 24 horas o con una serie de tomas en casa, y las guías europeas también valoran las mediciones fuera de la consulta. Su médico decide cuántas tomas necesita en su caso.` },
    { q: '¿Cambió la guía japonesa en 2025?', a: `Sí, pero no su clasificación. La Sociedad Japonesa de Hipertensión publicó su guía JSH 2025, aparecida completa en Hypertension Research en 2026: mantiene sin cambios los cortes de 2019 y fija como objetivo de tratamiento una presión inferior a ${K.mmHg(us.s!, us.d!)} para todos los pacientes, sea cual sea su edad.` },
  ],
  body: (h) => `
<h2>Clasificación de la presión arterial: siete comités, una medición</h2>
<p>Una guía clínica es un documento firmado por una sociedad científica o por un organismo público que resume los estudios disponibles y fija reglas de actuación. Para la presión arterial, cada comité tuvo que decidir dónde poner sus rayas, y lo hizo con datos parecidos pero con prioridades distintas: unos prefieren señalar antes a más personas para que cambien de hábitos, otros reservar la palabra hipertensión para quien probablemente necesitará tratamiento. El resultado es que una lectura de ${h.mmHg(135, 85)} recibe hasta cuatro nombres diferentes.</p>
${h.mini('bp', { t: 'Una cifra, siete clasificaciones', p: ['s', 'd'], d: { s: 135, d: 85, age: 50 } })}
<p>La tabla general resume los tres puntos que importan de cada guía: su categoría más baja, el comienzo de la hipertensión y la categoría superior. Debajo se detalla cada una.</p>
${h.compareTable('Las siete guías: categoría más baja, inicio de la hipertensión y categoría superior (mmHg)')}
<h2>Europa: la ESC 2024 y la ESH 2023</h2>
<p>Europa tiene dos guías vigentes que no usan la misma escala. La de la Sociedad Europea de Hipertensión (ESH), de 2023, mantiene los seis escalones clásicos, de óptima a grado 3, y es la que reproducen muchos informes y aparatos. La de la Sociedad Europea de Cardiología (ESC), de 2024, simplificó todo en tres grupos y creó la categoría «elevada» desde ${h.mmHg(h.lo('esc2024', 'elevated').s!, h.lo('esc2024', 'elevated').d!)}, con una mínima más baja que la de ninguna otra guía. Ambas coinciden en el umbral de hipertensión y en el umbral domiciliario de ${h.mmHg(h.lo('esc2024', 'hypertension', true).s!, h.lo('esc2024', 'hypertension', true).d!)}.</p>
${h.glTable('esc2024', 'Categorías ESC 2024 (consulta, mmHg)')}
<h2>Estados Unidos: la guía AHA/ACC de 2025</h2>
<p>El Colegio Americano de Cardiología y la Asociación Americana del Corazón bajaron en 2017 el umbral de hipertensión a ${h.mmHg(us.s!, us.d!)}, con una franja «elevada» solo para la máxima. La guía de 2025 conservó esas categorías y precisó que por encima de ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} se habla de hipertensión grave. Es la escala más estricta de las siete: muchas lecturas que en Europa serían normales o normal-altas aquí ya son estadio 1.</p>
${h.glTable('accaha', 'Categorías AHA/ACC 2025, iguales a las de 2017 (consulta, mmHg)')}
<h2>Reino Unido: el NICE NG136</h2>
<p>El Instituto Nacional para la Excelencia en la Salud y la Atención británico no tiene categorías por debajo del umbral: o se está por debajo de ${h.mmHg(h.lo('nice', 'stage1').s!, h.lo('nice', 'stage1').d!)} o se está en un estadio. Su particularidad es que exige confirmar fuera de la consulta, con un registro ambulatorio de 24 horas o con tomas en casa, y que tiene su propia tabla domiciliaria con un estadio 2 desde ${h.mmHg(h.lo('nice', 'stage2', true).s!, h.lo('nice', 'stage2', true).d!)}.</p>
${h.glTable('nice', 'Categorías NICE NG136 (consulta, mmHg)')}
<h2>Asia: la guía china de 2024 y la japonesa JSH 2025</h2>
<p>La revisión china de 2024 agrupa en una sola categoría «normal-alta» todo lo que va de ${h.range('china2024', 'highnormal')} y pide tres días distintos para diagnosticar. La JSH 2025 japonesa es la más detallada: separa normal-alta y elevada, y publica una escala domiciliaria completa, con límites ${h.num(h.lo('jsh2019', 'grade1').s! - h.lo('jsh2019', 'grade1', true).s!)} puntos más bajos que en la consulta. La revisión de 2025 conservó este cuadro de 2019 sin cambios.</p>
${h.glTable('jsh2019', 'Categorías JSH 2025 (consulta, mmHg)')}
<h2>La OMS: una sola línea para todo el mundo</h2>
<p>La directriz de la Organización Mundial de la Salud de 2021 está pensada para sistemas sanitarios de cualquier nivel de recursos, y por eso es la más sencilla: hipertensión desde ${h.mmHg(h.lo('who2021', 'hypertension').s!, h.lo('who2021', 'hypertension').d!)} en dos días distintos. Añade un matiz importante: en personas que ya tienen una enfermedad cardiovascular recomienda tratar también con una máxima entre ${h.num(130)} y ${h.num(ht.s! - 1)} (${h.src('who2021', 'directriz OMS 2021')}).</p>
<h2>Cómo saber qué guía sigue su médico</h2>
<p>El vocabulario del informe suele delatarla. «Óptima» y «normal-alta» vienen de la ESH; «no elevada» es de la ESC 2024; «elevada» con «estadio 1» desde ${h.num(us.s!)} es de la AHA/ACC; «grado I» en números romanos es japonés. Si tiene dudas, pregunte en la consulta: es una pregunta razonable y la respuesta le ayudará a leer sus propias cifras. Para lo que viene después del diagnóstico, la página de ${h.a('high', 'presión arterial alta')} recorre los grados, y la de ${h.a('home-measurement', 'medición en casa')} explica los umbrales domiciliarios. Las ${h.a('normal', 'cifras de tensión arterial normal')} y las particularidades de los ${h.a('older-adults', 'adultos mayores')} tienen su propia página.</p>
<p>Fuentes: ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}; ${h.src('nice')}; ${h.src('china2024')}; ${h.src('jsh2019')}; ${h.src('who2021')}.</p>
`,
});
