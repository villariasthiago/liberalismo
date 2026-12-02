TEXTS.push({
  id: 'hayek',
  fecha: 'Ensayo publicado en American Economic Review en 1945 (traducción al español de la edición del PDF).',
  primer: {
    titulo: 'Quién es Hayek y qué propone',
    quien: [
      'Friedrich A. Hayek (1899-1992) fue un economista y filósofo de la escuela austríaca, y ganó el Nobel de Economía en 1974. Este ensayo de 1945 es un clásico y se lo cita en cualquier debate sobre planificación y mercado.',
      'Su pregunta no es “¿qué sistema es más justo?” sino “¿cómo se usa el conocimiento que está disperso entre millones de personas?”. Y su respuesta es que los precios ayudan a coordinar ese conocimiento.'
    ],
    ideas: [
      'El problema económico de la sociedad no es solo asignar recursos que ya conocemos, sino usar conocimiento que nadie posee completo.',
      'Hay un tipo de conocimiento clave: el de las circunstancias particulares de tiempo y lugar (quién necesita qué, dónde, ahora). Lo tiene la persona que está en el terreno, y no puede reunirse en una sola oficina.',
      'El sistema de precios transmite esa información de forma resumida: te dice cuánto escasea algo sin que tengas que saber por qué.'
    ],
    recuadro: ['El ejemplo del estaño', 'Si aparece un nuevo uso del estaño o desaparece una fuente de suministro, sube su precio. Los usuarios de estaño no necesitan saber la causa: solo que tienen que economizarlo. El precio hace que miles de personas se adapten sin que nadie les dé una orden.']
  },
  glosario: [
    ['Planificación central','Sistema donde una autoridad decide qué producir y cómo, para toda la economía.'],
    ['Conocimiento disperso','Información fragmentada en la mente de millones de personas; nadie la tiene toda.'],
    ['Conocimiento científico vs. conocimiento de circunstancias de tiempo y lugar','El primero es el de reglas generales (de expertos). El segundo es práctico y particular (quién necesita qué en este momento y lugar). Hayek dice que el segundo es igual de importante.'],
    ['Sistema de precios','Mecanismo por el que los precios señalan la escasez y orientan a las personas a usar recursos de modo económico, sin que nadie decida desde arriba.'],
    ['Descentralización','Que las decisiones las tomen quienes están en el terreno, no una autoridad central.'],
    ['Equilibrio (supuesto teórico)','Modelo en que se supone que todos tienen un conocimiento más o menos perfecto. Hayek dice que ese supuesto nos ha impedido ver el verdadero rol de los precios.']
  ],
  caso: {
    titulo: 'Federalismo, competencias y servicios públicos',
    lead: 'La idea de Hayek (decidir donde está el conocimiento) conecta con el federalismo. Datos de los apuntes de clase de Derecho Público Provincial.',
    items: [
      { h:'Conservados y delegados',
        dice:'En el sistema federal argentino las provincias conservan todo el poder que no delegaron a la Nación (poderes conservados), y las provincias no ejercen el poder delegado a Nación (poderes delegados).',
        criollo:'Parte de las decisiones se toman cerca de la gente (provincias, municipios) y parte se concentran en Nación. Hayek diría que conviene acercar la decisión a quien tiene la información.' },
      { h:'Problemas del federalismo según los apuntes',
        dice:'Los apuntes mencionan duplicidad regulatoria (normas de Nación, provincia y municipio), duplicidad burocrática, la “lotería del código postal” (tener más o menos derechos según dónde se vive) y la dificultad para saber dónde juega cada nivel. Como ejemplo, ciertos servicios de cuidado infantil existen en CABA y no en La Pampa.',
        criollo:'Descentralizar tiene un costo: más normas, más oficinas y diferencias entre provincias. Es un equilibrio entre “cerca de la gente” y “parejo para todos”.' },
      { h:'Servicios públicos y monopolios',
        dice:'Los apuntes citan el art. 42 de la Constitución Nacional: las autoridades proveerán a la defensa de la competencia contra toda forma de distorsión de los mercados, al control de los monopolios naturales y legales y a la calidad y eficiencia de los servicios públicos. Los apuntes agregan que el Estado debe controlar a los monopolios y proteger la competencia.',
        criollo:'Un monopolio no tiene precios que lo disciplinen. Por eso hay un control del Estado. Es un punto donde Hayek y los defensores de la regulación pueden coincidir en el objetivo y discrepar en el método.' }
    ],
    nota: 'Datos de apuntes de clase de Derecho Público Provincial. El ejemplo de la “lotería del código postal” y el de CABA/La Pampa se toman tal cual de los apuntes.',
    preguntas: [
      '¿Qué información tiene una intendencia que Nación no tiene? ¿Qué información tiene Nación que una intendencia no tiene?',
      'Si un servicio público es un monopolio (agua, energía), ¿qué hace las veces de “precio” que informe la escasez?',
      '¿Hay alguna decisión hoy centralizada en Nación o en la provincia que, según vos, convendría decidir más cerca de la gente?'
    ],
    hipotesis: '¿Es mejor que las decisiones las tome quien tiene el conocimiento o quien tiene la visión de conjunto?'
  },
  secciones: [
    { id:'h1', title:'El verdadero problema económico', start:'Empieza con “¿Cuál es el problema que queremos resolver cuando tratamos de construir un orden económico racional?”', tags:[['arg','Tesis central']],
      resumen:'Dice que el problema no es asignar recursos dados (eso es un problema lógico que se resuelve con ecuaciones si se conoce todo). El problema real es que los “datos” no están dados a nadie en conjunto: están dispersos en la mente de muchas personas. Hay que usar de la mejor manera un conocimiento que ninguna persona posee entero.',
      ejemplo:null,
      nota:'Esta es la tesis del ensayo; todo lo demás la desarrolla.' },
    { id:'h2', title:'Dos tipos de conocimiento', start:'Empieza con “…conocimiento de las circunstancias particulares de tiempo y lugar”', tags:[['arg','Argumento']],
      resumen:'Hoy se da por supuesto que el conocimiento relevante es el científico (de reglas generales, que puede estar en manos de expertos). Hayek dice que existe otro, desorganizado pero importante: el de las circunstancias particulares de tiempo y lugar. Cada persona tiene alguna información única que solo puede usarse bien si se le dejan decidir a ella, o si participa activamente. Pone ejemplos: el que aprovecha viajes de barcos que irían vacíos, el corredor inmobiliario, el intermediario que aprovecha diferencias locales de precios.',
      ejemplo:'Un comerciante de un pueblo sabe qué se vende y cuándo, algo que no aparece en ninguna estadística nacional.',
      nota:'Que se desprecie este tipo de conocimiento es una observación del autor sobre la opinión de su época.' },
    { id:'h3', title:'Por qué no se puede centralizar', start:'Empieza con “las estadísticas que debería usar tal autoridad central…”', tags:[['arg','Argumento']],
      resumen:'Una autoridad central trabaja con estadísticas, que dejan de lado las pequeñas diferencias entre cosas parecidas. Pero justamente esas diferencias importan. Además, la economía cambia constantemente y esos cambios requieren decisiones en el terreno. Por eso la decisión debe ser descentralizada. Pero queda un problema: ¿cómo comunicar al que decide en el terreno lo que ocurre más lejos?',
      ejemplo:null,
      nota:'Es un argumento sobre límites del conocimiento, no sobre la mala fe de los planificadores.' },
    { id:'h4', title:'El sistema de precios como comunicación', start:'Empieza con “Vale la pena considerar brevemente un ejemplo muy sencillo… el estaño”', tags:[['arg','Argumento central'],['dat','Ejemplo']],
      resumen:'Explica con el ejemplo del estaño: el precio sube y esa señal basta para que miles de usuarios economicen sin saber por qué. El efecto se extiende a todo el sistema. El precio resume información que ninguna persona maneja entera, y lo hace sin que nadie lo diseñe. Dice que el sistema de precios es un mecanismo de comunicación y llama “maravilla” a que funcione así. Aclara que no surgió por un “milagro espontáneo”, como lo deforman sus críticos: el ser humano pudo desarrollar la división del trabajo porque encontró un método que lo hizo posible.',
      ejemplo:'Cuando sube el precio de la soja o del combustible, miles de personas ajustan sus decisiones sin que nadie les explique qué pasó en el mundo.',
      nota:'Que el sistema de precios surgió de la evolución y no del diseño es una tesis de Hayek, no un dato histórico demostrado en el texto.' },
    { id:'h5', title:'Consecuencias para el debate sobre planificación', start:'Empieza con la referencia a Lange, Lerner y Schumpeter', tags:[['arg','Argumento'],['dat','Dato (menciones)']],
      resumen:'Discute con los economistas que sostienen que el cálculo socialista se resolvió en teoría. Dice que esa respuesta parte del supuesto de que todos tenemos un conocimiento casi perfecto y por eso no ve la verdadera función de los precios. Sostiene que usamos constantemente reglas, símbolos y hábitos cuyo significado no comprendemos del todo, y que eso nos permite aprovechar conocimiento que ninguno posee.',
      ejemplo:null,
      nota:'Acá Hayek polemiza con autores concretos; para ser justo con ellos hay que leer sus textos.' }
  ],
  preguntas: [
    { q:'¿Cuál es el problema económico central según Hayek?', rub:'No es asignar recursos dados, sino usar un conocimiento disperso que ninguna persona ni autoridad posee completo. Hay que lograr que ese conocimiento esté disponible para quien decide.' },
    { q:'¿Qué diferencia hay entre conocimiento científico y conocimiento de circunstancias de tiempo y lugar?', rub:'El científico son reglas generales que pueden estar en manos de expertos. El otro es práctico, particular y desorganizado: quién necesita qué, dónde y cuándo. Lo tiene quien está en el terreno.' },
    { q:'Explicá el ejemplo del estaño.', rub:'Si aparece un nuevo uso o desaparece una fuente de estaño, su precio sube. Los usuarios no necesitan saber la causa; la señal los lleva a economizarlo. El efecto se extiende por el sistema sin que nadie lo coordine desde arriba.' },
    { q:'¿Por qué una autoridad central tendría dificultades para reemplazar al mercado?', rub:'Porque trabaja con estadísticas que dejan de lado las diferencias particulares, no puede reunir todo el conocimiento disperso y la economía cambia continuamente, lo que exige decisiones locales y rápidas.' },
    { q:'¿Qué crítica hace Hayek al supuesto del “conocimiento perfecto”?', rub:'Que esa teoría supone que todos tienen un conocimiento casi perfecto y por eso no ve la función real de los precios: comunicar y coordinar un conocimiento que nadie tiene entero.' }
  ],
  posturas: {
    def: ['Quienes comparten el argumento de Hayek dirían…', [
      'Ningún organismo puede reunir el conocimiento local de millones de personas; por eso conviene descentralizar y respetar las señales de precios.',
      'Cuando se fijan precios por decreto, se pierde la información que el precio transmite.',
      'La planificación central no falla por mala fe, falla por límites de conocimiento.'
    ]],
    obj: ['Quienes lo cuestionan (economía keynesiana, economía institucional, planificación indicativa) dirían…', [
      'Los precios no siempre reflejan costos sociales (contaminación, monopolios), y el Estado necesita corregirlos.',
      'Hoy hay datos masivos y tecnologías que cambian el problema de la información; la planificación podría ser más viable.',
      'Aceptar el argumento de Hayek no implica rechazar toda regulación: puede haber intervenciones que usen señales de mercado (impuestos correctivos, regulación de monopolios).'
    ]]
  },
  ctx: 'Texto: “El uso del conocimiento en la sociedad”, de Friedrich A. Hayek (1945). Tesis: el problema económico es usar conocimiento disperso que nadie posee entero; existe el conocimiento científico y el de circunstancias de tiempo y lugar; no se puede centralizar; el sistema de precios comunica información (ejemplo del estaño); se critica el supuesto de conocimiento perfecto de la teoría del equilibrio. Caso (apuntes de clase de Derecho Público Provincial): poderes conservados y delegados; problemas del federalismo (duplicidad regulatoria y burocrática, “lotería del código postal”); art. 42 CN sobre defensa de la competencia y control de monopolios naturales y legales.'
});
