// Base de datos local de DEMOSTRACIÓN. No sustituye a un servidor.
const CLAVE_BD = 'proyectoVideojuegosAngel_v1';
const CLAVE_SESION = 'sesionVideojuegosAngel_v1';
const CLAVE_AJUSTES = 'ajustesVideojuegosAngel_v1';

export function leerBD() {
    return JSON.parse(localStorage.getItem(CLAVE_BD)) || { usuarios: [], teorias: [] };
}

export function guardarBD(bd) {
    localStorage.setItem(CLAVE_BD, JSON.stringify(bd));
}

export function nuevoId() {
    return crypto.randomUUID();
}

// Evita guardar la contraseña en texto plano; sigue siendo una simulación local.
export async function hashClave(clave, sal) {
    const datos = new TextEncoder().encode(sal + ':' + clave);
    const hash = await crypto.subtle.digest('SHA-256', datos);
    return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
}

// Inicializa la base sin crear cuentas de administrador.
export async function iniciarBD() {
    if (localStorage.getItem(CLAVE_BD) === null) {
        guardarBD({ usuarios: [], teorias: [] });
    }
}

export function usuarioActual() {
    const id = localStorage.getItem(CLAVE_SESION);
    return leerBD().usuarios.find(u => u.id === id) || null;
}

export function iniciarSesion(id) {
    localStorage.setItem(CLAVE_SESION, id);
}

export function cerrarSesion() {
    localStorage.removeItem(CLAVE_SESION);
}

export function leerAjustes() {
    return JSON.parse(localStorage.getItem(CLAVE_AJUSTES)) || { oscuro: false, daltonismo: false };
}

export function guardarAjustes(ajustes) {
    localStorage.setItem(CLAVE_AJUSTES, JSON.stringify(ajustes));
}
