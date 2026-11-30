
const hollowKnightPlataformas = [
    "PC", "Nintendo Switch", "Nintendo Switch 2",
    "PlayStation 4", "PlayStation 5",
    "Xbox One", "Xbox Series X|S"
];

const hollowKnightMecanicas = [
    "Combate cuerpo a cuerpo con el aguijón",
    "Exploración de un mapa interconectado",
    "Desbloqueo de habilidades de movimiento",
    "Uso de amuletos y hechizos",
    "Enfrentamientos contra jefes"
];

const hollowKnightModosExtra = [
    "Modo Alma de Acero",
    "Hidden Dreams",
    "The Grimm Troupe",
    "Godmaster y sus panteones"
];

const hollowKnightDesbloqueables = {
    almaAcero: {
        nombre: "Modo Alma de Acero",
        descripcion: "Modalidad donde la muerte termina la partida.",
        requisito: "Completar el juego una vez."
    },
    corazonVacio: {
        nombre: "Corazón del Vacío",
        descripcion: "Objeto relacionado con acontecimientos importantes.",
        requisito: "Obtener Kingsoul y explorar el Abismo."
    },
    panteones: {
        nombre: "Panteones de Godhome",
        descripcion: "Desafíos contra múltiples jefes.",
        requisito: "Encontrar Godhome y desbloquear los enfrentamientos correspondientes."
    }
};

const hollowKnightDificultades = [
    { nombre: "Normal", descripcion: "Experiencia original." },
    { nombre: "Alma de Acero", descripcion: "La muerte finaliza la partida." },
    { nombre: "Panteones", descripcion: "Retos opcionales de gran dificultad." }
];

const hollowKnightTeorias = {
    t1: {
        titulo: "Ninguna vasija era completamente vacía",
        resumen: "Las vasijas podrían haber desarrollado emociones.",
        texto: "El Rey Pálido buscaba una vasija sin pensamientos ni emociones para contener la infección. Algunos jugadores creen que ninguna cumplía realmente esta condición. Los recuerdos de la vasija y los acontecimientos del Palacio Blanco permiten cuestionar el ideal de un recipiente absolutamente vacío. La presencia de vínculos emocionales podría explicar por qué el plan no logró contener la infección indefinidamente."
    },
    t2: {
        titulo: "El Rey Pálido desapareció por culpa",
        resumen: "Su aislamiento podría responder al fracaso de sus planes.",
        texto: "Una interpretación considera que el Rey Pálido se aisló porque sentía culpa por sus decisiones y por las consecuencias de su intento de detener la infección. La desaparición del rey y el estado de su palacio admiten lecturas políticas y personales. El juego no describe directamente sus pensamientos finales, por lo que la culpa es una interpretación y no una certeza."
    },
    t3: {
        titulo: "El Vacío posee una conciencia colectiva",
        resumen: "Las sombras podrían compartir una misma voluntad.",
        texto: "La relación entre las sombras, el Caballero y el Resplandor ha llevado a pensar que el Vacío puede actuar colectivamente, aunque se debate si necesita una voluntad externa. Las sombras y los finales alternativos muestran diferentes manifestaciones del Vacío. La capacidad de actuar conjuntamente no implica necesariamente que todas las entidades compartan una sola conciencia."
    }
};

const hollowKnightCompra = {
    disponibilidad: "Disponible en diferentes tiendas digitales.",
    consejo: "Busca Hollow Knight original, no su secuela Silksong. La edición Corazón Vacío reúne contenido adicional del juego original.",
    tiendas: [
        {
                "nombre": "Steam — PC",
                "url": "https://store.steampowered.com/app/367520/",
                "detalle": "Consulta requisitos de sistema, idiomas y contenido de la edición."
        },
        {
                "nombre": "PlayStation Store — PS4 / PS5 por retrocompatibilidad",
                "url": "https://store.playstation.com/es-pe/concept/232654",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "Xbox Store — Xbox One / Series X|S",
                "url": "https://www.xbox.com/es-MX/games/store/hollow-knight/9MW9469V91LM",
                "detalle": "Ficha oficial de México como referencia; disponibilidad y compra dependen de la región de tu cuenta."
        },
        {
                "nombre": "Nintendo eShop — Nintendo Switch",
                "url": "https://www.nintendo.com/es-pe/store/products/hollow-knight-switch/",
                "detalle": "Tienda de Perú. Verifica compatibilidad y espacio disponible."
        }
]
};

const hollowKnight = {
    id: "hollow-knight",
    titulo: "Hollow Knight",
    anio: 2017,
    fechaSalida: "24 de febrero de 2017",
    genero: "Metroidvania de acción y exploración",
    estudio: "Team Cherry",
    sinopsis: "Un misterioso caballero llega a Hallownest, un reino subterráneo habitado por insectos y marcado por una antigua catástrofe. Mediante la exploración y los enfrentamientos descubre la historia del lugar. Un pequeño caballero desciende a Hallownest, un reino subterráneo en ruinas. Sus habitantes sufren una misteriosa infección y la exploración revela el pasado de una civilización desaparecida.",
    enfoque: "Destaca por la exploración no lineal, dificultad, ambientación melancólica y narrativa ambiental. El alma obtenida al atacar puede utilizarse para curarse o lanzar hechizos; administrarla es esencial durante los jefes.",
    detalle: "El mapa interconectado recompensa la exploración y el regreso a lugares antes inaccesibles. Los amuletos permiten adaptar habilidades y los combates exigen observar patrones y controlar la distancia.",
    duracion100: "Aproximadamente 66 horas.",
    plataformas: hollowKnightPlataformas,
    mecanicas: hollowKnightMecanicas,
    modosExtra: hollowKnightModosExtra,
    desbloqueables: hollowKnightDesbloqueables,
    dificultades: hollowKnightDificultades,
    teorias: hollowKnightTeorias,
    compra: hollowKnightCompra
};

// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(hollowKnight, {
    "noticia": {
        "fecha": "27/11/2026",
        "titulo": "Sea of Sorrow promete llevar a Hornet a un océano olvidado",
        "fuente": "Team Cherry",
        "url": "https://www.teamcherry.com.au/blog/its-cherry-time",
        "texto": "Team Cherry anunció el lanzamiento gratuito de Sea of Sorrow para Hollow Knight: Silksong el 11 de diciembre de 2026. La aventura llevará a Hornet por islas, fortalezas y cavernas bajo el océano de Pharloom, con personajes, enemigos y música nueva. Al 29 de noviembre todavía no está disponible: es un anuncio, no un contenido publicado. Además, el 5 de febrero de 2026 el Hollow Knight original recibió versiones mejoradas para Switch 2, PS5 y Xbox Series. El universo sigue creciendo sin abandonar Hallownest.",
        "imagen": "https://jogorama.com.br/arquivos/noticias/2025/hollow-knight-silksong-sea-of-sorrow.jpg",
        "credito": "Arte de Sea of Sorrow — Team Cherry / Jogorama",
        "alternativa": "./DOMJS/img/carrusel/hollow-knight.jpg"
    },
    "guia": [
        "El mundo: Dirtmouth parece un pueblo vacío, pero bajo él se esconden los Cruces Olvidados, Sendero Verde, Ciudad de Lágrimas, Nido Profundo y el Abismo. El recorrido de los insectos y los restos de civilizaciones antiguas permiten reconstruir una historia que rara vez se cuenta directamente. Los mapas de Cornifer son una ayuda, no un sustituto de la observación.",
        "Progresión: el aguijón se mejora con geo y minerales pálidos. Capa de ala de polilla, garra de mantis, corazón de cristal y otras habilidades abren rutas antes bloqueadas. El alma recuperada al atacar sirve tanto para hechizos como para curación; los amuletos se combinan según el número de muescas disponibles.",
        "Por qué volver: los finales dependen de ciertas decisiones y objetos, especialmente el Corazón del Vacío. La campaña puede llegar al 112% por el contenido gratuito incorporado. La Compañía de Grimm, los sueños de antiguos guerreros y los panteones de Godhome ofrecen retos para quienes desean dominar el movimiento y el combate."
    ],
    "imagen": "./DOMJS/img/carrusel/hollow-knight.jpg",
    "creditoImagen": "Imagen del juego incluida en el proyecto original",
    "alternativaImagen": "./DOMJS/img/carrusel/hollow-knight.jpg"
});
Object.values(hollowKnight.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "El Rey Pálido buscó un recipiente incapaz de pensar, desear o sufrir, para contener al Resplandor. El recuerdo del Lugar de Nacimiento y el vínculo entre el rey y la vasija elegida dejan entrever que el proceso no fue perfecto. El Caballero Hueco llega a herirse durante su combate, gesto que admite distintas interpretaciones: lucha contra la infección, dolor o ayuda al protagonista. La Dama Blanca habla de una idea inculcada que habría debilitado al recipiente. La teoría se pregunta si el afecto del rey fue justamente lo que hizo fallar su plan. No es seguro que todas las vasijas tengan emociones idénticas, pero el ideal del vacío absoluto queda profundamente cuestionado.",
    "El Palacio Blanco desapareció del mundo físico y su acceso mediante el sueño revela un lugar lleno de trampas y recuerdos. El cadáver del Rey Pálido en el trono y las consecuencias del sacrificio de las vasijas han alimentado la hipótesis de que se aisló por culpa. Otra interpretación entiende su retiro como una estrategia fallida para sobrevivir a la infección o proteger su obra. Las raíces de la Dama Blanca y su decisión de aislarse muestran que los responsables del reino reaccionaron de formas distintas. No conocemos los últimos pensamientos del rey; su silencio hace que la responsabilidad moral sea más importante que descubrir una causa psicológica exacta.",
    "El Abismo contiene sombras que reaccionan al Caballero, mientras Corazón del Vacío altera esa relación. En ciertos finales, la oscuridad se reúne contra el Resplandor; Godmaster presenta una manifestación todavía más inquietante de ese poder. Esto permite pensar en una voluntad colectiva, pero también en entidades separadas que pueden ser unificadas por un agente. La civilización antigua del Abismo aporta contexto sin resolver su naturaleza. ¿El Caballero es un líder, un recipiente o una expresión de algo mayor? El juego muestra resultados observables, no una explicación científica del Vacío. La distinción importa para comprender quién actúa realmente durante el enfrentamiento final."
][i];
});
{ const item = Object.values(hollowKnight.desbloqueables).find(d => d.nombre === "Corazón del Vacío"); Object.assign(item, {"imagen": "https://images.steamusercontent.com/ugc/1756934440746191627/5D0DB6A896E0EE0646954EFEECF6520FE8A09743/?ima=fit&imcolor=%23000000&imh=512&impolicy=Letterbox&imw=512&letterbox=true", "credito": "Ilustración del Corazón del Vacío — comunidad Steam", "fuenteImagen": "https://steamcommunity.com/sharedfiles/filedetails/?id=2360871761"}); item.descripcion += " " + "Une las dos mitades del Alma del Monarca y lleva ese amuleto al Lugar de Nacimiento en el Abismo. Al transformarse en Corazón del Vacío cambia ciertas relaciones con las sombras y habilita desenlaces adicionales."; }

export { hollowKnight };
