window.addEventListener("load", () => {
    // Esperar al menos 1 segundo para mostrar el loader, luego ocultarlo
    setTimeout(() => {
        const loader = document.querySelector(".loader");
        if (loader) {
            loader.classList.add("loader--hidden");
            // Eliminar del DOM después de la transición para que no moleste
            loader.addEventListener("transitionend", () => {
                loader.remove();
            });
        }
    }, 1000); 
});
