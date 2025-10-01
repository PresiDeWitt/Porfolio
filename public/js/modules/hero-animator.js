export function initializeHeroAnimation() {
    const targetElement = document.querySelector('#hero .hero-text p');
    if (!targetElement) return;

    const phrases = [
        "Desarrollador Web en formación",
        "Creando experiencias interactivas",
        "Apasionado por el código limpio",
        "Transformando ideas en realidad"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const delayBetweenPhrases = 2000;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        let displayText = '';

        if (isDeleting) {
            // Borrando
            displayText = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Escribiendo
            displayText = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        targetElement.textContent = displayText;
        targetElement.classList.add('typing'); // Añade clase para el cursor

        let delay = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentPhrase.length) {
            // Frase completada, pausar y empezar a borrar
            delay = delayBetweenPhrases;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Frase borrada, pasar a la siguiente
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 500; // Pausa antes de empezar la nueva frase
        }

        setTimeout(type, delay);
    }

    // Iniciar la animación
    type();
}
