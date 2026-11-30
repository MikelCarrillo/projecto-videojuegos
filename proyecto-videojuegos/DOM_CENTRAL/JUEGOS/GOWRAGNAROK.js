
const godOfWarPlataformas = [
    "PlayStation 4", "PlayStation 5", "PC"
];

const godOfWarMecanicas = [
    "Combate con el Hacha Leviatán y las Espadas del Caos",
    "Uso de habilidades y ataques rúnicos",
    "Resolución de acertijos",
    "Exploración de los Nueve Reinos",
    "Mejora de armaduras y equipamiento"
];

const godOfWarModosExtra = [
    "Nueva partida+",
    "Valhalla, contenido adicional gratuito",
    "Desafíos opcionales"
];

const godOfWarDesbloqueables = {
    nuevaPartida: {
        nombre: "Nueva partida+",
        descripcion: "Permite volver a jugar conservando parte del progreso.",
        requisito: "Completar la historia principal."
    },
    armadura: {
        nombre: "Armadura de Berserker",
        descripcion: "Conjunto de equipamiento especial.",
        requisito: "Derrotar a los berserkers correspondientes."
    },
    valhalla: {
        nombre: "Recompensas de Valhalla",
        descripcion: "Contenido y mejoras de este modo adicional.",
        requisito: "Superar desafíos y progresar en Valhalla."
    }
};

const godOfWarDificultades = [
    { nombre: "Quiero una historia", descripcion: "Combates accesibles." },
    { nombre: "Quiero gracia", descripcion: "Desafío moderado." },
    { nombre: "Quiero equilibrio", descripcion: "Experiencia estándar." },
    { nombre: "Quiero sin piedad", descripcion: "Combates exigentes." },
    { nombre: "Quiero God of War", descripcion: "Máxima dificultad." }
];

const godOfWarTeorias = {
    t1: {
        titulo: "La máscara de Odín conecta con otra realidad",
        resumen: "La misteriosa máscara podría revelar otros mundos.",
        texto: "La máscara que busca Odín y su relación con una grieta misteriosa han generado teorías sobre realidades exteriores a los Nueve Reinos y conocimientos que los dioses desconocen. La reacción de Odín ante la grieta demuestra cuánto valora el conocimiento que espera obtener. Como la historia no explica por completo su naturaleza, cualquier conexión con otros universos sigue siendo especulativa."
    },
    t2: {
        titulo: "Faye intentó cambiar la profecía",
        resumen: "Faye pudo preparar el viaje para alterar el destino.",
        texto: "Algunos seguidores creen que Faye conocía acontecimientos futuros y preparó el viaje de Kratos y Atreus para cambiar el destino anunciado por las profecías. Las huellas que dejó Faye y la importancia de los murales permiten interpretar sus actos como un intento de abrir otra posibilidad para su familia. El juego invita a cuestionar si las profecías son destinos fijos."
    },
    t3: {
        titulo: "Atreus reconstruirá el futuro de los gigantes",
        resumen: "El viaje de Atreus podría comenzar una nueva etapa.",
        texto: "La búsqueda personal de Atreus podría permitir recuperar el legado perdido de los gigantes y descubrir qué ocurrió con su pueblo. El interés de Atreus por la identidad de Loki y las almas de los gigantes permite imaginar una continuación de su búsqueda. No se conoce el resultado definitivo de esa aventura, así que no puede afirmarse que logre restaurarlos."
    }
};

const godOfWarCompra = {
    disponibilidad: "Disponible para PlayStation y PC.",
    consejo: "La campaña y Valhalla son experiencias distintas; consulta el contenido incluido en cada versión de PC o PlayStation.",
    tiendas: [
        {
                "nombre": "Steam — PC",
                "url": "https://store.steampowered.com/app/2322010/",
                "detalle": "Consulta requisitos de sistema, idiomas y contenido de la edición."
        },
        {
                "nombre": "PlayStation Store — PS4 / PS5 según edición",
                "url": "https://store.playstation.com/es-pe/concept/10001850",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "PlayStation — página oficial",
                "url": "https://www.playstation.com/es-pe/games/god-of-war-ragnarok/",
                "detalle": "Información de versiones y de la aventura."
        }
]
};

const godOfWar = {
    id: "god-of-war-ragnarok",
    titulo: "God of War Ragnarök",
    anio: 2022,
    fechaSalida: "9 de noviembre de 2022",
    genero: "Acción y aventura narrativa",
    estudio: "Santa Monica Studio",
    sinopsis: "Kratos y Atreus enfrentan las consecuencias del Fimbulwinter mientras se aproxima el Ragnarök. Durante su recorrido por los Nueve Reinos conocerán aliados y enemigos, cuestionarán las profecías y decidirán su futuro. El Fimbulvetr anuncia el acercamiento del Ragnarök. Kratos y Atreus recorren los Nueve Reinos, enfrentan a los dioses nórdicos y deben decidir si aceptan el destino profetizado o construyen uno diferente.",
    enfoque: "Combina combates intensos, exploración, acertijos y una historia centrada en el destino y la relación entre padre e hijo. El equipo permite favorecer defensa, daño o habilidades rúnicas; aprender patrones enemigos ayuda a mejorar el combate.",
    detalle: "La relación entre padre e hijo es el núcleo emocional. El combate alterna armas, habilidades y compañeros, mientras la exploración ofrece acertijos y misiones secundarias que revelan detalles de los pueblos y mitos de cada reino.",
    duracion100: "Aproximadamente 56 horas para el juego base.",
    plataformas: godOfWarPlataformas,
    mecanicas: godOfWarMecanicas,
    modosExtra: godOfWarModosExtra,
    desbloqueables: godOfWarDesbloqueables,
    dificultades: godOfWarDificultades,
    teorias: godOfWarTeorias,
    compra: godOfWarCompra
};


// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(godOfWar, {
    "noticia": {
        "fecha": "20/03/2025",
        "titulo": "Kratos recupera el negro y dorado de Dark Odyssey",
        "fuente": "Santa Monica Studio / PlayStation",
        "url": "https://support.sms.playstation.com/hc/en-us/articles/35123070099469-Patch-Notes-v-06-02-20th-Anniversary-Update",
        "texto": "Con motivo de los veinte años de God of War, Santa Monica Studio lanzó una colección estética gratuita para Ragnarök. El diseño negro y dorado remite a una recompensa del segundo juego y al nombre de trabajo del original de 2005. La actualización celebra el recorrido de Kratos desde Grecia hasta los Nueve Reinos y resulta especialmente significativa tras Valhalla, donde el protagonista se enfrenta a su pasado. Son cosméticos; no constituyen una nueva campaña narrativa.",
        "imagen": "https://support.sms.playstation.com/hc/article_attachments/35123146808845",
        "credito": "Kratos con Dark Odyssey — Santa Monica Studio",
        "alternativa": "./DOMJS/img/carrusel/god-of-war-ragnarok.jpg"
    },
    "guia": [
        "El mundo: el invierno de Fimbulvetr transforma Midgard y la búsqueda de respuestas lleva a Svartalfheim, Alfheim, Vanaheim y otros reinos. Freya, Mimir, Brok y Sindri aportan perspectivas distintas del conflicto. Atreus intenta comprender su identidad como Loki, mientras Kratos lucha contra la idea de que su hijo repita sus errores.",
        "Progresión: el hacha Leviatán congela, las Espadas del Caos queman y la lanza Draupnir abre opciones de combate y exploración. Escudos, accesorios y ataques rúnicos permiten adaptar el estilo. Los compañeros ayudan con flechas y habilidades. Las misiones opcionales y los cofres mejoran las estadísticas; no basta con aumentar el daño, también importa defenderse.",
        "Por qué volver: los berserkers y Gná presentan retos opcionales. Nueva partida+ añade configuraciones y recompensas, mientras Valhalla mezcla combate de intentos sucesivos con una historia de introspección. Las conversaciones de Mimir suelen revelar detalles de los mitos adaptados por Santa Monica."
    ],
    "imagen": "./DOMJS/img/carrusel/god-of-war-ragnarok.jpg",
    "creditoImagen": "Imagen del juego incluida en el proyecto original",
    "alternativaImagen": "./DOMJS/img/carrusel/god-of-war-ragnarok.jpg"
});
Object.values(godOfWar.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "Odín dedica enormes recursos a una grieta y a una máscara incompleta que supuestamente le permitiría mirar más allá. Su obsesión refleja el miedo a no saber qué sucede tras la muerte y a perder el control. Atreus aprende a interpretar fragmentos, pero destruir la máscara impide resolver el misterio. Podría tratarse de acceso a otro plano, a conocimiento universal o incluso a otro sistema mitológico; no existe confirmación de un destino específico. La decisión narrativa es importante: Atreus rechaza una certeza que le habría costado su autonomía. La grieta queda como pregunta abierta, no como prueba de una futura mitología concreta.",
    "Los murales muestran futuros posibles que parecen condenar a Kratos. Faye destruye un mural y deja pistas que favorecen que padre e hijo construyan su propia decisión. Su pasado en Vanaheim revela que no era una figura pasiva: conocía a los gigantes, poseía un carácter fuerte y había enfrentado a Thor. La interpretación más interesante es que sabía que seguir las profecías sin cuestionarlas ayudaba a cumplirlas. Kratos modifica sus acciones al mostrar compasión y confiar en Atreus. Eso no significa que Faye pudiera controlar todo el futuro: la historia insiste en la elección, no en reemplazar una profecía por otra.",
    "Las canicas que contienen almas de gigantes y el viaje de Atreus proporcionan una razón concreta para buscar supervivientes fuera de los reinos conocidos. Su capacidad de comprender a los animales y su vínculo con Angrboda lo convierten en un posible puente entre comunidades. Sin embargo, el desenlace no promete que todos los gigantes serán recuperados ni que el siguiente juego seguirá necesariamente esa misión. La teoría es atractiva porque invierte el legado de Kratos: en lugar de destruir un panteón, su hijo podría ayudar a reconstruir una cultura. El modo en que lo logre sigue siendo una incógnita."
][i];
});
godOfWar.desbloqueables.darkOdyssey = {"nombre": "Colección Dark Odyssey", "descripcion": "Aspecto negro y dorado de Kratos, armas y escudos de la actualización del 20.º aniversario. Es cosmético y no cambia las estadísticas.", "requisito": "Instalar la actualización correspondiente y consultar las recompensas en el juego.", "imagen": "https://support.sms.playstation.com/hc/article_attachments/35123146808845", "credito": "Kratos con Dark Odyssey — Santa Monica Studio", "fuenteImagen": "https://support.sms.playstation.com/hc/en-us/articles/35123070099469-Patch-Notes-v-06-02-20th-Anniversary-Update"};

export { godOfWar };
