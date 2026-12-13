import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('es', (a, b, c, d) => table(a, b, c, d, 'es'));
const C = K.CHILD.P;
const A = K.AAP_ADULT_AGE;
const r = (p: Array<number | null>) => p[1] === null ? K.num(p[0]!) : `${K.num(p[0]!)}/${K.num(p[1]!)}`;
const eight = { m: K.child(8, 'm').screen, f: K.child(8, 'f').screen };

export default definePage({
  slug: 'presion-arterial-ninos',
  nav: 'Presión arterial en niños',
  card: 'Valores de cribado de la AAP por edad y sexo, por qué cuenta la estatura y qué cambia a los 13 años.',
  title: 'Presión arterial en niños 2026: valores por edad (AAP)',
  description: `Presión arterial en niños 2026: valores de cribado de la AAP por edad y sexo de 1 a 17 años, el papel de la estatura y los umbrales fijos desde los ${A} años.`,
  h1: 'Presión arterial en niños y adolescentes: valores por edad',
  intro: `La presión arterial en niños depende de la edad, el sexo y la talla. Indique los datos: el verificador los compara con los valores de la AAP.`,
  resume: `En los niños no hay una cifra normal única: la presión arterial normal depende de la edad, del sexo y de la estatura, y se lee en las tablas de percentiles de la Academia Americana de Pediatría (AAP, 2017). Para simplificar, la AAP publica unos valores de cribado por edad y sexo: si la presión del niño queda por debajo, es normal sea cual sea su talla. A los 8 años, por ejemplo, ese valor es de ${K.mmHg(eight.m[0], eight.m[1])} en los niños y de ${K.mmHg(eight.f[0], eight.f[1])} en las niñas. Por encima del valor de cribado, la categoría exacta depende de la estatura y la decide el pediatra con las tablas completas. Hay además límites fijos que valen para cualquier talla: desde ${K.mmHg(C.ceilings.stage1[0], C.ceilings.stage1[1])} se habla al menos de hipertensión en estadio 1, y desde ${K.mmHg(C.ceilings.stage2[0], C.ceilings.stage2[1])} de estadio 2. A partir de los ${A} años los adolescentes se clasifican con umbrales fijos, casi iguales a los de la guía estadounidense de adultos. Ningún diagnóstico se hace con una sola medición: hacen falta tres visitas distintas y un manguito de la talla del brazo.`,
  faqs: [
    { q: '¿Cuál es la presión normal de un niño de 8 años?', a: `A los 8 años, una presión por debajo de ${K.mmHg(eight.m[0], eight.m[1])} en un niño, o de ${K.mmHg(eight.f[0], eight.f[1])} en una niña, es normal con cualquier estatura según los valores de cribado de la AAP 2017. Por encima, puede seguir siendo normal en un niño alto: el pediatra lo comprueba con las tablas de percentiles que tienen en cuenta la talla.` },
    { q: '¿Por qué la tensión de los niños depende de la estatura?', a: `Porque un niño más alto, a la misma edad, tiene un corazón y unas arterias más grandes y su presión normal es algo mayor. Por eso la AAP clasifica con percentiles que cruzan edad, sexo y talla. Los valores de cribado se calcularon para los niños más bajos, de modo que quedar por debajo asegura la normalidad, y quedar por encima obliga a mirar la estatura.` },
    { q: '¿Desde qué edad se usan los valores de adulto en la presión arterial?', a: `La AAP aplica umbrales fijos desde los ${A} años: elevada desde una máxima de ${K.num(C.adolescent.elevated[0]!)}, estadio 1 desde ${r(C.adolescent.stage1)} y estadio 2 desde ${r(C.adolescent.stage2)}, sin tablas de percentiles. Coinciden casi con la guía estadounidense de adultos. Las guías europeas de adultos se aplican, en general, al terminar la adolescencia; su pediatra le dirá cuál usa.` },
    { q: '¿Se puede medir la presión de un niño con el tensiómetro de casa?', a: `Solo con un manguito pediátrico que cubra bien el brazo; uno de adulto en un brazo pequeño da cifras falsamente bajas, y uno estrecho, falsamente altas. Aun así, la clasificación de un niño la hace el pediatra con mediciones en tres visitas distintas. En casa sirve sobre todo para el seguimiento que él mismo le indique.` },
  ],
  body: (h) => `
<h2>Por qué en los niños no sirve una tabla de adultos</h2>
<p>Un niño de 4 años con ${h.mmHg(108, 66)} y un adulto con esa misma cifra no están en la misma situación. Para el adulto es una presión óptima; para el niño pequeño puede estar por encima de lo esperado. La presión arterial sube con el crecimiento, de forma continua, desde el primer año hasta el final de la adolescencia, y lo hace a ritmo distinto según el sexo y la estatura. Por eso la pediatría no usa umbrales fijos sino percentiles: se compara al niño con otros de su edad, su sexo y su talla.</p>
${h.mini('child', { t: 'Valores de cribado para la edad de su hijo', p: ['age', 'sex', 's', 'd'], d: { age: 8, sex: 'f', s: 104, d: 64 } })}
<p>El simulador aplica la guía de 2017 de la Academia Americana de Pediatría, una referencia para la presión infantil que se usa mucho más allá de Estados Unidos. Le dirá si la cifra es normal con seguridad, si queda en una zona en la que la estatura decide o si supera un límite fijo.</p>
<h2>Los valores de cribado de la AAP</h2>
<p>Las tablas completas de la AAP tienen miles de casillas: una por edad, sexo, percentil de estatura y percentil de presión. Para la consulta diaria la guía ofrece un atajo, su tabla 6, que da por edad y sexo un único valor de cribado, calculado para los niños de menor estatura. Si la presión queda por debajo, el niño tiene una presión normal, sin necesidad de medirle la talla. Si queda por encima, no significa hipertensión: significa que hay que ir a las tablas completas.</p>
${h.childTable('Valores de cribado de la AAP 2017 por edad y sexo (mmHg): por debajo, la presión es normal con cualquier estatura')}
<p>Este sitio no reproduce las tablas completas de percentiles, porque dependen de la estatura y no hemos podido verificarlas una a una. Por eso el verificador, cuando la cifra queda entre el valor de cribado y los límites fijos, no da una categoría inventada: dice que la decisión depende de la talla.</p>
<h2>Los límites que valen con cualquier estatura</h2>
<p>Hay cifras que no necesitan percentiles. Antes de los ${h.num(A)} años, la AAP considera que una presión de ${h.mmHg(C.ceilings.stage1[0], C.ceilings.stage1[1])} o más es al menos hipertensión en estadio 1, y que desde ${h.mmHg(C.ceilings.stage2[0], C.ceilings.stage2[1])} es estadio 2, tenga el niño la talla que tenga. Un niño de 10 años con ${h.mmHg(C.ceilings.stage2[0] + 2, C.ceilings.stage2[1] - 4)} está, por tanto, en estadio 2 aunque sea muy alto para su edad.</p>
<h3>Desde los ${h.num(A)} años: umbrales fijos</h3>
<p>A partir de los ${h.num(A)} años la AAP abandona los percentiles y usa umbrales fijos, muy cercanos a los de la guía estadounidense de adultos: elevada desde una máxima de ${h.num(C.adolescent.elevated[0]!)}, estadio 1 desde ${r(C.adolescent.stage1)} y estadio 2 desde ${r(C.adolescent.stage2)}. Un adolescente de 15 años con ${h.mmHg(124, 76)} tiene una presión elevada; con ${h.mmHg(132, 78)}, estadio 1. Al acercarse la edad adulta, en Europa el médico puede pasar a las categorías de la ESH, que llaman a esas mismas cifras de otra manera.</p>
<h2>Cómo se mide la presión a un niño</h2>
<p>El manguito es lo más importante. Su parte hinchable debe rodear la mayor parte del brazo, y su anchura debe ser adecuada al brazo del niño: un manguito pequeño sube la cifra, uno grande la baja. El niño debe estar sentado, tranquilo, con la espalda apoyada y los pies en el suelo, después de unos minutos de reposo. Llanto, frío o una carrera por el pasillo cambian el resultado.</p>
<p>Ningún niño se clasifica con una sola consulta. La AAP pide confirmar una cifra alta en tres visitas distintas antes de hablar de hipertensión, y en los más pequeños, cuando se confirma, el pediatra suele buscar una causa, porque la hipertensión en la infancia temprana se debe con más frecuencia a un problema del riñón, del corazón o de las hormonas que en el adulto.</p>
${h.box('Cuándo pedir una consulta rápida', `<p>Si un niño con la presión alta tiene dolor de cabeza intenso, vómitos, alteración de la vista, convulsiones o una somnolencia poco habitual, acuda a urgencias. Sin síntomas, una cifra alta se repite con calma y se comenta con el pediatra.</p>`)}
<h2>Adolescentes, peso y hábitos</h2>
<p>En la adolescencia la causa más frecuente de presión alta deja de ser una enfermedad concreta y pasa a ser la combinación de exceso de peso, poca actividad, sueño escaso y mucha sal en la dieta. La ${h.src('who-fact', 'nota descriptiva de la OMS')} recuerda que comer más sano, con menos sal, y moverse más ayudan a mantener la presión a raya. Los cambios de hábitos en la familia son lo primero que propone el pediatra; los medicamentos se reservan para casos concretos.</p>
<p>Para comparar con los adultos, la página de ${h.a('normal', 'tensión arterial normal')} explica los límites de las siete guías, y la de ${h.a('readings', 'valores de presión arterial')} qué significan la máxima y la mínima. Las diferencias entre ${h.a('women', 'mujeres')} y ${h.a('men', 'hombres')} empiezan a notarse en la adolescencia.</p>
<p>Fuentes: ${h.src('aap2017')}; ${h.src('esh2023')}; ${h.src('who-fact')}.</p>
`,
});
