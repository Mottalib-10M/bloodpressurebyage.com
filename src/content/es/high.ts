import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('es', (a, b, c, d) => table(a, b, c, d, 'es'));
const g = (k: string) => K.lo('esh2023', k);
const us = K.lo('accaha', 'stage1');
const U = K.P.urgent;

export default definePage({
  slug: 'presion-arterial-alta',
  nav: 'Presión arterial alta',
  card: 'Desde qué cifra se habla de hipertensión, los grados, el umbral de urgencia y cómo se confirma.',
  title: 'Presión arterial alta 2026: desde qué cifra es hipertensión',
  description: `Presión arterial alta en 2026: hipertensión desde ${g('grade1').s}/${g('grade1').d} en Europa y ${us.s}/${us.d} en EE. UU., grados 1 a 3, urgencia desde ${U.s}/${U.d} con síntomas y cómo se confirma.`,
  h1: 'Presión arterial alta: grados, urgencia y diagnóstico',
  intro: `¿Desde qué cifra es alta la presión arterial? Escriba su máxima, su mínima, su edad y su sexo: verá el grado o estadio en cada guía.`,
  resume: `Se habla de presión arterial alta, o hipertensión, cuando la presión medida en consulta llega a ${K.mmHg(g('grade1').s!, g('grade1').d!)} o más en la mayoría de las guías (ESC, ESH, NICE, OMS, China y Japón), o a ${K.mmHg(us.s!, us.d!)} en la estadounidense AHA/ACC. Basta con que uno de los dos valores alcance el umbral. La ESH la divide en tres grados: grado 1 entre ${K.range('esh2023', 'grade1')}, grado 2 entre ${K.range('esh2023', 'grade2')} y grado 3 desde ${K.mmHg(g('grade3').s!, g('grade3').d!)}. Una cifra de ${K.mmHg(U.s, U.d)} o más es muy alta: si se acompaña de dolor en el pecho, falta de aire, debilidad, visión borrosa o dificultad para hablar, hay que llamar a urgencias. En casi todos los demás casos la hipertensión no da síntomas, y por eso se descubre midiendo. Una lectura alta aislada no es un diagnóstico: se confirma con mediciones repetidas en días distintos, en casa o con un registro de 24 horas, y es su médico quien lo decide y valora el riesgo global.`,
  faqs: [
    { q: '¿A partir de qué cifra se considera presión alta?', a: `Para seis de las siete guías, desde ${K.mmHg(g('grade1').s!, g('grade1').d!)} en la consulta, con cualquiera de los dos valores. La AHA/ACC estadounidense habla de hipertensión en estadio 1 desde ${K.mmHg(us.s!, us.d!)}. En casa, donde las cifras salen más bajas, el umbral europeo es ${K.mmHg(K.lo('esc2024', 'hypertension', true).s!, K.lo('esc2024', 'hypertension', true).d!)}. En todos los casos se confirma con varias mediciones antes de diagnosticar.` },
    { q: '¿Qué síntomas da la presión arterial alta?', a: `Casi nunca da síntomas, ni siquiera con cifras de grado 2. El dolor de nuca, el enrojecimiento o los nervios no son señales fiables. Los síntomas aparecen cuando la presión es muy alta o ya ha dañado algún órgano: dolor en el pecho, falta de aire, dolor de cabeza intenso, confusión o trastornos de la vista. Por eso la única forma de saberlo es medirse.` },
    { q: '¿Qué hago si el tensiómetro marca 180/120?', a: `Siéntese cinco minutos en calma y vuelva a medir. Si sigue en ${K.mmHg(U.s, U.d)} o más y tiene dolor en el pecho, falta de aire, debilidad o entumecimiento, visión borrosa o dificultad para hablar, llame a urgencias de inmediato. Sin ningún síntoma, contacte hoy mismo con su médico o centro de salud para que le indiquen qué hacer.` },
    { q: '¿La presión alta se puede quitar para siempre?', a: `Algunas personas con hipertensión de grado 1 vuelven a cifras normales cambiando hábitos, y cuando hay una causa concreta, tratarla puede corregirla. En la mayoría, sin embargo, la hipertensión es una condición duradera que se controla, no que desaparece. Nadie puede prometer una cifra concreta en un plazo dado; su médico revisará con usted la evolución.` },
  ],
  body: (h) => `
<h2>Los grados de la hipertensión</h2>
<p>Una vez superado el umbral, las guías ordenan la hipertensión por escalones, porque el riesgo y la urgencia de actuar crecen con la cifra. La ESH, la guía china y la japonesa hablan de grados 1, 2 y 3; el NICE y la AHA/ACC, de estadios. Con ${h.mmHg(148, 94)}, por ejemplo, la ESH diría ${h.classify('esh2023', 148, 94).name.toLowerCase()}, el NICE ${h.classify('nice', 148, 94).name.toLowerCase()} y la AHA/ACC ${h.classify('accaha', 148, 94).name.toLowerCase()}: tres nombres para la misma situación.</p>
${h.mini('bp', { t: 'Grado o estadio de su presión en cada guía', p: ['s', 'd'], d: { s: 148, d: 94, age: 55, sex: 'm' } })}
<p>El simulador muestra el grado de cada guía y, si la cifra llega al umbral de urgencia, un aviso. Recuerde que se refiere a una sola medición: el grado real se establece con el promedio de varias.</p>
${h.readingTable(166, 102, 'Una presión de 166/102 mmHg en las siete guías')}
<h2>Cuándo es una urgencia</h2>
<p>Una cifra de ${h.mmHg(U.s, U.d)} o más es muy alta en todas las guías: el NICE la llama hipertensión grave y la AHA/ACC de 2025 habla de hipertensión grave por encima de esa cifra. Lo que decide la urgencia son los síntomas que la acompañan. Con dolor en el pecho, falta de aire, debilidad o entumecimiento de un lado del cuerpo, confusión, visión borrosa o dificultad para hablar, se llama a urgencias sin esperar, al número de emergencias de su país, como el 112 en España o el 911 en México. Sin síntomas, se repite la medición tras unos minutos de calma y, si sigue igual, se contacta ese mismo día con el médico.</p>
${h.box('Lo que no conviene hacer ante una cifra muy alta', `<p>No tome una dosis extra de su medicación ni una pastilla de otra persona sin indicación médica; bajar la presión de golpe también tiene riesgos. No repita la medición veinte veces seguidas: el nerviosismo la sube. Siéntese, espere y mida de nuevo una vez.</p>`)}
<h2>Por qué la presión arterial alta casi nunca se nota</h2>
<p>La hipertensión daña poco a poco las paredes de las arterias, el corazón, el cerebro, los riñones y los ojos, sin dar señales durante años. El dolor de cabeza que mucha gente asocia a la tensión alta suele tener otras causas, y su ausencia no tranquiliza. Con el criterio estadounidense, en la encuesta de 2021 a 2023 casi la mitad de los adultos, el ${h.pct(h.P.prevalence.all.all)}, tenía hipertensión o tomaba tratamiento para ella (${h.src('prevalence', 'CDC, NHANES 2021–2023')}). La mayoría lo supo midiéndose, no por un síntoma.</p>
<h2>Cómo se confirma un diagnóstico</h2>
<p>Una lectura alta en la farmacia o en un reconocimiento es una señal, no un diagnóstico. El médico repetirá la medición en consulta y, cada vez más a menudo, pedirá mediciones fuera de ella: una serie de tomas en casa durante varios días o un registro ambulatorio de 24 horas, que mide la presión cada pocos minutos durante el día y la noche. La OMS pide dos días distintos y la guía china tres; el NICE confirma siempre fuera de la consulta.</p>
<p>Confirmada la hipertensión, suele pedirse un análisis de sangre y de orina y un electrocardiograma. Sirven para buscar una posible causa, más probable en personas jóvenes o con cifras muy altas, y para ver si algún órgano ya está afectado. Con todo ello el médico calcula el riesgo cardiovascular global, que pesa tanto como la cifra en las decisiones.</p>
<h2>Hipertensión esencial y secundaria</h2>
<p>En la gran mayoría de los adultos no hay una causa única: es la hipertensión llamada esencial o primaria, en la que se suman la edad, la herencia, el peso, la sal, el alcohol, el sedentarismo y el sueño. En una minoría hay una causa concreta, como una enfermedad del riñón, un problema hormonal, la apnea del sueño o algunos medicamentos, y se habla de hipertensión secundaria. Sospecharla corresponde al médico, sobre todo si la presión sube de forma brusca o no responde al tratamiento.</p>
<h2>Lo que recomiendan las guías antes y junto a los medicamentos</h2>
<p>Todas las guías empiezan por los hábitos: menos sal, un peso adecuado, actividad física regular, poco alcohol, no fumar y dormir lo suficiente. En grado 1 sin otros riesgos, a veces es lo único que se propone durante un tiempo; en grados más altos, se combina con medicación desde el principio. Cuánto bajará la cifra varía de una persona a otra, y cualquier cambio de tratamiento se decide con el médico. Para seguir: la ${h.a('guidelines', 'clasificación en las siete guías')}, cómo ${h.a('home-measurement', 'medir la presión en casa')}, la ${h.a('normal', 'tensión arterial normal')} y las particularidades de los ${h.a('older-adults', 'adultos mayores')}.</p>
<p>Fuentes: ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}; ${h.src('nice')}; ${h.src('who2021')}.</p>
`,
});
