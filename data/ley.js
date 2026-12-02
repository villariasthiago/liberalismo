TEXTS.push({
  id: 'ley',
  fecha: 'Texto de 1850. Es el más largo de Bastiat de esta lista: leelo en 3 o 4 tandas.',
  primer: {
    titulo: 'Qué propone Bastiat en La Ley',
    quien: [
      'Es el mismo Bastiat de “El Estado”, pero con la teoría completa. En vez de ironía, acá desarrolla una definición de qué es la ley y qué debería hacer. Es una obra de 1850, de un autor que vivió la revolución de 1848 en Francia y escribió en contra del socialismo de su época.'
    ],
    ideas: [
      'Cada persona tiene derecho a defender su vida, su libertad y su propiedad. La ley es la organización colectiva de ese derecho de legítima defensa.',
      'La ley se “pervierte” cuando, en vez de defender esos derechos, se usa para repartir ventajas: eso es lo que llama expoliación legal (quitarle a unos para dar a otros, con la ley como instrumento).',
      'Si la ley hace solo lo que debe (impedir la injusticia), no hay motivo de conflicto político. Si empieza a repartir, todos quieren controlarla y la política se vuelve una pelea.'
    ],
    recuadro: ['La ley en sentido “negativo”', 'Para Bastiat la ley sirve para impedir que alguien dañe a otro (robo, fraude, violencia). No para hacer que las personas sean educadas, solidarias o morales. Eso lo deja a la iniciativa libre de cada persona y de la sociedad.']
  },
  glosario: [
    ['Legítima defensa','Derecho de una persona a defender su vida, su libertad y su propiedad, incluso por la fuerza. Bastiat dice que la ley es la organización colectiva de ese derecho.'],
    ['Expoliación (legal)','Quitar a unos el fruto de su trabajo para dárselo a otros. Es “legal” cuando se hace con una ley.'],
    ['Proteccionismo / aranceles','Impuestos a los productos importados para favorecer a los productores locales. Bastiat los cita como expoliación legal.'],
    ['Filantropía','Amor a la humanidad; ayuda a los demás. Bastiat dice que la “falsa filantropía” es una de las causas de la perversión de la ley, cuando se le pide a la ley que haga caridad por la fuerza.'],
    ['Socialismo','En el texto, la doctrina de su época que quiere que el Estado organice la sociedad. Bastiat dice que parte de una idea de la humanidad como material que el legislador moldea.'],
    ['Legislador','El que dicta leyes. Bastiat critica a los pensadores que lo ven como un “alfarero” frente a la arcilla de la humanidad.']
  ],
  caso: {
    titulo: 'El poder de policía: ¿defender derechos o limitarlos?',
    lead: 'Bastiat dice que la ley solo debería defender derechos. Pero los apuntes de clase de Derecho Público Provincial enseñan que el Estado también limita derechos. ¿Dónde está la línea?',
    items: [
      { h:'Poder de policía',
        dice:'Es la facultad del Estado para crear leyes y normas que limitan los derechos de las personas. Su meta es cuidar la salud, la seguridad, la moral y el bienestar de toda la sociedad.',
        criollo:'El Estado puede, por ejemplo, exigir salidas de emergencia en un local o prohibir ciertas actividades. Bastiat aceptaría lo que protege a otros de un daño; discutiría lo que obliga a alguien por su propio bien o por “moral”.' },
      { h:'Reglas para el impuesto',
        dice:'Según los apuntes, los impuestos deben establecerse por ley (los vota quien los paga, a través del Congreso), respetar la igualdad (admitiendo progresividad) y no ser confiscatorios (hasta el 33% en el criterio citado de la Corte).',
        criollo:'Un impuesto “progresivo” hace pagar proporcionalmente más a quien más tiene. Para Bastiat, eso podría ser expoliación; para otros, es justicia. Es un punto de debate real.' },
      { h:'Criterios de coparticipación',
        dice:'Hay dos criterios para repartir fondos entre provincias: devolutivo (cada una recibe en proporción a lo que genera) o redistributivo (se procura mayor igualdad entre provincias). Según los apuntes, el sistema argentino usa el redistributivo.',
        criollo:'Con el criterio redistributivo, las provincias más ricas aportan más de lo que reciben. Para Bastiat sería una forma de expoliación legal; otros dirían que es solidaridad federal.' }
    ],
    nota: 'Datos de apuntes de clase de Derecho Público Provincial. Los criterios de reparto y los topes pueden haber cambiado; verificalos antes de citarlos.',
    preguntas: [
      'De las tres reglas, ¿cuál se parece más a “la ley como defensa de derechos” y cuál a “la ley como reparto”?',
      '¿El poder de policía entra en lo que Bastiat aceptaría? ¿Hasta dónde?',
      '¿Quién gana y quién pierde con la coparticipación redistributiva? ¿Es lo mismo que “expoliación” para Bastiat?'
    ],
    hipotesis: '¿La ley debería limitarse a defender derechos, o también puede corregir desigualdades?'
  },
  secciones: [
    { id:'l1', title:'La ley pervertida y el origen de los derechos', start:'Empieza con “La ley, ¡pervertida!…” y “La vida es un don de Dios”', tags:[['arg','Tesis central'],['op','Opinión del autor']],
      resumen:'Abre con la denuncia: la ley fue apartada de su finalidad y convertida en instrumento de toda la codicia. Luego argumenta que las personas tienen vida, libertad y propiedad antes de que existan las leyes; las leyes no crean esos derechos, los protegen. De ahí deriva su definición: ¿qué es la ley? La organización colectiva del derecho individual de legítima defensa.',
      ejemplo:null,
      nota:'La tesis de que los derechos son anteriores a la ley es filosófica (iusnaturalismo). Otras tradiciones, como el positivismo jurídico, la discuten.' },
    { id:'l2', title:'Cómo se pervierte la ley', start:'Empieza con “La ley se ha pervertido bajo la influencia de dos causas muy diferentes…”', tags:[['arg','Argumento'],['op','Opinión del autor']],
      resumen:'Dos causas: el egoísmo sin inteligencia y la falsa filantropía. Parte de una inclinación humana, que cree universal: evitar el esfuerzo y vivir a costa de los demás. Si la ley está en manos de un grupo, ese grupo la usa para su beneficio. Cuando el voto se universaliza, todos buscan participar en la expoliación en lugar de terminarla.',
      ejemplo:'Un arancel que encarece un producto importado beneficia al fabricante local y perjudica a los consumidores. Eso es lo que Bastiat llamaría expoliación legal.',
      nota:'La idea de que la inclinación humana es “vivir a expensas del otro” es un supuesto del autor, no un dato demostrado.' },
    { id:'l3', title:'Resultados de la expoliación legal', start:'Empieza con “Resultados de la expoliación legal”', tags:[['arg','Argumento']],
      resumen:'Dice que no hay mayor desgracia que la ley convertida en instrumento de expoliación. Se destruye la idea de justicia: la gente confunde lo legal con lo legítimo. Si la expoliación es legal, se vuelve una cuestión política en la que cada grupo lucha por apoderarse de la ley. Y la ley pasa a provocar conflicto.',
      ejemplo:'Piensa en una discusión por un subsidio: cada sector argumenta por qué debe recibirlo, y la discusión deja de ser sobre justicia y pasa a ser sobre poder.',
      nota:'Bastiat da ejemplos de su época (esclavitud y aranceles en EE.UU.). Conviene verificar los hechos con una fuente independiente.' },
    { id:'l4', title:'La ley como fuerza: concepto negativo, caridad, educación y moral', start:'Empieza con “La ley es la fuerza”, “La ley, concepto negativo”, “La ley y la caridad”, “La ley y la educación”', tags:[['arg','Argumento central']],
      resumen:'La ley tiene la fuerza como sanción, por eso solo puede usarse para impedir la injusticia. Si impone un modo de trabajo, una enseñanza o una fe, sustituye la iniciativa libre por la voluntad del legislador. Aplica esto a tres casos: caridad (la ley no puede dar a unos sin quitar a otros), educación (puede dejar que se realice libremente o forzar a algunos a pagar la de otros) y moral. Distingue la organización natural (voluntaria) de la forzada.',
      ejemplo:'Un ejemplo a debatir: una escuela pública gratuita. Para Bastiat implica quitar a unos para pagar a otros; para sus críticos, es una inversión que beneficia a toda la sociedad.',
      nota:'La definición de “justicia” como mera ausencia de injusticia es una opción filosófica; otras corrientes dicen que la justicia incluye dar a cada uno lo necesario.' },
    { id:'l5', title:'Los legisladores y los socialistas: la humanidad como arcilla', start:'Empieza con “Los socialistas quieren la conformidad forzada” y “Los legisladores pretenden moldear la humanidad”', tags:[['arg','Argumento'],['dat','Dato (citas de otros autores)']],
      resumen:'Critica a una larga tradición de pensadores (cita a Rousseau, Bossuet, Fénelon y otros) que ven al legislador como un alfarero y a la humanidad como arcilla pasiva. Los socialistas, dice, tratan a las personas como un jardinero a sus árboles. Su respuesta: la humanidad tiene fuerzas propias, y el legislador es también un ser humano, no un ser superior.',
      ejemplo:'Un plan que pretende “reeducar” hábitos de consumo o de ahorro por ley parte de que alguien sabe mejor que cada persona qué le conviene.',
      nota:'Bastiat cita a sus adversarios de forma selectiva. Para ser justos con ellos habría que leer los textos completos.' },
    { id:'l6', title:'Conclusión: la ley es la justicia', start:'Empieza con “La ley es la justicia…” (parte final)', tags:[['op','Tesis normativa']],
      resumen:'Cierra con una idea repetida: la ley es la justicia. No debe ser otra cosa. Su respuesta a Lamartine: la segunda mitad de su programa (la fraternidad forzada) destruiría la primera (la libertad). Dice que hay que elegir entre expoliación parcial, universal o ninguna, y que él elige ninguna.',
      ejemplo:null,
      nota:'Es una posición de valores. Los datos y argumentos anteriores la apoyan, pero no la demuestran por sí solos.' }
  ],
  preguntas: [
    { q:'¿Cómo define Bastiat la ley y de dónde la deriva?', rub:'La ley es la organización colectiva del derecho individual de legítima defensa. Lo deriva de que cada persona tiene derecho a defender su vida, su libertad y su propiedad, y puede delegar esa defensa en una fuerza común.' },
    { q:'¿Qué es la “expoliación legal” y por qué la considera tan grave?', rub:'Es usar la ley para quitar a unos lo suyo y dárselo a otros. Es grave porque destruye la idea de justicia (se confunde lo legal con lo legítimo) y convierte la ley en objeto de lucha de todos los grupos.' },
    { q:'Mencioná las dos causas de la perversión de la ley.', rub:'El egoísmo sin inteligencia y la falsa filantropía.' },
    { q:'¿Por qué dice que la ley solo puede tener un carácter “negativo”?', rub:'Porque la ley tiene como sanción necesaria la fuerza. Si impone un modo de trabajo, una enseñanza o una fe, sustituye la voluntad individual por la del legislador. Solo es legítima cuando impide la injusticia.' },
    { q:'Bastiat compara a los legisladores con alfareros y jardineros. ¿Qué crítica hace?', rub:'Dice que ciertos pensadores tratan a la humanidad como materia pasiva (arcilla o árboles) que el legislador moldea, y que los socialistas siguen esa idea. Bastiat sostiene que las personas tienen fuerzas propias y que el legislador es otro ser humano.' }
  ],
  posturas: {
    def: ['Quienes comparten la tesis de Bastiat dirían…', [
      'La función esencial del Estado es garantizar derechos iguales; cuando reparte ventajas, los grupos con más poder terminan capturándolo.',
      'Lo legal no es automáticamente justo: hay que preguntar si una ley protege derechos o reparte beneficios.',
      'La caridad y la educación son más sanas cuando son voluntarias, porque respetan la libertad de quien paga y de quien recibe.'
    ]],
    obj: ['Quienes lo objetan (liberalismo igualitario, socialdemocracia, doctrina social) dirían…', [
      'Definir la justicia solo como no dañar deja afuera la desigualdad de origen: sin educación y salud básicas, la igualdad de derechos es formal.',
      'Los derechos mismos cuestan plata: proteger la propiedad requiere policía y jueces, que se pagan con impuestos. No hay línea clara entre “defender” y “repartir”.',
      'La política de redistribución no es “expoliación” sino una decisión democrática sobre cómo repartir cargas y beneficios.'
    ]]
  },
  ctx: 'Texto: “La Ley”, de Frédéric Bastiat (1850). Tesis: la ley es la organización colectiva del derecho individual de legítima defensa; se pervierte por egoísmo sin inteligencia y por falsa filantropía; la expoliación legal es usar la ley para que unos vivan a expensas de otros; la ley solo puede ser negativa (impedir la injusticia). Caso de La Pampa (apuntes de clase de Derecho Público Provincial): poder de policía (facultad del Estado de limitar derechos para cuidar salud, seguridad, moral y bienestar); impuestos por ley, igualdad (admitiendo progresividad) y no confiscatoriedad (límite del 33% citado en los apuntes, caso Candy, 2009); coparticipación con criterio redistributivo en el sistema argentino.'
});
