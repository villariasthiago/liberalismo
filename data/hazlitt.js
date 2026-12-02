TEXTS.push({
  id: 'hazlitt',
  fecha: 'Se lee solo una selección de capítulos: 1, 3, 4, 8, 9, 17 y 21. El libro se publicó en 1946; algunas cifras y ejemplos son de esa época.',
  primer: {
    titulo: 'Quién es Hazlitt y qué propone',
    quien: [
      'Henry Hazlitt (1894-1993) fue un periodista y economista estadounidense. Su libro “La economía en una lección” (1946) retoma el método de Bastiat, de “lo que se ve y lo que no se ve”, y lo aplica a políticas del siglo XX: obras públicas, impuestos, salario mínimo, inflación.',
      'Está escrito para el público general. No es un tratado técnico, es un manual para detectar argumentos económicos engañosos.'
    ],
    ideas: [
      'La lección: el arte de la economía consiste en mirar los efectos de una política no solo en el corto plazo ni sobre un solo grupo, sino a largo plazo y sobre toda la comunidad.',
      'Todo lo que el Gobierno gasta lo paga alguien, hoy (impuestos) o mañana (deuda, inflación).',
      'Los objetivos económicos deben ser la producción (lo que realmente tenemos para consumir) y no el empleo por sí mismo.'
    ],
    recuadro: ['La falacia que repite el libro', 'Hazlitt dice que el mal economista mira solo la consecuencia directa y visible, y el buen economista mira también las indirectas y lejanas. Es la misma estructura de Bastiat, con ejemplos nuevos.']
  },
  glosario: [
    ['Consecuencias secundarias','Efectos que aparecen después del primero y que afectan a otros grupos. Para Hazlitt, ignorarlos es el origen de la mala economía.'],
    ['Obras públicas','Construcciones financiadas por el Estado (rutas, puentes, edificios).'],
    ['Financiación deficitaria','Que el Estado gaste más de lo que recauda, cubriendo la diferencia con deuda o emisión de dinero.'],
    ['Salario mínimo','Remuneración mínima fijada por ley que un empleador debe pagar. Hazlitt dice que es “un precio” y la analiza como tal.'],
    ['Inflación','Aumento general de los precios. Hazlitt la asocia con la emisión de dinero y con la confusión entre dinero y riqueza.'],
    ['Pleno empleo','Situación en la que casi toda la gente que quiere trabajar tiene empleo. Hazlitt lo trata como consecuencia de la producción y no como un fin.'],
    ['Poder adquisitivo','Capacidad de comprar bienes con una cantidad de dinero.']
  ],
  caso: {
    titulo: 'Presupuesto, obras y coparticipación en La Pampa',
    lead: 'Hazlitt dice que todo gasto público sale de impuestos presentes o futuros. Veamos cómo se reparte la plata en el sistema argentino, según los apuntes de clase de Derecho Público Provincial.',
    items: [
      { h:'Los impuestos no son solo recaudación',
        dice:'Los apuntes dicen que el impuesto es un instrumento político de recaudación, pero también de política económica: los impuestos estimulan o desincentivan ciertos comportamientos.',
        criollo:'Es la idea que Hazlitt desarrolla en el capítulo 4: un impuesto no solo saca plata, también cambia lo que la gente decide hacer.' },
      { h:'Coparticipación primaria',
        dice:'Según el gráfico de los apuntes (art. 3 de la ley 23.548), la coparticipación primaria reparte: Nación 42,34, provincias 54,66, Aportes del Tesoro Nacional 1,00 (ATN) y 2,00 para otro fondo (rotulado “Fondo C.” en el gráfico). Y la distribución secundaria entre provincias es redistributiva.',
        criollo:'Los fondos se cobran a nivel nacional y se reparten. Eso significa que lo que una provincia gasta puede venir de impuestos que pagan otras. Es el tipo de “mano ruda” que no se ve cuando la provincia inaugura una obra.' },
      { h:'Presupuesto y deuda en La Pampa',
        dice:'Del art. 68 inc. 13 y art. 45 de la Constitución de La Pampa (ver caso del texto “El Estado”): el presupuesto no puede prever más gasto que el cálculo de recursos, y la deuda requiere dos tercios, tiene un tope de servicio de 25% de la renta ordinaria y, según el art. 46, no puede usarse para cubrir déficit de administración.',
        criollo:'Son reglas que intentan evitar el problema que describe Hazlitt: gastar sin pensar de dónde sale la plata.' }
    ],
    nota: 'Datos de apuntes de clase de Derecho Público Provincial; las proporciones de la coparticipación pueden haber cambiado y el rótulo del último fondo viene tal cual de una foto de clase. Verificá en la ley vigente antes de citarlos.',
    preguntas: [
      '¿De dónde sale la plata de una obra provincial financiada con coparticipación? ¿Quién la paga?',
      '¿Qué reglas de La Pampa limitan el problema que plantea Hazlitt (gastar sin financiamiento)? ¿Cuáles no lo limitan?',
      'Pensá en una obra provincial reciente: ¿qué se ve y qué no se ve?'
    ],
    hipotesis: '¿Una provincia puede gastar más de lo que recauda sin que alguien lo pague?'
  },
  secciones: [
    { id:'z1', title:'Cap. 1 · La lección', start:'Empieza con “La Economía se halla asediada por mayor número de sofismas…”', tags:[['arg','Tesis central'],['op','Opinión del autor']],
      resumen:'La economía tiene muchos sofismas por dos razones: los intereses egoístas (cada sector defiende lo suyo) y la tendencia a mirar solo las consecuencias inmediatas o sobre un grupo. Esa es la falacia que pasa por alto las consecuencias secundarias. El mal economista ve lo inmediato; el buen economista, también lo lejano. La lección completa: examinar los efectos de una política a largo plazo y sobre todos los grupos.',
      ejemplo:'Un descuento masivo en un negocio da alegría hoy; hay que preguntar cuánto cuesta a largo plazo, igual que con el exceso de dulces.',
      nota:'Hazlitt dice que quienes defienden políticas “contratan a las mejores mentes sobornables”: es una afirmación fuerte de opinión.' },
    { id:'z3', title:'Cap. 3 · Las obras públicas incrementan las cargas fiscales', start:'Empieza con “No existe en el mundo actual creencia más arraigada y contagiosa que la provocada por las inversiones estatales…”', tags:[['arg','Argumento'],['op','Opinión del autor']],
      resumen:'Sostiene que se cree que la inversión estatal es la cura de todo mal, y que todo lo que obtenemos, aparte de los dones gratuitos de la naturaleza, se paga de alguna manera. Los gastos del gobierno se pagan con impuestos; aplazar el pago solo cambia la fecha. Los planes de “gastar sin impuestos” o de acumular deudas que nos debemos a nosotros mismos terminaron, dice, en bancarrota o inflación.',
      ejemplo:null,
      nota:'La afirmación de que esas políticas “conducen siempre” a bancarrota o inflación es general y no se prueba con datos en el pasaje.' },
    { id:'z4', title:'Cap. 4 · Los impuestos desalientan la producción', start:'Empieza con “Existe todavía otro factor…”', tags:[['arg','Argumento']],
      resumen:'Dice que no se trata de pasar plata “del bolsillo derecho al izquierdo”: se toma de A para dar a B. Los defensores de la inversión estatal hablan de los beneficios que recibe B y se olvidan de los costos que soporta A. Además, la carga fiscal recae sobre un sector limitado de contribuyentes, lo que desalienta la producción.',
      ejemplo:'Un subsidio a un sector visible; no se ven los comerciantes que pagaron más impuestos y contrataron menos.',
      nota:'Que los impuestos desalienten la producción es una tesis de Hazlitt: otros economistas discuten cuánto y en qué condiciones.' },
    { id:'z8', title:'Cap. 8 · El licenciamiento de soldados y burócratas', start:'Empieza con “Cuando al finalizar las guerras se proyecta la desmovilización…”', tags:[['arg','Argumento']],
      resumen:'Aborda el temor de que al despedir soldados o burócratas haya desempleo. Dice que con presupuesto equilibrado el Gobierno deja de sostenerlos y los contribuyentes pueden gastar lo que antes se les quitaba, lo que aumenta la demanda civil y genera empleo. Aclara que el caso de la financiación deficitaria es otra cuestión.',
      ejemplo:'Si una provincia reduce un programa que empleaba a mucha gente, el costo que se ve es el desempleo inmediato; Hazlitt dice que no se ve el gasto que se libera.',
      nota:'Es un argumento con supuestos fuertes (presupuesto equilibrado, que la industria privada absorba empleo). Los keynesianos discuten el tiempo y la velocidad de ese ajuste.' },
    { id:'z9', title:'Cap. 9 · El fetichismo del “empleo total”', start:'Empieza con “El objetivo económico de las naciones, como el de los individuos, es lograr el máximo rendimiento con el mínimo esfuerzo…”', tags:[['arg','Argumento central'],['dat','Ejemplos']],
      resumen:'Dice que el progreso económico consiste en obtener más producción con el mismo trabajo (el mulo, la rueda, el ferrocarril). Lo que hay que maximizar es la producción; el empleo es un medio, no un fin. El pleno empleo es consecuencia de la plena producción, no al revés: las tribus primitivas no tienen paro, pero son muy pobres.',
      ejemplo:'Una obra hecha a mano “da más trabajo” que una hecha con máquinas, pero no es más riqueza para la comunidad.',
      nota:'Que el empleo sea “medio y no fin” es una posición de valores. Otras corrientes valoran el trabajo por sí mismo (dignidad, ingresos estables).' },
    { id:'z17', title:'Cap. 17 · Leyes del salario mínimo', start:'Empieza con “Hemos examinado anteriormente algunos de los perniciosos resultados…”', tags:[['arg','Argumento'],['op','Opinión del autor']],
      resumen:'Argumenta que un salario es un precio y se rige por los mismos principios: fijar un mínimo por ley deja sin empleo a quienes valen menos que ese salario para un empleador, así que cambia el salario bajo por paro. La excepción: grupos que cobran por debajo de su valor de mercado, donde los sindicatos podrían actuar con menos daño. Dice que cuanto más ambiciosa es la ley, más probable que el perjuicio supere el beneficio.',
      ejemplo:'Si el salario mínimo sube, un comercio chico puede decidir contratar a menos gente o formalizar menos.',
      nota:'Es el capítulo más discutido: estudios empíricos posteriores encuentran resultados distintos según el caso. No lo uses como dato cerrado.' },
    { id:'z21', title:'Cap. 21 · El hechizo de la inflación', start:'Empieza con “He considerado necesario advertir al lector, una y otra vez…”', tags:[['arg','Argumento'],['dat','Cita (Adam Smith)']],
      resumen:'Dice que hasta ahora separó la inflación para analizarla después. Ahora explica por qué los gobiernos recurren a ella y por qué atrae a las masas: el error más fácil es confundir dinero con riqueza. Describe a los defensores más ingenuos (si el Estado emitiera dinero y lo repartiera, seríamos más ricos) y a otros más cautos que quieren emitir lo justo para cubrir supuestas “lagunas” de poder adquisitivo.',
      ejemplo:null,
      nota:'Acá Hazlitt resume y critica posiciones ajenas con cierta ironía. Para ser justo con ellas, conviene leerlas directamente.' }
  ],
  preguntas: [
    { q:'¿Cuál es “la lección” de Hazlitt?', rub:'Que el buen economista evalúa los efectos de una política no solo inmediatos sino de largo plazo, y no solo sobre un grupo sino sobre toda la comunidad. El mal economista mira solo las consecuencias directas y visibles.' },
    { q:'¿Por qué dice que las obras públicas no son “gratis”?', rub:'Porque todo lo que se obtiene se paga de alguna manera: los gastos del gobierno se financian con impuestos y aplazar el pago solo cambia la fecha. El dinero que va a B se sacó a A.' },
    { q:'¿Qué relación plantea entre producción y empleo?', rub:'La producción es el fin; el empleo es el medio. El pleno empleo es consecuencia de la plena producción. Se puede tener empleo total sin producción plena (países pobres), pero no al revés.' },
    { q:'¿Cómo argumenta contra el salario mínimo?', rub:'Dice que un salario es un precio. Si se fija un mínimo por encima de lo que el empleador valora el trabajo de alguien, esa persona no será contratada: se cambia salario bajo por paro. El efecto es más dañino cuanto más ambiciosa sea la ley.' },
    { q:'¿Cuál es el error básico que, según Hazlitt, alimenta el “hechizo” de la inflación?', rub:'Confundir dinero con riqueza: pensar que si el Estado emite más dinero, la riqueza de todos aumenta.' }
  ],
  posturas: {
    def: ['Quienes comparten el enfoque de Hazlitt dirían…', [
      'Antes de aprobar una política hay que preguntar quién paga y qué efectos tiene sobre otros grupos y a largo plazo.',
      'El empleo no se crea por decreto: se genera cuando aumenta la producción.',
      'La emisión de dinero para financiar gasto no crea riqueza, la traslada y erosiona el valor de la moneda.'
    ]],
    obj: ['Quienes lo critican (keynesianos, economía del comportamiento, estudios empíricos) dirían…', [
      'En recesión, con capacidad ociosa, el gasto público puede aumentar la producción y el empleo, no solo trasladarlos.',
      'Hay estudios empíricos que muestran efectos pequeños o ambiguos de ciertos salarios mínimos sobre el empleo.',
      'Hazlitt ignora que ciertos bienes públicos y regulaciones producen beneficios que el mercado no genera por sí solo.'
    ]]
  },
  ctx: 'Texto: “La economía en una lección”, de Henry Hazlitt (1946), capítulos 1, 3, 4, 8, 9, 17 y 21. Tesis: examinar consecuencias de largo plazo y sobre todos los grupos; todo gasto público se paga con impuestos presentes o futuros; el objetivo es la producción, el empleo es el medio; un salario es un precio y el salario mínimo causa paro; la inflación seduce por confundir dinero con riqueza. Caso (apuntes de clase de Derecho Público Provincial): los impuestos también son política económica; coparticipación primaria (art. 3 ley 23.548: Nación 42,34; provincias 54,66; ATN 1,00; otro fondo 2,00) con distribución redistributiva; presupuesto (art. 68 inc. 13 CLP) y límite de deuda (art. 45 CLP).'
});
