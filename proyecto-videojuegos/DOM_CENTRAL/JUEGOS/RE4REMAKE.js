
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

export { residentEvil4 };
