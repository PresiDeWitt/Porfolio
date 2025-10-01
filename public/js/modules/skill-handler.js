export function initializeSkills() {
    const skillFilterButtons = document.querySelectorAll('.skill-filter-btn');
    // Cambiamos el selector para apuntar a los nuevos contenedores .skill-item
    const skillItems = document.querySelectorAll('.skills-icons .skill-item');

    if (skillFilterButtons.length === 0 || skillItems.length === 0) return;

    function filterSkills(filter) {
        // Ahora iteramos sobre los contenedores .skill-item
        skillItems.forEach(item => {
            item.classList.remove('show');
            // Leemos el data-attribute del contenedor
            if (item.dataset.skill === filter) {
                // Aplicamos la clase .show al contenedor para que se anime todo el bloque
                setTimeout(() => item.classList.add('show'), 50);
            }
        });
    }

    skillFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            skillFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterSkills(button.dataset.skillFilter);
        });
    });

    // Mostrar habilidades de FrontEnd por defecto
    filterSkills('frontend');
}
