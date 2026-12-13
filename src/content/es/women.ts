import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('es', (a, b, c, d) => table(a, b, c, d, 'es'));
const [young, mid, old] = K.MEANS;
const acc = (k: string) => K.lo('accaha', k);
const g1 = K.lo('esh2023', 'grade1');
const PR = K.P.prevalence;

export default definePage({
  slug: 'presion-arterial-mujeres',
  nav: 'Presión arterial en mujeres',
  card: 'Los promedios de las mujeres por edad, el cruce tras la menopausia y las etapas que cambian la cifra.',
  title: 'Presión arterial normal en mujeres 2026: valores por edad',
  description: `Presión arterial normal en mujeres 2026: media de ${young.f[0]}/${young.f[1]} antes de los 40 y ${old.f[0]}/${old.f[1]} tras los 60, mismos límites que en hombres y etapas que cambian la cifra.`,
  h1: 'Presión arterial normal en mujeres: promedios por edad y etapas de la vida',
  intro: `La presión arterial normal en mujeres tiene los mismos límites que en hombres, con otros promedios. Escriba sus cifras y su edad para verlos.`,
  resume: `La presión arterial normal en mujeres se mide con los mismos límites que en hombres: por debajo de ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} para la guía estadounidense AHA/ACC, hasta ${K.mmHg(K.lo('esh2023', 'highnormal').s! - 1, K.lo('esh2023', 'highnormal').d! - 1)} como normal para la ESH europea, e hipertensión desde ${K.mmHg(g1.s!, g1.d!)} en la mayoría de las guías. Lo que difiere es el promedio. En la encuesta estadounidense ${K.P.adultMeans.survey}, las mujeres de ${young.from} a ${young.to} años tenían de media ${K.mmHg(young.f[0], young.f[1])}, ${K.num(young.m[0] - young.f[0])} puntos de máxima menos que los hombres de su edad; entre ${mid.from} y ${mid.to} años la diferencia casi desaparecía (${K.mmHg(mid.f[0], mid.f[1])}), y a partir de los ${old.from} se invertía: ${K.mmHg(old.f[0], old.f[1])} en mujeres frente a ${K.mmHg(old.m[0], old.m[1])} en hombres. Un promedio no es un objetivo ni un límite: describe a un grupo. El embarazo tiene sus propios umbrales, y los anticonceptivos hormonales o la menopausia son momentos en que conviene revisar la cifra con más atención.`,
  faqs: [
    { q: '¿Cuál es la presión normal de una mujer de 50 años?', a: `La misma que la de cualquier adulto: por debajo de ${K.mmHg(acc('elevated').s!, acc('stage1').d!)} según la AHA/ACC, y normal hasta ${K.mmHg(K.lo('esh2023', 'highnormal').s! - 1, K.lo('esh2023', 'highnormal').d! - 1)} según la ESH. En la encuesta ${K.P.adultMeans.survey}, la media de las mujeres de ${mid.from} a ${mid.to} años era ${K.mmHg(mid.f[0], mid.f[1])}. Ese promedio describe al grupo y no sirve como meta individual.` },
    { q: '¿La menopausia sube la presión arterial?', a: `Los datos de población muestran que la máxima de las mujeres sube más deprisa a partir de la mediana edad y supera a la de los hombres después de los ${old.from}: ${K.num(old.f[0])} frente a ${K.num(old.m[0])} de media en la encuesta ${K.P.adultMeans.survey}. Influyen la edad, el peso y los cambios hormonales. Es un buen momento para medirse con regularidad y comentar las cifras con su médico.` },
    { q: '¿Las mujeres tienen la tensión más baja que los hombres?', a: `De jóvenes, sí: antes de los ${young.to! + 1} años la máxima media de las mujeres era ${K.num(young.f[0])}, frente a ${K.num(young.m[0])} en los hombres. Con la edad la diferencia se cierra y, después de los ${old.from}, la máxima de las mujeres pasa a ser la más alta. La mínima, en cambio, es parecida en ambos sexos en todas las edades.` },
    { q: '¿Las pastillas anticonceptivas suben la tensión?', a: `Los anticonceptivos que contienen estrógenos pueden subir algo la presión en algunas mujeres, y por eso se mide antes de recetarlos y en las revisiones. Si con ellos su presión pasa a la categoría elevada o más, el profesional que los receta valorará otras opciones. No los deje por su cuenta: pida antes consejo a su médico, matrona o farmacéutico.` },
  ],
  body: (h) => `
<h2>Presión arterial normal en mujeres: mismos límites, otros promedios</h2>
<p>Ninguna de las siete guías tiene una tabla para mujeres y otra para hombres. Una mujer de 45 años con ${h.mmHg(132, 84)} recibe exactamente la misma categoría que un hombre de 45 con esa cifra: ${h.classify('esh2023', 132, 84).name.toLowerCase()} para la ESH, ${h.classify('accaha', 132, 84).name.toLowerCase()} para la AHA/ACC. La diferencia entre sexos aparece en otro sitio, en los promedios de la población, y conviene no confundir las dos cosas: el promedio dice dónde está la mayoría, el límite dice a partir de qué cifra el riesgo justifica hablar de hipertensión.</p>
${h.mini('bp', { t: 'Su cifra frente a las guías y al promedio de su edad', p: ['s', 'd', 'age'], d: { s: 122, d: 78, age: 45, sex: 'f' } })}
<p>Al escribir su edad, el simulador añade el promedio de las mujeres de su franja. Si su cifra está por encima de ese promedio pero dentro de la categoría normal, no es una señal de alarma: muchas mujeres sanas están por encima de la media de su grupo.</p>
<h2>Los promedios de las mujeres, de los 18 a los 80</h2>
<p>La única fuente de promedios por edad y sexo que este sitio utiliza es la encuesta nacional de salud de Estados Unidos ${h.P.adultMeans.survey}, con la presión medida por un médico. Tiene tres franjas de edad, no décadas, y datos de hace más de quince años, y este sitio no ha encontrado una fuente equivalente, verificable, para España o para América Latina. Sirve como orientación, no como norma.</p>
${h.ageTable('Presión arterial media por edad y sexo, encuesta ' + h.P.adultMeans.survey + ' (mmHg)')}
<p>La curva de las mujeres es la que más cambia. Entre la primera franja y la última, su máxima media sube ${h.num(old.f[0] - young.f[0])} puntos, frente a ${h.num(old.m[0] - young.m[0])} en los hombres. La mínima, en cambio, apenas se mueve y vuelve a bajar a partir de los ${h.num(old.from)}, lo que agranda la distancia entre las dos cifras.</p>
<h2>Cuántas mujeres tienen la presión alta</h2>
<p>Con el criterio estadounidense (${h.mmHg(acc('stage1').s!, acc('stage1').d!)} o más, o en tratamiento), la encuesta de 2021 a 2023 encontró hipertensión en el ${h.pct(PR.rows[0].f)} de las mujeres de ${h.num(PR.rows[0].from)} a ${h.num(PR.rows[0].to!)} años, el ${h.pct(PR.rows[1].f)} de las de ${h.num(PR.rows[1].from)} a ${h.num(PR.rows[1].to!)} y el ${h.pct(PR.rows[2].f)} a partir de los ${h.num(PR.rows[2].from)} (${h.src('prevalence', 'CDC, NHANES 2021–2023')}). En las mujeres jóvenes la cifra es casi la mitad que en los hombres de su edad; después de los ${h.num(PR.rows[2].from)} prácticamente se igualan. Son datos de Estados Unidos, con un umbral más bajo que el europeo, y no se pueden trasladar tal cual a otros países.</p>
<h2>Las etapas que cambian la cifra</h2>
<h3>Anticonceptivos hormonales</h3>
<p>Los anticonceptivos con estrógenos pueden subir la presión en una parte de las mujeres que los toman. Por eso se mide la presión antes de recetarlos y en las revisiones. Si usted los usa y empieza a medirse en casa, anótelo en su registro: es un dato que su médico querrá conocer.</p>
<h3>Embarazo y posparto</h3>
<p>Durante el embarazo los umbrales cambian y aparece un riesgo propio, la preeclampsia. Una cifra de ${h.mmHg(h.P.pregnancy.htn.s, h.P.pregnancy.htn.d)} o más se vuelve a medir en horas, y desde ${h.mmHg(h.P.pregnancy.severe.s, h.P.pregnancy.severe.d)} se consulta el mismo día. Todo esto se explica en la página de ${h.a('pregnancy', 'presión arterial en el embarazo')}. Tras el parto, una mujer que tuvo hipertensión gestacional conviene que siga controlándose, porque su riesgo futuro es mayor.</p>
<h3>Menopausia</h3>
<p>Es la etapa en la que la curva de las mujeres se acelera. La edad, el aumento de peso y los cambios hormonales se suman, y muchas mujeres que siempre tuvieron la presión baja descubren cifras normal-altas o elevadas hacia los 50 o 55 años. Medirse unos días seguidos en casa, como se explica en la página de ${h.a('home-measurement', 'medición en casa')}, da una imagen más fiel que una toma en la consulta.</p>
<h2>Presión baja en mujeres jóvenes</h2>
<p>En el otro extremo, muchas mujeres jóvenes y delgadas viven con cifras en torno a ${h.mmHg(h.LOW.s, h.LOW.d)}, el límite por debajo del cual el NHS británico habla de presión baja. Sin síntomas no suele necesitar nada. Los mareos al levantarse, los desmayos o una caída brusca respecto a sus cifras habituales sí merecen una consulta; la página de ${h.a('normal', 'tensión arterial normal')} explica dónde empieza la normalidad, y la de ${h.a('older-adults', 'adultos mayores')} lo que cambia después de los 65.</p>
<p>Fuentes: ${h.src('esc2024')}; ${h.src('esh2023')}; ${h.src('aha2025')}; ${h.src('survey')}; ${h.src('nhs-low')}.</p>
`,
});
