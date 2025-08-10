// El código se ejecuta solo cuando todo el HTML está cargado, para evitar errores.
document.addEventListener('DOMContentLoaded', function() {

    // --- FUNCIONALIDAD DEL BOTÓN PARA CAMBIAR EL FONDO ---

    // 1. Guardamos en variables el botón y el div del fondo para poder manipularlos.
    const changeBgBtn = document.getElementById('change-bg-btn');
    const siteBackground = document.getElementById('site-background');

    // 2. Creamos una lista con las URLs de las imágenes que usaremos de fondo.
    const backgrounds = [
        'url("https://images.unsplash.com/photo-1605152276857-e2a7aa5c3f61?q=80&w=1920&auto=format&fit=crop")', // Fondo 1
        'url("https://images.unsplash.com/photo-1593344484962-796b11d948a4?q=80&w=1920&auto=format&fit=crop")', // Fondo 2
        'url("https://images.unsplash.com/photo-1520338860221-a71b12a832a8?q=80&w=1920&auto=format&fit=crop")', // Fondo 3
        'url("https://images.unsplash.com/photo-1581298492020-593b4588f01b?q=80&w=1920&auto=format&fit=crop")'  // Fondo 4
    ];

    let currentBgIndex = 0; // Un contador para saber qué fondo estamos mostrando.

    // 3. Le decimos al botón que, cuando alguien haga "click", ejecute una función.
    changeBgBtn.addEventListener('click', () => {
        // Cada vez que se hace clic, pasamos al siguiente fondo de la lista.
        currentBgIndex = (currentBgIndex + 1) % backgrounds.length;
        
        // Aplicamos la nueva imagen de fondo al div.
        siteBackground.style.backgroundImage = backgrounds[currentBgIndex];
    });

});