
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
export { baldursGate3 };
