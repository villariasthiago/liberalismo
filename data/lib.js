/* Biblioteca: metadatos, orden de lectura y accesos a Drive */
window.TEXTS = window.TEXTS || [];
window.LIB = {
  folders: {
    root:  { name: 'Carpeta Liberalismo (todo)', id: '1RQhUH7Z1TXQa-ziryEmcKZBjX7gkzEPt', sub: 'La carpeta madre, con epub y pdf' },
    epub:  { name: 'Carpeta EPUB (para la tablet)', id: '1YTNTwzhUwdv7zCYQlAvJ3kn4P5Hgi86J', sub: '13 libros en epub' },
    esencial: { name: 'Carpeta Esenciales (epubs recortados)', id: '1ZMkW8TFQeyeDpP9EpcrEQJPTu6VYnKmh', sub: '3 epubs con solo lo necesario: Bastiat, Hazlitt y Ravier' },
    pdf:   { name: 'Carpeta PDF', id: '1RMrC-I3cUx8aPPnlaPVEEFgflQYnqDdH', sub: '11 PDF originales' }
  },
  corrientes: [
    ['Liberalismo clásico', 'Libertad individual, propiedad y Estado limitado a garantizar derechos. Siglos XVIII-XIX. Autores: Constant, Bastiat, Mill. Se pregunta cuánto poder le damos al Estado y con qué límites.'],
    ['Escuela austríaca', 'Economía desde la acción individual, los precios como señales y el conocimiento disperso. Autores: Mises, Hayek. Critica la planificación central.'],
    ['Libertarismo', 'Lleva el principio de no agresión hasta el final: desconfía del Estado como institución. Autor en esta lista: Rothbard. Es la corriente más radical; otras la discuten.'],
    ['Economía de mercado divulgativa', 'Textos pensados para explicar al público general los efectos de las políticas. Autor: Hazlitt (con raíces en la tradición de Bastiat).']
  ],
  /* orden de menor a mayor dificultad */
  items: [
    { id:'vargas',   n:1, title:'¿Qué significa ser liberal?', author:'Mario Vargas Llosa', year:2005, nivel:1, modo:'completo', mins:15,
      corriente:'Liberalismo clásico contemporáneo', area:'Libertades individuales',
      epub:'1jDJOTjIfSJbCtC26CWhCKo0dxSAoy5GW', pdf:'1z53yGPFb4-rGyC-A-tVCci63gz2Aif62',
      porque:'Conferencia corta. Te da el mapa general antes de entrar en los autores clásicos.' },
    { id:'estado',   n:2, title:'El Estado', author:'Frédéric Bastiat', year:1848, nivel:1, modo:'completo', mins:20,
      corriente:'Liberalismo clásico', area:'Estado e instituciones',
      epub:'1IbeykZI4ioFEVx_jrkZttmeeOANo1YkJ', pdf:'1HdiaTlrU6VCdjw1VHZYgiQg6ow9kmsrb',
      porque:'Breve, con ironía, y pega de lleno con presupuesto y deuda.' },
    { id:'seve', esencial:'1Qm9ByheQAL2hHr4KFJf4ICxPiU2FWVEg',     n:3, title:'Lo que se ve y lo que no se ve', author:'Frédéric Bastiat', year:1850, nivel:1, modo:'partes',
      partes:'Capítulos I (El cristal roto), II (El despido), III (Los impuestos), V (Obras públicas), IX (El crédito) y XII (Derecho al trabajo).', mins:35,
      corriente:'Liberalismo clásico', area:'Estado e instituciones',
      epub:'1vUOmJM9SGoK9F5yJLANWYXzIQnkmC5Wp', pdf:'1x52Ot0dBErXMIf1Qt6gUJCdIMGEFdozm',
      porque:'Es la herramienta de análisis más útil para evaluar políticas: mirar el costo oculto. El resto de los capítulos (teatro, intermediarios, máquinas, Argelia, ahorro y lujo) se pueden dejar para después.' },
    { id:'constant', n:4, title:'De la libertad de los antiguos comparada con la de los modernos', author:'Benjamin Constant', year:1819, nivel:2, modo:'completo', mins:40,
      corriente:'Liberalismo clásico', area:'Libertades individuales',
      epub:'1D46V5O3QdA0zta8i6fEUwDvw8ysDHI6I', pdf:'1PVeT5gThVSzhi5X-38pU19oooD82u7xZ',
      porque:'Una sola idea potente: qué es ser libre hoy. Sirve para pensar la participación política y la vida privada.' },
    { id:'mill',     n:5, title:'Sobre la libertad (extractos)', author:'John Stuart Mill', year:1859, nivel:2, modo:'completo', mins:30,
      corriente:'Liberalismo clásico / utilitarista', area:'Libertades individuales',
      epub:'1Ez1V6H0RX8zQnLW_VjSjaE87HKqrh2u8', pdf:'1rSzm_B-XxJWgotF4-6PwtIOdICpsXTd6',
      porque:'Es un extracto, así que se lee completo. Da el criterio para decidir cuándo el Estado puede limitar a una persona.',
      nota:'Tu PDF es solo un extracto del libro. Si querés el libro entero hay que conseguirlo aparte.' },
    { id:'ley',      n:6, title:'La Ley', author:'Frédéric Bastiat', year:1850, nivel:2, modo:'completo', mins:90,
      corriente:'Liberalismo clásico', area:'Estado e instituciones',
      epub:'1ZH-9gFhZpow6fcaI6RYxvVgZeNw42ndF', pdf:'1mlB4Ql86vDiEEhS3anjmk_GODF9hJ0Vu',
      porque:'Es la base conceptual del liberalismo clásico sobre qué es y qué no debería hacer la ley. Es largo: leelo en 3 o 4 tandas.' },
    { id:'hayek',    n:7, title:'El uso del conocimiento en la sociedad', author:'Friedrich A. Hayek', year:1945, nivel:3, modo:'completo', mins:35,
      corriente:'Escuela austríaca', area:'Estado e instituciones',
      epub:'1zdZojzb8tL6EQxdehshLmQM9-mS3z03e', pdf:'1VrKvWh-A6vQwTkbv3Y7tcH60ccrQJuH6',
      porque:'Es corto pero denso. Explica por qué los precios y la descentralización importan; por eso va después de lo básico.' },
    { id:'rothbard', n:8, title:'Anatomía del Estado', author:'Murray N. Rothbard', year:1974, nivel:3, modo:'completo', mins:60,
      corriente:'Libertarismo', area:'Estado e instituciones',
      epub:'19ayx2OO-_szAPUMEJgUGtnygwfimKs8V', pdf:'1h17erNA6nSqSZOA4Axciau7b8_y8UQxN',
      porque:'Va más lejos que Bastiat. Conviene leerlo con Bastiat y Hayek ya hechos, para notar las diferencias entre corrientes.' },
    { id:'hazlitt', esencial:'11dGJj009CjME44jnAKkx_uTWzVEY2-P1',  n:9, title:'La economía en una lección', author:'Henry Hazlitt', year:1946, nivel:2, modo:'partes',
      partes:'Capítulos 1 (La lección), 3 (Las obras públicas), 4 (Los impuestos), 8 (Soldados y burócratas), 9 (El empleo total), 17 (Salario mínimo) y 21 (La inflación).', mins:60,
      corriente:'Economía de mercado divulgativa', area:'Estado e instituciones',
      epub:'16YFJrL9Gvt_uUZGkH0QesZgBv0Dgujdj', pdf:'1L4TBFs_AkODSGROYlT2zs85uMp9fp1uz',
      porque:'Aplica el método de Bastiat a políticas concretas. Los capítulos elegidos son los que más sirven para analizar presupuesto, empleo y moneda; los demás son parecidos y se pueden dejar.' },
    { id:'ravier', esencial:'1D5lSPIhaCCMuxdpz0RdLBJZneJowHF4T',   n:10, title:'En busca del pleno empleo (Libro Tercero)', author:'Adrián O. Ravier', year:2010, nivel:3, modo:'partes',
      partes:'Introducción y Libro Tercero (regla monetaria versus discrecionalidad). El resto del libro, solo si más adelante te interesa economía en profundidad.', mins:90,
      corriente:'Escuela austríaca / economía monetaria', area:'Estado e instituciones',
      epub:'1kL3-6AyqIFGwlSVA0uzsjcSKUeeCRrIN', pdf:'1EicRiSnIQWLu3XJDMUcsNTCpER0Duh6u',
      porque:'Es el más técnico de la lista. Dejalo para el final, cuando ya manejes los conceptos de los anteriores.' }
  ],
  extras: [
    { title:'Pensamientos para hoy y para el futuro', author:'Ludwig von Mises', epub:'1Jev--4xNCobBZ-q7w3KqqZVoJk0mRgR3', pdf:'1g67vEotRjSUt2LbrVo9iezxVLd3tN5RB',
      porque:'Opcional. Escuela austríaca; sirve como lectura de profundización cuando ya hayas leído Hayek.' },
    { title:'La educación en una sociedad libre', author:'Alberto Benegas Lynch (h)', epub:'1yM3hIwOQdhUS7vrheYa7XYWbjdI3jneN', pdf:'1ctX3PYjnNSgPFCaK8MhPqPYKDQlv_c6J',
      porque:'Opcional. Es la lectura indicada si más adelante querés analizar educación (área que dejaste fuera por ahora).' },
    { title:'Rebelión en la granja', author:'George Orwell', epub:'19NyqnrZKax1gT_GaGyGpLTI6IGXIyXV_', pdf:'12ftX1Ejxvsr0PaNqirh8NH6N0qQIj52E',
      porque:'Novela corta. No es un texto de teoría liberal, pero ilustra el abuso del poder y es una lectura liviana para un día cansado.' }
  ]
};
