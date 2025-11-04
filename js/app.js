document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('dark-mode-toggle');
    const body = document.body;

    // 1. Cargar el estado guardado al iniciar
    const savedMode = localStorage.getItem('dark-mode');
    if (savedMode === 'enabled') {
        body.classList.add('dark-mode');
    }

    // 2. Escuchar el clic en el botón
    toggleButton.addEventListener('click', () => {
        // Toggle (añadir/quitar) la clase 'dark-mode'
        body.classList.toggle('dark-mode');

        // 3. Guardar el estado actual en el almacenamiento local (para recordar la preferencia)
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('dark-mode', 'enabled');
        } else {
            localStorage.setItem('dark-mode', 'disabled');
        }
    });
});