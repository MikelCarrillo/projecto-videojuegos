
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

export { redDead2 };
