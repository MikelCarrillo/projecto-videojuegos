
const undertalePlataformas = [
    "PC", "PlayStation 4", "PlayStation Vita",
    "Nintendo Switch", "Xbox One"
];

const undertaleMecanicas = [
    "Combate por turnos y esquivas de proyectiles",
    "Diálogos y acciones pacíficas",
    "Decisiones que modifican la historia",
    "Exploración y acertijos",
    "Diferentes rutas narrativas"
];

const undertaleModosExtra = [
    "Ruta Neutral",
    "Ruta Pacifista Verdadera",
    "Ruta Genocida",
    "Hard Mode incompleto"
];

const undertaleDesbloqueables = {
    pacifista: {
        nombre: "Ruta Pacifista Verdadera",
        descripcion: "Desenlace basado en la compasión.",
        requisito: "Evitar matar y cumplir condiciones especiales."
    },
    genocida: {
        nombre: "Ruta Genocida",
        descripcion: "Ruta basada en eliminar enemigos.",
        requisito: "Cumplir las condiciones de eliminación de enemigos en cada zona."
    },
    secretos: {
        nombre: "Secretos opcionales",
        descripcion: "Encuentros y acontecimientos ocultos.",
        requisito: "Explorar e investigar condiciones especiales."
    }
};

const undertaleDificultades = [
    {
        nombre: "Sin selector clásico",
        descripcion: "La dificultad depende de la ruta."
    },
    {
        nombre: "Hard Mode",
        descripcion: "Modo especial incompleto."
    }
];

const undertaleTeorias = {
    t1: {
        titulo: "Chara es el narrador del juego",
        resumen: "Las descripciones del juego podrían pertenecer a Chara.",
        texto: "La teoría NarraChara propone que Chara es responsable de gran parte de los textos descriptivos. Algunas referencias a recuerdos y cambios de tono alimentarían esta interpretación. El tono del texto cambia según algunas acciones del jugador, lo que alimenta NarraChara. El narrador también puede entenderse como recurso de diseño, y su identidad no está establecida de forma inequívoca."
    },
    t2: {
        titulo: "W. D. Gaster está relacionado con las líneas temporales",
        resumen: "Los experimentos de Gaster podrían explicar misterios temporales.",
        texto: "Las referencias a Gaster han generado teorías sobre experimentos, líneas temporales y el funcionamiento del universo de Undertale. Muchas posibilidades siguen siendo especulativas. Las referencias a Gaster son escasas y fragmentarias. Los detalles ocultos permiten formular hipótesis, pero no justifican atribuirle automáticamente todos los acontecimientos inexplicables."
    },
    t3: {
        titulo: "Sans conoce los reinicios de partida",
        resumen: "Sans podría comprender mejor que otros personajes los reinicios.",
        texto: "Los comentarios de Sans sobre anomalías hacen pensar que posee conocimientos especiales sobre los reinicios. Sin embargo, eso no demuestra que recuerde completamente cada línea temporal. Sans reconoce patrones anómalos y puede inferir lo ocurrido a partir del comportamiento del protagonista. Eso no equivale necesariamente a conservar recuerdos conscientes de cada partida anterior."
    }
};

const undertaleCompra = {
    disponibilidad: "Disponible digitalmente en diferentes plataformas.",
    consejo: "La versión de PS Vita es histórica; consulta la disponibilidad en esa consola. La compra de PC es independiente de las de consola.",
    tiendas: [
        {
                "nombre": "Steam — PC",
                "url": "https://store.steampowered.com/app/391540/",
                "detalle": "Consulta requisitos de sistema, idiomas y contenido de la edición."
        },
        {
                "nombre": "PlayStation Store — PS4",
                "url": "https://store.playstation.com/es-pe/product/UP3893-CUSA08801_00-TFSHVCUTPS400084/",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "Xbox Store — Xbox One / Series X|S",
                "url": "https://www.xbox.com/es-MX/games/store/p/9PJGGX9XJXPB",
                "detalle": "Ficha oficial de México como referencia; disponibilidad y compra dependen de la región de tu cuenta."
        },
        {
                "nombre": "Nintendo eShop — Nintendo Switch",
                "url": "https://www.nintendo.com/es-pe/store/products/undertale-switch/",
                "detalle": "Tienda de Perú. Verifica compatibilidad y espacio disponible."
        },
        {
                "nombre": "Sitio oficial",
                "url": "https://undertale.com/",
                "detalle": "Información del juego y sus plataformas."
        }
]
};

const undertale = {
    id: "undertale",
    titulo: "Undertale",
    anio: 2015,
    fechaSalida: "15 de septiembre de 2015",
    genero: "RPG independiente y narrativa interactiva",
    estudio: "Toby Fox",
    sinopsis: "Un niño cae al Subsuelo, un lugar habitado por monstruos que fueron separados de los humanos. Para encontrar la salida deberá decidir si combatir, dialogar o mostrar compasión. Al caer al Subsuelo, el protagonista conoce personajes que cuestionan la separación entre monstruos y humanos. Su recorrido depende de la forma en que trata a cada adversario y de las consecuencias de sus decisiones.",
    enfoque: "Cuestiona las mecánicas tradicionales del RPG al permitir resolver enfrentamientos sin violencia. Cada enemigo puede requerir una interacción distinta para resolver el encuentro pacíficamente. Las rutas cambian escenas y personajes.",
    detalle: "Undertale combina encuentros por turnos con esquivas en tiempo real. El diálogo y la opción de perdonar pueden sustituir los ataques; la música, el humor y las rupturas de las convenciones del género refuerzan la narrativa.",
    duracion100: "Aproximadamente 21 horas para explorar las rutas principales.",
    plataformas: undertalePlataformas,
    mecanicas: undertaleMecanicas,
    modosExtra: undertaleModosExtra,
    desbloqueables: undertaleDesbloqueables,
    dificultades: undertaleDificultades,
    teorias: undertaleTeorias,
    compra: undertaleCompra
};

// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(undertale, {
    "noticia": {
        "fecha": "20–21/09/2025",
        "titulo": "Una década de Undertale: dos transmisiones para recordar el Subsuelo",
        "fuente": "Toby Fox / Undertale",
        "url": "https://undertale.com/10/",
        "texto": "Para celebrar el décimo aniversario del lanzamiento de Undertale, se organizaron dos transmisiones dedicadas a recorrer el juego. El evento dio a la comunidad la ocasión de revisitar las decisiones, la música y los momentos más recordados de la aventura. Los detalles especiales mostrados durante una emisión no deben confundirse automáticamente con una actualización pública o con revelaciones canónicas. La página oficial permite recuperar el evento y volver a escuchar los comentarios alrededor de una obra que sigue inspirando debates.",
        "imagen": "https://i0.wp.com/twistedvoxel.com/wp-content/uploads/2025/09/undetale-10-new-content.webp?ssl=1",
        "credito": "Transmisión del aniversario — Twisted Voxel",
        "alternativa": ""
    },
    "guia": [
        "El mundo: las Ruinas introducen a Toriel, Snowdin presenta a Sans y Papyrus, Waterfall revela recuerdos de la guerra y Hotland muestra los experimentos de Alphys. Asgore y los demás personajes poseen motivaciones que se comprenden mejor mediante conversaciones que mediante combate. El humor convive con preguntas sobre el poder de decidir el destino de otros.",
        "Progresión: FIGHT permite atacar, ACT interactuar, ITEM utilizar objetos y MERCY perdonar o huir. Durante el turno enemigo se controla el alma dentro de un recuadro. Cada monstruo tiene comportamientos distintos y algunas soluciones requieren observar sus reacciones. El sistema de guardado forma parte del relato, no solo de la interfaz.",
        "Por qué volver: las rutas Neutral, Pacifista Verdadera y Genocida cambian escenas, encuentros y finales. Algunas decisiones tienen consecuencias que sobreviven a reinicios. Los combates opcionales y los mensajes poco frecuentes alimentan teorías; conviene descubrir primero el juego sin guías y luego comparar experiencias."
    ],
    "imagen": "https://i0.wp.com/twistedvoxel.com/wp-content/uploads/2025/09/undetale-10-new-content.webp?ssl=1",
    "creditoImagen": "Transmisión del aniversario — Twisted Voxel",
    "alternativaImagen": ""
});
Object.values(undertale.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "El narrador describe objetos y situaciones con humor, y en la ruta genocida algunos mensajes adoptan un tono mucho más personal. La frase relacionada con la cama de los Dreemurr y las referencias a recuerdos del primer humano alimentan la teoría de que Chara acompaña al protagonista desde el comienzo. Pero ciertos comentarios también pueden entenderse como una voz narrativa que refleja el estado del jugador. La identidad del narrador no está declarada inequívocamente. La interpretación cambia cómo se atribuye la responsabilidad: ¿la violencia proviene del jugador, de Chara o de la relación entre ambos? La ruta genocida deja claro que las decisiones tienen consecuencias, sin resolver cada línea de narración.",
    "Los personajes que aparecen bajo determinadas condiciones del valor FUN aluden a W. D. Gaster, un científico real cuyo destino fue extraño. La llamada entrada 17 y las referencias a la fragmentación han impulsado teorías sobre experimentos que afectaron el espacio y el tiempo. La figura conocida como Mystery Man no está identificada oficialmente de forma definitiva. Relacionarla con todos los sucesos anómalos del juego es tentador, pero va más allá de lo confirmado. El atractivo de Gaster reside en que la propia estructura del juego esconde sus pistas, invitando a comparar versiones, diálogos y probabilidades sin dar una solución cerrada.",
    "Sans comenta anomalías temporales durante su combate y detecta expresiones del protagonista que sugieren intentos anteriores. Su conocimiento de informes sobre líneas temporales muestra que sabe más de lo que aparenta. Sin embargo, deducir que alguien ha reiniciado no equivale a recordar literalmente cada reinicio. Flowey sí muestra una relación explícita con el guardado en otros momentos de la historia. Sans podría basarse en datos, observación y patrones, en lugar de poseer los mismos poderes. La diferencia explica por qué su actitud mezcla humor y resignación: se enfrenta a un sistema cuyas reglas comprende parcialmente, pero que no necesariamente controla."
][i];
});
{ const item = Object.values(undertale.desbloqueables).find(d => d.nombre === "Ruta Pacifista Verdadera"); Object.assign(item, {"imagen": "https://img.3dmgame.com/uploads/allimg/160126/155S31113-115.jpg", "credito": "Final Pacifista Verdadero — 3DMGame (spoiler visual)", "fuenteImagen": "https://m.3dmgame.com/gl/3543681_20.html"}); item.descripcion += " " + "No mates monstruos, completa los encuentros de amistad y sigue los eventos de Alphys y el Laboratorio Verdadero después de cumplir las condiciones correspondientes. Esta ruta ofrece una resolución distinta de la barrera."; }

export { undertale };
