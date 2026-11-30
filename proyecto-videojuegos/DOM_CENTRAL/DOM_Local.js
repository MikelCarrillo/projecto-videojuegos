// Versión JavaScript para abrir el portal por doble clic. Mantener sincronizada con los módulos originales.
(async () => {

const baldursGate3Plataformas = [
    "PC", "macOS", "PlayStation 5", "Xbox Series X|S"
];

const baldursGate3Mecanicas = [
    "Combates tácticos por turnos",
    "Decisiones con consecuencias",
    "Personalización de personajes",
    "Exploración y resolución de problemas",
    "Relaciones con compañeros"
];

const baldursGate3ModosExtra = [
    "Multijugador cooperativo",
    "Pantalla dividida compatible",
    "Modo Honor",
    "Dificultad personalizada",
    "Soporte de modificaciones"
];

const baldursGate3Desbloqueables = {
    dadosDorados: {
        nombre: "Dados dorados",
        descripcion: "Recompensa especial del modo Honor.",
        requisito: "Completar una campaña en modo Honor."
    },
    recompensas: {
        nombre: "Recompensas de misiones",
        descripcion: "Objetos y equipos especiales.",
        requisito: "Completar misiones secundarias y tomar determinadas decisiones."
    },
    finales: {
        nombre: "Finales alternativos",
        descripcion: "Diferentes conclusiones de la historia.",
        requisito: "Seguir rutas distintas de decisiones."
    }
};

const baldursGate3Dificultades = [
    { nombre: "Explorador", descripcion: "Prioriza la historia." },
    { nombre: "Equilibrado", descripcion: "Dificultad estándar." },
    { nombre: "Táctico", descripcion: "Mayor desafío estratégico." },
    { nombre: "Honor", descripcion: "Reglas estrictas y una sola ranura de guardado." },
    { nombre: "Personalizado", descripcion: "Permite modificar parámetros." }
];

const baldursGate3Teorias = {
    t1: {
        titulo: "Mustio intenta corregir un error de los dioses",
        resumen: "Su intervención podría estar relacionada con errores del pasado.",
        texto: "La relación de Mustio con Jergal ha llevado a pensar que interviene para compensar antiguas decisiones vinculadas a los dioses de la muerte. Sus motivaciones completas siguen abiertas a interpretación. Sus comentarios y su intervención en el destino del grupo dan pie a esta lectura. No obstante, ayudar a los protagonistas no prueba que todas sus acciones estén motivadas por arrepentimiento."
    },
    t2: {
        titulo: "El Emperador ayuda por conveniencia",
        resumen: "Su alianza con el protagonista podría responder a sus propios intereses.",
        texto: "El Emperador podría proteger al protagonista principalmente para asegurar su supervivencia. Sus secretos hacen que algunos jugadores cuestionen la sinceridad de su colaboración. El jugador puede cuestionar sus recuerdos y sus decisiones, especialmente cuando sus intereses no coinciden con los del grupo. La cooperación puede entenderse como una alianza práctica, no necesariamente como amistad ni engaño absoluto."
    },
    t3: {
        titulo: "El Ansia Oscura y la lucha contra el destino",
        resumen: "La voluntad personal podría superar una herencia violenta.",
        texto: "La historia del Ansia Oscura puede interpretarse como un conflicto entre la libertad individual y un destino impuesto. Resistirse a los impulsos representa la posibilidad de elegir otro camino. Las elecciones de esta ruta muestran la tensión entre los impulsos del personaje y sus vínculos con los demás. Más que revelar un acontecimiento oculto, esta lectura propone una interpretación temática de la autonomía y la responsabilidad."
    }
};

const baldursGate3Compra = {
    disponibilidad: "Disponible digitalmente y en ciertas ediciones físicas.",
    consejo: "Comprueba requisitos de PC o macOS y las funciones de cooperativo disponibles en cada consola.",
    tiendas: [
        {
                "nombre": "Steam — PC",
                "url": "https://store.steampowered.com/app/1086940/",
                "detalle": "Consulta requisitos de sistema, idiomas y contenido de la edición."
        },
        {
                "nombre": "PlayStation Store — PS5",
                "url": "https://store.playstation.com/es-pe/product/UP3526-PPSA14001_00-0507384846053057",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "Xbox Store — Series X|S",
                "url": "https://www.xbox.com/es-MX/games/store/baldurs-gate-3/9nd58lqtg09t",
                "detalle": "Ficha oficial de México como referencia; disponibilidad y compra dependen de la región de tu cuenta."
        }
]
};

const baldursGate3 = {
    id: "baldurs-gate-3",
    titulo: "Baldur's Gate 3",
    anio: 2023,
    fechaSalida: "3 de agosto de 2023",
    genero: "RPG narrativo y táctico",
    estudio: "Larian Studios",
    sinopsis: "El protagonista es infectado con una larva de azotamentes y debe buscar una cura mientras descubre una conspiración relacionada con el culto al Absoluto. Sus decisiones afectan a sus compañeros, misiones y acontecimientos. Un parásito de azotamentes amenaza con transformar a los protagonistas. En busca de una cura, el grupo viaja por los Reinos Olvidados, enfrenta facciones rivales y descubre que sus decisiones pueden determinar el destino de la ciudad.",
    enfoque: "Destaca por sus decisiones narrativas, diálogos ramificados y combates tácticos por turnos. La composición del grupo, la clase, los conjuros y la posición pueden transformar un enfrentamiento.",
    detalle: "Basado en las reglas de Dungeons & Dragons, permite resolver situaciones mediante conversación, exploración o combate. Los compañeros tienen motivaciones propias y sus relaciones cambian con las decisiones del jugador. El terreno, los objetos y el azar de los dados dan lugar a resultados inesperados.",
    duracion100: "Aproximadamente 181 horas.",
    plataformas: baldursGate3Plataformas,
    mecanicas: baldursGate3Mecanicas,
    modosExtra: baldursGate3ModosExtra,
    desbloqueables: baldursGate3Desbloqueables,
    dificultades: baldursGate3Dificultades,
    teorias: baldursGate3Teorias,
    compra: baldursGate3Compra
};

// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(baldursGate3, {
    "noticia": {
        "fecha": "15/04/2025",
        "titulo": "El parche 8 abre doce nuevas formas de jugar",
        "fuente": "Larian Studios",
        "url": "https://baldursgate3.game/news/the-final-patch-new-subclasses-photo-mode-and-cross-play_138",
        "texto": "Larian cerró sus grandes actualizaciones de contenido con el parche 8: una subclase nueva para cada clase, modo fotografía y juego cruzado entre plataformas compatibles. Un grupo puede experimentar con nuevas combinaciones y continuar aventuras con amigos de otros sistemas. El estudio señaló que no introduciría nuevas historias importantes mediante posteriores parches de contenido; las correcciones y los mods siguen siendo asuntos distintos. La posibilidad de repetir la aventura desde otro personaje sigue siendo su gran atractivo.",
        "imagen": "https://images2.minutemediacdn.com/image/upload/c_crop%2Cw_1920%2Ch_1080%2Cx_0%2Cy_0/c_fill%2Cw_1200%2Car_1%3A1%2Cf_auto%2Cq_auto%2Cg_auto/images/voltaxMediaLibrary/mmsport/dbltap_en_international_web/01jrww7s7bn4wsgf8cmn.jpg",
        "credito": "Arte del juego — DBLTAP / Larian",
        "alternativa": ""
    },
    "guia": [
        "El mundo: tres actos recorren el conflicto del Bosque Esmeralda, las tierras malditas por las sombras y la ciudad de Baldur's Gate. Los compañeros tienen historias propias, como la fe de Shadowheart, el pasado de Astarion o el pacto de Wyll. Explorar ruinas, hablar con criaturas y leer cartas puede abrir soluciones que una partida apresurada pierde.",
        "Progresión: las tiradas de dados combinan azar y modificadores. En combate por turnos importan acciones, acciones adicionales, reacciones, concentración y posición. Empujar a un enemigo, aprovechar una superficie o lanzar un conjuro de control puede ser más útil que infligir daño. Descansar recupera recursos, pero hay eventos que requieren atención.",
        "Por qué volver: crear un personaje de origen o personalizado cambia conversaciones y decisiones. El Impulso Oscuro ofrece otra perspectiva de la trama. El modo Honor añade presión con guardado restringido y capacidades especiales de ciertos jefes; el cooperativo permite compartir decisiones y sus consecuencias. El límite de nivel es 12."
    ],
    "imagen": "https://images2.minutemediacdn.com/image/upload/c_crop%2Cw_1920%2Ch_1080%2Cx_0%2Cy_0/c_fill%2Cw_1200%2Car_1%3A1%2Cf_auto%2Cq_auto%2Cg_auto/images/voltaxMediaLibrary/mmsport/dbltap_en_international_web/01jrww7s7bn4wsgf8cmn.jpg",
    "creditoImagen": "Arte del juego — DBLTAP / Larian",
    "alternativaImagen": ""
});
Object.values(baldursGate3.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "En las escenas finales, Mustio se reúne con las figuras que impulsaron el plan de la Absoluta y las reprende. Su familiaridad con la muerte y la historia de los Tres Muertos hace plausible que su intervención sea más que una casualidad. La figura de Jergal, antiguo dios que cedió dominios a otros, permite interpretar a Mustio como un supervisor de un equilibrio que se rompió. Pero ayudar a los protagonistas no significa que controle todas sus elecciones. Quizá solo corrige una amenaza concreta contra el ciclo de las almas. Observar sus diálogos con los compañeros y el epílogo proporciona las pistas más útiles.",
    "El Emperador protege al grupo de la transformación gracias al poder de Orfeo, pero oculta parte de su pasado y adapta su discurso a la confianza del protagonista. La historia de Ansur y las revelaciones sobre la duquesa Stelmane ponen en duda su versión de una alianza desinteresada. Aun así, su deseo de sobrevivir al cerebro anciano es comprensible. Si el jugador decide liberar a Orfeo, su reacción muestra hasta dónde llega su pragmatismo. La cuestión no es si todos sus actos fueron falsos, sino si la cooperación era una relación entre iguales o una herramienta de supervivencia. Distintas decisiones ofrecen evidencia para ambas interpretaciones.",
    "El Ansia Oscura descubre una relación directa con Bhaal y una herencia que parece dictar su conducta. Sceleritas Fel lo anima a seguir los impulsos, mientras los compañeros pueden representar razones para resistirse. En el templo de Bhaal el personaje afronta una decisión especialmente reveladora: aceptar el poder ofrecido o rechazarlo pese a sus consecuencias. Mustio interviene de una manera que refuerza la idea de que el pasado no determina por completo el futuro. El juego confirma decisiones con efectos distintos, pero no sostiene que todo comportamiento previo fuera inevitable. La teoría interpreta la ruta como una defensa de la libertad frente al destino y plantea si una persona puede reconstruirse a partir de sus actos presentes."
][i];
});

Object.assign(baldursGate3.desbloqueables.dadosDorados, {imagen: "https://www.dracotorre.com/images/2024/BG3_GoldDice.jpg", credito: "Dado dorado del modo Honor — captura de Dracotorre", fuenteImagen: "https://www.dracotorre.com/blog/bg3-honour-mode-completed/"});
baldursGate3.desbloqueables.dadosDorados.descripcion += " El aspecto Shining Honour se selecciona desde las opciones de dados durante una tirada. Debes completar el modo Honor sin que la partida pierda esa condición.";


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



const redDead2Plataformas = [
    "PC", "PlayStation 4", "Xbox One",
    "Consolas posteriores mediante retrocompatibilidad compatible"
];

const redDead2Mecanicas = [
    "Exploración de mundo abierto",
    "Combate con armas de fuego",
    "Sistema de honor",
    "Caza, pesca y supervivencia",
    "Interacción con campamentos y personajes"
];

const redDead2ModosExtra = [
    "Red Dead Online",
    "Actividades multijugador",
    "Roles y misiones cooperativas"
];

const redDead2Desbloqueables = {
    bolsas: {
        nombre: "Bolsas mejoradas",
        descripcion: "Aumentan el almacenamiento.",
        requisito: "Conseguir materiales de caza y fabricar mejoras."
    },
    talismanes: {
        nombre: "Abalorios y talismanes",
        descripcion: "Otorgan beneficios especiales.",
        requisito: "Cazar animales legendarios y fabricar objetos."
    },
    trajes: {
        nombre: "Trajes especiales",
        descripcion: "Equipamiento exclusivo.",
        requisito: "Completar desafíos o conseguir materiales especiales."
    }
};

const redDead2Dificultades = [
    {
        nombre: "Dificultad única",
        descripcion: "La campaña no tiene un selector clásico de dificultad."
    }
];

const redDead2Teorias = {
    t1: {
        titulo: "El Hombre Extraño representa a la muerte",
        resumen: "Este personaje podría ser una entidad sobrenatural.",
        texto: "Su relación con acontecimientos trágicos y sus misteriosas apariciones han llevado a pensar que representa la muerte o un juez sobrenatural. Su verdadera identidad no está confirmada. Las alusiones al personaje y los elementos visuales de su cabaña sugieren que su presencia tiene un significado especial. Otra posibilidad es que funcione como recurso simbólico que confronta al jugador con sus acciones."
    },
    t2: {
        titulo: "El misterio de Gavin",
        resumen: "El amigo desaparecido de Nigel podría no existir.",
        texto: "Nigel busca constantemente a Gavin, quien nunca aparece claramente. Algunos jugadores creen que Gavin es una identidad inventada, mientras otros consideran que realmente desapareció. La ausencia de Gavin y la insistencia de Nigel convierten la búsqueda en uno de los misterios del mundo abierto. La carta que puede encontrarse en sus pertenencias aporta contexto, pero no resuelve definitivamente qué pasó con su amigo."
    },
    t3: {
        titulo: "Francis Sinclair puede viajar en el tiempo",
        resumen: "Los grabados rupestres podrían revelar viajes temporales.",
        texto: "Los dibujos que Francis Sinclair pide encontrar muestran acontecimientos y tecnologías de distintas épocas, alimentando la hipótesis de que puede desplazarse a través del tiempo. Las figuras de los grabados muestran objetos y acontecimientos que no encajan con la época del juego. El parecido de ciertos personajes y la resolución de la misión alimentan el debate, sin explicar un mecanismo de viaje temporal."
    }
};

const redDead2Compra = {
    disponibilidad: "Disponible digitalmente y en algunas ediciones físicas.",
    consejo: "Distingue el juego completo de Red Dead Online y del contenido de la edición definitiva; verifica la retrocompatibilidad.",
    tiendas: [
        {
                "nombre": "Steam — PC",
                "url": "https://store.steampowered.com/app/1174180/",
                "detalle": "Consulta requisitos de sistema, idiomas y contenido de la edición."
        },
        {
                "nombre": "PlayStation Store — PS4 / PS5 por retrocompatibilidad",
                "url": "https://store.playstation.com/es-pe/product/UP1004-CUSA03041_00-REDEMPTIONFULL02",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "Xbox Store — Xbox One / Series X|S",
                "url": "https://www.xbox.com/es-MX/games/store/red-dead-redemption-2/9n2zdn7nwqkv",
                "detalle": "Ficha oficial de México como referencia; disponibilidad y compra dependen de la región de tu cuenta."
        }
]
};

const redDead2 = {
    id: "red-dead-redemption-2",
    titulo: "Red Dead Redemption 2",
    anio: 2018,
    fechaSalida: "26 de octubre de 2018",
    genero: "Acción y aventura de mundo abierto",
    estudio: "Rockstar Games",
    sinopsis: "En 1899, Arthur Morgan pertenece a la banda de Dutch van der Linde, un grupo de forajidos que intenta sobrevivir mientras desaparece el Viejo Oeste. Tras un robo fallido, enfrentan persecuciones, conflictos internos y decisiones difíciles. En 1899, Arthur Morgan y la banda de Van der Linde intentan sobrevivir tras un atraco fallido. La presión de las autoridades y los conflictos internos ponen en duda su idea de libertad, mientras Arthur decide a quién permanecer leal.",
    enfoque: "Ofrece un mundo inmersivo con narrativa cinematográfica, exploración, supervivencia y relaciones entre personajes. El cuidado del caballo, las armas y los recursos contribuye a una experiencia detallista, con numerosas actividades fuera de las misiones principales.",
    detalle: "El mundo reacciona a las acciones del jugador mediante encuentros, cambios de honor y comportamientos de los habitantes. Las actividades del campamento, la caza y las conversaciones complementan una historia centrada en la lealtad y el fin de una época.",
    duracion100: "Aproximadamente 196 horas.",
    plataformas: redDead2Plataformas,
    mecanicas: redDead2Mecanicas,
    modosExtra: redDead2ModosExtra,
    desbloqueables: redDead2Desbloqueables,
    dificultades: redDead2Dificultades,
    teorias: redDead2Teorias,
    compra: redDead2Compra
};

// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(redDead2, {
    "noticia": {
        "fecha": "03/11/2026",
        "titulo": "La frontera sigue viva: bonificaciones para comerciantes",
        "fuente": "Rockstar Games",
        "url": "https://www.rockstargames.com/es/reddeadonline/newswire?domain-check-failed=rockstargames.pt",
        "texto": "Rockstar anunció una campaña de Acción de Gracias centrada en las recompensas de comerciante de Red Dead Online. El modo conectado permite seguir viviendo de la caza, el transporte y el trabajo en cuadrilla incluso años después de la campaña de Arthur Morgan. Como contexto, en julio de 2025 aparecieron los Relatos curiosos del Oeste, nuevas misiones por telegrama. Estas noticias corresponden al modo Online, no a una expansión de la historia individual. Consulta la publicación oficial antes de asumir que una bonificación sigue vigente.",
        "imagen": "./DOMJS/img/carrusel/red-dead-redemption-2.jpg",
        "credito": "Imagen de contexto del juego (no del anuncio)",
        "alternativa": "./DOMJS/img/carrusel/red-dead-redemption-2.jpg"
    },
    "guia": [
        "El mundo: desde las montañas de Ambarino hasta los pantanos de Lemoyne, cada región presenta fauna, clima y habitantes propios. Valentine contrasta con Saint Denis, una ciudad industrial que encarna el cambio histórico que amenaza a la banda. El diario de Arthur, las conversaciones del campamento y los encuentros aleatorios aportan una segunda capa a la campaña.",
        "Progresión: cuidar el caballo mejora el vínculo y facilita los viajes. El sistema Dead Eye permite afrontar enfrentamientos; el honor influye en diálogos y ciertos desenlaces. La caza exige elegir herramientas adecuadas para conservar la calidad de las pieles. Pearson convierte materiales en mejoras prácticas para el campamento y las bolsas.",
        "Por qué volver: los desafíos, animales legendarios, mapas del tesoro y desconocidos amplían la historia. El porcentaje del 100% no exige encontrar absolutamente cada detalle oculto. El epílogo ofrece otra perspectiva de las consecuencias de las decisiones de la banda. Explorar lentamente recompensa más que tratar cada misión como una carrera."
    ],
    "imagen": "./DOMJS/img/carrusel/red-dead-redemption-2.jpg",
    "creditoImagen": "Imagen del juego incluida en el proyecto original",
    "alternativaImagen": "./DOMJS/img/carrusel/red-dead-redemption-2.jpg"
});
Object.values(redDead2.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "La cabaña de Bayall Edge contiene un cuadro que se completa con el avance de la historia. Su relación con el personaje que John conoció en el primer Red Dead Redemption alimenta la idea de una figura sobrenatural que observa el destino de quienes viven fuera de la ley. Los espejos y símbolos del lugar sugieren un juicio moral, aunque el juego evita una explicación literal. Podría representar la muerte, la conciencia o un testigo del destino. Su fuerza narrativa reside en que nunca exige una respuesta definitiva: la frontera de Rockstar combina acontecimientos históricos con elementos de folclore y misterio.",
    "Nigel recorre distintos pueblos gritando el nombre de Gavin, sin que el jugador llegue a conocer a la persona que busca. La carta de Tom que puede encontrarse entre sus pertenencias aporta información sobre su vida y las afirmaciones que hizo al regresar de América. De allí nace la hipótesis de que Gavin nunca estuvo allí, o que Nigel ha perdido la noción de lo ocurrido. También es posible que se trate de un amigo real cuya ausencia jamás se resuelve. La repetición del encuentro años después muestra una búsqueda obsesiva, pero no demuestra un diagnóstico ni la inexistencia de Gavin. Es una de las incógnitas más deliberadamente abiertas del juego.",
    "Francis solicita tallas rupestres que incluyen imágenes extrañas para la época. Su aspecto, su forma de hablar y el desenlace de la misión, donde aparece un bebé asociado a su nombre, hacen pensar en un viajero temporal. Las conexiones visuales con construcciones y acontecimientos de distintas épocas refuerzan la sospecha. Una explicación menos literal sería que Rockstar creó una referencia fantástica independiente de la cronología principal. El juego no expone una máquina ni reglas claras de viaje temporal; el misterio funciona como recompensa para quien completa una colección aparentemente normal. Su existencia no convierte automáticamente cada otro secreto del mapa en prueba de viajes en el tiempo."
][i];
});
{ const item = Object.values(redDead2.desbloqueables).find(d => d.nombre === "Bolsas mejoradas"); Object.assign(item, {"imagen": "https://images-eds-ssl.xboxlive.com/image?format=jpg&h=1350&url=MSVnmBUo_fHjbLYMjAEUQ1997NqViwRuhp37ECgBmpjTopc.v25oEq7FlZ81jscck1rdjQwlTIfcFVvi0cXAxC5ITuUKrxQ4KfUNYraVQRfFYBUYrMWT4EEc3WyL.6KJRGm5NG6gokqMe1lkKAWEC8D6ZTyQ1qVWylqUqyA5Ovpf2p9O7uv47_f3IF2am8zKxS0xYDtPnkMDd0KAl63OCyFGeAVFwOQyqOyEJqm30tdo1hhSCpGiNz4qhp6W6zRc5FLaIXx88t9vACXdLfw2tMyHL5dDXMqYlk3wo0QtPcw-&w=1350", "credito": "Bolsa Leyenda del Este — RDR2.org, captura de jugador", "fuenteImagen": "https://www.rdr2.org/forums/topic/1794-legend-of-the-east-satchel/"}); item.descripcion += " " + "La bolsa Leyenda del Este aumenta enormemente la capacidad de almacenamiento. Requiere fabricar las bolsas anteriores con pieles adecuadas mediante Pearson."; }



const residentEvil4Plataformas = [
    "PC", "PlayStation 4", "PlayStation 5",
    "Xbox Series X|S", "Dispositivos adicionales compatibles"
];

const residentEvil4Mecanicas = [
    "Combate con armas de fuego y cuchillo",
    "Bloqueo y parry con el cuchillo",
    "Administración de munición y objetos",
    "Compra y mejora de armas con el Buhonero",
    "Exploración y resolución de acertijos"
];

const residentEvil4ModosExtra = [
    "Los Mercenarios",
    "Separate Ways, expansión de pago",
    "Nueva partida+",
    "Retos de rango"
];

const residentEvil4Desbloqueables = {
    cuchilloPrimigenio: {
        nombre: "Cuchillo primigenio",
        descripcion: "Cuchillo especial que puede mejorarse.",
        requisito: "Destruir los 16 castellanos mecánicos y reclamar la recompensa."
    },
    chicagoSweeper: {
        nombre: "Chicago Sweeper",
        descripcion: "Subfusil especial desbloqueable.",
        requisito: "Completar Profesional con rango A o superior y adquirirlo en la tienda de contenido extra."
    },
    orejasGato: {
        nombre: "Orejas de gato",
        descripcion: "Accesorio que proporciona munición infinita para la mayoría de las armas.",
        requisito: "Completar Profesional con rango S+ y adquirir el accesorio."
    }
};

const residentEvil4Dificultades = [
    { nombre: "Asistido", descripcion: "Facilita la supervivencia." },
    { nombre: "Estándar", descripcion: "Dificultad equilibrada." },
    { nombre: "Intenso", descripcion: "Enemigos más exigentes." },
    { nombre: "Profesional", descripcion: "Máxima dificultad de la campaña." }
];

const residentEvil4Teorias = {
    t1: {
        titulo: "El Buhonero pertenece a una organización secreta",
        resumen: "Su presencia en lugares peligrosos genera sospechas.",
        texto: "El Buhonero aparece en distintos lugares y dispone de gran cantidad de armamento. Algunos jugadores creen que forma parte de una red secreta de comerciantes, aunque también podría ser una mecánica del juego. Su acceso a mercancía y su desplazamiento por zonas peligrosas resultan llamativos. Sin embargo, su función como punto de descanso y comercio explica muchas apariciones sin necesidad de una organización secreta."
    },
    t2: {
        titulo: "El Buhonero podría estar infectado por Las Plagas",
        resumen: "Su comportamiento podría esconder una infección.",
        texto: "Su peculiar voz y su presencia en territorios controlados por el culto han llevado a pensar que podría portar Las Plagas. El juego no confirma esta interpretación. La estética deliberadamente misteriosa del personaje es otra explicación razonable. No hay una escena que demuestre de forma inequívoca que esté infectado ni que pueda controlar el parásito."
    },
    t3: {
        titulo: "Las Plagas tienen una historia anterior a Los Iluminados",
        resumen: "El parásito podría tener un origen mucho más antiguo.",
        texto: "Los documentos y excavaciones sugieren que Las Plagas existían antes de los acontecimientos principales. Algunos seguidores consideran que el culto de Saddler aprovechó un organismo mucho más antiguo. Los documentos del culto permiten separar el origen del organismo del momento en que se utilizó para controlar a la población. Las fechas exactas y la historia anterior de Las Plagas siguen siendo objeto de interpretación."
    }
};

const residentEvil4Compra = {
    disponibilidad: "Disponible digitalmente y en determinadas ediciones físicas.",
    consejo: "Verifica que la ficha corresponda al remake de 2023 y no al original de 2005. Separate Ways es contenido adicional según edición.",
    tiendas: [
        {
                "nombre": "Steam — PC",
                "url": "https://store.steampowered.com/app/2050650/",
                "detalle": "Consulta requisitos de sistema, idiomas y contenido de la edición."
        },
        {
                "nombre": "PlayStation Store — PS4 / PS5 según edición",
                "url": "https://store.playstation.com/es-pe/concept/10004473",
                "detalle": "Tienda de Perú. Comprueba la versión y si incluye actualización entre consolas."
        },
        {
                "nombre": "Xbox Store — Series X|S",
                "url": "https://www.xbox.com/es-MX/games/store/resident-evil-4/9N7JCPPCPN37",
                "detalle": "Ficha oficial de México como referencia; disponibilidad y compra dependen de la región de tu cuenta."
        }
]
};

const residentEvil4 = {
    id: "resident-evil-4-2023",
    titulo: "Resident Evil 4 (remake)",
    año:2023,
    fechaSalida: "24 de marzo de 2023",
    genero: "Acción, terror y supervivencia",
    estudio: "Capcom",
    sinopsis: "Leon S. Kennedy viaja a una aldea europea para rescatar a Ashley Graham, hija del presidente de Estados Unidos. Durante su misión descubre una organización religiosa que utiliza un peligroso parásito para controlar a sus víctimas. La búsqueda de Ashley conduce a Leon desde una aldea aislada hasta un castillo y otras instalaciones del culto. Los habitantes hostiles y las criaturas modificadas obligan a combinar precisión, improvisación y una gestión cuidadosa del equipo.",
    enfoque: "Equilibra el terror, la acción, la exploración y la administración de recursos. El parry con cuchillo permite aprovechar aperturas de los enemigos, pero su durabilidad impide depender de una sola táctica.",
    detalle: "La nueva versión conserva la tensión del original y moderniza el combate con opciones defensivas, sigilo y mayor movilidad. El inventario limitado y el comercio con el Buhonero obligan a decidir cuándo gastar recursos y cuándo conservarlos.",
    duracion100: "Aproximadamente 65 horas.",
    plataformas: residentEvil4Plataformas,
    mecanicas: residentEvil4Mecanicas,
    modosExtra: residentEvil4ModosExtra,
    desbloqueables: residentEvil4Desbloqueables,
    dificultades: residentEvil4Dificultades,
    teorias: residentEvil4Teorias,
    compra: residentEvil4Compra
};


// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(residentEvil4, {
    "noticia": {
        "fecha": "25/04/2025",
        "titulo": "El remake supera diez millones de unidades",
        "fuente": "Capcom",
        "url": "https://www.capcom.co.jp/ir/english/news/html/e250425.html",
        "texto": "Capcom confirmó que Resident Evil 4 había superado los diez millones de copias vendidas en aproximadamente dos años, un récord de velocidad dentro de la serie en aquel momento. La cifra refleja cómo el remake logró recuperar la aventura de Leon para jugadores nuevos y veteranos. Separate Ways amplía los acontecimientos desde la perspectiva de Ada Wong, y Los Mercenarios convierte los combates en retos de puntuación. Se trata de un hito histórico verificado, no de una cifra de ventas actualizada a noviembre de 2026.",
        "imagen": "./DOMJS/img/carrusel/resident-evil-4.jpg",
        "credito": "Imagen de contexto del juego (no del anuncio)",
        "alternativa": "./DOMJS/img/carrusel/resident-evil-4.jpg"
    },
    "guia": [
        "El mundo: Leon comienza en una aldea aislada, continúa por el castillo de Salazar y llega a instalaciones de la isla. Los Ganados no son zombis convencionales: están influidos por Las Plagas. Ashley, Luis y Ada tienen sus propios intereses y relaciones con la amenaza de Saddler. El diseño cambia de la claustrofobia de la aldea a combates de mayor escala.",
        "Progresión: el cuchillo permite parar ataques y escapar de ciertas situaciones, pero necesita mantenimiento. El maletín obliga a administrar el espacio y los recursos. El Buhonero vende mejoras y ofrece encargos a cambio de espinelas; combinar gemas en tesoros incrementa su valor. Conocer puntos débiles y priorizar blancos ayuda a ahorrar munición.",
        "Por qué volver: la campaña cuenta con desafíos de rango, armas adicionales, accesorios y Nueva partida+. Los Mercenarios premia el dominio del combate y Separate Ways muestra acontecimientos que Leon no presencia. Profesional exige planificar recursos, tiempos y guardados; no todos los premios pueden conseguirse utilizando las mismas condiciones."
    ],
    "imagen": "./DOMJS/img/carrusel/resident-evil-4.jpg",
    "creditoImagen": "Imagen del juego incluida en el proyecto original",
    "alternativaImagen": "./DOMJS/img/carrusel/resident-evil-4.jpg"
});
Object.values(residentEvil4.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "El Buhonero aparece en lugares peligrosos, dispone de mercancía y parece conocer mejor que nadie las rutas del protagonista. Su aparente independencia de Los Iluminados ha generado la hipótesis de que opera para una red externa de contrabando o inteligencia. No hay diálogo que revele sus superiores ni un documento que confirme una organización. También puede ser simplemente un comerciante oportunista cuyo papel favorece el diseño del juego. Su comportamiento permite preguntarse cómo llegan armas y suministros al territorio del culto, pero no demuestra que Ada o Wesker sean sus contactos. Su misterio es parte de su encanto.",
    "Los ojos, la voz y la tolerancia del Buhonero al entorno han inspirado la idea de que posee una variante de Las Plagas. Sabemos que el parásito puede manifestarse de distintas maneras y que el culto busca mantener su influencia sobre los infectados. El comerciante, en cambio, actúa por interés propio y negocia con Leon. Esa autonomía podría sugerir una resistencia especial, pero también basta la explicación de que no esté infectado. No debemos convertir una similitud visual en diagnóstico. El juego no ofrece una prueba concluyente sobre su estado ni una escena que muestre una transformación.",
    "Los documentos del castillo explican que las Plagas fueron enterradas y posteriormente recuperadas bajo el liderazgo de Saddler. La historia de la familia Salazar conecta su presencia con generaciones anteriores al culto moderno. Ello deja abiertas preguntas sobre su origen natural, el primer contacto humano y posibles intentos previos de control. Las formas de los parásitos y su adaptación a distintos huéspedes muestran un problema biológico que no comenzó con la misión de Leon. El juego confirma una historia anterior a la crisis actual, pero no determina con precisión dónde evolucionó el organismo ni quién lo utilizó primero. Esa frontera separa el lore establecido de la especulación."
][i];
});
{ const item = Object.values(residentEvil4.desbloqueables).find(d => d.nombre === "Orejas de gato"); Object.assign(item, {"imagen": "https://www.videogameschronicle.com/files/2026/01/resident-evil-4-re4-infinite-ammo-1.jpg", "credito": "Accesorio Orejas de gato — VGC", "fuenteImagen": "https://www.videogameschronicle.com/guide/re4-remake-all-infinite-ammo-bonuses/"}); item.descripcion += " " + "Completar Profesional con rango S+ permite desbloquear las orejas de gato en la tienda de extras. Equiparlas permite recargar indefinidamente la mayoría de las armas; no todas las excepciones funcionan igual."; }



const zeldaTotkPlataformas = [
    "Nintendo Switch",
    "Nintendo Switch 2 mediante versión compatible",
    "Edición mejorada para Nintendo Switch 2"
];

const zeldaTotkMecanicas = [
    "Exploración de superficie, cielo y subsuelo",
    "Ultramano para unir objetos",
    "Combinación de armas y materiales",
    "Construcción de vehículos",
    "Templos y acertijos"
];

const zeldaTotkModosExtra = [
    "Exploración libre",
    "Actividades y desafíos opcionales",
    "Edición mejorada para Nintendo Switch 2"
];

const zeldaTotkDesbloqueables = {
    autoconstruccion: {
        nombre: "Autoconstrucción",
        descripcion: "Recrea estructuras construidas.",
        requisito: "Completar la misión correspondiente en las Profundidades."
    },
    espadaMaestra: {
        nombre: "Espada Maestra",
        descripcion: "Arma legendaria de Link.",
        requisito: "Progresar en la historia y encontrarla."
    },
    armaduras: {
        nombre: "Armaduras especiales",
        descripcion: "Equipamiento con diferentes efectos.",
        requisito: "Explorar cuevas y completar acertijos o misiones."
    }
};

const zeldaTotkDificultades = [
    {
        nombre: "Dificultad única",
        descripcion: "No tiene selector tradicional. El desafío cambia según el equipo y la preparación."
    }
];

const zeldaTotkTeorias = {
    t1: {
        titulo: "Rauru fundó un segundo reino de Hyrule",
        resumen: "La fundación mostrada podría ser una refundación.",
        texto: "Algunos seguidores creen que el reino fundado por Rauru corresponde a una refundación posterior a otros acontecimientos de la saga. Esto intentaría explicar las contradicciones cronológicas. Esta hipótesis intenta conciliar distintas épocas de Hyrule. Los recuerdos de Zelda aportan datos sobre el reinado de Rauru, pero no establecen por sí solos su posición exacta respecto de todos los juegos de la saga."
    },
    t2: {
        titulo: "Las Profundidades pertenecen a una civilización antigua",
        resumen: "Las ruinas subterráneas podrían revelar otra etapa histórica.",
        texto: "Las estructuras de las Profundidades sugieren a algunos jugadores la existencia de civilizaciones antiguas cuyos restos permanecieron ocultos durante generaciones. La correspondencia entre determinados lugares de la superficie y las Profundidades invita a investigar cómo se relacionaban. Las ruinas y estatuas son pistas, no una confirmación de que todas pertenezcan a un solo pueblo."
    },
    t3: {
        titulo: "La desaparición de los zonnan fue causada por una crisis",
        resumen: "Una catástrofe podría explicar la escasez de zonnan.",
        texto: "La presencia de tecnología avanzada y la ausencia de numerosos supervivientes han generado teorías sobre conflictos, catástrofes o una retirada de esta civilización. Los restos tecnológicos muestran el alcance de los zonnan, pero el juego no describe el destino de todos sus integrantes. La ausencia de supervivientes no demuestra una causa concreta."
    }
};

const zeldaTotkCompra = {
    disponibilidad: "Disponible en consolas Nintendo compatibles.",
    consejo: "Es un título de Nintendo. No compres supuestas versiones de PC, PlayStation o Xbox; comprueba si necesitas una mejora para Switch 2.",
    tiendas: [
        {
                "nombre": "Nintendo eShop — Nintendo Switch",
                "url": "https://www.nintendo.com/es-pe/store/products/the-legend-of-zelda-tears-of-the-kingdom-switch/",
                "detalle": "Tienda de Perú. Verifica compatibilidad y espacio disponible."
        },
        {
                "nombre": "Nintendo — catálogo Switch 2",
                "url": "https://www.nintendo.com/es-pe/store/games/nintendo-switch-2-games/",
                "detalle": "Busca la edición mejorada de Tears of the Kingdom."
        }
]
};

const zeldaTotk = {
    id: "zelda-totk",
    titulo: "The Legend of Zelda: Tears of the Kingdom",
    anio: 2023,
    fechaSalida: "12 de mayo de 2023",
    genero: "Aventura de mundo abierto",
    estudio: "Nintendo",
    sinopsis: "Una antigua amenaza vuelve a poner en peligro Hyrule. Link debe descubrir qué ocurrió con Zelda mientras explora el reino, las islas celestes y las Profundidades, utilizando nuevas habilidades. Tras investigar unas ruinas bajo el castillo, Link y Zelda quedan separados por el despertar de una fuerza ancestral. El héroe debe reencontrar a sus aliados y comprender los acontecimientos del pasado de Hyrule.",
    enfoque: "Prioriza la exploración, creatividad, construcción de herramientas y resolución de problemas. Combinar materiales, construir dispositivos y aprovechar el entorno permite superar obstáculos de distintas maneras.",
    detalle: "La aventura amplía la exploración vertical con islas flotantes y regiones subterráneas. Las habilidades permiten manipular objetos, revertir movimientos y atravesar superficies. Muchos acertijos admiten varias soluciones.",
    duracion100: "Aproximadamente 248 horas.",
    plataformas: zeldaTotkPlataformas,
    mecanicas: zeldaTotkMecanicas,
    modosExtra: zeldaTotkModosExtra,
    desbloqueables: zeldaTotkDesbloqueables,
    dificultades: zeldaTotkDificultades,
    teorias: zeldaTotkTeorias,
    compra: zeldaTotkCompra
};

// Contenido editorial ampliado · revisión 29/11/2026.
Object.assign(zeldaTotk, {
    "noticia": {
        "fecha": "05/06/2025",
        "titulo": "Hyrule se renueva en Nintendo Switch 2",
        "fuente": "Nintendo",
        "url": "https://www.nintendo.com/es-es/Juegos/Nintendo-Switch-2-Edition/The-Legend-of-Zelda-Tears-of-the-Kingdom-Nintendo-Switch-2-Edition-2787249.html",
        "texto": "La edición de Switch 2 actualiza la experiencia visual y de rendimiento y añade compatibilidad con ZELDA NOTES, servicio disponible en la aplicación Nintendo Switch. El servicio permite consultar asistencia de navegación y contenido complementario mientras se explora. Quienes poseen la versión original pueden consultar el paquete de mejora. No es una nueva campaña ni una confirmación de una teoría del lore: es una forma de recorrer la misma aventura con herramientas adicionales.",
        "imagen": "https://www.nintendo.no/images/products_25/sw_tlo_zelda_totk_NS2E/screenshots/TLOZTearsOfTheKingdom%E2%80%93NS2Edition-scrn-15.jpg",
        "credito": "Captura oficial — Nintendo",
        "alternativa": ""
    },
    "guia": [
        "El mundo: la superficie cambia tras el Cataclismo, las islas celestes albergan ruinas y las Profundidades reflejan rasgos del mapa de arriba. Allí las raíces iluminan zonas oscuras y el aura maligna reduce temporalmente la capacidad de corazones. Los dragones, las lágrimas y los pueblos afectados por fenómenos regionales conectan exploración y relato.",
        "Progresión: Ultramano une objetos y mecanismos; Combinación modifica armas y escudos; Retroceso invierte movimientos y la infiltración atraviesa techos adecuados. Los santuarios otorgan orbes para mejorar vida o resistencia. Las piezas zonnan y las baterías permiten crear vehículos más duraderos. Cada herramienta tiene usos que van más allá de los acertijos previstos.",
        "Por qué volver: recuperar recuerdos de los geoglifos transforma la comprensión de Zelda. Puedes perseguir conjuntos de armadura, construir máquinas, explorar cuevas o combatir enemigos opcionales. La historia recompensa descubrir sus escenas en contexto; si quieres evitar revelaciones, no leas teorías antes de avanzar."
    ],
    "imagen": "https://www.nintendo.no/images/products_25/sw_tlo_zelda_totk_NS2E/screenshots/TLOZTearsOfTheKingdom%E2%80%93NS2Edition-scrn-15.jpg",
    "creditoImagen": "Imagen del juego — Nintendo",
    "alternativaImagen": ""
});
Object.values(zeldaTotk.teorias).forEach((teoria, i) => {
    teoria.texto += "\n\n" + [
    "Rauru se presenta como fundador de Hyrule junto a Sonia, pero la saga ya contiene reinos y fundaciones anteriores. La hipótesis de una refundación explica cómo Ganondorf y los zonnan pueden aparecer en un pasado remoto sin encajar de manera sencilla en las cronologías conocidas. Las ruinas, atuendos y referencias a otros títulos no siempre son pruebas cronológicas literales. Una opción es que la historia muestre una fundación posterior a un colapso olvidado; otra, que Nintendo reinterprete acontecimientos de manera independiente. Ningún diálogo establece de forma definitiva la ubicación exacta respecto a todos los juegos anteriores.",
    "Las raíces y los santuarios de la superficie comparten posiciones relacionadas, mientras ciertas minas, monumentos y estatuas sugieren que las Profundidades fueron utilizadas por habitantes antiguos. La presencia de grandes estructuras y tecnología zonnan invita a pensar en una red de extracción de recursos. Sin embargo, no todo elemento subterráneo pertenece necesariamente a la misma cultura o época. Los pozos y abismos actuales pueden conectar lugares que antes tenían accesos distintos. El mapa funciona también como diseño jugable, por lo que su simetría no explica por sí sola el origen geológico o mágico de las Profundidades.",
    "Rauru y Mineru son los zonnan que conocemos directamente en los recuerdos, y las estructuras del cielo revelan una tecnología que superaba la de muchos habitantes de Hyrule. Los secretos de las piedras y los constructos permiten imaginar una sociedad que se redujo antes de la fundación. ¿Fue por un conflicto, una migración o un proceso gradual? El juego no describe una catástrofe concreta que explique su desaparición. La transformación de ciertos personajes demuestra que existían decisiones irreversibles ligadas a las piedras secretas, pero no permite atribuir el mismo destino a todos los zonnan. La ausencia de respuestas deja margen a futuras historias."
][i];
});
{ const item = Object.values(zeldaTotk.desbloqueables).find(d => d.nombre === "Espada Maestra"); Object.assign(item, {"imagen": "https://stat.ameba.jp/user_images/20230729/08/ichiko1033/5a/7d/j/o1080060715318209925.jpg", "credito": "Espada Maestra — captura de jugador, Ameblo (spoiler visual)", "fuenteImagen": "https://ameblo.jp/ichiko1033/entry-12814003543.html"}); item.descripcion += " " + "Se recupera del Dragón Blanco si Link tiene dos círculos completos de resistencia. La espada puede recargar su energía tras agotarse; no funciona como un arma desechable corriente."; }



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


// Base de datos local de DEMOSTRACIÓN. No sustituye a un servidor.
const CLAVE_BD = 'proyectoVideojuegosAngel_v1';
const CLAVE_SESION = 'sesionVideojuegosAngel_v1';
const CLAVE_AJUSTES = 'ajustesVideojuegosAngel_v1';

function leerBD() {
    return JSON.parse(localStorage.getItem(CLAVE_BD)) || { usuarios: [], teorias: [] };
}

function guardarBD(bd) {
    localStorage.setItem(CLAVE_BD, JSON.stringify(bd));
}

function nuevoId() {
    return crypto.randomUUID();
}

// Evita guardar la contraseña en texto plano; sigue siendo una simulación local.
async function hashClave(clave, sal) {
    const datos = new TextEncoder().encode(sal + ':' + clave);
    const hash = await crypto.subtle.digest('SHA-256', datos);
    return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
}

// Inicializa la base sin crear cuentas de administrador.
async function iniciarBD() {
    if (localStorage.getItem(CLAVE_BD) === null) {
        guardarBD({ usuarios: [], teorias: [] });
    }
}

function usuarioActual() {
    const id = localStorage.getItem(CLAVE_SESION);
    return leerBD().usuarios.find(u => u.id === id) || null;
}

function iniciarSesion(id) {
    localStorage.setItem(CLAVE_SESION, id);
}

function cerrarSesion() {
    localStorage.removeItem(CLAVE_SESION);
}

function leerAjustes() {
    return JSON.parse(localStorage.getItem(CLAVE_AJUSTES)) || { oscuro: false, daltonismo: false };
}

function guardarAjustes(ajustes) {
    localStorage.setItem(CLAVE_AJUSTES, JSON.stringify(ajustes));
}

const juegos = {
    "elden-ring": eldenRing,
    "baldurs-gate-3": baldursGate3,
    "red-dead-redemption-2": redDead2,
    "zelda-totk": zeldaTotk,
    "god-of-war-ragnarok": godOfWar,
    "resident-evil-4-2023": residentEvil4,
    "hollow-knight": hollowKnight,
    "cyberpunk-2077": cyberpunk,
    "undertale": undertale,
    "minecraft": minecraft
};

// 1. Funciones reutilizables del DOM
const buscar = selector => document.querySelector(selector);

function mostrarTexto(selector, contenido) {
    const elemento = buscar(selector);
    if (elemento) elemento.textContent = contenido ?? '';
}

function crearElemento(etiqueta, texto, clase) {
    const elemento = document.createElement(etiqueta);
    if (texto !== undefined) elemento.textContent = texto;
    if (clase) elemento.className = clase;
    return elemento;
}

function mostrarLista(selector, elementos) {
    const lista = buscar(selector);
    if (!lista) return;
    lista.replaceChildren();
    elementos.forEach(texto => lista.append(crearElemento('li', texto)));
}

function figuraEditorial(imagen, credito, alternativa = '', fuente = '') {
    if (!imagen) return null;
    const figura = crearElemento('figure', undefined, 'figuraAngel');
    const img = crearElemento('img'); img.src = imagen; img.alt = credito || 'Imagen del videojuego'; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
    const pie = crearElemento('figcaption', credito);
    if (fuente) { const a = crearElemento('a', ' · Fuente de la imagen'); a.href = fuente; a.target = '_blank'; a.rel = 'noopener noreferrer'; pie.append(a); }
    img.addEventListener('error', () => {
        if (alternativa && !img.dataset.alternativa) { img.dataset.alternativa = '1'; img.src = alternativa; img.alt = 'Imagen de contexto del videojuego'; pie.textContent = 'Imagen de contexto del proyecto original; la imagen de la noticia no está disponible.'; }
        else { img.hidden = true; pie.textContent = 'Imagen externa no disponible. Consulta la fuente de la noticia o del desbloqueable.'; if (fuente) { const a = crearElemento('a', ' Ver imagen en su fuente'); a.href = fuente; a.target = '_blank'; a.rel = 'noopener noreferrer'; pie.append(a); } }
    });
    figura.append(img, pie); return figura;
}

function mostrarBloques(selector, elementos) {
    const lista = buscar(selector);
    if (!lista) return;
    lista.replaceChildren();
    Object.values(elementos).forEach(datos => {
        const li = crearElemento('li', undefined, 'bloqueInfoAngel');
        li.append(crearElemento('h4', datos.nombre), crearElemento('p', datos.descripcion));
        if (datos.imagen) li.append(figuraEditorial(datos.imagen, datos.credito, '', datos.fuenteImagen));
        if (datos.requisito) li.append(crearElemento('p', 'Cómo conseguirlo: ' + datos.requisito));
        lista.append(li);
    });
}

function escuchar(selector, evento, funcion) {
    const elemento = buscar(selector);
    if (elemento) elemento.addEventListener(evento, funcion);
}

function valor(selector) { return buscar(selector).value.trim(); }
function enlaceJuego(pagina, id) { return pagina + '?juego=' + encodeURIComponent(id); }

// 2. Selección del videojuego y navegación entre HTML
const parametros = new URLSearchParams(window.rutaLocalAngel?.search ?? window.location.search);
const paginaActualAngel = window.rutaLocalAngel?.pagina ?? location.pathname.split("/").pop();
const idSolicitado = parametros.get('juego');
const idJuego = Object.hasOwn(juegos, idSolicitado) ? idSolicitado : 'elden-ring';
const juegoSeleccionado = juegos[idJuego];
const selectores = {
    '#selectinfoangel': 'Informacion.html',
    '#selectteoriaangel': 'Teorias.html',
    '#selectcomprarangel': 'Comprar.html'
};

Object.entries(selectores).forEach(([selector, pagina]) => {
    const elemento = buscar(selector);
    if (!elemento) return;
    // Cada menú conserva su propio evento de navegación.
    elemento.value = paginaActualAngel === pagina ? idJuego : '';
    elemento.addEventListener('change', event => {
        const id = event.target.value;
        if (Object.hasOwn(juegos, id)) if (window.navegarLocalAngel) window.navegarLocalAngel(enlaceJuego(pagina, id));
        else window.location.href = enlaceJuego(pagina, id);
    });
});

// 3. Información y compra: se conservan los diccionarios originales.
// Mantiene el juego seleccionado también en los enlaces de los carruseles.
for (const pagina of ['Informacion.html', 'Teorias.html', 'Comprar.html']) {
    document.querySelectorAll(`a[href="${pagina}"]`).forEach(a => a.href = enlaceJuego(pagina, idJuego));
}

function mostrarInformacion() {
    mostrarTexto('#tituloJuegoAngel', juegoSeleccionado.titulo);
    const imagen = buscar('#imagenJuegoAngel');
    if (imagen && juegoSeleccionado.imagen) imagen.append(figuraEditorial(juegoSeleccionado.imagen, juegoSeleccionado.creditoImagen, juegoSeleccionado.alternativaImagen));
    const guia = buscar('#guiaJuegoAngel');
    if (guia) juegoSeleccionado.guia.forEach(texto => { const [encabezado, ...resto] = texto.split(': '); guia.append(crearElemento('h4', encabezado), crearElemento('p', resto.join(': '))); });
    mostrarTexto('#fechaSalidaAngel', juegoSeleccionado.fechaSalida);
    mostrarTexto('#estudioAngel', juegoSeleccionado.estudio);
    mostrarTexto('#generoAngel', juegoSeleccionado.genero);
    mostrarTexto('#sinopsisJuegoAngel', juegoSeleccionado.sinopsis);
    mostrarTexto('#enfoqueAngel', juegoSeleccionado.enfoque);
    mostrarTexto('#detalleJuegoAngel', juegoSeleccionado.detalle);
    mostrarTexto('#duracion100Angel', juegoSeleccionado.duracion100);
    mostrarLista('#listaPlataformasAngel', juegoSeleccionado.plataformas);
    mostrarLista('#listaMecanicasAngel', juegoSeleccionado.mecanicas);
    mostrarLista('#modosExtraAngel', juegoSeleccionado.modosExtra);
    mostrarBloques('#listaDesbloqueablesAngel', juegoSeleccionado.desbloqueables);
    mostrarBloques('#listaDificultadesAngel', juegoSeleccionado.dificultades);
}

function mostrarCompras() {
    const lista = buscar('#listaTiendasAngel');
    if (!lista) return;
    mostrarTexto('#tituloCompraAngel', juegoSeleccionado.titulo);
    mostrarTexto('#disponibilidadAngel', juegoSeleccionado.compra.disponibilidad);
    mostrarTexto('#consejoCompraAngel', juegoSeleccionado.compra.consejo);
    mostrarLista('#plataformasCompraAngel', juegoSeleccionado.plataformas);
    lista.replaceChildren();
    juegoSeleccionado.compra.tiendas.forEach(tienda => {
        const li = crearElemento('li');
        if (tienda.url && /^https?:\/\//i.test(tienda.url)) {
            const enlace = crearElemento('a', tienda.nombre);
            enlace.href = tienda.url;
            enlace.target = '_blank';
            enlace.rel = 'noopener noreferrer';
            li.append(enlace);
            if (tienda.detalle) li.append(crearElemento('p', tienda.detalle));
        } else {
            li.textContent = tienda.nombre + ' — enlace pendiente de agregar';
        }
        lista.append(li);
    });
}
mostrarInformacion();
mostrarCompras();
const catalogoInicio = buscar('#catalogoInicioAngel');
if (catalogoInicio) {
    const noticias = Object.entries(juegos).sort((a,b) => { const fecha = juego => { const [dia,mes,anio] = juego.noticia.fecha.split('/'); return new Date(+anio,+mes-1,parseInt(dia)).getTime(); }; return fecha(b[1])-fecha(a[1]); });
    noticias.forEach(([id, juego]) => {
        const noticia = juego.noticia;
        const articulo = crearElemento('article', undefined, 'noticiaAngel');
        const figura = figuraEditorial(noticia.imagen, noticia.credito, noticia.alternativa);
        if (figura) articulo.append(figura);
        articulo.append(crearElemento('p', noticia.fecha + ' · ' + noticia.fuente, 'fechaNoticiaAngel'), crearElemento('h4', noticia.titulo), crearElemento('p', juego.titulo), crearElemento('p', noticia.texto));
        const fuente = crearElemento('a', 'Consultar fuente oficial'); fuente.href = noticia.url; fuente.target = '_blank'; fuente.rel = 'noopener noreferrer';
        const enlace = crearElemento('a', 'Explorar información y desbloqueables'); enlace.href = enlaceJuego('Informacion.html', id);
        const teorias = crearElemento('a', 'Leer teorías del juego'); teorias.href = enlaceJuego('Teorias.html', id);
        articulo.append(fuente, crearElemento('p'), enlace, ' · ', teorias);
        catalogoInicio.append(articulo);
    });
}

// 4. Teorías: solo las aceptadas pueden salir en las páginas públicas.
function teoriasAceptadas() {
    return leerBD().teorias.filter(t => t.estado === 'Aceptada')
        .sort((a, b) => b.fechaRevision.localeCompare(a.fechaRevision));
}

function tarjetaTeoria(teoria, opciones = {}) {
    const articulo = crearElemento('article', undefined, 'tarjetaTeoriaAngel');
    articulo.append(crearElemento('h4', teoria.titulo));
    const autor = leerBD().usuarios.find(u => u.id === teoria.autorId);
    if (opciones.juego && juegos[teoria.juegoId]) {
        articulo.append(crearElemento('p', 'Juego: ' + juegos[teoria.juegoId].titulo));
    }
    if (autor) {
        if (autor.foto && /^data:image\/(png|jpeg|webp);base64,/.test(autor.foto)) {
            const foto = crearElemento('img', undefined, 'fotoAutorAngel');
            foto.src = autor.foto; foto.alt = ''; foto.width = 40; foto.height = 40;
            articulo.append(foto);
        }
        articulo.append(crearElemento('p', 'Enviado por: ' + autor.usuario));
    }
    // textContent evita interpretar HTML escrito por un usuario como código.
    articulo.append(crearElemento('p', opciones.resumen ? ((teoria.resumen || teoria.texto).slice(0, 130) + ((teoria.resumen || teoria.texto).length > 130 ? '…' : '')) : teoria.texto, 'textoTeoriaAngel'));
    if (opciones.estado) articulo.append(crearElemento('p', 'Estado: ' + teoria.estado, 'estadoTeoriaAngel'));
    if (opciones.enlace) {
        const enlace = crearElemento('a', 'Ver más');
        enlace.href = enlaceJuego('Teorias.html', teoria.juegoId);
        articulo.append(enlace);
    }
    return articulo;
}

function mostrarTarjetas(selector, teorias, opciones, vacio) {
    const contenedor = buscar(selector);
    if (!contenedor) return;
    contenedor.replaceChildren();
    if (!teorias.length) contenedor.append(crearElemento('p', vacio));
    teorias.forEach(t => contenedor.append(tarjetaTeoria(t, opciones)));
}

function mostrarTeorias() {
    const aceptadas = teoriasAceptadas();
    const recientes = aceptadas.filter(t => t.juegoId === idJuego);
    mostrarTexto('#tituloTeoriasAngel', 'Teorías de ' + juegoSeleccionado.titulo);
    mostrarTarjetas('#teoriasRecientesAngel', recientes.slice(0, 3), {}, 'Todavía no hay teorías recientes aprobadas.');
    mostrarTarjetas('#listaTeoriasAngel', [...recientes.slice(3), ...Object.values(juegoSeleccionado.teorias)], {}, 'No hay teorías.');

    // En Inicio: últimas tres aprobadas; se completan con teorías del catálogo.
    const destacadas = ['elden-ring', 'resident-evil-4-2023', 'minecraft'].map(id => ({
        ...Object.values(juegos[id].teorias)[0], juegoId: id
    }));
    mostrarTarjetas('#vistasPreviasAngel', [...aceptadas, ...destacadas].slice(0, 3),
        { juego: true, resumen: true, enlace: true }, 'No hay teorías destacadas.');
}

function prepararFormularioTeoria() {
    const selector = buscar('#juegoTeoriaAngel');
    if (!selector) return;
    Object.entries(juegos).forEach(([id, juego]) => {
        const opcion = crearElemento('option', juego.titulo);
        opcion.value = id;
        selector.append(opcion);
    });
    selector.value = idJuego;
}
prepararFormularioTeoria();

function actualizarFormularioTeoria() {
    const campos = buscar('#camposTeoriaAngel');
    if (!campos) return;
    const usuario = usuarioActual();
    campos.disabled = !usuario;
    const aviso = buscar('#avisoSesionTeoriaAngel');
    aviso.replaceChildren();
    if (usuario) aviso.textContent = 'Enviarás la teoría como ' + usuario.usuario + '.';
    else {
        const enlace = crearElemento('a', 'Inicia sesión o crea una cuenta en Ajustes');
        enlace.href = 'Ajustes.html';
        aviso.append(enlace, ' para enviar teorías.');
    }
}

escuchar('#formTeoriaAngel', 'submit', event => {
    event.preventDefault();
    const usuario = usuarioActual();
    if (!usuario) return mostrarTexto('#mensajeTeoriaAngel', 'Debes iniciar sesión.');
    const juegoId = valor('#juegoTeoriaAngel');
    const titulo = valor('#tituloNuevaTeoriaAngel');
    const texto = valor('#textoNuevaTeoriaAngel');
    if (!Object.hasOwn(juegos, juegoId) || !titulo || !texto || titulo.length > 100 || texto.length > 3000) {
        return mostrarTexto('#mensajeTeoriaAngel', 'Completa todos los campos correctamente.');
    }
    const bd = leerBD();
    bd.teorias.push({ id: nuevoId(), autorId: usuario.id, juegoId, titulo, texto,
        estado: 'Pendiente', fechaEnvio: new Date().toISOString(), fechaRevision: null });
    try {
        guardarBD(bd);
        event.target.reset();
        buscar('#juegoTeoriaAngel').value = juegoId;
        mostrarTexto('#mensajeTeoriaAngel', 'Teoría enviada. Está pendiente de revisión.');
        actualizarPagina();
    } catch { mostrarTexto('#mensajeTeoriaAngel', 'No se pudo guardar la teoría. Revisa el almacenamiento.'); }
});

// 5. Registro, inicio de sesión y perfil
function mensajeCuenta(texto, tipo = 'info', formulario = '') {
    for (const selector of ['#mensajeCuentaAngel', '#mensajeLoginAngel', '#mensajeRegistroAngel']) {
        const aviso = buscar(selector);
        if (!aviso) continue;
        const visible = formulario ? selector === formulario : selector === '#mensajeCuentaAngel';
        aviso.hidden = !visible;
        aviso.textContent = visible ? texto : '';
        aviso.dataset.tipo = tipo;
        if (visible) aviso.setAttribute('role', tipo === 'error' ? 'alert' : 'status');
    }
    const aviso = buscar('#mensajeCuentaAngel');
    if (!formulario && aviso) aviso.focus();
}
function mensajeLogin(texto) { mensajeCuenta(texto, 'error', '#mensajeLoginAngel'); }
function mensajeRegistro(texto) { mensajeCuenta(texto, 'error', '#mensajeRegistroAngel'); }
function usuarioRepetido(bd, nombre, id = '') {
    return bd.usuarios.some(u => u.id !== id && u.usuario.toLowerCase() === nombre.toLowerCase());
}

escuchar('#formRegistroAngel', 'submit', async event => {
    event.preventDefault();
    const nombre = valor('#nombreRegistroAngel');
    const usuario = valor('#usuarioRegistroAngel');
    const correo = valor('#correoRegistroAngel').toLowerCase();
    const clave = buscar('#claveRegistroAngel').value;
    if (!nombre || usuario.length < 3 || clave.length < 6 || !correo) return mensajeRegistro('Completa todos los datos.');
    const boton = event.target.querySelector('button[type="submit"]');
    boton.disabled = true;
    try {
        const sal = nuevoId();
        const hash = await hashClave(clave, sal);
        const bd = leerBD();
        if (bd.usuarios.some(u => u.correo === correo)) return mensajeRegistro('Ese correo ya está registrado.');
        if (usuarioRepetido(bd, usuario)) return mensajeRegistro('Ese nombre de usuario ya está en uso.');
        const cuenta = { id: nuevoId(), nombre, usuario, correo, sal, hash, rol: 'usuario', foto: '' };
        bd.usuarios.push(cuenta);
        guardarBD(bd);
        iniciarSesion(cuenta.id);
        event.target.reset();
        actualizarPagina();
        mensajeCuenta('¡Cuenta creada correctamente! Bienvenido, ' + cuenta.usuario + '. Tu sesión está iniciada.', 'exito');
    } catch { mensajeRegistro('No se pudo registrar. Revisa el almacenamiento y, si abriste por doble clic, prueba Live Server.'); }
    finally { boton.disabled = false; }
});

escuchar('#formLoginAngel', 'submit', async event => {
    event.preventDefault();
    const correo = valor('#correoLoginAngel').toLowerCase();
    const clave = buscar('#claveLoginAngel').value;
    const boton = event.target.querySelector('button[type="submit"]');
    boton.disabled = true;
    try {
        const usuario = leerBD().usuarios.find(u => u.correo === correo);
        if (!usuario) return mensajeLogin('Cuenta no registrada. Crea una cuenta antes de iniciar sesión.');
        if (await hashClave(clave, usuario.sal) !== usuario.hash) return mensajeLogin('Contraseña incorrecta. Inténtalo nuevamente.');
        iniciarSesion(usuario.id);
        event.target.reset();
        actualizarPagina();
        mensajeCuenta('¡Sesión iniciada correctamente! Bienvenido, ' + usuario.usuario + '.', 'exito');
    } catch { mensajeLogin('No se pudo iniciar sesión. Comprueba el almacenamiento local.'); }
    finally { boton.disabled = false; }
});

function mostrarPerfil() {
    const perfil = buscar('#perfilAngel');
    if (!perfil) return;
    const usuario = usuarioActual();
    buscar('#cuentaInvitadoAngel').hidden = Boolean(usuario);
    perfil.hidden = !usuario;
    if (!usuario) {
        ['#nombrePerfilAngel', '#usuarioPerfilAngel', '#correoPerfilAngel', '#rolPerfilAngel'].forEach(s => mostrarTexto(s, ''));
        buscar('#fotoPerfilAngel').removeAttribute('src');
        buscar('#fotoPerfilAngel').hidden = true;
        buscar('#misTeoriasAngel').replaceChildren();
        buscar('#misAceptadasAngel').replaceChildren();
        return;
    }
    mostrarTexto('#nombrePerfilAngel', usuario.nombre);
    mostrarTexto('#usuarioPerfilAngel', usuario.usuario);
    mostrarTexto('#correoPerfilAngel', usuario.correo);
    mostrarTexto('#rolPerfilAngel', usuario.rol === 'admin' ? 'Moderador' : 'Usuario');
    const foto = buscar('#fotoPerfilAngel');
    foto.hidden = !usuario.foto;
    if (usuario.foto) foto.src = usuario.foto;
    else foto.removeAttribute('src');
    const mias = leerBD().teorias.filter(t => t.autorId === usuario.id).reverse();
    mostrarTarjetas('#misTeoriasAngel', mias, { juego: true, estado: true }, 'Todavía no has enviado teorías.');
    mostrarTarjetas('#misAceptadasAngel', mias.filter(t => t.estado === 'Aceptada'),
        { juego: true, estado: true, enlace: true }, 'Todavía no tienes teorías aceptadas.');
}

escuchar('#cerrarSesionAngel', 'click', () => {
    cerrarSesion();
    buscar('#formUsuarioAngel').hidden = true;
    buscar('#editarUsuarioAngel').setAttribute('aria-expanded', 'false');
    buscar('#formUsuarioAngel').reset();
    actualizarPagina();
    mensajeCuenta('Sesión cerrada.');
});

escuchar('#editarUsuarioAngel', 'click', () => {
    const usuario = usuarioActual();
    if (!usuario) return;
    const formulario = buscar('#formUsuarioAngel');
    formulario.hidden = !formulario.hidden;
    buscar('#editarUsuarioAngel').setAttribute('aria-expanded', String(!formulario.hidden));
    if (!formulario.hidden) {
        buscar('#nuevoUsuarioAngel').value = usuario.usuario;
        buscar('#nuevoUsuarioAngel').focus();
    }
});

escuchar('#formUsuarioAngel', 'submit', event => {
    event.preventDefault();
    const usuario = usuarioActual();
    if (!usuario) return;
    const nuevo = valor('#nuevoUsuarioAngel');
    const bd = leerBD();
    if (nuevo.length < 3 || nuevo.length > 30) return mensajeCuenta('El nombre debe tener entre 3 y 30 caracteres.');
    if (usuarioRepetido(bd, nuevo, usuario.id)) return mensajeCuenta('Ese nombre ya está en uso.');
    bd.usuarios.find(u => u.id === usuario.id).usuario = nuevo;
    try {
        guardarBD(bd);
        event.target.hidden = true;
        buscar('#editarUsuarioAngel').setAttribute('aria-expanded', 'false');
        actualizarPagina();
        mensajeCuenta('Nombre de usuario actualizado.');
    } catch { mensajeCuenta('No se pudo guardar el cambio.'); }
});

escuchar('#editarFotoAngel', 'click', () => buscar('#archivoFotoAngel').click());

escuchar('#archivoFotoAngel', 'change', event => {
    const archivo = event.target.files[0];
    const usuario = usuarioActual();
    if (!usuario || !archivo) return;
    event.target.value = '';
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(archivo.type) || archivo.size > 500 * 1024) {
        return mensajeCuenta('Selecciona una imagen PNG, JPG o WebP de máximo 500 KB.');
    }
    const lector = new FileReader();
    lector.addEventListener('load', () => {
        if (usuarioActual()?.id !== usuario.id) return;
        const imagen = new Image();
        imagen.onload = () => {
            if (usuarioActual()?.id !== usuario.id) return;
            const bd = leerBD();
            bd.usuarios.find(u => u.id === usuario.id).foto = lector.result;
            try {
                guardarBD(bd);
                actualizarPagina();
                mensajeCuenta('Foto de perfil actualizada.');
            } catch { mensajeCuenta('No hay espacio suficiente para guardar la foto.'); }
        };
        imagen.onerror = () => mensajeCuenta('La imagen no es válida.');
        imagen.src = lector.result;
    });
    lector.addEventListener('error', () => mensajeCuenta('No se pudo leer la imagen.'));
    lector.readAsDataURL(archivo);
});

escuchar('#quitarFotoAngel', 'click', () => {
    const usuario = usuarioActual();
    if (!usuario) return;
    const bd = leerBD();
    bd.usuarios.find(u => u.id === usuario.id).foto = '';
    try { guardarBD(bd); actualizarPagina(); mensajeCuenta('Foto eliminada.'); }
    catch { mensajeCuenta('No se pudo eliminar la foto.'); }
});

// 6. Preferencias globales (se conservan al cambiar de página)
function aplicarAjustes() {
    const ajustes = leerAjustes();
    document.documentElement.classList.toggle('modoOscuroAngel', ajustes.oscuro);
    document.documentElement.classList.toggle('modoDaltonismoAngel', ajustes.daltonismo);
    const oscuro = buscar('#modoOscuroAngel');
    const daltonismo = buscar('#modoDaltonismoAngel');
    if (oscuro) {
        oscuro.textContent = ajustes.oscuro ? 'Desactivar modo oscuro' : 'Activar modo oscuro';
        oscuro.setAttribute('aria-pressed', String(ajustes.oscuro));
    }
    if (daltonismo) {
        daltonismo.textContent = ajustes.daltonismo ? 'Desactivar versión para daltonismo' : 'Activar versión para daltonismo';
        daltonismo.setAttribute('aria-pressed', String(ajustes.daltonismo));
    }
}

function cambiarAjuste(propiedad) {
    const ajustes = leerAjustes();
    ajustes[propiedad] = !ajustes[propiedad];
    try { guardarAjustes(ajustes); aplicarAjustes(); }
    catch { mensajeCuenta('No se pudo guardar la preferencia.'); }
}
escuchar('#modoOscuroAngel', 'click', () => cambiarAjuste('oscuro'));
escuchar('#modoDaltonismoAngel', 'click', () => cambiarAjuste('daltonismo'));

// 7. Panel local independiente de los dueños
function decidirTeoria(id, estado) {
    // Solo se ejecuta desde la vista de moderación; no es seguridad real.
    if (paginaActualAngel !== 'Moderacion.html') return;
    if (!['Aceptada', 'Rechazada'].includes(estado)) return;
    const bd = leerBD();
    const teoria = bd.teorias.find(t => t.id === id && t.estado === 'Pendiente');
    if (!teoria) return actualizarPagina();
    teoria.estado = estado;
    teoria.fechaRevision = new Date().toISOString();
    try {
        guardarBD(bd);
        actualizarPagina();
        mostrarTexto('#mensajeModeracionAngel', estado === 'Aceptada'
            ? 'Teoría aceptada y publicada en el juego correspondiente.'
            : 'Teoría rechazada. No será publicada.');
    } catch { mostrarTexto('#mensajeModeracionAngel', 'No se pudo guardar la decisión.'); }
}

function mostrarModeracion() {
    const panel = buscar('#panelModeracionAngel');
    if (!panel || paginaActualAngel !== 'Moderacion.html') return;
    const pendientes = buscar('#pendientesAngel');
    pendientes.replaceChildren();
    buscar('#historialAngel').replaceChildren();
    mostrarTexto('#avisoModeracionAngel', 'Selecciona Aceptar para publicar o Rechazar para descartar.');
    const teorias = leerBD().teorias;
    const porRevisar = teorias.filter(t => t.estado === 'Pendiente');
    if (!porRevisar.length) pendientes.append(crearElemento('p', 'No hay teorías pendientes.'));
    porRevisar.forEach(teoria => {
        const tarjeta = tarjetaTeoria(teoria, { juego: true, estado: true });
        const aceptar = crearElemento('button', 'Aceptar y publicar', 'aceptarTeoriaAngel');
        const rechazar = crearElemento('button', 'Rechazar', 'rechazarTeoriaAngel');
        aceptar.type = rechazar.type = 'button';
        aceptar.addEventListener('click', () => decidirTeoria(teoria.id, 'Aceptada'));
        rechazar.addEventListener('click', () => decidirTeoria(teoria.id, 'Rechazada'));
        tarjeta.append(aceptar, ' ', rechazar);
        pendientes.append(tarjeta);
    });
    mostrarTarjetas('#historialAngel', teorias.filter(t => t.estado !== 'Pendiente').reverse(),
        { juego: true, estado: true }, 'Todavía no hay decisiones.');
}

// 8. Inicialización y actualización del DOM al cambiar la base local
function actualizarPagina() {
    const usuario = usuarioActual();
    const estado = buscar('#estadoSesionAngel');
    if (estado) {
        const enlace = crearElemento('a', usuario ? 'Sesión iniciada: ' + usuario.usuario + ' · Mi perfil' : 'Sesión: invitado · Iniciar sesión');
        enlace.href = 'Ajustes.html';
        estado.replaceChildren(enlace);
    }
    aplicarAjustes();
    mostrarTeorias();
    actualizarFormularioTeoria();
    mostrarPerfil();
    mostrarModeracion();
}

try {
    aplicarAjustes();
    await iniciarBD();
    actualizarPagina();
    // Si se aprueba una teoría en otra pestaña, actualiza las vistas abiertas.
    window.addEventListener('storage', actualizarPagina);
    window.addEventListener('pageshow', event => { if (event.persisted) actualizarPagina(); });
} catch (error) {
    console.error(error);
    const aviso = crearElemento('p', 'No se pudo iniciar el almacenamiento local. Prueba con Live Server y habilita el almacenamiento del navegador.', 'avisoErrorAngel');
    aviso.setAttribute('role', 'alert');
    document.body.prepend(aviso);
}

})();
