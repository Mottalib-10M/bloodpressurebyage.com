import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('es', (a, b, c, d) => table(a, b, c, d, 'es'));
const HP = K.P.homeProtocol;
const home = K.lo('esc2024', 'hypertension', true);
const office = K.lo('esc2024', 'hypertension');

export default definePage({
  slug: 'medir-presion-arterial-en-casa',
  nav: 'Medir la presión en casa',
  card: 'El método de varios días que piden las guías, y los umbrales propios de las tomas en casa.',
  title: `Medir la presión arterial en casa 2026: método de ${HP.days.max} días`,
  description: `Medir la presión arterial en casa en 2026: postura, talla del brazalete, mañana y noche durante ${HP.days.min} a ${HP.days.max} días, y por qué en casa el umbral es ${home.s}/${home.d} y no ${office.s}/${office.d}.`,
  h1: 'Medir la presión arterial en casa, paso a paso',
  intro: `Medir la presión arterial en casa da una media más fiable que una sola toma. Escriba la de sus mañanas y la de sus noches para compararlas con los umbrales.`,
  resume: `Para medir la presión arterial en casa de forma que sirva al médico, las guías europeas piden una serie, no una toma suelta: dos mediciones por la mañana y dos por la noche, separadas por ${K.num(HP.gapMinutes[0])} o ${K.num(HP.gapMinutes[1])} minutos, durante al menos ${K.num(HP.days.min)} días y mejor ${K.num(HP.days.max)}. Antes de cada sesión, ${K.num(HP.restMinutes)} minutos sentado en silencio, sin café, tabaco ni ejercicio en los ${K.num(HP.avoidMinutes)} minutos previos, con la espalda apoyada, los pies en el suelo y el brazalete en la parte alta del brazo, a la altura del corazón. Se descarta el primer día y se promedia el resto. Ese promedio no se compara con los límites de consulta: en casa la presión sale más baja, y por eso la ESC 2024, la ESH, el NICE y la guía china hablan de hipertensión desde ${K.mmHg(home.s!, home.d!)} de media domiciliaria, frente a ${K.mmHg(office.s!, office.d!)} en la consulta. Un registro así es la herramienta más útil para distinguir la hipertensión de bata blanca de la hipertensión real.`,
  faqs: [
    { q: '¿Es fiable el tensiómetro de muñeca?', a: `Puede serlo si está validado y se usa con la muñeca exactamente a la altura del corazón, pero es más sensible a la postura que el de brazo. Las guías recomiendan el brazalete en la parte alta del brazo, con una talla adecuada al perímetro. El de muñeca se reserva para brazos muy gruesos o cuando el de brazo no se puede usar; pregunte a su médico o farmacéutico.` },
    { q: '¿A qué hora es mejor tomarse la tensión en casa?', a: `Por la mañana, antes del desayuno y de cualquier medicación, tras orinar, y por la noche, antes de cenar o de acostarse. Lo importante es repetir las mismas horas durante ${K.num(HP.days.min)} a ${K.num(HP.days.max)} días seguidos. Las tomas justo después de comer, de una ducha caliente o de un esfuerzo dan cifras que no se pueden comparar con los umbrales domiciliarios.` },
    { q: '¿Hay que medirse la presión en los dos brazos?', a: `La primera vez, sí: se mide en ambos brazos y, si uno da cifras sistemáticamente más altas, a partir de entonces se usa ese brazo. Una diferencia pequeña entre brazos es habitual. Si la diferencia es grande y se repite en varias tomas, coménteselo a su médico, que valorará si hace falta estudiarla.` },
    { q: '¿Cada cuánto conviene tomarse la tensión en casa?', a: `Depende de para qué. Para confirmar o descartar una hipertensión, una serie de ${K.num(HP.days.min)} a ${K.num(HP.days.max)} días con tomas de mañana y noche. Una vez diagnosticada y estable, muchos médicos piden repetir esa serie antes de cada revisión en lugar de medir a diario. Medirse varias veces al día sin motivo suele generar más inquietud que información.` },
  ],
  body: (h) => `
<h2>Por qué la consulta no basta</h2>
<p>En la consulta la presión se mide pocas veces, en un entorno que a muchas personas les pone nerviosas, tras un trayecto en coche o en autobús. Una o dos lecturas así pueden exagerar la cifra habitual, lo que se llama efecto de bata blanca, o, al contrario, ocultar una presión que en la vida diaria está alta, la hipertensión enmascarada. Las mediciones en casa, repetidas durante varios días, dan un promedio mucho más estable, y por eso la ESC, el NICE y la guía china las usan para confirmar el diagnóstico.</p>
${h.mini('home', { t: 'Compare sus medias de mañana y noche con los umbrales de casa', p: ['ms', 'md', 'es', 'ed'], d: { ms: 138, md: 86, es: 130, ed: 82 } })}
<p>El simulador hace la media de las dos franjas y la clasifica con la escala domiciliaria de cada guía que la publica. El ejemplo, con mañanas algo más altas que las noches, es un patrón frecuente: la presión sube al despertar.</p>
<h2>El aparato: brazalete, talla y validación</h2>
<p>Las guías recomiendan un tensiómetro automático de brazo, validado clínicamente según un protocolo reconocido. Existen listas públicas de aparatos validados que su farmacéutico puede consultar con usted. Más importante que la marca es la talla del brazalete: uno demasiado pequeño para el brazo da cifras falsamente altas, y uno demasiado grande, falsamente bajas. Mida el perímetro del brazo a medio camino entre el hombro y el codo y elija la talla que indica el fabricante.</p>
<p>El brazalete va sobre la piel o sobre una manga fina, nunca sobre una manga remangada que apriete. El borde inferior queda dos o tres dedos por encima del pliegue del codo y el tubo, en el centro del brazo.</p>
<h2>Cómo medir la presión arterial en casa, paso a paso</h2>
<p>Siéntese en una silla con respaldo, la espalda apoyada, los pies planos en el suelo y las piernas sin cruzar. Apoye el brazo en una mesa de forma que el brazalete quede a la altura del corazón. Espere ${h.num(h.P.homeProtocol.restMinutes)} minutos sin hablar ni mirar el móvil. Tome ${h.num(h.P.homeProtocol.perSession)} mediciones separadas por ${h.num(h.P.homeProtocol.gapMinutes[0])} o ${h.num(h.P.homeProtocol.gapMinutes[1])} minutos y anote las dos. Haga una sesión por la mañana, antes de desayunar y de tomar medicación, y otra por la noche.</p>
<p>Durante los ${h.num(h.P.homeProtocol.avoidMinutes)} minutos previos, nada de café, mate, té fuerte, tabaco ni ejercicio, y vaya al baño antes: la vejiga llena sube la presión. Si una lectura sale muy distinta de las demás, no la borre; anótela tal cual y tome otra.</p>
${h.box('Su registro de una semana', `<p>Una libreta o una hoja con cuatro columnas basta: fecha, hora, máxima y mínima, más una nota si algo fue distinto ese día (mala noche, dolor, olvido de una pastilla). Al final, tache el primer día, sume el resto de máximas y divídalas por el número de tomas; haga lo mismo con las mínimas. Lleve la hoja completa a la consulta, no solo el promedio.</p>`)}
<h2>Los umbrales de casa no son los de la consulta</h2>
<p>Como la presión en reposo en casa es más baja, las guías que publican una escala domiciliaria la sitúan por debajo de la de consulta. La ESC 2024, la ESH, el NICE y la guía china ponen el umbral de hipertensión en ${h.mmHg(home.s!, home.d!)} de media. El NICE añade un estadio 2 domiciliario desde ${h.mmHg(h.lo('nice', 'stage2', true).s!, h.lo('nice', 'stage2', true).d!)}, y la JSH japonesa tiene la escala más completa, que empieza a hablar de normal-alta desde una máxima de ${h.num(h.lo('jsh2019', 'highnormal', true).s!)} en casa. La guía estadounidense no figura en la tabla porque este sitio no ha podido verificar sus equivalencias domiciliarias.</p>
${h.homeTable('Umbrales domiciliarios de las guías que los publican (media de varios días, mmHg)')}
<h2>Errores que cambian el resultado</h2>
<p>Hablar durante la medición, tener el brazo colgando, cruzar las piernas, medir justo después de subir escaleras o con frío: cada uno de estos gestos sube la cifra unos cuantos puntos y, sumados, pueden convertir una semana normal en una semana «alta». El error contrario es elegir solo las tomas que salen bien. Un registro honesto, con las lecturas raras incluidas, es lo que permite a su médico decidir.</p>
<p>Una toma aislada muy alta no es motivo para repetir veinte veces seguidas. Siéntese, espere unos minutos y mida de nuevo. Si la cifra sigue en ${h.mmHg(h.P.urgent.s, h.P.urgent.d)} o más sin síntomas, llame a su médico ese mismo día. Si aparece dolor en el pecho, falta de aire, debilidad, visión borrosa o dificultad para hablar, llame a urgencias sin esperar.</p>
<h2>Qué hacer con el promedio</h2>
<p>Un promedio domiciliario por debajo de los umbrales de la tabla, con cifras altas en la consulta, sugiere efecto de bata blanca; uno por encima, con la consulta normal, sugiere hipertensión enmascarada. Las dos situaciones merecen hablarse con el médico, que puede pedir un registro ambulatorio de 24 horas para confirmar. Para comparar su promedio con las categorías de consulta, vea la página de ${h.a('guidelines', 'clasificación de la presión arterial')}; para entender cada cifra, la de ${h.a('readings', 'valores de presión arterial')}; y si su promedio queda alto, la de ${h.a('high', 'presión arterial alta')}.</p>
<p>Fuentes: ${h.src('esc2024')}; ${h.src('cdc-measure')}; ${h.src('nice')}; ${h.src('jsh2019')}; ${h.src('china2024')}.</p>
`,
});
