
const eldenRingPlataformas = [
    "PC", "PlayStation 4", "PlayStation 5",
    "Xbox One", "Xbox Series X|S"
];

const eldenRingMecanicas = [
    "Combate cuerpo a cuerpo y a distancia",
    "Magia, esquivas y bloqueos",
    "Exploración a caballo",
    "Mejora de armas y atributos",
    "Invocación de espíritus"
];

const eldenRingModosExtra = [
    "Nueva partida+",
    "Cooperativo",
    "Combates JcJ y coliseos",
    "Expansión Shadow of the Erdtree"
];

const eldenRingDesbloqueables = {
    grandesRunas: {
        nombre: "Grandes Runas",
        descripcion: "Poderes especiales de los semidioses.",
        requisito: "Derrotar a sus portadores y restaurar las runas cuando corresponda."
    },
    finales: {
        nombre: "Finales alternativos",
        descripcion: "Diferentes desenlaces del mundo.",
        requisito: "Completar misiones y cumplir condiciones especiales."
    },
    armas: {
        nombre: "Armamento legendario",
        descripcion: "Armas únicas con habilidades especiales.",
        requisito: "Explorar ubicaciones ocultas y derrotar enemigos importantes."
    }
};

const eldenRingDificultades = [
    {
        nombre: "Dificultad única",
        descripcion: "No tiene selector tradicional. El desafío depende del equipo, nivel e invocaciones."
    }
];

const eldenRingTeorias = {
    t1: {
        titulo: "¿Melina es la Reina de Ojos Velados?",
        resumen: "El misterioso ojo de Melina podría revelar su verdadera identidad.",
        texto: "Algunos seguidores creen que Melina podría ser la Reina de Ojos Velados debido a sus símbolos y su relación con la Muerte Destinada. Sin embargo, el juego no confirma que ambas sean la misma persona. El final de la Llama Frenética muestra un cambio en el aspecto de Melina que ha reforzado la comparación. Aun así, compartir símbolos o estar vinculada a la muerte no demuestra que sea la misma figura histórica."
    },
    t2: {
        titulo: "La influencia de los dioses exteriores",
        resumen: "Los conflictos del mundo podrían responder a una lucha entre entidades.",
        texto: "La Podredumbre Escarlata y la Llama Frenética alimentan la hipótesis de que diferentes dioses exteriores compiten por influir en las Tierras Intermedias. La presencia de fuerzas con efectos diferentes sobre sus seguidores permite interpretar el conflicto como una lucha de influencias sobrenaturales. El alcance y las intenciones de cada una no están descritos de manera completa."
    },
    t3: {
        titulo: "¿Qué buscaba realmente Ranni?",
        resumen: "El verdadero propósito de Ranni podría ir más allá de su libertad.",
        texto: "Algunos jugadores interpretan la Era de las Estrellas como un intento de separar a los habitantes del mundo de la intervención de las fuerzas divinas. Su relación con la luna y su rechazo al orden establecido ayudan a explicar esta lectura. El final no detalla todas las consecuencias de la nueva era para sus habitantes, por lo que admite interpretaciones."
    }
};

const eldenRingCompra = {
    disponibilidad: "Disponible en tiendas digitales y determinadas ediciones físicas.",
    consejo: "La expansión Shadow of the Erdtree se vende por separado o en paquetes; verifica qué incluye cada edición.",
    tiendas: [
        {
                "nombre": "Steam — PC",
                "url": "https://store.steampowered.com/app/1245620/",
                "detalle": "Consulta requisitos de sistema, idiomas y contenido de la edición."
        },
        {
                "nombre": "PlayStation Store — PS4 / PS5 según edición",
                "url": "https://store.playstation.com/es-pe/concept/10000333",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "Xbox Store — Xbox One / Series X|S",
                "url": "https://www.xbox.com/es-MX/games/store/elden-ring/9nl9dv1sh9ls",
                "detalle": "Ficha oficial de México como referencia; disponibilidad y compra dependen de la región de tu cuenta."
        }
]
};

const eldenRing = {
    id: "elden-ring",
    titulo: "Elden Ring",
    anio: 2022,
    fechaSalida: "25 de febrero de 2022",
    genero: "RPG de acción y mundo abierto",
    estudio: "FromSoftware",
    sinopsis: "En las Tierras Intermedias, el Círculo de Elden ha sido fragmentado. El jugador encarna a un Sinluz que regresa del exilio para explorar el reino, reunir Grandes Runas y decidir el futuro del mundo. Las Tierras Intermedias están divididas tras la ruptura del Círculo de Elden. El Sinluz regresa para reclamar el poder de los semidioses y decidir el futuro de un mundo marcado por la pérdida y la ambición.",
    enfoque: "Combina exploración libre, combates exigentes, progresión del personaje y narrativa ambiental. Los atributos, armas, hechizos y talismanes permiten desarrollar estilos de combate muy distintos.",
    detalle: "La libertad para explorar permite abandonar un jefe difícil, descubrir mazmorras y regresar con mejores armas. El diseño combina caminos secretos, castillos y paisajes abiertos. La historia se reconstruye mediante diálogos, objetos y escenarios.",
    duracion100: "Aproximadamente 136 horas para el juego base.",
    plataformas: eldenRingPlataformas,
    mecanicas: eldenRingMecanicas,
    modosExtra: eldenRingModosExtra,
    desbloqueables: eldenRingDesbloqueables,
    dificultades: eldenRingDificultades,
    teorias: eldenRingTeorias,
    compra: eldenRingCompra
};

// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(eldenRing, {
    "noticia": {
        "fecha": "28/08/2026",
        "titulo": "Tarnished Edition lleva las Tierras Intermedias a Nintendo Switch 2",
        "fuente": "Bandai Namco",
        "url": "https://es.bandainamcoent.eu/elden-ring/noticias/elden-ring-tarnished-edition-y-los-nuevos-contenidos-para-elden-ring-invitan",
        "texto": "La edición reúne el juego base, Shadow of the Erdtree y nuevos elementos de personalización. Incluye clases adicionales, equipo y aspectos para Torrentera; el contenido adicional también se ofrece en las plataformas anteriores compatibles. Es una oportunidad para quienes nunca cruzaron el umbral de Necrolimbo y un incentivo para regresar con otra configuración de personaje. No debe confundirse con Nightreign, que es un juego independiente.",
        "imagen": "https://www.notebookcheck.pl/fileadmin/_processed_/0/f/csm_elden-ring-additional-content79_c2c14a5620.jpg",
        "credito": "Promoción de Tarnished Edition — Notebookcheck",
        "alternativa": "./DOMJS/img/carrusel/elden-ring.jpg"
    },
    "guia": [
        "El mundo: Necrolimbo sirve como un campo de aprendizaje, mientras Liurnia, Caelid y Leyndell transforman el paisaje y la forma de combatir. Bajo tierra existen ciudades que contradicen la versión oficial de la historia. La Mesa Redonda reúne personajes cuyas misiones pueden cambiar al avanzar. No hay un orden único para explorar.",
        "Progresión: invertir runas en Vigor ayuda a sobrevivir; Fuerza, Destreza, Inteligencia, Fe y Arcano abren estilos distintos. Las cenizas de guerra modifican habilidades, las invocaciones espirituales apoyan en ciertas zonas y las piedras de forja mejoran armamento. Explorar túneles, iglesias y árboles menores permite mejorar recursos antes de un jefe.",
        "Por qué volver: los finales se relacionan con decisiones y misiones opcionales, no solo con derrotar al último enemigo. La expansión Shadow of the Erdtree introduce la Tierra Sombría, donde la progresión mediante fragmentos del Árbol Umbrío complementa el nivel habitual. Conviene leer objetos y dialogar con personajes después de eventos importantes."
    ],
    "imagen": "./DOMJS/img/carrusel/elden-ring.jpg",
    "creditoImagen": "Imagen del juego incluida en el proyecto original",
    "alternativaImagen": "./DOMJS/img/carrusel/elden-ring.jpg"
});
Object.values(eldenRing.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "La pista decisiva es el desenlace de la Llama Frenética si Melina sigue viva: su ojo y su promesa de entregar la Muerte Destinada evocan a la reina derrotada por Maliketh. Además, Melina tiene vínculos con el fuego y con una madre asociada al Árbol Áureo. Sin embargo, el color de un ojo no prueba identidad; podría haber heredado un poder o representar una función semejante. La teoría cambia la lectura del sacrificio de Melina: quizá su objetivo nunca fue simplemente guiar al Sinluz. El juego no identifica explícitamente a ambas como una misma persona.",
    "La putrefacción de Malenia y la Madre Informe asociada con Mohg revelan que la Orden Dorada no es la única fuerza sobrenatural. La aguja de Miquella muestra que algunas influencias pueden contenerse. La Llama Frenética, por su parte, plantea una solución radical a la separación de los seres. ¿Son todas manifestaciones equivalentes de dioses exteriores? Las descripciones no establecen una jerarquía completa. Una lectura alternativa distingue a esas entidades de los agentes o símbolos que transmiten su poder. La política de las Tierras Intermedias podría ser una consecuencia de conflictos cósmicos, sin que cada guerra responda a una voluntad divina.",
    "Ranni admite su relación con la Noche de los Cuchillos Negros y abandona su cuerpo empíreo. La muerte de Godwyn y su propia muerte corporal revelan el precio de esa ruptura. Su itinerario pasa por Nokron, los Dos Dedos y el altar lunar; la espada que entrega al Sinluz establece una unión cariana. Su final puede interpretarse como un intento de separar el orden cósmico de la vida cotidiana, no necesariamente como una promesa de felicidad universal. El dilema es si su libertad justifica el daño causado a otros. Los diálogos confirman sus acciones, pero sus consecuencias durante la nueva era permanecen abiertas."
][i];
});
{ const item = Object.values(eldenRing.desbloqueables).find(d => d.nombre === "Armamento legendario"); Object.assign(item, {"imagen": "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A320%2Ccw%3A1920%2Cch%3A1440%2Cq%3A80%2Cw%3A1920/jsPqMokqpzw8bCND5YDGb7.jpg", "credito": "Espada de la Luna Oscura — PC Gamer", "fuenteImagen": "https://www.pcgamer.com/how-to-get-the-dark-moon-greatsword-in-elden-ring/"}); item.descripcion += " " + "La espada de la Luna Oscura es un ejemplo de armamento legendario: se obtiene al completar la extensa misión de Ranni y destaca en configuraciones de Inteligencia."; }
eldenRing.plataformas.push("Nintendo Switch 2 (Tarnished Edition)");
eldenRing.compra.tiendas.push({"nombre": "Nintendo Switch 2 — Tarnished Edition", "url": "https://en.bandainamcoent.eu/elden-ring/elden-ring-tarnished-edition", "detalle": "Ficha oficial de la edición de Switch 2; consulta la disponibilidad de compra regional."});

export { eldenRing };
