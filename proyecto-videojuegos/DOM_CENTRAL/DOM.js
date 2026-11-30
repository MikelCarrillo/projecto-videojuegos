import { eldenRing } from "./JUEGOS/ELDENRING.js";
import { baldursGate3 } from "./JUEGOS/BALDURGATES.js";
import { redDead2 } from "./JUEGOS/RDREDEMPTION2.js";
import { zeldaTotk } from "./JUEGOS/TLOZTOTK.js";
import { godOfWar} from "./JUEGOS/GOWRAGNAROK.js";
import { residentEvil4 } from "./JUEGOS/RE4REMAKE.js";
import { hollowKnight } from "./JUEGOS/HOLLOWKNIGHT.js";
import { cyberpunk } from "./JUEGOS/CYBERPUNK2077.js";
import { undertale } from "./JUEGOS/UNDERTAKE.js";
import { minecraft } from "./JUEGOS/MINECRAFT.js";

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

import {
    leerBD, guardarBD, iniciarBD, nuevoId, hashClave,
    usuarioActual, iniciarSesion, cerrarSesion, leerAjustes, guardarAjustes
} from './BaseDatosAngel.js';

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
