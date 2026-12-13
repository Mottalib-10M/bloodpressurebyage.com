import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('es', (a, b, c, d) => table(a, b, c, d, 'es'));
const old = K.MEANS[2];
const g1 = K.lo('esh2023', 'grade1');
const O = K.P.orthostatic;
const PR = K.P.prevalence.rows[2];

export default definePage({
  slug: 'presion-arterial-adultos-mayores',
  nav: 'Presión en adultos mayores',
  card: 'El mito de «100 más la edad», la máxima que sube, la mínima que baja y los mareos al levantarse.',
  title: 'Presión arterial en adultos mayores 2026: después de los 60',
  description: `Presión arterial en adultos mayores 2026: mismos límites a toda edad, medias de ${old.m[0]}/${old.m[1]} y ${old.f[0]}/${old.f[1]} tras los 60 y por qué «100 más la edad» no está en ninguna guía.`,
  h1: 'Presión arterial en adultos mayores: lo que cambia y lo que no',
  intro: `La presión arterial en adultos mayores se juzga con los mismos límites que a los 30 años. Escriba sus cifras y su edad para ver la categoría y el promedio.`,
  resume: `En las personas mayores, la presión arterial se clasifica con los mismos límites que a los 30 años: ninguna de las siete guías tiene una tabla aparte para los 65, los 75 o los 85. La hipertensión empieza en ${K.mmHg(g1.s!, g1.d!)} en casi todas ellas y en ${K.mmHg(K.lo('accaha', 'stage1').s!, K.lo('accaha', 'stage1').d!)} en la estadounidense. Lo que cambia con la edad es el promedio: en la encuesta ${K.P.adultMeans.survey}, los hombres de ${old.from} años o más tenían de media ${K.mmHg(old.m[0], old.m[1])} y las mujeres ${K.mmHg(old.f[0], old.f[1])}, con la máxima más alta y la mínima más baja que en la mediana edad. Esa media no es un objetivo ni una prueba de que la presión «deba» subir. La regla popular de «100 más la edad» para la máxima no aparece en ninguna guía actual. Lo que sí cambia es la forma de tratar: las guías admiten objetivos más flexibles en personas muy mayores o frágiles y piden vigilar los mareos al levantarse, una bajada de ${K.num(O.s)} puntos de máxima o ${K.num(O.d)} de mínima en los ${K.num(O.minutes)} minutos siguientes.`,
  faqs: [
    { q: '¿Es verdad que la máxima normal es 100 más la edad?', a: `No. Es una regla antigua que todavía se oye en muchas familias, pero ninguna de las siete guías la recoge. Con ella, una persona de 70 años con ${K.mmHg(170, 85)} parecería normal, cuando para la ESH esa cifra es ${K.classify('esh2023', 170, 85).name.toLowerCase()}. Los límites de las guías son los mismos a cualquier edad adulta.` },
    { q: '¿Qué tensión es normal a los 70 años?', a: `La misma que a los 40: por debajo de ${K.mmHg(g1.s!, g1.d!)} no hay hipertensión según la mayoría de las guías, y por debajo de ${K.mmHg(K.lo('esh2023', 'highnormal').s!, K.lo('esh2023', 'highnormal').d!)} la ESH la llama normal u óptima. La media de las personas de ${old.from} años o más rondaba ${K.mmHg(old.m[0], old.m[1])} en hombres y ${K.mmHg(old.f[0], old.f[1])} en mujeres, pero una media no es un límite.` },
    { q: '¿Por qué una persona mayor se marea al levantarse de la cama?', a: `Con frecuencia porque la presión cae al ponerse de pie y el cerebro recibe menos sangre durante unos segundos. Se habla de hipotensión ortostática cuando la máxima baja ${K.num(O.s)} puntos o más, o la mínima ${K.num(O.d)} o más, en los ${K.num(O.minutes)} minutos tras levantarse. Puede deberse a medicamentos, deshidratación o enfermedades; coménteselo al médico, sobre todo si hay caídas.` },
    { q: '¿Hay que bajar la tensión igual a los 85 años que a los 60?', a: `No necesariamente. Las guías europeas y estadounidenses fijan un objetivo general, pero permiten adaptarlo en personas muy mayores, frágiles o con varias enfermedades, en las que bajar demasiado la presión puede causar mareos y caídas. Ese ajuste lo hace el médico según la salud de cada persona; no cambie ninguna medicación por su cuenta.` },
  ],
  body: (h) => `
<h2>El mito de «100 más la edad»</h2>
<p>Muchos abuelos han oído decir, en la consulta o en casa, que la máxima normal es «100 más la edad»: 170 a los 70, 180 a los 80. La regla venía de una época en la que se creía que la subida de la presión con los años era inofensiva y necesaria para irrigar unas arterias más rígidas. Los grandes estudios de las últimas décadas mostraron lo contrario: también en las personas mayores, una máxima alta se asocia a más ictus, infartos e insuficiencia cardiaca. Por eso ninguna guía actual la utiliza.</p>
${h.mini('bp', { t: 'Su cifra a su edad, en las siete guías', p: ['s', 'd', 'age'], d: { s: 146, d: 78, age: 75, sex: 'f' } })}
<p>El ejemplo del simulador, ${h.mmHg(146, 78)} a los 75 años, es típico: la mínima es normal y la máxima pasa el umbral. Para la ESH es ${h.classify('esh2023', 146, 78).name.toLowerCase()}${h.classify('esh2023', 146, 78).isolatedSystolic ? ', en su forma sistólica aislada' : ''}; con la vieja regla, habría pasado por normal.</p>
<h2>La máxima sube, la mínima baja</h2>
<p>Con los años, las grandes arterias pierden elasticidad. Cuando el corazón se contrae, una aorta rígida amortigua menos el golpe y la máxima sube; entre latido y latido, la recuperación elástica es menor y la mínima desciende. El resultado es una diferencia cada vez mayor entre los dos valores, la presión de pulso. Los promedios de la encuesta ${h.P.adultMeans.survey} lo muestran con claridad.</p>
${h.ageTable('Presión arterial media por edad y sexo, encuesta ' + h.P.adultMeans.survey + ' (mmHg)')}
<p>A partir de los ${h.num(old.from)}, la máxima media de las mujeres supera a la de los hombres, y la mínima de ambos baja por debajo de la de la mediana edad. Con el criterio estadounidense de ${h.mmHg(h.lo('accaha', 'stage1').s!, h.lo('accaha', 'stage1').d!)}, la encuesta de 2021 a 2023 encontró hipertensión, o tratamiento para ella, en el ${h.pct(PR.all)} de los adultos de ${h.num(PR.from)} años o más (${h.src('prevalence', 'CDC, NHANES 2021–2023')}). Que sea lo más frecuente no la convierte en normal.</p>
<h2>Hipertensión sistólica aislada</h2>
<p>Es la forma de hipertensión más habitual después de los 60: la máxima llega al grado 1 o más y la mínima sigue por debajo de ${h.num(g1.d!)}. La ESH, la guía china y la japonesa le dan ese nombre; la AHA/ACC y el NICE la clasifican simplemente por la máxima. Se trata igual que cualquier otra hipertensión, con una precaución: al bajar la máxima, la mínima, que ya era baja, también desciende, y el médico vigila que no lo haga en exceso.</p>
<h2>Mareos al levantarse: la hipotensión ortostática</h2>
<p>El otro problema típico de la edad es la caída de la presión al ponerse de pie. Se define como una bajada de al menos ${h.num(O.s)} mmHg de máxima o ${h.num(O.d)} de mínima en los ${h.num(O.minutes)} minutos que siguen a levantarse, medida tras unos minutos tumbado. Puede dar mareo, visión borrosa, sensación de debilidad en las piernas o caídas, y se ve más con algunos medicamentos para la tensión, la próstata o el ánimo, con la deshidratación y con enfermedades como el párkinson o la diabetes.</p>
${h.mini('ortho', { t: 'Bajada de la presión al ponerse de pie', p: ['ls', 'ld', 'ss', 'sd'], d: { ls: 148, ld: 80, ss: 124, sd: 74 } })}
<p>Si un familiar se marea al levantarse, se puede medir en casa: cinco minutos tumbado y una toma, luego de pie y otra toma al cabo de uno y de ${h.num(O.minutes)} minutos, con alguien al lado por si se marea. Lleve las cifras al médico; no retire ningún medicamento por su cuenta.</p>
<h2>Medir bien la presión arterial en adultos mayores</h2>
<p>Algunas situaciones frecuentes en la vejez complican la medición. Con fibrilación auricular, el ritmo irregular hace que los aparatos automáticos fallen o den cifras dispersas, y conviene promediar más tomas o pedir una medición manual. Con brazos muy delgados o muy gruesos hay que ajustar la talla del brazalete. Y como la presión puede bajar tras las comidas, las tomas de control se hacen antes de comer. La página sobre ${h.a('home-measurement', 'medir la presión arterial en casa')} detalla el método.</p>
${h.box('Señales de urgencia a cualquier edad', `<p>Una presión de ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} o más con dolor en el pecho, falta de aire, debilidad de un lado del cuerpo, confusión, visión borrosa o dificultad para hablar requiere llamar a urgencias de inmediato.</p>`)}
<h2>Objetivos a la medida de cada persona</h2>
<p>Las guías recientes defienden tratar la hipertensión también en personas mayores, porque reduce ictus e infartos, pero piden adaptar el objetivo a la salud general, la fragilidad, el riesgo de caídas y las preferencias de cada uno. Un objetivo que conviene a una mujer de 68 años activa puede no convenir a un hombre de 88 que vive en una residencia. Esa decisión se toma con el médico. Para lo demás: la ${h.a('low', 'presión arterial baja')}, la ${h.a('guidelines', 'clasificación de las siete guías')} y el significado de los ${h.a('readings', 'valores de máxima y mínima')}.</p>
<p>Fuentes: ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}; ${h.src('nice')}; ${h.src('survey')}; ${h.src('ortho-consensus')}.</p>
`,
});
