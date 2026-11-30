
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

export { zeldaTotk };
