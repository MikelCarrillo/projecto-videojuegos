
const cyberpunkPlataformas = [
    "PC", "PlayStation 5", "Xbox Series X|S",
    "Nintendo Switch 2", "macOS compatible",
    "PlayStation 4 y Xbox One, versiones heredadas"
];

const cyberpunkMecanicas = [
    "Combate con armas de fuego y cuerpo a cuerpo",
    "Hackeo de dispositivos y enemigos",
    "Personalización de atributos",
    "Mejoras cibernéticas",
    "Exploración de Night City"
];

const cyberpunkModosExtra = [
    "Expansión Phantom Liberty",
    "Misiones y encargos secundarios",
    "Actualizaciones con mejoras y contenidos"
];

const cyberpunkDesbloqueables = {
    armasIconicas: {
        nombre: "Armas icónicas",
        descripcion: "Armas únicas con características especiales.",
        requisito: "Explorar ubicaciones y completar misiones específicas."
    },
    vehiculos: {
        nombre: "Vehículos especiales",
        descripcion: "Vehículos para la colección de V.",
        requisito: "Completar encargos, misiones o comprarlos."
    },
    finales: {
        nombre: "Finales alternativos",
        descripcion: "Desenlaces diferentes de la historia.",
        requisito: "Completar misiones y tomar decisiones especiales."
    }
};

const cyberpunkDificultades = [
    { nombre: "Fácil", descripcion: "Combates accesibles." },
    { nombre: "Normal", descripcion: "Dificultad estándar." },
    { nombre: "Difícil", descripcion: "Mayor desafío." },
    { nombre: "Muy difícil", descripcion: "Combates muy exigentes." }
];

const cyberpunkTeorias = {
    t1: {
        titulo: "Mr. Blue Eyes trabaja para una inteligencia artificial",
        resumen: "Podría existir una inteligencia artificial detrás de sus acciones.",
        texto: "El misterioso Mr. Blue Eyes ha generado teorías que lo relacionan con inteligencias artificiales poderosas al otro lado del Muro Negro. Su conocimiento de secretos alimenta esta interpretación. Su intervención en encuentros misteriosos y sus conexiones con ciertos encargos alimentan la sospecha. El brillo de sus ojos no es una prueba suficiente, puesto que también aparece en otros contextos tecnológicos."
    },
    t2: {
        titulo: "Night Corp controla políticos mediante sus recuerdos",
        resumen: "La manipulación mental podría utilizarse para controlar Night City.",
        texto: "Los acontecimientos relacionados con la familia Peralez han llevado a algunos jugadores a pensar que organizaciones como Night Corp podrían manipular recuerdos y decisiones políticas. Los cambios en el comportamiento de los Peralez y las pistas de vigilancia sugieren una intervención organizada. No obstante, el juego mantiene ambiguos la identidad y los objetivos últimos de los responsables."
    },
    t3: {
        titulo: "Los recuerdos de Johnny Silverhand están alterados",
        resumen: "Los recuerdos de Johnny podrían no reflejar exactamente el pasado.",
        texto: "Debido a que Johnny existe como un engrama digital, algunos jugadores creen que sus recuerdos pueden estar distorsionados por el tiempo, sus experiencias o la tecnología. Los relatos del personaje pueden contrastarse con otras versiones de los acontecimientos. La memoria selectiva, el paso del tiempo y el almacenamiento digital son explicaciones posibles, pero no demuestran una manipulación específica."
    }
};

const cyberpunkCompra = {
    disponibilidad: "Disponible en tiendas digitales y ediciones físicas compatibles.",
    consejo: "PS4 y Xbox One son versiones heredadas y no reciben Phantom Liberty; revisa las ediciones para hardware reciente y requisitos de macOS.",
    tiendas: [
        {
                "nombre": "Steam — PC",
                "url": "https://store.steampowered.com/app/1091500/",
                "detalle": "Consulta requisitos de sistema, idiomas y contenido de la edición."
        },
        {
                "nombre": "PlayStation Store — PS5",
                "url": "https://store.playstation.com/es-pe/product/UP4497-PPSA03974_00-0000000000000CP1",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "PlayStation Store — PS4 (versión heredada)",
                "url": "https://store.playstation.com/es-pe/product/UP4497-CUSA16596_00-0000000000000004/",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "Xbox Store — Xbox One / Series X|S",
                "url": "https://www.xbox.com/es-MX/games/store/p/BX3M8L83BBRW",
                "detalle": "Ficha oficial de México como referencia; disponibilidad y compra dependen de la región de tu cuenta."
        },
        {
                "nombre": "Nintendo eShop — Switch 2",
                "url": "https://www.nintendo.com/es-pe/store/games/must-play-games/",
                "detalle": "Busca Cyberpunk 2077: Edición definitiva para Switch 2."
        },
        {
                "nombre": "GOG — PC",
                "url": "https://www.gog.com/en/game/cyberpunk_2077",
                "detalle": "Ficha digital para PC."
        }
]
};

const cyberpunk = {
    id: "cyberpunk-2077",
    titulo: "Cyberpunk 2077",
    anio: 2020,
    fechaSalida: "10 de diciembre de 2020",
    genero: "RPG de acción y mundo abierto",
    estudio: "CD Projekt Red",
    sinopsis: "En Night City, una ciudad dominada por corporaciones y bandas criminales, V intenta construir su reputación como mercenario. Un trabajo peligroso lo vincula con un chip experimental que amenaza su identidad y su vida. En Night City, V busca abrirse camino en una sociedad controlada por corporaciones, pandillas y tecnología implantada en el cuerpo. Un encargo sale mal y coloca su identidad y supervivencia en el centro de una lucha por el control de la información.",
    enfoque: "Combina acción en primera persona, personalización de habilidades, decisiones narrativas y ambientación futurista. La combinación de atributos, implantes y ventajas permite desarrollar estilos distintos, desde infiltración hasta combate directo.",
    detalle: "El jugador elige entre sigilo, hackeo, armas y mejoras cibernéticas. Las misiones secundarias revelan conflictos sociales y personales, y las decisiones pueden cambiar relaciones y desenlaces.",
    duracion100: "Aproximadamente 109 horas para el juego base.",
    plataformas: cyberpunkPlataformas,
    mecanicas: cyberpunkMecanicas,
    modosExtra: cyberpunkModosExtra,
    desbloqueables: cyberpunkDesbloqueables,
    dificultades: cyberpunkDificultades,
    teorias: cyberpunkTeorias,
    compra: cyberpunkCompra
};


// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(cyberpunk, {
    "noticia": {
        "fecha": "16/07/2025",
        "titulo": "Night City añade conducción automática y nuevas opciones de fotografía",
        "fuente": "CD Projekt RED",
        "url": "https://www.cyberpunk.net/en/news/51674/update-2-3-patch-notes",
        "texto": "La actualización 2.3, publicada el 17 de julio, introdujo nuevas funciones de conducción, vehículos, mejoras del modo foto y compatibilidad con Mac con Apple silicon. AutoDrive permite recorrer la ciudad de una forma diferente, y los taxis de Delamain amplían la sensación de vivir en la metrópolis. El parche 2.31 posterior ajustó parte de esas funciones. Las versiones de PS4 y Xbox One no reciben todas las mejoras modernas; revisa la edición antes de comprar. Este es un hito seleccionado, no una afirmación sobre el último parche disponible.",
        "imagen": "https://s1.cdn.autoevolution.com/images/news/gallery/cyberpunk-2077-patch-23-proves-developers-should-be-more-like-cd-projekt-red_7.jpg",
        "credito": "Autodrive — CD Projekt RED / Autoevolution",
        "alternativa": "./DOMJS/img/carrusel/cyberpunk-2077.jpg"
    },
    "guia": [
        "El mundo: Night City combina distritos corporativos, mercados, zonas industriales y las Badlands. V se convierte en mercenario y una operación relacionada con el Relic cambia su destino. Johnny Silverhand, una figura del pasado digitalizada, plantea preguntas sobre identidad, memoria y libertad. Los encargos secundarios muestran cómo funciona la sociedad más allá de la trama principal.",
        "Progresión: los atributos, ventajas y ciberware permiten orientar al personaje al combate directo, infiltración o hackeo. El sistema de capacidad de ciberware limita las mejoras que pueden equiparse; los matasanos ofrecen opciones diferentes. La reputación y las misiones abren contratos, vehículos y armas icónicas. Las conversaciones y decisiones pueden modificar recompensas y finales.",
        "Por qué volver: la expansión Phantom Liberty añade Dogtown y una trama de espionaje con Songbird y Solomon Reed. Los finales del juego base y la expansión reflejan distintas formas de entender la supervivencia. Examinar mensajes, terminales y conversaciones secundarias ayuda a descubrir conspiraciones que no se resuelven directamente."
    ],
    "imagen": "./DOMJS/img/carrusel/cyberpunk-2077.jpg",
    "creditoImagen": "Imagen del juego incluida en el proyecto original",
    "alternativaImagen": "./DOMJS/img/carrusel/cyberpunk-2077.jpg"
});
Object.values(cyberpunk.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "Mr. Blue Eyes observa momentos relevantes, como el final de la historia de los Peralez, y aparece asociado a una propuesta excepcional para V en otro desenlace. Sus ojos y su comportamiento han llevado a relacionarlo con inteligencias artificiales que operan más allá del Muro Negro. La expansión Phantom Liberty muestra cuán peligroso es entrar en contacto con esa frontera digital. Aun así, el color de sus ojos puede indicar simplemente comunicación o actividad tecnológica, y no se confirma que sea una IA. Quizá actúe como intermediario humano. La teoría conecta sucesos dispersos, pero no permite asignarle una identidad definitiva.",
    "La misión Dream On revela que los Peralez están siendo observados y que sus recuerdos y conductas podrían estar siendo modificados. Jefferson cambia ciertos detalles de su personalidad; el apartamento contiene pistas sobre una vigilancia que supera a la seguridad contratada. Otros encargos y documentos asociados a Night Corp describen experimentos de influencia mental, lo que hace plausible una conexión. Sin embargo, la trama no identifica inequívocamente al responsable final de cada intervención. La opción de contarle o no la verdad a Jefferson deja al jugador ante un dilema: el conocimiento puede proteger su autonomía o exponerlo a consecuencias aún peores. El misterio no queda cerrado.",
    "Los recuerdos de Johnny sobre la torre Arasaka son intensos, pero algunos relatos del universo de mesa describen los acontecimientos de manera distinta. Alt también cuestiona su perspectiva. Una explicación es que Johnny recuerda lo que cree haber vivido, deformado por su ego y por las circunstancias de su digitalización. Otra posibilidad es una alteración técnica de la engrama; no hay prueba de que cada diferencia fuera introducida intencionadamente. El Relic plantea un problema central: si la identidad depende de recuerdos imperfectos, ¿qué distingue a una copia de la persona original? El juego invita a cuestionar al narrador, no a descartar todas sus vivencias."
][i];
});
{ const item = Object.values(cyberpunk.desbloqueables).find(d => d.nombre === "Armas icónicas"); Object.assign(item, {"imagen": "https://www.pcgames.de/screenshots/1280x/2021/01/skippy-cyberpunk-pc-games.jpg", "credito": "Skippy — PC Games", "fuenteImagen": "https://www.pcgames.de/Cyberpunk-2077-Spiel-20697/Tipps/Skippy-Pistole-Fundort-Guide-1365331/"}); item.descripcion += " " + "Skippy es un arma inteligente con personalidad propia que puedes descubrir en una calle de Vista del Rey. Otras armas icónicas se consiguen en misiones o explorando; algunas dependen de decisiones."; }

export { cyberpunk };
