TEXTS.push({
  id: 'seve',
  fecha: 'Es un texto de 1850 (Bastiat murió ese año). La edición del epub está organizada en capítulos con números romanos.',
  primer: {
    titulo: 'La herramienta: ver lo que no se ve',
    quien: [
      'Es uno de los últimos escritos de Bastiat (1850) y cabe en una idea: en economía, una medida produce una cadena de efectos, no uno solo. El primero se ve de inmediato. Los otros llegan después y no se ven. El mal economista mira solo el primero; el buen economista mira también los otros.',
      'Es una herramienta de análisis, no una teoría completa. Sirve para evaluar cualquier política: “¿a quién beneficia a la vista, y quién la paga sin que se note?”. Leés solo los capítulos I, II, III, V, IX y XII.'
    ],
    ideas: [
      'Lo que se ve: el beneficio concentrado y visible (un trabajador que cobra, una obra que se inaugura).',
      'Lo que no se ve: lo que esa plata habría hecho si no se la hubieran sacado a alguien (otro empleo, otro gasto, otro negocio).',
      'Hay que sumar ambos antes de decir que una medida “crea trabajo” o “es una buena inversión”.'
    ],
    recuadro: ['Cómo se aplica', 'Ejemplo hipotético: un municipio asfalta una calle y se ven las máquinas y los obreros. No se ve lo que esos vecinos habrían hecho con la plata que pagaron en tasas, ni si esa cuadra era la prioridad. Eso no quiere decir que la obra esté mal: quiere decir que hay que mirar las dos partes.']
  },
  glosario: [
    ['Sofisma','Un razonamiento que parece correcto pero esconde un error. Bastiat usa la palabra para llamar a los argumentos que miran solo una parte.'],
    ['Contribuyente','La persona que paga impuestos.'],
    ['Crédito','Préstamo. Bastiat dice que, en el fondo, lo que se presta no es dinero sino los productos que ese dinero compra.'],
    ['Derecho al trabajo','Idea de que el Estado debe garantizar empleo a quien lo pida. Bastiat la critica en el capítulo XII.'],
    ['Talleres nacionales','Programa del gobierno francés de 1848 que daba empleo a desocupados, que Bastiat usa como ejemplo.'],
    ['Costo de oportunidad (idea moderna)','Lo que se pierde por elegir una cosa en lugar de otra. Bastiat no usa esa palabra, pero es la idea central: lo que “no se ve”.']
  ],
  caso: {
    titulo: 'Tasas municipales, servicios y el costo oculto',
    lead: 'Un caso de los apuntes de clase de Derecho Público Provincial para practicar la mirada de Bastiat.',
    items: [
      { h:'Qué es una tasa municipal',
        dice:'Una tasa es un tributo que paga un servicio público concreto (alumbrado, barrido, riego, inspecciones). Debe gravar la propiedad de un bien o una actividad onerosa y retribuir un servicio efectivamente prestado o puesto a disposición. Es irrelevante que al contribuyente no le interese el servicio. El costo del servicio debe guardar una “discreta relación” con lo que se factura, sin equivalencia estricta.',
        criollo:'Si el municipio cobra una tasa, tiene que dar algo a cambio y el cobro no puede estar muy lejos de lo que cuesta darlo.' },
      { h:'Límite al impuesto',
        dice:'Los apuntes mencionan que el impuesto debe estar establecido por ley, respetar la igualdad (admitiendo progresividad) y no ser confiscatorio. Citan que la Corte Suprema, en el caso Candy (2009), consideró constitucional hasta el 33% como límite.',
        criollo:'Hay una línea: el Estado no puede quedarse con más de cierta parte de lo que producís. Cuál es la línea justa es una discusión política y jurídica.' },
      { h:'Un caso para aplicar',
        dice:'Caso de clase: en un local bailable, un inspector detecta una salida de emergencia cerrada con candado, da diez días para corregirla y no clausura. Dos noches después hay un incendio y varias personas resultan heridas. Las víctimas demandan al municipio por falta de servicio; el municipio responde que la clausura inmediata solo procede ante peligro grave e inminente.',
        criollo:'Acá lo que “se ve” es el costo de clausurar (un local cerrado, empleos suspendidos). Lo que “no se ve” hasta que pasa es el costo de no hacerlo. Es un buen ejemplo de que la regla de Bastiat sirve para mirar tanto los costos de actuar como los de no actuar.' }
    ],
    nota: 'Los datos y el caso provienen de apuntes de clase; verificalos antes de citarlos en público.',
    preguntas: [
      '¿Qué se ve y qué no se ve en la tasa por alumbrado y barrido que paga un vecino?',
      'En el caso de la salida de emergencia, ¿quién paga el costo si el inspector no clausura? ¿Y si clausura?',
      '¿Se te ocurre una obra pública reciente de La Pampa donde “lo que se ve” sea mucho y “lo que no se ve” no esté claro?'
    ],
    hipotesis: '¿Una obra pública que “genera trabajo” es siempre un buen negocio para la comunidad?'
  },
  secciones: [
    { id:'e1', title:'I. El cristal roto', start:'Empieza con “¿Ha sido usted alguna vez testigo de la cólera de un buen burgués…?”', tags:[['arg','Argumento'],['dat','Ejemplo (parábola)']],
      resumen:'Un chico rompe una ventana y los presentes consuelan al dueño: “la desdicha sirve para algo; hay que reparar y el cristalero trabaja”. Bastiat acepta que el cristalero cobra seis francos (lo que se ve). Pero esos seis francos el dueño ya no los puede gastar en otra cosa (lo que no se ve). Conclusión: la destrucción no crea riqueza, solo desplaza el gasto.',
      ejemplo:'Es como decir que un incendio “es bueno” porque da trabajo a los albañiles. Da trabajo, pero se perdió una casa que ya existía.',
      nota:'Es una parábola con números inventados: sirve para ilustrar un principio, no demuestra una cifra real.' },
    { id:'e2', title:'II. El despido', start:'Empieza con “Lo que vale para un hombre vale para un pueblo…”', tags:[['arg','Argumento']],
      resumen:'Bastiat acepta que si una nación necesita un ejército para su seguridad, es un sacrificio razonable. Su crítica es a quien dice que el gasto es una ventaja porque “mantiene a cien mil personas”. Distingue dos preguntas: si el servicio vale lo que cuesta, y si el gasto en sí es una virtud. Para él la segunda es la herejía.',
      ejemplo:'Un hospital que se justifica por la seguridad sanitaria es una discusión. Un hospital que se justifica solo porque “da empleo” es la otra.',
      nota:'Bastiat acá no se opone a que el Estado tenga ejército: se opone a justificarlo por el empleo que genera.' },
    { id:'e3', title:'III. Los impuestos', start:'Empieza con “¿Nunca les ha sucedido oír decir: Los impuestos son el mejor emplazamiento…?”', tags:[['arg','Argumento'],['op','Opinión del autor']],
      resumen:'Responde a quienes dicen que los impuestos son una lluvia fecunda que “hace vivir a muchas familias”. Lo que se ve: el funcionario que gasta y los proveedores que cobran. Lo que no se ve: el contribuyente al que le quitaron esa plata y que ya no puede gastarla. Si un funcionario gasta cien de más, un contribuyente gasta cien de menos.',
      ejemplo:'Si la provincia sube una tasa y compra equipamiento, se ve el equipamiento. No se ve la heladera que no se compró un comerciante.',
      nota:'Bastiat no dice que todo gasto público sea malo: dice que hay que preguntarse si ese gasto vale más que lo que el contribuyente habría hecho con esa plata.' },
    { id:'e5', title:'V. Obras públicas', start:'Empieza con “Que una nación, después de haberse asegurado de que una gran empresa debe beneficiar a la comunidad…”', tags:[['arg','Argumento']],
      resumen:'Si una obra beneficia a la comunidad y se financia con aportes comunes, nada más natural. Lo que lo irrita es el argumento “además es una manera de crear trabajo”. El camino da trabajo a unos obreros (se ve), pero priva de trabajo a otros, porque los fondos salieron de algún lado (no se ve). Cuenta el ejemplo de mil obreros que cobran por una carretera y de los millones que no “descienden de la luna” sino que se cobran en impuestos.',
      ejemplo:'Una ruta se justifica por lo que mejora (menos tiempo de viaje, más producción), no por los obreros que emplea.',
      nota:'Bastiat acepta la obra si el beneficio común es real. Lo que cuestiona es el empleo como justificación.' },
    { id:'e9', title:'IX. El crédito', start:'Empieza con “Desde siempre, pero sobre todo en los últimos años, se ha buscado universalizar la riqueza universalizando el crédito…”', tags:[['arg','Argumento'],['dat','Contexto (1848)']],
      resumen:'Critica a quienes proponían “universalizar la riqueza” universalizando el crédito. Dice que hay que olvidarse del dinero y mirar los productos: cuando alguien pide plata para comprar un carro, lo que se le presta en realidad es el carro. Siguiendo ese razonamiento, el crédito no crea cosas: las transfiere de quien las produjo a quien las usa (conclusión que se desprende de su argumento).',
      ejemplo:'Un crédito a tasa baja para una cooperativa no “crea plata”: dirige recursos que otros no van a usar.',
      nota:'Es una explicación sencilla del crédito, que ignora, por ejemplo, el rol de los bancos que crean dinero. Otras escuelas la discutirían (ver “Cómo lo leerían otros”).' },
    { id:'e12', title:'XII. Derecho al trabajo, derecho al beneficio', start:'Empieza con “Hermanos, cotizad para proveerme de obreros a vuestro precio…”', tags:[['arg','Argumento'],['dat','Dato histórico (1848)']],
      resumen:'Define el “derecho al trabajo” como socialismo elemental (que otros paguen mis obreros a un precio que fijo yo) y el “derecho al beneficio” como socialismo refinado (que otros paguen mis obreros a mi precio). Para él ambos viven de lo que se ve y mueren por lo que no se ve. Los talleres nacionales de 1848 en Francia le sirven como ejemplo de por qué ese derecho se desprestigió.',
      ejemplo:'Un subsidio a una industria específica por “defender el empleo” se ve en los puestos preservados; no se ve en las demás actividades que no recibieron ese apoyo o en los consumidores que pagan más.',
      nota:'Acá Bastiat opina sobre eventos de su época, desde su posición. Para evaluar los talleres nacionales conviene contrastar con otra fuente histórica.' }
  ],
  preguntas: [
    { q:'Explicá con tus palabras la idea de “lo que se ve y lo que no se ve”.', rub:'Una medida económica tiene un primer efecto inmediato y visible, y otros posteriores que no se ven. El mal economista mira solo el primero; el buen economista incluye los demás.' },
    { q:'En el cristal roto, ¿qué es lo que se ve y qué lo que no se ve?', rub:'Se ve que el cristalero cobra la reparación (seis francos). No se ve que el dueño ya no puede gastar esos seis francos en otra cosa. La destrucción no crea riqueza, solo cambia a quién va el gasto.' },
    { q:'¿Qué diferencia marca Bastiat entre defender un gasto por su utilidad y defenderlo por el empleo que da?', rub:'Si el servicio (ejército, obra) vale lo que cuesta, es un sacrificio razonable. Decir que el gasto es una ventaja porque emplea gente es la “herejía”: pasa por alto que ese dinero se sacó a otros.' },
    { q:'¿Cuál es el argumento sobre los impuestos y el gasto de los funcionarios?', rub:'Cuando un funcionario gasta cien de más, un contribuyente gasta cien de menos. El gasto del funcionario se ve; el del contribuyente no, porque se le impide hacerlo.' },
    { q:'¿Qué dice Bastiat sobre el crédito y por qué lo ve como una ilusión?', rub:'Que no se presta dinero sino los productos que el dinero compra. Universalizar el crédito no crea riqueza; solo la transfiere. La ilusión es confundir valor monetario con productos y papel moneda con valor.' }
  ],
  posturas: {
    def: ['Quienes comparten el método de Bastiat dirían…', [
      'Toda medida pública debe evaluarse por sus efectos completos, incluido lo que dejó de hacerse.',
      '“Crea empleo” no alcanza como justificación: hay que preguntar qué empleos se perdieron.',
      'El crédito dirigido y los subsidios trasladan recursos; no los multiplican por sí mismos.'
    ]],
    obj: ['Quienes lo cuestionan (keynesianos y economistas que defienden el gasto público anticíclico) dirían…', [
      'En una recesión hay recursos ociosos (gente sin trabajo, fábricas sin usar). Ahí el gasto público puede emplear lo que de otro modo no se emplearía, y “lo que no se ve” es menor de lo que Bastiat supone.',
      'El crédito y la banca pueden ampliar la producción real, no solo transferirla.',
      'El método de mirar costos ocultos es válido, pero también hay beneficios que no se ven (educación, salud, infraestructura que dan frutos a largo plazo).'
    ]]
  },
  ctx: 'Texto: “Lo que se ve y lo que no se ve”, de Frédéric Bastiat (1850). Se leen los capítulos I (El cristal roto), II (El despido), III (Los impuestos), V (Obras públicas), IX (El crédito) y XII (Derecho al trabajo, derecho al beneficio). Caso (apuntes de clase de Derecho Público Provincial): las tasas municipales retribuyen servicios divisibles efectivamente prestados o puestos a disposición, con una “discreta relación” entre costo y monto; el impuesto debe ser por ley, igualitario y no confiscatorio (los apuntes citan el caso Candy, 2009, con límite del 33%). Caso de clase “La salida de emergencia”: un inspector detecta una salida bloqueada, da diez días y no clausura; después hay un incendio con heridos; las víctimas demandan al municipio por falta de servicio.'
});
