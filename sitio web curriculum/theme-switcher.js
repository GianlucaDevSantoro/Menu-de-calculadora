document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Función para aplicar el tema y actualizar el ícono
    const applyTheme = (theme) => {
        if (theme === 'light') {
            body.classList.add('light-mode');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            // Por defecto, el tema es oscuro
            body.classList.remove('light-mode');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    };

    // Cargar el tema guardado en localStorage o usar 'dark' por defecto
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    // Añadir el evento de clic al botón
    themeToggle.addEventListener('click', () => {
        let newTheme;
        // Comprobar si el modo claro está activo para decidir el nuevo tema
        if (body.classList.contains('light-mode')) {
            newTheme = 'dark';
        } else {
            newTheme = 'light';
        }
        // Aplicar el nuevo tema
        applyTheme(newTheme);
        // Guardar la preferencia del usuario en localStorage
        localStorage.setItem('theme', newTheme);
    });

    // --- Lógica para ocultar la barra de navegación al hacer scroll ---
    const topBar = document.querySelector('.site-top-bar');

    // Asegurarse de que la barra superior exista antes de añadir el evento
    if (topBar) {
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            // Ocultar solo si el scroll es hacia abajo y hemos pasado un umbral (ej. 150px)
            if (currentScrollY > lastScrollY && currentScrollY > 150) {
                topBar.classList.add('site-top-bar--hidden');
            } else {
                // Mostrar si el scroll es hacia arriba
                topBar.classList.remove('site-top-bar--hidden');
            }
            lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY; // Evita valores negativos en iOS
        });
    }
});