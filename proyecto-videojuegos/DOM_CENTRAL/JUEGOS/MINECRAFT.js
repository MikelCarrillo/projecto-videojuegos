
const minecraftPlataformas = [
    "PC", "PlayStation", "Xbox",
    "Nintendo Switch", "Dispositivos móviles compatibles"
];

const minecraftMecanicas = [
    "Construcción mediante bloques",
    "Recolección y fabricación de herramientas",
    "Exploración de mundos generados proceduralmente",
    "Combate contra criaturas",
    "Mecanismos de redstone"
];

const minecraftModosExtra = [
    "Supervivencia",
    "Creativo",
    "Aventura",
    "Espectador",
    "Hardcore",
    "Multijugador y servidores"
];

const minecraftDesbloqueables = {
    end: {
        nombre: "Acceso al End",
        descripcion: "Dimensión donde se encuentra el Ender Dragon.",
        requisito: "Encontrar una fortaleza y activar su portal."
    },
    elitros: {
        nombre: "Élitros",
        descripcion: "Objeto que permite planear.",
        requisito: "Encontrar un barco del End."
    },
    logros: {
        nombre: "Avances y logros",
        descripcion: "Objetivos especiales del juego.",
        requisito: "Cumplir condiciones específicas según la edición."
    }
};

const minecraftDificultades = [
    { nombre: "Pacífico", descripcion: "Sin enemigos hostiles habituales." },
    { nombre: "Fácil", descripcion: "Menor peligro." },
    { nombre: "Normal", descripcion: "Experiencia equilibrada." },
    { nombre: "Difícil", descripcion: "Mayor daño y peligro." },
    { nombre: "Hardcore", descripcion: "Modalidad de una sola vida." }
];

const minecraftTeorias = {
    t1: {
        titulo: "Los Endermen eran antiguos constructores",
        resumen: "Una civilización antigua podría haberse transformado en Endermen.",
        texto: "Algunos jugadores creen que una antigua civilización huyó al End y terminó convirtiéndose en Endermen. Su capacidad para mover bloques y las ciudades del End alimentan esta teoría. Las ciudades y barcos del End sugieren actividad anterior a la llegada del jugador. La habilidad de mover bloques es una pista interesante, pero no confirma una transformación de humanos en Endermen."
    },
    t2: {
        titulo: "Las ciudades antiguas fueron abandonadas por una catástrofe",
        resumen: "El Warden podría estar relacionado con una antigua tragedia.",
        texto: "Las ciudades profundas y el Warden han llevado a pensar que sus antiguos habitantes enfrentaron una amenaza que provocó el abandono de sus hogares. Los sensores de sculk y las ruinas ofrecen indicios de una relación entre el lugar y una amenaza. El origen de sus habitantes y la secuencia exacta de los acontecimientos no se establecen mediante una historia lineal."
    },
    t3: {
        titulo: "Los discos musicales cuentan una historia oculta",
        resumen: "Los discos podrían contener fragmentos de una historia misteriosa.",
        texto: "Los sonidos extraños de ciertos discos son interpretados como persecuciones y acontecimientos ocultos. La comunidad intenta relacionarlos, aunque no existe una interpretación oficial única. Comparar los ruidos de los discos 11, 13 y otros permite imaginar sucesos subterráneos. Sin embargo, los sonidos no identifican de forma inequívoca a los protagonistas ni demuestran que todos describan el mismo acontecimiento."
    }
};

const minecraftCompra = {
    disponibilidad: "Disponible en numerosas plataformas y ediciones.",
    consejo: "Java y Bedrock tienen diferencias de compatibilidad y multijugador. Minecraft no se vende en Steam; utiliza el sitio oficial o la tienda de tu dispositivo.",
    tiendas: [
        {
                "nombre": "Minecraft oficial — PC",
                "url": "https://www.minecraft.net/es-es/store/minecraft-java-bedrock-edition-pc",
                "detalle": "Java y Bedrock para PC; comprueba el sistema operativo."
        },
        {
                "nombre": "PlayStation Store — PS4 / PS5",
                "url": "https://store.playstation.com/es-pe/concept/212779",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "Xbox Store — Xbox One / Series X|S",
                "url": "https://www.xbox.com/es-MX/games/store/p/9MVXMVT8ZKWC",
                "detalle": "Ficha oficial de México como referencia; disponibilidad y compra dependen de la región de tu cuenta."
        },
        {
                "nombre": "Nintendo eShop — Nintendo Switch",
                "url": "https://www.nintendo.com/es-pe/store/products/minecraft-switch/",
                "detalle": "Tienda de Perú. Verifica compatibilidad y espacio disponible."
        },
        {
                "nombre": "Google Play — Android",
                "url": "https://play.google.com/store/apps/details?id=com.mojang.minecraftpe",
                "detalle": "Versión móvil para Android."
        },
        {
                "nombre": "App Store — iOS / iPadOS",
                "url": "https://apps.apple.com/pe/app/minecraft/id479516143",
                "detalle": "Versión móvil para dispositivos Apple."
        }
]
};

const minecraft = {
    id: "minecraft",
    titulo: "Minecraft",
    anio: 2011,
    fechaSalida: "18 de noviembre de 2011",
    genero: "Sandbox, construcción y supervivencia",
    estudio: "Mojang Studios",
    sinopsis: "Minecraft ofrece un mundo formado por bloques donde el jugador puede explorar, recolectar recursos, construir estructuras y sobrevivir frente a amenazas. No existe una historia lineal obligatoria. No existe una campaña lineal obligatoria: cada mundo ofrece biomas, estructuras y recursos que el jugador puede transformar. Desde el primer refugio hasta el Nether y el End, la aventura surge de los objetivos personales.",
    enfoque: "Se centra en la creatividad, exploración, supervivencia y libertad para crear experiencias diferentes. Construir granjas, encantar herramientas, comerciar con aldeanos y automatizar tareas abre nuevas posibilidades.",
    detalle: "En supervivencia se recolectan recursos, se fabrica equipamiento y se enfrentan criaturas. En creativo se dispone de materiales para construir libremente; la redstone permite crear mecanismos y la comunidad aporta mapas variados.",
    duracion100: "No existe un 100 % universal debido a su naturaleza abierta.",
    plataformas: minecraftPlataformas,
    mecanicas: minecraftMecanicas,
    modosExtra: minecraftModosExtra,
    desbloqueables: minecraftDesbloqueables,
    dificultades: minecraftDificultades,
    teorias: minecraftTeorias,
    compra: minecraftCompra
};

// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(minecraft, {
    "noticia": {
        "fecha": "03/11/2026",
        "titulo": "Las cuevas heladas y nuevos bloques llegan a las pruebas del próximo drop",
        "fuente": "Mojang",
        "url": "https://www.minecraft.net/en-us/article/drop-4-2026-testing",
        "texto": "Mojang reúne las pruebas del último game drop de 2026: cuevas de hielo, cristales, enemigos congelados y, en la tanda del 3 de noviembre, ladrillos de calcita y un nuevo disco musical. Las funciones se distribuyen en snapshots de Java y previews o betas de Bedrock según corresponda. Esto no significa que todo el contenido esté disponible ya en la versión estable: conviene comprobar las notas de cada versión y respaldar los mundos antes de probar funciones experimentales. El frío promete nuevas posibilidades tanto para explorar como para construir.",
        "imagen": "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/screenshots/Ice_Cave_Gen_1280_720_%20%283%29%20%283%29.jpg",
        "credito": "Cueva helada — Mojang",
        "alternativa": "./DOMJS/img/carrusel/minecraft.jpg"
    },
    "guia": [
        "El mundo: cada semilla genera un paisaje diferente. El Overworld contiene biomas, aldeas, minas y cuevas; el Nether ofrece recursos necesarios para progresar y el End contiene el dragón y ciudades remotas. Los restos de estructuras antiguas invitan a imaginar una historia que el juego no cuenta como campaña obligatoria.",
        "Progresión: fabricar herramientas, conseguir alimento y construir un refugio son prioridades tempranas. Luego llegan el hierro, diamante, encantamientos, pociones y netherita. La redstone permite automatizar puertas, granjas y mecanismos. El comercio con aldeanos ofrece otra ruta para obtener equipamiento y recursos. Los avances ayudan a descubrir actividades sin imponer una única meta.",
        "Por qué volver: construir una ciudad, explorar una semilla difícil, completar desafíos o diseñar máquinas ofrece experiencias distintas. En creativo se puede experimentar sin consumir recursos. Java y Bedrock tienen diferencias de mecánicas, servidores, complementos y mods; conviene verificar la edición antes de seguir un tutorial."
    ],
    "imagen": "./DOMJS/img/carrusel/minecraft.jpg",
    "creditoImagen": "Imagen del juego incluida en el proyecto original",
    "alternativaImagen": "./DOMJS/img/carrusel/minecraft.jpg"
});
Object.values(minecraft.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "Los Endermen pueden recoger determinados bloques, aparecen en varias dimensiones y tienen una presencia especialmente marcada en el End. Las fortalezas y ciudades del End parecen obras de constructores anteriores al jugador. La hipótesis de que una civilización viajó al End y se transformó allí explica algunos de esos rasgos y el posible aislamiento. Pero el juego no establece que los Endermen fueran humanos ni explica un mecanismo de transformación. Su comportamiento puede obedecer a las reglas de una especie independiente. La idea es un relato de aficionados que conecta ruinas y criaturas, no una historia oficial confirmada por Mojang.",
    "Las ciudades antiguas contienen estructuras de gran tamaño, cofres con objetos valiosos y una presencia dominante del sculk. El Warden reacciona a vibraciones y no necesita ser derrotado para explorar la zona, por lo que el lugar parece construido alrededor del silencio. Algunos fans imaginan que una civilización provocó la expansión del sculk al experimentar con una fuerza desconocida. El marco central de deepslate reforzada añade un enigma visual, pero no funciona como portal activado en el juego base. La catástrofe es una explicación posible del abandono, no una secuencia de hechos demostrada. La propia mecánica de propagación del sculk inspira interpretaciones ambientales.",
    "Los discos 11 y 13 contienen sonidos que evocan pasos, respiración y situaciones inquietantes. El disco 5, recuperable a partir de fragmentos, añade ruidos y una secuencia que muchos relacionan con las ciudades antiguas. Las similitudes han llevado a intentar ordenar las grabaciones como capítulos de un incidente. No obstante, no se identifica a los protagonistas ni existe una cronología oficial que una los tres discos. Algunas coincidencias son producto de la interpretación auditiva. Su valor está en convertir objetos coleccionables en pequeñas historias abiertas, donde cada jugador construye una versión a partir de lo que escucha y encuentra."
][i];
});
{ const item = Object.values(minecraft.desbloqueables).find(d => d.nombre === "Élitros"); Object.assign(item, {"imagen": "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A289%2Ccw%3A1469%2Cch%3A1102%2Cq%3A80%2Cw%3A1469/9M6WbMuJESXtz3aoiJZ4N4.jpg", "credito": "Vuelo con élitros — Windows Central", "fuenteImagen": "https://www.windowscentral.com/minecraft-java-edition-1-18-experimental-snapshot-7"}); item.descripcion += " " + "Las élitros se encuentran en los barcos de las ciudades del End. Permiten planear y usar cohetes adecuados para prolongar el vuelo; Reparación e Irrompibilidad ayudan a conservarlas."; }

export { minecraft };
