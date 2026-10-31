import { definePage } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
import { table } from '../../lib/table';

const K = makeKit('es', (a, b, c, d) => table(a, b, c, d, 'es'));
const L = K.LOW;
const O = K.P.orthostatic;

export default definePage({
  slug: 'presion-arterial-baja',
  nav: 'Presión arterial baja',
  card: 'Por debajo de 90/60, cuándo la presión baja es inofensiva y cuándo los mareos merecen una consulta.',
  title: 'Presión arterial baja 2026: cifras, síntomas y consulta',
  description: `Presión arterial baja 2026: por debajo de ${L.s}/${L.d} según el NHS, cuándo es normal, la bajada al levantarse (${O.s}/${O.d} en ${O.minutes} minutos) y cuándo conviene consultar.`,
  h1: 'Presión arterial baja: cuándo es normal y cuándo no',
  intro: 'Escriba su máxima, su mínima y su edad: el verificador indica si la cifra queda por debajo del límite de presión baja y cómo la ven las siete guías.',
  resume: `Se habla de presión arterial baja, o hipotensión, cuando la medición queda por debajo de ${K.mmHg(L.s, L.d)}, el límite que usa el servicio de salud británico (NHS). Basta con que uno de los dos valores esté por debajo: ${K.mmHg(L.s - 4, L.d + 6)} o ${K.mmHg(L.s + 8, L.d - 4)} también cuentan. Ninguna de las siete guías de hipertensión fija un límite inferior, porque una presión baja sin síntomas no suele ser un problema: es frecuente en personas jóvenes, delgadas, deportistas y en el embarazo, y muchas viven así toda la vida sin consecuencias. Lo que importa son los síntomas: mareo, aturdimiento, visión borrosa, debilidad, náuseas o desmayo. Si aparecen al ponerse de pie, puede tratarse de hipotensión ortostática, que se define por una bajada de al menos ${K.num(O.s)} mmHg de máxima o ${K.num(O.d)} de mínima en los ${K.num(O.minutes)} minutos siguientes a levantarse. Una bajada brusca respecto a sus cifras habituales, desmayos repetidos o síntomas con dolor en el pecho, confusión o piel fría y pálida son motivo para consultar, o para llamar a urgencias si son intensos.`,
  faqs: [
    { q: '¿Qué tensión es demasiado baja?', a: `No hay una cifra que sea peligrosa por sí sola. El NHS habla de presión baja por debajo de ${K.mmHg(L.s, L.d)}, pero muchas personas sanas están ahí sin ninguna molestia. Lo que hace que una presión sea «demasiado» baja son los síntomas: mareo al levantarse, visión borrosa, desmayos o confusión. Si los tiene, cuénteselo a su médico aunque la cifra no parezca extrema.` },
    { q: '¿Qué hacer cuando te baja la presión de repente?', a: `Siéntese o túmbese enseguida, mejor con las piernas en alto, para no caerse. Espere a que pase el mareo antes de levantarse despacio, y beba agua si hace calor o lleva horas sin beber. Si se desmaya, se golpea, tiene dolor en el pecho, confusión o la sensación no se pasa en unos minutos, llame a urgencias o pida ayuda.` },
    { q: '¿Es peligroso tener la tensión baja todo el tiempo?', a: `Si siempre ha tenido cifras bajas y se encuentra bien, normalmente no. Las guías no la tratan como enfermedad y no hay medicación para una cifra sin síntomas. Conviene consultar si aparece cansancio intenso, mareos frecuentes o desmayos, o si la presión baja de forma nueva, por ejemplo tras empezar un medicamento o durante una enfermedad.` },
    { q: '¿Una lipotimia es lo mismo que tener la presión baja?', a: `No exactamente. Una lipotimia, o «bajada de presión» como se dice en muchos países de América Latina, es un desmayo breve o casi desmayo causado por una caída momentánea del riego al cerebro, a menudo por calor, estar mucho rato de pie o una emoción fuerte. Puede ocurrir con una presión normal el resto del día. Si se repite, coménteselo a su médico.` },
  ],
  body: (h) => `
<h2>Un límite que no figura en las guías de hipertensión</h2>
<p>Las siete guías de este sitio se escribieron para detectar y tratar la presión alta. Ninguna tiene una categoría para la presión baja: su escala empieza en «óptima», «normal» o «por debajo del umbral» y llega hasta cero. El límite de ${h.mmHg(L.s, L.d)} que se cita en todas partes viene de la información del NHS británico para pacientes, y es una referencia práctica, no un diagnóstico. Por eso el verificador, cuando su cifra queda por debajo, le dice «baja» pero le recuerda que, sin síntomas, suele ser normal.</p>
${h.mini('bp', { t: '¿Está su cifra por debajo del límite de presión baja?', p: ['s', 'd'], d: { s: 88, d: 58, age: 30, sex: 'f' } })}
<p>Pruebe a cambiar solo la mínima: con una máxima de ${h.num(L.s + 8)} y una mínima de ${h.num(L.d - 4)}, la cifra también se considera baja, porque basta con uno de los dos valores.</p>
<h2>Quién tiene la presión baja sin estar enfermo</h2>
<p>Una presión en torno a ${h.mmHg(L.s, L.d)} es habitual en mujeres jóvenes de constitución delgada, en adolescentes, en personas muy entrenadas, cuyo corazón late más despacio y con más fuerza, y durante el embarazo. En todos estos casos, si no hay síntomas, no se trata: es su presión, y es compatible con una vida normal.</p>
<p>La situación cambia cuando la cifra baja respecto a lo habitual de esa persona. Alguien que siempre tuvo ${h.mmHg(130, 80)} y empieza a marcar ${h.mmHg(95, 60)} no está igual que quien siempre estuvo en ${h.mmHg(95, 60)}: algo ha cambiado, y merece una consulta.</p>
<h2>Síntomas que sí importan</h2>
<p>Cuando la presión no alcanza para llevar bastante sangre al cerebro aparecen el mareo, el aturdimiento, la visión borrosa o en túnel, la sensación de debilidad, las náuseas, la confusión y, en el extremo, el desmayo. Suelen durar segundos o pocos minutos y ceden al sentarse o tumbarse. En España se habla de «lipotimia» o de «bajón de tensión»; en México, Colombia o Argentina, de «bajada de presión». Es la misma experiencia.</p>
<h3>Al ponerse de pie: hipotensión ortostática</h3>
<p>El caso más frecuente aparece al levantarse de la cama o de una silla. La sangre baja hacia las piernas y, si el cuerpo no compensa a tiempo, la presión cae. Un consenso internacional la define como una bajada de al menos ${h.num(O.s)} mmHg de máxima o ${h.num(O.d)} de mínima en los ${h.num(O.minutes)} minutos siguientes a ponerse de pie. Se puede comprobar en casa con el simulador de abajo: una toma tras unos minutos tumbado y otra de pie.</p>
${h.mini('ortho', { t: 'Calcule la bajada de presión al levantarse', p: ['ls', 'ld', 'ss', 'sd'], d: { ls: 112, ld: 72, ss: 94, sd: 64 } })}
<h2>Causas frecuentes de una bajada</h2>
<p>El calor, la deshidratación por vómitos, diarrea o simplemente beber poco, estar mucho rato de pie, las comidas copiosas, el alcohol y levantarse de golpe tras estar tumbado son las causas más comunes de un mareo por presión baja. Algunos medicamentos, como los de la tensión, los diuréticos, algunos antidepresivos o los de la próstata, pueden bajarla; si sospecha que uno de ellos le afecta, coménteselo a quien se lo recetó y no lo deje por su cuenta. Con menos frecuencia, la causa es una pérdida de sangre, una infección grave, un problema del corazón o de las hormonas.</p>
${h.box('Cuándo es una urgencia', `<p>Llame a urgencias si la presión baja va acompañada de dolor en el pecho, falta de aire, confusión, piel fría, húmeda y pálida, respiración rápida, heces negras o vómitos con sangre, o si la persona se desmaya y no recupera la conciencia enseguida. Son señales de que el problema no es la presión en sí sino su causa.</p>`)}
<h2>Qué hacer en el día a día</h2>
<p>Con una presión baja habitual y molestias ocasionales, el NHS propone medidas sencillas: levantarse despacio, sentándose primero en el borde de la cama; beber suficiente líquido; evitar estar mucho rato de pie inmóvil; repartir la comida en tomas más pequeñas. No aumente la sal ni tome suplementos por su cuenta: si cree que los necesita, pregúntelo antes a su médico o farmacéutico, sobre todo si tiene problemas de corazón o de riñón.</p>
<p>Si los mareos se repiten, lleve a la consulta un registro con las cifras sentado y de pie, la hora y lo que estaba haciendo. Para comparar con otros grupos, vea la página de ${h.a('normal', 'tensión arterial normal')}, la de ${h.a('older-adults', 'adultos mayores')}, en los que las caídas por mareo son más peligrosas, y la del ${h.a('pregnancy', 'embarazo')}, que tiene sus propios umbrales.</p>
<p>Fuentes: ${h.src('nhs-low')}; ${h.src('ortho-consensus')}; ${h.src('esc2024')}.</p>
`,
});
