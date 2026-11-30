// Los módulos y localStorage compartido requieren un origen HTTP estable.
if (location.protocol === 'file:') {
    const aviso = document.createElement('section');
    aviso.className = 'avisoErrorAngel';
    aviso.setAttribute('role', 'alert');
    aviso.textContent = 'Estás abriendo el proyecto como archivo local. Cierra esta pestaña y ejecuta INICIAR_PROYECTO.bat o abre Index.html con Live Server. Así se habilitan el DOM, las cuentas y las teorías.';
    document.body.prepend(aviso);
    document.querySelectorAll('form').forEach(form => form.addEventListener('submit', e => e.preventDefault()));
}
